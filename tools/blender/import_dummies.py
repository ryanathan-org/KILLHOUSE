"""Turn the supplied character models into shooting dummies and one floor prop.

blender -b -P tools/blender/import_dummies.py -- <folder with the unpacked zips> [names...]
Output: public/models/dummies/<name>.glb, feet on the ground, facing +Z, with a
light `hit` mesh for bullets beside the drawn `skin` mesh.
"""
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

SRC = Path(sys.argv[sys.argv.index("--") + 1])
ONLY = sys.argv[sys.argv.index("--") + 2:]
OUT = Path(__file__).resolve().parents[2] / "public/models/dummies"
OUT.mkdir(parents=True, exist_ok=True)


def image(path, size=1024):
    im = bpy.data.images.load(str(path))
    if max(im.size) > size:
        im.scale(size, size)
    return im


def material(name, color=(1, 1, 1), tex=None, rough=0.7, alpha=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    if tex:
        n = m.node_tree.nodes.new("ShaderNodeTexImage")
        n.image = tex
        m.node_tree.links.new(n.outputs["Color"], b.inputs["Base Color"])
        if alpha:
            m.node_tree.links.new(n.outputs["Alpha"], b.inputs["Alpha"])
    return m


def start(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    (bpy.ops.import_scene.gltf if str(path).endswith("glb") else bpy.ops.wm.obj_import)(filepath=str(path))
    ms = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    for o in ms:
        o.data = o.data.copy()
        o.data.transform(o.matrix_world)
        o.parent = None
        o.matrix_world = Matrix()
    for o in [o for o in bpy.data.objects if o.type != "MESH"]:
        bpy.data.objects.remove(o)
    return ms


def thin(ob, n):
    if len(ob.data.polygons) > n:
        m = ob.modifiers.new("d", "DECIMATE")
        m.ratio = n / len(ob.data.polygons)
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.modifier_apply(modifier="d")


def finish(name, ms, height, faces, weld=0.0):
    bpy.ops.object.select_all(action="DESELECT")
    for o in ms:
        o.select_set(True)
    bpy.context.view_layer.objects.active = ms[0]
    if len(ms) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    if weld:
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.mesh.remove_doubles(threshold=weld)
        bpy.ops.object.mode_set(mode="OBJECT")
    P = [v.co for v in o.data.vertices]
    lo, hi = (Vector([f(p[i] for p in P) for i in range(3)]) for f in (min, max))
    s = height / (hi.z - lo.z)
    o.data.transform(Matrix.Scale(s, 4) @ Matrix.Translation((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z)))
    o.name = "skin"
    thin(o, faces)
    for p in o.data.polygons:
        p.use_smooth = True
    hit = o.copy()
    hit.data = o.data.copy()
    hit.name = "hit"
    bpy.context.scene.collection.objects.link(hit)
    thin(hit, 900)
    hit.data.materials.clear()
    while hit.data.uv_layers:
        hit.data.uv_layers.remove(hit.data.uv_layers[0])
    bpy.ops.export_scene.gltf(filepath=str(OUT / f"{name}.glb"), export_format="GLB", export_yup=True, export_image_format="WEBP", export_image_quality=84, export_animations=False)
    print("DUMMY", name, len(o.data.polygons), [round(x, 2) for x in o.dimensions], flush=True)


if not ONLY or "imposter" in ONLY:
    ms = start(SRC / "imposter_x/WhenTheImposterIsSus.obj")
    finish("imposter", ms, 0.95, 16000)

if not ONLY or "rumi" in ONLY:
    ms = start(next(SRC.glob("rumi*/source/*.glb")))
    tex = {"MI_LoanFloat_Body": "r1", "MI_LoanFloat_Body_UV2": "r0a", "MI_LoanFloat_Eyes": "r8", "MI_LoanFloat_FaceAcc": "r5", "MI_LoanFloat_Head": "r8"}
    keep = []
    for o in ms:
        n = o.data.materials[0].name
        if n in tex:
            o.data.materials[0] = material(n, tex=image(SRC / f"{tex[n]}.png"), alpha=n.endswith("UV2"))
            # The textures came loose from the model, for the other V direction.
            for d in o.data.uv_layers[0].data:
                d.uv.y = 1 - d.uv.y
            keep.append(o)
        else:
            bpy.data.objects.remove(o)
    finish("rumi", keep, 1.75, 30000)

if not ONLY or "male" in ONLY:
    # The untextured base gets skin, hair, a shirt, trousers and shoes.
    ms = start(SRC / "male_x/Decimated Cartoon.OBJ")
    o = ms[0]
    o.data.materials.clear()
    for name, color, rough in (("skin", (0.62, 0.38, 0.27), 0.6), ("shirt", (0.035, 0.05, 0.075), 0.85), ("trousers", (0.09, 0.085, 0.07), 0.9), ("shoes", (0.02, 0.02, 0.02), 0.6), ("hair", (0.05, 0.03, 0.02), 0.6)):
        o.data.materials.append(material(name, color, rough=rough))
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.separate(type="LOOSE")
    bpy.ops.object.mode_set(mode="OBJECT")
    pieces = [x for x in bpy.context.scene.objects if x.type == "MESH"]
    Z = [v.co.z for x in pieces for v in x.data.vertices]
    z0, h = min(Z), max(Z) - min(Z)
    for x in pieces:
        X = [v.co.x for v in x.data.vertices]
        zs = [v.co.z for v in x.data.vertices]
        low, wide = (min(zs) - z0) / h, (max(X) - min(X)) / h
        print("PIECE", len(x.data.polygons), round(low, 2), round((max(zs) - z0) / h, 2), round(wide, 3))
        normals = [v.normal.copy() for v in x.data.vertices]
        grow = {}
        for p in x.data.polygons:
            t, out = (p.center.z - z0) / h, abs(p.center.x) / h
            if low > 0.8:
                k = 4 if wide > 0.05 else 0
            elif t < 0.05:
                k = 3
            elif t < 0.5 and out < 0.24:
                k = 2
            elif t < 0.815 and out < 0.27 and not (t > 0.79 and out < 0.05):
                k = 1
            else:
                k = 0
            p.material_index = k
            for v in p.vertices:
                grow[v] = max(grow.get(v, 0), (0, 0.007, 0.011, 0.008, 0)[k] * h)
        for v, g in grow.items():
            x.data.vertices[v].co += normals[v] * g
    finish("male", pieces, 1.72, 22000)

if not ONLY or "mita" in ONLY:
    ms = start(next(SRC.glob("mita*/source/*.glb")))
    for i in bpy.data.images:
        if i.size[0] > 1024:
            i.scale(1024, 1024)
    # Its chunks share borders: weld first, or thinning tears holes along them.
    finish("mita", ms, 1.68, 40000, 1e-5)
