import * as THREE from 'three';

/**
 * Potato-mode shading. Physically based materials cost several texture reads
 * and a specular lobe per light on every pixel, which is what integrated
 * graphics runs out of first. This swaps the room and targets to diffuse-only
 * copies and back. Glowing parts keep their originals, since code animates them.
 */
export class SimpleMaterials {
  private readonly swaps: { mesh: THREE.Mesh; full: THREE.Material; simple: THREE.Material }[] = [];
  private on = false;

  constructor(private readonly roots: readonly THREE.Object3D[]) {}

  set(on: boolean): void {
    if (on === this.on) return;
    this.on = on;
    if (on && !this.swaps.length) this.collect();
    for (const s of this.swaps) s.mesh.material = on ? s.simple : s.full;
  }

  private collect(): void {
    const made = new Map<THREE.Material, THREE.Material>();
    for (const root of this.roots) {
      root.traverse((o) => {
        if (!(o instanceof THREE.Mesh) || !(o.material instanceof THREE.MeshStandardMaterial)) return;
        const full = o.material;
        if (full.emissiveMap || full.emissive.getHex() !== 0) return;
        let simple = made.get(full);
        if (!simple) {
          simple = new THREE.MeshLambertMaterial({
            map: full.map,
            // Bare metal has little diffuse of its own: lift it so it still reads.
            color: full.color.clone().multiplyScalar(1 + full.metalness * 0.25),
            vertexColors: full.vertexColors,
            transparent: full.transparent,
            opacity: full.opacity,
            alphaMap: full.alphaMap,
            alphaTest: full.alphaTest,
            side: full.side,
            depthWrite: full.depthWrite,
            polygonOffset: full.polygonOffset,
            polygonOffsetFactor: full.polygonOffsetFactor,
            polygonOffsetUnits: full.polygonOffsetUnits,
          });
          simple.onBeforeCompile = full.onBeforeCompile;
          made.set(full, simple);
        }
        this.swaps.push({ mesh: o, full, simple });
      });
    }
  }
}
