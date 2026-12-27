import * as THREE from 'three';
import type { Physics } from '../core/Physics';
import { COMPUTER } from '../net/shared';

const W = 512;
const H = 320;

/** The training room's computer: one press sends the whole room into a match. */
export class DeployDesk {
  /** Steel that stops bullets, like the map's own. */
  readonly solids: THREE.Mesh[] = [];
  private readonly ctx: CanvasRenderingContext2D;
  private readonly texture: THREE.CanvasTexture;
  private shown = '';

  constructor(parent: THREE.Object3D, physics: Physics) {
    const [x, z] = COMPUTER;
    const root = new THREE.Group();
    root.name = 'deploy_desk';
    // Back against the south wall, screen towards the room.
    root.position.set(x, 0, z + 0.33);
    root.rotation.y = Math.PI;
    parent.add(root);
    const steel = new THREE.MeshStandardMaterial({ color: 0x2f3633, roughness: 0.6, metalness: 0.45 });
    const top = new THREE.MeshStandardMaterial({ color: 0x4a4339, roughness: 0.8 });
    const plastic = new THREE.MeshStandardMaterial({ color: 0x191a1b, roughness: 0.55 });
    const box = (m: THREE.Material, w: number, h: number, d: number, px: number, py: number, pz: number, solid = false): void => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      mesh.position.set(px, py, pz);
      mesh.castShadow = mesh.receiveShadow = true;
      root.add(mesh);
      if (!solid) return;
      mesh.userData.surface = 'metal';
      this.solids.push(mesh);
    };
    box(top, 1.24, 0.04, 0.56, 0, 0.78, 0, true);
    box(steel, 0.36, 0.74, 0.5, -0.4, 0.39, 0, true);
    box(steel, 0.05, 0.76, 0.5, 0.58, 0.38, 0, true);
    for (let i = 0; i < 3; i++) box(plastic, 0.3, 0.018, 0.02, -0.4, 0.22 + i * 0.23, 0.255);
    // Monitor, stand, keyboard and mouse.
    box(plastic, 0.66, 0.43, 0.05, 0, 1.15, -0.1, true);
    box(plastic, 0.06, 0.18, 0.05, 0, 0.88, -0.13);
    box(plastic, 0.24, 0.015, 0.17, 0, 0.807, -0.1);
    box(plastic, 0.42, 0.02, 0.14, 0, 0.81, 0.14);
    box(plastic, 0.06, 0.025, 0.1, 0.3, 0.812, 0.14);
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    this.ctx = canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.3875), new THREE.MeshBasicMaterial({ map: this.texture, color: 0xc8c8c8 }));
    screen.position.set(0, 1.15, -0.073);
    root.add(screen);
    physics.addBox(x - 0.63, x + 0.63, 0, 1.36, z + 0.04, z + 0.62);
    this.show(['OFFLINE'], 'Start multiplayer', 'from the main menu');
  }

  show(small: string[], big: string, hint: string): void {
    const key = [...small, big, hint].join('|');
    if (key === this.shown) return;
    this.shown = key;
    const c = this.ctx;
    c.fillStyle = '#0b1512';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#c9a66b';
    c.fillRect(0, 0, W, 44);
    c.fillStyle = '#14100a';
    c.font = '700 24px Consolas, monospace';
    c.fillText('DEPLOYMENT', 20, 31);
    c.fillStyle = '#8fb9a4';
    c.font = '22px Consolas, monospace';
    small.forEach((line, i) => c.fillText(line, 20, 88 + i * 32));
    c.fillStyle = '#eef1f2';
    c.font = '700 40px Consolas, monospace';
    c.fillText(big, 20, 232, W - 40);
    c.fillStyle = '#ead2a2';
    c.font = '24px Consolas, monospace';
    c.fillText(hint, 20, 280, W - 40);
    this.texture.needsUpdate = true;
  }
}
