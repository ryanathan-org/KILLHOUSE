import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Merge plain meshes that share a parent and a material into one draw call,
 * for `root` and every group below it. Moving groups stay separate, so swings
 * and hit lookups through parent userData keep working.
 */
export function batchSiblings(root: THREE.Object3D): void {
  const groups: THREE.Object3D[] = [];
  root.traverse((o) => groups.push(o));
  for (const parent of groups) {
    const buckets = new Map<string, THREE.Mesh[]>();
    for (const o of parent.children) {
      // Skip anything special: own children, tags, custom raycast, multi-material.
      if (!(o instanceof THREE.Mesh) || o.children.length || !o.visible || Array.isArray(o.material)) continue;
      if (Object.keys(o.userData).length || Object.hasOwn(o, 'raycast') || o.renderOrder !== 0) continue;
      const names = Object.keys(o.geometry.attributes).sort().join();
      const key = [o.material.uuid, o.castShadow, o.receiveShadow, names].join('|');
      buckets.set(key, [...(buckets.get(key) ?? []), o]);
    }
    for (const list of buckets.values()) {
      if (list.length < 2) continue;
      const parts = list.map((m) => {
        m.updateMatrix();
        const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        return g.applyMatrix4(m.matrix);
      });
      const merged = mergeGeometries(parts, false);
      for (const g of parts) g.dispose();
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, list[0].material);
      mesh.name = `${parent.name}_batch`;
      mesh.castShadow = list[0].castShadow;
      mesh.receiveShadow = list[0].receiveShadow;
      parent.remove(...list);
      parent.add(mesh);
    }
  }
}
