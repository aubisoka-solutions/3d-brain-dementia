# -*- coding: utf-8 -*-
"""Schritt 1 Gehirn: FBX einlesen, nur das Gehirn behalten, als .blend sichern, drei Probebilder (Workbench).
Aufruf: blender -b --python gehirn_roh.py -- <NervousSystem.fbx> <ziel.blend> <bildordner>
import bpy, sys, math, os
from mathutils import Vector

fbx, ziel, bilder = sys.argv[sys.argv.index("--") + 1:][:3]
os.makedirs(bilder, exist_ok=True)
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
    k = kette(o)
    name = o.name.strip()
    im_hirn = "Brain.g" in k
    etikett = name.endswith(".j") or name.endswith(".t") or o.type != "MESH"
    if im_hirn and not etikett and len(o.data.vertices) >= 30:
        behalten.append(o)

# Weltlage einbacken, Eltern lösen, Rest löschen
pfade = {o.name: " < ".join(kette(o)) for o in behalten}  # erst alle Pfade lesen, solange die Hierarchie noch steht
for o in behalten:
    mw = o.matrix_world.copy()
    o["pfad"] = pfade[o.name]
    o.parent = None
    o.matrix_world = mw
weg = [o for o in bpy.data.objects if o not in behalten]
for o in weg:
    bpy.data.objects.remove(o, do_unlink=True)
for o in behalten:
    o.name = o.name.strip()
bpy.ops.outliner.orphans_purge(do_recursive=True)
print("GEHIRN", len(behalten), "Meshes,", sum(len(o.data.vertices) for o in behalten), "Punkte")

# Kasten
lo = Vector((1e9, 1e9, 1e9)); hi = Vector((-1e9, -1e9, -1e9))
for o in behalten:
    for c in o.bound_box:
        p = o.matrix_world @ Vector(c)
        lo = Vector(map(min, lo, p)); hi = Vector(map(max, hi, p))
mitte = (lo + hi) / 2; groesse = (hi - lo)
print("KASTEN", [round(v, 4) for v in lo], [round(v, 4) for v in hi])
bpy.ops.wm.save_as_mainfile(filepath=ziel)

# Probebilder: Farbe je Material der Vorlage, Workbench
sz = bpy.context.scene
sz.render.engine = "BLENDER_WORKBENCH"
sz.display.shading.light = "STUDIO"
sz.display.shading.color_type = "MATERIAL"
sz.display.shading.show_cavity = True
sz.display.shading.cavity_type = "BOTH"
sz.render.resolution_x = 1100; sz.render.resolution_y = 900
sz.render.film_transparent = False
welt = bpy.data.worlds.new("w"); sz.world = welt
kam_d = bpy.data.cameras.new("kam"); kam = bpy.data.objects.new("kam", kam_d); sz.collection.objects.link(kam)
sz.camera = kam; kam_d.lens = 70
ziel_leer = bpy.data.objects.new("ziel", None); sz.collection.objects.link(ziel_leer); ziel_leer.location = mitte
tr = kam.constraints.new("TRACK_TO"); tr.target = ziel_leer; tr.track_axis = "TRACK_NEGATIVE_Z"; tr.up_axis = "UP_Y"
abstand = max(groesse) * 3.2


def bild(name, richtung, verstecke=None):
    for o in behalten:
        o.hide_render = bool(verstecke and verstecke(o))
    kam.location = mitte + Vector(richtung).normalized() * abstand
    sz.render.filepath = os.path.join(bilder, name)
    bpy.ops.render.render(write_still=True)


bild("roh_links.png", (1, -0.15, 0.1))
bild("roh_oben.png", (0.01, -0.05, 1))
bild("roh_vorn.png", (0.05, -1, 0.1))
# Innenblick: linke Hälfte (x>0) der Rinde und des Marklagers weg
bild("roh_innen.png", (1, -0.1, 0.1), lambda o: o.name.endswith(".l") or (o.matrix_world @ Vector(o.bound_box[0])).x > 0.002)
bild("roh_ohne_rinde.png", (1, -0.25, 0.25), lambda o: any(w in o.get("pfad", "") for w in ("lobe.g", "sulci.g", "Insula.g")))
print("BILDER fertig")
