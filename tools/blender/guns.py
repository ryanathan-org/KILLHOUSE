"""Attachment hardware. The guns themselves come from import_guns.py."""
from gunkit import *
from gun_parts import *


def scope(name, length, r, objective, axis):
    z0, z1 = -length * 0.46, length * 0.54
    m = (z0 + z1) / 2
    lathe("black", [
        (r * 1.12, z0 + 0.07), (r * 1.3, z0), (r * 1.4, z0 + 0.02), (r * 1.45, z0 + 0.05), (r * 1.45, z0 + 0.34), (r * 1.3, z0 + 0.42), (r, z0 + 0.54), (r, z1 - 0.66),
        (objective, z1 - 0.38), (objective, z1 - 0.06), (objective + 0.012, z1 - 0.05), (objective + 0.012, z1 - 0.01), (objective, z1), (objective * 0.92, z1), (objective * 0.88, z1 - 0.06), (r * 0.8, z1 - 0.4), (r * 0.8, z0 + 0.3)], axis, 0, 40)
    for z, q in ((z0 + 0.09, r * 1.14), (z1 - 0.08, objective * 0.885)):
        lathe("glass", [(0, z), (q, z), (q, z + 0.008), (0, z + 0.008)], axis, 0, 32)
    # Knurled magnification ring, windage and elevation turrets.
    for i in range(24):
        a = i / 24 * math.tau
        place(box("rubber", (0.022, 0.02, 0.16), (0, 0, 0), None, 0.004), (math.cos(a) * r * 1.46, axis + math.sin(a) * r * 1.46, z0 + 0.21), (0, 0, a + math.pi / 2))
    box("black", (r * 2.1, r * 2.1, 0.34), (0, axis, m), None, 0.05, 3)
    for rot in ((0, 0, 0), (0, 0, math.pi / 2), (0, 0, -math.pi / 2)):
        parts = [post("black", 0.105, r + 0.02, r + 0.15, 0, 0, 28, 0.012), post("steel", 0.092, r + 0.14, r + 0.17, 0, 0, 28, 0.006)]
        for i in range(16):
            a = i / 16 * math.tau
            parts.append(place(box("black", (0.018, 0.09, 0.02), (0, 0, 0), None, 0.004), (math.cos(a) * 0.105, r + 0.09, math.sin(a) * 0.105)))
        for q in parts:
            place(q, (0, axis, m), rot)
    for z in (m - length * 0.19, m + length * 0.19):
        tube("steel", r + 0.035, r, z - 0.075, z + 0.075, axis, 0, 36, 0.01)
        for s in (1, -1):
            box("steel", (0.07, 0.07, 0.15), (s * (r + 0.045), axis, z), None, 0.012)
            post("steel", 0.02, axis - 0.02, axis + 0.05, s * (r + 0.055), z, 12, 0.004)
        box("steel", (0.2, axis - r * 0.7, 0.13), (0, (axis - r * 0.7) / 2, z), None, 0.02)
        pin("bright", 0.035, 0.32, 0.035, z, 0, 18)
    box("steel", (0.25, 0.075, length * 0.5), (0, 0.035, m), None, 0.018)
    group(name)


def window(outer, inner, z0, z1, bevel=0.012):
    b = bar("black", fillet(outer, 0.05, 3), z0, z1, bevel)
    return cut(b, bar("void", fillet(inner, 0.04, 3), z0 - 0.1, z1 + 0.1, 0))


def parts():
    """Attachments, each at its own mount point. Muzzle parts are for an 8.5 mm bore radius."""
    for name, low in (("reddot", False), ("reddot_low", True)):
        y = 0.02 if low else 0.2
        if not low:
            side("black", fillet([(-0.24, 0), (0.24, 0), (0.17, 0.2), (-0.17, 0.2)], 0.04, 3), 0.2, bevel=0.015)
            for s in (1, -1):
                side("black", [(-0.2, -0.035), (0.2, -0.035), (0.2, 0.04), (-0.2, 0.04)], 0.035, x=s * 0.115, bevel=0.01)
            pin("steel", 0.045, 0.32, 0.03, 0.05, 0, 6, 0.008)
        side("black", fillet([(-0.22, y - 0.03), (0.24, y - 0.03), (0.24, y + 0.05), (0.02, y + 0.09), (-0.22, y + 0.07)], 0.03, 3), 0.29, bevel=0.02)
        z0, z1 = (0.06, 0.2) if low else (-0.02, 0.2)
        window([(-0.175, y), (0.175, y), (0.175, y + 0.3), (0.1, y + 0.385), (-0.1, y + 0.385), (-0.175, y + 0.3)], [(-0.13, y + 0.07), (0.13, y + 0.07), (0.13, y + 0.285), (0.08, y + 0.345), (-0.08, y + 0.345), (-0.13, y + 0.285)], z0, z1)
        for s in (1, -1):
            pin("rubber", 0.035, 0.03, y + 0.025, -0.1, s * 0.147, 18, 0.008)
        post("steel", 0.03, y + 0.05, y + 0.085, 0.07, -0.14, 16, 0.005)
        box("glass", (0.05, 0.012, 0.04), (0, y + 0.075, -0.13), None, 0.003)
        group(name)
    box("black", (0.27, 0.12, 0.9), (0, 0.05, 0), None, 0.025)
    side("black", fillet([(-0.44, 0.08), (0.44, 0.08), (0.44, 0.17), (0.02, 0.2), (-0.38, 0.22), (-0.44, 0.17)], 0.04, 3), 0.34, bevel=0.03, seg=3)
    window([(-0.25, 0.1), (0.25, 0.1), (0.25, 0.55), (0.17, 0.665), (-0.17, 0.665), (-0.25, 0.55)], [(-0.18, 0.18), (0.18, 0.18), (0.18, 0.54), (0.13, 0.6), (-0.13, 0.6), (-0.18, 0.54)], 0.02, 0.42, 0.016)
    for s in (1, -1):
        cut(side("black", fillet([(-0.02, 0.12), (0.46, 0.12), (0.4, 0.6), (0.08, 0.6)], 0.05, 3), 0.03, x=s * 0.262, bevel=0.01), slot(0.2, 0.1, 0.4, (s * 0.26, 0.4, 0.23)))
        screw(0.2, 0.36, s, 0.278, 0.03)
    for z in (-0.33, -0.2):
        box("rubber", (0.11, 0.025, 0.08), (0, 0.222, z), None, 0.01)
    pin("black", 0.07, 0.1, 0.13, -0.3, 0.19, 24, 0.014)
    side("steel", fillet([(-0.28, 0.0), (0.06, 0.0), (0.06, 0.05), (-0.28, 0.05)], 0.02, 2), 0.03, x=-0.16, bevel=0.008)
    group("holo")
    scope("scope2", 1.15, 0.15, 0.19, 0.4)
    scope("scope4", 1.75, 0.15, 0.24, 0.43)
    scope("scope8", 2.5, 0.16, 0.31, 0.5)

    r = 0.085
    c = bar("steel", fillet([(r + 0.07, -0.09), (r + 0.07, 0.09), (0.08, r + 0.07), (-0.08, r + 0.07), (-r - 0.07, 0.09), (-r - 0.07, -0.09), (-0.08, -r - 0.07), (0.08, -r - 0.07)], 0.03, 3), 0.0, 0.55, 0.015)
    cut(c, rod("void", 0.055, 0.1, 0.8, 0, 0, 24, 0.001), *[slot(0.085, 0.15, 1, (0, 0, z)) for z in (0.17, 0.3, 0.43)], *[post("void", 0.022, 0.05, 0.3, x, z, 12, 0.001) for z in (0.17, 0.3, 0.43) for x in (-0.05, 0.05)])
    group("comp")
    lathe("black", [(0.05, 0), (r + 0.03, 0), (r + 0.05, 0.02), (r + 0.05, 0.12), (r + 0.115, 0.17), (r + 0.115, 1.56), (r + 0.1, 1.6), (r + 0.06, 1.65), (0.05, 1.65), (0.045, 1.5)], 0, 0, 40)
    for i in range(18):
        a = i / 18 * math.tau
        place(box("steel", (0.016, 0.014, 0.09), (0, 0, 0), None, 0.003), (math.cos(a) * (r + 0.052), math.sin(a) * (r + 0.052), 0.07), (0, 0, a + math.pi / 2))
    for z in (0.3, 0.36, 0.42, 1.44):
        tube("black", r + 0.122, r + 0.1, z, z + 0.028, 0, 0, 40, 0.004)
    text("KH  SD-3  5.56 / 7.62", 0.05, (r + 0.1165, 0, 0.9), 1)
    group("suppressor")
    k = lathe("steel", [(0.07, 0), (r + 0.045, 0), (r + 0.055, 0.03), (r + 0.055, 0.32), (r + 0.03, 0.36), (0.07, 0.36), (0.075, 0.2)], 0, 0, 36)
    cut(k, *[place(slot(0.17, 0.05, 0.3, (r + 0.1, 0, 0.17)), (0, 0, 0), (0, 0, i * math.pi / 3)) for i in range(6)])
    for i in range(6):
        a = i / 6 * math.tau
        place(box("steel", (0.04, 0.04, 0.05), (0, 0, 0), None, 0.006), (math.cos(a) * r, math.sin(a) * r, 0.37))
    group("choke")
    f = lathe("steel", [(0.05, 0), (r + 0.015, 0), (r + 0.035, 0.03), (r + 0.035, 0.37), (r + 0.015, 0.4), (0.055, 0.4), (0.06, 0.12)], 0, 0, 32)
    cut(f, *[place(slot(0.24, 0.045, 0.2, (r + 0.05, 0, 0.23)), (0, 0, 0), (0, 0, math.pi / 2 + (i - 2) * math.pi / 3)) for i in range(5)])
    for s in (1, -1):
        box("steel", (0.012, 0.09, 0.07), (s * (r + 0.032), 0, 0.05), None, 0.003)
    group("birdcage")

    def clamp(l):
        box("black", (0.27, 0.09, l), (0, -0.045, 0), None, 0.018)
        for s in (1, -1):
            box("black", (0.035, 0.1, l * 0.9), (s * 0.125, -0.005, 0), None, 0.012)
        for z in (-l * 0.28, l * 0.28):
            pin("steel", 0.035, 0.31, -0.045, z, 0, 16)

    clamp(0.5)
    side("furniture", fillet([(-0.19, -0.08), (0.21, -0.08), (0.17, -0.22), (0.15, -0.5), (0.19, -0.78), (0.14, -0.92), (-0.14, -0.92), (-0.21, -0.8), (-0.16, -0.5), (-0.14, -0.22)], 0.09, 4), 0.27, bevel=0.075, seg=4)
    side("rubber", fillet([(-0.1, -0.26), (0.11, -0.26), (0.12, -0.74), (-0.13, -0.74)], 0.05, 3), 0.28, bevel=0.01)
    for i in range(6):
        box("rubber", (0.17, 0.02, 0.03), (0, -0.28 - i * 0.085, 0.158), None, 0.008)

    group("vgrip")
    clamp(1.1)
    side("furniture", fillet([(-0.56, -0.06), (0.62, -0.06), (0.62, -0.12), (0.34, -0.18), (-0.2, -0.46), (-0.44, -0.47), (-0.56, -0.34)], 0.07, 4), 0.25, bevel=0.055, seg=4)
    for i in range(5):
        box("rubber", (0.19, 0.024, 0.05), (0, -0.205 - i * 0.054, 0.265 - i * 0.104), (0.48, 0, 0), 0.008)
    group("agrip")
    clamp(0.42)
    box("steel", (0.3, 0.1, 0.24), (0, -0.13, 0), None, 0.025)
    for s in (1, -1):
        pin("steel", 0.07, 0.06, -0.17, 0.04, s * 0.15, 24, 0.012)
        rod("black", 0.056, -0.66, 0.06, -0.17, s * 0.15, 20, 0.012)
        rod("bright", 0.036, -1.36, -0.6, -0.17, s * 0.15, 16)
        for i in range(5):
            tube("steel", 0.042, 0.03, -1.2 + i * 0.12, -1.18 + i * 0.12, -0.17, s * 0.15, 16, 0.003)
        rod("rubber", 0.066, -1.5, -1.32, -0.17, s * 0.15, 20, 0.02)
    group("bipod")
    for name in ("light", "combo"):
        box("black", (0.1, 0.15, 0.4), (0.03, 0, 0), None, 0.018)
        pin("steel", 0.04, 0.14, 0.0, -0.12, 0.02, 6, 0.008)
        lathe("black", [(0, -0.52), (0.085, -0.52), (0.098, -0.5), (0.098, -0.36), (0.09, -0.34), (0.09, -0.3), (0.1, -0.28), (0.1, 0.18), (0.145, 0.3), (0.145, 0.5), (0.135, 0.53), (0.12, 0.53), (0.09, 0.42), (0, 0.4)], 0, -0.11, 36)
        lathe("bright", [(0.02, 0.41), (0.115, 0.505), (0.115, 0.512), (0.02, 0.418)], 0, -0.11, 28)
        lathe("glass", [(0, 0.512), (0.118, 0.512), (0.118, 0.518), (0, 0.518)], 0, -0.11, 28)
        for i in range(14):
            a = i / 14 * math.tau
            place(box("black", (0.02, 0.016, 0.12), (0, 0, 0), None, 0.004), (-0.11 + math.cos(a) * 0.146, math.sin(a) * 0.146, 0.4), (0, 0, a + math.pi / 2))
        rod("rubber", 0.07, -0.56, -0.51, 0, -0.11, 20, 0.015)
        if name == "combo":
            box("black", (0.17, 0.15, 0.46), (-0.11, 0.19, 0.06), None, 0.022, 3)
            tube("steel", 0.045, 0.028, 0.27, 0.3, 0.19, -0.11, 20, 0.004)
            rod("red", 0.028, 0.27, 0.285, 0.19, -0.11, 14, 0.002)
            for z in (-0.06, 0.12):
                post("steel", 0.022, 0.25, 0.275, -0.11, z, 12, 0.004)
            text("LASER", 0.035, (-0.196, 0.2, 0.05), -1)
        group(name)
    box("furniture", (0.23, 0.5, 0.44), (0, -0.08, -0.02), None, 0.035, 3)
    box("furniture", (0.26, 0.08, 0.49), (0, -0.34, -0.02), None, 0.03, 3)
    for i in range(3):
        for s in (1, -1):
            box("furniture", (0.014, 0.03, 0.3), (s * 0.117, -0.04 - i * 0.09, -0.02), None, 0.005)
    group("pistol_mag")
    return {n: "" for n in GROUPS}


BUILD = {"parts": parts}
