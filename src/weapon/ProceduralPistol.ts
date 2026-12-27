import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const PI = Math.PI;

export interface PistolAsset {
  /** Normalised gun group. Add under the weapon's gunPivot. */
  root: THREE.Group;
  slide: THREE.Mesh;
  magazine: THREE.Mesh;
  /** Normalised full magazine; the installed copy resets with each fresh spawn. */
  spareMagazine: THREE.Group;
  triggerPivot: THREE.Group;
  muzzle: THREE.Object3D;
  flashlightLens: THREE.Object3D;
  laserEmitter: THREE.Object3D;
  environment: THREE.Texture;
  /** Model-space pose of the gun inside weaponRoot: used to sync spare mags. */
  modelPose: { position: THREE.Vector3; quaternion: THREE.Quaternion; scale: number };
}

/** Clone the supplied pistol for the bench or another player, away from the one in hand. */
export function clonePistol(src: PistolAsset): PistolAsset {
  const root = src.root.clone(true);
  const find = <T extends THREE.Object3D>(name: string): T => root.getObjectByName(name) as T;
  return {
    ...src, root, slide: find('pistol_slide'), magazine: find('pistol_magazine'), triggerPivot: find('trigger_pivot'),
    muzzle: find('muzzle_anchor'), flashlightLens: find('flashlight_lens_anchor'), laserEmitter: find('laser_emitter_anchor'),
  };
}

interface RawPartMeshes {
  slide: THREE.Mesh;
  frame: THREE.Mesh;
  light: THREE.Mesh;
  lens: THREE.Mesh;
  magazine: THREE.Mesh;
}

function materialName(mesh: THREE.Mesh): string {
  const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  return material?.name ?? '';
}

function roundedBox(
  parent: THREE.Object3D,
  size: [number, number, number],
  position: [number, number, number],
  material: THREE.Material,
  radius = Math.min(size[0], size[1], size[2]) * 0.22,
  segments = 2,
): THREE.Mesh {
  const safeRadius = Math.max(0.0002, Math.min(radius, Math.min(size[0], size[1], size[2]) * 0.48));
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(size[0], size[1], size[2], segments, safeRadius), material);
  mesh.position.set(position[0], position[1], position[2]);
  parent.add(mesh);
  return mesh;
}

/**
 * Loads the supplied G17 Gen 5 + Olight GLB and uses only the model's own
 * geometry: frame, slide, factory iron sights, Olight weapon light and
 * magazines. The gun stays visually stock — no extra laser boxes, optics or
 * sights are attached. A functioning trigger is layered on top of the model
 * and the spare magazine mesh is exported for compatibility (reloads now
 * spawn a fresh pistol instead of swapping magazines in view).
 */
export async function loadPistol(renderer: THREE.WebGLRenderer, onProgress?: (fraction: number) => void): Promise<PistolAsset> {
  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const base = import.meta.env.BASE_URL || './';
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(`${base}models/g17.glb`, (event) => {
    if (onProgress && event.total > 0) onProgress(Math.min(1, event.loaded / event.total));
  });

  const rootScene = gltf.scene;
  rootScene.updateMatrixWorld(true);

  const parts: Partial<RawPartMeshes> = {};
  const magCandidates: THREE.Mesh[] = [];
  rootScene.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    const matName = materialName(child).toLowerCase();
    const meshName = child.name.toLowerCase();
    if (matName.includes('slide')) {
      parts.slide = child;
    } else if (matName.includes('frame')) {
      parts.frame = child;
    } else if (matName.includes('lens')) {
      parts.lens = child;
    } else if (matName.includes('olight')) {
      parts.light = child;
    } else if (matName.includes('mag_fde') || meshName.includes('mag_fde')) {
      const pos = new THREE.Vector3().setFromMatrixPosition(child.matrixWorld);
      const count = child.geometry.attributes.position?.count ?? 0;
      // The two "full" mags are high-poly; the display copy sits around z=-2.
      if (count > 12000 && pos.z > -1) magCandidates.push(child);
    }
  });

  if (!parts.slide || !parts.frame || !parts.light || !parts.lens) {
    throw new Error('Could not locate G17 frame/slide/Olight parts inside models/g17.glb');
  }
  const magazineSource = magCandidates[0];
  if (!magazineSource) {
    throw new Error('Could not locate the inserted full magazine inside models/g17.glb');
  }
  parts.magazine = magazineSource;
  const found = parts as RawPartMeshes;

  // Procedural studio environment, only assigned to weapon/arms materials so
  // it gives PBR glints without lifting the darkness of the killhouse.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const environment = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();

  // Tune the imported PBR materials.
  const tunedMaterials = new WeakSet<THREE.Material>();
  const tune = (mesh: THREE.Mesh, kind: 'frame' | 'slide' | 'light' | 'lens'): void => {
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const raw of mats) {
      if (tunedMaterials.has(raw)) continue;
      tunedMaterials.add(raw);
      if (!(raw instanceof THREE.MeshStandardMaterial)) continue;
      const mat = raw;
      for (const key of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'] as const) {
        const tex = mat[key];
        if (tex) tex.anisotropy = maxAnisotropy;
      }
      mat.envMap = environment;
      if (kind === 'frame') {
        mat.envMapIntensity = 0.4;
        mat.roughness = 1.0;
        mat.metalness = 0.92;
        if (mat.normalMap) mat.normalScale.set(1.25, 1.25);
      } else if (kind === 'slide') {
        mat.envMapIntensity = 0.8;
        mat.roughness = 1.8; // Scales the map: lamps in a row otherwise flare on the flat top.
        mat.metalness = 1.0;
        if (mat.normalMap) mat.normalScale.set(1.15, 1.15);
      } else if (kind === 'lens') {
        mat.envMapIntensity = 0.9;
        mat.roughness = 0.2;
        mat.metalness = 0.55;
        mat.emissive = new THREE.Color(0x9db7d6);
        mat.emissiveIntensity = 0.55;
        mat.color = new THREE.Color(0xa7b8c9);
      } else {
        mat.envMapIntensity = 0.85;
        mat.roughness = 0.95;
        mat.metalness = 0.85;
      }
      mat.needsUpdate = true;
    }
  };
  tune(found.frame, 'frame');
  tune(found.slide, 'slide');
  tune(found.light, 'light');
  tune(found.lens, 'lens');

  const magMaterial = new THREE.MeshStandardMaterial({
    name: 'killhouse_dark_mag',
    color: 0x24272a,
    roughness: 0.48,
    metalness: 0.62,
    envMap: environment,
    envMapIntensity: 0.85,
  });

  const cloneRaw = (source: THREE.Mesh, name: string, material?: THREE.Material): THREE.Mesh => {
    const mesh = new THREE.Mesh(source.geometry, material ?? (Array.isArray(source.material) ? source.material[0] : source.material));
    mesh.name = name;
    source.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // Inner model space == glTF world (centimetre-ish raw units, Y up, +Z muzzle).
  // Wrap in a normalising group: 0.1 scale, 180 deg yaw -> muzzle points -Z.
  const modelPose = {
    position: new THREE.Vector3(0, -0.06, -0.045),
    quaternion: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, PI, 0)),
    scale: 0.1,
  };
  const model = new THREE.Group();
  model.name = 'g17_normalized_model';
  model.scale.setScalar(modelPose.scale);
  model.quaternion.copy(modelPose.quaternion);
  model.position.copy(modelPose.position);

  const frame = cloneRaw(found.frame, 'pistol_frame');
  const slide = cloneRaw(found.slide, 'pistol_slide');
  const light = cloneRaw(found.light, 'pistol_olight');
  const lens = cloneRaw(found.lens, 'pistol_olight_lens');
  const magazine = cloneRaw(found.magazine, 'pistol_magazine', magMaterial);

  model.add(frame, slide, light, lens, magazine);
  // Matrices must be current before reading bounds in the model's frame (the
  // cloned meshes carry the glTF node transform that converts geometry-local
  // axes into the model's Y-up, +Z-muzzle frame).
  model.updateMatrixWorld(true);

  // -------------------------------------------------------------------------
  // Accessory material (trigger only; raw cm-scale coordinates).
  // -------------------------------------------------------------------------
  const triggerMat = new THREE.MeshStandardMaterial({
    color: 0x101112,
    roughness: 0.4,
    metalness: 0.75,
    envMap: environment,
    envMapIntensity: 0.7,
  });

  /** Axis-aligned bounds of a model child in the gun model's raw (cm) frame. */
  const modelBounds = (mesh: THREE.Mesh): THREE.Box3 => {
    mesh.geometry.computeBoundingBox();
    return mesh.geometry.boundingBox!.clone().applyMatrix4(mesh.matrix);
  };
  const slideBounds = modelBounds(slide);

  // --- Functional trigger ---------------------------------------------------
  const triggerPivot = new THREE.Group();
  triggerPivot.name = 'trigger_pivot';
  triggerPivot.position.set(0, 0.825, -0.165);
  const triggerBlade = roundedBox(triggerPivot, [0.06, 0.17, 0.05], [0, -0.085, 0], triggerMat, 0.016, 3);
  triggerBlade.rotation.x = -0.12;
  roundedBox(triggerPivot, [0.052, 0.065, 0.048], [0, -0.045, 0.03], triggerMat, 0.012, 2);
  model.add(triggerPivot);

  // --- Muzzle / light / laser anchors --------------------------------------
  const muzzle = new THREE.Object3D();
  muzzle.name = 'muzzle_anchor';
  muzzle.position.set(0, slideBounds.min.y + (slideBounds.max.y - slideBounds.min.y) * 0.48, slideBounds.max.z + 0.11);
  model.add(muzzle);

  const lensBounds = modelBounds(lens);
  const lensCenter = lensBounds.getCenter(new THREE.Vector3());
  const flashlightLens = new THREE.Object3D();
  flashlightLens.name = 'flashlight_lens_anchor';
  flashlightLens.position.set(lensCenter.x, lensCenter.y, lensBounds.max.z + 0.02);
  model.add(flashlightLens);

  // No visible laser hardware is attached to the gun; the aiming laser emits
  // from the top-right corner of the Olight bezel so the beam still lines up
  // with the muzzle side of the frame.
  const laserEmitter = new THREE.Object3D();
  laserEmitter.name = 'laser_emitter_anchor';
  laserEmitter.position.set(0.06, lensBounds.max.y + 0.03, lensBounds.max.z + 0.03);
  model.add(laserEmitter);

  // Spare magazine with the same model-space wrapper as the gun, so placing
  // it at origin inside its holder makes it sit flush in the magwell.
  const spareMagazine = new THREE.Group();
  spareMagazine.name = 'spare_magazine_holder';
  const spareInner = new THREE.Group();
  spareInner.scale.setScalar(modelPose.scale);
  spareInner.quaternion.copy(modelPose.quaternion);
  spareInner.position.copy(modelPose.position);
  spareInner.add(cloneRaw(found.magazine, 'spare_magazine', magMaterial));
  spareMagazine.add(spareInner);
  spareMagazine.visible = false;

  return {
    root: model,
    slide,
    magazine,
    spareMagazine,
    triggerPivot,
    muzzle,
    flashlightLens,
    laserEmitter,
    environment,
    modelPose,
  };
}

// ===========================================================================
// Rigged first-person arm (supplied GLB: rigged FPS arm with finger bones).
// The GLB carries a full two-arm rig; only the strong (right) arm is kept:
// the support-side triangles are stripped from both skinned meshes at load,
// so the pistol is held one-handed. The rig is mounted under the weapon root
// so the hand stays welded to the grip through sway, recoil, ADS and the
// reload drop. The supplied bind pose is open, so pose() runs an analytic
// two-bone solve for the strong arm onto the grip, orients the palm and curls
// the fingers around the frame.
// ===========================================================================

// Rig root offset in arm-mount space. The rig hangs behind and below the gun
// so the shoulder stays outside the camera frustum in both hip carry and ADS
// while the elbow bends naturally toward the bottom of frame.
const ARM_ROOT_POSITION = new THREE.Vector3(0.0, -1.33, 0.3);
const ARM_CHAIN_R = ['Arm_1R_021', 'Arm_2R_022', 'Hand_1R_023'] as const;
const ARM_CHAIN_L = ['Arm_1L_02', 'Arm_2L_03', 'Hand_1L_04'] as const;
// Shoulders belong to the body, so they are fixed to the camera and the arms
// bend as the gun moves. Behind the lens, where the open sleeve ends stay hidden.
const SHOULDER_R = new THREE.Vector3(0.2, -0.16, 0.26);
const SHOULDER_L = new THREE.Vector3(-0.2, -0.18, 0.2);
/** Behind a long gun the body turns side on, support shoulder forward. */
const SHOULDER_L_LONG = new THREE.Vector3(-0.17, -0.27, 0.07);
// Which way each elbow hangs, camera frame.
const ELBOW_R = new THREE.Vector3(0.45, -1, 0.1);
const ELBOW_L = new THREE.Vector3(-0.6, -1, 0.1);
/** Closest the wrist may come to the shoulder: about a right angle at the elbow. */
const MIN_REACH = 0.42;
/** The upper arm is mostly out of frame, so it may stretch this much to reach. */
const MAX_STRETCH = 1.5;
// Support hand wraps: where the fingers point and where the palm faces (gun
// frame, -Z forward), then curl per joint in radians.
const SUPPORT_GRIP = {
  under: { fwd: new THREE.Vector3(0.74, 0.1, -0.66), palm: new THREE.Vector3(0.12, 1, 0), curl: [1.35, 1.5, 0.9], thumb: new THREE.Vector3(-0.1, 0.6, -0.8) },
  vertical: { fwd: new THREE.Vector3(0.1, 0.05, -1), palm: new THREE.Vector3(1, 0, -0.1), curl: [1.0, 1.25, 0.8], thumb: new THREE.Vector3(0.75, 0.1, -0.6) },
  // Pistol: palm on the open grip panel, fingers wrapped over the strong hand's.
  cup: { fwd: new THREE.Vector3(0.12, -0.3, -0.94), palm: new THREE.Vector3(0.98, 0.05, 0.12), curl: [1.2, 1.15, 0.4], thumb: new THREE.Vector3(0.12, 0.1, -1) },
  // Reload holds: round a magazine, palm flat on the receiver.
  mag: { fwd: new THREE.Vector3(0.35, 0.3, -0.85), palm: new THREE.Vector3(0.95, 0.25, 0.2), curl: [0.75, 1.0, 0.6], thumb: new THREE.Vector3(0.3, 0.75, -0.5) },
  slap: { fwd: new THREE.Vector3(0.05, 0.75, -0.65), palm: new THREE.Vector3(1, -0.1, 0.05), curl: [0.12, 0.22, 0.18], thumb: new THREE.Vector3(0.1, 0.95, 0.2) },
  // Over the top of the receiver, palm down: a bolt handle, or a clip.
  press: { fwd: new THREE.Vector3(0.82, -0.25, -0.5), palm: new THREE.Vector3(-0.1, -1, 0.1), curl: [0.45, 0.8, 0.5], thumb: new THREE.Vector3(0.3, -0.35, -0.85) },
} as const;
/** `last` is wherever the hand was when keepPose() was called. */
export type SupportGrip = keyof typeof SUPPORT_GRIP | 'last';

/** What the hands close on: a box with rounded corners, weapon-root metres. */
export interface HoldShape {
  center: THREE.Vector3;
  half: THREE.Vector3;
  round: number;
}
/** How the strong hand sits: tipped back by `pitch` and under by `roll` round the trigger for a straight stock, then moved by `shift`. */
export interface StrongHold {
  pitch: number;
  roll: number;
  shift: THREE.Vector3;
}
const PISTOL_GRIP: StrongHold = { pitch: 0, roll: 0, shift: new THREE.Vector3() };
const TRIGGER_KNUCKLE = new THREE.Vector3(0.02, 0.012, -0.01);
/** Finger thickness round the joints, and the palm's in front of the hand bones. */
const FINGER_RADIUS = 0.0065;
const PALM_DEPTH = 0.022;

function shapeDistance(p: THREE.Vector3, s: HoldShape): number {
  const x = Math.abs(p.x - s.center.x) - s.half.x + s.round;
  const y = Math.abs(p.y - s.center.y) - s.half.y + s.round;
  const z = Math.abs(p.z - s.center.z) - s.half.z + s.round;
  return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - s.round;
}
interface GripPose {
  quat: THREE.Quaternion;
  fwd: THREE.Vector3;
  palm: THREE.Vector3;
  fingers: Array<{ bone: THREE.Bone; quat: THREE.Quaternion }>;
}

// Strong-hand grip wrist target in gun space: the hand follows the gun through
// sway, ADS, recoil and the reload drop.
export const ARM_GRIP_WRIST_R = new THREE.Vector3(0.012, -0.026, 0.09);
// Strong palm orientation rolled -0.40 rad onto the right grip panel so the
// knuckles line up with the grip and the index finger lines up with the trigger.
const ARM_HAND_QUAT_R = new THREE.Quaternion(0.01748, 0.71092, -0.66287, 0.23429).normalize();
const ARM_HAND_FWD_R = new THREE.Vector3(0.29, 0.08, -0.95);

type FingerCurl = readonly [number, number, number];

// Strong-hand finger wrap, per joint level: `curl` turns around the gun's
// vertical axis, `tilt` pitches and `roll` rolls around the forward axis (all
// expressed in the rig frame = gun frame while mounted). Middle, ring and
// pinky hug the front strap and left panel; the ring/pinky roll and tilt lift
// their tips onto the panel and tuck them against the magazine base instead of
// hanging below the grip in the hip view. The index gets a slight downward
// tilt so its pad sits on the trigger.
const ARM_FINGER_POSE_R: Record<number, { curl: FingerCurl; tilt?: FingerCurl; roll?: FingerCurl }> = {
  2: { curl: [0.1, 0.55, 0.4], tilt: [-0.1, 0, 0] },
  3: { curl: [0.55, 0.65, -0.4] },
  4: { curl: [0.73, 0.09, -0.36], tilt: [-0.42, 0.15, 0], roll: [-0.23, 0.49, -0.04] },
  5: { curl: [0.73, -0.31, -0.66], tilt: [0.61, -0.22, 0], roll: [-0.17, -0.02, -0.13] },
};
// Strong-hand thumb: laid forward along the frame's left side.
const ARM_THUMB_POSE_R = { yaw: 0.2, pitch: -0.2, curl: [-0.12, 0, 0] as FingerCurl };

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const X_AXIS = new THREE.Vector3(1, 0, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

/**
 * Turn the bare arm mesh into a jacket sleeve: puffed out along its normals,
 * with folds that gather at the elbow and a snug cuff at the glove.
 */
function dressSleeve(mesh: THREE.SkinnedMesh): void {
  const pos = mesh.geometry.getAttribute('position');
  const nor = mesh.geometry.getAttribute('normal');
  const joint = (name: string): THREE.Vector3 => {
    const i = mesh.skeleton.bones.findIndex((b) => b.name === name);
    return new THREE.Vector3().setFromMatrixPosition(mesh.skeleton.boneInverses[i].clone().invert()).applyMatrix4(mesh.bindMatrixInverse);
  };
  const arms = [ARM_CHAIN_R, ARM_CHAIN_L].map((c) => c.map(joint));
  const unit = arms[0][1].distanceTo(arms[0][2]) / 0.245;
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const q = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    n.fromBufferAttribute(nor, i).normalize();
    const [, elbow, wrist] = p.distanceTo(arms[0][1]) < p.distanceTo(arms[1][1]) ? arms[0] : arms[1];
    const along = q.copy(p).sub(wrist).dot(n.clone().copy(elbow).sub(wrist).normalize()) / unit;
    n.fromBufferAttribute(nor, i).normalize();
    const fromElbow = p.distanceTo(elbow) / unit;
    const puff = 0.003 + 0.009 * THREE.MathUtils.smoothstep(along, 0.02, 0.11);
    const gather = 0.0012 + 0.0045 * Math.exp(-((fromElbow / 0.075) ** 2)) + 0.002 * Math.exp(-(((along - 0.05) / 0.03) ** 2));
    const fold = Math.sin(along * 210 + n.y * 2.2 + n.x * 1.3) + 0.6 * Math.sin(along * 121 - n.y * 1.7 + n.z);
    p.addScaledVector(n, (puff + gather * fold) * unit);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  pos.needsUpdate = true;
  smoothNormals(mesh.geometry);
}

/** Vertex normals averaged across texture seams. */
function smoothNormals(geometry: THREE.BufferGeometry): void {
  geometry.computeVertexNormals();
  const pos = geometry.getAttribute('position');
  const nor = geometry.getAttribute('normal');
  const sums = new Map<string, THREE.Vector3>();
  const keys: string[] = [];
  const n = new THREE.Vector3();
  geometry.computeBoundingSphere();
  const grid = 1e5 / geometry.boundingSphere!.radius;
  for (let i = 0; i < pos.count; i++) {
    const key = [pos.getX(i), pos.getY(i), pos.getZ(i)].map((v) => Math.round(v * grid)).join();
    keys.push(key);
    const sum = sums.get(key) ?? new THREE.Vector3();
    sums.set(key, sum.add(n.fromBufferAttribute(nor, i)));
  }
  for (let i = 0; i < pos.count; i++) {
    n.copy(sums.get(keys[i])!).normalize();
    nor.setXYZ(i, n.x, n.y, n.z);
  }
}

/** Fine ripstop weave, used as both colour and bump. */
function createWeave(): THREE.CanvasTexture {
  const s = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = s;
  const ctx = canvas.getContext('2d')!;
  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const thread = (x + y) % 4 < 2 ? 205 : 168;
      const v = thread + Math.random() * 24 + (x % 16 === 0 || y % 16 === 0 ? 26 : 0);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 22);
  tex.anisotropy = 4;
  return tex;
}

export class FpsArms {
  /** Mounted under WeaponSystem.weaponRoot; setMount() places the rig root. */
  readonly root = new THREE.Group();

  private readonly bones = new Map<string, THREE.Bone>();
  private readonly restQuats = new Map<string, THREE.Quaternion>();
  private readonly fingerBonesR: THREE.Bone[] = [];
  private strongPosed = false;
  private readonly grips = new Map<SupportGrip, GripPose>();
  private supportKey = '';
  private long = false;
  private readonly strongWrist = ARM_GRIP_WRIST_R.clone();
  private readonly strongQuat = ARM_HAND_QUAT_R.clone();
  private readonly strongFwd = ARM_HAND_FWD_R.clone();
  private readonly supportQuat = new THREE.Quaternion();
  private readonly supportFwd = new THREE.Vector3();
  private readonly supportPalm = new THREE.Vector3();
  private readonly tmpA = new THREE.Quaternion();
  private readonly tmpB = new THREE.Quaternion();
  private readonly tmpQw = new THREE.Quaternion();
  private readonly tmpQp = new THREE.Quaternion();
  private readonly tmpP = new THREE.Vector3();
  private readonly tmpWrist = new THREE.Vector3();
  private readonly tmpE = new THREE.Vector3();
  private readonly tmpDirA = new THREE.Vector3();
  private readonly tmpDirB = new THREE.Vector3();

  private constructor(scene: THREE.Group, environment: THREE.Texture) {
    this.root.name = 'fps_arms_rig';
    this.root.add(scene);

    const sleeves: THREE.SkinnedMesh[] = [];
    // Collect every joint first (bones arrive with sanitised names, e.g.
    // "Finger_2_1R_034").
    scene.traverse((o) => {
      if (o instanceof THREE.Bone) {
        this.bones.set(o.name, o);
        this.restQuats.set(o.name, o.quaternion.clone());
        if (/^Finger_\d_\dR_\d+$/.test(o.name)) {
          this.fingerBonesR.push(o);
        }
      }
      if (o instanceof THREE.Mesh) {
        o.frustumCulled = false;
        o.castShadow = false;
        o.receiveShadow = false;
        if (o instanceof THREE.SkinnedMesh && (o.material as THREE.Material).name === 'FPS_Arm') {
          sleeves.push(o);
          return;
        }
        const mats: THREE.Material[] = Array.isArray(o.material) ? o.material : [o.material];
        for (const raw of mats) {
          if (raw instanceof THREE.MeshStandardMaterial) {
            raw.envMap = environment;
            raw.envMapIntensity = 0.16;
            raw.roughness = Math.max(raw.roughness, 0.78);
            // The supplied skin textures are studio-bright; grade them down
            // so the forearms sit in the dim killhouse without glowing.
            raw.color.setRGB(0.4, 0.36, 0.34);
            raw.needsUpdate = true;
          }
        }
      }
    });
    const weave = createWeave();
    const cloth = new THREE.MeshStandardMaterial({
      color: 0x33382f, map: weave, bumpMap: weave, bumpScale: 0.6, roughness: 0.94, metalness: 0,
      envMap: environment, envMapIntensity: 0.16, side: THREE.DoubleSide,
    });
    for (const mesh of sleeves) {
      dressSleeve(mesh);
      mesh.material = cloth;
    }
  }

  static async load(environment: THREE.Texture): Promise<FpsArms> {
    const base = import.meta.env.BASE_URL || './';
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(`${base}models/arms.glb`);
    return new FpsArms(gltf.scene, environment);
  }

  /** Fit both hands to a gun: `support` is where its free hand holds `shape`. */
  fit(long: boolean, home: SupportGrip, support: THREE.Vector3, shape: HoldShape | null, strong: StrongHold = PISTOL_GRIP): void {
    this.long = long;
    const tip = new THREE.Quaternion().setFromEuler(new THREE.Euler(strong.pitch, 0, strong.roll, 'ZXY'));
    this.strongWrist.copy(ARM_GRIP_WRIST_R).sub(TRIGGER_KNUCKLE).applyQuaternion(tip).add(TRIGGER_KNUCKLE).add(strong.shift);
    this.strongQuat.copy(tip).multiply(ARM_HAND_QUAT_R);
    this.strongFwd.copy(ARM_HAND_FWD_R).applyQuaternion(tip);
    this.grips.delete(home);
    this.grip(home, shape, support);
  }

  /** Place the arm mount at the weapon's carry pose. */
  setMount(pos: THREE.Vector3, quat: THREE.Quaternion): void {
    this.root.position.copy(ARM_ROOT_POSITION).applyQuaternion(quat).add(pos);
    this.root.quaternion.copy(quat);
  }

  /**
   * Pose both arms: the strong hand wraps the grip and the support palm goes to
   * `support` (arm-mount space) in a blend between two holds. `body` maps the
   * camera frame, where the shoulders are, to arm-mount space.
   */
  pose(body: THREE.Matrix4, support: THREE.Vector3, from: SupportGrip, to: SupportGrip = from, mix = 0): void {
    this.root.updateWorldMatrix(true, true);
    if (!this.strongPosed) {
      // The finger wrap is described on the pistol grip.
      this.strongPosed = true;
      this.solveArm(ARM_CHAIN_R, ARM_GRIP_WRIST_R, SHOULDER_R, ELBOW_R, ARM_HAND_QUAT_R, ARM_HAND_FWD_R, body);
      this.poseRightFingers();
    }
    this.solveArm(ARM_CHAIN_R, this.strongWrist, SHOULDER_R, ELBOW_R, this.strongQuat, this.strongFwd, body);
    const a = this.grip(from);
    const b = this.grip(to);
    const key = `${from}|${to}|${mix.toFixed(4)}`;
    if (key !== this.supportKey) {
      this.supportQuat.slerpQuaternions(a.quat, b.quat, mix);
      this.supportFwd.lerpVectors(a.fwd, b.fwd, mix).normalize();
      this.supportPalm.lerpVectors(a.palm, b.palm, mix).normalize();
      for (let i = 0; i < a.fingers.length; i++) a.fingers[i].bone.quaternion.slerpQuaternions(a.fingers[i].quat, b.fingers[i].quat, mix);
      this.supportKey = key;
    }
    const wrist = this.tmpWrist.copy(support).addScaledVector(this.supportFwd, -0.082).addScaledVector(this.supportPalm, -PALM_DEPTH);
    this.solveArm(ARM_CHAIN_L, wrist, this.long ? SHOULDER_L_LONG : SHOULDER_L, ELBOW_L, this.supportQuat, this.supportFwd, body);
  }

  /** Remember the support hand as it is now, so the next hold can blend out of it. */
  keepPose(): void {
    const now = this.supportQuat.clone();
    const fingers = [...this.bones].filter(([n]) => /^Finger_\d_\dL_/.test(n)).map(([, bone]) => ({ bone, quat: bone.quaternion.clone() }));
    this.grips.set('last', { quat: now, fwd: this.supportFwd.clone(), palm: this.supportPalm.clone(), fingers });
    this.supportKey = '';
  }

  /**
   * Hand and finger pose for one hold, solved from the bind pose on first use.
   * With a `shape` held at `support` the fingers close until they touch it.
   */
  private grip(name: SupportGrip, shape: HoldShape | null = null, support = new THREE.Vector3()): GripPose {
    const known = this.grips.get(name);
    if (known) return known;
    // Read the open bind-pose hand: finger direction, index-pinky line, palm.
    const wrist = this.bones.get(ARM_CHAIN_L[2]);
    const knuckle = [2, 3, 5].map((f) => this.fingerBone('L', f, 1));
    if (!wrist || knuckle.some((k) => !k)) throw new Error('arms.glb: support hand bones missing');
    for (const [n, bone] of this.bones) if (/\dL_/.test(n)) bone.quaternion.copy(this.restQuats.get(n)!);
    this.root.updateWorldMatrix(true, true);
    const w = this.boneRigPoint(wrist, new THREE.Vector3());
    const [index, middle, pinky] = knuckle.map((k) => this.boneRigPoint(k!, new THREE.Vector3()));
    const basis = (fwd: THREE.Vector3, across: THREE.Vector3): THREE.Matrix4 => {
      const f = fwd.clone().normalize();
      const n = f.clone().cross(across).normalize();
      return new THREE.Matrix4().makeBasis(f, n.clone().cross(f), n);
    };
    const rest = basis(middle.sub(w), index.sub(pinky));
    const pose = SUPPORT_GRIP[name === 'last' ? 'under' : name];
    const fwd = pose.fwd.clone().normalize();
    const palm = pose.palm.clone().addScaledVector(fwd, -pose.palm.dot(fwd)).normalize();
    const want = basis(fwd, palm.clone().cross(fwd));
    const restQuat = new THREE.Quaternion();
    wrist.getWorldQuaternion(restQuat);
    restQuat.premultiply(this.root.getWorldQuaternion(new THREE.Quaternion()).invert());
    const quat = new THREE.Quaternion().setFromRotationMatrix(want.multiply(rest.invert())).multiply(restQuat);

    this.setRigQuat(wrist, quat);
    this.root.updateMatrixWorld(true);
    const curlAxis = fwd.clone().cross(palm);
    // From where the hand is posed to where it holds the gun.
    const away = support.clone().addScaledVector(fwd, -0.082).addScaledVector(palm, -PALM_DEPTH).sub(ARM_ROOT_POSITION).sub(this.boneRigPoint(wrist, new THREE.Vector3())).add(ARM_ROOT_POSITION);
    for (const finger of [2, 3, 4, 5]) this.closeFinger(finger, curlAxis, pose.curl, shape, away);
    // Lay the thumb along the gun instead of leaving it in the open bind pose.
    const thumb = [1, 2, 3].map((level) => this.fingerBone('L', 1, level));
    for (let i = 0; i < 2; i++) {
      const [bone, next] = [thumb[i], thumb[i + 1]];
      if (!bone || !next) continue;
      const dir = this.boneRigPoint(next, new THREE.Vector3()).sub(this.boneRigPoint(bone, new THREE.Vector3())).normalize();
      const turn = new THREE.Quaternion().setFromUnitVectors(dir, dir.clone().lerp(pose.thumb, i ? 0.9 : 0.6).normalize());
      const angle = 2 * Math.acos(Math.min(1, turn.w));
      if (angle > 1e-3) this.rotateInRigSpace(bone, new THREE.Vector3(turn.x, turn.y, turn.z).normalize(), angle);
    }
    if (shape) this.closeFinger(1, new THREE.Vector3().crossVectors(pose.thumb, X_AXIS).normalize(), [0.9, 0.7, 0.6], shape, away);
    const fingers = [...this.bones].filter(([n]) => /^Finger_\d_\dL_/.test(n)).map(([, bone]) => ({ bone, quat: bone.quaternion.clone() }));
    const made: GripPose = { quat, fwd, palm, fingers };
    this.grips.set(name, made);
    this.supportKey = '';
    return made;
  }

  /** Bend a finger's joints together; each stops once it, or a joint past it, touches `shape`. */
  private closeFinger(finger: number, axis: THREE.Vector3, most: readonly number[], shape: HoldShape | null, away: THREE.Vector3): void {
    const first = finger === 1 ? 2 : 1;
    const bones = [0, 1, 2].map((i) => this.fingerBone('L', finger, first + i));
    if (bones.some((b) => !b)) return;
    const joints = [...(bones as THREE.Bone[]), bones[2]!.children[0] as THREE.Bone];
    if (!shape) {
      for (let i = 0; i < 3; i++) this.rotateInRigSpace(joints[i], axis, most[i]);
      return;
    }
    const STEPS = 36;
    const stopped = [false, false, false];
    const at = joints.map(() => new THREE.Vector3());
    const p = new THREE.Vector3();
    for (let step = 0; step < STEPS && !stopped[2]; step++) {
      for (let i = 0; i < 3; i++) if (!stopped[i]) this.rotateInRigSpace(joints[i], axis, most[i] / STEPS);
      this.root.updateMatrixWorld(true);
      joints.forEach((j, i) => this.boneRigPoint(j, at[i]).add(away));
      for (let i = 0; i < 3; i++) {
        for (const k of [0.35, 0.7, 1]) {
          if (shapeDistance(p.lerpVectors(at[i], at[i + 1], k), shape) > FINGER_RADIUS) continue;
          for (let j = 0; j <= i; j++) stopped[j] = true;
        }
      }
    }
  }

  private resetBones(list: readonly THREE.Bone[]): void {
    for (const bone of list) {
      const rest = this.restQuats.get(bone.name);
      if (rest) bone.quaternion.copy(rest);
    }
  }

  /**
   * Rotate a bone by `angle` about an axis expressed in the rig's own frame.
   * The rig is mounted identity under the weapon root, so rig axes are the
   * gun's axes and the curl stays welded to the grip through every pose.
   */
  private rotateInRigSpace(bone: THREE.Bone, axis: THREE.Vector3, angle: number): void {
    this.root.updateMatrixWorld(true);
    const qw = new THREE.Quaternion();
    bone.getWorldQuaternion(qw);
    const qp = new THREE.Quaternion();
    bone.parent!.getWorldQuaternion(qp);
    this.root.getWorldQuaternion(this.tmpQw);
    this.tmpDirA.copy(axis).applyQuaternion(this.tmpQw);
    this.tmpB.setFromAxisAngle(this.tmpDirA, angle).multiply(qw);
    bone.quaternion.copy(qp.invert().multiply(this.tmpB));
  }

  /** Left-multiply a bone's orientation by `q` expressed in the rig's rest frame. */
  private preRotateRig(bone: THREE.Bone, q: THREE.Quaternion): void {
    bone.updateWorldMatrix(true, false);
    bone.getWorldQuaternion(this.tmpQw);
    bone.parent!.getWorldQuaternion(this.tmpQp);
    this.tmpB.copy(q).multiply(this.tmpQw);
    bone.quaternion.copy(this.tmpQp.invert().multiply(this.tmpB));
    bone.updateMatrixWorld(true);
  }

  /** Read a bone's position in the rig's own frame (root origin, root axes). */
  private boneRigPoint(bone: THREE.Bone, out: THREE.Vector3): THREE.Vector3 {
    bone.updateWorldMatrix(true, false);
    return this.root.worldToLocal(bone.getWorldPosition(out));
  }

  private fingerBone(side: 'L' | 'R', finger: number, level: number): THREE.Bone | undefined {
    for (const [name, bone] of this.bones) {
      const match = /^Finger_(\d)_(\d)([LR])_\d+$/.exec(name);
      if (!match) continue;
      if (match[3] === side && parseInt(match[1], 10) === finger && parseInt(match[2], 10) === level) {
        return bone;
      }
    }
    return undefined;
  }

  /** Orient a bone by a quaternion expressed in arm-mount space (the rig's parent frame). */
  private setRigQuat(bone: THREE.Bone, qMount: THREE.Quaternion): void {
    this.root.parent!.getWorldQuaternion(this.tmpQw);
    this.tmpQw.multiply(qMount);
    bone.parent!.getWorldQuaternion(this.tmpQp);
    bone.quaternion.copy(this.tmpQp.invert().multiply(this.tmpQw));
  }

  /**
   * Analytic two-bone arm solve in arm-mount space. The shoulder is taken from
   * the body, the elbow goes on the circle both arm bones reach: toward `hang`,
   * and behind the hand so the wrist stays straight. The wrist then takes
   * `handQuat`, with half of its roll shared by the forearm as in a real arm.
   */
  private solveArm(
    chain: readonly [string, string, string],
    target: THREE.Vector3,
    shoulderAt: THREE.Vector3,
    hang: THREE.Vector3,
    handQuat: THREE.Quaternion,
    handFwd: THREE.Vector3,
    body: THREE.Matrix4,
  ): void {
    const [shoulder, elbow, wrist] = chain.map((name) => this.bones.get(name)!);
    for (const bone of [shoulder, elbow, wrist]) bone.quaternion.copy(this.restQuats.get(bone.name)!);
    const elbowRest = (elbow.userData.rest ??= elbow.position.clone()) as THREE.Vector3;
    elbow.position.copy(elbowRest);

    const w = target.clone().sub(ARM_ROOT_POSITION);
    const s = shoulderAt.clone().applyMatrix4(body).sub(ARM_ROOT_POSITION);
    shoulder.updateWorldMatrix(true, true);
    const l1Rest = this.boneRigPoint(elbow, this.tmpE).distanceTo(this.boneRigPoint(shoulder, this.tmpP));
    const l2 = this.boneRigPoint(wrist, this.tmpP).distanceTo(this.tmpE);
    // Far targets stretch the upper arm, then pull the shoulder along. Near
    // ones push it back, so the elbow never folds into a sharp V.
    const axis = w.clone().sub(s);
    let dist = axis.length();
    axis.divideScalar(dist);
    const stretch = THREE.MathUtils.clamp((dist / 0.97 - l2) / l1Rest, 1, MAX_STRETCH);
    const l1 = l1Rest * stretch;
    dist = THREE.MathUtils.clamp(dist, MIN_REACH, (l1 + l2) * 0.985);
    s.copy(w).addScaledVector(axis, -dist);
    elbow.position.multiplyScalar(stretch);
    shoulder.parent!.worldToLocal(this.root.localToWorld(shoulder.position.copy(s)));

    const along = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
    const out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    const bend = hang.clone().transformDirection(body).addScaledVector(handFwd, -0.7);
    bend.addScaledVector(axis, -bend.dot(axis)).normalize();
    const e = s.clone().addScaledVector(axis, along).addScaledVector(bend, out);

    shoulder.updateWorldMatrix(true, true);
    this.aimBone(shoulder, elbow, e);
    this.aimBone(elbow, wrist, w);
    this.setRigQuat(wrist, handQuat);
    // Share the hand's roll with the forearm.
    const roll = this.tmpA.copy(this.restQuats.get(wrist.name)!).invert().premultiply(wrist.quaternion);
    const bone = this.tmpDirA.copy(wrist.position).normalize();
    let twist = 2 * Math.atan2(roll.x * bone.x + roll.y * bone.y + roll.z * bone.z, roll.w);
    if (twist > Math.PI) twist -= 2 * Math.PI;
    if (twist < -Math.PI) twist += 2 * Math.PI;
    elbow.quaternion.multiply(this.tmpB.setFromAxisAngle(bone, twist * 0.5));
    elbow.updateWorldMatrix(false, true);
    this.setRigQuat(wrist, handQuat);
    wrist.updateWorldMatrix(false, true);
  }

  /** Swing `bone` so that its child joint `tip` points at `at` (root space). */
  private aimBone(bone: THREE.Bone, tip: THREE.Bone, at: THREE.Vector3): void {
    this.root.getWorldQuaternion(this.tmpQw);
    const from = this.boneRigPoint(bone, new THREE.Vector3());
    this.tmpDirA.copy(this.boneRigPoint(tip, new THREE.Vector3())).sub(from).normalize().applyQuaternion(this.tmpQw);
    this.tmpDirB.copy(at).sub(from).normalize().applyQuaternion(this.tmpQw);
    this.preRotateRig(bone, this.tmpA.setFromUnitVectors(this.tmpDirA, this.tmpDirB));
  }

  /** Trigger finger on the trigger; middle, ring and pinky wrapped around the front strap; thumb laid along the frame. */
  private poseRightFingers(): void {
    this.resetBones(this.fingerBonesR);

    for (const finger of [2, 3, 4, 5] as const) {
      const pose = ARM_FINGER_POSE_R[finger];
      const curl = pose.curl;
      const tilt = pose.tilt;
      const roll = pose.roll;
      for (let level = 1; level <= 3; level++) {
        const bone = this.fingerBone('R', finger, level);
        if (!bone) continue;
        if (curl[level - 1] !== 0) this.rotateInRigSpace(bone, Y_AXIS, curl[level - 1]);
        if (tilt && tilt[level - 1] !== 0) this.rotateInRigSpace(bone, X_AXIS, tilt[level - 1]);
        if (roll && roll[level - 1] !== 0) this.rotateInRigSpace(bone, Z_AXIS, roll[level - 1]);
      }
    }

    const thumb = this.fingerBone('R', 1, 1);
    if (thumb) {
      this.rotateInRigSpace(thumb, Y_AXIS, ARM_THUMB_POSE_R.yaw);
      this.rotateInRigSpace(thumb, X_AXIS, ARM_THUMB_POSE_R.pitch);
    }
    for (let level = 1; level <= 3; level++) {
      const curl = ARM_THUMB_POSE_R.curl[level - 1];
      if (curl === 0) continue;
      const bone = this.fingerBone('R', 1, level + 1);
      if (bone) this.rotateInRigSpace(bone, Y_AXIS, curl);
    }
  }
}
