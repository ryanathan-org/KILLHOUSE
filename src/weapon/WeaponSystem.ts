import { MELEE_MS } from '../net/shared';
import * as THREE from 'three';
import type { BodycamRig } from '../camera/BodycamRig';
import { Spring, Spring3 } from '../core/Spring';
import { reloadBeats, sampleBeats } from './reloadMotion';
import type { InputManager } from '../core/InputManager';
import type { Physics } from '../core/Physics';
import type { SoundSynth } from '../audio/SoundSynth';
import type { Ballistics, ProbeHit } from './Ballistics';
import { DroppedMags } from './DroppedMags';
import { FpsArms, type PistolAsset, type SupportGrip } from './ProceduralPistol';
import { createHotCoreTexture } from '../fx/FxTextures';
import { LaserSight } from '../fx/LaserSight';
import type { CasingKind } from '../fx/Casings';
import { buildGun, fitPistol, rawToRoot, type GunAsset } from '../guns';
import { GUN_ORDER } from '../guns/catalog';
import { GUNS, type GunDef, type GunId, type GunStats, type Loadout } from '../guns/catalog';
import { DustField, type DustLightState } from '../fx/DustField';

// Slide cycling (seconds after the shot breaks). Blowback snaps the slide to
// the rear, it dwells at the stop, then the recoil spring accelerates it back
// into battery with a tiny settle bounce.
const SLIDE_LOCK_TIME = 0.029;
const SLIDE_RETURN_TIME = 0.057;
const SLIDE_SETTLE_TIME = 0.022;
const SLIDE_CYCLE_TOTAL = SLIDE_LOCK_TIME + SLIDE_RETURN_TIME + SLIDE_SETTLE_TIME;
// Horizontal recoil walk for a sustained burst (radians before scaling).
const RECOIL_YAW_PATTERN = [0.12, -0.34, 0.62, -0.78, 0.92, -0.55, 0.36, -0.2] as const;
// Cartridge case shape per gun's calibre.
const CASING_KIND: Record<GunId, CasingKind> = {
  g17: '9mm',
  mp5: '9mm',
  ak47: '762',
  akt: '762',
  aug: '556',
  garand: '3006',
  m4s: '12g',
  r870: '12g',
};

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Two-handed pistol carry (camera-local weaponRoot transform): low right, slightly
// canted. ADS blends to a square, centred iron-sight picture.
const HIP_POS = new THREE.Vector3(0.082, -0.072, -0.2);
const HIP_ROT = { x: 0.0, y: 0.055, z: 0.2 } as const;
const ADS_Z = -0.205;
// Two-handed guns: square to the lens, low right, stock beside the chest.
const LONG_HIP_POS = new THREE.Vector3(0.092, -0.182, -0.2);
const LONG_HIP_ROT = { x: 0.016, y: 0.04, z: 0.075 } as const;
const LONG_ADS_Z = -0.185;
const RAISE_TIME = 0.42;
const WEAPON_LIGHT = 58;

/** Smooth 0..1 ramp between two times. */
function ramp(t: number, a: number, b: number): number {
  const u = clamp01((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}

// Drawing a gun: it rises from below the lens.
const DRAW = { dropY: -0.58, dropZ: 0.03, dropPitch: 0.42, dropYaw: 0.08, dropRoll: -0.3 } as const;

// Magazine change, as fractions of the full (empty gun) reload time: the old
// magazine is released, falls away, a fresh one comes up under the well and is
// driven home, then the support hand closes the action. With a round still
// chambered the last step is skipped and the reload ends early.
interface MagTimes { grab: number; release: number; out: number; fresh: number; below: number; seat: number; bolt: number; early: number }
const LONG_MAG: MagTimes = { grab: 0.13, release: 0.15, out: 0.24, fresh: 0.35, below: 0.53, seat: 0.61, bolt: 0.8, early: 0.84 };
const PISTOL_MAG: MagTimes = { grab: 0.2, release: 0.15, out: 0.22, fresh: 0.24, below: 0.48, seat: 0.57, bolt: 0.72, early: 0.8 };
/** Long guns turn about this point while reloading, weapon-root metres. */
const STOCK_BUTT = new THREE.Vector3(0, -0.02, 0.2);
/** Extra time for the hand to leave the handguard before the first shell. */
const SHELL_LEAD = 0.28;
const HAND_RETURN = 0.32;
const X_AXIS = new THREE.Vector3(1, 0, 0);

/**
 * First-person weapon system: carry and ADS pose, semi / full auto / pump
 * firing, slide cycling and lock-back, trigger, reloads, weapon light, laser
 * and all weapon-mounted visuals. The active gun is a GunAsset, so every gun
 * and loadout runs through the same code.
 */
export class WeaponSystem {
  readonly weaponRoot = new THREE.Group();
  readonly gunPivot = new THREE.Group();
  readonly arms: FpsArms;

  magazineSize = 17;
  reserveMax = 68;
  ammo = 17;
  reserve = 68;

  flashlightOn = true;
  laserOn = true;

  isReloading = false;
  reloadTime = 0;
  reloadProgress = 0;

  shotsFired = 0;
  dryFires = 0;
  lastShotStrength = 1;

  /** Eye position and the direction of every pellet. */
  onShotFired?: (origin: THREE.Vector3, pellets: [number, number, number][]) => void;
  onDryFire?: () => void;

  private readonly camera: THREE.PerspectiveCamera;
  private readonly rig: BodycamRig;
  private readonly physics: Physics;
  private readonly audio: SoundSynth;
  private readonly ballistics: Ballistics;
  private readonly pistol: PistolAsset;
  private gun!: GunAsset;
  private def!: GunDef;
  private stats!: GunStats;
  /** Rounds left in guns that are not in hand. */
  private readonly carried = new Map<GunId, { ammo: number; reserve: number }>();
  private readonly built = new Map<GunId, { key: string; gun: GunAsset }>();
  private raise = 1;
  /** Frames between laser raycasts; the dot is extrapolated in between. */
  private probeEvery = 1;
  private probeTick = 0;
  private aimDistance = 60;
  private laserHit: ProbeHit | null = null;
  private readonly reloadTurn = new Spring3(230, 23);
  private readonly reloadMove = new Spring3(230, 23);
  private readonly supportHand = new THREE.Vector3();
  private readonly magBase = new THREE.Vector3();
  private readonly magBaseQuat = new THREE.Quaternion();
  private readonly droppedMags: DroppedMags;
  private handFrom: SupportGrip = 'under';
  private handTo: SupportGrip = 'under';
  private handMix = 0;
  /** Seconds since the last reload ended, while the hand travels back. */
  private handBack = HAND_RETURN;
  private readonly handLast = new THREE.Vector3();
  private readonly spotLight: THREE.SpotLight;
  private readonly fillLight: THREE.PointLight;
  private readonly laser: LaserSight;
  private readonly dust: DustField;
  private renderHeightPx = 800;
  private readonly dustFlashPos = new THREE.Vector3();
  private readonly dustFlashDir = new THREE.Vector3();
  private readonly dustLaserA = new THREE.Vector3();
  private readonly dustLaserB = new THREE.Vector3();
  private readonly dustLaserDir = new THREE.Vector3();
  private readonly dustCamPrev = new THREE.Vector3();
  private readonly dustWake = new THREE.Vector3();
  private readonly dustWakeTarget = new THREE.Vector3();
  private dustCamInit = false;
  private readonly dustLight: DustLightState = {
    flashOn: true,
    flashPos: new THREE.Vector3(),
    flashDir: new THREE.Vector3(0, 0, -1),
    flashColor: new THREE.Color(1, 1, 1),
    cosInner: 0.996,
    cosOuter: 0.896,
    laserOn: true,
    laserStart: new THREE.Vector3(),
    laserDir: new THREE.Vector3(0, 0, -1),
    laserLen: 20,
  };
  private readonly lensGlow: THREE.Sprite;
  private readonly lensGlowMaterial: THREE.SpriteMaterial;

  // Weapon springs (local offsets on top of aim pose).
  private readonly kickBack = new Spring(0, 290, 24, 1);
  private readonly kickPitch = new Spring(0, 220, 21, 1);
  private readonly kickYaw = new Spring(0, 190, 19, 1);
  private readonly kickRoll = new Spring(0, 210, 20, 1);
  private readonly triggerSpring = new Spring(0, 520, 30, 1);

  private cooldown = 0;
  /** 1 at the start of a strike with the gun, down to 0. */
  private strike = 0;
  private fireBuffer = 0;
  private triggerHold = 0;
  private elapsed = 0;
  private slideBase = new THREE.Vector3();
  private slideCycleTimer = -1;
  private slideLocked = false;
  private ejectedThisCycle = false;
  private reloadRounds = 0;
  private reloadTotal = 1;
  private burstIndex = 0;
  private lastShotAt = -10;

  private reloadEmpty = false;
  private reloadReleased = false;
  private reloadDropped = false;
  private reloadSeated = false;
  private reloadBolted = false;

  // Scratch objects.
  private readonly tmpV1 = new THREE.Vector3();
  private readonly tmpV2 = new THREE.Vector3();
  private readonly tmpLaserDir = new THREE.Vector3();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpBody = new THREE.Matrix4();
  private readonly tmpEye = new THREE.Vector3();
  private readonly tmpAimPoint = new THREE.Vector3();
  private readonly tmpPortPos = new THREE.Vector3();
  private readonly tmpPortRight = new THREE.Vector3();
  private readonly tmpPortForward = new THREE.Vector3();

  constructor(
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    rig: BodycamRig,
    physics: Physics,
    audio: SoundSynth,
    ballistics: Ballistics,
    pistol: PistolAsset,
    arms: FpsArms,
  ) {
    this.camera = camera;
    this.rig = rig;
    this.physics = physics;
    this.audio = audio;
    this.ballistics = ballistics;
    this.pistol = pistol;

    this.weaponRoot.name = 'weapon_root';
    this.weaponRoot.rotation.order = 'YXZ';
    camera.add(this.weaponRoot);

    this.gunPivot.name = 'gun_pivot';
    this.gunPivot.rotation.order = 'YXZ';
    this.weaponRoot.add(this.gunPivot);

    this.arms = arms;
    // The rigged strong arm rides the weapon root directly: weaponRoot is the
    // single carry transform for gun and arm, so the hand stays welded to the
    // grip through sway, ADS, recoil and the reload drop. The rig root sits at
    // its shoulder offset in mount space.
    this.weaponRoot.add(this.arms.root);
    this.arms.setMount(new THREE.Vector3(), new THREE.Quaternion());

    // --- Weapon-mounted SureFire-style light ---------------------------------
    // Moderate candela: enough to read the bay at range, but close walls no
    // longer blow out under the dark-scene auto exposure.
    this.spotLight = new THREE.SpotLight(0xe4efff, WEAPON_LIGHT, 30, 0.46, 0.82, 2);
    this.spotLight.castShadow = true;
    this.spotLight.shadow.mapSize.set(1024, 1024);
    this.spotLight.shadow.camera.near = 0.14;
    this.spotLight.shadow.camera.far = 24;
    this.spotLight.shadow.bias = -0.00045;
    this.spotLight.shadow.normalBias = 0.022;
    this.spotLight.shadow.radius = 2.2;
    // Deepen the shadow map range slightly so beam edges stay crisp.
    this.spotLight.shadow.camera.updateProjectionMatrix();

    // Soft camera-side fill so the gloves and slide stay readable in the dark.
    this.fillLight = new THREE.PointLight(0x9db3c8, 0.05, 2.6, 2);
    this.fillLight.position.set(0.1, 0.16, 0.1);
    camera.add(this.fillLight);

    // Subtle lens bloom at the Olight bezel (raw model units = decimetres).
    const lensGlowTex = createHotCoreTexture(96);
    this.lensGlowMaterial = new THREE.SpriteMaterial({
      map: lensGlowTex,
      color: new THREE.Color(1.2, 1.45, 1.8),
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.lensGlow = new THREE.Sprite(this.lensGlowMaterial);
    this.lensGlow.scale.set(0.06, 0.06, 1);
    this.lensGlow.renderOrder = 7;

    // --- Aiming laser (ribbon beam, projected dot, local spot light) ----------
    this.laser = new LaserSight(scene);
    this.dust = new DustField(scene);
    this.droppedMags = new DroppedMags(scene, (at) => this.audio.magDrop(at));
    this.equip('g17', {});
    this.raise = 1;
  }

  /** Put a gun with this loadout in the hands. Rounds left are remembered. */
  equip(id: GunId, loadout: Loadout): void {
    const old = this.gun;
    if (old) {
      this.carried.set(old.id, { ammo: this.ammo, reserve: this.reserve });
      this.restoreMag();
      this.gunPivot.remove(old.root);
      if (old.id === 'g17') old.dispose();
    }
    const gun = id === 'g17' ? fitPistol(this.pistol, loadout, this.pistol.environment) : this.builtGun(id, loadout);
    this.gun = gun;
    this.def = GUNS[id];
    this.stats = gun.stats;
    this.gunPivot.add(gun.root);
    this.arms.fit(gun.long, this.homeGrip, gun.support, gun.holdShape, gun.strongHold);
    this.slideBase.copy(gun.slide.position);
    this.magBase.copy(gun.magazine.position);
    this.magBaseQuat.copy(gun.magazine.quaternion);

    this.magazineSize = gun.stats.magSize;
    this.reserveMax = gun.stats.reserve;
    const kept = this.carried.get(id);
    this.ammo = Math.min(kept?.ammo ?? this.magazineSize, this.magazineSize);
    this.reserve = kept?.reserve ?? this.reserveMax;

    const lens = gun.flashlightLens.position;
    // Lights ride the weapon root so they stay on while a scope hides the gun.
    // The beam starts level with the muzzle so it never burns out the barrel.
    this.spotLight.position.copy(rawToRoot(lens.x, lens.y, Math.max(lens.z, gun.long || loadout.muzzle ? gun.muzzle.position.z : lens.z)));
    this.spotLight.target.position.copy(rawToRoot(lens.x, lens.y, lens.z + 80));
    this.lensGlow.position.set(lens.x, lens.y, lens.z + 0.06);
    this.weaponRoot.add(this.spotLight, this.spotLight.target);
    gun.root.add(this.lensGlow);

    this.rig.adsZoom = gun.stats.zoom;
    this.rig.adsTime = gun.stats.aimTime;
    this.handBack = HAND_RETURN;

    this.isReloading = false;
    this.reloadProgress = 0;
    this.slideLocked = this.ammo === 0 && this.def.reloadStyle !== 'shell';
    this.slideCycleTimer = -1;
    this.cooldown = RAISE_TIME * 0.8;
    this.fireBuffer = 0;
    this.raise = 0;
    this.syncLightVisuals();
  }

  /** Guns stay built between switches, so changing gun costs nothing. */
  private builtGun(id: Exclude<GunId, 'g17'>, loadout: Loadout): GunAsset {
    const key = JSON.stringify(loadout);
    const kept = this.built.get(id);
    if (kept?.key === key) return kept.gun;
    kept?.gun.dispose();
    const gun = buildGun(id, loadout, this.pistol.environment);
    this.built.set(id, { key, gun });
    return gun;
  }

  /** Build every gun not in hand, as fitted; the caller draws them once while loading. */
  prebuild(fitted: Record<GunId, Loadout>): THREE.Object3D[] {
    return GUN_ORDER.flatMap((id) => (id === 'g17' || id === this.gun.id ? [] : [this.builtGun(id, fitted[id]).root]));
  }

  get loudness(): number {
    return this.stats.loudness;
  }

  get gunId(): GunId {
    return this.gun.id;
  }

  get hasLight(): boolean {
    return this.gun.hasLight;
  }

  /** Hands are on something else: the trigger does nothing. */
  stowed = false;
  /** Not drawn at all. */
  hidden = false;

  /** True while the weapon light needs its shadow map. */
  get lightLit(): boolean {
    return this.spotLight.intensity > 0;
  }

  /** Trigger pulled: running stops so the gun can come up. */
  get wantsFire(): boolean {
    return this.fireBuffer > 0;
  }

  get hasLaser(): boolean {
    return this.gun.hasLaser;
  }

  get zoom(): number {
    return this.stats.zoom;
  }

  /** 0..1 while looking through magnified glass, else 0. */
  get scopeBlend(): number {
    return this.gun.stats.zoom > 1 ? ramp(this.rig.adsBlend, 0.72, 0.92) : 0;
  }

  // -------------------------------------------------------------------------
  // Input-facing queries used by main before rig/physics update
  // -------------------------------------------------------------------------

  /**
   * Aiming down sights. Holding aim while sprinting breaks the sprint; the
   * caller resumes sprinting automatically on release if Shift + forward are
   * still held.
   */
  getAdsRequest(input: InputManager, _forwardInput: number, _sprintHeld: boolean): number {
    if (this.isReloading) return 0;
    if (!input.isMouseDown(2)) return 0;
    return 1;
  }

  getSpeedScale(adsHeld: boolean): number {
    const base = this.stats.mobility;
    if (this.isReloading) return 0.86 * base;
    if (adsHeld) return 0.64 * base;
    return base;
  }

  get reloadFraction(): number {
    return this.isReloading ? this.reloadProgress : 0;
  }

  get canReload(): boolean {
    return !this.isReloading && this.ammo < this.magazineSize && this.reserve > 0;
  }

  toggleLight(): void {
    if (!this.gun.hasLight) return;
    this.flashlightOn = !this.flashlightOn;
    this.syncLightVisuals();
    this.audio.flashlightClick();
  }

  toggleLaser(): void {
    if (!this.gun.hasLaser) return;
    this.laserOn = !this.laserOn;
    this.syncLightVisuals();
    this.audio.flashlightClick();
  }

  // -------------------------------------------------------------------------
  // Main tick
  // -------------------------------------------------------------------------

  update(dt: number, input: InputManager): void {
    const stepDt = Math.min(Math.max(dt, 0.0001), 0.05);
    this.elapsed += stepDt;
    this.cooldown = Math.max(0, this.cooldown - stepDt);
    this.triggerHold = Math.max(0, this.triggerHold - stepDt);

    if (input.wasPressed('KeyF')) this.toggleLight();
    if (input.wasPressed('KeyT')) this.toggleLaser();
    this.strike = Math.max(0, this.strike - stepDt / (MELEE_MS / 1000));
    if (input.wasPressed('KeyR')) this.tryStartReload();

    if (this.isReloading) {
      this.updateReload(stepDt, input);
    }
    this.raise = Math.min(1, this.raise + stepDt / RAISE_TIME);

    this.kickBack.step(stepDt, 0);
    this.kickPitch.step(stepDt, 0);
    this.kickYaw.step(stepDt, 0);
    this.kickRoll.step(stepDt, 0);

    this.updatePose(stepDt);
    this.updateSlideAndTrigger(stepDt);
    // The strong arm is re-solved onto the grip every frame; the whole rig
    // drops and rises with weaponRoot during the reload.
    this.weaponRoot.updateMatrix();
    this.arms.pose(this.tmpBody.copy(this.weaponRoot.matrix).invert(), this.updateSupportHand(stepDt), this.handFrom, this.handTo, this.handMix);
    this.droppedMags.update(stepDt);

    // Matrices must be current before querying anchors and firing.
    this.camera.updateMatrixWorld(true);

    // A click is remembered briefly. Holding only fires while held, so one tap is one bullet.
    if (this.stowed) this.fireBuffer = 0;
    else if (input.wasPressed('Mouse0')) this.fireBuffer = 0.14;
    else if (this.def.auto && this.ammo > 0 && input.isMouseDown(0)) this.fireBuffer = Math.max(this.fireBuffer, 0.001);
    else if (this.rig.sprintBlend < 0.3) this.fireBuffer = Math.max(0, this.fireBuffer - stepDt);

    // Out of a sprint the gun has to come up first.
    if (this.fireBuffer > 0 && this.cooldown <= 0 && !this.isReloading && !this.strike && this.rig.sprintBlend < 0.3) {
      this.fireBuffer = 0;
      if (this.ammo > 0) {
        this.shoot();
      } else {
        this.cooldown = 0.19;
        this.triggerHold = 0.07;
        this.dryFires += 1;
        this.audio.dryFire();
        this.onDryFire?.();
      }
    }

    this.updateLaser();
    // A lit reticle is collimated: only an eye behind the sight can see it.
    if (this.gun.reticle) this.gun.reticle.visible = this.rig.adsBlend > 0.6;
    // Behind magnified glass the scope view replaces the gun.
    this.gunPivot.visible = this.arms.root.visible = this.scopeBlend < 0.6 && !this.hidden;
    this.updateDust(stepDt);
  }

  /** Called by main whenever the canvas backing-store height changes. */
  setRenderHeight(px: number): void {
    if (px > 0) this.renderHeightPx = px;
  }

  /**
   * Feed the musty-air dust field: motes flare inside the weapon flashlight
   * cone and glint red where they drift through the aiming-laser beam.
   */
  private updateDust(dt: number): void {
    this.spotLight.getWorldPosition(this.dustFlashPos);
    this.spotLight.target.getWorldPosition(this.dustLaserA);
    this.dustFlashDir.copy(this.dustLaserA).sub(this.dustFlashPos).normalize();

    // Camera velocity creates a soft wake: the cloud lags slightly behind and
    // individual motes swirl at their own rate (handled in the shader).
    this.camera.getWorldPosition(this.tmpV1);
    if (this.dustCamInit) {
      const invDt = 1 / Math.max(dt, 0.001);
      this.dustWakeTarget.copy(this.tmpV1).sub(this.dustCamPrev).multiplyScalar(-invDt * 0.055);
      const wl = this.dustWakeTarget.length();
      if (wl > 0.45) this.dustWakeTarget.multiplyScalar(0.45 / wl);
    } else {
      this.dustWakeTarget.set(0, 0, 0);
      this.dustCamInit = true;
    }
    this.dustCamPrev.copy(this.tmpV1);
    this.dustWake.lerp(this.dustWakeTarget, 1 - Math.exp(-dt * 5));

    const hasLaser = this.laser.getBeam(this.dustLaserA, this.dustLaserB);
    this.dustLaserDir.copy(this.dustLaserB).sub(this.dustLaserA);
    const laserLength = this.dustLaserDir.length();
    if (laserLength > 1e-4) this.dustLaserDir.multiplyScalar(1 / laserLength);
    else this.dustLaserDir.set(0, 0, -1);

    const angle = this.spotLight.angle;
    const penumbra = this.spotLight.penumbra;
    const state = this.dustLight;
    state.flashOn = this.lightLit;
    state.flashPos.copy(this.dustFlashPos);
    state.flashDir.copy(this.dustFlashDir);
    state.flashColor.copy(this.spotLight.color);
    state.cosOuter = Math.cos(angle);
    state.cosInner = Math.cos(angle * (1 - penumbra));
    state.laserOn = hasLaser;
    if (hasLaser) {
      state.laserStart.copy(this.dustLaserA);
      state.laserDir.copy(this.dustLaserDir);
      state.laserLen = laserLength;
    }
    this.dust.update(this.camera, this.renderHeightPx, state, this.dustWake, this.elapsed);
  }

  // -------------------------------------------------------------------------
  // Firing
  // -------------------------------------------------------------------------

  /** Punch the gun forward at someone close. False while the hands are busy. */
  melee(): boolean {
    if (this.strike || this.isReloading) return false;
    this.strike = 1;
    this.rig.addPositionJolt(0.012, -0.03);
    this.audio.footstep('rubber', true);
    return true;
  }

  private shoot(): void {
    const origin = this.camera.getWorldPosition(new THREE.Vector3());
    const direction = this.findAim().clone().sub(origin).normalize();
    const muzzleWorld = this.gun.muzzle.getWorldPosition(new THREE.Vector3());

    this.ammo -= 1;
    this.cooldown += 60 / this.stats.rpm;
    this.triggerHold = Math.min(0.075, 30 / this.stats.rpm);
    this.shotsFired += 1;
    this.lastShotStrength = 1.0 + Math.random() * 0.25;
    this.slideLocked = this.ammo === 0 && this.def.reloadStyle !== 'shell';
    this.slideCycleTimer = 0;
    this.ejectedThisCycle = false;

    const ads = clamp01(this.rig.adsBlend);
    const kick = this.stats.recoil * (1 - 0.18 * this.physics.crouch);
    const adsK = (1 - 0.26 * ads) * kick;
    // Taps barely lift the sights; holding the trigger climbs to full recoil.
    const random = () => Math.random() * 2 - 1;

    // Sustained fire walks sideways in a predictable-ish burst pattern while
    // the first shot stays almost purely vertical.
    if (this.elapsed - this.lastShotAt > Math.max(0.2, 75 / this.stats.rpm)) this.burstIndex = 0;
    this.lastShotAt = this.elapsed;
    const burstYaw = RECOIL_YAW_PATTERN[this.burstIndex % RECOIL_YAW_PATTERN.length];
    this.burstIndex += 1;
    const climb = this.def.auto ? Math.min(1.1, 0.4 + 0.14 * (this.burstIndex - 1)) : 0.55;
    const gunYawKick = (burstYaw * 0.2 + random() * 0.16) * adsK;
    // The same sideways walk every burst, so it can be learned.
    const camYawKick = (burstYaw * 0.42 + random() * 0.08) * adsK * climb;

    this.kickBack.impulse(0.72 * adsK);
    this.kickPitch.impulse((0.7 + Math.random() * 0.16) * adsK);
    this.kickYaw.impulse(gunYawKick);
    this.kickRoll.impulse(random() * 0.46 * adsK);

    // Violent camera impulse (upward muzzle climb + burst yaw/roll twist).
    this.rig.addRecoil((1.95 + Math.random() * 0.12) * kick * climb, camYawKick, random() * 0.5 * adsK * climb);
    this.rig.addPositionJolt(random() * 0.03 * kick * climb, 0.032 * kick * climb);

    // The first bullet from a standstill goes exactly where the gun points. Holding the
    // trigger opens the cone, moving opens it a lot.
    const speedNorm = clamp01(this.physics.groundSpeed / this.physics.walkSpeed);
    const { pellets } = this.def;
    // Shot patterns do not tighten on the sights, bullets do.
    const spray = clamp01((this.burstIndex - 1) / 8);
    const cone = pellets > 1 ? 0.0011 : lerp(0.014, 0.007, ads) * spray;
    const spreadRad = (cone * this.stats.spread + (speedNorm > 0.35 ? lerp(0.028, 0.012, ads) * speedNorm : 0)) * (this.physics.sliding ? 1.3 : 1 - 0.3 * this.physics.crouch);
    const flown: [number, number, number][] = [];
    for (let i = 0; i < pellets; i++) {
      flown.push(this.ballistics.fire(origin, direction, muzzleWorld, spreadRad, i === 0 ? this.stats.flash : -1).clone().normalize().toArray());
    }
    this.audio.shot(this.gun.id, this.stats.loudness);
    this.onShotFired?.(origin, flown);
  }

  /** Called once per shot when the slide clears the ejection port. */
  private ejectCasing(): void {
    this.camera.updateMatrixWorld(true);
    this.gun.ejectPort.getWorldPosition(this.tmpPortPos);
    this.tmpPortRight.setFromMatrixColumn(this.camera.matrixWorld, 0).normalize();
    this.camera.getWorldDirection(this.tmpPortForward);
    // Clear the gun body and keep the case ahead of the lens: the bullpup
    // port sits beside the cheek and would spawn behind the near plane.
    const cameraPos = this.camera.getWorldPosition(this.tmpV1);
    const ahead = this.tmpV2.copy(this.tmpPortPos).sub(cameraPos).dot(this.tmpPortForward);
    const minAhead = 0.3;
    if (ahead < minAhead) this.tmpPortPos.addScaledVector(this.tmpPortForward, minAhead - ahead);
    this.tmpPortPos.addScaledVector(this.tmpPortRight, 0.03);
    this.tmpPortPos.y += 0.015;
    this.ballistics.ejectCasing(
      this.tmpPortPos,
      this.tmpPortRight,
      this.tmpPortForward,
      0.92 + Math.random() * 0.2,
      CASING_KIND[this.gun.id],
      this.physics.velocity,
    );
  }

  // -------------------------------------------------------------------------
  // Reload state machine
  // -------------------------------------------------------------------------

  /** Every gun full again, for a fresh start. */
  restock(): void {
    this.carried.clear();
    this.equip(this.gun.id, this.gun.loadout);
    this.carried.clear();
    this.ammo = this.magazineSize;
    this.reserve = this.reserveMax;
    this.slideLocked = false;
  }

  /** Top the reserve back up from an ammo crate. */
  refillReserve(): void {
    this.reserve = this.reserveMax;
    this.carried.clear();
  }

  private tryStartReload(): void {
    if (!this.canReload) return;
    this.isReloading = true;
    this.reloadTime = this.def.reloadStyle === 'shell' ? -SHELL_LEAD : 0;
    this.reloadProgress = 0;
    // No round is ever lost: what is left in the old magazine goes back to the spares.
    const shells = this.def.reloadStyle === 'shell';
    this.reloadRounds = shells ? Math.min(this.magazineSize - this.ammo, this.reserve) : Math.min(this.magazineSize, this.reserve + this.ammo);
    this.reloadTotal = this.reloadRounds;
    this.reloadEmpty = this.ammo === 0;
    this.reloadReleased = false;
    this.reloadDropped = false;
    this.reloadSeated = false;
    this.reloadBolted = false;
    this.fireBuffer = 0;
    this.triggerHold = 0;
  }

  private updateReload(dt: number, input: InputManager): void {
    this.reloadTime += dt;
    const u = this.reloadTime / this.stats.reload;
    if (this.def.reloadStyle === 'shell') {
      this.reloadProgress = clamp01((this.reloadTotal - this.reloadRounds + Math.min(u, 1)) / this.reloadTotal);
      if (u < 1) return;
      this.ammo += 1;
      this.reserve -= 1;
      this.reloadRounds -= 1;
      this.audio.magInsert(this.gun.id);
      this.kickPitch.impulse(0.22);
      // Pulling the trigger stops loading after the shell in hand.
      if (this.reloadRounds > 0 && !input.isMouseDown(0)) this.reloadTime = 0;
      else this.endReload();
      return;
    }
    const T = this.magTimes;
    const end = this.reloadEmpty ? 1 : T.early;
    this.reloadProgress = clamp01(u / end);
    if (!this.reloadReleased && u >= T.release) {
      this.reloadReleased = true;
      this.audio.magRelease(this.gun.id);
      this.kickRoll.impulse(-0.25);
    }
    if (!this.reloadDropped && u >= T.out) {
      this.reloadDropped = true;
      this.reserve += this.ammo;
      this.ammo = 0;
      // Long guns: the hand throws it aside. Pistol: it falls out on its own.
      const fling = this.gun.long ? 0.7 : 0.15;
      const v = this.tmpV1.setFromMatrixColumn(this.camera.matrixWorld, 0).multiplyScalar(-fling);
      v.y = this.gun.long ? -0.7 : -1.4;
      this.droppedMags.drop(this.gun.magazine, v);
    }
    if (!this.reloadSeated && u >= T.seat) {
      this.reloadSeated = true;
      this.ammo = this.reloadRounds;
      this.reserve -= this.reloadRounds;
      this.audio.magInsert(this.gun.id);
      this.kickPitch.impulse(0.6);
      this.kickRoll.impulse(0.4);
    }
    if (this.reloadEmpty && !this.reloadBolted && u >= T.bolt) {
      this.reloadBolted = true;
      this.slideLocked = false;
      // Join the firing cycle where the slide starts forward, brass already out.
      this.slideCycleTimer = SLIDE_LOCK_TIME;
      this.ejectedThisCycle = true;
      this.audio.action(this.gun.id);
      this.kickPitch.impulse(-0.35);
      this.kickBack.impulse(-0.12);
    }
    if (u >= end) this.endReload();
  }

  private get magTimes(): MagTimes {
    return this.gun.long ? LONG_MAG : PISTOL_MAG;
  }

  private endReload(): void {
    this.isReloading = false;
    this.reloadProgress = 0;
    this.arms.keepPose();
    this.handBack = 0;
    this.restoreMag();
    if (this.def.reloadStyle === 'shell') {
      // Rack the pump once so the gun reads as ready.
      this.slideCycleTimer = 0;
      this.ejectedThisCycle = true;
    }
  }

  private restoreMag(): void {
    const mag = this.gun.magazine;
    mag.position.copy(this.magBase);
    mag.quaternion.copy(this.magBaseQuat);
    mag.visible = this.def.reloadStyle === 'mag' || this.def.reloadStyle === 'swap';
  }

  /** How the support hand holds this gun when it is not busy. */
  private get homeGrip(): SupportGrip {
    return !this.gun.long ? 'cup' : this.gun.verticalGrip ? 'vertical' : 'under';
  }

  /** Move the magazine `down` raw units out of its well, tipped by `rock`. */
  private placeMag(down: number, rock: number, side = 0): void {
    const { magazine, magWell, magRake } = this.gun;
    const turn = this.tmpQuat.setFromAxisAngle(X_AXIS, rock);
    magazine.quaternion.copy(turn).multiply(this.magBaseQuat);
    magazine.position.copy(this.magBase).sub(magWell).applyQuaternion(turn).add(magWell);
    magazine.position.x += side;
    magazine.position.y -= down;
    magazine.position.z -= down * magRake;
  }

  /**
   * Support hand target in weapon space, and the holds it blends between. It
   * rides the handguard (or pump); while reloading it carries the magazine or
   * shell and closes the action. 
   */
  private updateSupportHand(dt: number): THREE.Vector3 {
    const { long, support, magHand, boltHand } = this.gun;
    const home = this.homeGrip;
    const out = this.supportHand.copy(support);
    if (this.def.pump) out.z += (this.slideBase.z - this.gun.slide.position.z) * 0.1;
    const hold = (from: SupportGrip, to: SupportGrip, mix: number): void => {
      this.handFrom = from;
      this.handTo = to;
      this.handMix = mix;
    };

    if (!this.isReloading) {
      this.handBack = Math.min(HAND_RETURN, this.handBack + dt);
      const back = ramp(this.handBack, 0, HAND_RETURN);
      hold('last', home, back);
      return back < 1 ? out.lerp(this.handLast, 1 - back) : out;
    }

    const u = this.reloadTime / this.stats.reload;
    if (this.def.reloadStyle === 'shell') {
      // One cycle per shell: down to the belt, back up, push into the tube. The
      // cycle starts where the last one ended, so the hand never jumps.
      const first = this.reloadRounds === this.reloadTotal;
      const drop = ramp(u, first ? -SHELL_LEAD / this.stats.reload : 0, 0.34);
      const up = ramp(u, 0.36, 0.72);
      const push = ramp(u, 0.74, 0.97);
      this.gun.magazine.visible = u > 0.34 && u < 0.97;
      this.placeMag(1.9 * (1 - up) + 0.1 * (1 - push), -0.5 * (1 - ramp(u, 0.5, 0.76)), 0.5 * (1 - up));
      this.gun.magazine.position.z += 0.32 * push;
      const low = drop * (1 - up);
      const reach = this.tmpV2.copy(magHand);
      reach.x -= 0.05 * low;
      reach.y -= 0.19 * low;
      reach.z += 0.05 * low - 0.032 * (first ? push : Math.max(push, 1 - drop));
      const go = first ? drop : 1;
      hold(home, 'mag', go);
      return this.handLast.copy(out.lerp(reach, go));
    }

    const T = this.magTimes;
    const mag = this.gun.magazine;
    const reach = this.tmpV2.copy(magHand);
    const fresh = u >= T.fresh;
    const rise = ramp(u, T.fresh, T.below);
    const push = clamp01((u - T.below) / (T.seat - T.below)) ** 2;
    if (this.def.reloadStyle === 'clip') {
      // The spent clip springs out by itself. The hand fetches a full one, brings
      // it up beside the receiver, over the top, and thumbs it down.
      const pop = clamp01((u - T.release) / (T.out - T.release));
      const over = ramp(rise, 0.45, 1);
      const side = 2 * (1 - over);
      const up = fresh ? lerp(lerp(-2.4, 0.8, ramp(rise, 0, 0.7)), 0, push) : 2.2 * pop;
      this.placeMag(-up, 0, fresh ? side : -0.5 * pop);
      mag.visible = fresh ? u < T.seat : u > T.release && u < T.out;
      const low = fresh ? 1 : ramp(u, 0, T.fresh);
      reach.x -= 0.1 * side;
      reach.y += 0.1 * (fresh ? up : -2.4);
      out.lerp(reach, low);
      hold(home, 'press', low);
    } else {
      // Magazine travel in raw units below the well: ripped out, then the fresh one.
      const pull = ramp(u, T.release, T.out);
      const down = fresh ? lerp(lerp(3.6, 0.75, rise), 0, push) : 1.2 * pull;
      const side = fresh ? 0.9 * (1 - rise) : 0;
      // Long magazines hook in at the front and rock back, and come out the same way.
      this.placeMag(down, fresh ? -0.32 * (1 - rise) - 0.1 * (1 - push) : long ? -0.3 * pull : 0, side);
      mag.visible = u < T.out || fresh;
      // Between magazines the hand keeps going down to the belt.
      const handDown = fresh ? down : long ? lerp(1.2 * pull, 3.6, ramp(u, T.out, T.fresh)) : 3.6;
      reach.x -= (fresh ? side : long ? 0.9 * ramp(u, T.out, T.fresh) : 0.9) * 0.1;
      reach.y -= handDown * 0.1;
      reach.z += handDown * 0.1 * this.gun.magRake;
      const onMag = ramp(u, 0, T.grab);
      out.lerp(reach, onMag);
      hold(home, 'mag', onMag);
    }
    const grab = this.handTo;
    // The pistol's slide is let go by the strong thumb, so its free hand leaves.
    const close = this.reloadEmpty && this.def.reloadStyle === 'mag';
    const left = ramp(u, T.seat + 0.02, close ? T.bolt - 0.07 : T.early);
    if (left > 0) {
      // Seated: go and close the action, or straight back to the handguard.
      const from = this.tmpAimPoint.copy(out);
      out.copy(support);
      let grip: SupportGrip = home;
      if (close) {
        const home3 = this.tmpEye.copy(out);
        const slapped = this.gun.id === 'mp5';
        out.copy(boltHand);
        grip = this.gun.boltOver ? 'press' : 'slap';
        // Haul the handle back and let it fly; the MP5's is knocked down instead.
        const haul = ramp(u, T.bolt - 0.06, T.bolt);
        if (slapped) out.y += 0.075 - 0.11 * haul;
        else out.z += 0.055 * haul;
        const back = ramp(u, T.bolt + 0.01, 0.98);
        out.lerp(home3, back);
        out.x -= 0.07 * Math.sin(Math.PI * back);
        if (back > 0) {
          hold(grip, home, back);
          return this.handLast.copy(out);
        }
      }
      out.lerpVectors(from, out, left);
      // Swing out round the receiver instead of through it.
      const arc = Math.sin(Math.PI * left);
      out.x -= 0.08 * arc;
      if (this.gun.boltOver && close) out.y += 0.015 * arc;
      hold(grab, grip, left);
    }
    return this.handLast.copy(out);
  }

  // -------------------------------------------------------------------------
  // Base weapon pose (hip / ADS / sprint / recoil / sway)
  // -------------------------------------------------------------------------

  private updatePose(dt: number): void {
    const lag = this.rig.getWeaponLag();
    const ads = clamp01(this.rig.adsBlend) * (1 - clamp01(this.rig.sprintBlend));
    const sprint = clamp01(this.rig.sprintBlend);

    const bobAmp = this.rig.bobBlendValue * this.rig.bobScale * (1 - 0.72 * ads) * (1 + 0.38 * sprint);
    const phase = this.physics.bobPhase;
    const bobX = Math.sin(phase) * 0.006 * bobAmp + Math.sin(this.elapsed * 0.7) * 0.0009;
    const bobY = Math.sin(phase * 2) * 0.0065 * bobAmp + Math.sin(this.elapsed * 1.32) * 0.0014;

    // Two-handed carry: low right, slide top readable, muzzle pointing
    // forward-left toward centre. ADS blends onto the camera axis, squared up on the factory sight line.
    const carry = 1 - ads;

    const long = this.gun.long;
    const drop = (1 - this.raise) ** 3;
    // Reload beats, followed by springs so the gun has weight. Let go near the end.
    if (this.isReloading) sampleBeats(reloadBeats(this.gun.id, this.def.reloadStyle, this.reloadEmpty), this.reloadTime / this.stats.reload, this.reloadTurn.target, this.reloadMove.target);
    else {
      this.reloadTurn.target.set(0, 0, 0);
      this.reloadMove.target.set(0, 0, 0);
    }
    const turn = this.reloadTurn.step(dt);
    const move = this.reloadMove.step(dt);
    const hip = long ? LONG_HIP_POS : HIP_POS;
    const hipRot = long ? LONG_HIP_ROT : HIP_ROT;
    // The sight line lands on the lens axis whatever optic is fitted.
    const adsY = -this.gun.sightY;
    const adsZ = long ? LONG_ADS_Z : ADS_Z;

    // Out fast, back slower.
    const gone = 1 - this.strike;
    const punch = this.strike ? (gone < 0.2 ? Math.sin((gone / 0.2) * Math.PI / 2) : Math.cos(((gone - 0.2) / 0.8) * Math.PI / 2) ** 2) : 0;
    const px = lerp(hip.x, 0, ads) + bobX + 0.03 * sprint + 0.015 * drop;
    const py = lerp(hip.y, adsY, ads) + bobY - (long ? 0.03 : 0.088) * sprint + DRAW.dropY * drop;
    const pz = lerp(hip.z, adsZ, ads) + this.kickBack.value + 0.036 * sprint + DRAW.dropZ * drop - 0.2 * punch;

    const swayScale = 1 - 0.42 * ads;
    const rx = hipRot.x * carry + sprint * (long ? -0.24 : -0.36) + lag.pitch * swayScale + this.kickPitch.value * (1 - 0.15 * ads) + DRAW.dropPitch * drop;
    const ry = hipRot.y * carry + sprint * (long ? 0.62 : 0.2) + lag.yaw * swayScale + this.kickYaw.value + DRAW.dropYaw * drop + 0.35 * punch;
    const rz = hipRot.z * carry + sprint * 0.25 + lag.roll * swayScale + this.kickRoll.value + DRAW.dropRoll * drop;

    const { position, rotation } = this.weaponRoot;
    position.set(px, py, pz).add(move);
    if (long) position.add(this.tmpV1.copy(STOCK_BUTT).applyEuler(rotation.set(rx, ry, rz)));
    rotation.set(rx + turn.x, ry + turn.y, rz + turn.z);
    if (long) position.sub(this.tmpV1.copy(STOCK_BUTT).applyEuler(rotation));
  }

  private updateSlideAndTrigger(dt: number): void {
    this.triggerSpring.step(dt, this.triggerHold > 0 && !this.isReloading ? 1 : 0);
    this.gun.triggerPivot.rotation.x = this.triggerSpring.value * 0.38;

    if (this.slideCycleTimer >= 0 && this.def.pump) {
      // Pump: dwell on the recoil, haul back, throw the hull, drive home.
      // The recording is one whole stroke, back and forward.
      if (this.slideCycleTimer < 0.13 && this.slideCycleTimer + dt >= 0.13) this.audio.action(this.gun.id);
      this.slideCycleTimer += dt;
      const t = this.slideCycleTimer;
      const travel = ramp(t, 0.16, 0.33) * (1 - ramp(t, 0.37, 0.56));
      if (!this.ejectedThisCycle && t >= 0.31) {
        this.ejectedThisCycle = true;
        this.ejectCasing();
      }
      if (t >= 0.56) {
        this.slideCycleTimer = -1;
      }
      this.gun.slide.position.z = this.slideBase.z - travel * this.gun.slideTravel;
    } else if (this.slideCycleTimer >= 0) {
      this.slideCycleTimer += dt;
      const t = this.slideCycleTimer;
      let travel: number;
      if (t < SLIDE_LOCK_TIME) {
        // Blowback: rearward acceleration that decelerates into the stop.
        const u = t / SLIDE_LOCK_TIME;
        travel = 1 - (1 - u) * (1 - u) * (1 - u);
      } else if (this.slideLocked) {
        // Empty magazine: the slide catches on the stop and stays open.
        travel = 1;
        if (t > SLIDE_LOCK_TIME + 0.075) this.slideCycleTimer = -1;
      } else if (t < SLIDE_LOCK_TIME + SLIDE_RETURN_TIME) {
        // Recoil spring: starts from rest at the stop and accelerates forward.
        const u = (t - SLIDE_LOCK_TIME) / SLIDE_RETURN_TIME;
        travel = 1 - u * u;
      } else if (t < SLIDE_CYCLE_TOTAL) {
        // Small settling bounce as the barrel locks back into battery.
        const u = (t - SLIDE_LOCK_TIME - SLIDE_RETURN_TIME) / SLIDE_SETTLE_TIME;
        travel = 0.045 * Math.sin(Math.PI * u) * (1 - u);
      } else {
        travel = 0;
        this.slideCycleTimer = -1;
      }

      // Brass leaves the port when the slide reaches the rear stop.
      if (!this.ejectedThisCycle && t >= SLIDE_LOCK_TIME) {
        this.ejectedThisCycle = true;
        this.ejectCasing();
      }
      this.gun.slide.position.z = this.slideBase.z - travel * this.gun.slideTravel;
    } else {
      this.gun.slide.position.z = this.slideBase.z - (this.slideLocked ? this.gun.slideTravel : 0);
    }
  }


  // -------------------------------------------------------------------------
  // Aiming laser + weapon light
  // -------------------------------------------------------------------------

  /**
   * Where the next shot lands: down the barrel from the hip, dead centre on the
   * sights. Shots and the laser both go to this point, so they always agree.
   */
  private findAim(probe = true): THREE.Vector3 {
    const eye = this.camera.getWorldPosition(this.tmpEye);
    const muzzle = this.weaponRoot.worldToLocal(this.gun.muzzle.getWorldPosition(this.tmpAimPoint));
    // From beside the grip, because a long barrel can poke through a wall.
    const start = this.weaponRoot.localToWorld(muzzle.setZ(0));
    const dir = this.tmpV2.set(0, 0, -1).transformDirection(this.weaponRoot.matrixWorld);
    const sighted = ramp(this.rig.adsBlend, 0.1, 0.9);
    start.lerp(eye, sighted);
    dir.lerp(this.camera.getWorldDirection(this.tmpLaserDir), sighted).normalize();
    if (probe) this.aimDistance = this.ballistics.probe(start, dir, 60)?.distance ?? 60;
    // The camera stops down for a bright beam on something close, so faces at arm's length keep their features.
    if (this.spotLight.intensity > 0) {
      const iris = THREE.MathUtils.clamp((this.aimDistance / 3.4) ** 2, 0.09, 1);
      this.spotLight.intensity += (WEAPON_LIGHT * iris - this.spotLight.intensity) * 0.15;
    }
    return start.addScaledVector(dir, this.aimDistance);
  }

  private updateLaser(): void {
    // No beam/dot while the pistol is dropped or hidden below the frame.
    const beamOn = this.laserOn && this.gun.hasLaser && !this.isReloading && this.raise >= 1 && this.scopeBlend < 0.5;
    this.laser.setEnabled(beamOn);
    if (beamOn) {
      const probing = this.probeTick++ % this.probeEvery === 0;
      const aim = this.findAim(probing);
      const emitter = this.gun.laserEmitter.getWorldPosition(this.tmpV1);
      this.tmpLaserDir.copy(aim).sub(emitter).normalize();
      if (probing) this.laserHit = this.ballistics.probe(emitter, this.tmpLaserDir, 62);
      else this.laserHit?.point.copy(emitter).addScaledVector(this.tmpLaserDir, this.laserHit.distance);
      this.laser.update({ camera: this.camera, elapsed: this.elapsed }, emitter, this.tmpLaserDir, this.laserHit);
    }

    // Weapon light: gentle lens bloom breathing at the Olight bezel.
    if (this.flashlightOn) {
      const breathe = 0.92 + 0.05 * Math.sin(this.elapsed * 23.0) + 0.03 * Math.sin(this.elapsed * 47.3 + 1.1);
      this.lensGlowMaterial.opacity = 0.42 * breathe;
      const s = 0.06 + 0.005 * Math.sin(this.elapsed * 31.0);
      this.lensGlow.scale.set(s, s, 1);
    }
  }

  /** Current muzzle direction (used for debugging or future tracer effects). */
  getAimDirection(out: THREE.Vector3): THREE.Vector3 {
    return this.camera.getWorldDirection(out);
  }

  /** Keep laser visuals synced after construction. */
  syncLightVisuals(): void {
    const lit = this.flashlightOn && this.gun.hasLight;
    // Dim rather than hide: changing the light count recompiles every shader.
    this.spotLight.intensity = lit ? WEAPON_LIGHT : 0;
    this.lensGlow.visible = lit;
    this.laser.setEnabled(this.laserOn && this.gun.hasLaser && !this.isReloading);
  }

  /**
   * Graphics preset hook. Potato mode drops the spotlight shadow pass and the
   * camera-side fill light; Balanced keeps a smaller 512 shadow map.
   */
  setQuality(mode: 'high' | 'balanced' | 'potato'): void {
    const shadows = mode !== 'potato';
    const size = mode === 'high' ? 1024 : 512;
    if (this.spotLight.castShadow !== shadows) {
      this.spotLight.castShadow = shadows;
    }
    if (shadows && this.spotLight.shadow.mapSize.x !== size) {
      this.spotLight.shadow.mapSize.set(size, size);
      this.spotLight.shadow.map?.dispose();
      this.spotLight.shadow.map = null;
    }
    if (this.spotLight.shadow.camera.far !== (mode === 'high' ? 24 : 17)) {
      this.spotLight.shadow.camera.far = mode === 'high' ? 24 : 17;
      this.spotLight.shadow.camera.updateProjectionMatrix();
    }
    this.fillLight.visible = mode === 'high';
    this.probeEvery = mode === 'high' ? 1 : mode === 'balanced' ? 2 : 3;
    this.laser.setQuality(mode);
    this.dust.setQuality(mode);
  }
}
