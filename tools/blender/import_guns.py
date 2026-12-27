"""Turn the supplied gun GLBs (gun_models/supplied) into game models.

blender -b -P tools/blender/import_guns.py -- [ids...]
Output: public/models/guns/<id>.glb with the parts body, slide, mag (or shell),
trigger, and for some guns optic or suppressor. Frame in the game: 1 unit =
10 cm, +Y up, +Z muzzle, right = -X, trigger where the rigged finger is.
"""
import math
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

ROOT = Path(__file__).resolve().parents[2]
SRC, OUT = ROOT / "gun_models/supplied", ROOT / "public/models/guns"
TRIGGER = (0.02, 0.74)  # Game z and y of the trigger's middle.


def box(z=None, y=None, x=None, n=None):
    """Loose pieces whose middle lies in these game-space ranges (name must contain `n`)."""
    return {"z": z, "y": y, "x": x, "n": n}


# file, turn that puts the muzzle on -Y in Blender, true length in units, faces to keep, trigger, moving parts.
GUNS = {
    "ak47": ("ak-47", -90, 8.8, 0, "bm_trigger_low", {"mag": [box(n="bm_magazine_low"), box(n="bm_magazineBottom")], "slide": [box(n="r_flap_low")]}),
    "akt": ("ak_47_tactical_upgrade", 0, 9.6, 0, "trigger_ak", {"mag": [box(n="magazine")], "slide": [box(n="bolt carrier")], "suppressor": [box(n="suppressor")]}),
    "mp5": ("mp5sd_silenced_mp5", -90, 7.9, 0, (4.35, -1.60), {"mag": "mp5mag", "slide": "mp5slide", "optic": [box(n="RedDotSight1")]}),
    "m4s": ("m4_super_90_jw2_brand-friendly_version", 180, 8.85, 0, "trigger_TTI", {"slide": [box(n="bolt_TTI")], "drop": [box(n="12g"), box(n="matchsaverz")]}),
    "garand": ("realistic_m1_garand_updated", 180, 11.0, 0, (7.23, -1.04), {"slide": "garandslide"}),
    "r870": ("shotgun", "pca", 9.6, 0, "Trigger_Lp", {"slide": [box(n="Grip_Lp"), box(n="BarrelPump"), box(n="EjectorTop")]}),
    "aug": ("steyr_aug_a1", 180, 7.9, 60000, None, {}),
}


def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def load(name):
    old = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(SRC / f"{name}.glb"))
    ms = [o for o in bpy.context.scene.objects if o.type == "MESH" and o not in old]
    for o in ms:
        o.data = o.data.copy()
        o.data.transform(o.matrix_world)
        o.parent = None
        o.matrix_world = Matrix()
    for o in [o for o in bpy.data.objects if o.type != "MESH" and o not in old]:
        bpy.data.objects.remove(o)
    return ms


def upright(ms):
    """The pump gun lies askew: barrel axis forward, thinnest direction sideways."""
    import numpy as np
    pts = lambda obs: np.array([v.co for o in obs for v in o.data.vertices])
    bar = pts([o for o in ms if o.name.startswith("Barrel_Lp")])
    f = np.linalg.svd(bar - bar.mean(0), full_matrices=False)[2][0]
    stock = pts([o for o in ms if "Stock" in o.name]).mean(0)
    if np.dot(bar.mean(0) - stock, f) < 0:
        f = -f
    allp = pts(ms)
    side = np.linalg.svd(allp - allp.mean(0), full_matrices=False)[2][2]
    side -= f * np.dot(side, f)
    side /= np.linalg.norm(side)
    up = np.cross(side, f)
    if np.dot(up, bar.mean(0) - stock) < 0:
        up, side = -up, -side
    # The front sight drags the fitted axis down a touch.
    f, up = f * math.cos(0.026) + up * math.sin(0.026), up * math.cos(0.026) - f * math.sin(0.026)
    return Matrix((tuple(-np.cross(f, up)), tuple(-f), tuple(up))).to_4x4()


def bounds(obs):
    P = [v.co for o in obs for v in o.data.vertices]
    return Vector([min(p[i] for p in P) for i in range(3)]), Vector([max(p[i] for p in P) for i in range(3)])


def select(obs):
    bpy.ops.object.select_all(action="DESELECT")
    for o in obs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]


def loose(o):
    select([o])
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=0.0004)
    bpy.ops.mesh.separate(type="LOOSE")
    bpy.ops.object.mode_set(mode="OBJECT")
    out = list(bpy.context.selected_objects)
    for x in out:
        x["src"] = o.name
    return out


def join(name, obs):
    select(obs)
    if len(obs) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = o.data.name = name
    for u in list(o.data.uv_layers)[1:]:
        o.data.uv_layers.remove(u)
    for c in list(o.data.color_attributes):
        o.data.color_attributes.remove(c)
    return o


def mid(o):
    a, b = bounds([o])
    return (a + b) / 2, b - a


def convert(gid, shell_from=None):
    name, turn, length, keep, trig, moving = GUNS[gid]
    clear()
    ms = load(name)
    R = upright(ms) if turn == "pca" else Matrix.Rotation(math.radians(turn), 4, "Z")
    for o in ms:
        o.data.transform(R)
    a, b = bounds(ms)
    s = length / (b.y - a.y)
    M = Matrix.Diagonal((s, s, s, 1)) @ Matrix.Translation((-(a.x + b.x) / 2, -a.y, -b.z))
    for o in ms:
        o.data.transform(M)
    if gid in ("mp5", "garand", "aug"):
        ms = [p for o in ms for p in loose(o)]
    has = lambda *ns: [o for o in ms if any(n in o.name for n in ns)]
    parts = {}
    # From here on, positions are measured back from the muzzle (y) and down from the top (z).
    if gid == "mp5":
        parts["trigger"] = [o for o in ms if abs(mid(o)[0].y - 4.35) < 0.05 and abs(mid(o)[0].z + 1.6) < 0.05]
        parts["mag"] = [o for o in ms if mid(o)[0].z < -1.7 and 3 < mid(o)[0].y < 3.6]
        parts["slide"] = [o for o in ms if abs(mid(o)[0].y - 2.23) < 0.05 and mid(o)[1].y < 0.2]
        parts["optic"] = has("RedDotSight1")
    elif gid == "garand":
        parts["trigger"] = [o for o in ms if abs(mid(o)[0].y - 7.235) < 0.03 and abs(mid(o)[0].z + 1.04) < 0.05]
        parts["slide"] = [o for o in ms if mid(o)[0].x < -0.1 and abs(mid(o)[0].y - 5.285) < 0.05 and mid(o)[1].y > 1.9]
    elif gid == "aug":
        def cut(o, n):
            if len(o.data.polygons) > 60:
                m = o.modifiers.new("d", "DECIMATE")
                m.ratio = n
                select([o])
                bpy.ops.object.modifier_apply(modifier="d")
        mag = [o for o in ms if ("Golden" in o["src"] and mid(o)[0].z < -0.9) or 4.9 < mid(o)[0].y < 6.4 and mid(o)[0].z < -1.45 and mid(o)[1].y < 1.4 and mid(o)[1].z < 1.7]
        parts["mag"] = mag
        parts["trigger"] = [o for o in ms if abs(mid(o)[0].y - 3.86) < 0.05 and abs(mid(o)[0].z + 1.27) < 0.05]
        for o in ms:
            cut(o, 0.02 if "Golden" in o["src"] else 0.35 if o in mag else 0.12)
    else:
        parts["trigger"] = [o for o in ms if o.name.startswith(trig)]
        for k, rules in moving.items():
            parts[k] = [o for o in ms if any(o.name.startswith(r["n"]) for r in rules)]
    for k, v in parts.items():
        if not v:
            print("GUN", gid, "MISSING", k)
    parts = {k: v for k, v in parts.items() if v}
    for o in parts.pop("drop", []):
        bpy.data.objects.remove(o)
        ms.remove(o)
    taken = {o.name for v in parts.values() for o in v}
    parts["body"] = [o for o in ms if o.name not in taken]
    done = {k: join(k, v) for k, v in parts.items()}
    c, size = mid(done["trigger"])
    T = Matrix.Translation((-c.x, -TRIGGER[0] - c.y, TRIGGER[1] - c.z))
    for o in done.values():
        o.data.transform(T)
    # The trigger turns about its top end.
    t = done["trigger"]
    a, b = bounds([t])
    pivot = Vector((0, (a.y + b.y) / 2, b.z))
    t.data.transform(Matrix.Translation(-pivot))
    t.location = pivot
    if gid in ("m4s", "r870"):
        done["shell"] = shell()
    if gid == "garand":
        done["mag"] = clip()
    for o in done.values():
        for p in o.data.polygons:
            p.use_smooth = True
        a, b = bounds([o])
        print("GUN", gid, o.name, len(o.data.polygons), "x %.2f..%.2f" % (a.x, b.x), "y %.2f..%.2f" % (a.z, b.z), "z %.2f..%.2f" % (-b.y, -a.y))
    select(list(done.values()))
    bpy.ops.export_scene.gltf(filepath=str(OUT / f"{gid}.glb"), use_selection=True, export_format="GLB", export_yup=True, export_image_format="WEBP", export_image_quality=84, export_animations=False, export_tangents=False)


def clip():
    """Eight round en bloc clip, two staggered rows, lying on the origin."""
    obs = []
    for name, color, rough in (("brass", (0.45, 0.27, 0.08), 0.35), ("copper", (0.32, 0.13, 0.06), 0.4), ("clip", (0.05, 0.05, 0.05), 0.5)):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value, b.inputs["Roughness"].default_value, b.inputs["Metallic"].default_value = (*color, 1), rough, 0.9
    turn = (math.pi / 2, 0, 0)
    for i in range(8):
        x, z = (-0.055, 0.055)[i % 2], 0.06 * i
        for mat, r1, r2, y, d in (("brass", 0.058, 0.055, 0.1, 0.5), ("copper", 0.038, 0.008, -0.27, 0.26)):
            bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=r1, radius2=r2, depth=d, location=(x, y, z), rotation=turn)
            o = bpy.context.object
            o.data.materials.append(bpy.data.materials[mat])
            obs.append(o)
    for x in (-0.12, 0.12):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, 0.2, 0.2), scale=(0.012, 0.26, 0.42))
        bpy.context.object.data.materials.append(bpy.data.materials["clip"])
        obs.append(bpy.context.object)
    select(obs)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return join("mag", obs)


def shell():
    """A loose 12 gauge from the M4's own set, lying on the origin, nose forward."""
    old = set(bpy.data.objects)
    ms = load("m4_super_90_jw2_brand-friendly_version")
    keep = [o for o in ms if o.name.startswith("12g")]
    for o in [o for o in bpy.data.objects if o not in old and o not in keep]:
        bpy.data.objects.remove(o)
    o = join("shell", keep)
    o.data.transform(Matrix.Rotation(math.pi, 4, "Z"))
    c, size = mid(o)
    s = 0.62 / size.y
    o.data.transform(Matrix.Diagonal((s, s, s, 1)) @ Matrix.Translation(-c))
    return o


if __name__ == "__main__":
    ids = sys.argv[sys.argv.index("--") + 1:] or list(GUNS)
    for g in ids:
        convert(g)
