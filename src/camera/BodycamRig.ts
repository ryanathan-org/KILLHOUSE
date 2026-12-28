import { MathUtils, PerspectiveCamera, Vector3 } from 'three';
import { Physics } from '../core/Physics';
import { Spring } from '../core/Spring';

export interface RigFrame {
  /** -1 = lean left (Q), +1 = lean right (E). */
  lean: number;
  /** 0..1 aim-down-sights blend request. */
  ads: number;
  /** Whether the player is currently sprinting. */
  sprinting: boolean;
}

export interface WeaponLag {
  yaw: number;
  pitch: number;
  roll: number;
}

/**
 * Chest-mounted bodycam rig.
 *
 * The camera sits lower and slightly right of the eye line, on the sternum.
 * Look input turns the camera directly while the torso only starts
 * following once aim drifts outside a circular deadzone. The pistol, mounted
 * inside camera space, inherits the residual deadzone lag so it
 * visibly lags and sways inside the view before the body swings around.
 */
export class BodycamRig {
  readonly camera: PerspectiveCamera;

  // Aim targets and springs.
  private targetYaw = 0;
  private targetPitch = 0;
  private readonly bodyYawSpring = new Spring(0, 46, 12, 1);

  // Impulse-driven recoil.
  private readonly recoilPitch = new Spring(0, 170, 22, 1);
  private readonly recoilYaw = new Spring(0, 150, 20, 1);
  private readonly recoilRoll = new Spring(0, 96, 12, 1);

  // Blended poses.
  private readonly leanSpring = new Spring(0, 78, 12.5, 1);
  private readonly adsSpring = new Spring(0, 78, 13.5, 1);
  private readonly sprintSpring = new Spring(0, 44, 13, 1);
  private readonly bobBlend = new Spring(0, 48, 13, 1);
  private readonly fovSpring = new Spring(96, 70, 14, 1);
  private readonly swayX = new Spring(0, 84, 15, 1);
  private readonly swayY = new Spring(0, 84, 15, 1);
  // Movement inertia: the chest camera lags acceleration, so strafing rolls
  // and starts/stops with a soft overshoot instead of stiffly locking to speed.
  private readonly inertiaRoll = new Spring(0, 58, 10.5, 1);
  private readonly inertiaPitch = new Spring(0, 52, 11, 1);

  // Camera mount geometry.
  private readonly chestOffset = new Vector3(0.1, 1.385, -0.055);
  private readonly tmpPosition = new Vector3();

  // Tunables.
  baseFov = 96;
  adsFov = 67;
  /** Sight magnification (1 = no glass) and aim-in time (1 = pistol). */
  adsZoom = 1;
  adsTime = 1;
  deadzoneRad = MathUtils.degToRad(4.5);
  /** Same scale as Valorant: a mouse count turns 0.07 degrees times this. */
  sensitivity = 1;
  aimSensitivity = 1;
  bobScale = 1;

  // Public read-outs for weapon / HUD / post FX.
  bodyYaw = 0;
  adsBlend = 0;
  sprintBlend = 0;
  lean = 0;
  bobBlendValue = 0;
  viewYaw = 0;
  viewPitch = 0;
  lookSensitivityNow = 1;
  lookSpeed = 0;
  recoilMotion = 0;
  motionDirX = 0;
  motionDirY = 0;
  cameraHeight = 1.385;
  leanOffsetApplied = 0;

  private pendingLookX = 0;
  private pendingLookY = 0;
  private elapsed = 0;
  // Organic breathing sway + recoil trauma shake readouts (radians).
  private breathPitch = 0;
  private breathYaw = 0;
  private breathRoll = 0;
  /** 0 calm to 1 badly hurt: heavier breathing, less steady hands. */
  strain = 0;
  private tip = 0;
  private shakeX = 0;
  private shakeY = 0;
  private shakeRoll = 0;
  // Recoil trauma accumulates on each shot and decays; shake scales with its
  // square so small impulses stay subtle and heavy bursts kick the camera.
  private trauma = 0;

  constructor(camera: PerspectiveCamera) {
    this.camera = camera;
    this.camera.rotation.order = 'YXZ';
    this.camera.fov = this.baseFov;
    this.camera.near = 0.025;
    this.camera.far = 70;
    this.camera.updateProjectionMatrix();
    this.fovSpring.snap(this.baseFov);
  }

  reset(yaw = 0, pitch = 0): void {
    this.targetYaw = yaw;
    this.targetPitch = pitch;
    this.bodyYawSpring.snap(yaw);
    this.bodyYaw = yaw;
    this.viewYaw = yaw;
    this.viewPitch = pitch;
    this.recoilPitch.snap(0);
    this.recoilYaw.snap(0);
    this.recoilRoll.snap(0);
    this.leanSpring.snap(0);
    this.adsSpring.snap(0);
    this.sprintSpring.snap(0);
    this.bobBlend.snap(0);
    this.swayX.snap(0);
    this.swayY.snap(0);
    this.inertiaRoll.snap(0);
    this.inertiaPitch.snap(0);
    this.breathPitch = 0;
    this.breathYaw = 0;
    this.breathRoll = 0;
    this.shakeX = 0;
    this.shakeY = 0;
    this.shakeRoll = 0;
    this.trauma = 0;
    this.pendingLookX = 0;
    this.pendingLookY = 0;
    this.lookSpeed = 0;
    this.recoilMotion = 0;
    this.adsBlend = 0;
    this.sprintBlend = 0;
    this.lean = 0;
    this.fovSpring.target = this.baseFov;
  }

  /** Feed raw mouse movement (counts, not radians). */
  applyLook(dx: number, dy: number): void {
    if (dx === 0 && dy === 0) return;
    // Aimed, the turn shrinks with the view, so the picture moves as fast as from the hip.
    const view = Math.tan(MathUtils.degToRad(this.adsFov) / 2) / Math.tan(MathUtils.degToRad(this.baseFov) / 2) / this.adsZoom;
    const adsScale = MathUtils.lerp(1, view * this.aimSensitivity, MathUtils.clamp(this.adsBlend, 0, 1));
    this.lookSensitivityNow = adsScale;
    const factor = MathUtils.degToRad(0.07) * this.sensitivity * adsScale;
    this.targetYaw -= dx * factor;
    this.targetPitch -= dy * factor;
    this.targetPitch = MathUtils.clamp(this.targetPitch, -1.12, 1.04);
    this.pendingLookX += dx;
    this.pendingLookY += dy;
    // Wrap target yaw to keep spring values well-conditioned over long sessions.
    if (this.targetYaw > Math.PI * 4) this.targetYaw -= Math.PI * 2;
    if (this.targetYaw < -Math.PI * 4) this.targetYaw += Math.PI * 2;
  }

  /** Violent rotational impulse in rad/s (pitch, yaw, roll). */
  addRecoil(pitchVelocity: number, yawVelocity: number, rollVelocity: number): void {
    this.recoilPitch.impulse(pitchVelocity);
    this.recoilYaw.impulse(yawVelocity);
    this.recoilRoll.impulse(rollVelocity);
    this.recoilMotion = Math.min(1.4, this.recoilMotion + Math.abs(pitchVelocity) * 0.095);
    this.swayY.impulse(pitchVelocity * 0.055);
    this.addTrauma(Math.min(0.6, Math.abs(pitchVelocity) * 0.082));
  }

  /** Extra non-rotational camera jolt (landing, heavy shot, reset clunk). */
  addPositionJolt(x: number, y: number): void {
    this.swayX.impulse(x);
    this.swayY.impulse(y);
    this.addTrauma(Math.min(0.2, (Math.abs(x) + Math.abs(y)) * 0.9));
  }

  /** Add camera trauma (0..1); decays automatically and drives hand-held shake. */
  addTrauma(amount: number): void {
    this.trauma = MathUtils.clamp(this.trauma + amount, 0, 1);
  }

  setDeadzoneDegrees(degrees: number): void {
    this.deadzoneRad = MathUtils.degToRad(MathUtils.clamp(degrees, 0, 14));
  }

  setBobScale(scale: number): void {
    this.bobScale = MathUtils.clamp(scale, 0, 2.5);
  }

  setBaseFov(fov: number): void {
    this.baseFov = MathUtils.clamp(fov, 72, 118);
  }

  /** Advance look springs, torso follow, lean, bob and camera transform. */
  update(dt: number, physics: Physics, frame: RigFrame): void {
    const stepDt = Math.min(Math.max(dt, 0.0001), 0.05);
    this.elapsed += stepDt;

    this.adsSpring.step(stepDt / this.adsTime, frame.ads);
    this.adsBlend = MathUtils.clamp(this.adsSpring.value, 0, 1.05);
    this.sprintSpring.step(stepDt, frame.sprinting ? 1 : 0);
    this.sprintBlend = MathUtils.clamp(this.sprintSpring.value, 0, 1.1);

    // --- Aim + torso deadzone -------------------------------------------------
    const offset = this.targetYaw - this.bodyYaw;
    const inside = MathUtils.clamp(offset, -this.deadzoneRad, this.deadzoneRad);
    const desiredBodyYaw = this.targetYaw - inside;
    this.bodyYawSpring.step(stepDt, desiredBodyYaw);
    this.bodyYaw = this.bodyYawSpring.value;

    // Linear: the view turns exactly as far as the mouse moved, this frame.
    this.viewYaw = this.targetYaw;
    this.viewPitch = this.targetPitch;

    this.recoilPitch.step(stepDt, 0);
    this.recoilYaw.step(stepDt, 0);
    this.recoilRoll.step(stepDt, 0);

    // --- Look velocity / sway / blur signals ---------------------------------
    const lookDx = this.pendingLookX;
    const lookDy = this.pendingLookY;
    this.pendingLookX = 0;
    this.pendingLookY = 0;
    const rawLookSpeed = Math.hypot(lookDx, lookDy) / stepDt;
    const speedSmooth = 1 - Math.exp(-14 * stepDt);
    this.lookSpeed += (rawLookSpeed - this.lookSpeed) * speedSmooth;
    if (rawLookSpeed > 1) {
      const inv = 1 / Math.hypot(lookDx, lookDy);
      const targetDirX = -lookDx * inv;
      const targetDirY = lookDy * inv;
      this.motionDirX += (targetDirX - this.motionDirX) * speedSmooth;
      this.motionDirY += (targetDirY - this.motionDirY) * speedSmooth;
    }
    this.recoilMotion = Math.max(0, this.recoilMotion - stepDt * 2.4);

    // --- Organic breathing sway + decaying recoil trauma shake ---------------
    const aimSteady = MathUtils.clamp(this.adsBlend, 0, 1);
    const glass = 1 + (this.adsZoom - 1) * 0.3 * aimSteady;
    const breathAmp = ((1 - 0.55 * aimSteady) / glass) * (1 - 0.35 * Math.min(1, Math.max(0, this.sprintBlend))) * (1 + 2.4 * this.strain);
    const bt = this.elapsed;
    this.breathPitch = (Math.sin(bt * 1.15) * 0.0026 + Math.sin(bt * 2.3 + 0.7) * 0.0009) * breathAmp;
    this.breathYaw = (Math.sin(bt * 0.63 + 1.1) * 0.0019 + Math.sin(bt * 1.71) * 0.0007) * breathAmp;
    this.breathRoll = Math.sin(bt * 0.47 + 0.3) * 0.0024 * breathAmp;

    this.trauma = Math.max(0, this.trauma - stepDt * (0.9 + this.trauma * 1.4));
    const traumaK = this.trauma * this.trauma;
    const st = bt * 29;
    this.shakeX =
      (Math.sin(st * 1.0 + 0.3) + Math.sin(st * 1.73 + 2.1) * 0.6 + Math.sin(st * 2.61 + 4.2) * 0.35) *
      traumaK *
      0.026;
    this.shakeY =
      (Math.sin(st * 1.19 + 1.4) + Math.sin(st * 2.11 + 0.2) * 0.6 + Math.sin(st * 2.83 + 3.3) * 0.35) *
      traumaK *
      0.022;
    this.shakeRoll =
      (Math.sin(st * 0.87 + 2.7) + Math.sin(st * 1.61 + 0.9) * 0.5) * traumaK * 0.034;

    const swayTargetX = MathUtils.clamp(-lookDx * 0.0011, -0.026, 0.026);
    const swayTargetY = MathUtils.clamp(lookDy * 0.0009, -0.02, 0.02);
    this.swayX.step(stepDt, swayTargetX);
    this.swayY.step(stepDt, swayTargetY);

    // --- Lean ----------------------------------------------------------------
    const leanTarget = MathUtils.clamp(frame.lean, -1, 1);
    this.leanSpring.step(stepDt, leanTarget);
    this.lean = MathUtils.clamp(this.leanSpring.value, -1.15, 1.15);

    const maxLeanShift = 0.34;
    let appliedLean = this.lean * maxLeanShift;
    if (Math.abs(appliedLean) > 0.001) {
      const bodySin = Math.sin(this.bodyYaw);
      const bodyCos = Math.cos(this.bodyYaw);
      const candX = physics.position.x + bodyCos * appliedLean;
      const candZ = physics.position.z - bodySin * appliedLean;
      if (!physics.canOccupy(candX, candZ, 0.13)) {
        const sign = Math.sign(appliedLean);
        const half = appliedLean * 0.45;
        const hx = physics.position.x + bodyCos * half;
        const hz = physics.position.z - bodySin * half;
        appliedLean = physics.canOccupy(hx, hz, 0.13) ? half : sign * 0.04;
      }
    }
    this.leanOffsetApplied = appliedLean;

    // --- Multi-layer chest bob ----------------------------------------------
    const speedNorm = MathUtils.clamp(physics.groundSpeed / physics.walkSpeed, 0, 1.5);
    this.bobBlend.step(stepDt, speedNorm > 0.04 ? Math.min(speedNorm, 1.25) : 0);
    this.bobBlendValue = this.bobBlend.value;
    const adsDamp = 1 - 0.62 * MathUtils.clamp(this.adsBlend, 0, 1);
    const leanDamp = 1 - 0.3 * Math.min(1, Math.abs(this.lean));
    const amp = this.bobBlendValue * this.bobScale * adsDamp * leanDamp;
    const sprintAmp = 1 + 0.36 * this.sprintBlend;
    const phase = physics.bobPhase;

    const stepBobY = Math.sin(phase * 2) * 0.021 * amp * sprintAmp;
    const stepBobX = Math.sin(phase) * 0.0145 * amp * sprintAmp;
    const secondaryY = Math.sin(phase * 2 + 0.85) * 0.0055 * amp;
    const secondaryX = Math.sin(phase + 0.6) * 0.004 * amp;
    const idleBreathY = Math.sin(this.elapsed * 1.35) * 0.0034;
    const idleBreathX = Math.sin(this.elapsed * 0.72 + 0.8) * 0.0022;
    const sprintDrop = -0.042 * this.sprintBlend;
    const adsRise = 0.022 * MathUtils.clamp(this.adsBlend, 0, 1);

    const bobY = stepBobY + secondaryY + idleBreathY + sprintDrop;
    const bobX = stepBobX + secondaryX + idleBreathX;
    const bobRoll = Math.sin(phase) * 0.0085 * amp * sprintAmp + Math.sin(this.elapsed * 0.6) * 0.0018;
    const bobPitch = (Math.sin(phase * 2 + 0.35) * 0.0042 + Math.sin(this.elapsed * 1.05) * 0.0012) * amp;
    const bobYaw = Math.sin(phase) * 0.0048 * amp * sprintAmp;

    // Sliding and climbing tip the chest camera over.
    this.tip += ((physics.sliding ? 0.09 : physics.climbing ? -0.07 : 0) - this.tip) * (1 - Math.exp(-9 * stepDt));

    // Strafe roll: subtle bank into lateral acceleration.
    const localStrafe = physics.velocity.x * Math.cos(this.viewYaw) - physics.velocity.z * Math.sin(this.viewYaw);
    const strafeRoll = MathUtils.clamp(localStrafe / physics.walkSpeed, -1.2, 1.2) * 0.012;

    // --- Compose camera position --------------------------------------------
    const bodySin = Math.sin(this.bodyYaw);
    const bodyCos = Math.cos(this.bodyYaw);
    const chestX = this.chestOffset.x + appliedLean;
    const chestZ = this.chestOffset.z;
    const worldChestX = physics.position.x + bodyCos * chestX + bodySin * chestZ;
    const worldChestZ = physics.position.z - bodySin * chestX + bodyCos * chestZ;

    const viewSin = Math.sin(this.viewYaw);
    const viewCos = Math.cos(this.viewYaw);
    // Camera-right and camera-up offsets for bob and look sway.
    const rightX = viewCos;
    const rightZ = -viewSin;

    const lateral = bobX + this.swayX.value + this.shakeY * 0.42 + this.breathYaw * 1.1;
    const y =
      this.chestOffset.y -
      Math.abs(this.lean) * 0.052 +
      adsRise +
      bobY +
      this.swayY.value +
      this.shakeX * 0.36 +
      this.breathPitch * 0.9 +
      physics.lift -
      0.44 * physics.crouch;
    this.tmpPosition.set(
      worldChestX + rightX * lateral,
      Math.max(0.55, y),
      worldChestZ + rightZ * lateral,
    );
    this.cameraHeight = this.tmpPosition.y;
    this.camera.position.copy(this.tmpPosition);

    // --- Compose camera rotation --------------------------------------------
    const rotationX = this.viewPitch + this.recoilPitch.value + bobPitch + this.breathPitch + this.shakeX;
    const rotationY = this.viewYaw + this.recoilYaw.value + bobYaw + this.breathYaw + this.shakeY;
    const rotationZ =
      -this.lean * 0.215 +
      this.tip +
      this.recoilRoll.value +
      bobRoll +
      strafeRoll +
      this.breathRoll +
      this.shakeRoll;
    this.camera.rotation.set(rotationX, rotationY, rotationZ);

    // --- Zoom ----------------------------------------------------------------
    // Glass narrows the aimed view optically: an Nx sight divides the tangent.
    const sightFov = MathUtils.radToDeg(2 * Math.atan(Math.tan(MathUtils.degToRad(this.adsFov) / 2) / this.adsZoom));
    const targetFov = this.baseFov + (sightFov - this.baseFov) * MathUtils.clamp(this.adsBlend, 0, 1);
    this.fovSpring.step(stepDt, targetFov);
    if (Math.abs(this.camera.fov - this.fovSpring.value) > 0.002) {
      this.camera.fov = this.fovSpring.value;
      this.camera.updateProjectionMatrix();
    }

    this.camera.updateMatrixWorld();
  }

  /**
   * Visual lag of the weapon in camera-local radians. The gun rotates within
   * the deadzone and trails the camera while the aim spring catches up.
   */
  getWeaponLag(): WeaponLag {
    const deadzoneOffset = MathUtils.clamp(this.targetYaw - this.bodyYaw, -this.deadzoneRad, this.deadzoneRad);
    return {
      yaw: MathUtils.clamp(deadzoneOffset * 0.62, -0.17, 0.17),
      pitch: MathUtils.clamp(this.swayY.value * -1.4, -0.12, 0.12),
      roll: MathUtils.clamp((this.targetYaw - this.bodyYaw) * 0.035 + this.swayX.value * 0.5, -0.09, 0.09),
    };
  }

  /** World-space aim ray origin/direction for ballistics and laser probes. */
  getAimRay(origin: Vector3, direction: Vector3): void {
    origin.copy(this.camera.position);
    this.camera.getWorldDirection(direction);
  }

  /** Current aim yaw for movement basis. */
  getAimYaw(): number {
    return this.viewYaw;
  }

  /** Normalized look blur direction + magnitude for the bodycam shader. */
  getMotionBlur(): { x: number; y: number; amount: number } {
    const lookAmount = MathUtils.clamp(this.lookSpeed / 2600, 0, 1);
    const amount = MathUtils.clamp(lookAmount + this.recoilMotion * 0.75, 0, 1.35);
    return { x: this.motionDirX, y: this.motionDirY, amount };
  }

  /** Camera forward on the horizontal plane (unit vector). */
  getForwardHorizontal(out: Vector3): Vector3 {
    out.set(-Math.sin(this.viewYaw), 0, -Math.cos(this.viewYaw));
    return out;
  }

  /** Camera-right on the horizontal plane (unit vector). */
  getRightHorizontal(out: Vector3): Vector3 {
    out.set(Math.cos(this.viewYaw), 0, -Math.sin(this.viewYaw));
    return out;
  }

  getTargetYaw(): number {
    return this.targetYaw;
  }

  getTargetPitch(): number {
    return this.targetPitch;
  }

  getDeadzoneDegrees(): number {
    return MathUtils.radToDeg(this.deadzoneRad);
  }
}
