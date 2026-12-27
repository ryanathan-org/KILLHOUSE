"""Rebuild the web copies of the supplied GLBs from the originals in gun_models/.

Textures become WebP (capped at 1024 px), and meshes the game never draws are
dropped. The originals stay untouched. Needs Pillow:  python tools/shrink_glb.py
"""
import io, json, struct
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
MAX = 1024
JOBS = [
    # The two spare magazines on the display stand are never shown, and the game
    # paints the fitted magazine with its own material.
    ("g17_gen_5_handgun__olight_-_nsw_police_force.glb", "g17.glb", ("mag_full.001", "mag_empty"), ("g17_gen5_mag_fde",)),
    ("free_fps_arms_gameready_-_rigged.glb", "arms.glb", (), ()),
]


def shrink(src: Path, out: Path, drop: tuple, untextured: tuple) -> None:
    data = src.read_bytes()
    n = struct.unpack("<I", data[12:16])[0]
    g = json.loads(data[20 : 20 + n])
    blob = data[28 + n :]
    dead = {i for i, m in enumerate(g["meshes"]) if m["name"].startswith(drop)} if drop else set()
    for node in g["nodes"]:
        if node.get("mesh") in dead:
            del node["mesh"]
    for i in dead:  # Keep indices stable: leave a one-triangle stub.
        keep = next(m for j, m in enumerate(g["meshes"]) if j not in dead)
        g["meshes"][i] = {"name": "unused", "primitives": keep["primitives"]}
    for m in g["materials"]:
        if m["name"] in untextured:
            for k in ("normalTexture", "occlusionTexture", "emissiveTexture"):
                m.pop(k, None)
            m["pbrMetallicRoughness"] = {}

    refs = [m.get(k) for m in g["materials"] for k in ("normalTexture", "occlusionTexture", "emissiveTexture")]
    refs += [m.get("pbrMetallicRoughness", {}).get(k) for m in g["materials"] for k in ("baseColorTexture", "metallicRoughnessTexture")]
    live_tex = {r["index"] for r in refs if r}
    normals = {g["textures"][m["normalTexture"]["index"]]["source"] for m in g["materials"] if "normalTexture" in m}
    live_img = {g["textures"][t]["source"] for t in live_tex}

    used = {p[k] for m in g["meshes"] for p in m["primitives"] for k in ("indices",) if k in p}
    used |= {a for m in g["meshes"] for p in m["primitives"] for a in p["attributes"].values()}
    used |= {s["inverseBindMatrices"] for s in g.get("skins", []) if "inverseBindMatrices" in s}
    body = bytearray()
    views = []

    def put(raw: bytes, **extra) -> int:
        while len(body) % 4:
            body.append(0)
        views.append({"buffer": 0, "byteOffset": len(body), "byteLength": len(raw), **extra})
        body.extend(raw)
        return len(views) - 1

    size = {5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4}
    width = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}
    remap = {}
    for i, a in enumerate(g["accessors"]):
        if i not in used:
            continue
        assert "sparse" not in a, "sparse accessors are not handled"
        v = g["bufferViews"][a["bufferView"]]
        item = size[a["componentType"]] * width[a["type"]]
        stride = v.get("byteStride", item)
        start = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        raw = b"".join(blob[start + k * stride : start + k * stride + item] for k in range(a["count"]))
        extra = {"target": v["target"]} if "target" in v else {}
        if v.get("target") == 34962 and item % 4 == 0:
            extra["byteStride"] = item
        new = {k: x for k, x in a.items() if k != "byteOffset"}
        new["bufferView"] = put(raw, **extra)
        remap[i] = new
    order = {old: k for k, old in enumerate(remap)}
    g["accessors"] = list(remap.values())
    seen = set()
    for m in g["meshes"]:
        for p in m["primitives"]:
            if id(p) in seen:
                continue
            seen.add(id(p))
            if "indices" in p:
                p["indices"] = order[p["indices"]]
            p["attributes"] = {k: order[x] for k, x in p["attributes"].items()}
    for s in g.get("skins", []):
        s["inverseBindMatrices"] = order[s["inverseBindMatrices"]]

    images = []
    for i, im in enumerate(g["images"]):
        if i in live_img:
            v = g["bufferViews"][im["bufferView"]]
            pic = Image.open(io.BytesIO(blob[v.get("byteOffset", 0) :][: v["byteLength"]]))
            pic = pic.convert("RGBA" if "A" in pic.getbands() else "RGB")
            if max(pic.size) > MAX:
                pic.thumbnail((MAX, MAX), Image.LANCZOS)
        else:
            pic = Image.new("RGB", (1, 1))
        buf = io.BytesIO()
        pic.save(buf, "WEBP", quality=93 if i in normals else 86, method=6)
        images.append({"mimeType": "image/webp", "bufferView": put(buf.getvalue())})
    g["images"] = images
    for t in g["textures"]:
        t["extensions"] = {"EXT_texture_webp": {"source": t.pop("source")}}
    for key in ("extensionsUsed", "extensionsRequired"):
        g[key] = sorted({*g.get(key, []), "EXT_texture_webp"})
    while len(body) % 4:
        body.append(0)
    g["bufferViews"] = views
    g["buffers"] = [{"byteLength": len(body)}]
    head = json.dumps(g, separators=(",", ":")).encode()
    head += b" " * (-len(head) % 4)
    out.write_bytes(
        struct.pack("<4sII", b"glTF", 2, 28 + len(head) + len(body))
        + struct.pack("<I4s", len(head), b"JSON") + head
        + struct.pack("<I4s", len(body), b"BIN\0") + bytes(body)
    )
    print(f"{out.name}: {len(data) / 1e6:.1f} MB -> {out.stat().st_size / 1e6:.1f} MB")


for src, out, drop, plain in JOBS:
    shrink(ROOT / "gun_models" / src, ROOT / "public" / "models" / out, drop, plain)
