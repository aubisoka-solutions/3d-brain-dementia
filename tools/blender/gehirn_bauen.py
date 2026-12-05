# -*- coding: utf-8 -*-
"""Schritt 2 Gehirn: aus gehirn_roh.blend das Web-Modell bauen.
- Rindenstücke je Hirnhälfte zu einem Mesh, jeder Punkt kennt seinen Bereich (Region)
- Marklager, Hirnkammern, tiefe Kerne, Kleinhirn, Hirnstamm als eigene Meshes
- Furchen-Schattierung (AO) je Punkt gerechnet, damit das Modell im Browser ohne Texturen plastisch wirkt
- Ergebnis: web/modell_gehirn.js (Paket) + arbeit/gehirn_fertig.blend (für die Blender-Bilder)
Aufruf: blender -b arbeit/gehirn_roh.blend --python blender/gehirn_bauen.py -- <projektordner>
import bpy, sys, os, json, re, time
import numpy as np

HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import gemeinsam as G

PROJEKT = sys.argv[sys.argv.index("--") + 1]
t0 = time.time()

# ---- Bereiche der Rinde (Reihenfolge = Nummer im Paket) ----
RINDE = ["praefrontal", "orbitofrontal", "broca", "praezentral", "postzentral", "scheitel_oben", "scheitel_unten",
         "precuneus", "schlaefe_oben", "schlaefe_seite", "schlaefenpol", "schlaefe_innen", "schlaefe_unten",
         "hinterhaupt", "guertel", "insel"]
# Muster (englischer Name im Atlas) → Bereich. Erste passende Zeile gewinnt.
RINDE_MUSTER = [
    (r"^Precentral|^Paracentral|^Central sulcus", "praezentral"),
    (r"Opercular part|Triangular part|Lat_Fis-ant", "broca"),
    (r"Orbital|Straight gyrus|Olfactory sulcus", "orbitofrontal"),
    (r"frontal|frontopolar", "praefrontal"),
    (r"^Postcentral", "postzentral"),
    (r"Superior parietal|Intraparietal", "scheitel_oben"),
    (r"Angular|Supramarginal|Jensen", "scheitel_unten"),
    (r"Precuneus|Subparietal", "precuneus"),
    (r"Superior temporal|Temporal plane|Transverse temporal|Lat_Fis-post", "schlaefe_oben"),
    (r"Temporal pole", "schlaefenpol"),
    (r"Parahippocampal|Collateral sulcus|collateral sulcus", "schlaefe_innen"),
    (r"Lateral occipitotemporal|Occipitotemporal sulcus", "schlaefe_unten"),
    (r"Middle temporal|Inferior temporal", "schlaefe_seite"),
    (r"Cingulate", "guertel"),
    (r"Insula|insula", "insel"),
    (r"occipital|Occipital|Cuneus|Calcarine|Lingual|Lunate", "hinterhaupt"),
]
TIEF = ["hippocampus", "mandelkern", "thalamus", "mamillar", "streifen", "balken", "fornix", "hypothalamus", "sehbahn"]
TIEF_MUSTER = [
    (r"^Hippocampus", "hippocampus"), (r"Amygdaloid", "mandelkern"), (r"^Thalamus|geniculate|Habenula", "thalamus"),
    (r"Mamillary", "mamillar"), (r"Caudate|Putamen|Globus pallidus|Lentiform", "streifen"),
    (r"Corpus callosum|Anterior commissure|Posterior commissure", "balken"),
    (r"Fornix|Hippocampal commissure|Stria|Septum|Septal", "fornix"), (r"Hypothalamus", "hypothalamus"),
    (r"Optic", "sehbahn"),
]
STAMM = ["mittelhirn", "bruecke", "mark"]


def bereich(name, muster):
    for m, b in muster:
        if re.search(m, name):
            return b
    return None


objs = [o for o in bpy.data.objects if o.type == "MESH"]
gruppen = {k: [] for k in ("rinde_l", "rinde_r", "mark_l", "mark_r", "kammern", "tief", "kleinhirn", "stamm")}
uebrig = []
for o in objs:
    n, pf = o.name, o.get("pfad", "")
    seite = "l" if n.endswith(".l") else "r" if n.endswith(".r") else ""
    co, tri = G.mesh_lesen(o)
    if "Cerebellum.g" in pf:
        gruppen["kleinhirn"].append((co, tri, 0))
    elif re.search(r"ventricle|Aqueduct", n):
        gruppen["kammern"].append((co, tri, 0 if "Lateral" in n else 1))
    elif n.startswith("White matter of telencephalon"):
        gruppen["mark_" + (seite or "l")].append((co, tri, 0))
    elif ("lobe.g" in pf or "sulci.g" in pf or "Insula.g" in pf) and not n.startswith("Hippocampus"):
        b = bereich(n, RINDE_MUSTER)
        if b is None:
            uebrig.append(n); b = "praefrontal"
        if not seite:  # Stücke ohne Seitenangabe nach Lage zuordnen
            seite = "l" if co[:, 0].mean() > 0 else "r"
        gruppen["rinde_" + seite].append((co, tri, RINDE.index(b)))
    elif re.search(r"^Midbrain|peduncle|Base of peduncle|colliculus|Interpeduncular", n) and "Cerebell" not in pf:
        gruppen["stamm"].append((co, tri, 0))
    elif n.startswith("Pons"):
        gruppen["stamm"].append((co, tri, 1))
    elif re.search(r"^Medulla oblongata|^Olive|^Pyramid of medulla", n):
        gruppen["stamm"].append((co, tri, 2))
    else:
        b = bereich(n, TIEF_MUSTER)
        if b:
            gruppen["tief"].append((co, tri, TIEF.index(b)))
        else:
            uebrig.append(n)
print("NICHT ZUGEORDNET:", sorted(set(uebrig)))

# ---- zusammensetzen, Ausreißer kappen, vereinfachen ----
# Marklager seit der Gewebe-Runde 2 feiner (0,22 -> 0,4): im Querschnitt bildet es die weiße Fläche unter dem Rindenstreifen
ANTEIL = {"mark_l": 0.4, "mark_r": 0.4, "kleinhirn": 0.7, "stamm": 0.7, "kammern": 0.6, "tief": 0.85}
# Die Rinde ist im Atlas grob (28.000 Punkte je Hälfte, die Windungen haben Kanten). Sie wird unterteilt und auf diese
# Punktzahl zurückgeführt: rund, und trotzdem klein genug für einen 16-Bit-Index (Gewebe-Runde 03.12.2026).
RUND = {"rinde_l": 52000, "rinde_r": 52000}
fertig = {}
for name, teile in gruppen.items():
    co, tri, reg = G.verbinden(teile)
    # alles unterhalb des verlängerten Marks abschneiden (ein Stiel des Hypothalamus reicht im Atlas bis in den Hals)
    unten = 1.535
    behalten = (co[tri[:, 0], 2] > unten) & (co[tri[:, 1], 2] > unten) & (co[tri[:, 2], 2] > unten)
    co, tri, reg = G.aufraeumen(co, tri[behalten], reg)
    vorher = len(co)
    if name in RUND:
        co, tri, reg = G.verfeinern(co, tri, reg, RUND[name])
        co = G.schaerfen(co, tri)   # nach dem Runden wieder Kamm und Furche geben
    else:
        co, tri, reg = G.vereinfachen(co, tri, reg, ANTEIL.get(name, 1.0))
    fertig[name] = (co, tri, reg)
    print("VOLUMEN %-10s %+.6f" % (name, G.volumen(co, tri)))
    print("TEIL %-10s %6d -> %6d Punkte, %6d Dreiecke" % (name, vorher, len(co), len(tri)))

# ---- Hirnarterien und Blutleiter (aus gehirn_adern.py), falls vorhanden ----
ADERN = os.path.join(PROJEKT, "arbeit", "hirn_adern.npz")
GEBIETE = []
DICK = {}            # Dicke je Punkt in Metern
DICK_VOLL = 0.006    # ab dieser Dicke steht im Paket der volle Wert (255)
if os.path.exists(ADERN):
    z = np.load(ADERN)
    fertig["arterien"] = (z["co"], z["tri"].astype(np.int32), z["reg"].astype(np.uint8))
    GEBIETE = [str(g) for g in z["gebiete"]]
    DICK["arterien"] = z["dick"]
    print("TEIL arterien   %6d Punkte, %6d Dreiecke" % (len(z["co"]), len(z["tri"])))
    if "vco" in z:
        fertig["venen"] = (z["vco"], z["vtri"].astype(np.int32), np.zeros(len(z["vco"]), dtype=np.uint8))
        DICK["venen"] = z["vdick"]
        print("TEIL venen      %6d Punkte, %6d Dreiecke" % (len(z["vco"]), len(z["vtri"])))
else:
    print("HINWEIS: arbeit/hirn_adern.npz fehlt, das Paket entsteht OHNE Gefäße (erst gehirn_adern.py laufen lassen)")
ADERN_NAMEN = [n for n in ("arterien", "venen") if n in fertig]

# ---- Schattierung in drei Lagen (sonst wäre alles im Inneren schwarz) ----
REICH = 0.014
REICH_WEIT = 0.045   # zweite, weite Schattierung: wie tief sitzt ein Punkt im Großen (Furchengrund, Unterseite, Spalt)
def lage(namen, verdecker_namen, reich=REICH, strahlen=72, marke="AO"):
    verd = [(fertig[n][0], fertig[n][1]) for n in verdecker_namen]
    out = {}
    for n in namen:
        co, tri, _ = fertig[n]
        out[n] = G.schattierung(co, tri, verd, reich, strahlen=strahlen)
        print("%s %-10s min %.2f mittel %.2f  (%.0f s)" % (marke, n, out[n].min(), out[n].mean(), time.time() - t0))
    return out

ao, weit = {}, {}
# Jede Hirnhälfte ohne die andere als Verdecker: sonst ist die Innenfläche im Schnitt schwarz, obwohl sie dann frei liegt
ao.update(lage(["rinde_l"], ["rinde_l", "kleinhirn", "stamm"]))
ao.update(lage(["rinde_r"], ["rinde_r", "kleinhirn", "stamm"]))
ao.update(lage(["kleinhirn", "stamm"], ["rinde_l", "rinde_r", "kleinhirn", "stamm"]))
ao.update(lage(["mark_l", "mark_r"], ["mark_l", "mark_r", "stamm", "kleinhirn"]))
ao.update(lage(["tief", "kammern"], ["tief", "kammern", "stamm"]))
weit.update(lage(["rinde_l"], ["rinde_l", "kleinhirn", "stamm"], REICH_WEIT, 48, "WEIT"))
weit.update(lage(["rinde_r"], ["rinde_r", "kleinhirn", "stamm"], REICH_WEIT, 48, "WEIT"))
weit.update(lage(["kleinhirn", "stamm"], ["rinde_l", "rinde_r", "kleinhirn", "stamm"], REICH_WEIT, 48, "WEIT"))
# Gefäße: Schatten voneinander und vom Gehirn, auf dem sie liegen. Die dem Gehirn zugewandte Seite wird dunkel,
# tiefe Äste treten zurück: daraus entsteht die Tiefe im Geflecht. Der zweite Wert trägt die Dicke.
if ADERN_NAMEN:
    ao.update(lage(ADERN_NAMEN, ADERN_NAMEN + ["rinde_l", "rinde_r", "kleinhirn", "stamm"], 0.010, 48))
    for n in ADERN_NAMEN:
        weit[n] = np.clip(DICK[n] / DICK_VOLL, 0.0, 1.0)

# ---- Zeichenfolge: erst die freien Flächen, dann die verdeckten Zwischenwände ----
# Die Grafikkarte verwirft dann alles früh, was hinter schon Gezeichnetem liegt, statt es teuer einzufärben
# (gemessen 03.12.2026 mit werkzeug/tempo_teile.py). Innerhalb beider Gruppen bleibt die Reihenfolge erhalten.
for name in ("rinde_l", "rinde_r", "kleinhirn", "stamm", "tief", "mark_l", "mark_r"):
    co, tri, reg = fertig[name]
    frei = ao[name][tri].max(axis=1) >= 0.3
    fertig[name] = (co, np.vstack([tri[frei], tri[~frei]]), reg)
    print("FOLGE %-10s %d freie, %d verdeckte Dreiecke" % (name, int(frei.sum()), int((~frei).sum())))

# ---- Wölbung je Punkt (nach dem Umordnen der Dreiecke, die Punkte bleiben an ihrem Platz) ----
kuppe = {}
for name in ("rinde_l", "rinde_r", "kleinhirn", "stamm", "tief"):
    kuppe[name] = G.kruemmung(fertig[name][0], fertig[name][1])
    print("KUPPE %-10s mittel %.2f, Kuppen (>0,7) %d, Kehlen (<0,3) %d" % (name, kuppe[name].mean(), int((kuppe[name] > 0.7).sum()), int((kuppe[name] < 0.3).sum())))

# ---- Zug der Rinde beim Schwund ----
# Die Rinde ist im Atlas ein Streifen: außen die Oberfläche, innen die Grenze zum Marklager. Er besteht aus einzelnen
# Windungs- und Furchenstücken, die mit unsichtbaren Zwischenwänden aneinanderstoßen (etwa jeder fünfte Punkt gehört zu
# einer Zwischenwand). Zieht der Betrachter beim Schwund jeden Punkt entlang seiner eigenen Flächennormale, kommen sich
# Außen- und Innenblatt entgegen und die Zwischenwände rücken auseinander: im Querschnitt zerfiel die erkrankte Seite.
# Deshalb bekommt jeder Punkt eine feste Richtung mit: weg vom Marklager. Sie hängt nur vom Ort ab, nicht von der Fläche,
# also wandern Außenblatt und Zwischenwände an derselben Stelle gemeinsam. Die Länge wächst mit dem Abstand zum Marklager:
# an der Grenze 0 (das Marklager bleibt bei den meisten Formen, wie es ist), außen bis 1. Der Streifen wird also von außen
# her gestaucht, an jeder Stelle um denselben Anteil seiner Dicke. Er kann sich nicht durchdringen und nicht reißen.
from mathutils import Vector as _V
from mathutils.bvhtree import BVHTree as _Baum
from mathutils.kdtree import KDTree as _Punkte
_mco = np.vstack([fertig["mark_l"][0], fertig["mark_r"][0]])
_mtri = np.vstack([fertig["mark_l"][1], fertig["mark_r"][1] + len(fertig["mark_l"][0])])
_baum = _Baum.FromPolygons([_V(v) for v in _mco], _mtri.tolist(), all_triangles=True)
ZUG_TIEFE = 0.0036    # Meter: ab diesem Abstand zum Marklager gilt der volle Zug (bei 1,7 mm Schwund: Streifen bis 47 % dünner)
ZUG_GLATT = 0.0016    # Meter: die Richtung über diesen Umkreis mitteln (nach dem Ort, über Stückgrenzen hinweg)
zug = {}
for name in ("rinde_l", "rinde_r"):
    co, tri, _ = fertig[name]
    richt = np.zeros((len(co), 3)); ab = np.zeros(len(co))
    for i in range(len(co)):
        p = _V(co[i])
        ort, n, _, d = _baum.find_nearest(p)
        drin = (p - ort).dot(n) < 0
        ab[i] = -d if drin else d
        # nah an der Grenze ist die Verbindungslinie zum nächsten Punkt unzuverlässig, dort gilt die Normale des Marklagers
        richt[i] = n if d < 0.0004 else ((ort - p) if drin else (p - ort)).normalized()
    # Richtung glätten nach dem Ort: Punkte zweier Stücke an derselben Stelle bekommen dasselbe Ergebnis. Gemittelt wird nur
    # über Nachbarn mit ähnlicher Richtung: die beiden Wände einer engen Furche liegen dicht beieinander und ziehen
    # entgegengesetzt, sie dürfen sich nicht gegenseitig aufheben (sonst öffnet sich die Furche beim Schwund nicht).
    baum = _Punkte(len(co))
    for i in range(len(co)):
        baum.insert(_V(co[i]), i)
    baum.balance()
    nachbarn = []
    for i in range(len(co)):
        nb = np.array([j for _, j, _ in baum.find_range(_V(co[i]), ZUG_GLATT)])
        nachbarn.append(nb[richt[nb] @ richt[i] > 0.3])
    glatt = richt
    for _ in range(2):
        glatt = np.array([glatt[nb].mean(axis=0) if len(nb) else glatt[i] for i, nb in enumerate(nachbarn)])
    glatt /= np.maximum(np.linalg.norm(glatt, axis=1), 1e-9)[:, None]
    staerke = np.clip(ab / ZUG_TIEFE, 0.0, 1.0)
    feld = glatt * staerke[:, None]
    nrm = G.normalen(co, tri)
    mit = (glatt * nrm).sum(axis=1)
    print("ZUG %-8s Stärke: Mitte %.2f, voll (1) bei %d Punkten, steht (0) bei %d; Richtung mit der Fläche (außen) %d, gegen sie (innen) %d, quer (Zwischenwand) %d" % (
        name, np.median(staerke), int((staerke >= 0.999).sum()), int((staerke <= 0.001).sum()),
        int((mit > 0.5).sum()), int((mit < -0.5).sum()), int((np.abs(mit) <= 0.5).sum())))
    zug[name] = feld.astype(np.float32)

# ---- Paket schreiben ----
alle = np.vstack([fertig[n][0] for n in fertig if n not in ("arterien", "venen")])
mitte = (alle.min(axis=0) + alle.max(axis=0)) / 2
paket = G.Paket(mitte, 10.0)  # 1 Einheit = 10 cm
REG = {"rinde_l": RINDE, "rinde_r": RINDE, "tief": TIEF, "stamm": STAMM, "kammern": ["seitenkammer", "mittelkammer"], "arterien": GEBIETE,
       "venen": ["blutleiter"]}
for name in [n for n in ("rinde_l", "rinde_r", "mark_l", "mark_r", "kammern", "tief", "kleinhirn", "stamm", "arterien", "venen") if n in fertig]:
    co, tri, reg = fertig[name]
    mehr = {"regionen": REG.get(name)}
    if name in DICK:
        mehr["dick_voll"] = DICK_VOLL * 10.0   # in Paket-Einheiten: aTief = 1 heißt diese Dicke
    paket.dazu(name, co, tri, ao[name], reg if name in REG else None, zwei=weit.get(name), drei=kuppe.get(name), vier=zug.get(name), **mehr)

# Mittelpunkte der Bereiche (für Kamerafahrten und Beschriftung), in Web-Koordinaten
anker = {}
for name in [n for n in ("rinde_l", "rinde_r", "tief", "stamm", "kammern", "arterien") if n in fertig]:
    co, tri, reg = fertig[name]
    w = paket.nach_web(co)
    for i, b in enumerate(REG[name]):
        m = reg == i
        if m.any():
            lo, hi = w[m].min(axis=0), w[m].max(axis=0)
            anker[name + ":" + b] = {"mitte": [round(float(v), 4) for v in w[m].mean(axis=0)], "radius": round(float(np.linalg.norm(hi - lo) / 2), 4)}
for name in ("kleinhirn", "mark_l", "mark_r"):
    w = paket.nach_web(fertig[name][0]); lo, hi = w.min(axis=0), w.max(axis=0)
    anker[name] = {"mitte": [round(float(v), 4) for v in w.mean(axis=0)], "radius": round(float(np.linalg.norm(hi - lo) / 2), 4)}

os.makedirs(os.path.join(PROJEKT, "web"), exist_ok=True)
n = paket.schreiben(os.path.join(PROJEKT, "web", "modell_gehirn.js"), "gehirn",
                    {"anker": anker, "quelle": "Z-Anatomy (CC BY-SA 4.0), abgeleitet von BodyParts3D (CC BY-SA 2.1 JP)"})
print("PAKET %.2f MB binär, %d Punkte, %d Dreiecke" % (n / 1e6, sum(t["punkte"] for t in paket.teile), sum(t["dreiecke"] for t in paket.teile)))

# ---- .blend für die Blender-Bilder: saubere Objekte mit Region und Schattierung als Attribut ----
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)
for name, (co, tri, reg) in fertig.items():
    o = G.als_objekt(name, co, tri, reg)
    a = o.data.attributes.new("ao", "FLOAT", "POINT"); a.data.foreach_set("value", ao[name])
    o["regionen"] = json.dumps(REG.get(name, []))
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PROJEKT, "arbeit", "gehirn_fertig.blend"))
print("FERTIG in %.0f s" % (time.time() - t0))
