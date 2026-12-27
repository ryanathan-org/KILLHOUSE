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
const ARM_R_NAMES = {
  shoulder: 'Arm_1R_021',
  elbow: 'Arm_2R_022',
  wrist: 'Hand_1R_023',
} as const;
const ARM_CHAIN_R = [ARM_R_NAMES.shoulder, ARM_R_NAMES.elbow, ARM_R_NAMES.wrist] as const;
const ARM_CHAIN_L = ['Arm_1L_02', 'Arm_2L_03', 'Hand_1L_04'] as const;
const ARM_ELBOW_POLE_L = new THREE.Vector3(-0.32, -0.5, 0.05);
// Support hand wraps: where the fingers point and where the palm faces (gun
// frame, -Z forward), then curl per joint in radians.
const SUPPORT_GRIP = {
  under: { fwd: new THREE.Vector3(0.62, 0.12, -0.78), palm: new THREE.Vector3(0.35, 0.93, 0), curl: [0.55, 0.75, 0.45], thumb: new THREE.Vector3(0.1, 0.25, -1) },
  vertical: { fwd: new THREE.Vector3(0.1, 0.05, -1), palm: new THREE.Vector3(1, 0, -0.1), curl: [1.0, 1.25, 0.8], thumb: new THREE.Vector3(0.75, 0.1, -0.6) },
  // Reload holds: round a magazine, palm flat on the receiver.
  mag: { fwd: new THREE.Vector3(0.35, 0.3, -0.85), palm: new THREE.Vector3(0.95, 0.25, 0.2), curl: [0.75, 1.0, 0.6], thumb: new THREE.Vector3(0.3, 0.75, -0.5) },
  slap: { fwd: new THREE.Vector3(0.05, 0.75, -0.65), palm: new THREE.Vector3(1, -0.1, 0.05), curl: [0.12, 0.22, 0.18], thumb: new THREE.Vector3(0.1, 0.95, 0.2) },
} as const;
export type SupportGrip = keyof typeof SUPPORT_GRIP;
interface GripPose {
  quat: THREE.Quaternion;
  fwd: THREE.Vector3;
  palm: THREE.Vector3;
  fingers: Array<{ bone: THREE.Bone; quat: THREE.Quaternion }>;
}

// Strong-hand grip wrist target in gun space: the hand follows the gun through
// sway, ADS, recoil and the reload drop.
const ARM_GRIP_WRIST_R = new THREE.Vector3(0.012, -0.026, 0.09);
// The strong shoulder is moved back from the rig's own spot, which is too close
// to the grip and folds the wrist: the forearm has to run back behind the gun.
const ARM_SHOULDER_R = new THREE.Vector3(0.11, -0.17, 0.64);
// Elbow pole point in gun space: the elbow hangs down-right behind the grip.
const ARM_ELBOW_POLE_R = new THREE.Vector3(0.1, -0.35, 0.33);
// Strong palm orientation rolled -0.40 rad onto the right grip panel so the
// knuckles line up with the grip and the index finger lines up with the trigger.
const ARM_HAND_QUAT_R = new THREE.Quaternion(0.01748, 0.71092, -0.66287, 0.23429).normalize();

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

/** Side of the body a rig joint belongs to ('L', 'R' or null for root/end bones). */
function armBoneSide(name: string): 'L' | 'R' | null {
  const match = /^(?:(?:Arm|Hand)_\d|Finger_\d_\d)([LR])_\d+$/.exec(name);
  return match ? (match[1] as 'L' | 'R') : null;
}

function skinComponent(attr: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, vertex: number, component: number): number {
  switch (component) {
    case 0:
      return attr.getX(vertex);
    case 1:
      return attr.getY(vertex);
    case 2:
      return attr.getZ(vertex);
    default:
      return attr.getW(vertex);
  }
}

/**
 * Both supplied skinned meshes ("Arm" and "Hand") contain a complete left and
 * right limb with zero shared vertices or triangles. Build an index that keeps
 * only triangles whose three vertices are skinned predominantly to right-side
 * bones, so one-handed guns draw a single arm. Returns null if not splittable.
 */
function strongArmIndex(mesh: THREE.SkinnedMesh): THREE.BufferAttribute | null {
  const geometry = mesh.geometry;
  const index = geometry.getIndex();
  const skinIndex = geometry.getAttribute('skinIndex');
  const skinWeight = geometry.getAttribute('skinWeight');
  const bones = mesh.skeleton?.bones;
  if (!index || !skinIndex || !skinWeight || !bones) return null;

  const right = new Uint8Array(skinIndex.count);
  for (let v = 0; v < skinIndex.count; v++) {
    let best = 0;
    let bestWeight = -1;
    for (let k = 0; k < 4; k++) {
      const w = skinComponent(skinWeight, v, k);
      if (w > bestWeight) {
        bestWeight = w;
        best = k;
      }
    }
    const joint = skinComponent(skinIndex, v, best);
    const bone = bones[joint];
    right[v] = bone && armBoneSide(bone.name) === 'R' ? 1 : 0;
  }

  const source = index.array;
  const kept: number[] = [];
  for (let i = 0; i < source.length; i += 3) {
    const a = source[i];
    const b = source[i + 1];
    const c = source[i + 2];
    if (right[a] === 1 && right[b] === 1 && right[c] === 1) kept.push(a, b, c);
  }
  const IndexArray = skinIndex.count > 65535 ? Uint32Array : Uint16Array;
  return new THREE.BufferAttribute(new IndexArray(kept), 1);
}

export class FpsArms {
  /** Mounted under WeaponSystem.weaponRoot; setMount() places the rig root. */
  readonly root = new THREE.Group();

  private readonly bones = new Map<string, THREE.Bone>();
  private readonly restQuats = new Map<string, THREE.Quaternion>();
  private readonly fingerBonesR: THREE.Bone[] = [];
  private readonly limbs: { geometry: THREE.BufferGeometry; strong: THREE.BufferAttribute; both: THREE.BufferAttribute }[] = [];
  /** The strong arm never moves relative to the gun, so it is solved once. */
  private strongPosed = false;
  private supportShown = false;
  private readonly grips = new Map<SupportGrip, GripPose>();
  private supportKey = '';
  private readonly supportAt = new THREE.Vector3(NaN, NaN, NaN);
  private readonly supportQuat = new THREE.Quaternion();
  private readonly supportFwd = new THREE.Vector3();
  private readonly supportPalm = new THREE.Vector3();
  private readonly tmpA = new THREE.Quaternion();
  private readonly tmpB = new THREE.Quaternion();
  private readonly tmpQw = new THREE.Quaternion();
  private readonly tmpQp = new THREE.Quaternion();
  private readonly tmpP = new THREE.Vector3();
  private readonly tmpE = new THREE.Vector3();
  private readonly tmpDirA = new THREE.Vector3();
  private readonly tmpDirB = new THREE.Vector3();

  private constructor(scene: THREE.Group, environment: THREE.Texture) {
    this.root.name = 'fps_arms_rig';
    this.root.add(scene);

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
        if (o instanceof THREE.SkinnedMesh) {
          const strong = strongArmIndex(o);
          const both = o.geometry.getIndex();
          if (strong && both) {
            this.limbs.push({ geometry: o.geometry, strong, both });
            o.geometry.setIndex(strong);
          }
        }
        o.frustumCulled = false;
        o.castShadow = false;
        o.receiveShadow = false;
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
  }

  static async load(environment: THREE.Texture): Promise<FpsArms> {
    const base = import.meta.env.BASE_URL || './';
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(`${base}models/arms.glb`);
    return new FpsArms(gltf.scene, environment);
  }

  /** Place the arm mount at the weapon's carry pose. */
  setMount(pos: THREE.Vector3, quat: THREE.Quaternion): void {
    this.root.position.copy(ARM_ROOT_POSITION).applyQuaternion(quat).add(pos);
    this.root.quaternion.copy(quat);
  }

  /**
   * Pose the arms on the gun: the strong hand wraps the grip, and on two-handed
   * guns, or during any reload, the support palm goes to `support` (arm-mount
   * space) in a blend between two holds. Bones are only
   * re-solved when the support hand has moved.
   */
  pose(support: THREE.Vector3 | null = null, from: SupportGrip = 'under', to: SupportGrip = from, mix = 0): void {
    if (!this.strongPosed) {
      this.strongPosed = true;
      this.root.updateWorldMatrix(true, true);
      const shoulder = this.bones.get(ARM_R_NAMES.shoulder)!;
      shoulder.parent!.worldToLocal(this.root.parent!.localToWorld(shoulder.position.copy(ARM_SHOULDER_R)));
      this.root.updateWorldMatrix(true, true);
      this.solveArm(ARM_CHAIN_R, ARM_GRIP_WRIST_R, ARM_ELBOW_POLE_R, ARM_HAND_QUAT_R);
      this.poseRightFingers();
    }
    if (!support || !this.supportShown) return;
    const key = `${from}|${to}|${mix.toFixed(4)}`;
    if (key === this.supportKey && this.supportAt.distanceToSquared(support) < 1e-9) return;
    const a = this.grip(from);
    const b = this.grip(to);
    if (key !== this.supportKey) {
      this.supportQuat.slerpQuaternions(a.quat, b.quat, mix);
      this.supportFwd.lerpVectors(a.fwd, b.fwd, mix).normalize();
      this.supportPalm.lerpVectors(a.palm, b.palm, mix).normalize();
      for (let i = 0; i < a.fingers.length; i++) a.fingers[i].bone.quaternion.slerpQuaternions(a.fingers[i].quat, b.fingers[i].quat, mix);
      this.supportKey = key;
    }
    this.supportAt.copy(support);
    this.root.updateWorldMatrix(true, true);
    const wrist = support.clone().addScaledVector(this.supportFwd, -0.082).addScaledVector(this.supportPalm, -0.03);
    this.solveArm(ARM_CHAIN_L, wrist, ARM_ELBOW_POLE_L, this.supportQuat);
  }

  /** Show or hide the support arm. */
  showSupport(shown: boolean): void {
    if (shown === this.supportShown) return;
    this.supportShown = shown;
    this.supportKey = '';
    for (const l of this.limbs) l.geometry.setIndex(shown ? l.both : l.strong);
  }

  /** Hand and finger pose for one hold, solved from the bind pose on first use. */
  private grip(name: SupportGrip): GripPose {
    const known = this.grips.get(name);
    if (known) return known;
    // Read the open bind-pose hand: finger direction, index-pinky line, palm.
    const wrist = this.bones.get(ARM_CHAIN_L[2]);
    const knuckle = [2, 3, 5].map((f) => this.fingerBone('L', f, 1));
    if (!wrist || knuckle.some((k) => !k)) throw new Error('arms.glb: support hand bones missing');
    for (const [name, bone] of this.bones) if (armBoneSide(name) === 'L') bone.quaternion.copy(this.restQuats.get(name)!);
    this.root.updateWorldMatrix(true, true);
    const w = this.boneRigPoint(wrist, new THREE.Vector3());
    const [index, middle, pinky] = knuckle.map((k) => this.boneRigPoint(k!, new THREE.Vector3()));
    const basis = (fwd: THREE.Vector3, across: THREE.Vector3): THREE.Matrix4 => {
      const f = fwd.clone().normalize();
      const n = f.clone().cross(across).normalize();
      return new THREE.Matrix4().makeBasis(f, n.clone().cross(f), n);
    };
    const rest = basis(middle.sub(w), index.sub(pinky));
    const pose = SUPPORT_GRIP[name];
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
    for (const finger of [2, 3, 4, 5]) {
      for (let level = 1; level <= 3; level++) {
        const bone = this.fingerBone('L', finger, level);
        if (bone) this.rotateInRigSpace(bone, curlAxis, pose.curl[level - 1]);
      }
    }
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
    const fingers = [...this.bones].filter(([n]) => /^Finger_\d_\dL_/.test(n)).map(([, bone]) => ({ bone, quat: bone.quaternion.clone() }));
    const made: GripPose = { quat, fwd, palm, fingers };
    this.grips.set(name, made);
    this.supportKey = '';
    return made;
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
    this.root.updateMatrixWorld(true);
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
   * Analytic two-bone arm solve. The shoulder, elbow and wrist bones are reset
   * to the bind pose, then the elbow is placed on the circle where the upper
   * arm (shoulder -> elbow) and forearm (elbow -> wrist) both reach: on the
   * side of the shoulder-wrist axis that `pole` points toward. Shoulder and
   * elbow are re-oriented so the chain passes through that elbow, and the
   * wrist is given `handQuat` (rig frame) so the palm holds the grip. All
   * inputs are in arm-mount space, the space the rig root lives in.
   */
  private solveArm(chain: readonly [string, string, string], target: THREE.Vector3, pole: THREE.Vector3, handQuat: THREE.Quaternion): void {
    const [shoulderName, elbowName, wristName] = chain;
    const shoulder = this.bones.get(shoulderName);
    const elbow = this.bones.get(elbowName);
    const wrist = this.bones.get(wristName);
    if (!shoulder || !elbow || !wrist) return;
    for (const bone of [shoulder, elbow, wrist]) {
      const rest = this.restQuats.get(bone.name);
      if (rest) bone.quaternion.copy(rest);
    }
    this.root.updateWorldMatrix(true, true);

    const s = this.boneRigPoint(shoulder, this.tmpP).clone();
    const e0 = this.boneRigPoint(elbow, this.tmpE).clone();
    const w0 = this.boneRigPoint(wrist, new THREE.Vector3());
    const l1 = e0.distanceTo(s);
    const l2 = w0.distanceTo(e0);

    // Targets arrive in arm-mount space; the chain math runs in root-local
    // (mount axes, origin at the rig root), which is mount space minus the
    // rig root offset.
    const w = target.clone().sub(ARM_ROOT_POSITION);
    const poleLocal = pole.clone().sub(ARM_ROOT_POSITION);
    const sw = w.clone().sub(s);
    const reach = sw.length();
    const dist = Math.min(Math.max(reach, Math.abs(l1 - l2) * 1.0005 + 1e-4), (l1 + l2) * 0.9995);
    const axis = sw.clone().normalize();
    const along = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
    const out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    const bend = poleLocal.sub(s);
    bend.addScaledVector(axis, -bend.dot(axis));
    if (bend.lengthSq() < 1e-8) bend.set(0, -1, 0);
    bend.normalize();
    const e = s.clone().addScaledVector(axis, along).addScaledVector(bend, out);

    // Directions are computed in root-local space; lift the rotation to world
    // space through the rig root's world orientation before applying it.
    this.root.getWorldQuaternion(this.tmpQw);
    this.tmpDirA.copy(e0).sub(s).normalize().applyQuaternion(this.tmpQw);
    this.tmpDirB.copy(e).sub(s).normalize().applyQuaternion(this.tmpQw);
    this.preRotateRig(shoulder, this.tmpA.setFromUnitVectors(this.tmpDirA, this.tmpDirB));

    const e1 = this.boneRigPoint(elbow, this.tmpE).clone();
    const w1 = this.boneRigPoint(wrist, this.tmpP).clone();
    // preRotateRig() overwrote tmpQw; read the root world orientation again.
    this.root.getWorldQuaternion(this.tmpQw);
    this.tmpDirA.copy(w1).sub(e1).normalize().applyQuaternion(this.tmpQw);
    this.tmpDirB.copy(w).sub(e1).normalize().applyQuaternion(this.tmpQw);
    this.preRotateRig(elbow, this.tmpA.setFromUnitVectors(this.tmpDirA, this.tmpDirB));

    this.setRigQuat(wrist, handQuat);
    this.root.updateMatrixWorld(true);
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
