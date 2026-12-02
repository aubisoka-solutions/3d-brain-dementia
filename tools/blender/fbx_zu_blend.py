# -*- coding: utf-8 -*-
"""Wandelt eine Z-Anatomy-FBX einmalig in eine .blend um (danach in Sekunden geöffnet statt in Minuten):
nur Meshes, Etiketten weg, Weltlage eingebacken, der Atlas-Pfad steht als Eigenschaft „pfad“ am Objekt.
Aufruf: blender -b --python fbx_zu_blend.py -- <fbx> <ziel.blend>
import bpy, sys

fbx, ziel = sys.argv[sys.argv.index("--") + 1:][:2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=fbx)


def kette(o):
    k = []
    while o.parent:
        o = o.parent
        k.append(o.name.strip())
    return k


behalten = []
for o in list(bpy.data.objects):
    n = o.name.strip()
    if o.type == "MESH" and not (n.endswith(".j") or n.endswith(".t")) and len(o.data.vertices) >= 24:
        behalten.append(o)
pfade = {o.name: " < ".join(kette(o)) for o in behalten}  # erst alle Pfade lesen, solange die Hierarchie noch steht
for o in behalten:
    mw = o.matrix_world.copy()
    o["pfad"] = pfade[o.name]
    o.parent = None
    o.matrix_world = mw
for o in [o for o in bpy.data.objects if o not in behalten]:
    bpy.data.objects.remove(o, do_unlink=True)
for o in behalten:
    o.name = o.name.strip()
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=ziel, compress=True)
print("BLEND", len(behalten), "Meshes,", sum(len(o.data.vertices) for o in behalten), "Punkte ->", ziel)
