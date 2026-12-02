# -*- coding: utf-8 -*-
"""Realistisches Standbild mit Cycles aus gehirn_fertig.blend oder koerper_fertig.blend.
Gewebe: Principled BSDF mit Streuung unter der Oberfläche, die eingerechnete Schattierung (Attribut „ao“) dunkelt die Furchen.
Dient als Ladebild und als Ersatzbild, wenn ein Gerät kein 3D darstellen kann.
Aufruf: blender -b arbeit/gehirn_fertig.blend --python blender/standbild.py -- gehirn <ziel.png>
        blender -b arbeit/koerper_fertig.blend --python blender/standbild.py -- koerper <ziel.png>
import bpy, sys, json, math
from mathutils import Vector

art, ziel = sys.argv[sys.argv.index("--") + 1:][:2]
sz = bpy.context.scene
sz.render.engine = "CYCLES"
pr = bpy.context.preferences.addons["cycles"].preferences
try:
    pr.compute_device_type = "OPTIX"
    pr.get_devices()
    for d in pr.devices:
        d.use = d.type in ("OPTIX", "CUDA")
    sz.cycles.device = "GPU"
except Exception as e:  # ohne Grafikkarte rechnet der Prozessor, nur langsamer
    print("HINWEIS: keine Grafikkarte für Cycles, es rechnet der Prozessor:", e)
sz.cycles.samples = 160
sz.cycles.use_denoising = True
sz.render.film_transparent = True
sz.view_settings.view_transform = "Standard"
sz.view_settings.look = "None"


def gewebe(name, farbe, tal, rauheit=0.42, streuung=0.12, lack=0.25, ton=None, alpha=None):
    """ton: {Bereichsnummer: Farbe} färbt nach dem Attribut „region“."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    ao = nt.nodes.new("ShaderNodeAttribute"); ao.attribute_name = "ao"
    rampe = nt.nodes.new("ShaderNodeValToRGB")
    rampe.color_ramp.elements[0].position = 0.05; rampe.color_ramp.elements[0].color = (*tal, 1)
    rampe.color_ramp.elements[1].position = 0.85; rampe.color_ramp.elements[1].color = (1, 1, 1, 1)
    nt.links.new(ao.outputs["Fac"], rampe.inputs["Fac"])
    mal = nt.nodes.new("ShaderNodeMixRGB"); mal.blend_type = "MULTIPLY"; mal.inputs["Fac"].default_value = 1
    if ton:
        reg = nt.nodes.new("ShaderNodeAttribute"); reg.attribute_name = "region"
        n = max(ton) + 1
        r2 = nt.nodes.new("ShaderNodeValToRGB"); r2.color_ramp.interpolation = "CONSTANT"
        el = r2.color_ramp.elements
        for i in range(n):
            e = el[i] if i < 2 else el.new(0)
            e.position = i / n; e.color = (*ton.get(i, farbe), 1)
        teil = nt.nodes.new("ShaderNodeMath"); teil.operation = "DIVIDE"; teil.inputs[1].default_value = n
        plus = nt.nodes.new("ShaderNodeMath"); plus.operation = "ADD"; plus.inputs[1].default_value = 0.5
        nt.links.new(reg.outputs["Fac"], plus.inputs[0]); nt.links.new(plus.outputs[0], teil.inputs[0])
        nt.links.new(teil.outputs[0], r2.inputs["Fac"]); nt.links.new(r2.outputs["Color"], mal.inputs["Color1"])
    else:
        mal.inputs["Color1"].default_value = (*farbe, 1)
    nt.links.new(rampe.outputs["Color"], mal.inputs["Color2"])
    nt.links.new(mal.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rauheit
    for feld, wert in (("Subsurface Weight", streuung), ("Coat Weight", lack), ("Coat Roughness", 0.3)):
        if feld in b.inputs:
            b.inputs[feld].default_value = wert
    if "Subsurface Radius" in b.inputs:
        b.inputs["Subsurface Radius"].default_value = (0.012, 0.005, 0.003)
    if alpha is not None:  # Glas-Haut: am Rand dichter, in der Fläche fast durchsichtig
        lw = nt.nodes.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.35
        mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = alpha
        nt.links.new(lw.outputs["Facing"], mul.inputs[0]); nt.links.new(mul.outputs[0], b.inputs["Alpha"])
    return m


def hex3(h):
    h = h.lstrip("#")
    return tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))


def setze(obj, mat):
    obj.data.materials.clear(); obj.data.materials.append(mat)
    for p in obj.data.polygons:
        p.use_smooth = True


O = bpy.data.objects
if art == "gehirn":
    rinde = gewebe("rinde", hex3("#d4a595"), hex3("#5a2422"))
    setze(O["rinde_l"], rinde); setze(O["rinde_r"], rinde)
    setze(O["kleinhirn"], gewebe("kleinhirn", hex3("#cf9584"), hex3("#52211f")))
    setze(O["stamm"], gewebe("stamm", hex3("#e3c6ae"), hex3("#6f4d43")))
    for n in ("mark_l", "mark_r", "kammern", "tief", "arterien"):
        if n in O:
            O[n].hide_render = True
    sichtbar = [O[n] for n in ("rinde_l", "rinde_r", "kleinhirn", "stamm")]
    richtung, breite, hoehe, brennweite = Vector((1.0, -0.62, 0.22)), 1400, 1100, 85
else:
    organ_ton = {"gehirn": "#d4a595", "auge": "#f1ece4", "innenohr": "#e3d2b0", "lunge": "#d68e89", "luftwege": "#ead8cb", "herz": "#a5302b", "leber": "#7b3d2b",
                 "magen": "#d79d88", "speiseroehre": "#d6a48f", "darm": "#d9a78d", "pankreas": "#e0bd86", "niere": "#8a3f33", "harnwege": "#e0c9a6",
                 "blase": "#e2c48b", "prostata": "#c99a84"}
    regs = json.loads(O["organe"]["regionen"])
    setze(O["organe"], gewebe("organe", hex3("#d6a591"), hex3("#4f1f1c"), ton={i: hex3(organ_ton[r]) for i, r in enumerate(regs)}, lack=0.4))
    setze(O["skelett"], gewebe("skelett", hex3("#ece3d0"), hex3("#6e5c47"), rauheit=0.6, streuung=0.05, lack=0.05))
    setze(O["gelenke"], gewebe("gelenke", hex3("#cbdbe2"), hex3("#7d939c"), rauheit=0.4, streuung=0.05))
    setze(O["gefaesse"], gewebe("gefaesse", hex3("#b92e28"), (1, 1, 1), rauheit=0.32, lack=0.5))
    haut = gewebe("haut", hex3("#f0d2c0"), (1, 1, 1), rauheit=0.5, streuung=0.0, lack=0.0, alpha=0.5)
    haut.blend_method = "BLEND" if hasattr(haut, "blend_method") else haut.blend_method
    setze(O["haut"], haut)
    O["nerven"].hide_render = True
    sichtbar = [O["haut"]]
    richtung, breite, hoehe, brennweite = Vector((0.3, -1.0, 0.05)), 900, 1500, 90
    sz.cycles.transparent_max_bounces = 24

lo = Vector((1e9,) * 3); hi = Vector((-1e9,) * 3)
for o in sichtbar:
    for c in o.bound_box:
        p = o.matrix_world @ Vector(c)
        lo = Vector(map(min, lo, p)); hi = Vector(map(max, hi, p))
mitte = (lo + hi) / 2; gr = hi - lo; r = max(gr) / 2

kd = bpy.data.cameras.new("kam"); kam = bpy.data.objects.new("kam", kd); sz.collection.objects.link(kam); sz.camera = kam
kd.lens = brennweite
leer = bpy.data.objects.new("ziel", None); sz.collection.objects.link(leer); leer.location = mitte
tr = kam.constraints.new("TRACK_TO"); tr.target = leer; tr.track_axis = "TRACK_NEGATIVE_Z"; tr.up_axis = "UP_Y"
sz.render.resolution_x, sz.render.resolution_y = breite, hoehe
# Blender legt die 36 mm des Sensors an die LÄNGERE Bildseite: beim Hochformat ist das die Höhe
halb = math.atan((36 / 2) / brennweite) * (min(1.0, hoehe / breite) if art == "gehirn" else 1.0)
kam.location = mitte + richtung.normalized() * (r / math.tan(halb) * (1.12 if art == "gehirn" else 1.06))


def licht(name, ort, staerke, groesse, farbe=(1, 1, 1)):
    d = bpy.data.lights.new(name, "AREA"); d.energy = staerke; d.size = groesse; d.color = farbe
    o = bpy.data.objects.new(name, d); sz.collection.objects.link(o); o.location = mitte + Vector(ort) * r
    c = o.constraints.new("TRACK_TO"); c.target = leer; c.track_axis = "TRACK_NEGATIVE_Z"; c.up_axis = "UP_Y"


k = r * r  # Lichtstärke wächst mit der Größe des Motivs
licht("haupt", (2.2, -2.6, 2.4), 210 * k, r * 2.5, (1.0, 0.96, 0.92))
licht("fuell", (-2.8, -1.6, 0.4), 55 * k, r * 3.5, (0.9, 0.95, 1.0))
licht("kante", (-0.8, 2.8, 2.2), 150 * k, r * 2.0)
welt = bpy.data.worlds.new("welt"); sz.world = welt; welt.use_nodes = True
welt.node_tree.nodes["Background"].inputs["Color"].default_value = (0.75, 0.78, 0.8, 1)
welt.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.22

sz.render.filepath = ziel
sz.render.image_settings.file_format = "PNG"
sz.render.image_settings.color_mode = "RGBA"
bpy.ops.render.render(write_still=True)
print("STANDBILD", art, "->", ziel)
