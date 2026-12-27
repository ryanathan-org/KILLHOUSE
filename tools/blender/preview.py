"""Quick Cycles contact sheet of one gun: left side, right side, three-quarter."""
import bpy
from mathutils import Matrix, Vector

LOOK = {
    "receiver": ((0.03, 0.032, 0.036), 0.42, 0.85), "furniture": ((0.018, 0.018, 0.02), 0.62, 0), "steel": ((0.05, 0.052, 0.056), 0.35, 1),
    "black": ((0.012, 0.012, 0.013), 0.5, 0.4), "rubber": ((0.008, 0.008, 0.008), 0.9, 0), "bright": ((0.5, 0.5, 0.52), 0.28, 1),
    "brass": ((0.6, 0.38, 0.12), 0.3, 1), "copper": ((0.55, 0.24, 0.12), 0.3, 1), "red": ((0.35, 0.02, 0.015), 0.45, 0), "wood": ((0.23, 0.085, 0.03), 0.4, 0),
    "blued": ((0.012, 0.014, 0.02), 0.2, 1), "checker": ((0.13, 0.04, 0.015), 0.6, 0), "mark": ((0.16, 0.16, 0.155), 0.5, 0.6), "clear": ((0.09, 0.075, 0.045), 0.25, 0),
    "paint": ((0.7, 0.7, 0.68), 0.7, 0), "paintred": ((0.6, 0.05, 0.03), 0.7, 0), "glass": ((0.02, 0.04, 0.06), 0.05, 1), "void": ((0, 0, 0), 1, 0),
}


def shots(obs, hidden, path):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = 16
    sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = 1200, 520
    sc.view_settings.view_transform = "AgX"
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.16, 0.18, 0.2, 1)
    for m in bpy.data.materials:
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        c, r, k = LOOK.get(m.name.split(".")[0], ((1, 0, 1), 0.5, 0))
        b, o = nt.nodes.new("ShaderNodeBsdfPrincipled"), nt.nodes.new("ShaderNodeOutputMaterial")
        b.inputs["Base Color"].default_value, b.inputs["Roughness"].default_value, b.inputs["Metallic"].default_value = (*c, 1), r, k
        nt.links.new(b.outputs[0], o.inputs[0])
    for o in obs:
        o.hide_render = o.name in hidden
        if o.name == "trigger":
            o.location = (0, 0.87, -0.13)
    for at, e, s in (((6, 9, 3), 900, 5), ((-7, 5, -2), 500, 4), ((3, 2, 9), 260, 3), ((-3, 8, 6), 500, 4)):
        l = bpy.data.objects.new("l", bpy.data.lights.new("l", "AREA"))
        l.data.energy, l.data.size = e, s
        l.matrix_world = Matrix.Translation(at) @ (Vector((0, 1, 1)) - Vector(at)).to_track_quat("-Z", "Y").to_matrix().to_4x4()
        sc.collection.objects.link(l)
    cam = bpy.data.objects.new("c", bpy.data.cameras.new("c"))
    sc.collection.objects.link(cam)
    sc.camera = cam
    vis = [o for o in obs if not o.hide_render]
    zs = [v.co.z for o in vis for v in o.data.vertices if o.name != "trigger"]
    mid, span = (min(zs) + max(zs)) / 2, max(zs) - min(zs)
    for i, (d, ortho) in enumerate((((1, 0, 0), True), ((-1, 0, 0), True), ((0.62, 0.55, -0.72), False))):
        t = Vector((0, 0.95, mid))
        d = Vector(d).normalized()
        z = d
        x = Vector((0, 1, 0)).cross(z).normalized()
        y = z.cross(x)
        cam.matrix_world = Matrix.Translation(t + d * (12 if ortho else span * 1.25 + 1)) @ Matrix((x, y, z)).transposed().to_4x4()
        cam.data.type = "ORTHO" if ortho else "PERSP"
        cam.data.ortho_scale = max(span * 1.06, 4.9 * 1200 / 520 * 0.62)
        cam.data.lens = 42
        sc.render.filepath = path.replace(".png", f"_{i}.png")
        bpy.ops.render.render(write_still=True)
