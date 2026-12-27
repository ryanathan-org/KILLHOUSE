"""Blender build script: abandoned-warehouse blend -> Enriched range scene.

Steps
1. Open the Sketchfab warehouse blend (kept untouched on disk), rebuild every
   material from the local baked textures, remove broken scatter helpers and
   rescale the scene to human metric size (floor at z=0, centered XY).
2. Procedurally model a set of range props at true scale, origin at floor,
   front facing -Y:  steel popper / gong / silhouette / paper bullseye targets,
   closed + open wooden ammo crates (brass rounds inside), steel ammo can,
   pallet, sandbag wall, steel drums, lane sign.
3. Place linked copies of the props as a shooting bay in the warehouse.
4. Save the new blend, resize/compress textures, export GLB files:
     public/models/maps/abandoned_warehouse_range.glb  (full scene + props)
     public/models/maps/range_props.glb                (prop library only)
5. Render Cycles previews for both.
"""
import bpy, bmesh, math, os, sys, random
import numpy as np
from mathutils import Vector, Matrix, Euler, Quaternion

ROOT = r"C:\Deepseek4"
SRC = os.path.join(ROOT, r"maps\models\abandonedwarehouse\source\120341026ade4e2fbf1e6d36a0acf83b.blend.blend")
TEX_SRC = os.path.join(ROOT, r"maps\models\abandonedwarehouse\textures")
EXPORTS = os.path.join(ROOT, r"maps\exports")
TEX_OUT = os.path.join(EXPORTS, "textures")
MODELS_OUT = os.path.join(ROOT, r"public\models\maps")
BLEND_OUT = os.path.join(ROOT, r"maps\models\abandonedwarehouse\source\abandonedwarehouse_range.blend")
os.makedirs(TEX_OUT, exist_ok=True)
os.makedirs(MODELS_OUT, exist_ok=True)

bpy.ops.wm.open_mainfile(filepath=SRC)
scene = bpy.context.scene
random.seed(7)

# ===========================================================================
# 1. Warehouse repair
# ===========================================================================
local_files = {f.lower(): os.path.join(TEX_SRC, f) for f in os.listdir(TEX_SRC)}

MAT_TEX = {
    'briques-ss-fenetre': 'mur-ss-fenetres.png',
    'briques-sur-fenetre': 'mur-sur-fenetres.png',
    'mur-arriere': 'mur-arriere.png',
    'mur-droite': 'mur-droite.png',
    'mur-fond': 'mur-fond.png',
    'mur-gauche': 'mur-gauche.png',
    'colonne-beton': 'colonnes-droites.png',
    'colonne-beton.001': 'colonnes-gauches.png',
    'poutre-toit.001': 'poutres-main.png',
    'poutre-toit.002': 'toiture-tole-droite.png',
    'poutre-toit.003': 'toiture-tole-gauche.png',
    'palette': 'palette.png',
    'palette.001': 'planche.png',
    'sol': 'sol-bake.png',
    'toiture-tole': 'toiture-tole-droite.png',
    'toiture-tole.001': 'toiture-tole-gauche.png',
    'TexturesCom_DoorsRollup0044_M': 'porte-metal.png',
    'TexturesCom_DoorsWoodBarn0017_M': 'porte-bois.png',
    'TexturesCom_CardboardPlain0019_2_alphamasked_S': 'TexturesCom_CardboardPlain0019_2_alphamask.png',
    'TexturesCom_CardboardPlain0022_2_alphamasked_S': 'TexturesCom_CardboardPlain0022_2_alphamask.png',
    'TexturesCom_CardboardPlain0026_2_alphamasked_S': 'TexturesCom_CardboardPlain0026_2_alphamask.png',
    'fenetre.002': 'TexturesCom_WindowsBacklit0019_15_M.jpg',
    'fenetre.004': 'TexturesCom_WindowsBacklit0019_12_M.jpg',
    'fenetre.005': 'TexturesCom_WindowsBacklit0019_14_M.jpg',
    'fenetre.006': 'TexturesCom_WindowsBacklit0019_13_M.jpg',
    'DM_Watch_Your_Step_graffiti': 'DM_Watch_Your_Step_graffiti.png',
    'pandagun_1280': 'pandagun_1280.png',
    'gravas': 'RockSharp0024_1_S.jpeg',
}
EMISSIVE = {'fenetre.002', 'fenetre.004', 'fenetre.005', 'fenetre.006'}
ALPHA_MATS = {
    'TexturesCom_CardboardPlain0019_2_alphamasked_S', 'TexturesCom_CardboardPlain0022_2_alphamasked_S',
    'TexturesCom_CardboardPlain0026_2_alphamasked_S', 'DM_Watch_Your_Step_graffiti', 'pandagun_1280',
}
PLAIN = {
    'chaise': ((0.03, 0.03, 0.03), 0.6, 0.0),
    'lampe': ((0.04, 0.04, 0.04), 0.4, 0.6),
    'lampe-interieure': ((0.95, 0.9, 0.8), 0.4, 0.0),
    'cable': ((0.02, 0.02, 0.02), 0.7, 0.0),
    'cable.001': ((0.02, 0.02, 0.02), 0.7, 0.0),
    'Material': ((0.035, 0.035, 0.035), 0.75, 0.0),
    'poutre-toit.000': ((0.35, 0.33, 0.3), 0.9, 0.0),
    'dust': ((0.8, 0.8, 0.8), 1.0, 0.0),
}


def load_image(path):
    for im in bpy.data.images:
        try:
            if os.path.normcase(os.path.abspath(bpy.path.abspath(im.filepath))) == os.path.normcase(path):
                return im
        except Exception:
            pass
    im = bpy.data.images.load(path, check_existing=False)
    return im


def rebuild_material(m):
    name = m.name
    base = name
    if base not in MAT_TEX and base not in PLAIN:
        stem = base.rsplit('.', 1)[0]
        for k in MAT_TEX.keys():
            if k.rsplit('.', 1)[0] == stem and k not in ('palette', 'poutre-toit', 'toiture-tole'):
                base = k
                break
    nodes = m.node_tree.nodes
    links = m.node_tree.links
    nodes.clear()
    out = nodes.new('ShaderNodeOutputMaterial')
    bsdf = nodes.new('ShaderNodeBsdfPrincipled')
    links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    texfile = MAT_TEX.get(name) or MAT_TEX.get(base)
    if base in PLAIN or name in PLAIN:
        col, rough, metal = PLAIN.get(base) or PLAIN.get(name) or PLAIN['Material']
        bsdf.inputs['Base Color'].default_value = (*col, 1.0)
        bsdf.inputs['Roughness'].default_value = rough
        bsdf.inputs['Metallic'].default_value = metal
        if 'lampe-interieure' in name:
            bsdf.inputs['Emission Color'].default_value = (1.0, 0.85, 0.6, 1.0)
            bsdf.inputs['Emission Strength'].default_value = 2.5
        return
    if texfile and texfile.lower() in local_files:
        im = load_image(local_files[texfile.lower()])
        tex = nodes.new('ShaderNodeTexImage')
        tex.image = im
        links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
        bsdf.inputs['Roughness'].default_value = 0.82
        if name in EMISSIVE or base in EMISSIVE:
            links.new(tex.outputs['Color'], bsdf.inputs['Emission Color'])
            bsdf.inputs['Emission Strength'].default_value = 1.6
        if name in ALPHA_MATS or base in ALPHA_MATS:
            links.new(tex.outputs['Alpha'], bsdf.inputs['Alpha'])
            try:
                m.blend_method = 'CLIP'
            except Exception:
                pass
            try:
                m.surface_render_method = 'DITHERED'
            except Exception:
                pass
    else:
        bsdf.inputs['Base Color'].default_value = (0.35, 0.34, 0.32, 1.0)
        bsdf.inputs['Roughness'].default_value = 0.9


for m in list(bpy.data.materials):
    if m.use_nodes and m.node_tree:
        rebuild_material(m)

DROP = {
    'BezierCurve.001', 'BezierCurve.005', 'BezierCurve.033', 'Icosphere', 'Icosphere.1295',
    'TexturesCom_CardboardPlain0019_2_alphamasked_S', 'BezierCurve.005',
}
for o in list(bpy.data.objects):
    if o.type == 'CURVE' or o.name in DROP or o.name.startswith('Plane.01') or o.name.startswith('Plane.02'):
        bpy.data.objects.remove(o, do_unlink=True)

S = 2.1
floor_obj = bpy.data.objects.get('Plane')
pts = [floor_obj.matrix_world @ v.co for v in floor_obj.data.vertices]
floor_z0 = min(p.z for p in pts)
xs = [p.x for p in pts]
ys = [p.y for p in pts]
cx = (min(xs) + max(xs)) * 0.5
cy = (min(ys) + max(ys)) * 0.5
X = Matrix.Translation((-cx * S, -cy * S, -floor_z0 * S)) @ Matrix.Scale(S, 4)
for o in bpy.data.objects:
    if o.parent is None:
        o.matrix_world = X @ o.matrix_world
bpy.context.view_layer.update()
WAREHOUSE_OBJS = [o for o in scene.objects if o.name not in ('Camera', 'Sun')]
for o in (bpy.data.objects.get('Camera'), bpy.data.objects.get('Sun')):
    if o:
        bpy.data.objects.remove(o, do_unlink=True)
pts = [floor_obj.matrix_world @ v.co for v in floor_obj.data.vertices]
FLOOR_X = (min(p.x for p in pts), max(p.x for p in pts))
FLOOR_Y = (min(p.y for p in pts), max(p.y for p in pts))
print('WAREHOUSE floor X', FLOOR_X, 'Y', FLOOR_Y, 'objects', len(WAREHOUSE_OBJS))

# ===========================================================================
# 2. Prop materials & generated textures
# ===========================================================================
def make_material(name, color, rough=0.7, metal=0.0, emission=None, emission_strength=0.0, image=None, alpha=False):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*color, 1.0)
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = metal
    if emission:
        bsdf.inputs['Emission Color'].default_value = (*emission, 1.0)
        bsdf.inputs['Emission Strength'].default_value = emission_strength
    if image is not None:
        tex = nt.nodes.new('ShaderNodeTexImage')
        tex.image = image
        nt.links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
        if alpha:
            nt.links.new(tex.outputs['Alpha'], bsdf.inputs['Alpha'])
            try:
                m.blend_method = 'CLIP'
            except Exception:
                pass
            try:
                m.surface_render_method = 'DITHERED'
            except Exception:
                pass
    return m


def gen_image(name, w, h, pixels, path_dir=TEX_OUT):
    """pixels: float array (h, w, 3) in 0..1 (row 0 = bottom)."""
    img = bpy.data.images.get(name)
    if img:
        bpy.data.images.remove(img)
    img = bpy.data.images.new(name, w, h, alpha=False)
    rgba = np.ones((h, w, 4), dtype=np.float32)
    rgba[..., :3] = np.clip(pixels, 0, 1)
    img.pixels.foreach_set(rgba.ravel())
    img.colorspace_settings.name = 'sRGB'
    path = os.path.join(path_dir, name + '.png')
    img.filepath_raw = path
    img.file_format = 'PNG'
    img.save()
    return img


def make_wood_texture():
    rng = np.random.default_rng(11)
    w = h = 512
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    rows = 6
    v = yy / h * rows
    plank = np.floor(v).astype(int)
    tone = rng.uniform(0.78, 1.12, rows + 2)[plank]
    grain = 0.5 + 0.5 * np.sin(xx * 0.055 + 5.5 * np.sin(yy * 0.035 + plank * 2.1) + rng.normal(0, 0.22, (h, w)))
    fine = 0.5 + 0.5 * np.sin(xx * 0.42 + yy * 0.06 + rng.normal(0, 0.25, (h, w)))
    lum = (0.72 + 0.2 * grain + 0.08 * fine) * tone
    edge = np.clip(np.minimum(v - np.floor(v), 1.0 - (v - np.floor(v))) / 0.03, 0, 1)
    lum *= 0.42 + 0.58 * edge
    base = np.array([0.66, 0.47, 0.25], dtype=np.float32)
    px = lum[..., None] * base[None, None, :]
    return gen_image('prop_wood', w, h, px)


def make_hessian_texture():
    rng = np.random.default_rng(23)
    w = h = 256
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    weave = 0.5 + 0.5 * np.sin(xx * 1.25) * np.sin(yy * 1.25)
    weave2 = 0.5 + 0.5 * np.sin((xx + yy) * 0.55)
    n = rng.normal(0, 1, (h, w))
    lum = 0.78 + 0.13 * weave + 0.08 * weave2 + 0.06 * n
    base = np.array([0.64, 0.56, 0.42], dtype=np.float32)
    px = lum[..., None] * base[None, None, :]
    return gen_image('prop_hessian', w, h, px)


wood_img = make_wood_texture()
hess_img = make_hessian_texture()

M = {}
M['steel'] = make_material('prop_steel', (0.075, 0.08, 0.085), 0.42, 0.85)
M['steel_white'] = make_material('prop_steel_white', (0.78, 0.78, 0.75), 0.45, 0.25)
M['steel_grey'] = make_material('prop_steel_grey', (0.32, 0.33, 0.34), 0.5, 0.7)
M['orange'] = make_material('prop_paint_orange', (0.85, 0.25, 0.04), 0.5, 0.1)
M['red'] = make_material('prop_paint_red', (0.5, 0.045, 0.035), 0.55, 0.05)
M['black'] = make_material('prop_paint_black', (0.018, 0.018, 0.02), 0.6, 0.05)
M['white'] = make_material('prop_paper_white', (0.86, 0.84, 0.78), 0.85, 0.0)
M['cardboard'] = make_material('prop_cardboard', (0.42, 0.3, 0.18), 0.9, 0.0)
M['wood'] = make_material('prop_wood', (1, 1, 1), 0.72, 0.0, image=wood_img)
M['wood_dark'] = make_material('prop_wood_dark', (0.24, 0.17, 0.1), 0.78, 0.0, image=wood_img)
M['brass'] = make_material('prop_brass', (0.83, 0.6, 0.22), 0.22, 1.0)
M['copper'] = make_material('prop_copper', (0.7, 0.34, 0.2), 0.3, 1.0)
M['olive'] = make_material('prop_olive', (0.095, 0.125, 0.07), 0.55, 0.45)
M['yellow'] = make_material('prop_stencil_yellow', (0.86, 0.68, 0.14), 0.62, 0.0)
M['sandbag'] = make_material('prop_sandbag', (1, 1, 1), 0.95, 0.0, image=hess_img)
M['rope'] = make_material('prop_rope', (0.42, 0.35, 0.24), 0.9, 0.0)
M['barrel_blue'] = make_material('prop_barrel_blue', (0.07, 0.18, 0.32), 0.48, 0.55)
M['barrel_red'] = make_material('prop_barrel_red', (0.42, 0.06, 0.045), 0.5, 0.5)

coll_lib = bpy.data.collections.new('PROP_LIBRARY_MASTERS')
scene.collection.children.link(coll_lib)
coll_range = bpy.data.collections.new('RANGE_PROPS')
scene.collection.children.link(coll_range)

# ===========================================================================
# 3. Geometry helpers
# ===========================================================================
def _finish(name, bm, mat, coll):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    if mat is not None:
        me.materials.append(mat)
    ob = bpy.data.objects.new(name, me)
    coll.objects.link(ob)
    return ob


def box(name, size, loc, mat, coll=coll_lib, rot=(0, 0, 0), bevel=0.0, seg=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(size) * 0.45), offset_type='OFFSET', segments=seg, profile=0.72, affect='EDGES')
    mat4 = Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=mat4, verts=bm.verts)
    return _finish(name, bm, mat, coll)


def cyl(name, r, depth, loc, mat, coll=coll_lib, axis='Z', seg=20, rot=(0, 0, 0), r2=None, bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r, radius2=(r if r2 is None else r2), depth=depth)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-6], offset=bevel, offset_type='OFFSET', segments=2, profile=0.7, affect='EDGES')
    mat4 = Matrix.Identity(4)
    if axis == 'Y':
        mat4 = Matrix.Rotation(math.pi / 2, 4, 'X')
    elif axis == 'X':
        mat4 = Matrix.Rotation(math.pi / 2, 4, 'Y')
    mat4 = Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4() @ mat4
    bmesh.ops.transform(bm, matrix=mat4, verts=bm.verts)
    return _finish(name, bm, mat, coll)


def poly_prism(name, pts_xz, depth, y_center, mat, coll=coll_lib, bevel=0.004):
    """Extruded silhouette: outline in XZ plane, thickness along Y."""
    bm = bmesh.new()
    front = [bm.verts.new((x, y_center - depth / 2, z)) for x, z in pts_xz]
    back = [bm.verts.new((x, y_center + depth / 2, z)) for x, z in pts_xz]
    n = len(pts_xz)
    bm.faces.new(front)
    bm.faces.new(list(reversed(back)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([front[j], front[i], back[i], back[j]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and abs(e.verts[0].co.y - e.verts[1].co.y) < 1e-6], offset=min(bevel, depth * 0.4), offset_type='OFFSET', segments=2, profile=0.7, affect='EDGES')
    return _finish(name, bm, mat, coll)


def add_text(body, size, loc, mat, coll=coll_lib, rot=(math.pi / 2, 0, 0), extrude=0.0012, align='CENTER', spacing=1.0):
    cu = bpy.data.curves.new('txt', 'FONT')
    cu.body = body
    cu.size = size
    cu.extrude = extrude
    cu.align_x = align
    cu.align_y = 'CENTER'
    cu.space_character = spacing
    ob = bpy.data.objects.new('txt', cu)
    coll.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = rot
    bpy.context.view_layer.update()
    for o in bpy.context.selected_objects:
        o.select_set(False)
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.convert(target='MESH')
    ob = bpy.context.view_layer.objects.active
    ob.data.materials.clear()
    ob.data.materials.append(mat)
    return ob


def join(objs, name):
    objs = [o for o in objs if o is not None]
    for o in bpy.context.selected_objects:
        o.select_set(False)
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active
    ob.name = name
    ob.data.name = name
    return ob

# ===========================================================================
# 4. Prop builders (local space, floor at z=0, front = -Y)
# ===========================================================================
def cyl_between(name, p0, p1, r, mat, seg=8):
    p0 = Vector(p0)
    p1 = Vector(p1)
    d = p1 - p0
    length = max(1e-4, d.length)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r, radius2=r, depth=length + r * 0.7)
    q = d.to_track_quat('Z', 'Y')
    mat4 = Matrix.Translation((p0 + p1) * 0.5) @ q.to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=mat4, verts=bm.verts)
    return _finish(name, bm, mat, coll_lib)


def rope_from_pts(prefix, pts, thick, mat):
    return [cyl_between(f'{prefix}_{i}', pts[i], pts[i + 1], thick, mat) for i in range(len(pts) - 1)]


def build_popper():
    parts = []
    parts.append(box('p_base', (0.46, 0.36, 0.014), (0, 0, 0.007), M['steel'], bevel=0.004))
    parts.append(box('p_stem', (0.06, 0.05, 0.58), (0, 0.055, 0.30), M['steel'], bevel=0.008))
    parts.append(box('p_gussetL', (0.03, 0.24, 0.2), (-0.11, 0.05, 0.11), M['steel'], rot=(0.5, 0, 0), bevel=0.005))
    parts.append(box('p_gussetR', (0.03, 0.24, 0.2), (0.11, 0.05, 0.11), M['steel'], rot=(0.5, 0, 0), bevel=0.005))
    # plate silhouette (rounded octagon) 0.32 wide, 0.52 tall, center z = 0.90
    w, h, ch = 0.16, 0.26, 0.07
    zc = 0.92
    pts = [(-w + ch, zc - h), (w - ch, zc - h), (w, zc - h + ch), (w, zc + h - ch), (w - ch * 1.25, zc + h),
           (-w + ch * 1.25, zc + h), (-w, zc + h - ch), (-w, zc - h + ch)]
    parts.append(poly_prism('p_plate', pts, 0.014, -0.012, M['steel_white'], bevel=0.004))
    parts.append(box('p_hinge', (0.2, 0.06, 0.07), (0, 0.012, 0.66), M['steel'], bevel=0.008))
    # bullseye paint
    parts.append(cyl('p_ring_o', 0.085, 0.004, (0, -0.021, zc + 0.02), M['orange'], axis='Y', seg=28))
    parts.append(cyl('p_ring_w', 0.05, 0.005, (0, -0.022, zc + 0.02), M['steel_white'], axis='Y', seg=24))
    parts.append(cyl('p_ring_b', 0.018, 0.006, (0, -0.023, zc + 0.02), M['black'], axis='Y', seg=16))
    return join(parts, 'prop_target_popper')


def build_gong():
    parts = []
    for sx in (-0.62, 0.62):
        parts.append(box('g_post', (0.05, 0.05, 1.86), (sx, 0, 0.93), M['steel'], bevel=0.008))
        parts.append(box('g_foot', (0.09, 0.52, 0.05), (sx, 0, 0.025), M['steel'], bevel=0.008))
        parts.append(box('g_brace', (0.035, 0.44, 0.035), (sx, 0, 0.18), M['steel'], rot=(0.9, 0, 0), bevel=0.005))
    parts.append(box('g_bar', (1.34, 0.055, 0.055), (0, 0, 1.83), M['steel'], bevel=0.008))
    # round plate Ø0.48, axis Y
    zc = 1.30
    parts.append(cyl('g_plate', 0.24, 0.018, (0, 0, zc), M['steel_white'], axis='Y', seg=40, bevel=0.005))
    parts.append(cyl('g_ring_o', 0.115, 0.004, (0, -0.014, zc), M['orange'], axis='Y', seg=32))
    parts.append(cyl('g_ring_w', 0.07, 0.005, (0, -0.015, zc), M['steel_white'], axis='Y', seg=28))
    parts.append(cyl('g_ring_b', 0.026, 0.006, (0, -0.016, zc), M['black'], axis='Y', seg=18))
    # chains: 2 chains of 4 links from bar to plate top
    for sx in (-0.115, 0.115):
        for i in range(4):
            z = 1.56 + i * 0.07
            parts.append(cyl('g_link', 0.022, 0.014, (sx, 0, z), M['steel'], axis=('X' if i % 2 == 0 else 'Z'), seg=10, r2=0.022))
        parts.append(cyl('g_wire', 0.006, 0.14, (sx, 0, 1.63), M['steel'], seg=8))
        parts.append(cyl('g_clip', 0.02, 0.02, (sx, 0, zc + 0.25), M['steel'], axis='X', seg=10))
    return join(parts, 'prop_target_gong')


def build_silhouette():
    parts = []
    parts.append(box('s_base', (0.56, 0.10, 0.045), (0, 0.0, 0.0225), M['steel'], bevel=0.008))
    parts.append(box('s_footb', (0.10, 0.46, 0.045), (0, 0.16, 0.0225), M['steel'], bevel=0.008))
    parts.append(box('s_stem', (0.05, 0.04, 0.86), (0, 0.035, 0.47), M['steel'], bevel=0.007))
    # classic silhouette outline (XZ), bottom at z=0.86
    z0 = 0.86
    outline = [
        (-0.13, z0), (0.13, z0), (0.155, z0 + 0.06), (0.16, z0 + 0.30), (0.175, z0 + 0.44), (0.20, z0 + 0.47),
        (0.20, z0 + 0.52), (0.14, z0 + 0.565), (0.065, z0 + 0.58), (0.062, z0 + 0.63), (0.085, z0 + 0.66),
        (0.085, z0 + 0.74), (0.05, z0 + 0.80), (0.0, z0 + 0.815), (-0.05, z0 + 0.80), (-0.085, z0 + 0.74),
        (-0.085, z0 + 0.66), (-0.062, z0 + 0.63), (-0.065, z0 + 0.58), (-0.14, z0 + 0.565), (-0.20, z0 + 0.52),
        (-0.20, z0 + 0.47), (-0.175, z0 + 0.44), (-0.16, z0 + 0.30), (-0.155, z0 + 0.06),
    ]
    parts.append(poly_prism('s_plate', outline, 0.012, -0.006, M['steel_white'], bevel=0.003))
    parts.append(box('s_mount', (0.16, 0.05, 0.10), (0, 0.03, 0.88), M['steel'], bevel=0.008))
    # orange scoring zone on torso
    parts.append(cyl('s_zone', 0.075, 0.004, (0, -0.013, z0 + 0.31), M['orange'], axis='Y', seg=28))
    parts.append(cyl('s_zone_w', 0.045, 0.005, (0, -0.014, z0 + 0.31), M['steel_white'], axis='Y', seg=24))
    parts.append(cyl('s_zone_b', 0.016, 0.006, (0, -0.015, z0 + 0.31), M['black'], axis='Y', seg=14))
    # head zone
    parts.append(cyl('s_head_o', 0.045, 0.004, (0, -0.013, z0 + 0.70), M['orange'], axis='Y', seg=24))
    parts.append(cyl('s_head_b', 0.016, 0.005, (0, -0.014, z0 + 0.70), M['black'], axis='Y', seg=14))
    return join(parts, 'prop_target_silhouette')


def build_paper_target():
    parts = []
    # wooden stand
    for sx in (-0.36, 0.36):
        parts.append(box('t_leg', (0.045, 0.045, 1.52), (sx, 0.03, 0.76), M['wood_dark'], rot=(0.06, 0, 0), bevel=0.005))
        parts.append(box('t_foot', (0.07, 0.46, 0.045), (sx, 0.02, 0.0225), M['wood_dark'], bevel=0.005))
    parts.append(box('t_rail1', (0.86, 0.03, 0.05), (0, 0.065, 0.42), M['wood_dark'], bevel=0.005))
    parts.append(box('t_rail2', (0.86, 0.03, 0.05), (0, 0.06, 1.40), M['wood_dark'], bevel=0.005))
    parts.append(box('t_rail3', (0.86, 0.03, 0.05), (0, 0.045, 1.02), M['wood_dark'], bevel=0.005))
    # backer + paper
    zc = 1.14
    parts.append(box('t_backer', (0.64, 0.012, 0.64), (0, 0.02, zc), M['cardboard'], bevel=0.003))
    parts.append(box('t_paper', (0.56, 0.004, 0.56), (0, 0.012, zc), M['white'], bevel=0.0))
    # rings (concentric discs, facing -Y)
    rings = [(0.21, M['black']), (0.18, M['white']), (0.15, M['black']), (0.12, M['white']), (0.09, M['black']),
             (0.06, M['white']), (0.032, M['red'])]
    y = 0.0095
    for rad, mat in rings:
        parts.append(cyl('t_ring', rad, 0.0014, (0, y, zc), mat, axis='Y', seg=36))
        y -= 0.001
    parts.append(cyl('t_ring_in', 0.008, 0.0015, (0, y, zc), M['white'], axis='Y', seg=12))
    return join(parts, 'prop_target_paper')


def crate_parts(open_lid=False):
    parts = []
    L, W, H = 0.50, 0.30, 0.25          # internal body ~ (0.47, 0.27, 0.21)
    t = 0.018                            # plank thickness
    # body sides: 2 horizontal slats each (front/back) and 3 on ends
    for sy in (-1, 1):
        parts.append(box('c_slat_lo', (L, t, 0.105), (0, sy * (W / 2 - t / 2), 0.022 + 0.0 + 0.0525), M['wood'], bevel=0.003))
        parts.append(box('c_slat_hi', (L, t, 0.105), (0, sy * (W / 2 - t / 2), H - 0.022 - 0.0525 + t), M['wood'], bevel=0.003))
    for sx in (-1, 1):
        for i in range(3):
            parts.append(box('c_side', (t, W - 2 * t, 0.068), (sx * (L / 2 - t / 2), 0, 0.055 + i * 0.075), M['wood'], bevel=0.003))
    # bottom (3 planks)
    for i in range(3):
        parts.append(box('c_bot', (L, W / 3 - 0.003, 0.018), (0, -W / 3 + i * (W / 3), 0.012), M['wood']))
    # corner battens
    for sx in (-1, 1):
        for sy in (-1, 1):
            parts.append(box('c_batten', (0.05, 0.03, H + 0.012), (sx * (L / 2 - 0.025), sy * (W / 2 + 0.001), (H + 0.012) / 2), M['wood_dark'], bevel=0.004))
    # front/back horizontal battens at top
    for sy in (-1, 1):
        parts.append(box('c_hbatten', (L + 0.02, 0.022, 0.04), (0, sy * (W / 2 + 0.004), H - 0.016), M['wood_dark'], bevel=0.003))
    # steel latches & hinges
    for sx in (-0.15, 0.15):
        parts.append(box('c_latch', (0.035, 0.012, 0.07), (sx, -W / 2 - 0.018, H - 0.05), M['steel'], bevel=0.002))
    for sx in (-0.17, 0.17):
        parts.append(box('c_hinge', (0.05, 0.012, 0.03), (sx, W / 2 + 0.018, H + 0.006), M['steel'], bevel=0.002))
    # rope handles on both ends (arc in the X-Z plane bulging outward)
    for sx in (-1, 1):
        cx = sx * (L / 2 + 0.004)
        pts = [(cx + sx * math.sin(math.pi * i / 6) * 0.058, 0.0, 0.165 + math.cos(math.pi * i / 6) * 0.052) for i in range(7)]
        parts += rope_from_pts('c_rope', pts, 0.0065, M['rope'])
    # lid
    lid_parts = []
    if not open_lid:
        for i in range(4):
            lid_parts.append(box('c_lid', (L + 0.012, W / 4 - 0.003, 0.016), (0, -W / 2 + (i + 0.5) * (W / 4), H + 0.008), M['wood'], bevel=0.002))
        for sx in (-0.17, 0.17):
            lid_parts.append(box('c_lidb', (0.05, W + 0.01, 0.022), (sx, 0, H + 0.024), M['wood_dark'], bevel=0.003))
        parts += lid_parts
    # stencil paint on front face
    fy = -W / 2 - 0.0125
    parts.append(add_text('9x19', 0.095, (-0.025, fy, 0.135), M['yellow'], extrude=0.0012))
    parts.append(add_text('1000 RDS', 0.032, (0.0, fy, 0.062), M['yellow'], extrude=0.001))
    parts.append(add_text('FMJ 115GR', 0.024, (0.0, fy, 0.022), M['yellow'], extrude=0.0009))
    parts.append(add_text('LOT 03-77', 0.022, (0.155, fy, 0.135), M['yellow'], extrude=0.0009))
    return parts


def build_crate_closed():
    return join(crate_parts(False), 'prop_ammo_crate_closed')


def build_crate_open():
    parts = crate_parts(True)
    L, W, H, t = 0.50, 0.30, 0.25, 0.018
    # lid leaning against the back
    lid = []
    for i in range(4):
        lid.append(box('o_lid', (L + 0.012, W / 4 - 0.003, 0.016), (0, -W / 2 + (i + 0.5) * (W / 4), 0), M['wood'], bevel=0.002))
    for sx in (-0.17, 0.17):
        lid.append(box('o_lidb', (0.05, W + 0.01, 0.022), (sx, 0, 0.014), M['wood_dark'], bevel=0.003))
    lid = join(lid, 'o_lid_grp')
    lid.location = (0, W / 2 + 0.19, 0.275)
    lid.rotation_euler = (math.radians(-72), 0, 0)
    parts.append(lid)
    # brass rounds standing in the crate: grid of 18 x 9
    bm_case = bmesh.new()
    cols, rows = 18, 9
    sx, sy = 0.0245, 0.0255
    top_z = 0.196
    rng = random.Random(4)
    for iy in range(rows):
        for ix in range(cols):
            px = -L / 2 + 0.035 + ix * sx + (rng.uniform(-0.0012, 0.0012))
            py = -W / 2 + 0.026 + iy * sy + (rng.uniform(-0.0012, 0.0012))
            # case body
            bmesh.ops.create_cone(bm_case, cap_ends=True, cap_tris=False, segments=8, radius1=0.0048, radius2=0.0047, depth=0.019,
                                  matrix=Matrix.Translation((px, py, top_z - 0.0095)))
            # bullet
            bmesh.ops.create_cone(bm_case, cap_ends=True, cap_tris=False, segments=8, radius1=0.0045, radius2=0.0034, depth=0.008,
                                  matrix=Matrix.Translation((px, py, top_z + 0.004)))
            bmesh.ops.create_cone(bm_case, cap_ends=True, cap_tris=False, segments=8, radius1=0.0034, radius2=0.0012, depth=0.005,
                                  matrix=Matrix.Translation((px, py, top_z + 0.0105)))
    cases_ob = _finish('o_cases', bm_case, M['brass'], coll_lib)
    parts.append(cases_ob)
    # copper tips overlay: separate small cones so tips read as copper
    bm_tip = bmesh.new()
    for iy in range(rows):
        for ix in range(cols):
            px = -L / 2 + 0.035 + ix * sx
            py = -W / 2 + 0.026 + iy * sy
            bmesh.ops.create_cone(bm_tip, cap_ends=True, cap_tris=False, segments=8, radius1=0.0036, radius2=0.0012, depth=0.0055,
                                  matrix=Matrix.Translation((px, py, top_z + 0.0108)))
    parts.append(_finish('o_tips', bm_tip, M['copper'], coll_lib))
    # loose rounds on the floor beside the crate
    loose = []
    for k, (lx, ly, ang) in enumerate([(0.33, -0.2, 0.5), (0.36, -0.15, 2.1), (0.31, -0.26, 1.2), (0.38, -0.24, 0.2), (0.3, -0.17, 2.8)]):
        loose.append(cyl(f'o_lc{k}', 0.0048, 0.019, (lx, ly, 0.0048), M['brass'], axis='Y', seg=10, rot=(0, 0, ang)))
        loose.append(cyl(f'o_lb{k}', 0.0045, 0.009, (lx + math.cos(ang) * 0.0, ly, 0.0048), M['copper'], axis='Y', seg=10, rot=(0, 0, ang)))
    # move the loose bullet cones to the case mouth side (approx, lay along X)
    for k, (lx, ly, ang) in enumerate([(0.33, -0.2, 0.5), (0.36, -0.15, 2.1), (0.31, -0.26, 1.2), (0.38, -0.24, 0.2), (0.3, -0.17, 2.8)]):
        ob = loose[2 * k + 1]
        ob.location = (lx - math.sin(ang) * 0.0135, ly + math.cos(ang) * 0.0135, 0.0048)
    parts += loose
    # cardboard tray divider visible between layers
    parts.append(box('o_tray', (L - 0.05, W - 0.05, 0.004), (0, 0, 0.188), M['cardboard']))
    return join(parts, 'prop_ammo_crate_open')


def build_ammo_can():
    parts = []
    L, W, H = 0.31, 0.16, 0.19
    parts.append(box('m_body', (L, W, H), (0, 0, H / 2), M['olive'], bevel=0.018, seg=3))
    parts.append(box('m_lid', (L + 0.014, W + 0.012, 0.036), (0, 0, H + 0.014), M['olive'], bevel=0.014, seg=3))
    parts.append(box('m_rim', (L + 0.006, W + 0.006, 0.012), (0, 0, H - 0.002), M['steel'], bevel=0.004))
    # top handle (folded arc in the X-Z plane)
    for sx in (-0.085, 0.085):
        parts.append(box('m_hbase', (0.035, 0.03, 0.012), (sx, 0, H + 0.036), M['steel'], bevel=0.003))
    hpts = [(-math.cos(math.pi * i / 8) * 0.088, 0.0, H + 0.042 + math.sin(math.pi * i / 8) * 0.055) for i in range(9)]
    parts += rope_from_pts('m_handle', hpts, 0.007, M['steel'])
    # latch on front
    parts.append(box('m_latch', (0.075, 0.016, 0.075), (0, -W / 2 - 0.006, H - 0.03), M['steel'], bevel=0.004))
    parts.append(box('m_latch_b', (0.03, 0.02, 0.1), (0, -W / 2 - 0.01, H + 0.005), M['steel'], bevel=0.004))
    # side hinge
    parts.append(box('m_hinge', (0.012, 0.07, 0.04), (L / 2 + 0.003, 0, H + 0.008), M['steel'], bevel=0.003))
    # stencil
    fy = -W / 2 - 0.0015
    parts.append(add_text('9MM', 0.048, (0.0, fy, 0.125), M['yellow'], extrude=0.0012))
    parts.append(add_text('M882', 0.03, (0.0, fy, 0.082), M['yellow'], extrude=0.001))
    parts.append(add_text('100 CARTRIDGES', 0.013, (0.0, fy, 0.048), M['yellow'], extrude=0.0008))
    sx_face = L / 2 + 0.001
    parts.append(add_text('LOT 7A', 0.028, (sx_face, 0.0, 0.11), M['yellow'], rot=(math.pi / 2, 0, math.pi / 2), extrude=0.001))
    return join(parts, 'prop_ammo_can')


def build_pallet():
    parts = []
    Lx, Ly = 1.2, 1.0
    # 7 top deck boards along X
    for i in range(7):
        y = -Ly / 2 + 0.06 + i * ((Ly - 0.12) / 6)
        parts.append(box('pl_top', (Lx, 0.095, 0.022), (0, y, 0.133), M['wood'], bevel=0.003))
    # stringers + blocks
    for sy in (-Ly / 2 + 0.05, 0.0, Ly / 2 - 0.05):
        parts.append(box('pl_stringer', (Lx, 0.095, 0.022), (0, sy, 0.111), M['wood_dark'], bevel=0.003))
        for sx in (-Lx / 2 + 0.06, 0.0, Lx / 2 - 0.06):
            parts.append(box('pl_block', (0.12, 0.095, 0.078), (sx, sy, 0.061), M['wood_dark'], bevel=0.006))
    for sy in (-Ly / 2 + 0.05, 0.0, Ly / 2 - 0.05):
        parts.append(box('pl_bottom', (Lx, 0.095, 0.022), (0, sy, 0.011), M['wood'], bevel=0.003))
    return join(parts, 'prop_pallet')


def build_sandbags():
    parts = []
    rng = random.Random(12)
    rows = [(-0.42, 4), (-0.142, 3), (0.142, 2)]
    bx, by, bz = 0.60, 0.33, 0.155
    for ri, (rz, count) in enumerate(rows):
        for i in range(count):
            x = (i - (count - 1) / 2) * (bx * 0.98) + rng.uniform(-0.02, 0.02)
            y = rng.uniform(-0.02, 0.02)
            rot = (rng.uniform(-0.04, 0.04), rng.uniform(-0.04, 0.04), rng.uniform(-0.09, 0.09))
            ob = box(f'sb_{ri}_{i}', (bx, by, bz), (x, y, 0.085 + ri * 0.145), M['sandbag'], rot=rot, bevel=0.07, seg=3)
            parts.append(ob)
    ob = join(parts, 'prop_sandbag_wall')
    ob.location = (0, 0, 0)
    return ob


def build_barrel(mat, name):
    parts = []
    h, r = 0.88, 0.29
    parts.append(cyl('b_body', r, h, (0, 0, h / 2), mat, seg=28))
    for z in (0.29, 0.60):
        parts.append(cyl('b_rib', r + 0.012, 0.032, (0, 0, z), mat, seg=28))
    parts.append(cyl('b_rim_b', r + 0.014, 0.03, (0, 0, 0.03), mat, seg=28))
    parts.append(cyl('b_rim_t', r + 0.014, 0.03, (0, 0, h - 0.03), mat, seg=28))
    parts.append(cyl('b_lid', r - 0.018, 0.012, (0, 0, h - 0.006), M['steel'], seg=28))
    parts.append(cyl('b_bung', 0.035, 0.016, (0.14, 0.06, h + 0.006), M['steel'], seg=14))
    return join(parts, name)


def build_lane_sign():
    parts = []
    # A-frame: two boards hinged at top
    w, h, ang = 0.58, 0.74, math.radians(13)
    # front board (faces -Y)
    parts.append(box('sign_front', (w, 0.018, h), (0, -0.16, 0.36), M['steel_white'], rot=(-ang, 0, 0), bevel=0.004))
    parts.append(box('sign_back', (w, 0.018, h), (0, 0.16, 0.36), M['steel_grey'], rot=(ang, 0, 0), bevel=0.004))
    parts.append(cyl('sign_hinge', 0.012, w + 0.02, (0, 0, 0.735), M['steel'], axis='X', seg=10))
    parts.append(box('sign_foot_f', (w + 0.04, 0.04, 0.03), (0, -0.30, 0.015), M['steel'], bevel=0.005))
    parts.append(box('sign_foot_b', (w + 0.04, 0.04, 0.03), (0, 0.30, 0.015), M['steel'], bevel=0.005))
    # hazard strip across the top of the front board
    parts.append(box('sign_strip', (w - 0.06, 0.006, 0.07), (0, -0.243, 0.63), M['orange'], rot=(-ang, 0, 0)))
    parts.append(add_text('BAY 03', 0.125, (0, -0.228, 0.50), M['black'], rot=(math.pi / 2 - ang, 0, 0), extrude=0.0012))
    parts.append(add_text('LIVE FIRE', 0.07, (0, -0.182, 0.37), M['red'], rot=(math.pi / 2 - ang, 0, 0), extrude=0.0011))
    parts.append(add_text('KEEP MUZZLE DOWNRANGE', 0.026, (0, -0.125, 0.24), M['black'], rot=(math.pi / 2 - ang, 0, 0), extrude=0.0009))
    parts.append(add_text('EYE & EAR PROTECTION', 0.024, (0, -0.10, 0.19), M['black'], rot=(math.pi / 2 - ang, 0, 0), extrude=0.0008))
    return join(parts, 'prop_lane_sign')


print('building props...')
MASTERS = {}
MASTERS['popper'] = build_popper()
MASTERS['gong'] = build_gong()
MASTERS['silhouette'] = build_silhouette()
MASTERS['paper'] = build_paper_target()
MASTERS['crate_closed'] = build_crate_closed()
MASTERS['crate_open'] = build_crate_open()
MASTERS['ammo_can'] = build_ammo_can()
MASTERS['pallet'] = build_pallet()
MASTERS['sandbags'] = build_sandbags()
MASTERS['barrel_blue'] = build_barrel(M['barrel_blue'], 'prop_barrel_blue')
MASTERS['barrel_red'] = build_barrel(M['barrel_red'], 'prop_barrel_red')
MASTERS['lane_sign'] = build_lane_sign()
for k, ob in MASTERS.items():
    ob.location = (0, 0, 0)
    ob.rotation_euler = (0, 0, 0)
    print('  master', k, ob.name, 'verts', len(ob.data.vertices), 'polys', len(ob.data.polygons))

# ===========================================================================
# 5. Place linked copies in the warehouse as a shooting bay
# ===========================================================================
coll_lib.hide_render = True
coll_lib.hide_viewport = True


def place(key, loc, rot_z_deg=0.0, scale=1.0, name=None, coll=coll_range):
    src = MASTERS[key]
    ob = src.copy()
    ob.data = src.data
    ob.name = name or f'{key}@{loc[0]:.1f},{loc[1]:.1f}'
    coll.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = (0, 0, math.radians(rot_z_deg))
    ob.scale = (scale, scale, scale)
    ob.hide_render = False
    ob.hide_viewport = False
    return ob


FACE_SHOOTER = -90.0   # local -Y (front) -> world -X
placed = []
# down-range steel
placed.append(place('popper', (4.6, -2.0, 0.0), FACE_SHOOTER + 8))
placed.append(place('popper', (6.1, 0.1, 0.0), FACE_SHOOTER - 3))
placed.append(place('popper', (4.6, 2.1, 0.0), FACE_SHOOTER - 9))
placed.append(place('gong', (8.3, 0.0, 0.0), FACE_SHOOTER))
placed.append(place('silhouette', (7.5, -2.7, 0.0), FACE_SHOOTER + 14))
placed.append(place('silhouette', (7.5, 2.8, 0.0), FACE_SHOOTER - 12))
placed.append(place('paper', (3.6, -3.0, 0.0), FACE_SHOOTER + 10))
placed.append(place('paper', (3.6, 3.1, 0.0), FACE_SHOOTER - 8))
# ammo resupply point on the left wall near the firing line
placed.append(place('pallet', (-5.4, -3.15, 0.0), 4))
placed.append(place('crate_closed', (-5.62, -3.2, 0.145), 12, name='crate_closed_a'))
placed.append(place('crate_closed', (-5.28, -3.02, 0.145), -83, name='crate_closed_b'))
placed.append(place('crate_closed', (-5.5, -3.16, 0.395), 96, name='crate_closed_c'))
placed.append(place('crate_open', (-4.25, -3.15, 0.0), -80))
placed.append(place('ammo_can', (-5.42, -3.28, 0.5), 76))
placed.append(place('ammo_can', (-4.72, -2.62, 0.0), 24))
placed.append(place('ammo_can', (-4.5, -2.72, 0.0), 48))
placed.append(place('crate_closed', (-4.05, -3.3, 0.0), 6))
# range clutter
placed.append(place('barrel_blue', (8.9, -3.2, 0.0), 0))
placed.append(place('barrel_red', (8.9, 3.2, 0.0), 40))
placed.append(place('barrel_blue', (1.2, 3.35, 0.0), 70))
placed.append(place('barrel_red', (-1.4, -3.45, 0.0), 0))
placed.append(place('sandbags', (-1.2, 2.55, 0.0), -78, name='sandbags_firing_line'))
placed.append(place('lane_sign', (-6.6, 2.6, 0.0), FACE_SHOOTER - 24))
print('placed', len(placed), 'props')

# ===========================================================================
# 6. Texture downsizing before export
# ===========================================================================
EXPORT_TEX = os.path.join(EXPORTS, 'export_textures')
os.makedirs(EXPORT_TEX, exist_ok=True)
ALPHA_IMG = {'TexturesCom_CardboardPlain0019_2_alphamask.png', 'TexturesCom_CardboardPlain0022_2_alphamask.png',
             'TexturesCom_CardboardPlain0026_2_alphamask.png', 'DM_Watch_Your_Step_graffiti.png', 'pandagun_1280.png',
             'prop_wood.png', 'prop_hessian.png'}
MAXTEX = 1024
used_images = set()
for m in bpy.data.materials:
    if m.use_nodes and m.node_tree:
        for n in m.node_tree.nodes:
            if n.type == 'TEX_IMAGE' and n.image:
                used_images.add(n.image)
print('used images', len(used_images))
for img in sorted(used_images, key=lambda i: i.name):
    if img.size[0] == 0 or img.size[1] == 0:
        print('  SKIP (no data)', img.name)
        continue
    w, h = img.size
    srcname = os.path.basename(bpy.path.abspath(img.filepath)) if img.filepath else (img.name + '.png')
    keep = img.name in ('prop_wood', 'prop_hessian')
    if keep:
        continue
    if max(w, h) > MAXTEX:
        k = MAXTEX / max(w, h)
        img.scale(max(1, int(w * k)), max(1, int(h * k)))
    is_alpha = img.name in ALPHA_IMG or srcname.lower() in {a.lower() for a in ALPHA_IMG}
    stem = os.path.splitext(img.name)[0]
    out = os.path.join(EXPORT_TEX, stem + ('.png' if is_alpha else '.jpg'))
    try:
        if is_alpha:
            img.file_format = 'PNG'
        else:
            img.file_format = 'JPEG'
        img.filepath_raw = out
        img.save(quality=85) if not is_alpha else img.save()
    except Exception as e:
        print('  save fallback', img.name, e)
        img.filepath_raw = out
        img.save()
    img.filepath = out
    img.source = 'FILE'
    try:
        img.reload()
    except Exception:
        pass
print('textures prepared ->', EXPORT_TEX)

# ===========================================================================
# 7. Save blend + export GLBs
# ===========================================================================
try:
    bpy.ops.wm.save_as_mainfile(filepath=BLEND_OUT)
    print('saved blend', BLEND_OUT)
except Exception as e:
    print('BLEND SAVE FAIL', e)


def export_glb(path, objects):
    for o in bpy.context.selected_objects:
        o.select_set(False)
    for o in objects:
        try:
            o.select_set(True)
        except Exception:
            pass
    bpy.context.view_layer.objects.active = objects[0]
    kwargs = dict(filepath=path, export_format='GLB', use_selection=True, export_apply=True,
                  export_yup=True, export_cameras=False, export_lights=False, export_animations=False,
                  export_extras=False, export_materials='EXPORT', export_image_format='AUTO',
                  export_texcoords=True, export_normals=True, export_tangents=False)
    try:
        bpy.ops.export_scene.gltf(**kwargs)
    except TypeError as e:
        print('gltf kwargs fallback', e)
        bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True)
    print('exported', path, os.path.getsize(path) // 1024, 'KB')


SKIP_RENDER = bool(os.environ.get('SKIP_RENDER'))


def render_to(path):
    if SKIP_RENDER:
        print('render skipped', path)
        return
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print('rendered', path)


# 7a. full warehouse scene (everything except hidden masters)
all_wh = [o for o in scene.objects if o.name not in coll_lib.objects and not o.hide_render]
scene_objs = [o for o in all_wh if o.type in ('MESH', 'EMPTY')]
export_glb(os.path.join(MODELS_OUT, 'abandoned_warehouse_range.glb'), scene_objs)

# ===========================================================================
# 8. Render warehouse preview with props
# ===========================================================================
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 40
scene.cycles.use_denoising = True
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.film_transparent = False
# fresh dark studio world (the source file's HDRI is not shipped)
scene.world = bpy.data.worlds.new('PreviewWorld')
scene.world.use_nodes = True
scene.world.node_tree.nodes['Background'].inputs[0].default_value = (0.012, 0.016, 0.02, 1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value = 1.0

preview_rig = []


def add_area(name, loc, rot, energy, size, color=(1, 1, 1)):
    ld = bpy.data.lights.new(name, 'AREA')
    ld.energy = energy
    ld.size = size
    ld.color = color
    ob = bpy.data.objects.new(name, ld)
    scene.collection.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = rot
    preview_rig.append(ob)
    return ob


# low practical pool light near the ammo corner + faint cool wash down-range
add_area('PrevKeyA', (-5.0, -1.0, 3.2), (0, 0, 0), 90, 2.2, (1.0, 0.84, 0.64))
add_area('PrevKeyB', (1.5, 0.0, 3.3), (0, 0, 0), 60, 2.6, (1.0, 0.86, 0.68))
add_area('PrevKeyC', (7.0, 0.5, 3.2), (0, 0, 0), 55, 2.2, (0.78, 0.88, 1.0))

cam_data = bpy.data.cameras.new('PrevCam')
cam_data.lens = 20
cam = bpy.data.objects.new('PrevCam', cam_data)
scene.collection.objects.link(cam)
preview_rig.append(cam)
cam.location = (-2.6, 1.6, 1.65)
direction = Vector((6.4, -0.7, 0.95)) - cam.location
cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
scene.camera = cam
render_to(os.path.join(EXPORTS, 'preview_warehouse_range.png'))

# second angle: ammo resupply corner
cam_data.lens = 26
cam.location = (-2.3, -0.6, 1.35)
direction = Vector((-5.0, -3.1, 0.28)) - cam.location
cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
render_to(os.path.join(EXPORTS, 'preview_warehouse_ammo.png'))

# third angle: down-range steel
cam_data.lens = 24
cam.location = (-2.0, 0.5, 1.6)
direction = Vector((6.3, 0.0, 0.75)) - cam.location
cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
render_to(os.path.join(EXPORTS, 'preview_warehouse_targets.png'))

# ===========================================================================
# 9. Prop library GLB: strip scene to masters, line them up, export
# ===========================================================================
for ob in preview_rig:
    bpy.data.objects.remove(ob, do_unlink=True)
keep = set(MASTERS.values())
for o in list(scene.objects):
    if o not in keep:
        bpy.data.objects.remove(o, do_unlink=True)
coll_lib.hide_render = False
coll_lib.hide_viewport = False
if scene.world:
    scene.world.node_tree.nodes['Background'].inputs[0].default_value = (0.035, 0.04, 0.048, 1)
order = ['pallet', 'crate_closed', 'crate_open', 'ammo_can', 'popper', 'gong', 'silhouette', 'paper', 'sandbags',
         'barrel_blue', 'barrel_red', 'lane_sign']
x = -6.4
for key in order:
    ob = MASTERS[key]
    ob.rotation_euler = (0, 0, 0)
    ob.location = (0, 0, 0)
    bpy.context.view_layer.update()
    dims = ob.dimensions
    # keep the hanging gong frame compact so the row stays readable
    ob.location = (x + dims.x * 0.5, 0, 0)
    x += dims.x + 0.38
ROW_END = x
# stage for preview
gm = bpy.data.materials.new('stage_ground')
gm.use_nodes = True
gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.07, 0.07, 0.075, 1)
gm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.85
bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 0, -0.001))
ground = bpy.context.view_layer.objects.active
ground.name = 'stage_ground'
ground.data.materials.append(gm)
stage_objs = []
row_mid = (ROW_END - 6.4) * 0.5
for i, nm in enumerate(['L1', 'L2', 'L3', 'L4', 'L5']):
    ld = bpy.data.lights.new(nm, 'AREA')
    ld.energy = 68
    ld.size = 3.5
    ld.color = (1.0, 0.9, 0.78) if i < 4 else (0.75, 0.85, 1.0)
    ob = bpy.data.objects.new(nm, ld)
    scene.collection.objects.link(ob)
    lx = -6.0 + i * (ROW_END + 5.0) / 4.0
    ob.location = (lx, -3.4, 3.8)
    ob.rotation_euler = (Vector((lx, 0, 0.5)) - ob.location).to_track_quat('-Z', 'Y').to_euler()
    stage_objs.append(ob)
cd = bpy.data.cameras.new('LibCam')
cd.lens = 22
lcam = bpy.data.objects.new('LibCam', cd)
scene.collection.objects.link(lcam)
lcam.location = (row_mid, -12.0, 2.6)
lcam.rotation_euler = (Vector((row_mid, 0.0, 0.6)) - lcam.location).to_track_quat('-Z', 'Y').to_euler()
scene.camera = lcam
scene.render.resolution_x = 1600
scene.render.resolution_y = 520
scene.cycles.samples = 48
render_to(os.path.join(EXPORTS, 'preview_range_props.png'))

export_glb(os.path.join(MODELS_OUT, 'range_props.glb'), [MASTERS[k] for k in order])
print('ALL DONE')
