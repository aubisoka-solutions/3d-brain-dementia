# -*- coding: utf-8 -*-
"""Holt die Hirnarterien und die Blutleiter (venöse Sinus der harten Hirnhaut) aus cardio_roh.blend und legt sie als
arbeit/hirn_adern.npz ab (Blender-Koordinaten).
- sauber am Hals abgeschnitten und verschlossen (vorher: ausgefranste Dreiecke)
- so viele Punkte, wie in ein Paket mit 16-Bit-Index passen (vorher auf 32 % gedrückt, die Rohre wurden kantig)
- Dicke je Punkt (für Farbe, Glanz und Puls im Betrachter)
Der Atlas (Z-Anatomy) enthält die Blutleiter und die innere Drosselvene, aber KEINE oberflächlichen Hirnvenen.
Es wird nichts dazuerfunden: die feinen Äderchen auf der Rinde sind im Betrachter eine Oberflächen-Zeichnung.
Aufruf: blender -b arbeit/cardio_roh.blend --python blender/gehirn_adern.py -- <projektordner>
import bpy, sys, os, re, time
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gemeinsam as G

PROJEKT = sys.argv[sys.argv.index("--") + 1]
t0 = time.time()
HOEHE = 1.553          # Schnitt am Hals (das Gehirn-Modell endet bei 1,535)
HOECHST_PUNKTE = 50000  # unter 65535 reicht ein 16-Bit-Index; mehr Punkte kosten am schwachen Rechner Zeit, ohne runder zu wirken

JA = re.compile(r"cerebral artery|Basilar artery|cerebellar artery|communicating artery|striate|Pericallosal|Callosomarginal|"
                r"choroidal artery|Internal carotid artery|Vertebral artery", re.I)
NEIN = re.compile(r"Ophthalmic|External carotid|vein|sinus|plexus|spinal", re.I)
# Versorgungsgebiete (Reihenfolge = Nummer im Paket): vordere, mittlere, hintere Hirnarterie, Stamm und Kleinhirn
GEBIET = [("vordere", r"Anterior cerebral|Pericallosal|Callosomarginal|Anterior communicating"),
          ("mittlere", r"Middle cerebral|Insular branches|striate"),
          ("hintere", r"Posterior cerebral|Posterior communicating"),
          ("stamm", r"Basilar|Vertebral|cerebellar"),
          ("hals", r"Internal carotid")]
# Blutleiter: nur der eigene Name zählt (die Eltern heißen „Cranial veins“, darunter hängen auch Gesichtsvenen)
# Ohne „Basilar venous plexus“: im Atlas eine flache Platte mit gezacktem Rand, kein Rohr (03.12.2026 angesehen)
VENE_JA = re.compile(r"sinus|Confluence of sinuses|Internal jugular vein", re.I)
VENE_NEIN = re.compile(r"Coronary|carotid sinus|Renal|Aortic|Maxillary|Frontal sinus|Sphenoid|Ethmoid", re.I)

arterien, venen, a_namen, v_namen = [], [], [], []
for o in bpy.data.objects:
    if o.type != "MESH":
        continue
    text = o.name + " < " + o.get("pfad", "")
    nah = " < ".join(text.split(" < ")[:4])  # der Name und die nächsten Eltern entscheiden
    if JA.search(nah) and not NEIN.search(nah):
        co, tri = G.mesh_lesen_gekappt(o, HOEHE)
        if len(tri) and co[:, 2].max() >= 1.56:
            reg = next((i for i, (_, m) in enumerate(GEBIET) if re.search(m, nah)), 4)
            arterien.append((co, tri, reg)); a_namen.append(o.name)
    elif VENE_JA.search(o.name) and not VENE_NEIN.search(o.name):
        co, tri = G.mesh_lesen_gekappt(o, HOEHE)
        if len(tri) and co[:, 2].max() >= 1.56:
            venen.append((co, tri, 0)); v_namen.append(o.name)


def fertig(teile, art):
    co, tri, reg = G.verbinden(teile)
    co, tri, reg = G.aufraeumen(co, tri, reg)
    roh = len(co)
    co, tri, reg = G.vereinfachen(co, tri, reg, min(0.85, HOECHST_PUNKTE / roh))
    d = G.dicke(co, tri)
    print("%s: %d Meshes, roh %d Punkte, fertig %d Punkte, %d Dreiecke; Dicke mm min %.2f mittel %.2f max %.2f  (%.0f s)"
          % (art, len(teile), roh, len(co), len(tri), d.min() * 1000, d.mean() * 1000, d.max() * 1000, time.time() - t0))
    return co, tri, reg, d


aco, atri, areg, adick = fertig(arterien, "ARTERIEN")
print("   je Gebiet", [int((areg == i).sum()) for i in range(len(GEBIET))])
print("   NAMEN", sorted(set(re.sub(r"\.[lr]$", "", n) for n in a_namen)))
daten = dict(co=aco, tri=atri, reg=areg, dick=adick, gebiete=np.array([g for g, _ in GEBIET]))
if venen:
    vco, vtri, _, vdick = fertig(venen, "BLUTLEITER")
    print("   NAMEN", sorted(set(re.sub(r"\.[lr]$", "", n) for n in v_namen)))
    daten.update(vco=vco, vtri=vtri, vdick=vdick)
else:
    print("HINWEIS: keine Blutleiter gefunden, das Paket entsteht OHNE Venen")
np.savez(os.path.join(PROJEKT, "arbeit", "hirn_adern.npz"), **daten)
print("FERTIG in %.0f s" % (time.time() - t0))
