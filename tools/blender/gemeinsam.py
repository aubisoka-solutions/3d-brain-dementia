# -*- coding: utf-8 -*-
"""Gemeinsame Helfer für die Blender-Bauskripte (Gehirn und Körper):
Meshes als numpy sammeln, vereinfachen, Furchen-Schattierung (AO) rechnen, kompakt fürs Web verpacken.
import bpy, bmesh, json, math, struct, base64, random
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree


def mesh_lesen(o, ohne_material=None, loecher=False):
    """Weltkoordinaten und Dreiecke eines Objekts als numpy (float64 Nx3, int32 Mx3).
    Die Flächen werden dabei einheitlich nach außen gedreht: gespiegelte Hälften im Atlas haben sonst
    Normalen nach innen, dann stimmen weder Schattierung noch Licht.
    loecher=True schließt offene Ränder (im Atlas ist z. B. der Magen offen, man sah durch ihn hindurch)."""
    bm = bmesh.new()
    bm.from_mesh(o.data)
    if ohne_material:  # z. B. die Innenseiten der Hautstücke („Skin-in“): nur die Außenfläche soll bleiben
        weg_idx = {i for i, s in enumerate(o.material_slots) if s.material and s.material.name in ohne_material}
        weg = [f for f in bm.faces if f.material_index in weg_idx]
        if weg:
            bmesh.ops.delete(bm, geom=weg, context="FACES")
    bm.transform(o.matrix_world)
    if loecher:
        rand = [e for e in bm.edges if e.is_boundary]
        if rand:
            bmesh.ops.holes_fill(bm, edges=rand, sides=0)
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.verts.ensure_lookup_table()
    co = np.array([v.co[:] for v in bm.verts], dtype=np.float64).reshape(-1, 3)
    tri = np.array([[v.index for v in f.verts] for f in bm.faces], dtype=np.int32).reshape(-1, 3)
    bm.free()
    if len(tri) and not ohne_material and volumen(co, tri) < 0:  # Gegenprobe: geschlossene Hülle mit negativem Volumen zeigt nach innen
        tri = tri[:, ::-1].copy()
    return co, tri


def volumen(co, tri):
    """Vorzeichenbehaftetes Volumen (positiv = Flächen zeigen nach außen)."""
    c = co - co.mean(axis=0)
    return float(np.einsum("ij,ij->i", c[tri[:, 0]], np.cross(c[tri[:, 1]], c[tri[:, 2]])).sum() / 6.0)


def schweissen(co, tri, reg, abstand, loecher_schliessen=False):
    """Verschweißt nahe beieinander liegende Punkte (Stücke werden EINE Fläche), dreht alles einheitlich nach außen.
    Die Region je Punkt bleibt erhalten (bei verschmolzenen Punkten gewinnt einer der beiden)."""
    bm = bmesh.new()
    lage = bm.verts.layers.int.new("region")
    vs = [bm.verts.new(p) for p in co.tolist()]
    for v, r in zip(vs, reg.tolist()):
        v[lage] = int(r)
    bm.verts.ensure_lookup_table()
    for a, b, c in tri.tolist():
        try:
            bm.faces.new((vs[a], vs[b], vs[c]))
        except ValueError:
            pass  # doppelte Fläche
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=abstand)
    if loecher_schliessen:
        rand = [e for e in bm.edges if e.is_boundary]
        if rand:
            neu = bmesh.ops.holes_fill(bm, edges=rand, sides=0 if loecher_schliessen is True else int(loecher_schliessen))
            bmesh.ops.triangulate(bm, faces=neu["faces"])
            print("     Löcher geschlossen: %d Randkanten, %d neue Flächen" % (len(rand), len(neu["faces"])))
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.verts.ensure_lookup_table(); bm.verts.index_update()
    c2 = np.array([v.co[:] for v in bm.verts], dtype=np.float64).reshape(-1, 3)
    r2 = np.array([v[lage] for v in bm.verts], dtype=np.uint8)
    t2 = np.array([[v.index for v in f.verts] for f in bm.faces], dtype=np.int32).reshape(-1, 3)
    bm.free()
    if len(t2) and volumen(c2, t2) < 0:
        t2 = t2[:, ::-1].copy()
    return aufraeumen(c2, t2, r2)


def glaetten(co, tri, maske, durchgaenge):
    """Zieht die markierten Punkte zu einer glatten Fläche: jeder Punkt wandert wiederholt in die Mitte seiner Nachbarn.
    Punkte außerhalb der Maske bleiben fest, sie spannen den Rand."""
    kanten = np.vstack([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]])
    kanten = np.vstack([kanten, kanten[:, ::-1]])
    beweglich = np.where(maske)[0]
    if not len(beweglich):
        return co
    co = co.copy()
    k = kanten[maske[kanten[:, 0]]]
    zahl = np.zeros(len(co)); np.add.at(zahl, k[:, 0], 1); zahl[zahl == 0] = 1
    for _ in range(durchgaenge):
        summe = np.zeros_like(co)
        np.add.at(summe, k[:, 0], co[k[:, 1]])
        co[beweglich] = summe[beweglich] / zahl[beweglich][:, None]
    print("     geglättet: %d Punkte in %d Durchgängen" % (len(beweglich), durchgaenge))
    return co


def verbinden(teile):
    """teile = [(co, tri, region)] → ein Mesh: co, tri, region je Punkt (uint8)."""
    cos, tris, regs, versatz = [], [], [], 0
    for co, tri, reg in teile:
        cos.append(co); tris.append(tri + versatz); regs.append(np.full(len(co), reg, dtype=np.uint8))
        versatz += len(co)
    return np.vstack(cos), np.vstack(tris), np.concatenate(regs)


def aufraeumen(co, tri, reg):
    """Unbenutzte Punkte und entartete Dreiecke entfernen."""
    gut = (tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])
    tri = tri[gut]
    benutzt = np.zeros(len(co), dtype=bool); benutzt[tri.ravel()] = True
    neu = np.cumsum(benutzt) - 1
    return co[benutzt], neu[tri].astype(np.int32), reg[benutzt]


def als_objekt(name, co, tri, reg=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(co.tolist(), [], tri.tolist())
    me.update()
    for p in me.polygons:
        p.use_smooth = True
    if reg is not None:
        a = me.attributes.new("region", "INT", "POINT")
        a.data.foreach_set("value", reg.astype(np.int32))
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    return o


def vereinfachen(co, tri, reg, anteil):
    """Decimate (Collapse) über einen Modifier; die Region je Punkt wird vom nächsten alten Punkt geholt."""
    if anteil >= 0.999:
        return co, tri, reg
    o = als_objekt("_tmp", co, tri)
    m = o.modifiers.new("d", "DECIMATE"); m.ratio = anteil
    dg = bpy.context.evaluated_depsgraph_get()
    ev = o.evaluated_get(dg)
    me = ev.to_mesh()
    me.calc_loop_triangles()
    n = len(me.vertices)
    c2 = np.empty(n * 3); me.vertices.foreach_get("co", c2); c2 = c2.reshape(n, 3)
    t2 = np.empty(len(me.loop_triangles) * 3, dtype=np.int32); me.loop_triangles.foreach_get("vertices", t2); t2 = t2.reshape(-1, 3)
    ev.to_mesh_clear()
    # Region vom nächsten alten Punkt
    from mathutils.kdtree import KDTree
    kd = KDTree(len(co))
    for i, p in enumerate(co):
        kd.insert(p, i)
    kd.balance()
    r2 = np.array([reg[kd.find(p)[1]] for p in c2], dtype=np.uint8)
    bpy.data.objects.remove(o, do_unlink=True)
    return aufraeumen(c2, t2, r2)


def _region_vom_naechsten(co_alt, reg_alt, co_neu):
    from mathutils.kdtree import KDTree
    kd = KDTree(len(co_alt))
    for i, p in enumerate(co_alt):
        kd.insert(p, i)
    kd.balance()
    return np.array([reg_alt[kd.find(p)[1]] for p in co_neu], dtype=np.uint8)


def vom_naechsten(co_alt, werte_alt, co_neu):
    """Werte je Punkt (N oder N x k) auf ein anderes Mesh übertragen: jeder neue Punkt nimmt den Wert des nächsten alten.
    Damit überleben Angaben je Stück (Art, Bemalung) das Verschweißen und Vereinfachen."""
    from mathutils.kdtree import KDTree
    kd = KDTree(len(co_alt))
    for i, p in enumerate(co_alt):
        kd.insert(p, i)
    kd.balance()
    idx = np.array([kd.find(p)[1] for p in co_neu], dtype=np.int64)
    return np.asarray(werte_alt)[idx]


def weichzeichnen(werte, tri, durchgaenge):
    """Werte je Punkt über die Nachbarn mitteln (weiche Übergänge für Bemalung)."""
    kanten = np.vstack([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]])
    kanten = np.unique(np.vstack([kanten, kanten[:, ::-1]]), axis=0)
    zahl = np.zeros(len(werte)); np.add.at(zahl, kanten[:, 0], 1); zahl[zahl == 0] = 1
    w = np.asarray(werte, dtype=np.float64).copy()
    for _ in range(durchgaenge):
        w = 0.5 * w + 0.5 * _mittel(w, kanten, zahl)
    return w


def verfeinern(co, tri, reg, ziel_punkte, stufen=1):
    """Rundet ein kantiges Mesh: erst unterteilen (Subdivision Surface), dann auf `ziel_punkte` zurück vereinfachen.
    Die Punkte sitzen danach dort, wo die Fläche gekrümmt ist; die Windungen verlieren ihre Kanten.
    Die Region je Punkt kommt vom nächsten alten Punkt."""
    o = als_objekt("_tmp", co, tri)
    s = o.modifiers.new("s", "SUBSURF"); s.levels = stufen; s.render_levels = stufen
    dg = bpy.context.evaluated_depsgraph_get()
    n_fein = len(o.evaluated_get(dg).data.vertices)
    d = o.modifiers.new("d", "DECIMATE"); d.ratio = min(1.0, ziel_punkte / max(1, n_fein))
    dg = bpy.context.evaluated_depsgraph_get()
    ev = o.evaluated_get(dg)
    me = ev.to_mesh()
    me.calc_loop_triangles()
    n = len(me.vertices)
    c2 = np.empty(n * 3); me.vertices.foreach_get("co", c2); c2 = c2.reshape(n, 3)
    t2 = np.empty(len(me.loop_triangles) * 3, dtype=np.int32); me.loop_triangles.foreach_get("vertices", t2); t2 = t2.reshape(-1, 3)
    ev.to_mesh_clear()
    r2 = _region_vom_naechsten(co, reg, c2)
    bpy.data.objects.remove(o, do_unlink=True)
    return aufraeumen(c2, t2, r2)


def mesh_lesen_gekappt(o, hoehe):
    """Wie mesh_lesen, aber alles unterhalb von z = hoehe sauber abgeschnitten und die Schnittstellen verschlossen.
    Für Gefäße: ohne das enden sie in ausgefransten Dreiecken (so sah der Hals der Arterien bis 03.12.2026 aus)."""
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bm.transform(o.matrix_world)
    if not bm.verts or max(v.co.z for v in bm.verts) <= hoehe:
        bm.free()
        return np.zeros((0, 3)), np.zeros((0, 3), dtype=np.int32)
    if min(v.co.z for v in bm.verts) < hoehe:
        schnitt = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-6,
                                         plane_co=(0, 0, hoehe), plane_no=(0, 0, 1), clear_inner=True, clear_outer=False)
        rand = [e for e in schnitt["geom_cut"] if isinstance(e, bmesh.types.BMEdge) and e.is_boundary]
        if rand:
            bmesh.ops.holes_fill(bm, edges=rand, sides=0)
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.verts.ensure_lookup_table(); bm.verts.index_update()
    co = np.array([v.co[:] for v in bm.verts], dtype=np.float64).reshape(-1, 3)
    tri = np.array([[v.index for v in f.verts] for f in bm.faces], dtype=np.int32).reshape(-1, 3)
    bm.free()
    if len(tri) and volumen(co, tri) < 0:
        tri = tri[:, ::-1].copy()
    return co, tri


def mesh_lesen_rohr(o, kante=0.0035, hoechst_stufen=2):
    """Gefäß- oder Nervenstück lesen: dicke Stämme haben im Atlas nur zwölf Ecken im Umfang und wenige Ringe. Sie werden so oft
    unterteilt, bis die kurzen Kanten (der Umfang) höchstens `kante` Meter messen; dünne Äste bleiben, wie sie sind.
    Danach bekommen die offenen Enden einen Deckel: Wo zwei Stücke aneinanderstoßen, liegt er unsichtbar innen, am freien Ende
    schließt er das Rohr (sonst sieht man hinein, und die Dicke lässt sich nicht messen).
    Unterteilt wird VOR dem Deckel: mit Deckel würde das Ende rund und zwischen zwei Stücken entstünde eine Einschnürung."""
    me, M = o.data, o.matrix_world
    stufen = 0
    if len(me.edges):
        v = np.array([(M @ p.co)[:] for p in me.vertices], dtype=np.float64)
        e = np.array([k.vertices[:] for k in me.edges], dtype=np.int64)
        kurz = float(np.percentile(np.linalg.norm(v[e[:, 0]] - v[e[:, 1]], axis=1), 25))
        while stufen < hoechst_stufen and kurz / (2 ** stufen) > kante:
            stufen += 1
    bm = bmesh.new()
    if stufen:
        m = o.modifiers.new("_rund", "SUBSURF"); m.levels = stufen; m.render_levels = stufen
        ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get())
        fein = ev.to_mesh()
        bm.from_mesh(fein)
        ev.to_mesh_clear()
        o.modifiers.remove(m)
    else:
        bm.from_mesh(me)
    bm.transform(M)
    rand = [k for k in bm.edges if k.is_boundary]
    if rand:
        bmesh.ops.holes_fill(bm, edges=rand, sides=0)
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.verts.ensure_lookup_table(); bm.verts.index_update()
    co = np.array([p.co[:] for p in bm.verts], dtype=np.float64).reshape(-1, 3)
    tri = np.array([[p.index for p in f.verts] for f in bm.faces], dtype=np.int32).reshape(-1, 3)
    bm.free()
    if len(tri) and volumen(co, tri) < 0:
        tri = tri[:, ::-1].copy()
    return co, tri


def dicke(co, tri, hoechstens=0.008):
    """Dicke eines Rohrs je Punkt in Metern: Strahl vom Punkt nach innen bis zur gegenüberliegenden Wand.
    Punkte ohne Treffer (offene Enden) erben den Mittelwert ihrer Nachbarn. Zweimal geglättet."""
    baum = BVHTree.FromPolygons([Vector(v) for v in co], tri.tolist(), all_triangles=True)
    nrm = normalen(co, tri)
    d = np.full(len(co), -1.0)
    for i in range(len(co)):
        n = Vector(nrm[i]); p = Vector(co[i]) - n * 0.00002
        treffer = baum.ray_cast(p, -n, hoechstens * 1.5)
        if treffer[0] is not None:
            d[i] = min(hoechstens, treffer[3])
    kanten = np.vstack([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]])
    kanten = np.vstack([kanten, kanten[:, ::-1]])
    for _ in range(6):  # Lücken von den Nachbarn füllen
        fehlt = d < 0
        if not fehlt.any():
            break
        s = np.zeros(len(co)); z = np.zeros(len(co))
        gut = d[kanten[:, 1]] >= 0
        np.add.at(s, kanten[gut, 0], d[kanten[gut, 1]]); np.add.at(z, kanten[gut, 0], 1)
        neu = fehlt & (z > 0)
        d[neu] = s[neu] / z[neu]
    d[d < 0] = np.median(d[d >= 0]) if (d >= 0).any() else hoechstens / 4
    for _ in range(2):
        s = np.zeros(len(co)); z = np.zeros(len(co))
        np.add.at(s, kanten[:, 0], d[kanten[:, 1]]); np.add.at(z, kanten[:, 0], 1)
        z[z == 0] = 1
        d = 0.5 * d + 0.5 * s / z
    return d.astype(np.float32)


def _nachbarn(co, tri):
    """Kantenliste (beide Richtungen) und Zahl der Nachbarn je Punkt."""
    kanten = np.vstack([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]])
    kanten = np.unique(np.vstack([kanten, kanten[:, ::-1]]), axis=0)
    zahl = np.zeros(len(co)); np.add.at(zahl, kanten[:, 0], 1); zahl[zahl == 0] = 1
    return kanten, zahl


def _mittel(werte, kanten, zahl):
    """Mittelwert über die Nachbarn je Punkt (werte: N oder N x 3)."""
    s = np.zeros_like(werte, dtype=np.float64)
    np.add.at(s, kanten[:, 0], werte[kanten[:, 1]])
    return s / (zahl[:, None] if werte.ndim == 2 else zahl)


def schaerfen(co, tri, staerke=0.9, durchgaenge=6, hoechstens=0.001):
    """Unscharf-Maske für die Form: Nach dem Unterteilen wirken die Windungen wie geschmolzen. Jeder Punkt rückt um
    `staerke` mal seinen Abstand zur geglätteten Fläche weiter hinaus: Kämme werden wieder kantiger, Furchen tiefer.
    Kein Punkt wandert weiter als `hoechstens` Meter (sonst entstehen Spitzen)."""
    kanten, zahl = _nachbarn(co, tri)
    glatt = co.copy()
    for _ in range(durchgaenge):
        glatt = 0.5 * glatt + 0.5 * _mittel(glatt, kanten, zahl)
    # Nur der Unterschied zum Üblichen zählt: Ein rundlicher Körper schrumpft beim Glätten überall, der rohe Abstand würde ihn
    # bloß aufblasen (erster Wurf 03.12.2026: +24 % Volumen, Furchen enger statt tiefer). Deshalb entlang der Normalen und
    # um den mittleren Abstand bereinigt: Kämme rücken hinaus, Flanken und Furchen hinein, das Volumen bleibt.
    nrm = normalen(co, tri)
    ab = np.einsum("ij,ij->i", nrm, co - glatt)
    ab = np.clip((ab - np.median(ab)) * staerke, -hoechstens, hoechstens)
    print("     geschärft: Kämme bis %+.2f mm, Furchen bis %+.2f mm, im Mittel %+.3f mm" % (ab.max() * 1000, ab.min() * 1000, ab.mean() * 1000))
    return co + nrm * ab[:, None]


def kruemmung(co, tri):
    """Wölbung je Punkt, 0..1: über 0,5 = Kuppe (der Punkt steht über seinen Nachbarn), unter 0,5 = Kehle.
    Im Betrachter werden Kuppen heller und glänzender, Kehlen dunkler: die Windungen bekommen einen Kamm."""
    kanten, zahl = _nachbarn(co, tri)
    nrm = normalen(co, tri)
    mitte = _mittel(co, kanten, zahl)
    laenge = np.zeros(len(co)); np.add.at(laenge, kanten[:, 0], np.linalg.norm(co[kanten[:, 0]] - co[kanten[:, 1]], axis=1))
    laenge = np.maximum(laenge / zahl, 1e-9)
    c = np.einsum("ij,ij->i", nrm, co - mitte) / laenge
    for _ in range(2):   # glätten: einzelne Zacken sollen nicht aufblitzen
        c = 0.5 * c + 0.5 * _mittel(c, kanten, zahl)
    c = c - np.median(c)   # die übliche Wölbung des Körpers ist die Mitte (0,5): heller wird nur, was mehr gewölbt ist als üblich
    streu = max(float(np.std(c)), 1e-9)
    return (0.5 + 0.5 * np.tanh(c / (1.6 * streu))).astype(np.float32)


def normalen(co, tri):
    """Flächengewichtete Punktnormalen."""
    a, b, c = co[tri[:, 0]], co[tri[:, 1]], co[tri[:, 2]]
    fn = np.cross(b - a, c - a)
    n = np.zeros_like(co)
    for k in range(3):
        np.add.at(n, tri[:, k], fn)
    l = np.linalg.norm(n, axis=1); l[l == 0] = 1
    return n / l[:, None]


def kugel_richtungen(anzahl=72, saat=7):
    """Gleichmäßig verteilte Richtungen (Fibonacci-Kugel)."""
    r = []
    g = math.pi * (3 - math.sqrt(5))
    for i in range(anzahl):
        y = 1 - 2 * (i + 0.5) / anzahl
        rad = math.sqrt(1 - y * y)
        r.append((math.cos(g * i) * rad, y, math.sin(g * i) * rad))
    return r


def schattierung(co, tri, verdecker, reichweite, strahlen=72, versatz=0.0004):
    """Ambient Occlusion je Punkt (0 = ganz verdeckt, 1 = frei), begrenzt auf `reichweite` Meter.
    verdecker = [(co, tri)]: alles, was Schatten wirft (das Mesh selbst gehört dazu)."""
    vs, ps, off = [], [], 0
    for c, t in verdecker:
        vs.append(c); ps.append(t + off); off += len(c)
    V = np.vstack(vs); P = np.vstack(ps)
    baum = BVHTree.FromPolygons([Vector(v) for v in V], P.tolist(), all_triangles=True)
    nrm = normalen(co, tri)
    richt = kugel_richtungen(strahlen)
    ao = np.ones(len(co), dtype=np.float32)
    for i in range(len(co)):
        nx, ny, nz = nrm[i]
        px, py, pz = co[i]
        start = Vector((px + nx * versatz, py + ny * versatz, pz + nz * versatz))
        summe = 0.0; gewicht = 0.0
        for dx, dy, dz in richt:
            w = dx * nx + dy * ny + dz * nz
            if w <= 0.08:
                continue
            gewicht += w
            treffer = baum.ray_cast(start, Vector((dx, dy, dz)), reichweite)
            if treffer[0] is not None:
                summe += w * (1.0 - treffer[3] / reichweite)
        ao[i] = 1.0 - (summe / gewicht if gewicht else 0.0)
    # einmal über die Nachbarn glätten (nimmt das Rauschen der Strahlen)
    kanten = np.vstack([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]])
    s = np.zeros(len(co), dtype=np.float64); z = np.zeros(len(co), dtype=np.float64)
    np.add.at(s, kanten[:, 0], ao[kanten[:, 1]]); np.add.at(z, kanten[:, 0], 1)
    np.add.at(s, kanten[:, 1], ao[kanten[:, 0]]); np.add.at(z, kanten[:, 1], 1)
    z[z == 0] = 1
    return (0.5 * ao + 0.5 * (s / z)).astype(np.float32)


class Paket:
    """Kompaktes Web-Paket: Kopf (JSON) + ein Binärblock. Punkte als uint16 im gemeinsamen Kasten,
    Schattierung und Region als uint8, Dreiecke als uint16 (oder uint32 über 65535 Punkten)."""

    def __init__(self, mitte, massstab):
        self.mitte = np.array(mitte, dtype=np.float64); self.massstab = massstab
        self.teile = []; self.block = bytearray()

    def nach_web(self, co):
        """Blender (x quer, y hinten, z oben) → three.js (x quer, y oben, z nach vorn), zentriert und skaliert."""
        c = (co - self.mitte) * self.massstab
        return np.stack([c[:, 0], c[:, 2], -c[:, 1]], axis=1)

    def dazu(self, name, co, tri, ao, reg=None, zwei=None, drei=None, vier=None, farbe=None, **mehr):
        """zwei = zweiter Wert je Punkt (0..1, als uint8): beim Gewebe die weite Schattierung (wie tief ein Punkt im
        Großen sitzt), bei Gefäßen die Dicke. Der Betrachter liest ihn als Attribut aTief.
        farbe = Bemalung je Punkt (N x 4, 0..1: Rot, Grün, Blau als sRGB und Deckung), im Betrachter aFarbe."""
        w = self.nach_web(co)
        lo = w.min(axis=0); gr = np.maximum(w.max(axis=0) - lo, 1e-9)
        q = np.round((w - lo) / gr * 65535).astype(np.uint16)
        e = {"name": name, "punkte": int(len(co)), "dreiecke": int(len(tri)), "min": [round(float(v), 5) for v in lo],
             "groesse": [round(float(v), 5) for v in gr]}
        e.update(mehr)

        def schreibe(feld, daten, ausrichtung=1):
            while len(self.block) % ausrichtung:
                self.block.append(0)
            e[feld] = [len(self.block), len(daten)]
            self.block.extend(daten)

        schreibe("pos", q.tobytes(), 2)
        schreibe("ao", np.clip(np.round(ao * 255), 0, 255).astype(np.uint8).tobytes())
        if zwei is not None:
            schreibe("zwei", np.clip(np.round(np.asarray(zwei) * 255), 0, 255).astype(np.uint8).tobytes())
        if drei is not None:   # dritter Wert je Punkt: die Wölbung (kruemmung), im Betrachter aKuppe
            schreibe("drei", np.clip(np.round(np.asarray(drei) * 255), 0, 255).astype(np.uint8).tobytes())
        if vier is not None:   # Richtung je Punkt (Länge bis 1, als int8 x 3): der Zug beim Schwund, im Betrachter aZug
            v = np.asarray(vier, dtype=np.float64)
            v = np.stack([v[:, 0], v[:, 2], -v[:, 1]], axis=1)   # dieselbe Drehung wie nach_web
            schreibe("vier", np.clip(np.round(v * 127), -127, 127).astype(np.int8).tobytes())
        if farbe is not None:   # Bemalung: Lippenrot gibt es im Atlas nicht, aber Bereiche, Nägel, Knorpel, Gallenblase haben eine eigene Farbe
            schreibe("farbe", np.clip(np.round(np.asarray(farbe, dtype=np.float64) * 255), 0, 255).astype(np.uint8).tobytes())
        if reg is not None:
            schreibe("reg", reg.astype(np.uint8).tobytes())
        if len(co) > 65535:
            e["index32"] = True
            schreibe("idx", tri.astype(np.uint32).tobytes(), 4)
        else:
            schreibe("idx", tri.astype(np.uint16).tobytes(), 2)
        self.teile.append(e)
        return e

    def schreiben(self, pfad_js, schluessel, kopf_mehr):
        kopf = {"massstab": self.massstab, "teile": self.teile}
        kopf.update(kopf_mehr)
        b64 = base64.b64encode(bytes(self.block)).decode()
        with open(pfad_js, "w", encoding="utf-8") as f:
            f.write("window.VL3D_MODELLE=window.VL3D_MODELLE||{};window.VL3D_MODELLE[%s]={kopf:%s,daten:\"%s\"};\n"
                    % (json.dumps(schluessel), json.dumps(kopf, ensure_ascii=False, separators=(",", ":")), b64))
        return len(self.block)
