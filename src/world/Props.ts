import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/** Furniture and street things by name, real size, standing on the floor, facing +Z. They share one sheet of textures. */
export type Props = Map<string, THREE.Mesh>;

export async function loadProps(env: THREE.Texture | null): Promise<Props> {
  const { scene } = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/props.glb`);
  const props: Props = new Map();
  scene.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const m = o.material as THREE.MeshStandardMaterial;
    m.envMap = env;
    m.envMapIntensity = 0.35;
    // Plain floats, so merging with others never mixes number formats.
    for (const name of ['normal', 'uv']) {
      const from = o.geometry.getAttribute(name);
      const n = from.itemSize;
      const to = new Float32Array(from.count * n);
      for (let i = 0; i < from.count; i++) for (let k = 0; k < n; k++) to[i * n + k] = from.getComponent(i, k);
      o.geometry.setAttribute(name, new THREE.BufferAttribute(to, n));
    }
    o.geometry.computeBoundingBox();
    props.set(o.name, o);
  });
  return props;
}
