import * as THREE from 'three';
import type { GunMaterials } from './kit';
import { gunPart } from './models';

// Attachment hardware. Each part is modelled around its mount point:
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

function pane(w: number, h: number, y: number, z: number): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0x6fa8c8, transparent: true, opacity: 0.02, depthWrite: false, side: THREE.DoubleSide }));
  m.position.set(0, y, z);
  m.renderOrder = 7;
  return m;
}

/** Sight axis above the rail for each optic. */
const AXIS: Record<string, number> = { reddot: 0.4, reddot_low: 0.22, holo: 0.4, scope2: 0.4, scope4: 0.43, scope8: 0.5 };

export function buildOptic(id: string, mats: GunMaterials, low = false, own: THREE.Group | null = null): Optic {
  if (own) {
    // The gun came with its own dot sight: only the lit reticle is ours.
    const ret = reticle('dot', 0.045, 2.2, 0.3);
    own.add(ret);
    return { group: own, axis: 0, reticle: ret };
  }
  const name = id === 'reddot' && low ? 'reddot_low' : id;
  const group = gunPart('parts', name, mats);
  const axis = AXIS[name];
  if (id.startsWith('scope')) return { group, axis, reticle: null };
  const holo = id === 'holo';
  const ret = holo ? reticle('ring', 0.15, axis, 0.24) : reticle('dot', 0.045, axis, 0.08);
  group.add(holo ? pane(0.36, 0.41, 0.385, 0.38) : pane(0.25, 0.28, axis, 0.14), ret);
  return { group, axis, reticle: ret };
}

const MUZZLES: Record<string, readonly [part: string, length: number]> = {
  suppressor: ['suppressor', 1.65], comp: ['comp', 0.55], choke: ['choke', 0.36],
};
/** Barrel radius the muzzle devices are modelled for. */
const MODEL_BORE = 0.085;

/** Muzzle device; `length` is how far it moves the flash forward. */
export function buildMuzzle(id: string | undefined, mats: GunMaterials, bore: number, maxLength = 1.65): { group: THREE.Group; length: number } {
  const [part, full] = MUZZLES[id ?? ''] ?? ['birdcage', 0.4];
  const length = Math.min(full, maxLength);
  const group = gunPart('parts', part, mats);
  group.scale.set(bore / MODEL_BORE, bore / MODEL_BORE, length / full);
  return { group, length };
}

/** Side light, optionally with a laser box. Lens faces +Z. */
export function buildSide(id: string, mats: GunMaterials): { group: THREE.Group; lens: THREE.Vector3; laser: THREE.Vector3 } {
  return { group: gunPart('parts', id, mats), lens: new THREE.Vector3(-0.11, 0, 0.56), laser: new THREE.Vector3(-0.11, 0.19, 0.3) };
}
