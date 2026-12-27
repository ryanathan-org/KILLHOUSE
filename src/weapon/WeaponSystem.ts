import * as THREE from 'three';
import type { BodycamRig } from '../camera/BodycamRig';
import { Spring } from '../core/Spring';
import type { InputManager } from '../core/InputManager';
import type { Physics } from '../core/Physics';
import type { SoundSynth } from '../audio/SoundSynth';
import type { Ballistics } from './Ballistics';
import { FpsArms, type PistolAsset } from './ProceduralPistol';
import { createHotCoreTexture } from '../fx/FxTextures';
import { LaserSight } from '../fx/LaserSight';
import { DustField, type DustLightState } from '../fx/DustField';

// Slide cycling (seconds after the shot breaks). Blowback snaps the slide to
// the rear, it dwells at the stop, then the recoil spring accelerates it back
// into battery with a tiny settle bounce.
const SLIDE_LOCK_TIME = 0.029;
const SLIDE_RETURN_TIME = 0.057;
const SLIDE_SETTLE_TIME = 0.022;
const SLIDE_CYCLE_TOTAL = SLIDE_LOCK_TIME + SLIDE_RETURN_TIME + SLIDE_SETTLE_TIME;
const SLIDE_EJECT_TRAVEL = 0.72;
// Horizontal recoil walk for a sustained burst (radians before scaling).
const RECOIL_YAW_PATTERN = [0.12, -0.34, 0.62, -0.78, 0.92, -0.55, 0.36, -0.2] as const;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Single-hand hip-fire carry pose (camera-local weaponRoot transform): the
// strong hand sits low-right with the forearm entering from the bottom-right
// corner and the muzzle angled left-forward toward centre frame. ADS blends
// to a square, centred iron-sight picture.
const HIP_POS = new THREE.Vector3(0.1306, -0.0373, -0.1659);
const HIP_ROT = { x: -0.0326, y: 0.2103, z: 0.679 } as const;
const ADS_POS = new THREE.Vector3(0, -0.0625, -0.205);

// Reload: the arm lifts the pistol in a short wind-up, drops it straight down
// out of frame, the old gun is released below the camera, a fresh loaded
// pistol is spawned into the hand while it is hidden, and the arm lifts it
// back into the carry pose with a fast-out rise that overshoots a touch and
// settles. The fresh pistol comes up with its slide held to the rear, then the
// slide releases and travels forward over several frames, seating in battery
// shortly before the gun settles at the carry height.
const RELOAD = {
  duration: 1.6,
  dipEnd: 0.11,
  dropEnd: 0.42,
  hideAt: 0.4,
  spawnAt: 0.72,
  raiseStart: 0.8,
  raiseEnd: 1.6,
  dropY: -0.58,
  dropZ: 0.03,
  dropPitch: 0.42,
  dropYaw: 0.08,
  dropRoll: -0.3,
  // Fractions of the drop travel used by the wind-up lift and the arrival
  // overshoot, so the reload reads as distinct steps instead of one ramp.
  dip: 0.035,
  overshoot: 0.04,
  slideReleaseAt: 1.18,
  slideReleaseTime: 0.17,
  slideSettleTime: 0.04,
} as const;
// Raw slide travel along the model's bore axis (model units).
const SLIDE_TRAVEL_RAW = 0.36;

/** Reload gun offset: 0 = carry pose, 1 = fully below the lens. */
function reloadDropAt(t: number): number {
  if (t <= 0) return 0;
  if (t < RELOAD.dipEnd) {
    // Wind-up: a small upward roll before the pistol drops away.
    return -RELOAD.dip * Math.sin((Math.PI / 2) * (t / RELOAD.dipEnd));
  }
  if (t < RELOAD.dropEnd) {
    // Accelerate straight down out of frame.
    const u = (t - RELOAD.dipEnd) / (RELOAD.dropEnd - RELOAD.dipEnd);
    return -RELOAD.dip + (1 + RELOAD.dip) * u * u * u;
  }
  if (t < RELOAD.raiseStart) return 1;
  if (t < RELOAD.raiseEnd) {
    // Fast-out lift that overshoots slightly and eases back onto the carry.
    const p = (t - RELOAD.raiseStart) / (RELOAD.raiseEnd - RELOAD.raiseStart);
    const rest = 1 - p;
    const bump = (p * p * p * (1 - p) * (1 - p)) / 0.03456;
    return rest * rest * rest - RELOAD.overshoot * bump;
  }
  return 0;
}

/**
 * First-person pistol system: single-hand carry, ADS zoom, semi-auto firing,
 * slide cycling / lock-back, trigger, drop-and-respawn reload, weapon light,
 * laser and all weapon-mounted visuals.
 */
export class WeaponSystem {
  readonly weaponRoot = new THREE.Group();
  readonly gunPivot = new THREE.Group();
  readonly arms: FpsArms;

  readonly magazineSize = 17;
  readonly reserveMax = 68;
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

  onShotFired?: () => void;
  onDryFire?: () => void;

  private readonly camera: THREE.PerspectiveCamera;
  private readonly rig: BodycamRig;
  private readonly physics: Physics;
  private readonly audio: SoundSynth;
  private readonly ballistics: Ballistics;
  private readonly pistol: PistolAsset;
  private readonly spotLight: THREE.SpotLight;
  private readonly fillLight: THREE.PointLight;
  private readonly ejectAnchor = new THREE.Object3D();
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
  private fireBuffer = 0;
  private triggerHold = 0;
  private elapsed = 0;
  private slideBase = new THREE.Vector3();
  private slideCycleTimer = -1;
  private slideLocked = false;
  private ejectedThisCycle = false;
  private reloadRounds = 0;
  private burstIndex = 0;
  private lastShotAt = -10;

  private reloadHidden = false;
  private reloadSpawned = false;
  private reloadSlideReleased = false;

  // Scratch objects.
  private readonly tmpV1 = new THREE.Vector3();
  private readonly tmpLaserDir = new THREE.Vector3();
  private readonly tmpQuat = new THREE.Quaternion();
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
    this.gunPivot.add(pistol.root);
    // The rigged strong arm rides the weapon root directly: weaponRoot is the
    // single carry transform for gun and arm, so the hand stays welded to the
    // grip through sway, ADS, recoil and the reload drop. The rig root sits at
    // its shoulder offset in mount space.
    this.weaponRoot.add(this.arms.root);
    this.arms.setMount(new THREE.Vector3(), new THREE.Quaternion());

    this.slideBase.copy(pistol.slide.position);

    // Ejection port helper rides the slide itself so brass leaves the real port
    // just as the slide clears the extractor (raw GLB frame: top-right of the
    // slide, ~6 cm forward of the chamber face, on the shooter's right).
    this.ejectAnchor.position.set(-0.15, 1.188, 0.26);
    pistol.slide.add(this.ejectAnchor);

    // --- Weapon-mounted SureFire-style light ---------------------------------
    const lens = pistol.flashlightLens.position;
    // Moderate candela: enough to read the bay at range, but close walls no
    // longer blow out under the dark-scene auto exposure.
    this.spotLight = new THREE.SpotLight(0xe4efff, 58, 30, 0.46, 0.82, 2);
    this.spotLight.position.copy(lens);
    this.spotLight.target.position.set(lens.x, lens.y, lens.z + 80);
    this.spotLight.castShadow = true;
    this.spotLight.shadow.mapSize.set(1024, 1024);
    this.spotLight.shadow.camera.near = 0.14;
    this.spotLight.shadow.camera.far = 24;
    this.spotLight.shadow.bias = -0.00045;
    this.spotLight.shadow.normalBias = 0.022;
    this.spotLight.shadow.radius = 2.2;
    // Deepen the shadow map range slightly so beam edges stay crisp.
    this.spotLight.shadow.camera.updateProjectionMatrix();
    pistol.root.add(this.spotLight);
    pistol.root.add(this.spotLight.target);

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
    this.lensGlow.position.set(lens.x, lens.y, lens.z + 0.06);
    this.lensGlow.scale.set(0.06, 0.06, 1);
    this.lensGlow.renderOrder = 7;
    pistol.root.add(this.lensGlow);

    // --- Aiming laser (ribbon beam, projected dot, local spot light) ----------
    this.laser = new LaserSight(scene);
    this.dust = new DustField(scene);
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
    if (this.isReloading) return 0.86;
    if (adsHeld) return 0.64;
    return 1;
  }

  get reloadFraction(): number {
    return this.isReloading ? clamp01(this.reloadTime / RELOAD.duration) : 0;
  }

  get canReload(): boolean {
    return !this.isReloading && this.ammo < this.magazineSize && this.reserve > 0;
  }

  toggleLight(): void {
    this.flashlightOn = !this.flashlightOn;
    this.laserOn = this.flashlightOn;
    this.spotLight.visible = this.flashlightOn;
    this.lensGlow.visible = this.flashlightOn;
    this.laser.setEnabled(this.laserOn && !this.isReloading);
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
    if (input.wasPressed('KeyR')) this.tryStartReload();

    if (this.isReloading) {
      this.reloadTime += stepDt;
      this.reloadProgress = clamp01(this.reloadTime / RELOAD.duration);
      this.processReloadEvents();
    }

    this.kickBack.step(stepDt, 0);
    this.kickPitch.step(stepDt, 0);
    this.kickYaw.step(stepDt, 0);
    this.kickRoll.step(stepDt, 0);

    this.updatePose(stepDt);
    this.updateSlideAndTrigger(stepDt);
    // The strong arm is re-solved onto the grip every frame; the whole rig
    // drops and rises with weaponRoot during the reload.
    this.arms.pose();

    // Matrices must be current before querying anchors and firing.
    this.camera.updateMatrixWorld(true);

    // Buffered semi-auto trigger.
    if (input.wasPressed('Mouse0')) this.fireBuffer = 0.14;
    else this.fireBuffer = Math.max(0, this.fireBuffer - stepDt);

    if (this.fireBuffer > 0 && this.cooldown <= 0 && !this.isReloading) {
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
    state.flashOn = this.flashlightOn && this.spotLight.visible;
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

  private shoot(): void {
    const origin = this.camera.getWorldPosition(new THREE.Vector3());
    const direction = this.camera.getWorldDirection(new THREE.Vector3());
    const muzzleWorld = this.pistol.muzzle.getWorldPosition(new THREE.Vector3());

    this.ammo -= 1;
    this.cooldown = 0.112;
    this.triggerHold = 0.075;
    this.shotsFired += 1;
    this.lastShotStrength = 1.0 + Math.random() * 0.25;
    this.slideLocked = this.ammo === 0;
    this.slideCycleTimer = 0;
    this.ejectedThisCycle = false;

    const ads = clamp01(this.rig.adsBlend);
    const adsK = 1 - 0.26 * ads;
    const random = () => Math.random() * 2 - 1;

    // Sustained fire walks sideways in a predictable-ish burst pattern while
    // the first shot stays almost purely vertical.
    if (this.elapsed - this.lastShotAt > 0.28) this.burstIndex = 0;
    this.lastShotAt = this.elapsed;
    const burstYaw = RECOIL_YAW_PATTERN[this.burstIndex % RECOIL_YAW_PATTERN.length];
    this.burstIndex += 1;
    const gunYawKick = (burstYaw * 0.2 + random() * 0.16) * adsK;
    const camYawKick = (burstYaw * 0.34 + random() * 0.4) * adsK;

    this.kickBack.impulse(0.72 * adsK);
    this.kickPitch.impulse((0.7 + Math.random() * 0.16) * adsK);
    this.kickYaw.impulse(gunYawKick);
    this.kickRoll.impulse(random() * 0.46 * adsK);

    // Violent camera impulse (upward muzzle climb + burst yaw/roll twist).
    this.rig.addRecoil(1.95 + Math.random() * 0.34, camYawKick, random() * 1.0 * adsK);
    this.rig.addPositionJolt(random() * 0.055, 0.032 + Math.random() * 0.018);

    // Dispersion: mechanical + shooter movement, tightened on the sights.
    const speedNorm = clamp01(this.physics.groundSpeed / this.physics.walkSpeed);
    const spreadRad = lerp(0.0011, 0.00035, ads) + 0.00095 * speedNorm * (1 - 0.45 * ads);
    this.ballistics.fire(origin, direction, muzzleWorld, spreadRad);
    this.audio.shot();
    this.onShotFired?.();
  }

  /** Called once per shot when the slide clears the ejection port. */
  private ejectCasing(): void {
    this.camera.updateMatrixWorld(true);
    this.ejectAnchor.getWorldPosition(this.tmpPortPos);
    this.tmpPortRight.setFromMatrixColumn(this.camera.matrixWorld, 0).normalize();
    this.camera.getWorldDirection(this.tmpPortForward);
    this.ballistics.ejectCasing(this.tmpPortPos, this.tmpPortRight, this.tmpPortForward, 0.92 + Math.random() * 0.2);
  }

  // -------------------------------------------------------------------------
  // Reload state machine
  // -------------------------------------------------------------------------

  /** Top the reserve back up from an ammo crate. */
  refillReserve(): void {
    this.reserve = this.reserveMax;
  }

  private tryStartReload(): void {
    if (!this.canReload) return;
    this.isReloading = true;
    this.reloadTime = 0;
    this.reloadProgress = 0;
    // Reloading swaps in a whole fresh magazine: any rounds left in the old
    // magazine are discarded, and the spare reserve pays for the full mag
    // (or whatever is left in reserve).
    this.reloadRounds = Math.min(this.magazineSize, this.reserve);
    this.reloadHidden = false;
    this.reloadSpawned = false;
    this.reloadSlideReleased = false;
    this.fireBuffer = 0;
    this.triggerHold = 0;
  }

  private processReloadEvents(): void {
    const t = this.reloadTime;
    if (!this.reloadHidden && t >= RELOAD.hideAt) {
      // The old pistol has dropped below the frame with the arm; release it
      // together with every round still left in its magazine.
      this.reloadHidden = true;
      this.ammo = 0;
      this.pistol.root.visible = false;
      this.audio.magRelease();
    }
    if (!this.reloadSpawned && t >= RELOAD.spawnAt) {
      // Hidden below the lens: spawn a fresh pistol into the hand with a full
      // magazine paid for out of the reserve, slide held to the rear and ready
      // to snap into battery on the way up.
      this.reloadSpawned = true;
      this.ammo = this.reloadRounds;
      this.reserve = Math.max(0, this.reserve - this.reloadRounds);
      this.slideLocked = false;
      this.slideCycleTimer = -1;
      this.ejectedThisCycle = false;
      this.pistol.slide.position.z = this.slideBase.z - SLIDE_TRAVEL_RAW;
      this.pistol.magazine.visible = true;
      this.pistol.root.visible = true;
      this.audio.magInsert();
    }
    if (this.reloadSpawned && !this.reloadSlideReleased && t >= RELOAD.slideReleaseAt) {
      // The held-back slide lets go and snaps forward into battery as the gun
      // rises into the carry pose.
      this.reloadSlideReleased = true;
      this.audio.slideForward();
    }
    if (t >= RELOAD.duration) {
      this.isReloading = false;
      this.reloadProgress = 0;
      this.reloadTime = RELOAD.duration;
      this.pistol.root.visible = true;
      this.pistol.magazine.visible = true;
    }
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

    // Single-hand hip-fire carry (matches the approved reference pose): low
    // right, slide top readable, muzzle pointing forward-left toward centre.
    // ADS blends onto the camera axis, squared up on the factory sight line.
    const carry = 1 - ads;

    // Reload: wind-up lift, drop out of frame, hold below the lens while the
    // fresh pistol is readied, then the fast-out rise with a small arrival
    // overshoot that settles back onto the carry pose.
    const drop = this.isReloading ? reloadDropAt(this.reloadTime) : 0;

    const px = lerp(HIP_POS.x, ADS_POS.x, ads) + bobX + 0.03 * sprint + 0.015 * drop;
    const py = lerp(HIP_POS.y, ADS_POS.y, ads) + bobY - 0.088 * sprint + RELOAD.dropY * drop;
    const pz = lerp(HIP_POS.z, ADS_POS.z, ads) + this.kickBack.value + 0.036 * sprint + RELOAD.dropZ * drop;

    const swayScale = 1 - 0.42 * ads;
    const rx =
      HIP_ROT.x * carry +
      sprint * -0.36 +
      lag.pitch * swayScale +
      this.kickPitch.value * (1 - 0.15 * ads) +
      RELOAD.dropPitch * drop;
    const ry = HIP_ROT.y * carry + sprint * 0.2 + lag.yaw * swayScale + this.kickYaw.value + RELOAD.dropYaw * drop;
    const rz = HIP_ROT.z * carry + sprint * 0.25 + lag.roll * swayScale + this.kickRoll.value + RELOAD.dropRoll * drop;

    this.weaponRoot.position.set(px, py, pz);
    this.weaponRoot.rotation.set(rx, ry, rz);
    void dt;
  }

  private updateSlideAndTrigger(dt: number): void {
    this.triggerSpring.step(dt, this.triggerHold > 0 && !this.isReloading ? 1 : 0);
    this.pistol.triggerPivot.rotation.x = this.triggerSpring.value * 0.38;

    if (this.isReloading) {
      this.slideCycleTimer = -1;
      const t = this.reloadTime;
      let travel: number;
      if (!this.reloadSpawned) {
        // The old pistol falls in whatever state it was in (including a
        // locked-back slide).
        travel = this.slideLocked ? 1 : 0;
      } else if (t < RELOAD.slideReleaseAt) {
        // Fresh pistol rising into frame with the slide held at the rear stop.
        travel = 1;
      } else {
        // Slide release: the recoil spring accelerates it home across several
        // frames so the travel reads clearly, then a small rebound settles it
        // crisply in battery.
        const u = (t - RELOAD.slideReleaseAt) / RELOAD.slideReleaseTime;
        if (u < 1) {
          travel = 1 - Math.pow(u, 1.7);
        } else {
          const s = clamp01((t - RELOAD.slideReleaseAt - RELOAD.slideReleaseTime) / RELOAD.slideSettleTime);
          travel = s < 1 ? 0.035 * Math.sin(Math.PI * s) * (1 - s) : 0;
        }
      }
      this.pistol.slide.position.z = this.slideBase.z - travel * SLIDE_TRAVEL_RAW;
      return;
    }

    if (this.slideCycleTimer >= 0) {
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

      // Brass leaves the port as the slide clears the ejector.
      if (!this.ejectedThisCycle && travel >= SLIDE_EJECT_TRAVEL) {
        this.ejectedThisCycle = true;
        this.ejectCasing();
      }
      this.pistol.slide.position.z = this.slideBase.z - travel * SLIDE_TRAVEL_RAW;
    } else {
      this.pistol.slide.position.z = this.slideBase.z - (this.slideLocked ? SLIDE_TRAVEL_RAW : 0);
    }
  }


  // -------------------------------------------------------------------------
  // Aiming laser + weapon light
  // -------------------------------------------------------------------------

  private updateLaser(): void {
    // No beam/dot while the pistol is dropped or hidden below the frame.
    const beamOn = this.laserOn && !this.isReloading;
    this.laser.setEnabled(beamOn);
    if (!beamOn) return;

    // Physical aiming laser: rigidly mounted to the accessory, so the beam is
    // a straight line from the emitter along the slide's own muzzle axis. It
    // follows hip carry, the sprint sweep, weapon sway and recoil instead of
    // converging on the camera crosshair — light does not bend back to the
    // sight line when the gun is pointed away. In ADS the slide is squared to
    // the sight line, so the dot still lands on the point of aim (and sweeps
    // with recoil and sway like a real zeroed laser).
    const emitter = this.pistol.laserEmitter.getWorldPosition(this.tmpV1);
    this.pistol.laserEmitter.getWorldQuaternion(this.tmpQuat);
    this.tmpLaserDir.set(0, 0, 1).applyQuaternion(this.tmpQuat).normalize();
    const hit = this.ballistics.probe(emitter, this.tmpLaserDir, 60);
    this.laser.update({ camera: this.camera, elapsed: this.elapsed }, emitter, this.tmpLaserDir, hit);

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
    this.spotLight.visible = this.flashlightOn;
    this.lensGlow.visible = this.flashlightOn;
    this.laser.setEnabled(this.laserOn && !this.isReloading);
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
    this.fillLight.visible = mode !== 'potato';
    this.laser.setQuality(mode);
    this.dust.setQuality(mode);
  }
}
