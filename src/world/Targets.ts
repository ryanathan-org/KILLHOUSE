import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { batchSiblings } from '../core/batch';
import { Spring } from '../core/Spring';
import type { Body } from './Body';
import { DUMMY_SPOTS, type DummyModels, type DummyName } from './Dummies';
import { zoneMaskAt } from './KillhouseMap';
import type { TargetPingKind } from '../audio/SoundSynth';
import { createLeadSplatterTexture, getPlateTextures } from './ProceduralTex';

export type TargetKind = 'gong' | 'torso' | 'popper' | 'dummy';
export type TargetPaint = 'white' | 'yellow';

interface TargetSpec {
  kind: TargetKind;
  x: number;
  centerY: number;
  z: number;
  yaw: number;
  paint: TargetPaint;
  /** Radius for gongs, plate width for torso/popper. */
  size: number;
}

export interface TargetHitResult {
  kind: TargetPingKind | 'dummy';
  pitchScale: number;
  knockedNow: boolean;
  label: string;
}

interface TargetRuntime {
  id: number;
  label: string;
  spec: TargetSpec;
  kind: TargetKind;
  root: THREE.Group;
  plateGroup: THREE.Group;
  /** Group whose local +Z axis is the plate face normal (ignores swing). */
  facingGroup: THREE.Group;
  plateHalfThickness: number;
  halfWidth: number;
  halfHeight: number;
  isRound: boolean;
  swing?: THREE.Group;
  swingX?: Spring;
  swingZ?: Spring;
  popperSpring?: Spring;
  /** Dummies: falls about its feet, along this axis, after enough damage. */
  tilt?: { spring: Spring; axis: THREE.Vector3; health: number; model: THREE.Object3D; body?: Body };
  knocked: boolean;
  marks: THREE.Mesh[];
  hitCount: number;
  pitchScale: number;
  /** Visibility zone bits this target can be seen from. */
  zoneMask: number;
}

const CEILING_PIVOT_Y = 3.48;
/** Body shots a dummy takes before it falls; the head counts three times. */
const DUMMY_HEALTH = 3;
const HEAD_HEIGHT = 1.4;

// 28 steel plates: hanging gongs, torso plates and knock-down poppers spread
// through the eight killhouse bays, the corridor spine and the 25 m deep range
// hall extension to the north.
const TARGET_SPECS: TargetSpec[] = [
  { kind: 'gong', x: 0.0, centerY: 2.26, z: 2.1, yaw: 0.0, paint: 'white', size: 0.25 },
  { kind: 'popper', x: 3.2, centerY: 0.76, z: 5.2, yaw: 0.15, paint: 'yellow', size: 0.34 },
  { kind: 'torso', x: -11.4, centerY: 1.4, z: 8.7, yaw: Math.PI / 2, paint: 'white', size: 0.48 },
  { kind: 'gong', x: -8.4, centerY: 1.95, z: 5.3, yaw: 0.72, paint: 'yellow', size: 0.23 },
  { kind: 'torso', x: 12.3, centerY: 1.38, z: 5.2, yaw: -Math.PI / 2, paint: 'white', size: 0.48 },
  { kind: 'popper', x: 8.6, centerY: 0.78, z: 9.3, yaw: -2.25, paint: 'yellow', size: 0.34 },
  { kind: 'gong', x: -8.6, centerY: 2.12, z: -0.2, yaw: 1.1, paint: 'white', size: 0.24 },
  { kind: 'torso', x: -12.3, centerY: 1.36, z: 1.0, yaw: Math.PI / 2, paint: 'white', size: 0.48 },
  { kind: 'popper', x: -5.2, centerY: 0.74, z: 2.35, yaw: 2.45, paint: 'yellow', size: 0.34 },
  { kind: 'torso', x: 3.68, centerY: 1.35, z: 0.6, yaw: -Math.PI / 2, paint: 'white', size: 0.46 },
  { kind: 'popper', x: -2.3, centerY: 0.74, z: -2.55, yaw: 0.65, paint: 'yellow', size: 0.34 },
  { kind: 'gong', x: 8.9, centerY: 2.02, z: 0.35, yaw: 0.0, paint: 'white', size: 0.24 },
  { kind: 'torso', x: 12.3, centerY: 1.36, z: -1.0, yaw: -Math.PI / 2, paint: 'yellow', size: 0.48 },
  { kind: 'popper', x: 6.1, centerY: 0.74, z: 2.3, yaw: 1.15, paint: 'white', size: 0.34 },
  { kind: 'gong', x: -7.2, centerY: 1.92, z: -8.2, yaw: 0.08, paint: 'white', size: 0.25 },
  { kind: 'torso', x: -12.25, centerY: 1.36, z: -6.0, yaw: Math.PI / 2, paint: 'yellow', size: 0.46 },
  { kind: 'popper', x: 0.9, centerY: 0.75, z: -8.8, yaw: 0.0, paint: 'yellow', size: 0.34 },
  { kind: 'torso', x: -2.6, centerY: 1.35, z: -5.2, yaw: Math.PI / 2, paint: 'white', size: 0.44 },
  { kind: 'gong', x: 8.8, centerY: 2.0, z: -7.0, yaw: 0.1, paint: 'yellow', size: 0.23 },
  { kind: 'torso', x: 12.25, centerY: 1.35, z: -8.6, yaw: -Math.PI / 2, paint: 'white', size: 0.48 },
  // Deep range hall (north extension, 34 x 16 m).
  { kind: 'popper', x: -8.8, centerY: 0.76, z: -16.2, yaw: 0.12, paint: 'white', size: 0.34 },
  { kind: 'popper', x: 8.9, centerY: 0.76, z: -15.8, yaw: -0.15, paint: 'yellow', size: 0.34 },
  { kind: 'popper', x: 0.3, centerY: 0.76, z: -18.4, yaw: 0.05, paint: 'yellow', size: 0.34 },
  { kind: 'gong', x: -4.4, centerY: 2.08, z: -19.6, yaw: 0.05, paint: 'yellow', size: 0.25 },
  { kind: 'gong', x: 4.5, centerY: 1.95, z: -21.2, yaw: -0.08, paint: 'white', size: 0.23 },
  { kind: 'gong', x: 0.0, centerY: 2.05, z: -24.8, yaw: 0.0, paint: 'yellow', size: 0.21 },
  { kind: 'torso', x: -9.2, centerY: 1.4, z: -21.6, yaw: 0.14, paint: 'white', size: 0.46 },
  { kind: 'torso', x: 9.0, centerY: 1.38, z: -22.6, yaw: -0.16, paint: 'yellow', size: 0.46 },
];

function createStencilTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(18,18,18,0.86)';
  ctx.fillStyle = 'rgba(18,18,18,0.86)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(64, 64, 35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(64, 64, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 4;
  for (const [x1, y1, x2, y2] of [
    [64, 12, 64, 36],
    [64, 92, 64, 116],
    [12, 64, 36, 64],
    [92, 64, 116, 64],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('STEEL', 64, 121);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createResetLabelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0f1210';
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = '#d8a927';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 88);
  ctx.fillStyle = '#e8d48c';
  ctx.font = 'bold 46px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RANGE RESET', 256, 45);
  ctx.fillStyle = '#b7c2b9';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('PRESS  [ X ]  OR  SHOOT BUTTON', 256, 78);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function segmentMesh(a: THREE.Vector3, b: THREE.Vector3, radius: number, material: THREE.Material): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const length = Math.max(0.002, dir.length());
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 8), material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.multiplyScalar(1 / length));
  return mesh;
}

/**
 * Steel target field: physical pendulums, spring-hinged torso plates and
 * latch-style knock-down poppers, plus a glowing reset console at the entry.
 */
export class TargetRange {
  readonly group = new THREE.Group();
  readonly resetSwitch = new THREE.Group();
  readonly resetSwitchPosition = new THREE.Vector3(2.62, 0, 8.18);
  readonly buttonWorldPosition = new THREE.Vector3();
  readonly targets: TargetRuntime[] = [];

  private readonly targetsById = new Map<number, TargetRuntime>();
  private readonly leadMaterial: THREE.MeshStandardMaterial;
  private readonly stencilMaterial: THREE.MeshStandardMaterial;
  private readonly splashGeometry = new THREE.PlaneGeometry(1, 1);
  private readonly stencilGeometry = new THREE.PlaneGeometry(1, 1);

  private buttonMesh!: THREE.Mesh;
  private buttonMaterial!: THREE.MeshStandardMaterial;
  private buttonRingMaterial!: THREE.MeshStandardMaterial;
  private resetLight!: THREE.PointLight;
  private resetMask = 0;
  private visibleMask = -1;
  private readonly buttonPress = new Spring(0, 380, 24, 1);
  private resetPulse = 0;
  private readonly labelTexture: THREE.CanvasTexture;
  private hitCountTotal = 0;

  /** Props the player cannot walk through: minX, maxX, minZ, maxZ, height. */
  readonly solids: [number, number, number, number, number][] = [];

  constructor(scene: THREE.Scene, environment: THREE.Texture | null, anisotropy: number, dummies: DummyModels) {
    this.group.name = 'steel_target_range';
    scene.add(this.group);

    this.leadMaterial = new THREE.MeshStandardMaterial({
      map: createLeadSplatterTexture(128),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
      roughness: 0.72,
      metalness: 0.18,
      side: THREE.DoubleSide,
      alphaTest: 0.008,
    });
    this.stencilMaterial = new THREE.MeshStandardMaterial({
      map: createStencilTexture(),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      roughness: 0.82,
      metalness: 0.1,
      side: THREE.DoubleSide,
      alphaTest: 0.04,
    });
    this.labelTexture = createResetLabelTexture();

    TARGET_SPECS.forEach((spec, index) => {
      this.targets.push(this.buildTarget(index, spec, environment, anisotropy));
    });

    for (const name of Object.keys(DUMMY_SPOTS) as DummyName[]) this.buildDummy(name, dummies);

    this.buildResetSwitch(scene, environment);
    this.buttonMesh.getWorldPosition(this.buttonWorldPosition);
  }

  private buildDummy(name: DummyName, models: DummyModels): void {
    const [x, z, yaw] = DUMMY_SPOTS[name];
    const { model, body: rigged } = models[name];
    const id = this.targets.length;
    const root = new THREE.Group();
    root.name = `dummy_${name}`;
    root.position.set(x, 0, z);
    const body = new THREE.Group();
    body.userData.targetId = id;
    model.rotation.y = yaw;
    body.add(model);
    root.add(body);
    this.group.add(root);
    const prop = name === 'imposter';
    if (prop) this.solids.push([x - 0.33, x + 0.33, z - 0.36, z + 0.36, 0.95]);
    const runtime: TargetRuntime = {
      id, label: name.toUpperCase(), kind: 'dummy', root, plateGroup: body, facingGroup: root,
      spec: { kind: 'dummy', x, centerY: 1, z, yaw, paint: 'white', size: 0.4 },
      plateHalfThickness: 0, halfWidth: 0.4, halfHeight: 0.9, isRound: false,
      tilt: { spring: new Spring(0, 60, 9, 1), axis: new THREE.Vector3(1, 0, 0), health: prop ? Infinity : DUMMY_HEALTH, model, body: rigged },
      knocked: false, marks: [], hitCount: 0, pitchScale: 1, zoneMask: zoneMaskAt(x, z),
    };
    this.targets.push(runtime);
    this.targetsById.set(id, runtime);
  }

  /** Dummies rock on their feet and go down along the shot. */
  private hitDummy(target: TargetRuntime, point: THREE.Vector3, normal: THREE.Vector3, direction: THREE.Vector3, energy: number): TargetHitResult {
    const tilt = target.tilt!;
    const body = target.plateGroup;
    const mark = new THREE.Mesh(this.splashGeometry, this.leadMaterial);
    mark.scale.setScalar(0.045);
    mark.position.copy(point).addScaledVector(normal, 0.006);
    mark.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    mark.raycast = () => undefined;
    mark.renderOrder = 2;
    this.group.add(mark);
    (tilt.body?.boneAt(point) ?? tilt.model).attach(mark);
    target.marks.push(mark);
    if (target.marks.length > 24) target.marks.shift()!.removeFromParent();

    let knockedNow = false;
    if (!target.knocked) {
      if (Number.isFinite(tilt.health)) {
        tilt.axis.set(direction.z, 0, -direction.x).normalize();
        const height = body.worldToLocal(point.clone()).y;
        tilt.health -= energy * (height > HEAD_HEIGHT ? 3 : 1);
        if (tilt.health <= 0) {
          target.knocked = knockedNow = true;
          tilt.spring.configure(11, 3.4, 1);
          tilt.spring.target = Math.PI / 2 - 0.09;
        }
        tilt.spring.impulse(knockedNow ? 1.6 : 0.5 * energy);
      }
    }
    return { kind: 'dummy', pitchScale: 1, knockedNow, label: target.label };
  }

  private buildTarget(id: number, spec: TargetSpec, environment: THREE.Texture | null, anisotropy: number): TargetRuntime {
    const label = `${spec.kind.toUpperCase()}-${String(id + 1).padStart(2, '0')}`;
    const root = new THREE.Group();
    root.name = `target_${label}`;
    root.position.set(spec.x, 0, spec.z);
    root.rotation.y = spec.yaw;
    this.group.add(root);

    const paintTextures = getPlateTextures(spec.paint, 1, 1, anisotropy);
    const paintMaterial = new THREE.MeshStandardMaterial({
      map: paintTextures.map,
      normalMap: paintTextures.normalMap,
      roughnessMap: paintTextures.roughnessMap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.92,
      metalness: 0.3,
      envMap: environment,
      envMapIntensity: 0.35,
    });
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: 0x303438,
      roughness: 0.42,
      metalness: 0.86,
      envMap: environment,
      envMapIntensity: 0.6,
    });
    const chainMaterial = new THREE.MeshStandardMaterial({
      color: 0x1c1f22,
      roughness: 0.55,
      metalness: 0.8,
      envMap: environment,
      envMapIntensity: 0.5,
    });
    const rubberMaterial = new THREE.MeshStandardMaterial({ color: 0x151617, roughness: 0.9, metalness: 0.02 });
    const hazardMaterial = new THREE.MeshStandardMaterial({ color: 0xc09a22, roughness: 0.6, metalness: 0.3 });

    let plateGroup: THREE.Group;
    let facingGroup: THREE.Group;
    let halfThickness: number;
    let halfWidth: number;
    let halfHeight: number;
    let isRound = false;
    let swing: THREE.Group | undefined;
    let swingX: Spring | undefined;
    let swingZ: Spring | undefined;
    let popperSpring: Spring | undefined;

    const addFaceStencil = (parent: THREE.Object3D, zOffset: number, size: number): void => {
      const plate = new THREE.Mesh(this.stencilGeometry, this.stencilMaterial);
      plate.scale.set(size, size, 1);
      plate.position.z = zOffset;
      plate.raycast = () => undefined;
      parent.add(plate);
    };

    if (spec.kind === 'gong') {
      const radius = spec.size;
      const thickness = 0.028;
      const chainLength = CEILING_PIVOT_Y - spec.centerY;
      root.position.set(spec.x, CEILING_PIVOT_Y, spec.z);
      facingGroup = root;
      swing = new THREE.Group();
      swing.name = 'gong_swing';
      root.add(swing);
      swingX = new Spring(0, 30, 1.65, 1);
      swingZ = new Spring(0, 26, 1.55, 1);

      // Static ceiling mount.
      const mount = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.055, 0.3, 2, 0.012), steelMaterial);
      mount.position.set(0, 0.045, 0);
      root.add(mount);
      const eye = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.014, 10, 20), steelMaterial);
      eye.position.set(0, 0.0, 0);
      root.add(eye);

      plateGroup = new THREE.Group();
      plateGroup.name = 'gong_plate';
      plateGroup.userData.targetId = id;
      plateGroup.position.set(0, -chainLength, 0);
      swing.add(plateGroup);

      const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, thickness, 44), steelMaterial);
      body.rotation.x = Math.PI / 2;
      body.castShadow = true;
      plateGroup.add(body);

      const front = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.985, 44), paintMaterial);
      front.position.z = thickness / 2 + 0.0008;
      front.castShadow = true;
      plateGroup.add(front);
      const back = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.985, 44), paintMaterial);
      back.position.z = -thickness / 2 - 0.0008;
      back.rotation.y = Math.PI;
      plateGroup.add(back);

      // Weld seam ring around the rim.
      const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.009, 8, 44), steelMaterial);
      rim.position.z = thickness / 2 + 0.001;
      plateGroup.add(rim);

      // Hanging chains: V-split from the ceiling eye to the plate's top lug.
      for (const side of [-1, 1]) {
        const top = new THREE.Vector3(side * 0.035, -0.02, 0);
        const bottom = new THREE.Vector3(side * radius * 0.34, -chainLength + radius + 0.06, 0);
        const chain = segmentMesh(top, bottom, 0.0085, chainMaterial);
        swing.add(chain);
        // Alternating chain links give a readable silhouette up close.
        for (let i = 1; i <= 9; i++) {
          const t = i / 10;
          const link = new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.0045, 6, 10), chainMaterial);
          link.position.lerpVectors(top, bottom, t);
          link.rotation.y = i % 2 === 0 ? Math.PI / 2 : 0;
          link.rotation.x = 0.3;
          swing.add(link);
        }
      }
      const drop = segmentMesh(new THREE.Vector3(0, -chainLength + radius + 0.015, 0), new THREE.Vector3(0, -chainLength + radius + 0.13, 0), 0.011, chainMaterial);
      swing.add(drop);
      const topLug = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.06, 0.05, 2, 0.012), steelMaterial);
      topLug.position.set(0, -chainLength + radius + 0.035, 0);
      plateGroup.add(topLug);
      topLug.position.set(0, radius + 0.035, 0);

      addFaceStencil(plateGroup, thickness / 2 + 0.0025, Math.min(0.2, radius * 0.9));
      halfThickness = thickness / 2;
      halfWidth = radius;
      halfHeight = radius;
      isRound = true;
      root.position.y = CEILING_PIVOT_Y;
      swingX.snap(0);
      swingZ.snap(0);
    } else if (spec.kind === 'torso') {
      const width = spec.size;
      const height = width * 1.38;
      const thickness = 0.022;
      root.position.set(spec.x, 0, spec.z);
      facingGroup = root;

      // Static weighted base with hazard corner pads.
      const base = new THREE.Mesh(new RoundedBoxGeometry(width + 0.2, 0.045, 0.44, 2, 0.015), steelMaterial);
      base.position.y = 0.0225;
      root.add(base);
      for (const side of [-1, 1]) {
        const pad = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.055, 0.44, 2, 0.012), hazardMaterial);
        pad.position.set(side * (width / 2 + 0.04), 0.03, 0);
        root.add(pad);
      }

      swing = new THREE.Group();
      swing.name = 'torso_sway';
      swing.position.y = 0.045;
      root.add(swing);
      swingX = new Spring(0, 72, 4.2, 1);
      swingZ = new Spring(0, 64, 4.2, 1);

      const plateCenterLocal = spec.centerY - swing.position.y;
      const postTop = plateCenterLocal - height * 0.42;
      const post = new THREE.Mesh(new RoundedBoxGeometry(0.065, postTop + 0.05, 0.065, 2, 0.014), steelMaterial);
      post.position.set(0, postTop / 2, 0);
      post.castShadow = true;
      swing.add(post);
      for (const side of [-1, 1]) {
        const gusset = segmentMesh(new THREE.Vector3(side * (width * 0.34), 0.02, 0), new THREE.Vector3(side * 0.02, 0.34, 0), 0.018, steelMaterial);
        root.add(gusset);
      }

      plateGroup = new THREE.Group();
      plateGroup.name = 'torso_plate';
      plateGroup.position.set(0, plateCenterLocal, 0);
      plateGroup.userData.targetId = id;
      swing.add(plateGroup);

      const body = new THREE.Mesh(new RoundedBoxGeometry(width, height, thickness, 3, 0.035), steelMaterial);
      body.castShadow = true;
      plateGroup.add(body);
      const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.965, height * 0.965), paintMaterial);
      frontFace.position.z = thickness / 2 + 0.001;
      frontFace.castShadow = true;
      plateGroup.add(frontFace);
      const backFace = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.965, height * 0.965), paintMaterial);
      backFace.position.z = -thickness / 2 - 0.001;
      backFace.rotation.y = Math.PI;
      plateGroup.add(backFace);
      for (const side of [-1, 1]) {
        for (const ys of [-1, 1]) {
          const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 10), steelMaterial);
          bolt.rotation.x = Math.PI / 2;
          bolt.position.set(side * width * 0.41, ys * height * 0.425, thickness / 2 + 0.006);
          plateGroup.add(bolt);
        }
      }
      addFaceStencil(plateGroup, thickness / 2 + 0.0028, Math.min(0.23, width * 0.48));
      halfThickness = thickness / 2;
      halfWidth = width / 2;
      halfHeight = height / 2;
      swingX.snap(0);
      swingZ.snap(0);
    } else {
      const width = spec.size;
      const height = width * 1.64;
      const thickness = 0.022;
      root.position.set(spec.x, 0, spec.z);
      facingGroup = root;

      const base = new THREE.Mesh(new RoundedBoxGeometry(width + 0.16, 0.035, 0.42, 2, 0.012), steelMaterial);
      base.position.y = 0.0175;
      root.add(base);
      const hazardStrip = new THREE.Mesh(new THREE.BoxGeometry(width + 0.18, 0.022, 0.03), hazardMaterial);
      hazardStrip.position.set(0, 0.032, 0.205);
      root.add(hazardStrip);
      const stopBlock = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.06, 0.07, 2, 0.018), rubberMaterial);
      stopBlock.position.set(0, 0.065, -0.19);
      root.add(stopBlock);

      const hingeY = 0.115;
      const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, width * 0.76, 16), steelMaterial);
      axle.rotation.z = Math.PI / 2;
      axle.position.set(0, hingeY, 0);
      root.add(axle);
      for (const side of [-1, 1]) {
        const cheek = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.13, 0.14, 2, 0.012), steelMaterial);
        cheek.position.set(side * (width * 0.37), 0.08, 0);
        cheek.castShadow = true;
        root.add(cheek);
      }

      swing = new THREE.Group();
      swing.name = 'popper_hinge';
      swing.position.set(0, hingeY, 0);
      root.add(swing);
      popperSpring = new Spring(0, 26, 5.8, 1);

      const plateCenterLocal = spec.centerY - hingeY;
      const armLength = Math.max(0.1, plateCenterLocal - height / 2 + 0.07);
      const arm = new THREE.Mesh(new RoundedBoxGeometry(0.062, armLength, 0.032, 2, 0.01), steelMaterial);
      arm.position.set(0, armLength / 2 - 0.02, 0);
      arm.castShadow = true;
      swing.add(arm);
      const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 16), steelMaterial);
      boss.rotation.z = Math.PI / 2;
      boss.position.set(0, 0, 0);
      swing.add(boss);

      plateGroup = new THREE.Group();
      plateGroup.name = 'popper_plate';
      plateGroup.position.set(0, plateCenterLocal, 0);
      plateGroup.userData.targetId = id;
      swing.add(plateGroup);

      const body = new THREE.Mesh(new RoundedBoxGeometry(width, height, thickness, 3, 0.028), steelMaterial);
      body.castShadow = true;
      plateGroup.add(body);
      const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.955, height * 0.96), paintMaterial);
      frontFace.position.z = thickness / 2 + 0.001;
      frontFace.castShadow = true;
      plateGroup.add(frontFace);
      const backFace = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.955, height * 0.96), paintMaterial);
      backFace.position.z = -thickness / 2 - 0.001;
      backFace.rotation.y = Math.PI;
      plateGroup.add(backFace);
      // Lower hinge reinforcement plate on the popper.
      const brace = new THREE.Mesh(new RoundedBoxGeometry(width * 0.62, 0.09, thickness + 0.006, 2, 0.012), steelMaterial);
      brace.position.set(0, -height / 2 + 0.055, 0);
      plateGroup.add(brace);
      addFaceStencil(plateGroup, thickness / 2 + 0.0028, Math.min(0.2, width * 0.58));
      halfThickness = thickness / 2;
      halfWidth = width / 2;
      halfHeight = height / 2;
      popperSpring.snap(0);
    }

    const runtime: TargetRuntime = {
      id,
      label,
      spec,
      kind: spec.kind,
      root,
      plateGroup,
      facingGroup,
      plateHalfThickness: halfThickness,
      halfWidth,
      halfHeight,
      isRound,
      swing,
      swingX,
      swingZ,
      popperSpring,
      knocked: false,
      marks: [],
      hitCount: 0,
      pitchScale: spec.kind === 'gong' ? THREE.MathUtils.clamp(0.235 / spec.size, 0.82, 1.2) : 1 + (id % 5) * 0.035 - 0.06,
      zoneMask: zoneMaskAt(spec.x, spec.z),
    };
    batchSiblings(root);
    this.targetsById.set(id, runtime);
    return runtime;
  }

  private buildResetSwitch(scene: THREE.Scene, environment: THREE.Texture | null): void {
    const root = this.resetSwitch;
    root.name = 'range_reset_switch';
    root.position.copy(this.resetSwitchPosition);
    root.rotation.y = -0.55;
    this.group.add(root);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x2c342f,
      roughness: 0.55,
      metalness: 0.6,
      envMap: environment,
      envMapIntensity: 0.5,
    });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x111413, roughness: 0.5, metalness: 0.55, envMap: environment, envMapIntensity: 0.4 });
    const hazardMat = new THREE.MeshStandardMaterial({ color: 0xc09a22, roughness: 0.55, metalness: 0.35 });

    const foot = new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.055, 0.42, 2, 0.018), darkMat);
    foot.position.y = 0.0275;
    foot.castShadow = true;
    root.add(foot);
    const column = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.92, 0.26, 3, 0.03), bodyMat);
    column.position.y = 0.51;
    column.castShadow = true;
    root.add(column);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.405, 0.05, 0.265), hazardMat);
    stripe.position.y = 0.33;
    root.add(stripe);
    const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.92, 10), darkMat);
    conduit.position.set(-0.235, 0.5, -0.03);
    root.add(conduit);

    // Sloped control head facing back toward the spawn point.
    const consoleGroup = new THREE.Group();
    consoleGroup.name = 'reset_console';
    consoleGroup.position.set(0, 1.06, 0.06);
    consoleGroup.rotation.x = -0.72;
    root.add(consoleGroup);

    const panel = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.37, 0.075, 3, 0.022), bodyMat);
    panel.castShadow = true;
    consoleGroup.add(panel);

    this.buttonRingMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a2a20,
      emissive: 0x32ff95,
      emissiveIntensity: 1.6,
      roughness: 0.35,
      metalness: 0.4,
    });
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.019, 12, 36), this.buttonRingMaterial);
    bezel.position.set(0, -0.015, 0.043);
    consoleGroup.add(bezel);
    const bezelBase = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.025, 32), darkMat);
    bezelBase.rotation.x = Math.PI / 2;
    bezelBase.position.set(0, -0.015, 0.04);
    consoleGroup.add(bezelBase);

    this.buttonMaterial = new THREE.MeshStandardMaterial({
      color: 0x0f3b25,
      emissive: 0x39ff9c,
      emissiveIntensity: 2.2,
      roughness: 0.28,
      metalness: 0.2,
    });
    this.buttonMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.083, 0.092, 0.058, 32), this.buttonMaterial);
    this.buttonMesh.rotation.x = Math.PI / 2;
    this.buttonMesh.position.set(0, -0.015, 0.068);
    this.buttonMesh.userData.resetButton = true;
    this.buttonMesh.castShadow = true;
    consoleGroup.add(this.buttonMesh);

    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.079),
      new THREE.MeshBasicMaterial({ map: this.labelTexture, toneMapped: false }),
    );
    label.position.set(0, 0.127, 0.039);
    consoleGroup.add(label);
    label.raycast = () => undefined;

    this.resetLight = new THREE.PointLight(0x46ffa2, 0.7, 2.2, 2);
    this.resetLight.position.set(0, 1.12, 0.3);
    root.add(this.resetLight);

    // Ensure world positions are valid before the first frame.
    scene.updateMatrixWorld(true);
    // Kept outside the culled console: hiding a light recompiles every shader.
    scene.attach(this.resetLight);
    consoleGroup.updateWorldMatrix(true, true);
    this.buttonMesh.getWorldPosition(this.buttonWorldPosition);
    this.resetMask = zoneMaskAt(this.resetSwitchPosition.x, this.resetSwitchPosition.z);
  }

  /** Zone culling: hide plates and the reset console outside the visible zone set. */
  setVisibilityMask(mask: number): void {
    if (mask === this.visibleMask) return;
    this.visibleMask = mask;
    for (const t of this.targets) {
      const vis = (t.zoneMask & mask) !== 0;
      if (t.root.visible !== vis) t.root.visible = vis;
    }
    const resetVis = (this.resetMask & mask) !== 0;
    if (this.resetSwitch.visible !== resetVis) this.resetSwitch.visible = resetVis;
  }

  update(dt: number, elapsed: number): void {
    const stepDt = Math.min(dt, 0.05);
    for (const target of this.targets) {
      if (target.kind === 'gong' && target.swing && target.swingX && target.swingZ) {
        target.swingX.step(stepDt, 0);
        target.swingZ.step(stepDt, 0);
        target.swing.rotation.x = THREE.MathUtils.clamp(target.swingX.value, -1.15, 1.15);
        target.swing.rotation.z = THREE.MathUtils.clamp(target.swingZ.value, -1.15, 1.15);
      } else if (target.kind === 'torso' && target.swing && target.swingX && target.swingZ) {
        target.swingX.step(stepDt, 0);
        target.swingZ.step(stepDt, 0);
        target.swing.rotation.x = THREE.MathUtils.clamp(target.swingX.value, -0.3, 0.3);
        target.swing.rotation.z = THREE.MathUtils.clamp(target.swingZ.value, -0.3, 0.3);
      } else if (target.kind === 'popper' && target.swing && target.popperSpring) {
        target.popperSpring.step(stepDt);
        target.swing.rotation.x = THREE.MathUtils.clamp(target.popperSpring.value, -1.36, 0.08);
      } else if (target.tilt) {
        const { spring, axis } = target.tilt;
        spring.step(stepDt);
        const angle = THREE.MathUtils.clamp(spring.value, -0.3, Math.PI / 2 - 0.06);
        target.plateGroup.quaternion.setFromAxisAngle(axis, angle);
        // Lying flat, the back rests on the floor instead of sinking into it.
        target.plateGroup.position.y = Math.max(0, Math.sin(angle)) * 0.12;
      }
    }

    this.resetPulse = Math.max(0, this.resetPulse - stepDt * 1.5);
    this.buttonPress.step(stepDt, 0);
    const pulse = 1.6 + this.resetPulse * 5.5 + Math.sin(elapsed * 2.8) * 0.35;
    this.buttonMaterial.emissiveIntensity = 1.8 + pulse * 0.7;
    this.buttonRingMaterial.emissiveIntensity = 1.2 + this.resetPulse * 4 + Math.sin(elapsed * 2.8 + 0.6) * 0.28;
    this.resetLight.intensity = 0.65 + this.resetPulse * 2.4 + Math.sin(elapsed * 2.8) * 0.18;
    this.buttonMesh.position.z = 0.068 - Math.min(0.024, this.buttonPress.value * 0.014);
  }

  /**
   * Resolve any descendant mesh to its owning target index. Returns null for
   * scenery (chain, mount, stands' static parts are outside plate groups).
   */
  resolveTargetId(object: THREE.Object3D | null): number | null {
    let current: THREE.Object3D | null = object;
    while (current) {
      const id = current.userData.targetId;
      if (typeof id === 'number') return id;
      current = current.parent;
    }
    return null;
  }

  isResetObject(object: THREE.Object3D | null): boolean {
    let current: THREE.Object3D | null = object;
    while (current) {
      if (current.userData.resetButton === true) return true;
      current = current.parent;
    }
    return false;
  }

  /** The lead splash mark, for building its shader at boot. */
  markSample(): THREE.Mesh {
    return new THREE.Mesh(this.splashGeometry, this.leadMaterial);
  }

  /** Objects handed to the Ballistics raycaster (plus world solids). */
  getHitMeshes(): THREE.Object3D[] {
    return [...this.targets.map((t) => t.plateGroup), this.buttonMesh];
  }

  /** Only High pays for the console's green glow light; the emissive LEDs stay. */
  setQuality(mode: 'high' | 'balanced' | 'potato'): void {
    this.resetLight.visible = mode === 'high';
  }

  /** Register a steel impact: splatter, physical reaction + audio metadata. */
  hit(
    targetId: number,
    worldPoint: THREE.Vector3,
    worldNormal: THREE.Vector3,
    worldDirection: THREE.Vector3,
    energyScale = 1,
  ): TargetHitResult | null {
    const target = this.targetsById.get(targetId);
    if (!target) return null;
    this.hitCountTotal += 1;
    target.hitCount += 1;

    if (target.tilt) return this.hitDummy(target, worldPoint, worldNormal, worldDirection, energyScale);

    // Local hit coordinates on the plate group for splatter placement.
    const localPoint = target.plateGroup.worldToLocal(worldPoint.clone());
    const invFaceQuat = target.facingGroup.getWorldQuaternion(new THREE.Quaternion()).invert();
    const localDir = worldDirection.clone().applyQuaternion(invFaceQuat).normalize();
    const invPlateQuat = target.plateGroup.getWorldQuaternion(new THREE.Quaternion()).invert();
    const localNormal = worldNormal.clone().applyQuaternion(invPlateQuat).normalize();
    const facingSign = localNormal.z >= 0 ? 1 : -1;

    let markX = localPoint.x;
    let markY = localPoint.y;
    if (target.isRound) {
      const r = Math.hypot(markX, markY);
      const maxR = Math.max(0.02, target.halfWidth - 0.035);
      if (r > maxR) {
        const k = maxR / r;
        markX *= k;
        markY *= k;
      }
    } else {
      markX = THREE.MathUtils.clamp(markX, -target.halfWidth + 0.025, target.halfWidth - 0.025);
      markY = THREE.MathUtils.clamp(markY, -target.halfHeight + 0.03, target.halfHeight - 0.03);
    }

    const mark = new THREE.Mesh(this.splashGeometry, this.leadMaterial);
    const markSize = (target.kind === 'gong' ? 0.12 : 0.112) * (0.9 + Math.random() * 0.25);
    mark.scale.set(markSize, markSize, 1);
    mark.position.set(markX, markY, facingSign * (target.plateHalfThickness + 0.0052));
    mark.rotation.y = facingSign > 0 ? 0 : Math.PI;
    mark.rotation.z = Math.random() * Math.PI * 2;
    mark.raycast = () => undefined;
    mark.renderOrder = 2;
    target.plateGroup.add(mark);
    target.marks.push(mark);
    while (target.marks.length > 7) {
      const oldest = target.marks.shift();
      if (oldest) target.plateGroup.remove(oldest);
    }

    const speedFactor = (1 + Math.min(0.5, target.hitCount * 0.015)) * THREE.MathUtils.clamp(energyScale, 0.6, 1.35);
    let knockedNow = false;

    if (target.kind === 'gong' && target.swingX && target.swingZ) {
      // Pivot above plate: a forward bullet (-Z) yields positive X rotation.
      target.swingX.impulse(-localDir.z * (1.42 / Math.sqrt(Math.max(0.6, CEILING_PIVOT_Y - target.spec.centerY))) * speedFactor);
      target.swingZ.impulse(localDir.x * 0.92 * speedFactor);
    } else if (target.kind === 'torso' && target.swingX && target.swingZ) {
      // Pivot below plate: forward bullet tips the top backward (negative X).
      target.swingX.impulse(localDir.z * 1.22 * speedFactor);
      target.swingZ.impulse(-localDir.x * 0.82 * speedFactor);
    } else if (target.kind === 'popper' && target.popperSpring) {
      if (!target.knocked) {
        target.knocked = true;
        knockedNow = true;
        target.popperSpring.configure(14.5, 3.9, 1);
        target.popperSpring.target = -1.33;
        target.popperSpring.impulse(
          (-5.4 - Math.min(2.2, Math.abs(localDir.z) * 1.4)) * THREE.MathUtils.clamp(energyScale, 0.85, 1.12),
        );
      } else {
        target.popperSpring.impulse(-0.55);
      }
    }

    const kind = target.kind;
    return {
      kind,
      pitchScale: target.pitchScale * (1 + (Math.random() - 0.5) * 0.025),
      knockedNow,
      label: target.label,
    };
  }

  /** Press the physical console button (or shoot it): restores every plate. */
  resetAll(): void {
    this.resetPulse = 1;
    this.buttonPress.impulse(4.4);
    this.hitCountTotal = 0;
    for (const target of this.targets) {
      for (const mark of target.marks) mark.removeFromParent();
      target.marks.length = 0;
      target.hitCount = 0;
      if (target.tilt) {
        target.knocked = false;
        if (Number.isFinite(target.tilt.health)) target.tilt.health = DUMMY_HEALTH;
        target.tilt.spring.configure(27, 7, 1);
        target.tilt.spring.target = 0;
      } else if (target.kind === 'popper' && target.popperSpring) {
        const wasDown = target.knocked || Math.abs(target.popperSpring.value) > 0.08;
        target.knocked = false;
        target.popperSpring.configure(27, 5.2, 1);
        target.popperSpring.target = 0;
        if (wasDown) target.popperSpring.impulse(2.4);
      } else if (target.swingX && target.swingZ) {
        target.swingZ.impulse((Math.random() - 0.5) * 0.25);
        target.swingX.impulse((Math.random() - 0.5) * 0.18);
      }
    }
  }

  isNearResetSwitch(playerFeet: THREE.Vector3): boolean {
    const dx = playerFeet.x - this.resetSwitchPosition.x;
    const dz = playerFeet.z - this.resetSwitchPosition.z;
    return dx * dx + dz * dz < 2.15 * 2.15;
  }

  /** Reset button coordinates for the HUD prompt (recomputed live). */
  getButtonWorldPosition(out: THREE.Vector3): THREE.Vector3 {
    return this.buttonMesh.getWorldPosition(out);
  }

  get knockedCount(): number {
    return this.targets.reduce((count, t) => count + (t.knocked ? 1 : 0), 0);
  }

  get totalHits(): number {
    return this.hitCountTotal;
  }

  get targetCount(): number {
    return this.targets.length;
  }
}
