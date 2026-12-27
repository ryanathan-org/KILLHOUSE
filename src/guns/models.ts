import * as THREE from 'three';
import { PartBuilder, ngon, type GunMaterials } from './kit';
import type { GunId, Loadout } from './catalog';

// The four in-house long guns. Raw frame: 1 unit = 10 cm, +Z muzzle, right = -X.
// The trigger and pistol grip sit where the G17's do, so the rigged hand fits
// every gun without its own pose.

const cylinder = (r: number, h: number): THREE.CylinderGeometry => new THREE.CylinderGeometry(r, r, h, 12);

type V3 = readonly [number, number, number];

export interface GunParts {
  body: THREE.Group;
  /** Moves along the bore: bolt carrier, or the pump on the shotgun. */
  slide: THREE.Group;
  /** Travel of the moving part in raw units. */
  slideTravel: number;
  magazine: THREE.Group;
  /** Folding or fixed irons, hidden when an optic is fitted. */
  irons: THREE.Group;
  mount: { optic: V3; muzzle: V3; under: V3; side: V3 };
  eject: V3;
  /** Height of the iron sight line. */
  ironY: number;
  /** Support hand palm position. */
  support: V3;
  /** Where the support hand goes to change the magazine or load a shell. */
  magHand: V3;
  /** Bolt catch or charging handle, for the support hand. */
  boltHand: V3;
}

const GRIP: readonly (readonly [number, number])[] = [
  [-0.36, 0.86], [-0.94, 0.86], [-0.99, 0.62], [-1.2, -0.12], [-1.12, -0.2], [-0.72, -0.24], [-0.66, -0.14], [-0.46, 0.5],
];

function grip(p: PartBuilder): void {
  p.side('furniture', GRIP, 0.3, { bevel: 0.055 });
  for (let i = 0; i < 6; i++) p.box('rubber', [0.312, 0.022, 0.34], [0, 0.5 - i * 0.1, -0.76 - i * 0.031], [0.02, 0, 0], 0);
  p.box('black', [0.24, 0.03, 0.42], [0, -0.225, -0.92], [0.09, 0, 0], 0);
}

function guard(p: PartBuilder, z1 = 0.36): void {
  p.side('receiver', [[-0.46, 0.88], [-0.4, 0.62], [z1 - 0.1, 0.6], [z1, 0.68], [z1 + 0.02, 0.88], [z1 - 0.05, 0.88], [z1 - 0.07, 0.71], [z1 - 0.13, 0.655], [-0.35, 0.67], [-0.4, 0.88]], 0.13, { bevel: 0.012 });
}

function foldingIrons(mats: GunMaterials, rearZ: number, frontZ: number, railY: number, y: number): THREE.Group {
  const p = new PartBuilder();
  p.box('black', [0.24, 0.09, 0.26], [0, railY + 0.045, rearZ]);
  p.box('black', [0.06, y - railY - 0.06, 0.05], [0.07, (y + railY) / 2 - 0.02, rearZ]);
  p.box('black', [0.06, y - railY - 0.06, 0.05], [-0.07, (y + railY) / 2 - 0.02, rearZ]);
  p.lathe('black', [[0.045, -0.025], [0.085, -0.025], [0.085, 0.025], [0.045, 0.025], [0.045, -0.025]], y, 0, 16);
  // The lathe is centred on z = 0; move the finished aperture to the rear mount.
  const rear = p.build(mats, 'iron_rear');
  rear.children.forEach((c) => {
    const g = (c as THREE.Mesh).geometry;
    if (c.name.endsWith('black')) shiftRing(g, rearZ);
  });
  const f = new PartBuilder();
  f.box('black', [0.24, 0.09, 0.24], [0, railY + 0.045, frontZ]);
  for (const s of [-1, 1]) f.box('black', [0.035, y - railY + 0.03, 0.09], [s * 0.1, (y + railY) / 2 + 0.01, frontZ], [0, 0, s * -0.12]);
  f.box('black', [0.024, y - railY - 0.05, 0.024], [0, (y + railY) / 2 - 0.022, frontZ], undefined, 0);
  const front = f.build(mats, 'iron_front');
  rear.add(front);
  return rear;
}

/** Ring vertices are the only ones authored around z = 0. */
function shiftRing(geo: THREE.BufferGeometry, z: number): void {
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) if (Math.abs(pos.getZ(i)) < 0.03) pos.setZ(i, pos.getZ(i) + z);
  pos.needsUpdate = true;
}

/** Curved box magazine; `len` stretches it for the extended version. */
function boxMag(mats: GunMaterials, o: { z: number; top: number; depth: number; width: number; len: number; curve: number }): THREE.Group {
  const p = new PartBuilder();
  const n = 6;
  const front: [number, number][] = [];
  const back: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = o.top - t * o.len;
    const z = o.z + o.curve * t * t;
    front.push([z + o.depth / 2, y + o.curve * t * 0.12]);
    back.push([z - o.depth / 2, y - o.curve * t * 0.12]);
  }
  p.side('furniture', [...front, ...back.reverse()], o.width, { bevel: 0.03 });
  for (const s of [-1, 1]) {
    for (let r = 0; r < 3; r++) {
      const t = 0.42 + r * 0.16;
      p.box('black', [0.012, 0.03, o.depth * 0.72], [s * (o.width / 2 + 0.002), o.top - t * o.len, o.z + o.curve * t * t], [-o.curve * t * 0.24, 0, 0], 0);
    }
  }
  p.box('black', [o.width + 0.05, 0.09, o.depth + 0.07], [0, o.top - o.len, o.z + o.curve], [-o.curve * 0.24, 0, 0], 0.03);
  p.rod('brass', 0.045, o.z - o.depth * 0.36, o.z + o.depth * 0.2, o.top + 0.03, 0, 10);
  p.rod('brass', 0.044, o.z + o.depth * 0.2, o.z + o.depth * 0.42, o.top + 0.03, 0, 10, 0.012);
  return p.build(mats, 'magazine');
}

function drumMag(mats: GunMaterials, z: number, top: number, width: number): THREE.Group {
  const p = new PartBuilder();
  p.box('furniture', [width, 0.6, 0.5], [0, top - 0.3, z], undefined, 0.03);
  p.pin('furniture', 0.62, width + 0.34, top - 0.95, z + 0.08, 28);
  p.pin('black', 0.5, width + 0.4, top - 0.95, z + 0.08, 28);
  p.pin('steel', 0.1, width + 0.46, top - 0.95, z + 0.08, 12);
  p.pin('furniture', 0.42, width + 0.42, top - 0.95, z + 0.08, 28);
  p.pin('black', 0.24, width + 0.44, top - 0.95, z + 0.08, 20);
  return p.build(mats, 'magazine');
}

function carbineStock(p: PartBuilder, kind: string | undefined, y: number, z0: number): void {
  if (kind === 'nostock') {
    p.rod('black', 0.17, z0 - 0.14, z0, y, 0, 20);
    p.pin('steel', 0.05, 0.38, y, z0 - 0.08);
    return;
  }
  p.rod('black', 0.145, z0 - 1.5, z0, y, 0, 20);
  p.rod('steel', 0.19, z0 - 0.12, z0 - 0.02, y, 0, 12);
  if (kind === 'heavystock') {
    p.side('furniture', [[z0 - 0.5, y + 0.2], [z0 - 1.95, y + 0.24], [z0 - 2.0, y - 0.95], [z0 - 1.72, y - 0.98], [z0 - 1.2, y - 0.42], [z0 - 0.56, y - 0.26]], 0.38, {
      bevel: 0.06, holes: [[[z0 - 1.3, y - 0.32], [z0 - 1.62, y - 0.7], [z0 - 1.72, y - 0.66], [z0 - 1.74, y - 0.32]]],
    });
    p.box('furniture', [0.42, 0.18, 0.9], [0, y + 0.26, z0 - 1.25], undefined, 0.05);
    p.box('rubber', [0.36, 1.24, 0.14], [0, y - 0.36, z0 - 2.04], undefined, 0.04);
    return;
  }
  p.side('furniture', [[z0 - 0.62, y + 0.19], [z0 - 1.8, y + 0.2], [z0 - 1.86, y - 0.9], [z0 - 1.66, y - 0.92], [z0 - 1.5, y - 0.5], [z0 - 0.9, y - 0.2], [z0 - 0.62, y - 0.2]], 0.34, {
    bevel: 0.05, holes: [[[z0 - 1.44, y - 0.24], [z0 - 1.62, y - 0.52], [z0 - 1.7, y - 0.52], [z0 - 1.72, y - 0.24]]],
  });
  p.box('rubber', [0.32, 1.1, 0.1], [0, y - 0.35, z0 - 1.88], undefined, 0.035);
}

function rifleReceiver(p: PartBuilder, w: number, z1: number, well: readonly [number, number], bore: number): void {
  const top = bore + 0.2;
  // Lower: magwell and trigger housing in one side profile.
  p.side('receiver', [[-1.04, 1.12], [-0.94, 0.86], [well[0] - 0.08, 0.86], [well[0] - 0.03, 0.56], [well[1] + 0.05, 0.62], [well[1] + 0.08, 0.98], [z1 - 0.06, 1.05], [z1 - 0.06, 1.2], [-1.04, 1.2]], w, { bevel: 0.035 });
  // Upper.
  p.side('receiver', [[-1.02, 1.205], [z1, 1.205], [z1, top - 0.04], [z1 - 0.06, top], [-0.96, top], [-1.02, top - 0.06]], w * 0.94, { bevel: 0.045 });
  const r = -w / 2;
  // Right side: ejection port, deflector, forward assist, magazine catch.
  p.box('black', [0.02, 0.17, 0.56], [r + 0.002, bore - 0.01, 0.45], undefined, 0);
  p.box('receiver', [0.06, 0.2, 0.09], [r - 0.012, bore - 0.01, 0.1], [0, 0.4, 0], 0.02);
  p.rod('receiver', 0.055, -0.32, -0.08, bore + 0.02, r - 0.03, 12);
  p.rod('black', 0.045, -0.4, -0.32, bore + 0.02, r - 0.03, 12);
  p.box('black', [0.05, 0.1, 0.12], [r - 0.012, 0.94, 0.28], undefined, 0.015);
  // Magwell flutes and a parting line keep the big flats from reading as blank.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) p.box('black', [0.012, 0.2, 0.03], [s * (w / 2), 0.78, (well[0] + well[1]) / 2 - 0.13 + i * 0.13], [0.12, 0, 0], 0);
    p.box('black', [0.01, 0.014, z1 + 0.9], [s * (w / 2 - 0.01), 1.2, (z1 - 0.95) / 2], undefined, 0);
    p.box('steel', [0.012, 0.09, 0.24], [s * (w / 2), 1.1, 0.02], undefined, 0);
  }
  // Left side: bolt catch and selector.
  p.box('black', [0.04, 0.2, 0.1], [w / 2 + 0.008, 1.06, 0.3], undefined, 0.012);
  for (const s of [-1, 1]) p.box('black', [0.035, 0.05, 0.2], [s * (w / 2 + 0.012), 1.02, -0.58], [0.5 * s, 0, 0], 0.01);
  for (const [y, z] of [[1.02, -0.16], [1.03, -0.46], [1.1, -0.92], [1.1, z1 - 0.2]] as const) p.pin('steel', 0.032, w + 0.012, y, z);
}

function kh4(mats: GunMaterials, lo: Loadout): GunParts {
  const p = new PartBuilder();
  const bore = 1.37;
  rifleReceiver(p, 0.42, 1.3, [0.42, 1.0], bore);
  grip(p);
  guard(p);
  carbineStock(p, lo.stock, bore - 0.02, -1.02);
  // Free-float handguard: octagon with vent slots on every side.
  p.bar('furniture', ngon(0.235, 0.235, bore), 1.32, 3.5, 0.03);
  for (let i = 0; i < 6; i++) {
    const z = 1.64 + i * 0.32;
    for (const s of [-1, 1]) {
      p.box('black', [0.01, 0.075, 0.21], [s * 0.219, bore, z], undefined, 0);
      p.box('black', [0.01, 0.075, 0.21], [s * 0.155, bore - 0.155, z], [0, 0, s * -Math.PI / 4], 0);
    }
  }
  p.rail('black', -0.92, 3.44, bore + 0.27);
  p.rail('black', 2.5, 3.4, bore - 0.29, -1);
  p.rod('steel', 0.085, 3.4, 4.3, bore, 0, 20);
  p.rod('steel', 0.115, 3.56, 3.72, bore, 0, 16);
  const s = new PartBuilder();
  s.rod('bright', 0.075, 0.2, 0.7, bore - 0.01, -0.13, 12);
  s.box('black', [0.3, 0.05, 0.16], [0, bore + 0.13, -1.06], undefined, 0.015);
  const mag = lo.magazine === 'drum' ? drumMag(mats, 0.72, 0.72, 0.28) : boxMag(mats, { z: 0.72, top: 0.8, depth: 0.56, width: 0.24, len: lo.magazine === 'extmag' ? 1.95 : 1.4, curve: lo.magazine === 'extmag' ? 0.46 : 0.26 });
  return {
    body: p.build(mats, 'kh4'), slide: s.build(mats, 'kh4_bolt'), slideTravel: 0.34, magazine: mag,
    irons: foldingIrons(mats, -0.72, 3.26, bore + 0.27, 2.0),
    mount: { optic: [0, bore + 0.27, -0.1], muzzle: [0, bore, 4.3], under: [0, bore - 0.29, 2.75], side: [-0.27, bore + 0.02, 3.0] },
    eject: [-0.25, bore, 0.45], ironY: 2.0, support: [0, bore - 0.27, 2.3], magHand: [0, 0.1, 0.78], boltHand: [0.24, 1.08, 0.3],
  };
}

function lr7(mats: GunMaterials, lo: Loadout): GunParts {
  const p = new PartBuilder();
  const bore = 1.4;
  rifleReceiver(p, 0.46, 1.42, [0.36, 1.08], bore);
  grip(p);
  guard(p, 0.3);
  // Skeleton precision stock with a cheek rest.
  const y = bore - 0.04;
  const heavy = lo.stock === 'heavystock';
  p.rod('black', 0.15, -2.5, -1.02, y, 0, 20);
  p.side('furniture', [[-1.5, y - 0.12], [-2.92, y - 0.02], [-2.96, y - 1.05], [-2.7, y - 1.05], [-2.35, y - 0.55], [-1.5, y - 0.32]], heavy ? 0.42 : 0.3, {
    bevel: 0.05, holes: heavy ? [] : [[[-1.95, y - 0.24], [-2.4, y - 0.42], [-2.66, y - 0.78], [-2.76, y - 0.76], [-2.76, y - 0.2]]],
  });
  p.box('furniture', [0.34, 0.2, 0.98], [0, y + 0.22, -2.05], undefined, 0.055);
  for (const z of [-1.8, -2.3]) p.rod('steel', 0.04, z - 0.04, z + 0.04, y + 0.18, 0.1);
  p.box('rubber', [heavy ? 0.4 : 0.32, 1.2, 0.14], [0, y - 0.45, -3.0], undefined, 0.045);
  // Long slab-sided handguard.
  p.bar('furniture', [[0.2, bore - 0.27], [0.25, bore - 0.12], [0.25, bore + 0.12], [0.15, bore + 0.24], [-0.15, bore + 0.24], [-0.25, bore + 0.12], [-0.25, bore - 0.12], [-0.2, bore - 0.27]], 1.44, 4.3, 0.035);
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) p.box('black', [0.012, 0.09, 0.26], [s * 0.25, bore, 1.76 + i * 0.37], [0.35, 0, 0], 0);
  p.rail('black', -0.92, 4.2, bore + 0.28);
  p.rail('black', 3.2, 4.2, bore - 0.33, -1);
  p.rod('steel', 0.12, 4.2, 5.55, bore, 0, 20, 0.105);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    p.box('black', [0.03, 0.012, 0.9], [Math.cos(a) * 0.112, bore + Math.sin(a) * 0.112, 4.85], [0, 0, a + Math.PI / 2], 0);
  }
  const s = new PartBuilder();
  s.rod('bright', 0.085, 0.18, 0.74, bore - 0.01, -0.14, 12);
  s.box('black', [0.34, 0.05, 0.18], [0, bore + 0.13, -1.06], undefined, 0.015);
  return {
    body: p.build(mats, 'lr7'), slide: s.build(mats, 'lr7_bolt'), slideTravel: 0.36,
    magazine: boxMag(mats, { z: 0.72, top: 0.8, depth: 0.68, width: 0.28, len: lo.magazine === 'extmag' ? 1.5 : 0.95, curve: 0.08 }),
    irons: foldingIrons(mats, -0.72, 4.02, bore + 0.28, 2.04),
    mount: { optic: [0, bore + 0.28, 0], muzzle: [0, bore, 5.55], under: [0, bore - 0.33, 3.6], side: [-0.29, bore + 0.03, 3.8] },
    eject: [-0.27, bore, 0.45], ironY: 2.04, support: [0, bore - 0.29, 2.5], magHand: [0, 0.25, 0.78], boltHand: [0.26, 1.08, 0.3],
  };
}

function vx9(mats: GunMaterials, lo: Loadout): GunParts {
  const p = new PartBuilder();
  const bore = 1.3;
  // Slab receiver that tapers into a short shroud; the magwell sits ahead of the guard.
  p.side('receiver', [[-1.0, 0.98], [-0.94, 0.86], [0.42, 0.86], [0.48, 0.5], [1.0, 0.5], [1.04, 0.92], [1.2, 1.02], [1.2, 1.12], [-1.0, 1.12]], 0.36, { bevel: 0.035 });
  p.side('receiver', [[-1.0, 1.125], [1.35, 1.125], [1.35, 1.46], [1.28, 1.52], [-0.88, 1.52], [-1.0, 1.42]], 0.38, { bevel: 0.05 });
  grip(p);
  guard(p, 0.38);
  p.side('furniture', [[1.12, 0.96], [2.3, 1.02], [2.36, 1.1], [2.36, 1.48], [2.28, 1.53], [1.37, 1.53], [1.37, 1.1]], 0.42, { bevel: 0.06 });
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) p.box('black', [0.012, 0.22, 0.09], [s * 0.21, bore, 1.55 + i * 0.2], [0.35, 0, 0], 0);
  p.rail('black', -0.86, 2.24, bore + 0.29);
  p.rail('black', 1.5, 2.2, 0.92, -1);
  p.rod('steel', 0.075, 2.3, 2.72, bore, 0, 18);
  p.rod('steel', 0.1, 2.34, 2.42, bore, 0, 14);
  p.box('black', [0.02, 0.15, 0.44], [-0.19, bore, 0.5], undefined, 0);
  for (const s of [-1, 1]) p.box('black', [0.035, 0.05, 0.18], [s * 0.19, 1.0, -0.58], [0.5 * s, 0, 0], 0.01);
  for (const [y, z] of [[1.0, -0.2], [1.02, 0.3], [1.05, -0.86]] as const) p.pin('steel', 0.03, 0.375, y, z);
  if (lo.stock !== 'nostock') {
    // Two-rail wire stock.
    p.box('black', [0.36, 0.4, 0.12], [0, 1.28, -1.05], undefined, 0.03);
    for (const s of [-1, 1]) p.box('steel', [0.05, 0.1, 1.5], [s * 0.15, 1.36, -1.82], undefined, 0.015);
    p.side('furniture', [[-2.5, 1.5], [-2.62, 1.5], [-2.66, 0.42], [-2.5, 0.42], [-2.44, 0.9], [-2.3, 1.24], [-2.3, 1.46]], 0.36, { bevel: 0.05 });
    p.box('rubber', [0.33, 1.06, 0.08], [0, 0.96, -2.68], undefined, 0.03);
  } else p.box('black', [0.34, 0.42, 0.08], [0, 1.28, -1.02], undefined, 0.03);
  const s = new PartBuilder();
  s.rod('bright', 0.075, 0.28, 0.72, bore, -0.115, 12);
  // Charging handle on the left, near the front of the receiver.
  s.box('black', [0.24, 0.08, 0.1], [0.27, bore + 0.08, 0.98], undefined, 0.02);
  const straight = lo.magazine === 'extmag' ? 2.0 : 1.4;
  const mag = lo.magazine === 'drum' ? drumMag(mats, 0.74, 0.66, 0.24) : boxMag(mats, { z: 0.74, top: 0.72, depth: 0.4, width: 0.2, len: straight, curve: 0.12 });
  return {
    body: p.build(mats, 'vx9'), slide: s.build(mats, 'vx9_bolt'), slideTravel: 0.3, magazine: mag,
    irons: foldingIrons(mats, -0.62, 2.08, bore + 0.29, 1.94),
    mount: { optic: [0, bore + 0.29, -0.05], muzzle: [0, bore, 2.72], under: [0, 0.92, 1.85], side: [-0.25, bore, 1.95] },
    eject: [-0.22, bore, 0.5], ironY: 1.94, support: [0, 0.95, 1.75], magHand: [0, 0.05, 0.78], boltHand: [0.36, bore + 0.12, 0.7],
  };
}

function br12(mats: GunMaterials, lo: Loadout): GunParts {
  const p = new PartBuilder();
  const bore = 1.42;
  const tubeY = 1.16;
  const ext = lo.magazine === 'tube';
  p.side('receiver', [[-0.98, 1.0], [-0.8, 0.86], [0.42, 0.86], [1.2, 0.98], [1.24, 1.04], [1.24, 1.54], [1.16, 1.6], [-0.6, 1.6], [-0.98, 1.4]], 0.42, { bevel: 0.055 });
  grip(p);
  guard(p);
  if (lo.stock === 'nostock') p.box('black', [0.34, 0.42, 0.1], [0, 1.2, -1.02], undefined, 0.04);
  else {
    p.side('furniture', [[-0.92, 1.42], [-2.7, 1.3], [-2.76, 0.1], [-2.6, 0.08], [-1.7, 0.74], [-1.0, 0.94]], 0.36, { bevel: 0.08, holes: [[[-1.75, 1.02], [-2.3, 0.62], [-2.5, 0.62], [-2.5, 1.02]]] });
    p.box('rubber', [0.34, 1.24, 0.16], [0, 0.7, -2.82], undefined, 0.05);
  }
  p.rod('steel', 0.125, 1.2, 4.7, bore, 0, 22);
  p.rod('steel', 0.12, 1.2, ext ? 4.4 : 3.6, tubeY, 0, 22);
  p.rod('black', 0.135, ext ? 4.36 : 3.56, ext ? 4.5 : 3.7, tubeY, 0, 18);
  p.box('black', [0.16, 0.46, 0.12], [0, (bore + tubeY) / 2, ext ? 4.2 : 3.42], undefined, 0.03);
  // Ventilated rib.
  p.box('steel', [0.07, 0.025, 3.4], [0, bore + 0.19, 2.96], undefined, 0);
  for (let i = 0; i < 9; i++) p.box('steel', [0.05, 0.06, 0.05], [0, bore + 0.15, 1.4 + i * 0.39], undefined, 0);
  p.box('black', [0.02, 0.2, 0.62], [-0.21, bore - 0.02, 0.4], undefined, 0);
  p.box('black', [0.2, 0.02, 0.6], [0, 0.862, 0.66], undefined, 0);
  p.rail('black', -0.5, 1.1, bore + 0.26);
  for (const [y, z] of [[1.0, -0.3], [1.0, 0.24]] as const) p.pin('steel', 0.035, 0.435, y, z);
  // Shell carrier on the left of the receiver.
  p.box('black', [0.03, 0.42, 0.98], [0.22, 1.24, 0.5], undefined, 0.01);
  for (let i = 0; i < 5; i++) {
    const z = 0.12 + i * 0.19;
    p.add('red', cylinder(0.075, 0.42), [0.31, 1.27, z]);
    p.add('brass', cylinder(0.078, 0.11), [0.31, 1.01, z]);
  }
  const pump = new PartBuilder();
  pump.bar('furniture', ngon(0.2, 0.19, tubeY), 1.95, 3.1, 0.045);
  for (let i = 0; i < 9; i++) pump.bar('rubber', ngon(0.212, 0.2, tubeY), 2.08 + i * 0.105, 2.13 + i * 0.105, 0.008);
  for (const s of [-1, 1]) pump.box('steel', [0.025, 0.06, 1.2], [s * 0.13, tubeY, 1.4], undefined, 0);
  // Loaded shell: only shown in the support hand while reloading.
  const shell = new PartBuilder();
  shell.rod('red', 0.08, 0.42, 0.86, 0.78, 0, 14);
  shell.rod('brass', 0.083, 0.3, 0.42, 0.78, 0, 14);
  const irons = new PartBuilder();
  irons.box('black', [0.2, 0.1, 0.12], [0, bore + 0.31, -0.42], undefined, 0.02);
  irons.box('black', [0.06, 0.09, 0.1], [0.07, bore + 0.4, -0.42], undefined, 0.01);
  irons.box('black', [0.06, 0.09, 0.1], [-0.07, bore + 0.4, -0.42], undefined, 0.01);
  irons.box('black', [0.05, 0.22, 0.12], [0, bore + 0.31, 4.56], undefined, 0.01);
  irons.rod('bright', 0.024, 4.49, 4.5, bore + 0.41, 0, 10);
  return {
    body: p.build(mats, 'br12'), slide: pump.build(mats, 'br12_pump'), slideTravel: 0.72, magazine: shell.build(mats, 'br12_shell'),
    irons: irons.build(mats, 'br12_irons'),
    mount: { optic: [0, bore + 0.26, 0.3], muzzle: [0, bore, 4.7], under: [0, tubeY, 3.4], side: [-0.17, tubeY + 0.02, 3.5] },
    eject: [-0.25, bore, 0.4], ironY: bore + 0.42, support: [0, tubeY - 0.18, 2.5], magHand: [0, 0.72, 0.5], boltHand: [0, 0.72, 0.5],
  };
}

const BUILDERS: Record<Exclude<GunId, 'g17'>, (m: GunMaterials, lo: Loadout) => GunParts> = { kh4, vx9, br12, lr7 };
export function buildGunParts(id: Exclude<GunId, 'g17'>, mats: GunMaterials, lo: Loadout): GunParts {
  return BUILDERS[id](mats, lo);
}
