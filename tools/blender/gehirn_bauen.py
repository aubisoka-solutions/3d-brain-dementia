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
ANTEIL = {"mark_l": 0.22, "mark_r": 0.22, "kleinhirn": 0.42, "stamm": 0.55, "kammern": 0.6, "tief": 0.85}
fertig = {}
for name, teile in gruppen.items():
    co, tri, reg = G.verbinden(teile)
    # alles unterhalb des verlängerten Marks abschneiden (ein Stiel des Hypothalamus reicht im Atlas bis in den Hals)
    unten = 1.535
    behalten = (co[tri[:, 0], 2] > unten) & (co[tri[:, 1], 2] > unten) & (co[tri[:, 2], 2] > unten)
    co, tri, reg = G.aufraeumen(co, tri[behalten], reg)
    vorher = len(co)
    co, tri, reg = G.vereinfachen(co, tri, reg, ANTEIL.get(name, 1.0))
    fertig[name] = (co, tri, reg)
    print("VOLUMEN %-10s %+.6f" % (name, G.volumen(co, tri)))
    print("TEIL %-10s %6d -> %6d Punkte, %6d Dreiecke" % (name, vorher, len(co), len(tri)))

# ---- Hirnarterien (aus gehirn_adern.py), falls vorhanden ----
ADERN = os.path.join(PROJEKT, "arbeit", "hirn_adern.npz")
GEBIETE = []
if os.path.exists(ADERN):
    z = np.load(ADERN)
    fertig["arterien"] = (z["co"], z["tri"].astype(np.int32), z["reg"].astype(np.uint8))
    GEBIETE = [str(g) for g in z["gebiete"]]
    print("TEIL arterien   %6d Punkte, %6d Dreiecke" % (len(z["co"]), len(z["tri"])))
else:
    print("HINWEIS: arbeit/hirn_adern.npz fehlt, das Paket entsteht OHNE Arterien (erst gehirn_adern.py laufen lassen)")

# ---- Schattierung in drei Lagen (sonst wäre alles im Inneren schwarz) ----
REICH = 0.014
def lage(namen, verdecker_namen):
    verd = [(fertig[n][0], fertig[n][1]) for n in verdecker_namen]
    out = {}
    for n in namen:
        co, tri, _ = fertig[n]
        out[n] = G.schattierung(co, tri, verd, REICH)
        print("AO %-10s min %.2f mittel %.2f  (%.0f s)" % (n, out[n].min(), out[n].mean(), time.time() - t0))
    return out

ao = {}
# Jede Hirnhälfte ohne die andere als Verdecker: sonst ist die Innenfläche im Schnitt schwarz, obwohl sie dann frei liegt
ao.update(lage(["rinde_l"], ["rinde_l", "kleinhirn", "stamm"]))
ao.update(lage(["rinde_r"], ["rinde_r", "kleinhirn", "stamm"]))
ao.update(lage(["kleinhirn", "stamm"], ["rinde_l", "rinde_r", "kleinhirn", "stamm"]))
ao.update(lage(["mark_l", "mark_r"], ["mark_l", "mark_r", "stamm", "kleinhirn"]))
ao.update(lage(["tief", "kammern"], ["tief", "kammern", "stamm"]))
if "arterien" in fertig:
    ao["arterien"] = np.ones(len(fertig["arterien"][0]), dtype=np.float32)

# ---- Paket schreiben ----
alle = np.vstack([fertig[n][0] for n in fertig if n != "arterien"])
mitte = (alle.min(axis=0) + alle.max(axis=0)) / 2
paket = G.Paket(mitte, 10.0)  # 1 Einheit = 10 cm
REG = {"rinde_l": RINDE, "rinde_r": RINDE, "tief": TIEF, "stamm": STAMM, "kammern": ["seitenkammer", "mittelkammer"], "arterien": GEBIETE}
for name in [n for n in ("rinde_l", "rinde_r", "mark_l", "mark_r", "kammern", "tief", "kleinhirn", "stamm", "arterien") if n in fertig]:
    co, tri, reg = fertig[name]
    paket.dazu(name, co, tri, ao[name], reg if name in REG else None, regionen=REG.get(name))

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
