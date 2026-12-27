"""Parts shared by several guns."""
from gunkit import *

OCT = lambda r, y, c=0.42: [(r, y - r * c), (r, y + r * c), (r * c, y + r), (-r * c, y + r), (-r, y + r * c), (-r, y - r * c), (-r * c, y - r), (r * c, y - r)]


def grip(mat="furniture", panel="rubber"):
    """Raked pistol grip placed where the rigged strong hand closes."""
    shape = [(-0.4, 0.92), (-0.98, 0.92), (-1.0, 0.72), (-0.93, 0.6), (-1.0, 0.36), (-1.19, -0.1), (-1.15, -0.2), (-0.72, -0.25), (-0.66, -0.16), (-0.6, 0.1), (-0.52, 0.32), (-0.55, 0.42), (-0.44, 0.62)]
    side(mat, fillet(shape, 0.09, 3), 0.29, bevel=0.065, seg=4)
    if panel:
        side(panel, fillet([(-0.6, 0.5), (-0.88, 0.5), (-1.1, -0.1), (-0.76, -0.14)], 0.07, 3), 0.302, bevel=0.012)
    for i in range(6):
        y = 0.42 - i * 0.085
        z = -0.595 - i * 0.03
        box(mat, (0.2, 0.016, 0.03), (0, y, z), (0.25, 0, 0), 0.006)
    box("black", (0.2, 0.02, 0.36), (0, -0.23, -0.93), (0.1, 0, 0), 0.008)


def guard(z1=0.38, y=0.9, mat="receiver"):
    """Trigger guard as one bent strap."""
    outer = fillet([(-0.5, y), (-0.46, 0.66), (-0.34, 0.59), (z1 - 0.14, 0.59), (z1, 0.7), (z1, y)], [0, 0.09, 0.09, 0.09, 0.09, 0], 4)
    inner = fillet([(z1 - 0.045, y), (z1 - 0.045, 0.715), (z1 - 0.155, 0.63), (-0.32, 0.63), (-0.42, 0.69), (-0.455, y)], [0, 0.07, 0.07, 0.07, 0.07, 0], 4)
    side(mat, outer + inner, 0.13, bevel=0.01)


def trigger():
    """Origin at the pivot; the game places it."""
    pts = [(0.03, 0.05), (0.05, -0.02), (0.025, -0.1), (0.035, -0.17), (0.075, -0.225), (0.045, -0.235), (-0.005, -0.19), (-0.02, -0.1), (-0.03, 0), (-0.03, 0.05)]
    side("steel", fillet(pts, 0.03, 3), 0.075, bevel=0.012)
    group("trigger")


def selector(face, y=1.06, z=-0.56):
    for s in (1, -1):
        pin("black", 0.07, 0.05, y, z, s * (face + 0.01), 24, 0.01)
        side("black", fillet([(z - 0.05, y - 0.035), (z + 0.2, y - 0.02), (z + 0.2, y + 0.02), (z - 0.05, y + 0.035)], 0.02, 2), 0.035, x=s * (face + 0.035), bevel=0.008)
    text("SAFE", 0.036, (face + 0.002, y + 0.09, z + 0.13), 1, "paint")
    text("FIRE", 0.036, (face + 0.002, y + 0.09, z - 0.09), 1, "paintred")


def irons(rear, front, base, y):
    """Folding sights standing on the rail: ring at the back, hooded post in front."""
    for z in (rear, front):
        box("black", (0.23, 0.07, 0.24), (0, base + 0.03, z), None, 0.015)
        pin("steel", 0.03, 0.25, base + 0.035, z + 0.03)
    for s in (1, -1):
        box("black", (0.035, y - base - 0.08, 0.05), (s * 0.075, (y + base) / 2 - 0.01, rear), (0, 0, s * 0.1), 0.01)
    tube("black", 0.088, 0.045, rear - 0.025, rear + 0.025, y, sides=28)
    pin("black", 0.05, 0.05, base + 0.11, rear, -0.13, 16)
    for s in (1, -1):
        pts = [(front - 0.06, base + 0.05), (front + 0.06, base + 0.05), (front + 0.035, y + 0.05), (front - 0.035, y + 0.05)]
        side("black", pts, 0.028, x=s * 0.095, bevel=0.008)
    post("steel", 0.022, base + 0.06, y - 0.06, 0, front, 12)
    post("steel", 0.0095, y - 0.07, y, 0, front, 8, 0.002)
    group("irons")


def cartridge(z0, y, r, length, x=0.0):
    rod("brass", r, z0, z0 + length * 0.7, y, x, 18, 0.006)
    lathe("copper", [(0, z0 + length * 0.69), (r * 0.66, z0 + length * 0.69), (r * 0.62, z0 + length * 0.82), (r * 0.3, z0 + length * 0.95), (0, z0 + length)], y, x, 16)


def box_mag(name, z, top, depth, width, length, curve, mat="furniture", ribs=5, shell=0.78, waffle=False):
    """Curved box magazine, long pressed ribs (or a moulded waffle), floor plate, rounds in the lips."""
    n = 8
    front, back = [], []
    for i in range(n + 1):
        t = i / n
        y, zz, lean = top - t * length, z + curve * t * t, curve * t * 0.24
        front.append((zz + depth / 2, y + lean * depth / 2))
        back.append((zz - depth / 2, y - lean * depth / 2))
    side(mat, front + back[::-1], width, bevel=0.032, seg=3)
    if waffle:
        for i in range(ribs):
            t = 0.3 + i * 0.66 / ribs
            zz, yy = z + curve * t * t, top - t * length
            for s in (1, -1):
                for k in (-1, 0, 1):
                    box(mat, (0.024, 0.52 * length / ribs, depth * 0.24), (s * (width / 2 + 0.001), yy, zz + depth * 0.29 * k), (-curve * t * 0.26, 0, 0), 0.011)
    else:
        for k, w, t0 in ((-0.3, 0.075, 0.2), (0.02, 0.075, 0.27), (0.33, 0.055, 0.34)):
            a, b = [], []
            for i in range(9):
                t = t0 + (0.93 - t0) * i / 8
                y, zz, tilt = top - t * length, z + curve * t * t, curve * t * 0.24
                a.append((zz + depth * (k + w), y + tilt * depth * (k + w)))
                b.append((zz + depth * (k - w), y + tilt * depth * (k - w)))
            for s in (1, -1):
                side(mat, a + b[::-1], 0.03, x=s * width / 2, bevel=0.012, seg=3)
    lean = -curve * 0.24
    box(mat, (width + 0.055, 0.1, depth + 0.09), (0, top - length, z + curve + 0.01), (lean, 0, 0), 0.028, 3)
    box("black", (width * 0.5, 0.02, depth * 0.4), (0, top - length - 0.055, z + curve + 0.01), (lean, 0, 0), 0.008)
    # Feed lips and the top two rounds.
    for s in (1, -1):
        box(mat, (0.03, 0.09, depth * 0.62), (s * (width / 2 - 0.03), top + 0.03, z - depth * 0.15), (0, 0, s * 0.35), 0.01)
    r = min(0.047, width * 0.2)
    cartridge(z - depth * 0.44, top + 0.035, r, depth * shell + 0.08, r * 0.5)
    cartridge(z - depth * 0.44, top - 0.03, r, depth * shell + 0.08, -r * 0.9)
    group(name)


def drum_mag(name, z, top, width, r=0.62):
    side("furniture", fillet([(z - 0.27, top), (z + 0.27, top), (z + 0.27, top - 0.6), (z - 0.27, top - 0.6)], 0.04, 2), width, bevel=0.03)
    y, zz = top - 0.45 - r, z + 0.06
    d = pin("furniture", r, width + 0.34, y, zz, 0, 48, 0.05)
    cut(d, *[pin("void", r - 0.12, 0.08, y, zz, s * (width / 2 + 0.19), 40, 0.001) for s in (1, -1)])
    for s in (1, -1):
        f = s * (width / 2 + 0.135)
        pin("black", 0.13, 0.08, y, zz, f + s * 0.03, 28, 0.015)
        pin("steel", 0.05, 0.1, y, zz, f + s * 0.035, 16)
        for i in range(8):
            a = i / 8 * math.tau
            b = box("furniture", (0.03, 0.05, r - 0.28), (0, 0, 0), None, 0.01)
            place(b, (f + s * 0.01, y + math.sin(a) * (r + 0.03) / 2, zz + math.cos(a) * (r + 0.03) / 2), (-a, 0, 0))
    cartridge(z - 0.24, top + 0.035, 0.047, 0.5, 0.02)
    group(name)


def pad(w, y0, y1, z, t=0.13):
    """Ribbed rubber butt pad."""
    b = box("rubber", (w, y1 - y0, t), (0, (y0 + y1) / 2, z), None, 0.045, 3)
    n = int((y1 - y0 - 0.2) / 0.09)
    cut(b, *[box("void", (w + 0.1, 0.028, 0.05), (0, y0 + 0.14 + i * 0.09, z - t / 2), None, 0) for i in range(n)])


def carbine_stocks(y, z0, w_tube=0.145):
    def tube_part():
        rod("black", w_tube, z0 - 1.52, z0 + 0.04, y, 0, 32, 0.02)
        tube("steel", 0.195, 0.14, z0 - 0.12, z0 - 0.03, y, 0, 12, 0.012)
        for i in range(5):
            box("void", (0.06, 0.02, 0.06), (0, y - w_tube + 0.004, z0 - 0.4 - i * 0.2), None, 0.004)
        box("steel", (0.05, 0.42, 0.05), (0, y - 0.03, z0 - 0.02), None, 0.012)

    tube_part()
    body = fillet([(z0 - 0.62, y + 0.2), (z0 - 1.8, y + 0.21), (z0 - 1.86, y + 0.12), (z0 - 1.88, y - 0.9), (z0 - 1.74, y - 0.95), (z0 - 1.6, y - 0.86), (z0 - 1.42, y - 0.42), (z0 - 1.02, y - 0.25), (z0 - 0.62, y - 0.24)], 0.09, 4)
    s = side("furniture", body, 0.33, bevel=0.045, seg=3, holes=[fillet([(z0 - 1.36, y - 0.27), (z0 - 1.52, y - 0.44), (z0 - 1.68, y - 0.78), (z0 - 1.75, y - 0.78), (z0 - 1.75, y - 0.27)], 0.05, 3)])
    cut(s,
        slot(0.34, 0.07, 0.6, (0, y - 0.005, z0 - 0.92)),
        pin("void", 0.06, 0.6, y - 0.1, z0 - 1.72, 0, 20))
    for sx in (1, -1):
        tube_x("steel", 0.07, 0.045, sx * 0.165, 0.03, y - 0.1, z0 - 1.72)
        side("furniture", fillet([(z0 - 0.75, y + 0.12), (z0 - 1.62, y + 0.12), (z0 - 1.62, y + 0.06), (z0 - 0.75, y + 0.06)], 0.02, 2), 0.02, x=sx * 0.165, bevel=0.008)
    box("black", (0.18, 0.05, 0.42), (0, y - 0.25, z0 - 0.92), (0.06, 0, 0), 0.015)
    pad(0.31, y - 0.93, y + 0.2, z0 - 1.93)
    group("stock")

    tube_part()
    s = side("furniture", fillet([(z0 - 0.45, y + 0.21), (z0 - 1.95, y + 0.27), (z0 - 2.0, y + 0.1), (z0 - 2.02, y - 0.98), (z0 - 1.78, y - 1.02), (z0 - 1.3, y - 0.52), (z0 - 0.8, y - 0.32), (z0 - 0.45, y - 0.26)], 0.1, 4), 0.36, bevel=0.055, seg=3, holes=[fillet([(z0 - 1.42, y - 0.4), (z0 - 1.7, y - 0.72), (z0 - 1.77, y - 0.7), (z0 - 1.77, y - 0.4)], 0.05, 3)])
    cut(s, slot(0.3, 0.07, 0.7, (0, y, z0 - 0.75)), slot(0.3, 0.07, 0.7, (0, y, z0 - 1.15)))
    side("rubber", fillet([(z0 - 0.7, y + 0.22), (z0 - 1.82, y + 0.27), (z0 - 1.82, y + 0.4), (z0 - 0.82, y + 0.37)], 0.07, 4), 0.38, bevel=0.06, seg=4)
    for z in (-0.95, -1.6):
        screw(y + 0.14, z0 + z, 1, 0.182)
        screw(y + 0.14, z0 + z, -1, 0.182)
    pad(0.35, y - 1.0, y + 0.26, z0 - 2.08, 0.15)
    group("stock_heavy")

    rod("black", 0.17, z0 - 0.13, z0 + 0.02, y, 0, 32, 0.03)
    tube_x("steel", 0.07, 0.04, 0.17, 0.05, y, z0 - 0.07)
    group("stock_none")


def tube_x(mat, r, ri, x, w, y, z, sides=20):
    """Ring standing on a side face."""
    ob = tube(mat, r, ri, -w / 2, w / 2, 0, 0, sides, 0.006)
    ob.data.transform(Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.pi / 2, 4, "Y"))
    return ob


def ar_receiver(w, z1, well, bore, marks):
    """Milled two-piece receiver: lower with a flared magazine well, flat-top upper."""
    h = w / 2
    a, b = well
    low = fillet([(-1.05, 1.2), (-1.07, 1.05), (-0.98, 0.89), (a - 0.12, 0.89), (a - 0.05, 0.82), (a - 0.03, 0.5), (b + 0.04, 0.57), (b + 0.07, 0.66), (b + 0.09, 0.98), (z1 - 0.1, 1.05), (z1 - 0.02, 1.12), (z1 - 0.02, 1.2)], 0.035, 3)
    lower = side("receiver", low, w * 0.86, bevel=0.022)
    shell = side("receiver", fillet([(a - 0.05, 0.52), (b + 0.05, 0.59), (b + 0.07, 1.1), (a - 0.05, 1.1)], 0.05, 3), w, bevel=0.025)
    lip = side("receiver", fillet([(a - 0.075, 0.47), (b + 0.075, 0.54), (b + 0.075, 0.62), (a - 0.075, 0.55)], 0.02, 2), w + 0.04, bevel=0.018)
    mouth = lambda: box("void", (w - 0.13, 0.9, b - a - 0.04), (0, 0.62, (a + b) / 2), None, 0)
    for o in (lower, shell, lip):
        cut(o, mouth())
    # Lightening pockets on the well, both sides.
    cut(shell, *[side("void", fillet([(a + 0.06 + i * (b - a) / 3, 0.66), (a + 0.0 + (i + 1) * (b - a) / 3, 0.67), (a + 0.0 + (i + 1) * (b - a) / 3, 0.98), (a + 0.06 + i * (b - a) / 3, 0.98)], 0.03, 3), 0.03, x=s * h) for i in range(3) for s in (-1,)])
    r = 0.2
    sec = [(h * 0.94, 1.205), (h * 0.94, bore + 0.03), (h * 0.62, bore + r - 0.02), (0.1, bore + r + 0.02), (-0.1, bore + r + 0.02), (-h * 0.62, bore + r - 0.02), (-h * 0.94, bore + 0.03), (-h * 0.94, 1.205)]
    upper = bar("receiver", fillet(sec, 0.05, 3), -1.03, z1, 0.015)
    cut(upper, box("void", (0.2, 0.19, 0.6), (-h, bore - 0.005, 0.46), None, 0), side("void", fillet([(-0.62, 1.25), (0.02, 1.25), (0.02, 1.3), (-0.62, 1.3)], 0.02, 2), 0.02, x=h * 0.94),
        box("void", (w * 0.4, 0.05, 0.36), (0, bore + 0.13, -1.0), None, 0))
    # Port trim, open dust cover on its rod, brass deflector, forward assist.
    x = -h * 0.94
    side("black", [(0.13, bore - 0.125), (0.79, bore - 0.125), (0.79, bore - 0.1), (0.13, bore - 0.1)], 0.03, x=x, bevel=0.006)
    rod("steel", 0.014, 0.1, 0.82, bore - 0.135, x - 0.012, 10, 0.003)
    place(box("black", (0.014, 0.17, 0.58), (0, -0.085, 0), None, 0.005), (x - 0.02, bore - 0.14, 0.46), (0, 0, -0.38))
    side("receiver", fillet([(0.0, bore - 0.09), (0.13, bore - 0.09), (0.13, bore + 0.09), (0.05, bore + 0.1)], 0.02, 2), 0.09, x=x - 0.02, bevel=0.02, taper=None)
    fa = rod("receiver", 0.062, -0.4, -0.06, 0, 0, 24, 0.012)
    place(fa, (x - 0.035, bore - 0.02, 0), (0, -0.16, 0))
    fb = rod("black", 0.05, -0.5, -0.38, 0, 0, 20, 0.012)
    place(fb, (x - 0.035, bore - 0.02, 0), (0, -0.16, 0))
    # Controls.
    for s in (1, -1):
        pin("steel", 0.045, 0.02, 1.13, -0.88, s * (w * 0.43 + 0.004), 20, 0.006)
        pin("steel", 0.045, 0.02, 1.13, z1 - 0.12, s * (w * 0.43 + 0.004), 20, 0.006)
        pin("steel", 0.024, 0.016, 1.0, -0.14, s * (w * 0.43 + 0.004), 14, 0.004)
        pin("steel", 0.024, 0.016, 1.02, -0.36, s * (w * 0.43 + 0.004), 14, 0.004)
    side("receiver", fillet([(0.04, 0.9), (a - 0.02, 0.86), (a + 0.02, 1.07), (0.08, 1.09)], 0.05, 3), 0.05, x=-w * 0.43 - 0.012, bevel=0.012)
    pin("black", 0.05, 0.06, 0.985, 0.2, -w * 0.43 - 0.025, 20, 0.012)
    side("black", fillet([(0.16, 1.17), (0.3, 1.17), (0.32, 1.02), (0.27, 0.93), (0.19, 0.93), (0.15, 1.04)], 0.03, 3), 0.045, x=w * 0.43 + 0.018, bevel=0.012)
    for i in range(3):
        box("black", (0.02, 0.012, 0.09), (w * 0.43 + 0.042, 0.97 + i * 0.03, 0.23), None, 0.003)
    selector(w * 0.43)
    name, line, serial = marks
    mid = (a + b) / 2 + 0.02
    for t, size, y in (("KILLHOUSE ARMS", 0.044, 0.99), (name, 0.06, 0.925), (line, 0.034, 0.868), (serial, 0.034, 0.822)):
        text(t, size, (h + 0.0015, y, mid), 1)


def ar_bolt(bore, w):
    """Carrier seen through the port, plus the charging handle at the back."""
    x = -w / 2 * 0.94
    b = rod("bright", 0.098, 0.1, 0.8, bore - 0.005, x + 0.115, 28, 0.012)
    cut(b, box("void", (0.02, 0.05, 0.2), (x + 0.015, bore - 0.005, 0.32), None, 0))
    for i in range(4):
        box("steel", (0.012, 0.09, 0.02), (x + 0.02, bore, 0.5 + i * 0.045), None, 0.003)
    box("black", (0.1, 0.045, 0.3), (0, bore + 0.13, -0.98), None, 0.01)
    side("black", fillet([(-1.12, bore + 0.1), (-1.02, bore + 0.1), (-1.02, bore + 0.16), (-1.12, bore + 0.16)], 0.02, 2), w * 0.92, bevel=0.014)
    side("black", fillet([(-1.13, bore + 0.09), (-0.96, bore + 0.1), (-1.0, bore + 0.165), (-1.13, bore + 0.17)], 0.02, 2), 0.1, x=w * 0.47, bevel=0.014)
    group("slide")


def barrel(z0, z1, y, r, thread=0.1, mat="steel"):
    prof = [(0.02, z0), (r, z0), (r, z1 - 0.32), (r * 0.9, z1 - 0.3), (r * 0.9, z1 - 0.02), (r * 0.8, z1), (0.032, z1), (0.028, z1 - 0.2)]
    lathe(mat, prof, y, 0, 32)
