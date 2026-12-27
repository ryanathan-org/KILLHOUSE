import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// Supplied character models, converted by tools/blender/import_dummies.py.

/** Where each one stands: x, z, yaw. The first is a prop, the rest fall when shot. */
export const DUMMY_SPOTS = {
  imposter: [1.55, 6.1, 0.12],
  rumi: [1.9, 4.1, -0.1],
  mita: [-1.85, 4.1, 0.1],
  male: [-3.5, 4.3, 0.35],
} as const;
export type DummyName = keyof typeof DUMMY_SPOTS;

export interface DummyModel {
  /** Drawn mesh, feet at the origin, facing +Z. */
  skin: THREE.Group;
  /** Coarse copy that only bullets see. */
  hit: THREE.Mesh;
}
export type DummyModels = Record<DummyName, DummyModel>;

export async function loadDummies(env: THREE.Texture | null): Promise<DummyModels> {
  const loader = new GLTFLoader();
  const names = Object.keys(DUMMY_SPOTS) as DummyName[];
  const list = await Promise.all(names.map(async (name) => {
    const gltf = await loader.loadAsync(`${import.meta.env.BASE_URL}models/dummies/${name}.glb`);
    const skin = new THREE.Group();
    const part = (n: string): THREE.Object3D => gltf.scene.getObjectByName(n)!;
    skin.add(part('skin'));
    skin.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.castShadow = o.receiveShadow = true;
      o.raycast = () => undefined;
      const m = o.material as THREE.MeshStandardMaterial;
      m.envMap = env;
      m.envMapIntensity = 0.4;
    });
    const hit = part('hit') as THREE.Mesh;
    // Kept out of the picture but still found by the bullet rays.
    hit.visible = false;
    hit.name = 'dummy_hit';
    return [name, { skin, hit }] as const;
  }));
  return Object.fromEntries(list) as unknown as DummyModels;
}
