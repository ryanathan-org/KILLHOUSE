"""Give the converted characters a skeleton, so they can dance and be players.

blender -b -P tools/blender/rig_dummies.py -- [names...]      (after import_dummies.py)
Rewrites public/models/dummies/<name>.glb with skinned `skin` and `hit` meshes.
Every bone keeps the character's own axes at rest, so the game can turn them
without knowing each one's bind pose. Characters face +Z in the game, -Y here.
"""
import heapq
import math
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Vector
from mathutils.kdtree import KDTree

ONLY = sys.argv[sys.argv.index("--") + 1:]
OUT = Path(__file__).resolve().parents[2] / "public/models/dummies"
# Joints seen from the front, metres: x (their right is -x), height. R is their right side.
mirror = lambda d: {**d, **{k[:-1] + "L": (-x, z) for k, (x, z) in d.items() if k.endswith("R")}}
JOINTS = {
    "male": mirror({
        "hips": (0, 0.88), "spine": (0, 1.0), "chest": (0, 1.15), "neck": (0, 1.38), "head": (0, 1.45), "top": (0, 1.72),
        "armR": (-0.16, 1.32), "foreR": (-0.42, 1.14), "handR": (-0.63, 1.05), "tipR": (-0.74, 0.96),
        "legR": (-0.1, 0.84), "shinR": (-0.185, 0.44), "footR": (-0.26, 0.09), "toeR": (-0.29, 0.02)}),
    "guard": mirror({
        "hips": (0, 0.97), "spine": (0, 1.08), "chest": (0, 1.24), "neck": (0, 1.48), "head": (0, 1.545), "top": (0, 1.77),
        "armR": (-0.185, 1.435), "foreR": (-0.37, 1.2), "handR": (-0.507, 1.005), "tipR": (-0.58, 0.86),
        "legR": (-0.092, 0.92), "shinR": (-0.12, 0.52), "footR": (-0.14, 0.09), "toeR": (-0.145, 0.02)}),
    "mita": mirror({
        "hips": (0, 0.92), "spine": (0, 1.03), "chest": (0, 1.16), "neck": (0, 1.36), "head": (0, 1.42), "top": (0, 1.68),
        "armR": (-0.135, 1.31), "foreR": (-0.29, 1.11), "handR": (-0.415, 0.965), "tipR": (-0.455, 0.83),
        "legR": (-0.085, 0.88), "shinR": (-0.055, 0.46), "footR": (-0.045, 0.09), "toeR": (-0.05, 0.02)}),
    "rumi": {
        "hips": (-0.185, 0.97), "spine": (-0.18, 1.08), "chest": (-0.18, 1.2), "neck": (-0.175, 1.44), "head": (-0.175, 1.5), "top": (-0.175, 1.75),
        "armR": (-0.29, 1.39), "foreR": (-0.37, 1.13), "handR": (-0.418, 0.94), "tipR": (-0.425, 0.8),
        "armL": (-0.06, 1.39), "foreL": (0.05, 1.17), "handL": (0.19, 1.045), "tipL": (0.25, 1.0),
        "legR": (-0.255, 0.92), "shinR": (-0.284, 0.5), "footR": (-0.276, 0.1), "toeR": (-0.28, 0.02),
        "legL": (-0.13, 0.92), "shinL": (-0.15, 0.5), "footL": (-0.175, 0.1), "toeL": (-0.165, 0.02),
        "braid": (0.0, 1.08), "braid2": (0.23, 0.8), "tail": (0.42, 0.5)},
}
# bone: parent, joint its segment runs to, thickness in metres
BONES = {
    "hips": (None, "spine", 0.13), "spine": ("hips", "chest", 0.12), "chest": ("spine", "neck", 0.13), "neck": ("chest", "head", 0.05), "head": ("neck", "top", 0.12),
    **{b + s: (p if p == "chest" or p == "hips" else p + s, c + s, r) for s in "LR" for b, p, c, r in (
        ("arm", "chest", "fore", 0.055), ("fore", "arm", "hand", 0.045), ("hand", "fore", "tip", 0.05),
        ("leg", "hips", "shin", 0.085), ("shin", "leg", "foot", 0.06), ("foot", "shin", "toe", 0.07))},
    "braid": ("hips", "braid2", 0.03), "braid2": ("braid", "tail", 0.04),
}


def split_legs(ms, J):
    """Which leg a point is on, told by what it is joined to: legs may cross."""
    # Under this height the legs no longer touch.
    top = (J["legL"][1] + J["shinL"][1]) / 2
    tree_points, sides = [], []
    for o in ms:
        near = {}
        co = [v.co for v in o.data.vertices]
        first = {}
        root = [first.setdefault(tuple(round(c, 4) for c in p), i) for i, p in enumerate(co)]

        def find(i):
            while root[i] != i:
                root[i] = root[root[i]]
                i = root[i]
            return i

        for e in o.data.edges:
            a, b = e.vertices
            if co[a].z < top and co[b].z < top:
                root[find(a)] = find(b)
        for i, p in enumerate(co):
            if p.z < top:
                near.setdefault(find(i), []).append(p)
        for group in near.values():
            # The end nearest the hip decides for the whole piece.
            high = max(p.z for p in group)
            if high < 0.02:
                continue
            ends = [p for p in group if p.z > high - 0.03]
            x = sum(p.x for p in ends) / len(ends)

            def off(s):
                (kx, kz), (hx, hz), (fx, fz) = J["shin" + s], J["leg" + s], J["foot" + s]
                (ax, az), (bx, bz) = ((kx, kz), (hx, hz)) if high > kz else ((fx, fz), (kx, kz))
                return abs(x - ax - (bx - ax) * (high - az) / (bz - az))
            side = min("LR", key=off)
            tree_points += group
            sides += [side] * len(group)
    return nearest_leg(tree_points, sides, top)


def nearest_leg(points, sides, top):
    tree = KDTree(len(points))
    for i, p in enumerate(points):
        tree.insert(p, i)
    tree.balance()
    return lambda p: sides[tree.find(p)[1]] if p.z < top else None


def straighten_feet(ms, at, on_leg):
    """Turn feet that rest pointing sideways, twisting the boot from the knee down."""
    points = [(v, on_leg(v.co)) for o in ms for v in o.data.vertices]
    points = [(v, s) for v, s in points if s]
    for s in "LR":
        own = [v for v, side in points if side == s]
        ankle, knee = at["foot" + s], at["shin" + s]
        # The shaft just over the heel: the foot sticks out from under it.
        shaft = [v.co for v in own if ankle.z + 0.06 < v.co.z < ankle.z + 0.14]
        ankle.xy = [(min(p[k] for p in shaft) + max(p[k] for p in shaft)) / 2 for k in (0, 1)]
        sole = [v.co for v in own if v.co.z < ankle.z * 0.7]
        mid = sum(sole, Vector()) / len(sole)
        xx, yy, xy = (sum((p - mid)[a] * (p - mid)[b] for p in sole) for a, b in ((0, 0), (1, 1), (0, 1)))
        along = math.atan2(2 * xy, xx - yy) / 2
        tip = Vector((math.cos(along), math.sin(along), 0))
        if tip.dot(mid - ankle) < 0:
            tip.negate()
        turn = -math.atan2(tip.x, -tip.y)
        print("FOOT", s, round(math.degrees(turn)))
        if abs(turn) < 0.2:
            continue
        for v in own:
            if v.co.z < knee.z:
                k = min(1, (knee.z - v.co.z) / (knee.z - ankle.z))
                c = ankle.lerp(knee, 1 - k)
                c.z = v.co.z
                v.co = c + Matrix.Rotation(turn * k, 3, "Z") @ (v.co - c)
    return nearest_leg([v.co.copy() for v, _ in points], [side for _, side in points], max(v.co.z for v, _ in points))


def rig(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(OUT / f"{name}.glb"))
    J = JOINTS[name]
    old = next((o for o in bpy.data.objects if o.type == "ARMATURE"), None)
    # Rigged before: the bone shapes go, and the body goes back to where JOINTS was measured.
    shift = J["legL"][0] - (old.matrix_world @ old.data.bones["legL"].head_local).x if old else 0
    ms = [o for o in bpy.context.scene.objects if o.type == "MESH" and (o.vertex_groups or not old)]
    for o in ms:
        o.modifiers.clear()
        o.data.transform(Matrix.Translation((shift, 0, 0)) @ o.matrix_world)
        o.parent = None
        o.matrix_world.identity()
    for o in [o for o in bpy.data.objects if o not in ms]:
        bpy.data.objects.remove(o)
    # Primitives come back as several objects: everything but `hit` is drawn.
    hit = next(o for o in ms if o.name.startswith("hit"))
    drawn = [o for o in ms if o != hit]
    P = [v.co.copy() for v in hit.data.vertices]
    on_leg = split_legs(ms, J)

    def joint(k):
        x, z = J[k]
        # A leg's own points only: crossed legs lie in front of each other.
        own = [p for p in P if on_leg(p) == k[-1]] if k[:-1] in ("shin", "foot") else P
        near = sorted(own, key=lambda p: (p.x - x) ** 2 + (p.z - z) ** 2)[:14]
        ys = [p.y for p in near]
        return Vector((x, (min(ys) + max(ys)) / 2, z))

    at = {k: joint(k) for k in J}
    for a, b in (("hips", "spine"), ("chest", "spine"), ("top", "head")):
        at[a].y = at[b].y
    on_leg = straighten_feet(ms, at, on_leg)
    for s in "LR":
        at["toe" + s].xy = (at["foot" + s].x, at["foot" + s].y - 0.12)
    # The body's middle goes to the origin.
    mid = Vector(((at["legL"].x + at["legR"].x) / 2, at["hips"].y, 0))
    for o in ms:
        for v in o.data.vertices:
            v.co -= mid
    leg_at = lambda p: on_leg(p + mid)
    at = {k: p - mid for k, p in at.items()}
    names = [b for b in BONES if b in at]

    arm = bpy.data.objects.new("rig", bpy.data.armatures.new("rig"))
    bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode="EDIT")
    for b in names:
        e = arm.data.edit_bones.new(b)
        e.head = at[b]
        e.tail = at[b] + Vector((0, 0, 0.05))
        e.roll = 0
        if BONES[b][0]:
            e.parent = arm.data.edit_bones[BONES[b][0]]
    bpy.ops.object.mode_set(mode="OBJECT")

    def weights(p, arms):
        out = {}
        leg = leg_at(p)
        for b in names:
            side = b[-1]
            a, c, r = at[b], at[BONES[b][1]], BONES[b][2]
            t = max(0, min(1, (p - a).dot(c - a) / (c - a).length_squared))
            d = (p - a.lerp(c, t)).length / r
            # A leg never pulls on the other one.
            if side in "LR" and b[:-1] in ("leg", "shin", "foot"):
                if leg:
                    out[b] = 1 / max(d, 0.08) ** 5 if side == leg else 0
                    continue
                m = (at[b[:-1] + "L"].x + at[b[:-1] + "R"].x) / 2
                wrong = (m - p.x) if side == "L" else (p.x - m)
                if wrong > 0:
                    d += wrong / 0.012
            out[b] = 1 / max(d, 0.08) ** 5
        if p.z > at["head"].z + 0.03 and "braid" not in max(out, key=out.get):
            return {"head": 1.0}
        # Arm bones move what belongs to that arm, body bones the rest.
        own = {b: s for s in "LR" for b in ("arm" + s, "fore" + s, "hand" + s)}
        rest = 1 - max(arms.values())
        sums = {k: sum(w for b, w in out.items() if own.get(b) == k) for k in ("L", "R", None)}
        out = {b: w / sums[own.get(b)] * (arms[own[b]] if b in own else rest) for b, w in out.items()}
        top = sorted(out.items(), key=lambda q: -q[1])[:4]
        total = sum(w for _, w in top)
        return {b: w / total for b, w in top if w / total > 0.02}

    # Hands hang against the hips and sleeves against the sides, so nearness alone
    # cannot tell them apart. Walk along the surface from each hand instead: what
    # lies within an arm's length that way is arm.
    points, ids, edges = [], {}, {}
    for o in drawn:
        local = []
        for v in o.data.vertices:
            key = tuple(round(c, 4) for c in v.co)
            if key not in ids:
                ids[key] = len(points)
                points.append(v.co.copy())
            local.append(ids[key])
        for e in o.data.edges:
            a, b = (local[k] for k in e.vertices)
            edges.setdefault(a, set()).add(b)
            edges.setdefault(b, set()).add(a)
    island = [-1] * len(points)
    islands = []
    for i in range(len(points)):
        if island[i] >= 0:
            continue
        island[i] = len(islands)
        group = [i]
        for k in group:
            for n in edges.get(k, ()):
                if island[n] < 0:
                    island[n] = island[i]
                    group.append(n)
        islands.append(group)

    def on(p, a, b):
        t = max(0, min(1, (p - at[a]).dot(at[b] - at[a]) / (at[b] - at[a]).length_squared))
        return t, (p - at[a].lerp(at[b], t)).length

    arm_of = {}
    for s in "LR":
        fore = (at["hand" + s] - at["fore" + s]).length
        reach = fore + (at["fore" + s] - at["arm" + s]).length
        walk = [9.0] * len(points)
        heap = []
        for i, p in enumerate(points):
            t, d = on(p, "fore" + s, "hand" + s)
            if 0.35 < t < 0.95 and d < 0.055:
                walk[i] = (1 - t) * fore
                heap.append((walk[i], i))
        seeded = {island[i] for _, i in heap}
        heapq.heapify(heap)
        while heap:
            d, i = heapq.heappop(heap)
            if d > walk[i] or d > reach + 0.1:
                continue
            for n in edges.get(i, ()):
                e = d + (points[n] - points[i]).length
                if e < walk[n]:
                    walk[n] = e
                    heapq.heappush(heap, (e, n))
        share = [max(0, min(1, (reach + 0.05 - d) / 0.11)) for d in walk]
        # Loose pieces (hands, badges, trims) go whole, with whatever they sit on.
        for k, group in enumerate(islands):
            if k in seeded:
                continue
            near = 0
            for i in group:
                limb = min(on(points[i], a, b)[1] / BONES[a][2] for a, b in (("arm" + s, "fore" + s), ("fore" + s, "hand" + s), ("hand" + s, "tip" + s)))
                body = min(on(points[i], a, b)[1] / BONES[a][2] for a, b in (("hips", "spine"), ("spine", "chest"), ("chest", "neck"), ("leg" + s, "shin" + s), ("neck", "head"), ("head", "top")))
                near += limb < body
            for i in group:
                share[i] = float(near > 0.6 * len(group))
        arm_of[s] = share

    known = [weights(p, {s: arm_of[s][i] for s in "LR"}) for i, p in enumerate(points)]
    tree = KDTree(len(points))
    for i, p in enumerate(points):
        tree.insert(p, i)
    tree.balance()
    for o in ms:
        o.vertex_groups.clear()
        groups = {b: o.vertex_groups.new(name=b) for b in names}
        for v in o.data.vertices:
            for b, w in known[tree.find(v.co)[1]].items():
                groups[b].add([v.index], w, "REPLACE")
        o.parent = arm
        o.modifiers.new("rig", "ARMATURE").object = arm
    print("ISLANDS", name, len(islands))
    hit.name = "hit"
    for i, o in enumerate(drawn):
        o.name = "skin" if i == 0 else f"skin{i}"
    bpy.ops.export_scene.gltf(filepath=str(OUT / f"{name}.glb"), export_format="GLB", export_yup=True, export_image_format="WEBP", export_image_quality=84, export_animations=False, export_skins=True, export_vertex_color="ACTIVE")
    print("RIG", name, len(drawn), {k: tuple(round(c, 2) for c in p) for k, p in at.items() if k in ("hips", "armR", "handL", "shinR", "footL")}, flush=True)


for n in JOINTS:
    if not ONLY or n in ONLY:
        rig(n)
