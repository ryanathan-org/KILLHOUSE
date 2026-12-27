import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PistolAsset } from '../weapon/ProceduralPistol';
import { buildMuzzle, buildOptic, buildSide, buildUnderbarrel } from './attachments';
import { ATTACHMENTS, GUNS, resolveStats, type GunId, type GunStats, type Loadout } from './catalog';
import { createGunMaterials, PartBuilder, type FinishColors, type GunMaterials } from './kit';
import { buildGunParts } from './models';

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
  /** Support hand targets in weapon-root metres; null for one-handed guns. */
  support: THREE.Vector3 | null;
  magHand: THREE.Vector3;
  /** Where the support hand closes the action after an empty reload (two-handed guns). */
  boltHand: THREE.Vector3;
  /** Magazine well, raw units: fresh magazines rock in about this point. */
  magWell: THREE.Vector3;
  /** How far the magazine slides back per unit it drops. */
  magRake: number;
  verticalGrip: boolean;
  dispose(): void;
}

const FINISHES: Record<string, FinishColors> = {
  stock: { receiver: 0x26282b, furniture: 0x1b1c1e },
  tan: { receiver: 0x6e5c43, furniture: 0x7a674c },
  olive: { receiver: 0x33382a, furniture: 0x414833 },
  grey: { receiver: 0x565b60, furniture: 0x484d52 },
};

const SCALE = 0.1;
const OFFSET = new THREE.Vector3(0, -0.06, -0.045);

/** Raw gun frame (10 cm units, +Z muzzle) to weapon-root metres (-Z muzzle). */
export function rawToRoot(x: number, y: number, z: number): THREE.Vector3 {
  return new THREE.Vector3(-x * SCALE, y * SCALE, -z * SCALE).add(OFFSET);
}

const materialCache = new Map<string, GunMaterials>();
function materialsFor(finish: string, env: THREE.Texture | null): GunMaterials {
  let m = materialCache.get(finish);
  if (!m) {
    m = createGunMaterials(env, FINISHES[finish] ?? FINISHES.stock);
    materialCache.set(finish, m);
  }
  return m;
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
    m.geometry.dispose();
  }
  for (const [mat, geos] of buckets) {
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) throw new Error('guns: static merge failed');
    root.add(new THREE.Mesh(merged, mat));
  }
}

function isShown(o: THREE.Object3D, root: THREE.Object3D): boolean {
  for (let p: THREE.Object3D | null = o; p && p !== root; p = p.parent) if (!p.visible) return false;
  return true;
}

function disposeGeometry(root: THREE.Object3D): void {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    o.geometry.dispose();
    if (o.material instanceof THREE.MeshBasicMaterial) o.material.dispose();
  });
}

/** Build one of the in-house guns with everything in `loadout` fitted. */
export function buildGun(id: Exclude<GunId, 'g17'>, loadout: Loadout, env: THREE.Texture | null): GunAsset {
  const mats = materialsFor(loadout.finish ?? 'stock', env);
  const parts = buildGunParts(id, mats, loadout);
  const root = new THREE.Group();
  root.name = `gun_${id}`;
  root.scale.setScalar(SCALE);
  root.rotation.y = Math.PI;
  root.position.copy(OFFSET);
  root.add(parts.body, parts.slide, parts.magazine, parts.irons);

  const triggerPivot = new THREE.Group();
  triggerPivot.position.set(0, 0.87, -0.13);
  const t = new PartBuilder();
  t.side('steel', [[0.0, 0.04], [0.06, 0.0], [0.03, -0.1], [0.08, -0.2], [0.03, -0.2], [-0.03, -0.1], [-0.03, 0.02]], 0.07, { bevel: 0.01 });
  triggerPivot.add(t.build(mats, 'trigger'));
  root.add(triggerPivot);

  const { optic: om, muzzle: mm, under: um, side: sm } = parts.mount;
  let sightY = parts.ironY;
  let reticle: THREE.Object3D | null = null;
  if (loadout.optic) {
    const o = buildOptic(loadout.optic, mats);
    o.group.position.set(...om);
    root.add(o.group);
    parts.irons.visible = false;
    sightY = om[1] + o.axis;
    reticle = o.reticle;
  }
  const bore = id === 'br12' ? 0.125 : id === 'lr7' ? 0.105 : id === 'kh4' ? 0.085 : 0.075;
  const device = buildMuzzle(loadout.muzzle, mats, bore);
  device.group.position.set(...mm);
  if (id === 'br12' && !loadout.muzzle) {
    device.group.visible = false;
    device.length = 0;
  }
  root.add(device.group);
  if (loadout.underbarrel) {
    const u = buildUnderbarrel(loadout.underbarrel, mats);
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
  mergeStatic(root, [parts.slide, parts.magazine, triggerPivot]);
  // The shotgun's loose shell only shows in the hand while loading.
  if (GUNS[id].reloadStyle === 'shell') parts.magazine.visible = false;
  setShadows(root);

  const vertical = loadout.underbarrel === 'vgrip';
  const hold = vertical ? rawToRoot(um[0], um[1] - 0.42, um[2]) : rawToRoot(...parts.support);
  return {
    id, loadout, stats: resolveStats(id, loadout), root,
    slide: parts.slide, slideTravel: parts.slideTravel, magazine: parts.magazine, triggerPivot,
    muzzle: anchor(root, 'muzzle', mm[0], mm[1], mm[2] + device.length + 0.08),
    flashlightLens: anchor(root, 'lens', lens.x, lens.y, lens.z),
    laserEmitter: anchor(root, 'laser', laser.x, laser.y, laser.z),
    ejectPort: anchor(root, 'eject', ...parts.eject),
    sightY: rawToRoot(0, sightY, 0).y,
    reticle, hasLight: !!loadout.side, hasLaser: loadout.side === 'combo',
    support: hold, magHand: rawToRoot(...parts.magHand), verticalGrip: vertical,
    boltHand: rawToRoot(...parts.boltHand), magWell: new THREE.Vector3(0, 0.8, parts.magHand[2]), magRake: 0.1,
    dispose: () => disposeGeometry(root),
  };
}

/**
 * The supplied G17 GLB with attachments hung on it. The pistol meshes are
 * shared; only the extra hardware is created and removed per loadout.
 */
export function fitPistol(pistol: PistolAsset, loadout: Loadout, env: THREE.Texture | null): GunAsset {
  const mats = materialsFor('stock', env);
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
    const p = new PartBuilder();
    p.box('black', [0.23, 0.5, 0.44], [0, -0.08, -0.02], undefined, 0.035);
    p.box('black', [0.26, 0.07, 0.49], [0, -0.34, -0.02], undefined, 0.03);
    const g = p.build(mats, 'pistol_extmag');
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
    sightY, reticle, hasLight: true, hasLaser: true, support: null, verticalGrip: false,
    magHand: rawToRoot(0, box.min.y + 0.1, box.min.z + 0.27), boltHand: new THREE.Vector3(),
    magWell: new THREE.Vector3(0, box.max.y, box.max.z - 0.2), magRake: Math.tan(PISTOL.magTilt),
    dispose: () => {
      for (const e of extras) {
        e.parent?.remove(e);
        disposeGeometry(e);
      }
    },
  };
}

/** Mount points on the supplied pistol, raw units. */
const PISTOL = { slideTop: 1.2, opticZ: -0.62, magTilt: 0.2 } as const;

export { ATTACHMENTS, GUNS };
