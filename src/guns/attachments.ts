import * as THREE from 'three';
import { PartBuilder, ngon, type GunMaterials } from './kit';

// Attachment hardware. Each builder is authored around its mount point:
// optics sit on the rail (y = 0 is the rail top), muzzle devices start at the
// crown (z = 0), underbarrel parts hang from y = 0.

export interface Optic {
  group: THREE.Group;
  /** Height of the sight axis above the rail. */
  axis: number;
  /** Lit reticle plane for 1x sights; magnified scopes use the scope view. */
  reticle: THREE.Mesh | null;
}

let reticles: Record<'dot' | 'ring', THREE.CanvasTexture> | null = null;
function reticleTexture(kind: 'dot' | 'ring'): THREE.CanvasTexture {
  if (!reticles) {
    const draw = (ring: boolean): THREE.CanvasTexture => {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const g = c.getContext('2d')!;
      g.strokeStyle = g.fillStyle = '#ff2a1c';
      g.shadowColor = '#ff2a1c';
      g.shadowBlur = 5;
      g.beginPath();
      g.arc(64, 64, ring ? 4 : 11, 0, 7);
      g.fill();
      if (ring) {
        g.lineWidth = 2.5;
        g.beginPath();
        g.arc(64, 64, 44, 0, 7);
        g.stroke();
        for (let i = 0; i < 4; i++) {
          g.save();
          g.translate(64, 64);
          g.rotate((i * Math.PI) / 2);
          g.fillRect(44, -2, 12, 4);
          g.restore();
        }
      }
      return new THREE.CanvasTexture(c);
    };
    reticles = { dot: draw(false), ring: draw(true) };
  }
  return reticles[kind];
}

function reticle(kind: 'dot' | 'ring', size: number, y: number, z: number): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: reticleTexture(kind), color: new THREE.Color(1.6, 1.6, 1.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }),
  );
  mesh.position.set(0, y, z);
  mesh.renderOrder = 8;
  mesh.name = 'reticle';
  return mesh;
}

/** Window outline extruded along the bore, leaving the opening see-through. */
function frame(p: PartBuilder, outer: readonly (readonly [number, number])[], inner: readonly (readonly [number, number])[], z0: number, z1: number): void {
  const shape = new THREE.Shape(outer.map(([x, y]) => new THREE.Vector2(x, y)));
  shape.holes.push(new THREE.Path(inner.map(([x, y]) => new THREE.Vector2(x, y))));
  p.add('black', new THREE.ExtrudeGeometry(shape, { depth: z1 - z0 - 0.03, bevelSize: 0.015, bevelThickness: 0.015, bevelOffset: -0.015, bevelSegments: 1 }), [0, 0, z0 + 0.015], undefined, true);
}

function pane(w: number, h: number, y: number, z: number): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0x6fa8c8, transparent: true, opacity: 0.02, depthWrite: false, side: THREE.DoubleSide }));
  m.position.set(0, y, z);
  m.renderOrder = 7;
  return m;
}

function scope(mats: GunMaterials, name: string, len: number, r: number, objective: number, axis: number): Optic {
  const p = new PartBuilder();
  const z0 = -len * 0.46;
  const z1 = len * 0.54;
  const m = (z0 + z1) / 2;
  // Eyepiece, tube and objective bell as one lathe with recessed glass.
  p.lathe('black', [
    [r * 1.18, z0 + 0.06], [r * 1.3, z0], [r * 1.42, z0 + 0.03], [r * 1.42, z0 + 0.34], [r, z0 + 0.5], [r, z1 - 0.62],
    [objective, z1 - 0.36], [objective, z1 - 0.02], [objective * 0.95, z1], [objective * 0.86, z1 - 0.05],
  ], axis, 0, 28);
  p.rod('glass', r * 1.2, z0 + 0.05, z0 + 0.06, axis, 0, 24);
  p.rod('glass', objective * 0.88, z1 - 0.07, z1 - 0.05, axis, 0, 24);
  p.rod('rubber', r * 1.46, z0 + 0.1, z0 + 0.26, axis, 0, 28);
  // Turrets.
  p.add('black', new THREE.CylinderGeometry(0.1, 0.11, 0.2, 18), [0, axis + r + 0.07, m]);
  p.add('steel', new THREE.CylinderGeometry(0.085, 0.085, 0.03, 18), [0, axis + r + 0.18, m]);
  p.add('black', new THREE.CylinderGeometry(0.1, 0.11, 0.2, 18), [-r - 0.07, axis, m], [0, 0, Math.PI / 2]);
  // Rings and mount.
  for (const z of [m - len * 0.17, m + len * 0.17]) {
    p.rod('steel', r + 0.035, z - 0.07, z + 0.07, axis, 0, 20);
    p.box('steel', [0.2, axis - r * 0.6, 0.14], [0, (axis - r * 0.6) / 2, z], undefined, 0.02);
    p.pin('bright', 0.03, 0.3, 0.05, z);
  }
  p.box('steel', [0.27, 0.08, len * 0.46], [0, 0.03, m], undefined, 0.02);
  return { group: p.build(mats, name), axis, reticle: null };
}

export function buildOptic(id: string, mats: GunMaterials, low = false): Optic {
  if (id === 'scope2') return scope(mats, id, 1.15, 0.15, 0.19, 0.4);
  if (id === 'scope4') return scope(mats, id, 1.75, 0.15, 0.24, 0.43);
  if (id === 'scope8') return scope(mats, id, 2.5, 0.16, 0.31, 0.5);
  const p = new PartBuilder();
  if (id === 'holo') {
    const axis = 0.4;
    p.box('black', [0.3, 0.13, 0.86], [0, 0.05, 0], undefined, 0.03);
    p.box('black', [0.33, 0.1, 0.42], [0, 0.14, -0.2], undefined, 0.03);
    frame(p, [[-0.24, 0.1], [0.24, 0.1], [0.24, 0.56], [0.17, 0.66], [-0.17, 0.66], [-0.24, 0.56]], [[-0.18, 0.18], [0.18, 0.18], [0.18, 0.54], [0.13, 0.59], [-0.13, 0.59], [-0.18, 0.54]], 0.02, 0.42);
    p.pin('steel', 0.05, 0.38, 0.04, 0.1);
    for (const z of [-0.3, -0.18]) p.box('rubber', [0.1, 0.02, 0.07], [0, 0.2, z], undefined, 0);
    const group = p.build(mats, id);
    const ret = reticle('ring', 0.15, axis, 0.24);
    group.add(pane(0.36, 0.41, 0.385, 0.38), ret);
    return { group, axis, reticle: ret };
  }
  // Micro dot; the pistol version drops the riser.
  const y = low ? 0.02 : 0.2;
  const axis = y + 0.2;
  if (!low) p.side('black', [[-0.22, 0], [0.22, 0], [0.18, 0.2], [-0.18, 0.2]], 0.2, { bevel: 0.02 });
  p.box('black', [0.27, 0.07, 0.42], [0, y + 0.01, 0], undefined, 0.02);
  frame(p, [[-0.17, y], [0.17, y], [0.17, y + 0.3], [0.1, y + 0.38], [-0.1, y + 0.38], [-0.17, y + 0.3]], [[-0.125, y + 0.06], [0.125, y + 0.06], [0.125, y + 0.285], [0.08, y + 0.335], [-0.08, y + 0.335], [-0.125, y + 0.285]], low ? 0.06 : -0.12, low ? 0.2 : 0.2);
  p.pin('steel', 0.04, 0.32, y + 0.04, -0.08);
  const group = p.build(mats, id);
  const ret = reticle('dot', 0.045, axis, 0.08);
  group.add(pane(0.25, 0.28, axis, 0.14), ret);
  return { group, axis, reticle: ret };
}

/** Muzzle device; `length` is how far it moves the flash forward. */
export function buildMuzzle(id: string | undefined, mats: GunMaterials, bore: number, canLength = 1.65): { group: THREE.Group; length: number } {
  const p = new PartBuilder();
  const r = bore;
  let length = 0.4;
  if (id === 'suppressor') {
    length = canLength;
    p.lathe('black', [[r * 0.6, 0], [r + 0.06, 0], [r + 0.12, 0.05], [r + 0.12, length - 0.05], [r + 0.08, length], [r * 0.55, length], [r * 0.55, length - 0.1]], 0, 0, 26);
    for (const z of [0.16, 0.26, 0.36]) p.rod('steel', r + 0.128, z, z + 0.04, 0, 0, 26);
  } else if (id === 'comp') {
    length = 0.55;
    p.bar('steel', ngon(r + 0.075, r + 0.075, 0), 0, length, 0.025);
    for (const z of [0.16, 0.3, 0.44]) {
      p.box('black', [r * 2 + 0.17, 0.09, 0.07], [0, 0, z], undefined, 0);
      p.box('black', [0.08, 0.02, 0.07], [0, r + 0.07, z], undefined, 0);
    }
  } else if (id === 'choke') {
    length = 0.36;
    p.lathe('steel', [[r + 0.03, 0], [r + 0.05, 0.04], [r + 0.05, 0.3], [r + 0.02, length], [r * 0.6, length], [r * 0.6, length - 0.1]], 0, 0, 24);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      p.box('black', [0.05, 0.015, 0.16], [Math.cos(a) * (r + 0.05), Math.sin(a) * (r + 0.05), 0.18], [0, 0, a + Math.PI / 2], 0);
    }
  } else {
    // Stock birdcage.
    p.lathe('steel', [[r, 0], [r + 0.035, 0.03], [r + 0.035, 0.37], [r + 0.01, length], [r * 0.6, length], [r * 0.6, length - 0.1]], 0, 0, 20);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3;
      p.box('black', [0.035, 0.012, 0.2], [Math.cos(a) * (r + 0.034), Math.sin(a) * (r + 0.034), 0.22], [0, 0, a + Math.PI / 2], 0);
    }
  }
  return { group: p.build(mats, `muzzle_${id ?? 'stock'}`), length };
}

export function buildUnderbarrel(id: string, mats: GunMaterials): THREE.Group {
  const p = new PartBuilder();
  if (id === 'vgrip') {
    p.box('black', [0.26, 0.1, 0.5], [0, -0.05, 0], undefined, 0.02);
    p.side('furniture', [[-0.16, -0.08], [0.18, -0.08], [0.15, -0.3], [0.17, -0.82], [0.1, -0.9], [-0.14, -0.9], [-0.2, -0.82], [-0.14, -0.3]], 0.26, { bevel: 0.06 });
    for (let i = 0; i < 5; i++) p.box('rubber', [0.268, 0.02, 0.24], [0, -0.36 - i * 0.09, 0], undefined, 0);
  } else if (id === 'agrip') {
    p.side('furniture', [[-0.55, -0.02], [0.6, -0.02], [0.6, -0.1], [0.3, -0.16], [-0.22, -0.44], [-0.44, -0.44], [-0.55, -0.3]], 0.24, { bevel: 0.05 });
    for (let i = 0; i < 4; i++) p.box('rubber', [0.18, 0.02, 0.05], [0, -0.22 - i * 0.055, 0.17 - i * 0.1], [0.5, 0, 0], 0);
  } else {
    p.box('black', [0.32, 0.14, 0.4], [0, -0.07, 0], undefined, 0.03);
    for (const s of [-1, 1]) {
      // Legs fold back along the handguard.
      p.rod('steel', 0.042, -1.35, 0.1, -0.17, s * 0.13, 12);
      p.rod('black', 0.055, -0.62, 0.08, -0.17, s * 0.13, 12);
      p.rod('rubber', 0.065, -1.48, -1.33, -0.17, s * 0.13, 12);
    }
  }
  return p.build(mats, `under_${id}`);
}

/** Side light, optionally with a laser box. Lens faces +Z. */
export function buildSide(id: string, mats: GunMaterials): { group: THREE.Group; lens: THREE.Vector3; laser: THREE.Vector3 } {
  const p = new PartBuilder();
  p.box('black', [0.1, 0.16, 0.34], [0.03, 0, 0], undefined, 0.02);
  p.lathe('black', [[0.04, -0.5], [0.09, -0.48], [0.1, -0.4], [0.1, 0.2], [0.145, 0.32], [0.145, 0.52], [0.125, 0.54], [0.115, 0.48]], 0, -0.11, 20);
  p.rod('bright', 0.118, 0.47, 0.48, 0, -0.11, 20);
  p.rod('rubber', 0.085, -0.54, -0.49, 0, -0.11, 14);
  if (id === 'combo') {
    p.box('black', [0.16, 0.14, 0.42], [-0.11, 0.19, 0.06], undefined, 0.025);
    p.rod('red', 0.035, 0.27, 0.285, 0.19, -0.11, 12);
  }
  return { group: p.build(mats, `side_${id}`), lens: new THREE.Vector3(-0.11, 0, 0.56), laser: new THREE.Vector3(-0.11, 0.19, 0.3) };
}
