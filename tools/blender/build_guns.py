"""Build the in-house guns: models, wear masks and previews.

    blender -b -P tools/blender/build_guns.py -- kh4 lr7 [--preview DIR] [--size 1024]

Writes public/models/guns/<id>.glb and <id>.webp (R occlusion, G worn edges, B dirt).
Pass --draft with --preview to skip the bake and the export.
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from gunkit import *  # noqa: E402,F403
from gun_parts import *  # noqa: E402,F403
import guns  # noqa: E402
import preview  # noqa: E402

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
opt = lambda name, default: args[args.index(name) + 1] if name in args else default
values = {opt("--preview", ""), opt("--size", "")}
names = [a for a in args if not a.startswith("--") and a not in values] or list(guns.BUILD)
out = pathlib.Path(__file__).resolve().parents[2] / "public" / "models" / "guns"
out.mkdir(parents=True, exist_ok=True)
for name in names:
    reset()
    variants = guns.BUILD[name]() or {}
    for o in list(bpy.context.scene.objects):
        if o.data.materials and o.data.materials[0].name == "void":
            for m in [o.data.materials]:
                m.clear()
                m.append(material("black"))
    obs = finish_groups()
    tris = {}
    for o in obs:
        o.data.calc_loop_triangles()
        tris[o.name] = len(o.data.loop_triangles)
    print("GUN", name, sum(tris.values()), tris, flush=True)
    if "--draft" not in args:
        unwrap(obs)
        bake_mask(obs, str(out / f"{name}.webp"), int(opt("--size", "1024")), variants)
        export(str(out / f"{name}.glb"))
    if "--preview" in args:
        preview.shots(obs, variants, str(pathlib.Path(opt("--preview", ".")) / f"{name}.png"))
