"""Stage 1: open the abandoned-warehouse blend, repair materials with the
local baked textures, drop broken scatter/dust helpers, rescale to metric
human size, re-origin the floor to z=0 and render a quick Cycles preview."""
import bpy, os, math, sys
from mathutils import Vector, Matrix

SRC = r"C:\Deepseek4\maps\models\abandonedwarehouse\source\120341026ade4e2fbf1e6d36a0acf83b.blend.blend"
TEX = r"C:\Deepseek4\maps\models\abandonedwarehouse\textures"
OUT = r"C:\Deepseek4\maps\exports"
os.makedirs(OUT, exist_ok=True)

bpy.ops.wm.open_mainfile(filepath=SRC)

local_files = {f.lower(): os.path.join(TEX, f) for f in os.listdir(TEX)}
print("LOCAL TEX", len(local_files))

# material base-name -> baked texture (local file)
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
        if os.path.normcase(bpy.path.abspath(im.filepath)) == os.path.normcase(path):
            return im
    im = bpy.data.images.load(path, check_existing=False)
    im.name = os.path.basename(path)
    return im


def rebuild_material(m):
    name = m.name
    base = name
    # strip numeric suffix for lookup fallbacks
    if base not in MAT_TEX and base not in PLAIN and base not in EMISSIVE:
        stem = base.rsplit('.', 1)[0]
        for k in list(MAT_TEX.keys()) + list(PLAIN.keys()):
            if k.rsplit('.', 1)[0] == stem and stem not in ('palette', 'poutre-toit', 'toiture-tole'):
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
        path = local_files[texfile.lower()]
        im = load_image(path)
        tex = nodes.new('ShaderNodeTexImage')
        tex.image = im
        links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
        bsdf.inputs['Roughness'].default_value = 0.82
        bsdf.inputs['Metallic'].default_value = 0.0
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
    try:
        rebuild_material(m)
    except Exception as e:
        print('MATFAIL', m.name, e)
print('materials rebuilt')

# --- Cleanup: drop broken scatter helpers, dust planes, curves ------------
DROP_PREFIX = ('Plane.011', 'Plane.012', 'Plane.013', 'Plane.014', 'Plane.015', 'Plane.016', 'Plane.017',
               'Plane.018', 'Plane.019', 'Plane.020', 'Plane.021', 'Icosphere', 'BezierCurve.001',
               'BezierCurve.033', 'TexturesCom_CardboardPlain0019_2_alphamasked_S', 'BezierCurve.005')
removed = []
for o in list(bpy.data.objects):
    if o.name in ('BezierCurve.005',) or o.type == 'CURVE':
        removed.append(o.name); bpy.data.objects.remove(o, do_unlink=True); continue
    if o.name in DROP_PREFIX or any(o.name == p for p in DROP_PREFIX):
        removed.append(o.name); bpy.data.objects.remove(o, do_unlink=True); continue
print('removed', removed)

# --- Scale to metric human size & re-origin to floor z=0 / centered XY ----
S = 2.1
floor_obj = bpy.data.objects.get('Plane')
pts = [floor_obj.matrix_world @ v.co for v in floor_obj.data.vertices]
floor_z0 = min(p.z for p in pts)
xs = [p.x for p in pts]; ys = [p.y for p in pts]
cx = (min(xs) + max(xs)) * 0.5
cy = (min(ys) + max(ys)) * 0.5
M = Matrix.Translation((0, 0, 0)) @ Matrix.Scale(S, 4)
# order: scale then translate using original-space pivot points
T = Matrix.Translation((-cx * S, -cy * S, -floor_z0 * S))
X = T @ M
for o in bpy.data.objects:
    if o.parent is None:
        o.matrix_world = X @ o.matrix_world
bpy.context.view_layer.update()
for o in bpy.data.objects:
    if o.type == 'MESH':
        o.select_set(False)
print('scene scaled', S, 'pivot', cx, cy, floor_z0)
pts = [floor_obj.matrix_world @ v.co for v in floor_obj.data.vertices]
xs = [p.x for p in pts]; ys = [p.y for p in pts]; zs = [p.z for p in pts]
print('FLOOR now x', round(min(xs), 2), round(max(xs), 2), 'y', round(min(ys), 2), round(max(ys), 2), 'z', round(min(zs), 2))

# --- lights + camera + quick cycles preview -------------------------------
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 24
scene.cycles.use_denoising = True
scene.render.resolution_x = 960
scene.render.resolution_y = 540
scene.render.film_transparent = False
scene.world = bpy.data.worlds.new('W')
scene.world.use_nodes = True
scene.world.node_tree.nodes['Background'].inputs[0].default_value = (0.02, 0.025, 0.03, 1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value = 1.0

def add_area(name, loc, rot, energy, size, color=(1, 1, 1)):
    ld = bpy.data.lights.new(name, 'AREA'); ld.energy = energy; ld.size = size; ld.color = color
    ob = bpy.data.objects.new(name, ld); scene.collection.objects.link(ob)
    ob.location = loc; ob.rotation_euler = rot
    return ob
add_area('KeyA', (-5.5, 0.0, 3.3), (0, 0, 0), 900, 3.0, (1.0, 0.86, 0.7))
add_area('KeyB', (2.0, 0.0, 3.3), (0, 0, 0), 700, 3.0, (1.0, 0.86, 0.7))
add_area('KeyC', (7.0, 0.0, 3.2), (0, 0, 0), 600, 2.5, (0.8, 0.9, 1.0))
cam_data = bpy.data.cameras.new('PrevCam'); cam_data.lens = 20
cam = bpy.data.objects.new('PrevCam', cam_data); scene.collection.objects.link(cam)
cam.location = (-7.6, 0.0, 1.55)
direction = Vector((6.0, 0.0, 1.2)) - cam.location
cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
scene.camera = cam
scene.render.filepath = os.path.join(OUT, 'warehouse_stage1.png')
bpy.ops.render.render(write_still=True)
print('RENDER DONE', scene.render.filepath)
