"""Scanned people (see CREDITS.md) on the game's own skeleton.

In a running Blender (or blender -b -P with SRC and OUT set in the environment):
Their own skeletons already say where the joints are and what each bone moves, so
the weights are summed onto our few bones. Arms go down to a relaxed A and the
fingers half curl first, because the game never bends fingers. Texture edges are
grown outwards, or the black between the islands shows along every seam.
"""
import math
import os
import re
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

SRC = Path(os.environ["PEOPLE_SRC"])
OUT = Path(os.environ["PEOPLE_OUT"])
# name: file, height in metres, triangles, and for some a ski mask and darker clothes
PEOPLE = {
    "eric": ("eric_rigged_001_-_rigged_3d_business_man", 1.84, 9000),
    "carla": ("carla_rigged_001_-_rigged_3d_business_women", 1.71, 9000),
    "claudia": ("claudia_rigged_002_-_3d_rigged_business_women", 1.76, 9000),
    "nathan": ("nathan_animated_003_-_walking_3d_man", 1.82, 9000),
    "masked": ("nathan_animated_003_-_walking_3d_man", 1.86, 9000, 0.16),
    "sophia": ("sophia_animated_003_-_animated_3d_woman", 1.68, 9000),
    "casual": ("casual_male_-_architectural_and_mobile_games", 1.79, 4400, 0.8),
}
PARENT = {"hips": None, "spine": "hips", "chest": "spine", "neck": "chest", "head": "neck"}
for s in "LR":
    PARENT |= {"arm" + s: "chest", "fore" + s: "arm" + s, "hand" + s: "fore" + s, "leg" + s: "hips", "shin" + s: "leg" + s, "foot" + s: "shin" + s}


def plain(name):
    n = re.sub(r"^rp_[a-z]+_[a-z]+_\d+_[a-z]+_", "", name).lower()
    return re.sub(r"_0\d*$", "", n).replace(" ", "_")


def ours(n):
    side = "L" if re.search(r"(^|_)l(_|$)", n) else "R"
    for pattern, bone in (
        (r"finger|thumb|index|middle|ring|pinky|^hand", "hand"), (r"lower_?arm", "fore"), (r"upper_?arm", "arm"),
        (r"upper_?leg", "leg"), (r"lower_?leg", "shin"), (r"foot|ball|toes", "foot")):
        if re.search(pattern, n):
            return bone + side
    if re.search(r"^(hips?|root|_rootjoint)$", n):
        return "hips"
    if n in ("spine_01", "spine"):
        return "spine"
    if re.search(r"spine|chest|shoulder", n):
        return "chest"
    return "neck" if n == "neck" else "head"


SIZE = 1024


def repaint(mesh, bones, image, eyes, cloth):
    """Grow the islands over the gaps; with `cloth`, also pull a ski mask on and darken the clothes."""
    px = np.empty(SIZE * SIZE * 4, np.float32)
    image.pixels.foreach_get(px)
    px = px.reshape(SIZE, SIZE, 4)
    used = np.zeros((SIZE, SIZE), bool)
    uv = mesh.uv_layers.active.data
    mesh.calc_loop_triangles()
    eye = sum(eyes, Vector()) / 2 if eyes else None
    wide = abs(eyes[0].x - eyes[1].x) if eyes else 0
    for t in mesh.loop_triangles:
        q = [uv[i].uv * SIZE for i in t.loops]
        x0, x1 = int(min(p.x for p in q)), int(max(p.x for p in q)) + 1
        y0, y1 = int(min(p.y for p in q)), int(max(p.y for p in q)) + 1
        x0, y0, x1, y1 = max(0, x0), max(0, y0), min(SIZE, x1 + 1), min(SIZE, y1 + 1)
        area = (q[1].x - q[0].x) * (q[2].y - q[0].y) - (q[2].x - q[0].x) * (q[1].y - q[0].y)
        if x1 <= x0 or y1 <= y0 or abs(area) < 1e-9:
            continue
        gx, gy = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5)
        b = ((gx - q[0].x) * (q[2].y - q[0].y) - (q[2].x - q[0].x) * (gy - q[0].y)) / area
        c = ((q[1].x - q[0].x) * (gy - q[0].y) - (gx - q[0].x) * (q[1].y - q[0].y)) / area
        inside = (b >= 0) & (c >= 0) & (b + c <= 1)
        if not inside.any():
            continue
        used[y0:y1, x0:x1] |= inside
        if not cloth:
            continue
        spot = px[y0:y1, x0:x1]
        owner = bones[t.vertices[0]]
        edge = np.zeros_like(inside)
        if owner in ("head", "neck", "chest"):
            v = [mesh.vertices[i].co for i in t.vertices]
            x, y, z = (v[0][k] * (1 - b - c) + v[1][k] * b + v[2][k] * c for k in range(3))
            # A slot for the eyes; the rest is knitted wool.
            slot = (np.abs(z - eye.z) < 0.021) & (np.abs(x - eye.x) < wide * 0.5 + 0.03) & (y < eye.y + 0.035)
            edge = z > eye.z - 0.21 + 0.25 * np.maximum(0, y - eye.y)
            wool = inside & ~slot & edge
            knit = 0.028 + 0.012 * np.sin(z * 1500) * np.sin(np.arctan2(y, x) * 160)
            spot[wool, :3] = knit[wool, None]
        if owner in ("hips", "spine", "chest") or owner.startswith(("arm", "leg", "shin")) or (cloth > 0.5 and owner.startswith("fore")):
            r, g, blue = spot[..., 0], spot[..., 1], spot[..., 2]
            skin = (r > blue * 1.35) & (r > 0.2) if cloth < 0.5 else np.zeros_like(inside)
            grey = spot[..., :3].mean(axis=2, keepdims=True)
            worn = inside & ~skin & ~edge
            spot[worn, :3] = ((spot[..., :3] * 0.4 + grey * 0.6) * cloth + 0.012)[worn]
    # The outermost ring of an island is already mixed with black.
    core = used & np.roll(used, 1, 0) & np.roll(used, -1, 0) & np.roll(used, 1, 1) & np.roll(used, -1, 1)
    for _ in range(40):
        for step, axis in ((1, 0), (-1, 0), (1, 1), (-1, 1)):
            near = np.roll(core, step, axis) & ~core
            px[near] = np.roll(px, step, axis)[near]
            core |= near
    image.pixels.foreach_set(px.ravel())
    image.update()
    image.pack()


def make(name):
    file, height, tris, *cloth = PEOPLE[name]
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    bpy.ops.outliner.orphans_purge(do_recursive=True)
    bpy.ops.import_scene.gltf(filepath=str(SRC / f"{file}.glb"))
    arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
    mesh = next(o for o in bpy.data.objects if o.type == "MESH" and o.vertex_groups)
    arm.animation_data_clear()
    for a in list(bpy.data.actions):
        bpy.data.actions.remove(a)
    for p in arm.pose.bones:
        p.matrix_basis.identity()
    bpy.context.view_layer.update()
    # The one file that lies on its back: +Y is up, +Z ahead.
    up = Matrix.Rotation(math.pi / 2, 4, "X") if name == "casual" else Matrix.Identity(4)
    world = up @ arm.matrix_world
    bone = {plain(p.name): p for p in arm.pose.bones}
    find = lambda *names: next(bone[n] for n in names if n in bone)
    at = lambda p: world @ p.head

    def turn(p, axis, angle):
        h = at(p)
        r = Matrix.Translation(h) @ Matrix.Rotation(angle, 4, axis) @ Matrix.Translation(-h)
        p.matrix = world.inverted() @ r @ world @ p.matrix
        bpy.context.view_layer.update()

    for s, sign in (("l", 1), ("r", -1)):
        upper, lower, hand = find(f"upperarm_{s}", f"upper_arm_{s}"), find(f"lowerarm_{s}", f"lower_arm_{s}"), find(f"hand_{s}")
        d = at(lower) - at(upper)
        # Every arm rests 52 degrees below level.
        down = math.atan2(-d.z, abs(d.x))
        turn(upper, "Y", sign * (math.radians(52) - down))
        knuckle = lambda f: find(f"{f}_01_{s}", f"{f}_{s}")
        for f in ("index", "middle", "ring", "pinky"):
            ahead = at(knuckle("middle")) - at(hand)
            across = at(knuckle("pinky")) - at(knuckle("index"))
            palm = ahead.cross(across) * -sign
            for a, b, much in ((f"{f}_01_{s}", f"{f}_{s}", 34), (f"{f}_02_{s}", f"{f}_1_{s}", 46), (f"{f}_03_{s}", f"{f}_2_{s}", 28)):
                turn(find(a, b), ahead.cross(palm).normalized(), math.radians(much))

    eyes = [at(bone[f"eye_{s}"]) for s in "lr"]
    # Bake that stance.
    joints = {
        "hips": at(find("hip", "hips")), "spine": at(find("spine_01", "spine")), "chest": at(find("spine_02", "spine_1")), "neck": at(find("neck")), "head": at(find("head"))}
    for S, s in (("L", "l"), ("R", "r")):
        for b, names in {"arm": ("upperarm", "upper_arm"), "fore": ("lowerarm", "lower_arm"), "hand": ("hand",), "leg": ("upperleg", "upper_leg"), "shin": ("lowerleg", "lower_leg"), "foot": ("foot",)}.items():
            joints[b + S] = at(find(*(f"{n}_{s}" for n in names)))
    graph = bpy.context.evaluated_depsgraph_get()
    ev = mesh.evaluated_get(graph)
    baked = bpy.data.meshes.new_from_object(ev, preserve_all_data_layers=True, depsgraph=graph)
    baked.transform(up @ ev.matrix_world)
    names = [g.name for g in mesh.vertex_groups]
    # The stored normals no longer fit once an arm has moved, and seams must be one point to be smooth.
    skinned = bpy.data.objects.new("size", baked)
    bm = bmesh.new()
    bm.from_mesh(baked)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=5e-5 * max(skinned.dimensions))
    bm.to_mesh(baked)
    bm.free()
    if "custom_normal" in baked.attributes:
        baked.attributes.remove(baked.attributes["custom_normal"])
    baked.shade_smooth()
    skin = bpy.data.objects.new("skin", baked)
    bpy.context.scene.collection.objects.link(skin)
    if not skin.vertex_groups:
        for n in names:
            skin.vertex_groups.new(name=n)
    low, high = min(v.co.z for v in baked.vertices), max(v.co.z for v in baked.vertices)
    k = height / (high - low)
    mid = Vector(((joints["legL"].x + joints["legR"].x) / 2, joints["hips"].y, low))
    fit = Matrix.Scale(k, 4) @ Matrix.Translation(-mid)
    baked.transform(fit)
    joints = {b: fit @ p for b, p in joints.items()}
    eyes = [fit @ p for p in eyes]
    to = {g.index: ours(plain(g.name)) for g in skin.vertex_groups}
    sums = []
    for v in baked.vertices:
        w = {}
        for g in v.groups:
            w[to[g.group]] = w.get(to[g.group], 0) + g.weight
        top = sorted(w.items(), key=lambda q: -q[1])[:4]
        total = sum(x for _, x in top) or 1
        sums.append([(b, x / total) for b, x in top if x / total > 0.02] or [("hips", 1.0)])
    skin.vertex_groups.clear()
    groups = {b: skin.vertex_groups.new(name=b) for b in PARENT}
    for i, w in enumerate(sums):
        for b, x in w:
            groups[b].add([i], x, "REPLACE")
    for o in [o for o in bpy.data.objects if o is not skin]:
        bpy.data.objects.remove(o)

    for m in skin.data.materials:
        shader = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
        for image in {n.image for n in m.node_tree.nodes if n.type == "TEX_IMAGE" and n.image}:
            image.scale(SIZE, SIZE)
        colour = shader.inputs["Base Color"].links[0].from_node
        while colour.type != "TEX_IMAGE":
            colour = next(l.from_node for i in colour.inputs for l in i.links)
        repaint(baked, [w[0][0] for w in sums], colour.image, eyes, cloth[0] if cloth else 0)
        # Cloth and skin: nothing on them shines.
        for k, v in (("Roughness", 0.82), ("Metallic", 0)):
            for link in list(shader.inputs[k].links):
                m.node_tree.links.remove(link)
            shader.inputs[k].default_value = v

    def thin(o, count):
        baked = o.data
        baked.calc_loop_triangles()
        ratio = count / len(baked.loop_triangles)
        if ratio < 1:
            m = o.modifiers.new("thin", "DECIMATE")
            m.ratio = ratio
            m.use_collapse_triangulate = True
            bpy.context.view_layer.objects.active = o
            bpy.ops.object.modifier_apply(modifier="thin")

    hit = skin.copy()
    hit.data = skin.data.copy()
    hit.name = "hit"
    bpy.context.scene.collection.objects.link(hit)
    thin(skin, tris)
    thin(hit, 700)
    hit.data.materials.clear()
    for layer in list(hit.data.uv_layers):
        hit.data.uv_layers.remove(layer)

    rig = bpy.data.objects.new("rig", bpy.data.armatures.new("rig"))
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode="EDIT")
    for b, parent in PARENT.items():
        e = rig.data.edit_bones.new(b)
        e.head = joints[b]
        e.tail = joints[b] + Vector((0, 0, 0.05))
        e.roll = 0
        if parent:
            e.parent = rig.data.edit_bones[parent]
    bpy.ops.object.mode_set(mode="OBJECT")
    for o in (skin, hit):
        o.parent = rig
        o.modifiers.new("rig", "ARMATURE").object = rig
    bpy.ops.export_scene.gltf(filepath=str(OUT / f"{name}.glb"), export_format="GLB", export_yup=True, export_image_format="WEBP", export_image_quality=84, export_animations=False, export_skins=True)
    return {"tris": len(skin.data.polygons), "hit": len(hit.data.polygons), "kb": (OUT / f"{name}.glb").stat().st_size // 1024, "hand": [round(c, 2) for c in joints["handL"]], "materials": [[(n.image.name, *n.image.size) for n in m.node_tree.nodes if n.type == "TEX_IMAGE"] for m in skin.data.materials]}


result = {n: make(n) for n in PEOPLE if not os.environ.get("PEOPLE_ONLY") or n in os.environ["PEOPLE_ONLY"]}
print(result)
