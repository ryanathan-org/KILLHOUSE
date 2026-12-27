"""Hard-surface modelling helpers for the in-house guns (Blender 5, headless).

Everything is modelled in the game's raw gun frame: 1 unit = 10 cm, +Y up,
+Z muzzle, the shooter's right is -X. Side profiles are [z, y] points, cross
sections are [x, y] points.
"""
import math

import bmesh
import bpy
from mathutils import Matrix, Vector
from mathutils.geometry import tessellate_polygon

GROUPS = {}


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    GROUPS.clear()


def material(name):
    return bpy.data.materials.get(name) or bpy.data.materials.new(name)


def _object(bm, mat, bevel, seg):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(mat)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(mat, me)
    bpy.context.scene.collection.objects.link(ob)
    me.materials.append(material(mat))
    ob["bevel"], ob["seg"] = bevel, seg
    return ob


def fillet(pts, r, n=4):
    """Round the corners of a closed profile. `r` is one radius or one per corner."""
    out = []
    k = len(pts)
    for i in range(k):
        rad = r[i] if isinstance(r, (list, tuple)) else r
        p, a, b = Vector(pts[i]), Vector(pts[i - 1]), Vector(pts[(i + 1) % k])
        u, v = a - p, b - p
        d = min(rad, u.length * 0.48, v.length * 0.48)
        turn = math.pi - u.angle(v, math.pi)
        if d < 1e-4 or turn < 0.12:
            out.append(tuple(p))
            continue
        s, e = p + u.normalized() * d, p + v.normalized() * d
        for j in range(n + 1):
            t = j / n
            q = s * (1 - t) ** 2 + p * 2 * t * (1 - t) + e * t * t
            out.append((q.x, q.y))
    return out


def _extrude(pts3, step):
    bm = bmesh.new()
    a = [bm.verts.new(p) for p in pts3]
    b = [bm.verts.new(Vector(p) + step) for p in pts3]
    n = len(a)
    bm.faces.new(a)
    bm.faces.new(b[::-1])
    for i in range(n):
        bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    return bm


def _inset(pts, d):
    """Move every edge of a closed outline inwards (material on its left) by `d`."""
    n = len(pts)
    v = [Vector(p) for p in pts]
    e = [(v[(i + 1) % n] - v[i]).normalized() for i in range(n)]
    out = []
    for i in range(n):
        a, b = e[i - 1], e[i]
        na, nb = Vector((-a.y, a.x)), Vector((-b.y, b.x))
        out.append(v[i] + (na + nb) / max(0.35, 1 + na.dot(nb)) * d)
    # Edges shorter than the bevel turn round: pinch each such run to one point.
    for _ in range(n):
        bad = [i for i in range(n) if (out[(i + 1) % n] - out[i]).dot(e[i]) < -1e-7]
        if not bad:
            break
        for i in bad:
            m = (out[i] + out[(i + 1) % n]) / 2
            out[i], out[(i + 1) % n] = m, m.copy()
    return out


def side(mat, pts, width, x=0.0, bevel=0.018, seg=2, taper=None, holes=()):
    """Side profile extruded across X with rounded edges, holes included.

    The rounding is computed from the outline, so it stays clean on curved
    shapes. `taper(z, y)` scales the width locally.
    """
    area = lambda p: sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, list(p[1:]) + [p[0]]))
    loops = [list(pts) if area(pts) > 0 else list(pts)[::-1]] + [list(h) if area(h) < 0 else list(h)[::-1] for h in holes]
    b = min(bevel, width * 0.45)
    steps = [(b * (1 - math.cos(t)), width / 2 - b * (1 - math.sin(t))) for t in (k / seg * math.pi / 2 for k in range(seg + 1))] if b > 0 else [(0, width / 2)]
    layers = [(d, -h) for d, h in steps[::-1]] + steps
    bm = bmesh.new()
    caps = []
    for loop in loops:
        rings = []
        for d, h in layers:
            q = _inset(loop, d) if d else [Vector(p) for p in loop]
            rings.append([bm.verts.new((x + h * (taper(z, y) if taper else 1), y, z)) for z, y in q])
        for r, t in zip(rings, rings[1:]):
            for i in range(len(r)):
                k = (i + 1) % len(r)
                bm.faces.new((r[i], r[k], t[k], t[i]))
        caps.append((rings[0], rings[-1]))
    for end in (0, 1):
        flat = [v for c in caps for v in c[end]]
        for t in tessellate_polygon([[Vector((v.co.z, v.co.y, 0)) for v in c[end]] for c in caps]):
            try:
                bm.faces.new([flat[i] for i in t])
            except ValueError:
                pass
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    return _object(bm, mat, 0, 1)


def bar(mat, pts, z0, z1, bevel=0.015, seg=2):
    """Cross section extruded along the bore."""
    return _object(_extrude([(x, y, z0) for x, y in pts], Vector((0, 0, z1 - z0))), mat, bevel, seg)


def box(mat, size, at, rot=None, bevel=0.012, seg=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Diagonal((*size, 1)))
    ob = _object(bm, mat, min(bevel, min(size) * 0.35), seg)
    place(ob, at, rot)
    return ob


def place(ob, at=(0, 0, 0), rot=None):
    m = Matrix.Translation(at)
    if rot:
        for i, axis in enumerate("XYZ"):
            if rot[i]:
                m = m @ Matrix.Rotation(rot[i], 4, axis)
    ob.data.transform(m)
    return ob


def lathe(mat, prof, y=0.0, x=0.0, sides=32, bevel=0.0):
    """[radius, z] points spun round the bore axis. Ends on the axis close the solid."""
    bm = bmesh.new()
    rings = []
    for r, z in prof:
        if r < 1e-5:
            rings.append([bm.verts.new((x, y, z))])
        else:
            rings.append([bm.verts.new((x + math.cos(i / sides * math.tau) * r, y + math.sin(i / sides * math.tau) * r, z)) for i in range(sides)])
    loop = prof[0][0] > 1e-5
    for a, b in list(zip(rings, rings[1:])) + ([(rings[-1], rings[0])] if loop else []):
        for i in range(sides):
            j = (i + 1) % sides
            vs = [a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]
            vs = list(dict.fromkeys(vs))
            if len(vs) > 2:
                bm.faces.new(vs)
    return _object(bm, mat, bevel, 2)


def rod(mat, r, z0, z1, y, x=0.0, sides=28, c=0.012, r1=None):
    """Solid cylinder along the bore with chamfered ends."""
    r1 = r if r1 is None else r1
    c = min(c, r * 0.4, abs(z1 - z0) * 0.3)
    return lathe(mat, [(0, z0), (r - c, z0), (r, z0 + c), (r1, z1 - c), (r1 - c, z1), (0, z1)], y, x, sides)


def tube(mat, r, ri, z0, z1, y, x=0.0, sides=32, c=0.012):
    return lathe(mat, [(ri, z0), (r - c, z0), (r, z0 + c), (r, z1 - c), (r - c, z1), (ri, z1)], y, x, sides)


def pin(mat, r, width, y, z, x=0.0, sides=20, c=0.008):
    ob = rod(mat, r, -width / 2, width / 2, 0, 0, sides, c)
    ob.data.transform(Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.pi / 2, 4, "Y"))
    return ob


def post(mat, r, y0, y1, x, z, sides=20, c=0.01, r1=None):
    """Upright cylinder."""
    ob = rod(mat, r, y0, y1, 0, 0, sides, c, r1)
    ob.data.transform(Matrix.Translation((x, 0, z)) @ Matrix.Rotation(-math.pi / 2, 4, "X"))
    return ob


def screw(y, z, s, face, r=0.036):
    """Hex socket screw on a side face (`s` = +1 left, -1 right)."""
    pin("steel", r, 0.03, y, z, s * face, 18, 0.007)
    pin("void", r * 0.52, 0.034, y, z, s * face, 6, 0.001)


def slot(length, height, depth, at, rot=None):
    """Rounded slot cutter, long along Z, cutting along X."""
    n, r, h = 6, height / 2, length / 2 - height / 2
    pts = [(h + math.cos(a) * r, math.sin(a) * r) for a in (-math.pi / 2 + math.pi * i / n for i in range(n + 1))]
    pts += [(-h + math.cos(a) * r, math.sin(a) * r) for a in (math.pi / 2 + math.pi * i / n for i in range(n + 1))]
    ob = side("void", pts, depth, 0, 0)
    return place(ob, at, rot)


def cut(ob, *cutters, op="DIFFERENCE"):
    for c in cutters:
        m = ob.modifiers.new("cut", "BOOLEAN")
        m.object, m.operation, m.solver = c, op, "EXACT"
    _apply(ob)
    for c in cutters:
        me = c.data
        bpy.data.objects.remove(c)
        bpy.data.meshes.remove(me)
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    bm.to_mesh(ob.data)
    bm.free()
    # Cut faces keep the outer material unless the cutter was a real part.
    keep = ob.data.materials[0]
    ob.data.materials.clear()
    ob.data.materials.append(keep)
    for p in ob.data.polygons:
        p.material_index = 0
    return ob


def _apply(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    bpy.data.meshes.remove(old)


def text(s, size, at, s_side, mat="mark"):
    """Marking on a side face: `s_side` +1 left, -1 right. `at` is its middle.

    Stamped markings use "mark" (bare metal, no paint), selector letters "paint".
    """
    cu = bpy.data.curves.new("t", "FONT")
    cu.font = bpy.data.fonts.load("C:/Windows/Fonts/ARIALNB.TTF", check_existing=True)
    cu.space_character = 1.12
    cu.body, cu.size, cu.align_x, cu.align_y, cu.resolution_u = s, size, "CENTER", "CENTER", 2
    tmp = bpy.data.objects.new("t", cu)
    bpy.context.scene.collection.objects.link(tmp)
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(dg))
    bpy.data.objects.remove(tmp)
    rot = Matrix(((0, 0, s_side), (0, 1, 0), (-s_side, 0, 0))).to_4x4()
    me.transform(Matrix.Translation(at) @ rot)
    ob = bpy.data.objects.new(mat, me)
    bpy.context.scene.collection.objects.link(ob)
    me.materials.clear()
    me.materials.append(material(mat))
    ob["bevel"], ob["seg"] = 0, 1
    return ob


def rail(z0, z1, y, up=1, mat="receiver"):
    """Accessory rail: real dovetail section, 10 mm slot pitch, top face at `y`."""
    f = lambda pts: [(x, y - up * d) for x, d in pts]
    bar(mat, f([(-0.078, 0.11), (-0.078, 0.066), (-0.1, 0.046), (-0.1, 0.03), (0.1, 0.03), (0.1, 0.046), (0.078, 0.066), (0.078, 0.11)]), z0, z1, 0)
    n = int((z1 - z0) / 0.1)
    for i in range(n):
        z = z0 + 0.026 + i * 0.1
        bar(mat, f([(-0.1, 0.03), (-0.106, 0.026), (-0.088, 0.004), (-0.082, 0), (0.082, 0), (0.088, 0.004), (0.106, 0.026), (0.1, 0.03)]), z, z + 0.05, 0)


def group(name):
    """Everything modelled since the last call becomes the node `name`."""
    done = {o for g in GROUPS.values() for o in g}
    GROUPS[name] = [o.name for o in bpy.context.scene.objects if o.name not in done]


def finish_groups():
    """Bevel, smooth, and join every group into one object with two UV sets."""
    out = []
    for name, obs in GROUPS.items():
        obs = [bpy.data.objects[n] for n in obs]
        for ob in obs:
            if ob["bevel"] > 0:
                m = ob.modifiers.new("b", "BEVEL")
                m.width, m.segments, m.limit_method, m.angle_limit = ob["bevel"], ob["seg"], "ANGLE", math.radians(32)
                m.use_clamp_overlap = False
                m.harden_normals = False
                _apply(ob)
            bm = bmesh.new()
            bm.from_mesh(ob.data)
            bmesh.ops.triangulate(bm, faces=bm.faces, ngon_method="BEAUTY")
            bm.to_mesh(ob.data)
            bm.free()
            ob.data.shade_smooth()
            ob.data.set_sharp_from_angle(angle=math.radians(40))
            m = ob.modifiers.new("w", "WEIGHTED_NORMAL")
            m.keep_sharp = True
            _apply(ob)
        bpy.ops.object.select_all(action="DESELECT")
        for ob in obs:
            ob.select_set(True)
        bpy.context.view_layer.objects.active = obs[0]
        if len(obs) > 1:
            bpy.ops.object.join()
        ob = bpy.context.view_layer.objects.active
        ob.name = ob.data.name = name
        while ob.data.uv_layers:
            ob.data.uv_layers.remove(ob.data.uv_layers[0])
        ob.data.uv_layers.new(name="atlas")
        tile = ob.data.uv_layers.new(name="tile")
        me = ob.data
        for p in me.polygons:
            n = p.normal
            ax = max(range(3), key=lambda i: abs(n[i]))
            for li in p.loop_indices:
                c = me.vertices[me.loops[li].vertex_index].co
                tile.data[li].uv = (c.z, c.y) if ax == 0 else (c.z, c.x) if ax == 1 else (c.x, c.y)
        me.uv_layers.active = me.uv_layers["atlas"]
        out.append(ob)
    return out


def unwrap(obs, margin=0.0016):
    bpy.ops.object.select_all(action="DESELECT")
    for ob in obs:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=margin, area_weight=0.0, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode="OBJECT")


def bake_mask(obs, path, size, variants):
    """R = ambient occlusion, G = worn edges, B = dirt in tight corners."""
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for kind in ("OPTIX", "CUDA", "HIP", "ONEAPI"):
            try:
                prefs.compute_device_type = kind
                prefs.get_devices()
                if any(d.type == kind for d in prefs.devices):
                    for d in prefs.devices:
                        d.use = d.type == kind
                    sc.cycles.device = "GPU"
                    break
            except TypeError:
                continue
    except KeyError:
        pass
    sc.cycles.samples = 48
    img = bpy.data.images.new("mask", size, size, alpha=False)
    img.colorspace_settings.name = "Non-Color"
    for mat in bpy.data.materials:
        mat.use_nodes = True
        nt = mat.node_tree
        nt.nodes.clear()
        comb = nt.nodes.new("ShaderNodeCombineColor")
        for i, (dist, inside) in enumerate(((1.1, False), (0.022, True), (0.1, False))):
            ao = nt.nodes.new("ShaderNodeAmbientOcclusion")
            ao.samples, ao.inside, ao.only_local = 16, inside, inside
            ao.inputs["Distance"].default_value = dist
            sock = ao.outputs["AO"]
            if i:
                inv = nt.nodes.new("ShaderNodeMath")
                inv.operation, inv.inputs[0].default_value = "SUBTRACT", 1
                nt.links.new(sock, inv.inputs[1])
                sock = inv.outputs[0]
            nt.links.new(sock, comb.inputs[i])
        em = nt.nodes.new("ShaderNodeEmission")
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        nt.links.new(comb.outputs[0], em.inputs[0])
        nt.links.new(em.outputs[0], out.inputs[0])
        tex = nt.nodes.new("ShaderNodeTexImage")
        tex.image = img
        nt.nodes.active = tex
    sc.render.bake.margin = 6
    for ob in obs:
        # Alternative stocks and magazines must not shade the gun or each other.
        for other in obs:
            other.hide_render = other is not ob and (other.name in variants or ob.name in variants and variants[ob.name] == other.name)
        bpy.ops.object.select_all(action="DESELECT")
        ob.select_set(True)
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.bake(type="EMIT", use_clear=False)
    for ob in obs:
        ob.hide_render = False
    sc.render.image_settings.file_format, sc.render.image_settings.quality = "WEBP", 92
    sc.view_settings.view_transform = "Raw"
    img.save_render(path)


def export(path):
    for mat in bpy.data.materials:
        mat.node_tree.nodes.clear()
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", export_yup=False, use_selection=True, export_apply=False, export_materials="EXPORT", export_image_format="NONE", export_tangents=False)
    return sum(len(o.data.loop_triangles) or len(o.data.polygons) for o in bpy.context.scene.objects)
