import * as THREE from 'three';
import type { Look } from '../campaign/missions';
import { Body } from './Body';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';

// Supplied character models, converted by tools/blender/import_dummies.py and
// given bones by rig_dummies.py (all but the imposter).

/** Where each one stands: x, z, yaw. The first is a prop, the rest fall when shot. */
export const DUMMY_SPOTS = {
  imposter: [1.55, 6.1, 0.12],
  rumi: [1.9, 4.1, -0.1],
  mita: [-1.85, 4.1, 0.1],
  male: [-3.5, 4.3, 0.35],
} as const;
export type DummyName = keyof typeof DUMMY_SPOTS;

export interface DummyModel {
  /** Feet at the origin, facing +Z. Bullets only see the coarse copy in it. */
  model: THREE.Object3D;
  /** The characters with bones. */
  body?: Body;
  /** Another body of the same character, for a player. */
  another?(): Body;
}
export type DummyModels = Record<DummyName, DummyModel>;

const LOOKS: Look[] = ['guard', 'masked', 'casual', 'nathan', 'eric', 'carla', 'claudia', 'sophia'];

/** Everyone met on a raid; each call is one more body with that look. */
export async function loadPeople(env: THREE.Texture | null): Promise<(look: Look) => Body> {
  const scenes = new Map(await Promise.all(LOOKS.map(async (look) => {
    const { scene } = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/dummies/${look}.glb`);
    dress(scene, env);
    return [look, scene] as const;
  })));
  return (look) => new Body(clone(scenes.get(look)!), 'player_hit');
}

function dress(model: THREE.Object3D, env: THREE.Texture | null): void {
  model.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || o.name === 'hit') return;
    o.castShadow = o.receiveShadow = true;
    o.raycast = () => undefined;
    const m = o.material as THREE.MeshStandardMaterial;
    m.envMap = env;
    m.envMapIntensity = 0.4;
  });
}

export async function loadDummies(env: THREE.Texture | null): Promise<DummyModels> {
  const loader = new GLTFLoader();
  const names = Object.keys(DUMMY_SPOTS) as DummyName[];
  const list = await Promise.all(names.map(async (name) => {
    const gltf = await loader.loadAsync(`${import.meta.env.BASE_URL}models/dummies/${name}.glb`);
    dress(gltf.scene, env);
    if (gltf.scene.getObjectByName('hips')) {
      const spare = clone(gltf.scene);
      const body = new Body(gltf.scene, 'dummy_hit');
      return [name, { model: body.root, body, another: () => new Body(clone(spare), 'player_hit') }] as const;
    }
    const hit = gltf.scene.getObjectByName('hit')!;
    // Kept out of the picture but still found by the bullet rays.
    hit.visible = false;
    hit.name = 'dummy_hit';
    return [name, { model: gltf.scene }] as const;
  }));
  return Object.fromEntries(list) as unknown as DummyModels;
}
