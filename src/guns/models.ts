import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GUN_ORDER, type GunId } from './catalog';
import type { GunMaterials, MatKey } from './kit';

// Guns come from tools/blender/import_guns.py, attachments from build_guns.py.
// Raw frame: 1 unit = 10 cm, +Z muzzle, right = -X. Every trigger sits where
// the G17's does, so the rigged hand fits each gun without its own pose.

type V3 = readonly [number, number, number];
export type BuiltGun = Exclude<GunId, 'g17'>;

export interface GunPoints {
  mount: { optic: V3; muzzle: V3; under: V3; side: V3 };
  /** Barrel radius at the crown, scales the muzzle device. */
  bore: number;
  /** Travel of the bolt or pump in raw units. */
  slideTravel: number;
  eject: V3;
  /** Height of the iron sight line. */
  ironY: number;
  /** Handguard section the support hand closes on: half width, bottom, top, corner radius, weapon-root metres. */
  guard: readonly [number, number, number, number];
  /** Straight stock: how far the strong hand tips back and rolls under, and its move from the trigger (metres). */
  stock?: { pitch: number; roll: number; shift: V3 };
  /** Support hand palm position. */
  support: V3;
  /** Where the support hand goes to change the magazine or load a shell. */
  magHand: V3;
  /** Bolt catch or charging handle, for the support hand. */
  boltHand: V3;
  /** The handle is on the right, so the hand comes over the top. */
  boltOver?: boolean;
}

export const POINTS: Record<BuiltGun, GunPoints> = {
  mp5: {
    mount: { optic: [0, 1.9, 0.45], muzzle: [0, 1.49, 4.36], under: [0, 1.2, 2], side: [-0.26, 1.5, 2.45] }, bore: 0.1, slideTravel: 0,
    eject: [-0.25, 1.5, 0.6], ironY: 2.09, guard: [0.027, 0.062, 0.122, 0.022], support: [0, 1.24, 1.95], magHand: [0, 0.1, 1.12], boltHand: [0.3, 1.78, 2.05],
  },
  ak47: {
    mount: { optic: [0, 1.6, 0], muzzle: [0, 1.17, 5.3], under: [0, 1, 2.3], side: [-0.22, 1.16, 3.05] }, bore: 0.075, slideTravel: 0,
    eject: [-0.22, 1.35, 0.9], ironY: 1.655, guard: [0.019, 0.037, 0.1, 0.008], support: [0, 0.98, 2.35], magHand: [0, 0.05, 1.2], boltHand: [-0.05, 1.58, 0.6], boltOver: true,
  },
  akt: {
    mount: { optic: [0, 1.5, 0], muzzle: [0, 1.13, 4.95], under: [0, 0.91, 2.35], side: [-0.24, 1.1, 2.7] }, bore: 0.075, slideTravel: 0.5,
    eject: [-0.22, 1.3, 0.9], ironY: 1.565, guard: [0.018, 0.031, 0.08, 0.007], support: [0, 0.92, 2.1], magHand: [0, 0.1, 1.1], boltHand: [-0.05, 1.5, 0.6], boltOver: true,
  },
  aug: {
    mount: { optic: [0, 1.85, 0], muzzle: [0, 1.15, 3.86], under: [0, 0.8, 1.3], side: [-0.16, 1.15, 1.75] }, bore: 0.075, slideTravel: 0,
    eject: [-0.3, 1.28, -1.95], ironY: 1.85, guard: [0.016, -0.075, 0.01, 0.015], support: [0, 0.42, 1.31], magHand: [0, 0.1, -1.85], boltHand: [0.34, 1.3, 1.0],
  },
  garand: {
    mount: { optic: [0, 1.6, 0], muzzle: [0, 1.45, 7.2], under: [0, 1, 2.3], side: [-0.24, 1.36, 4.1] }, bore: 0.08, slideTravel: 0.9,
    eject: [-0.1, 1.6, 0.9], ironY: 1.7, guard: [0.02, 0.031, 0.1, 0.01], stock: { pitch: -0.28, roll: -0.42, shift: [0.004, -0.007, 0.004] }, support: [0, 0.94, 2.1], magHand: [0, 1.88, 0.85], boltHand: [0, 1.7, 0.9],
  },
  m4s: {
    mount: { optic: [0, 1.46, 0.9], muzzle: [0, 1.24, 5.68], under: [0, 0.9, 3], side: [-0.2, 1.02, 3.75] }, bore: 0.125, slideTravel: 0.75,
    eject: [-0.2, 1.25, 1.2], ironY: 1.525, guard: [0.018, 0.018, 0.07, 0.009], support: [0, 0.8, 2.6], magHand: [0, 0.66, 1.15], boltHand: [0, 0.7, 1.15],
  },
  r870: {
    mount: { optic: [0, 1.35, 0.5], muzzle: [0, 1.28, 6.1], under: [0, 0.8, 3], side: [-0.17, 0.95, 4.75] }, bore: 0.12, slideTravel: 0.55,
    eject: [-0.2, 1.2, 1.1], ironY: 1.385, guard: [0.0165, -0.005, 0.058, 0.007], stock: { pitch: -0.28, roll: -0.42, shift: [0.004, -0.007, 0.004] }, support: [0, 0.68, 3.1], magHand: [0, 0.62, 0.95], boltHand: [0, 0.62, 0.95],
  },
};

interface Model {
  parts: Map<string, THREE.Object3D>;
  /** Wear mask, only for the attachments. */
  mask: THREE.Texture | null;
  textures: THREE.Texture[];
}
const models = new Map<string, Model>();

/** Load every gun behind the loading screen, so switching never waits. */
export async function loadGunModels(env: THREE.Texture | null, onProgress?: (done: number) => void): Promise<THREE.Texture[]> {
  const loader = new GLTFLoader();
  const images = new THREE.TextureLoader();
  const names = ['parts', ...GUN_ORDER.filter((g) => g !== 'g17')];
  let done = 0;
  await Promise.all(names.map(async (name) => {
    if (models.has(name)) return;
    const url = `${import.meta.env.BASE_URL}models/guns/${name}`;
    const [gltf, mask] = await Promise.all([loader.loadAsync(`${url}.glb`), name === 'parts' ? images.loadAsync(`${url}.webp`) : null]);
    const textures = new Set<THREE.Texture>();
    if (mask) {
      mask.flipY = false;
      mask.anisotropy = 4;
      textures.add(mask);
    } else {
      gltf.scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        const m = o.material as THREE.MeshStandardMaterial;
        m.envMap = env;
        m.envMapIntensity = 0.75;
        for (const t of [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.alphaMap, m.emissiveMap]) {
          if (!t) continue;
          t.anisotropy = 4;
          textures.add(t);
        }
      });
    }
    models.set(name, { parts: new Map(gltf.scene.children.map((o) => [o.name, o])), mask, textures: [...textures] });
    onProgress?.(++done / names.length);
  }));
  return [...models.values()].flatMap((m) => m.textures);
}

export function gunMask(name: string): THREE.Texture {
  const m = models.get(name);
  if (!m?.mask) throw new Error(`guns: ${name} has no mask`);
  return m.mask;
}

export function hasPart(model: string, part: string): boolean {
  return !!models.get(model)?.parts.has(part);
}

/** A copy of one part, in its own materials or the given set. Geometry is shared. */
export function gunPart(model: string, part: string, mats?: GunMaterials): THREE.Group {
  const src = models.get(model)?.parts.get(part);
  if (!src) throw new Error(`guns: ${model} has no part ${part}`);
  const group = new THREE.Group();
  group.name = part;
  group.position.copy(src.position);
  src.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const mesh = new THREE.Mesh(o.geometry, mats ? (mats[(o.material as THREE.Material).name as MatKey] ?? mats.black) : (o.material as THREE.Material));
    mesh.name = `${part}_${(o.material as THREE.Material).name}`;
    group.add(mesh);
  });
  return group;
}
