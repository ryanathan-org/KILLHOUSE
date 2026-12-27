import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { HoldShape, PistolAsset, StrongHold } from '../weapon/ProceduralPistol';
import { buildMuzzle, buildOptic, buildSide } from './attachments';
import { ATTACHMENTS, GUNS, resolveStats, type GunId, type GunStats, type Loadout } from './catalog';
import { createGunMaterials, type FinishColors, type GunMaterials } from './kit';
import { gunMask, gunPart, hasPart, POINTS, type BuiltGun } from './models';

/** A gun with its loadout fitted, ready to be carried or shown on the bench. */
export interface GunAsset {
  id: GunId;
  loadout: Loadout;
  stats: GunStats;
  root: THREE.Group;
  slide: THREE.Object3D;
  slideTravel: number;
  magazine: THREE.Object3D;
  triggerPivot: THREE.Object3D;
  muzzle: THREE.Object3D;
  flashlightLens: THREE.Object3D;
  laserEmitter: THREE.Object3D;
  ejectPort: THREE.Object3D;
  /** Sight line height above the weapon root, metres. */
  sightY: number;
  reticle: THREE.Object3D | null;
  hasLight: boolean;
  hasLaser: boolean;
  /** Shouldered two-handed gun, as opposed to the pistol. */
  long: boolean;
  /** Support hand targets in weapon-root metres. */
  support: THREE.Vector3;
  magHand: THREE.Vector3;
  /** Where the support hand closes the action after an empty reload (two-handed guns). */
  boltHand: THREE.Vector3;
  boltOver: boolean;
  /** Magazine well, raw units: fresh magazines rock in about this point. */
  magWell: THREE.Vector3;
  /** How far the magazine slides back per unit it drops. */
  magRake: number;
  verticalGrip: boolean;
  /** What the support hand closes on; the pistol's hold is posed by hand. */
  holdShape: HoldShape | null;
  strongHold?: StrongHold;
  dispose(): void;
}

const FITTINGS: FinishColors = { receiver: 0x272828, furniture: 0x1f1f20 };

const SCALE = 0.1;
const OFFSET = new THREE.Vector3(0, -0.06, -0.045);

/** Raw gun frame (10 cm units, +Z muzzle) to weapon-root metres (-Z muzzle). */
export function rawToRoot(x: number, y: number, z: number): THREE.Vector3 {
  return new THREE.Vector3(-x * SCALE, y * SCALE, -z * SCALE).add(OFFSET);
}

let fittings: GunMaterials | null = null;
function fittingMaterials(env: THREE.Texture | null): GunMaterials {
  return (fittings ??= createGunMaterials(gunMask('parts'), env, FITTINGS));
}

function anchor(parent: THREE.Object3D, name: string, x: number, y: number, z: number): THREE.Object3D {
  const o = new THREE.Object3D();
  o.name = name;
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}

function setShadows(root: THREE.Object3D): void {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const see = (o.material as THREE.Material).transparent;
    o.castShadow = false;
    o.receiveShadow = !see;
  });
}

/** Fold every part that never moves into one mesh per material. */
function mergeStatic(root: THREE.Object3D, moving: readonly THREE.Object3D[]): void {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert();
  const buckets = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const old: THREE.Mesh[] = [];
  const walk = (o: THREE.Object3D): void => {
    if (moving.includes(o)) return;
    if (o instanceof THREE.Mesh && !(o.material as THREE.Material).transparent) {
      old.push(o);
      if (isShown(o, root)) {
        const list = buckets.get(o.material as THREE.Material) ?? [];
        list.push(o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)));
        buckets.set(o.material as THREE.Material, list);
      }
    }
    for (const c of o.children) walk(c);
  };
  walk(root);
  for (const m of old) {
    m.removeFromParent();
  }
  for (const [mat, geos] of buckets) {
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) throw new Error('guns: static merge failed');
    const mesh = new THREE.Mesh(merged, mat);
    mesh.userData.own = true;
    root.add(mesh);
  }
}

function isShown(o: THREE.Object3D, root: THREE.Object3D): boolean {
  for (let p: THREE.Object3D | null = o; p && p !== root; p = p.parent) if (!p.visible) return false;
  return true;
}

/** Free what this gun built for itself; the loaded models are shared. */
function disposeGeometry(root: THREE.Object3D): void {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    if (o.userData.own || o.material instanceof THREE.MeshBasicMaterial) o.geometry.dispose();
    if (o.material instanceof THREE.MeshBasicMaterial) o.material.dispose();
  });
}

/** Build one of the long guns with everything in `loadout` fitted. */
export function buildGun(id: BuiltGun, loadout: Loadout, env: THREE.Texture | null): GunAsset {
  const mats = fittingMaterials(env);
  const pts = POINTS[id];
  const style = GUNS[id].reloadStyle;
  const part = (name: string): THREE.Group => gunPart(id, name);
  const root = new THREE.Group();
  root.name = `gun_${id}`;
  root.scale.setScalar(SCALE);
  root.rotation.y = Math.PI;
  root.position.copy(OFFSET);

  const slide = hasPart(id, 'slide') ? part('slide') : new THREE.Group();
  const magazine = part(style === 'shell' ? 'shell' : 'mag');
  // Loose shells and clips are modelled lying on the origin.
  if (style !== 'mag') magazine.position.set(0, pts.magHand[1] + (style === 'shell' ? 0.16 : -0.7), pts.magHand[2]);
  const triggerPivot = part('trigger');
  root.add(part('body'), slide, magazine, triggerPivot);

  const { optic: om, muzzle: mm, under: um, side: sm } = pts.mount;
  let sightY = pts.ironY;
  let reticle: THREE.Object3D | null = null;
  if (loadout.optic) {
    const own = loadout.optic === 'reddot' && hasPart(id, 'optic') ? part('optic') : null;
    const o = buildOptic(loadout.optic, mats, false, own);
    if (!own) o.group.position.set(...om);
    root.add(o.group);
    sightY = own ? OWN_DOT_Y : om[1] + o.axis;
    reticle = o.reticle;
  }
  let crown = 0;
  if (loadout.muzzle === 'suppressor' && hasPart(id, 'suppressor')) {
    root.add(part('suppressor'));
    crown = OWN_SUPPRESSOR;
  } else if (loadout.muzzle) {
    const device = buildMuzzle(loadout.muzzle, mats, pts.bore);
    device.group.position.set(...mm);
    root.add(device.group);
    crown = device.length;
  }
  if (loadout.underbarrel) {
    const u = gunPart('parts', loadout.underbarrel, mats);
    u.position.set(...um);
    root.add(u);
  }
  const lens = new THREE.Vector3(...sm);
  const laser = lens.clone();
  if (loadout.side) {
    const s = buildSide(loadout.side, mats);
    s.group.position.set(...sm);
    root.add(s.group);
    lens.add(s.lens);
    laser.add(s.laser);
  }
  mergeStatic(root, [slide, magazine, triggerPivot]);
  // Loose shells and clips only show in the hand while loading.
  if (style !== 'mag') magazine.visible = false;
  setShadows(root);

  // The AUG has its own fold-down front grip.
  const vertical = loadout.underbarrel === 'vgrip' || id === 'aug';
  const hold = loadout.underbarrel === 'vgrip' ? rawToRoot(um[0], um[1] - 0.42, um[2]) : rawToRoot(...pts.support);
  const [half, bottom, top, round] = pts.guard;
  const holdShape: HoldShape = vertical
    ? { center: new THREE.Vector3(0, hold.y, hold.z), half: new THREE.Vector3(0.016, 0.05, 0.016), round: 0.015 }
    : { center: new THREE.Vector3(0, (bottom + top) / 2, hold.z), half: new THREE.Vector3(half, (top - bottom) / 2, 0.2), round };
  if (!vertical) hold.y = bottom;
  return {
    id, loadout, stats: resolveStats(id, loadout), root,
    slide, slideTravel: pts.slideTravel, magazine, triggerPivot,
    muzzle: anchor(root, 'muzzle', mm[0], mm[1], mm[2] + crown + 0.08),
    flashlightLens: anchor(root, 'lens', lens.x, lens.y, lens.z),
    laserEmitter: anchor(root, 'laser', laser.x, laser.y, laser.z),
    ejectPort: anchor(root, 'eject', ...pts.eject),
    sightY: rawToRoot(0, sightY, 0).y,
    reticle, hasLight: !!loadout.side, hasLaser: loadout.side === 'combo',
    long: true, support: hold, magHand: rawToRoot(...pts.magHand), verticalGrip: vertical, holdShape,
    strongHold: pts.stock && { pitch: pts.stock.pitch, roll: pts.stock.roll, shift: new THREE.Vector3(...pts.stock.shift) },
    boltHand: rawToRoot(...pts.boltHand), boltOver: !!pts.boltOver, magWell: new THREE.Vector3(0, style === 'mag' ? 0.9 : magazine.position.y, pts.magHand[2]), magRake: style === 'mag' ? 0.1 : 0,
    dispose: () => disposeGeometry(root),
  };
}

/** Sight axis of the MP5SD's own red dot, and the length of the AK Tactical's own suppressor. */
const OWN_DOT_Y = 2.2;
const OWN_SUPPRESSOR = 1.87;
/** Support palm against the strong hand on a pistol grip, weapon-root metres. */
const PISTOL_HOLD = new THREE.Vector3(-0.015, -0.042, -0.006);

/**
 * The supplied G17 GLB with attachments hung on it. The pistol meshes are
 * shared; only the extra hardware is created and removed per loadout.
 */
export function fitPistol(pistol: PistolAsset, loadout: Loadout, env: THREE.Texture | null): GunAsset {
  const mats = fittingMaterials(env);
  const extras: THREE.Object3D[] = [];
  const root = pistol.root;
  const slideZ = (pistol.slide.userData.baseZ ??= pistol.slide.position.z) as number;
  pistol.slide.position.z = slideZ;
  const add = (o: THREE.Object3D, onSlide = false): void => {
    root.add(o);
    setShadows(o);
    if (onSlide) {
      root.updateMatrixWorld(true);
      pistol.slide.attach(o);
    }
    extras.push(o);
  };
  const muzzlePos = pistol.muzzle.position.clone();
  let reticle: THREE.Object3D | null = null;
  // Factory sight line, measured on the supplied model.
  let sightY = 0.0625;
  if (loadout.optic) {
    const o = buildOptic(loadout.optic, mats, true);
    o.group.position.set(0, PISTOL.slideTop, PISTOL.opticZ);
    sightY = rawToRoot(0, PISTOL.slideTop + o.axis, 0).y;
    reticle = o.reticle;
    add(o.group, true);
  }
  if (loadout.muzzle) {
    const d = buildMuzzle(loadout.muzzle, mats, 0.05, 1.3);
    d.group.position.set(0, muzzlePos.y, muzzlePos.z - 0.1);
    muzzlePos.z += d.length;
    add(d.group);
  }
  pistol.magazine.geometry.computeBoundingBox();
  const box = pistol.magazine.geometry.boundingBox!.clone().applyMatrix4(pistol.magazine.matrix);
  if (loadout.magazine) {
    const g = gunPart('parts', 'pistol_mag', mats);
    // The grip rakes back, so the base plate sits behind the magazine's middle.
    g.position.set(0, box.min.y, box.min.z + 0.27);
    g.rotation.x = PISTOL.magTilt;
    add(g);
    pistol.magazine.attach(g);
  }
  const muzzle = anchor(root, 'fitted_muzzle', muzzlePos.x, muzzlePos.y, muzzlePos.z);
  // Raw GLB frame: top right of the slide, about 6 cm ahead of the chamber face.
  const ejectPort = new THREE.Object3D();
  ejectPort.position.set(-0.15, 1.188, 0.26);
  pistol.slide.add(ejectPort);
  extras.push(muzzle, ejectPort);
  return {
    id: 'g17', loadout, stats: resolveStats('g17', loadout), root,
    slide: pistol.slide, slideTravel: 0.36, magazine: pistol.magazine, triggerPivot: pistol.triggerPivot,
    muzzle, flashlightLens: pistol.flashlightLens, laserEmitter: pistol.laserEmitter, ejectPort,
    sightY, reticle, hasLight: true, hasLaser: true, long: false, support: PISTOL_HOLD.clone(), verticalGrip: false, holdShape: null,
    magHand: rawToRoot(0, box.min.y + 0.1, box.min.z + 0.27), boltHand: new THREE.Vector3(), boltOver: false,
    magWell: new THREE.Vector3(0, box.max.y, box.max.z - 0.2), magRake: Math.tan(PISTOL.magTilt),
    dispose: () => {
      for (const e of extras) {
        e.removeFromParent();
        disposeGeometry(e);
      }
    },
  };
}

/** Mount points on the supplied pistol, raw units. */
const PISTOL = { slideTop: 1.2, opticZ: -0.62, magTilt: 0.2 } as const;

export { ATTACHMENTS, GUNS };
export { loadGunModels } from './models';
