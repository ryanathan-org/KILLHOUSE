"""Model the campaign's armed guard: clothes over a real build, vest, pouches, headset.

blender -b -P tools/blender/build_guard.py [-- preview.png]
Then: blender -b -P tools/blender/rig_dummies.py -- guard
Colour sits in the vertices, so each guard is one mesh and one draw call.
Front is -Y here, +Z in the game. Metres.
"""
import math
import random
import sys
from pathlib import Path

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector, noise

OUT = Path(__file__).resolve().parents[2] / "public/models/dummies/guard.glb"
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

JACKET, TROUSERS, VEST = (0.085, 0.095, 0.075), (0.07, 0.062, 0.05), (0.03, 0.034, 0.03)
BLACK, CLOTH, SKIN, SOLE, STEEL, GLASS = (0.014, 0.014, 0.016), (0.024, 0.025, 0.028), (0.4, 0.24, 0.17), (0.02, 0.018, 0.015), (0.09, 0.095, 0.1), (0.006, 0.009, 0.013)
pieces = []


def paint(o, color, grain=0.18, worn=None):
    """Vertex colour: uneven dye, dirt towards the ground, wear on the edges."""
    me = o.data
    layer = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    for i, v in enumerate(me.vertices):
        n = noise.noise(v.co * 9) * 0.6 + noise.noise(v.co * 45) * 0.4
        k = 1 + grain * n * 2
        base = color(v.co, v.normal) if callable(color) else color
        dust = max(0, 0.32 - v.co.z) * 0.5
        c = [b * k * (1 - dust) + d * dust for b, d in zip(base, (0.12, 0.1, 0.08))]
        # Hollows are darker: cheap shading that survives the dark rooms.
        c = [x * (0.82 + 0.18 * max(0, v.normal.z * 0.5 + 0.5)) for x in c]
        layer.data[i].color = (*c, 1)
    pieces.append(o)
    return o


def new(name, bm):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    scene.collection.objects.link(o)
    return o


def modify(o, kind, **k):
    m = o.modifiers.new(kind, kind)
    for a, b in k.items():
        setattr(m, a, b)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier=m.name)


def flesh(name, chains, faces, voxel=0.012, smooth=6, folds=None):
    """Spheres strung along lines, melted into one surface."""
    bm = bmesh.new()
    for a, b, ra, rb, *flat in chains:
        a, b = Vector(a), Vector(b)
        fx, fy = flat or (1, 1)
        n = max(2, int((b - a).length / (min(ra, rb) * 0.35)))
        for i in range(n + 1):
            t = i / n
            r = ra + (rb - ra) * t
            bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r, matrix=Matrix.Translation(a.lerp(b, t)) @ Matrix.Diagonal((fx, fy, 1, 1)))
    o = new(name, bm)
    modify(o, "REMESH", mode="VOXEL", voxel_size=voxel)
    modify(o, "SMOOTH", iterations=smooth, factor=0.5)
    if folds:
        normals = [v.normal.copy() for v in o.data.vertices]
        for v, n in zip(o.data.vertices, normals):
            v.co += n * folds(v.co)
    if len(o.data.polygons) * 2 > faces:
        modify(o, "DECIMATE", ratio=faces / (len(o.data.polygons) * 2))
    return o


def box(size, at, turn=(0, 0, 0), bevel=0.012, taper=1.0, segments=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        k = taper if v.co.z > 0 else 1
        v.co = Vector((v.co.x * size[0] * k, v.co.y * size[1], v.co.z * size[2]))
    o = new("box", bm)
    if bevel:
        modify(o, "BEVEL", width=min(bevel, min(size) * 0.45), segments=segments)
    o.data.transform(Matrix.Translation(at) @ Euler(turn).to_matrix().to_4x4())
    return o


def tube(points, r, sides=8):
    bm = bmesh.new()
    rings = []
    P = [Vector(p) for p in points]
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        q = Vector((0, 0, 1)).rotation_difference(d)
        rings.append([bm.verts.new(p + q @ Vector((math.cos(a) * r, math.sin(a) * r, 0))) for a in (2 * math.pi * k / sides for k in range(sides))])
    for a, b in zip(rings, rings[1:]):
        for k in range(sides):
            bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k]))
    bm.faces.new(rings[0][::-1])
    bm.faces.new(rings[-1])
    return new("tube", bm)


both = (-1, 1)


def sleeve_folds(p):
    # Cloth bunches at the elbow and the waist.
    n = noise.noise(Vector((p.x * 9, p.y * 9, p.z * 26)))
    near = max(math.exp(-((p.z - 1.2) / 0.07) ** 2) if abs(p.x) > 0.28 else 0, math.exp(-((p.z - 1.05) / 0.06) ** 2) if abs(p.x) < 0.2 else 0)
    return n * (0.004 + 0.009 * near)


def leg_folds(p):
    n = noise.noise(Vector((p.x * 8, p.y * 8, p.z * 24 + 5)))
    near = max(math.exp(-((p.z - 0.5) / 0.08) ** 2), math.exp(-((p.z - 0.24) / 0.07) ** 2), math.exp(-((p.z - 0.88) / 0.05) ** 2) * 0.7)
    return n * (0.004 + 0.012 * near)


# --- Clothes ---------------------------------------------------------------
chains = [
    ((0, 0.0, 0.975), (0, 0.0, 1.1), 0.125, 0.122, 1.2, 0.88),
    ((0, 0.0, 1.1), (0, 0.005, 1.28), 0.122, 0.14, 1.2, 0.9),
    ((0, 0.005, 1.28), (0, 0.015, 1.4), 0.14, 0.115, 1.28, 0.92),
    ((0, 0.015, 1.4), (0, 0.02, 1.52), 0.085, 0.062),
]
for s in both:
    chains += [
        ((s * 0.03, 0.02, 1.5), (s * 0.15, 0.015, 1.455), 0.05, 0.056),
        ((s * 0.06, 0.015, 1.44), (s * 0.185, 0.015, 1.435), 0.066, 0.07),
        ((s * 0.185, 0.015, 1.435), (s * 0.37, 0.015, 1.2), 0.07, 0.053),
        ((s * 0.37, 0.015, 1.2), (s * 0.505, -0.02, 1.01), 0.053, 0.039),
    ]
# Two seams of stitching darken the shoulders and cuffs.
jacket = paint(flesh("jacket", chains, 6500, folds=sleeve_folds), lambda p, n: tuple(c * (0.72 if abs(p.x) > 0.47 or p.z < 0.9 else 1) for c in JACKET))

chains = [((-0.05, 0.005, 0.95), (0.05, 0.005, 0.95), 0.118, 0.118, 1.05, 0.95)]
for s in both:
    chains += [
        ((s * 0.085, 0.005, 0.92), (s * 0.12, -0.005, 0.52), 0.098, 0.07),
        ((s * 0.12, -0.005, 0.52), (s * 0.135, 0.02, 0.36), 0.068, 0.072),
        ((s * 0.135, 0.02, 0.36), (s * 0.14, 0.025, 0.2), 0.072, 0.058),
    ]
paint(flesh("trousers", chains, 5200, folds=leg_folds), TROUSERS)

# --- Boots -----------------------------------------------------------------
for s in both:
    x = s * 0.142
    boot = flesh("boot", [
        ((x, 0.028, 0.25), (x, 0.03, 0.1), 0.054, 0.05),
        ((x, 0.045, 0.06), (x, -0.06, 0.062), 0.046, 0.048),
        ((x, -0.06, 0.055), (x + s * 0.008, -0.14, 0.045), 0.048, 0.042),
    ], 1100, voxel=0.01, smooth=3)
    for v in boot.data.vertices:
        v.co.z = max(v.co.z, 0.022)
    paint(boot, BLACK, 0.3)
    paint(box((0.098, 0.12, 0.026), (x + s * 0.004, -0.115, 0.014), bevel=0.01), SOLE)
    paint(box((0.088, 0.13, 0.03), (x, 0.015, 0.016), bevel=0.01), SOLE)
    # Knee pad.
    paint(flesh("pad", [((s * 0.121, -0.062, 0.56), (s * 0.124, -0.062, 0.47), 0.05, 0.046, 1.1, 0.55)], 300, voxel=0.012, smooth=2), BLACK)
    for z in (0.555, 0.47):
        paint(tube([(s * 0.122 + 0.078 * math.cos(a), -0.004 + 0.078 * math.sin(a), z) for a in (2 * math.pi * k / 14 for k in range(15))], 0.008, 5), BLACK)

# --- Gloves ----------------------------------------------------------------
for s in both:
    wrist, tip = Vector((s * 0.51, -0.022, 1.0)), Vector((s * 0.565, -0.04, 0.905))
    along = (tip - wrist).normalized()
    side = Vector((0, 1, 0))
    chains = [(wrist, wrist + along * 0.03, 0.036, 0.034), (wrist + along * 0.035, tip, 0.036, 0.03, 0.75, 1.15)]
    for k, long in ((-1.5, 0.062), (-0.5, 0.074), (0.5, 0.07), (1.5, 0.056)):
        base = tip + side * k * 0.0195
        chains.append((base, base + along * long + Vector((-s * 0.012, 0, 0)), 0.0125, 0.0105))
    base = wrist + along * 0.045 - side * 0.034
    chains.append((base, base + along * 0.04 - side * 0.034, 0.015, 0.012))
    paint(flesh("glove", chains, 1000, voxel=0.006, smooth=2), CLOTH, 0.3)

# --- Head: a balaclava and goggles -----------------------------------------
first = len(pieces)
head = flesh("head", [
    ((0, 0.022, 1.5), (0, 0.014, 1.62), 0.069, 0.068),
    ((0, 0.008, 1.68), (0, 0.022, 1.715), 0.094, 0.1, 0.88, 1.06),
    ((0, -0.03, 1.612), (0, -0.02, 1.66), 0.058, 0.07, 1.02, 1),
    ((0, -0.092, 1.648), (0, -0.074, 1.69), 0.017, 0.011),
    ((-0.034, -0.062, 1.7), (0.034, -0.062, 1.7), 0.026, 0.026),
], 3600, voxel=0.007, smooth=5)
paint(head, CLOTH, 0.2)
# Dark goggles on a strap.
paint(flesh("lens", [((-0.04, -0.066, 1.683), (0.04, -0.066, 1.683), 0.029, 0.029, 1, 0.9)], 700, voxel=0.006, smooth=3), GLASS, 0)
paint(tube([(0.0885 * math.sin(a), 0.012 - 0.108 * math.cos(a), 1.69) for a in (0.75 + (2 * math.pi - 1.5) * k / 22 for k in range(23))], 0.009, 5), BLACK)
# Rolled cap edge.
paint(tube([(0.085 * math.sin(a), 0.016 - 0.108 * math.cos(a), 1.728 + 0.012 * math.cos(a)) for a in (2 * math.pi * k / 28 for k in range(29))], 0.0085, 6), CLOTH)

# --- Headset and radio -----------------------------------------------------
paint(tube([(0.091 * math.cos(a), 0.018, 1.70 + 0.121 * math.sin(a)) for a in (math.pi * k / 14 for k in range(15))], 0.007, 6), BLACK)
for s in both:
    paint(flesh("cup", [((s * 0.088, 0.016, 1.665), (s * 0.088, 0.016, 1.69), 0.034, 0.034, 0.5, 0.9)], 260, voxel=0.008, smooth=2), VEST)
paint(tube([(-0.095, -0.004, 1.65), (-0.082, -0.06, 1.615), (-0.045, -0.103, 1.604)], 0.0035, 5), BLACK)

for o in pieces[first:]:
    o.data.transform(Matrix.Translation((0, 0, -0.045)))

# --- Vest ------------------------------------------------------------------
paint(box((0.31, 0.05, 0.34), (0, -0.137, 1.255), (-0.07, 0, 0), 0.02, 0.82), VEST)
paint(box((0.32, 0.05, 0.38), (0, 0.143, 1.27), (0.04, 0, 0), 0.02, 0.84), VEST)
bm = bmesh.new()
rows = []
for z in (1.1, 1.14, 1.29, 1.33):
    out = 0 if z in (1.1, 1.33) else 0.008
    rows.append([bm.verts.new(((0.172 + out) * math.cos(a), 0.003 + (0.138 + out) * math.sin(a), z)) for a in (2 * math.pi * k / 32 for k in range(32))])
for a, b in zip(rows, rows[1:]):
    for k in range(32):
        bm.faces.new((a[k], a[(k + 1) % 32], b[(k + 1) % 32], b[k]))
belt = new("side", bm)
modify(belt, "SOLIDIFY", thickness=0.014, offset=0)
paint(belt, VEST)
for s in both:
    paint(tube([(s * 0.1, -0.128, 1.4), (s * 0.112, -0.085, 1.485), (s * 0.115, 0.015, 1.517), (s * 0.112, 0.1, 1.48), (s * 0.1, 0.14, 1.42)], 0.021, 8), VEST)
# Webbing rows.
for z in (1.16, 1.2, 1.3, 1.34):
    paint(box((0.25 - (z - 1.16) * 0.2, 0.006, 0.016), (0, -0.167 + (z - 1.255) * 0.07, z), bevel=0.002), BLACK)
# Magazine pouches with the tops of the magazines showing.
for x in (-0.085, 0, 0.085):
    paint(box((0.074, 0.05, 0.125), (x, -0.187, 1.165), (-0.05, 0, 0), 0.012), JACKET)
    paint(box((0.056, 0.026, 0.05), (x, -0.185, 1.24), (-0.05, 0, 0), 0.005), BLACK)
    paint(box((0.03, 0.054, 0.012), (x, -0.189, 1.205), (-0.05, 0, 0), 0.003), BLACK)
# Radio on the left of the chest, with its lead, and a small bag on the right side.
paint(box((0.056, 0.036, 0.11), (0.092, -0.172, 1.345), (-0.08, 0, 0.1), 0.008), BLACK)
paint(tube([(0.108, -0.168, 1.395), (0.112, -0.16, 1.5)], 0.0045, 5), BLACK)
paint(tube([(0.085, -0.165, 1.4), (0.07, -0.12, 1.47), (0.085, -0.03, 1.55), (0.09, 0.01, 1.64)], 0.0035, 5), BLACK)
paint(box((0.06, 0.12, 0.13), (-0.196, 0.02, 1.13), (0, 0.08, 0), 0.016), JACKET)
paint(box((0.17, 0.05, 0.2), (0, 0.185, 1.25), (0.04, 0, 0), 0.022), JACKET)

# --- Belt and holster ------------------------------------------------------
paint(tube([(0.158 * math.cos(a), 0.004 + 0.13 * math.sin(a), 0.985) for a in (2 * math.pi * k / 28 for k in range(29))], 0.019, 6), BLACK)
paint(box((0.05, 0.016, 0.036), (0, -0.142, 0.985), bevel=0.004), STEEL)
paint(box((0.045, 0.075, 0.16), (-0.202, -0.008, 0.85), (0.05, -0.05, 0), 0.012), BLACK)
paint(box((0.028, 0.04, 0.075), (-0.204, 0.014, 0.95), (0.35, 0, 0), 0.008), STEEL)
paint(tube([(-0.105 + 0.1 * math.cos(a), 0.0 + 0.1 * math.sin(a), 0.82) for a in (2 * math.pi * k / 18 for k in range(19))], 0.009, 5), BLACK)
paint(box((0.05, 0.1, 0.12), (0.19, 0.005, 0.76), (0, 0.06, 0), 0.014), TROUSERS)

# --- One mesh, one material ------------------------------------------------
mat = bpy.data.materials.new("guard")
mat.use_nodes = True
shader = mat.node_tree.nodes["Principled BSDF"]
shader.inputs["Roughness"].default_value = 0.86
tint = mat.node_tree.nodes.new("ShaderNodeVertexColor")
tint.layer_name = "Color"
mat.node_tree.links.new(tint.outputs["Color"], shader.inputs["Base Color"])
bpy.ops.object.select_all(action="DESELECT")
for o in pieces:
    for p in o.data.polygons:
        p.use_smooth = True
    o.data.materials.clear()
    o.data.materials.append(mat)
    o.select_set(True)
bpy.context.view_layer.objects.active = pieces[0]
bpy.ops.object.join()
skin = bpy.context.view_layer.objects.active
skin.name = "skin"
modify(skin, "TRIANGULATE")
modify(skin, "DECIMATE", ratio=0.62)
print("GUARD", len(skin.data.vertices), "points", len(skin.data.polygons), "faces", [round(c, 2) for c in skin.dimensions])

# What bullets see: clothes and head only, coarse.
hit = skin.copy()
hit.data = skin.data.copy()
hit.name = "hit"
scene.collection.objects.link(hit)
modify(hit, "DECIMATE", ratio=900 / len(hit.data.polygons))
hit.data.materials.clear()
hit.data.color_attributes.remove(hit.data.color_attributes[0])
bpy.ops.export_scene.gltf(filepath=str(OUT), export_format="GLB", export_yup=True, export_animations=False, export_vertex_color="ACTIVE")

if "--" in sys.argv:
    hit.hide_render = True
    scene.render.engine = "BLENDER_EEVEE"
    world = bpy.data.worlds.new("w")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.35, 0.38, 0.42, 1)
    scene.world = world
    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    sun.data.energy = 5
    sun.rotation_euler = (0.9, 0.2, -0.6)
    scene.collection.objects.link(sun)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.type = "ORTHO"
    scene.collection.objects.link(cam)
    scene.camera = cam
    scene.view_settings.exposure = 1.6
    scene.render.resolution_x, scene.render.resolution_y = 520, 900
    out = Path(sys.argv[sys.argv.index("--") + 1])
    for i, (turn, z, size) in enumerate(((0, 0.92, 1.95), (0.7, 0.92, 1.95), (2.6, 0.92, 1.95), (0.35, 1.5, 0.75))):
        cam.data.ortho_scale = size
        cam.location = (math.sin(turn) * 5, -math.cos(turn) * 5, z)
        cam.rotation_euler = (math.pi / 2, 0, turn)
        scene.render.filepath = str(out.with_name(f"{out.stem}{i}.png"))
        bpy.ops.render.render(write_still=True)
