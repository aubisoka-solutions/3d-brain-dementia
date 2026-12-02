# -*- coding: utf-8 -*-
"""Holt die Hirnarterien aus cardio_roh.blend und legt sie als arbeit/hirn_adern.npz ab (Blender-Koordinaten).
Aufruf: blender -b arbeit/cardio_roh.blend --python blender/gehirn_adern.py -- <projektordner>
import bpy, sys, os, re
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gemeinsam as G

PROJEKT = sys.argv[sys.argv.index("--") + 1]
JA = re.compile(r"cerebral artery|Basilar artery|cerebellar artery|communicating artery|striate|Pericallosal|Callosomarginal|"
                r"choroidal artery|Internal carotid artery|Vertebral artery", re.I)
NEIN = re.compile(r"Ophthalmic|External carotid|vein|sinus|plexus|spinal", re.I)
# Versorgungsgebiete (Reihenfolge = Nummer im Paket): vordere, mittlere, hintere Hirnarterie, Stamm und Kleinhirn
GEBIET = [("vordere", r"Anterior cerebral|Pericallosal|Callosomarginal|Anterior communicating"),
          ("mittlere", r"Middle cerebral|Insular branches|striate"),
          ("hintere", r"Posterior cerebral|Posterior communicating"),
          ("stamm", r"Basilar|Vertebral|cerebellar"),
          ("hals", r"Internal carotid")]
teile, namen = [], []
for o in bpy.data.objects:
    if o.type != "MESH":
        continue
    text = o.name + " < " + o.get("pfad", "")
    kopf = text.split(" < ")
    nah = " < ".join(kopf[:4])  # der Name und die nächsten Eltern entscheiden
    if not JA.search(nah) or NEIN.search(nah):
        continue
    co, tri = G.mesh_lesen(o)
    if co[:, 2].max() < 1.56:
        continue
    reg = next((i for i, (_, m) in enumerate(GEBIET) if re.search(m, nah)), 4)
    teile.append((co, tri, reg)); namen.append(o.name)
co, tri, reg = G.verbinden(teile)
oben = (co[tri[:, 0], 2] > 1.553) & (co[tri[:, 1], 2] > 1.553) & (co[tri[:, 2], 2] > 1.553)
co, tri, reg = G.aufraeumen(co, tri[oben], reg)
print("ADERN roh:", len(namen), "Meshes,", len(co), "Punkte")
co, tri, reg = G.vereinfachen(co, tri, reg, 0.32)
np.savez(os.path.join(PROJEKT, "arbeit", "hirn_adern.npz"), co=co, tri=tri, reg=reg, gebiete=np.array([g for g, _ in GEBIET]))
print("ADERN fertig:", len(co), "Punkte,", len(tri), "Dreiecke; je Gebiet", [int((reg == i).sum()) for i in range(len(GEBIET))])
print("NAMEN", sorted(set(re.sub(r"\.[lr]$", "", n) for n in namen)))
