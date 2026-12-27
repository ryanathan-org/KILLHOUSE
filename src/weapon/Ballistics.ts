import * as THREE from 'three';
import type { Physics } from '../core/Physics';
import type { ImpactSurface, SoundSynth } from '../audio/SoundSynth';
import type { Breakables, BreakableProp } from '../world/Breakables';
import type { TargetHitResult, TargetRange } from '../world/Targets';
import { zoneMaskAt } from '../world/KillhouseMap';
import { CasingField } from '../fx/Casings';
import {
  createBrassCasingTextures,
  createHotCoreTexture,
  createImpactDecalAsset,
  createMuzzleFireballFrames,
  createSmokePuffTexture,
  createTracerTexture,
  type ImpactDecalAsset,
} from '../fx/FxTextures';

const Z_AXIS = new THREE.Vector3(0, 0, 1);
const UP = new THREE.Vector3(0, 1, 0);

// 9x19mm Federal-style ball round: 115 gr FMJ at ~356 m/s (~470 J muzzle energy).
const BULLET_MASS_KG = 0.00745;
const MUZZLE_SPEED = 356;
const GRAVITY = 9.81;
// Quadratic drag term (1/m). A G1 BC ~0.14 9mm loses roughly 9% at 50 m.
const DRAG_K = 0.00185;
const MAX_RANGE = 48;
const PROJECTILE_LIFE = 0.5;
const TRACER_POOL = 24;
const TRACER_LIFE = 0.085;
const TRACER_ECHO_LIFE = 0.055;
const IMPACT_LIGHT_POOL = 2;
const SPARK_POOL = 340;
const DEBRIS_POOL = 280;
const SMOKE_POOL = 46;

export interface ProbeHit {
  distance: number;
  point: THREE.Vector3;
  normal: THREE.Vector3;
  object: THREE.Object3D;
  targetId: number | null;
  isReset: boolean;
}

export interface ShotHit extends ProbeHit {
  surface: ImpactSurface;
  target?: TargetHitResult;
}

export interface ImpactReport {
  surface: ImpactSurface | 'target';
  distance: number;
  speed: number;
  energyJ: number;
  timeOfFlightMs: number;
  targetId: number | null;
}

export interface BallisticsStats {
  shots: number;
  targetHits: number;
  worldHits: number;
  roundsInFlight: number;
  accuracy: number;
  lastDistance: number;
  lastSpeed: number;
  lastEnergyJ: number;
  lastTimeOfFlightMs: number;
}

/** Metres around a fuel drum that its blast breaks or knocks down. */
const BLAST_RADIUS = 2.6;

export interface BallisticsOptions {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  audio: SoundSynth;
  targets: TargetRange;
  physics: Physics;
  solids: THREE.Object3D[];
  breakables: Breakables;
  environment?: THREE.Texture | null;
  onTargetHit?: (result: TargetHitResult, label: string) => void;
  onReset?: () => void;
  /** Our bullet reached someone; `piece` is the part of the body it met. */
  onPersonHit?: (id: number, piece: THREE.Object3D) => void;
  onWorldHit?: (surface: ImpactSurface) => void;
  onImpact?: (report: ImpactReport) => void;
}

interface ResolvedHit extends ProbeHit {
  surface: ImpactSurface | null;
  faceIndex: number;
}

interface Projectile {
  active: boolean;
  /** Player who fired it, 0 for us. */
  owner: number;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  muzzle: THREE.Vector3;
  traveled: number;
  time: number;
  tracer: THREE.Mesh;
  tracerPositions: Float32Array;
  tracerMaterial: THREE.MeshBasicMaterial;
  tracerHead: THREE.Vector3;
  tracerTail: THREE.Vector3;
  echoLife: number;
}

interface Spark {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  color: THREE.Color;
  gravity: number;
  drag: number;
}

interface DebrisChip {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  color: THREE.Color;
  gravity: number;
  bounce: number;
}

interface SmokePuff {
  sprite: THREE.Sprite;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  startScale: number;
  endScale: number;
  peakOpacity: number;
  rise: number;
  drag: number;
  phase: number;
  spin: number;
}

interface ImpactLight {
  light: THREE.PointLight;
  time: number;
  maxTime: number;
  peak: number;
}

/**
 * External-ballistics engine and combat VFX (Phase 2).
 *
 * - Rounds are simulated projectiles (356 m/s, gravity, quadratic drag,
 *   clamped sub-steps) swept as ray segments against the range.
 * - Tracers are camera-facing additive streaks with a hot head and fading
 *   tail; they converge from the muzzle and leave a short echo on impact.
 * - Muzzle flash is a multi-layer transient: HDR star/halo/core sprites, a
 *   forward powder cone billboarded around the bore axis, powder sparks and
 *   smoke, driven by a flickering point light.
 * - Impacts spawn normal-mapped, lit decals (concrete / plywood / metal /
 *   rubber, two procedural variants each), sparks, surface-matched debris
 *   chips, dust/smoke and a short-lived impact light.
 * - Brass casings are small rigid bodies (impulse contacts, friction,
 *   restitution, tumbling, bounce audio, sleep) simulated at 240 Hz.
 */
export class Ballistics {
  private readonly raycaster = new THREE.Raycaster();
  private readonly audio: SoundSynth;
  private readonly targets: TargetRange;
  private readonly physics: Physics;
  private readonly solids: THREE.Object3D[];
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly options: BallisticsOptions;
  private readonly hitObjects: THREE.Object3D[];

  // Running hit-registration totals.
  private shotsFired = 0;
  private targetHits = 0;
  private worldHits = 0;
  private lastReport: ImpactReport = {
    surface: 'concrete',
    distance: 0,
    speed: MUZZLE_SPEED,
    energyJ: 0.5 * BULLET_MASS_KG * MUZZLE_SPEED * MUZZLE_SPEED,
    timeOfFlightMs: 0,
    targetId: null,
  };

  // --- Impact decals (normal-mapped, lit) ------------------------------------
  private readonly decalGroup = new THREE.Group();
  private readonly decalGeometry = new THREE.PlaneGeometry(1, 1);
  private readonly decals: THREE.Mesh[] = [];
  private readonly decalAssets: Record<ImpactSurface, ImpactDecalAsset[]>;
  private readonly decalMaterials: Record<ImpactSurface, THREE.MeshStandardMaterial[]>;
  private readonly maxDecals = 120;

  // --- In-flight projectiles + tracer ribbons --------------------------------
  private readonly projectiles: Projectile[] = [];
  private nextProjectile = 0;
  private readonly tracerTexture: THREE.CanvasTexture;

  // --- Sparks ----------------------------------------------------------------
  private readonly sparks: Spark[] = [];
  private readonly sparkPositions: Float32Array;
  private readonly sparkColors: Float32Array;
  private readonly sparkGeometry: THREE.BufferGeometry;
  private readonly sparkPoints: THREE.Points;
  private nextSpark = 0;

  // --- Debris chips ----------------------------------------------------------
  private readonly debris: DebrisChip[] = [];
  private readonly debrisPositions: Float32Array;
  private readonly debrisColors: Float32Array;
  private readonly debrisAlpha: Float32Array;
  private readonly debrisGeometry: THREE.BufferGeometry;
  private readonly debrisPoints: THREE.Points;
  private readonly debrisMaterial: THREE.ShaderMaterial;
  private nextDebris = 0;

  // --- Smoke / dust ----------------------------------------------------------
  private readonly smokePuffs: SmokePuff[] = [];
  private nextSmoke = 0;

  // --- Muzzle flash ----------------------------------------------------------
  private readonly flashGroup = new THREE.Group();
  private readonly flashLight: THREE.PointLight;
  private readonly flashHalo: THREE.Sprite;
  private readonly flashCore: THREE.Sprite;
  private readonly flashCone: THREE.Mesh;
  private readonly flashConeMaterial: THREE.MeshBasicMaterial;
  private readonly flashConePositions = new Float32Array(12);
  private readonly flashFrames: THREE.CanvasTexture[];
  private flashFrame = -1;
  private flashTime = 0;
  private flashPeak = 0;
  private readonly flashDuration = 0.14;
  private readonly flashBurstTime = 0.055;
  private flashScale = 1;
  private flashPlumeLen = 0.34;
  private flashPlumeWidth = 0.22;

  // --- Impact lights ---------------------------------------------------------
  private readonly impactLights: ImpactLight[] = [];
  private nextImpactLight = 0;

  // --- Brass casings ---------------------------------------------------------
  private readonly shellGeometry: THREE.BufferGeometry;
  private readonly shellMaterial: THREE.MeshStandardMaterial;
  private readonly casings: CasingField;

  // --- Graphics preset -------------------------------------------------------
  private quality: 'high' | 'balanced' | 'potato' = 'high';
  // --- Zone culling for decals -------------------------------------------------
  private visibleMask = -1;

  // Scratch.
  private readonly tmpNormalMatrix = new THREE.Matrix3();
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpVecB = new THREE.Vector3();
  private readonly tmpVecC = new THREE.Vector3();
  private readonly tmpVecD = new THREE.Vector3();
  private readonly tmpSmoke = new THREE.Vector3();
  private readonly tmpCamPos = new THREE.Vector3();
  private readonly tmpColor = new THREE.Color();
  private readonly tmpMatrix = new THREE.Matrix4();

  constructor(options: BallisticsOptions) {
    this.options = options;
    this.scene = options.scene;
    this.camera = options.camera;
    this.audio = options.audio;
    this.targets = options.targets;
    this.physics = options.physics;
    this.solids = options.solids;
    this.hitObjects = [...this.solids, ...this.targets.getHitMeshes()];
    this.scene.add(this.decalGroup);

    // --- Impact decals -------------------------------------------------------
    const surfaces: ImpactSurface[] = ['concrete', 'plywood', 'rubber', 'metal'];
    this.decalAssets = {} as Record<ImpactSurface, ImpactDecalAsset[]>;
    this.decalMaterials = {} as Record<ImpactSurface, THREE.MeshStandardMaterial[]>;
    for (const surface of surfaces) {
      const assets = [createImpactDecalAsset(surface, 0), createImpactDecalAsset(surface, 1)];
      this.decalAssets[surface] = assets;
      this.decalMaterials[surface] = assets.map(
        (asset) =>
          new THREE.MeshStandardMaterial({
            map: asset.map,
            normalMap: asset.normalMap,
            normalScale: new THREE.Vector2(1.05, 1.05),
            roughness: asset.roughness,
            metalness: asset.metalness,
            transparent: true,
            opacity: 1,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -4,
            polygonOffsetUnits: -4,
            side: THREE.DoubleSide,
            envMap: options.environment ?? null,
            envMapIntensity: 0.28,
          }),
      );
    }

    // --- Tracers (camera-facing ribbons) ---------------------------------------
    this.tracerTexture = createTracerTexture(64, 128);
    for (let i = 0; i < TRACER_POOL; i++) {
      const positions = new Float32Array(12);
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
      geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
      geometry.setIndex([0, 1, 2, 0, 2, 3]);
      const material = new THREE.MeshBasicMaterial({
        map: this.tracerTexture,
        color: new THREE.Color(2.7, 1.75, 0.95),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const tracer = new THREE.Mesh(geometry, material);
      tracer.frustumCulled = false;
      tracer.visible = false;
      tracer.renderOrder = 5;
      this.scene.add(tracer);
      this.projectiles.push({
        active: false,
        owner: 0,
        position: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        muzzle: new THREE.Vector3(),
        traveled: 0,
        time: 0,
        tracer,
        tracerPositions: positions,
        tracerMaterial: material,
        tracerHead: new THREE.Vector3(),
        tracerTail: new THREE.Vector3(),
        echoLife: 0,
      });
    }

    // --- Sparks ----------------------------------------------------------------
    this.sparkPositions = new Float32Array(SPARK_POOL * 3);
    this.sparkColors = new Float32Array(SPARK_POOL * 3);
    for (let i = 0; i < SPARK_POOL; i++) {
      this.sparkPositions[i * 3 + 1] = -50;
      this.sparks.push({
        position: new THREE.Vector3(0, -50, 0),
        velocity: new THREE.Vector3(),
        life: 0,
        maxLife: 0,
        color: new THREE.Color(1, 0.5, 0.1),
        gravity: 9.5,
        drag: 1.1,
      });
    }
    this.sparkGeometry = new THREE.BufferGeometry();
    this.sparkGeometry.setAttribute('position', new THREE.BufferAttribute(this.sparkPositions, 3).setUsage(THREE.DynamicDrawUsage));
    this.sparkGeometry.setAttribute('color', new THREE.BufferAttribute(this.sparkColors, 3).setUsage(THREE.DynamicDrawUsage));
    const sparkMaterial = new THREE.PointsMaterial({
      map: createHotCoreTexture(32),
      size: 0.028,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      alphaTest: 0.01,
    });
    this.sparkPoints = new THREE.Points(this.sparkGeometry, sparkMaterial);
    this.sparkPoints.frustumCulled = false;
    this.sparkPoints.renderOrder = 4;
    this.scene.add(this.sparkPoints);

    // --- Debris chips (soft round points, lit-neutral) -------------------------
    this.debrisPositions = new Float32Array(DEBRIS_POOL * 3);
    this.debrisColors = new Float32Array(DEBRIS_POOL * 3);
    this.debrisAlpha = new Float32Array(DEBRIS_POOL);
    for (let i = 0; i < DEBRIS_POOL; i++) {
      this.debrisPositions[i * 3 + 1] = -50;
      this.debris.push({
        position: new THREE.Vector3(0, -50, 0),
        velocity: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        color: new THREE.Color(0.6, 0.6, 0.6),
        gravity: 9.81,
        bounce: 0,
      });
    }
    this.debrisGeometry = new THREE.BufferGeometry();
    this.debrisGeometry.setAttribute('position', new THREE.BufferAttribute(this.debrisPositions, 3).setUsage(THREE.DynamicDrawUsage));
    this.debrisGeometry.setAttribute('aColor', new THREE.BufferAttribute(this.debrisColors, 3).setUsage(THREE.DynamicDrawUsage));
    this.debrisGeometry.setAttribute('aAlpha', new THREE.BufferAttribute(this.debrisAlpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.debrisMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uSize: { value: 0.012 },
        uViewScale: { value: (window.innerHeight / 2) / Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)) },
      },
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aAlpha;
        uniform float uSize;
        uniform float uViewScale;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(uSize * uViewScale / max(0.08, -mv.z), 1.0, 18.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = dot(c, c);
          if (d > 0.25) discard;
          float edge = smoothstep(0.25, 0.04, d);
          gl_FragColor = vec4(vColor * (0.85 + 0.3 * edge), vAlpha * edge);
        }
      `,
    });
    this.debrisPoints = new THREE.Points(this.debrisGeometry, this.debrisMaterial);
    this.debrisPoints.frustumCulled = false;
    this.debrisPoints.renderOrder = 3;
    this.scene.add(this.debrisPoints);

    // --- Smoke / dust pool -----------------------------------------------------
    const smokeTextures = [createSmokePuffTexture(3, 128), createSmokePuffTexture(17, 128)];
    for (let i = 0; i < SMOKE_POOL; i++) {
      const material = new THREE.SpriteMaterial({
        map: smokeTextures[i % smokeTextures.length],
        color: 0x9fa19c,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(material);
      sprite.visible = false;
      sprite.renderOrder = 3;
      this.scene.add(sprite);
      this.smokePuffs.push({
        sprite,
        velocity: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        startScale: 0.05,
        endScale: 0.3,
        peakOpacity: 0.35,
        rise: 0.14,
        drag: 1.9,
        phase: Math.random() * 6.28,
        spin: (Math.random() - 0.5) * 0.8,
      });
    }

    // --- Muzzle flash: soft HDR burst + fireball flipbook + flickering light --
    const coreTexture = createHotCoreTexture(128);
    this.flashHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coreTexture,
        color: new THREE.Color(0.92, 0.62, 0.36),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.9,
      }),
    );
    this.flashHalo.renderOrder = 8;
    this.flashGroup.add(this.flashHalo);

    this.flashCore = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coreTexture,
        color: new THREE.Color(2.3, 2.05, 1.6),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 1,
      }),
    );
    this.flashCore.renderOrder = 10;
    this.flashGroup.add(this.flashCore);
    this.flashGroup.visible = false;
    this.scene.add(this.flashGroup);

    // Forward powder plume as a billboarded quad (u: muzzle -> tip) that plays
    // a procedural fireball flipbook over the life of the flash.
    this.flashFrames = createMuzzleFireballFrames(7, 6, 128);
    const coneGeometry = new THREE.BufferGeometry();
    coneGeometry.setAttribute('position', new THREE.BufferAttribute(this.flashConePositions, 3).setUsage(THREE.DynamicDrawUsage));
    coneGeometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
    coneGeometry.setIndex([0, 1, 2, 0, 2, 3]);
    this.flashConeMaterial = new THREE.MeshBasicMaterial({
      map: this.flashFrames[0],
      color: new THREE.Color(1.58, 1.3, 0.98),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      opacity: 0,
    });
    this.flashCone = new THREE.Mesh(coneGeometry, this.flashConeMaterial);
    this.flashCone.frustumCulled = false;
    this.flashCone.renderOrder = 8;
    this.flashCone.visible = false;
    this.scene.add(this.flashCone);

    // Light stays in the scene permanently with zero intensity so the renderer
    // never has to recompile shaders when a shot is fired.
    this.flashLight = new THREE.PointLight(0xffb469, 0, 10, 2);
    this.flashLight.position.set(0, -10, 0);
    this.scene.add(this.flashLight);

    // --- Impact light pool ------------------------------------------------------
    for (let i = 0; i < IMPACT_LIGHT_POOL; i++) {
      const light = new THREE.PointLight(0xffb060, 0, 4.5, 2);
      light.position.set(0, -10, 0);
      this.scene.add(light);
      this.impactLights.push({ light, time: 0, maxTime: 0.1, peak: 0 });
    }

    // --- Brass casings (rigid-body field) ----------------------------------------
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.0096),
      new THREE.Vector2(0.0049, -0.0096),
      new THREE.Vector2(0.0049, -0.0089),
      new THREE.Vector2(0.00415, -0.0086),
      new THREE.Vector2(0.00415, -0.0078),
      new THREE.Vector2(0.00455, -0.0074),
      new THREE.Vector2(0.0047, 0.0058),
      new THREE.Vector2(0.00415, 0.0069),
      new THREE.Vector2(0.00415, 0.0092),
      new THREE.Vector2(0.00385, 0.0096),
      new THREE.Vector2(0.0, 0.0096),
    ];
    this.shellGeometry = new THREE.LatheGeometry(profile, 12);
    const brass = createBrassCasingTextures();
    this.shellMaterial = new THREE.MeshStandardMaterial({
      map: brass.map,
      roughnessMap: brass.roughnessMap,
      // Below white, or the muzzle flash turns every case into a glowing ember.
      color: 0x8c8c8c,
      roughness: 1.0,
      metalness: 1.0,
      envMap: options.environment ?? null,
      envMapIntensity: 1.2,
      side: THREE.DoubleSide,
    });
    this.casings = new CasingField(this.scene, this.shellGeometry, this.shellMaterial, this.physics, this.audio);
  }

  /**
   * Graphics preset hook. Potato mode removes the muzzle-flash and impact
   * PointLights from the shader (sprites/tracers/decals/casings stay) and
   * stops spawning smoke puffs.
   */
  setQuality(mode: 'high' | 'balanced' | 'potato'): void {
    this.quality = mode;
    const lights = mode !== 'potato';
    this.flashLight.visible = lights;
    if (!lights) this.flashLight.intensity = 0;
    // Every light costs each lit pixel all the time, so impact glow is High only.
    for (const entry of this.impactLights) {
      entry.light.visible = mode === 'high';
      if (mode !== 'high') entry.light.intensity = 0;
    }
  }

  /** Zone culling for bullet-hole decals; hidden rooms do not draw their decals. */
  setVisibilityMask(mask: number): void {
    if (mask === this.visibleMask) return;
    this.visibleMask = mask;
    for (const decal of this.decals) {
      const zm = (decal.userData.zoneMask as number | undefined) ?? -1;
      decal.visible = (zm & mask) !== 0;
    }
  }

  // ---------------------------------------------------------------------------
  // Ray queries
  // ---------------------------------------------------------------------------

  /** Let bullets hit something added after the map was built. */
  addSolid(object: THREE.Object3D): void {
    this.hitObjects.push(object);
  }

  removeSolid(object: THREE.Object3D): void {
    const i = this.hitObjects.indexOf(object);
    if (i >= 0) this.hitObjects.splice(i, 1);
  }

  private findHit(origin: THREE.Vector3, direction: THREE.Vector3, maxDistance: number, owner = 0): ResolvedHit | null {
    this.raycaster.set(origin, direction);
    this.raycaster.far = maxDistance;
    const hits = this.raycaster.intersectObjects(this.hitObjects, true);
    for (const hit of hits) {
      if (!hit.face) continue;
      const targetId = this.targets.resolveTargetId(hit.object);
      const isReset = this.targets.isResetObject(hit.object);
      const surface = (hit.object.userData.surface as ImpactSurface | undefined) ?? null;
      // Ignore unrecognised children (labels, glow sprites and other helpers).
      const player = hit.object.userData.player as number | undefined;
      if (targetId === null && !isReset && surface === null && (player === undefined || player === owner)) continue;
      const normal = hit.face.normal
        .clone()
        .applyMatrix3(this.tmpNormalMatrix.getNormalMatrix(hit.object.matrixWorld))
        .normalize();
      return {
        distance: hit.distance,
        point: hit.point.clone(),
        normal,
        object: hit.object,
        targetId,
        isReset,
        surface,
        faceIndex: hit.faceIndex ?? -1,
      };
    }
    return null;
  }

  /** Is something solid between two points? */
  blocked(from: THREE.Vector3, to: THREE.Vector3): boolean {
    const way = to.clone().sub(from);
    const length = way.length();
    const hit = length > 0.5 ? this.probe(from, way.divideScalar(length), length - 0.4) : null;
    return hit !== null && hit.object.userData.player === undefined;
  }

  /** Non-destructive raycast used by the laser dot and auto-exposure probe. */
  probe(origin: THREE.Vector3, direction: THREE.Vector3, maxDistance = 42): ProbeHit | null {
    const hit = this.findHit(origin, direction, maxDistance);
    if (!hit) return null;
    return {
      distance: hit.distance,
      point: hit.point,
      normal: hit.normal,
      object: hit.object,
      targetId: hit.targetId,
      isReset: hit.isReset,
    };
  }

  // ---------------------------------------------------------------------------
  // Firing
  // ---------------------------------------------------------------------------

  /**
   * Launch a single 9mm projectile from the shooter's eye line (muzzle visuals
   * start at `muzzleWorld`). `spreadRad` is the cone half-angle in radians.
   * Muzzle flash is immediate; impacts resolve when the pill arrives. `flash`
   * scales it: near 0 leaves smoke only (suppressed), below 0 draws nothing
   * (every pellet after the first).
   */
  /** Returns the direction after spread; the vector is reused by the next call. */
  fire(origin: THREE.Vector3, direction: THREE.Vector3, muzzleWorld: THREE.Vector3, spreadRad = 0, flash = 1, owner = 0): THREE.Vector3 {
    const p = this.projectiles[this.nextProjectile];
    this.nextProjectile = (this.nextProjectile + 1) % this.projectiles.length;

    // Spread cone in an orthonormal basis around the aim ray.
    const dir = this.tmpVecA.copy(direction).normalize();
    if (spreadRad > 0.00001) {
      const right = this.tmpVecB.crossVectors(dir, UP);
      if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
      right.normalize();
      const up = this.tmpVecC.crossVectors(right, dir).normalize();
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * spreadRad;
      dir.addScaledVector(right, Math.cos(angle) * radius).addScaledVector(up, Math.sin(angle) * radius).normalize();
    }

    p.active = true;
    p.owner = owner;
    p.position.copy(origin);
    p.velocity.copy(dir).multiplyScalar(MUZZLE_SPEED);
    p.muzzle.copy(muzzleWorld);
    p.traveled = 0;
    p.time = 0;
    p.echoLife = 0;
    p.tracerHead.copy(muzzleWorld);
    p.tracerTail.copy(muzzleWorld);
    p.tracer.visible = false;

    if (flash >= 0) {
      this.spawnMuzzleFlash(muzzleWorld, dir, flash);
      this.shotsFired += 1;
    }
    return p.velocity;
  }

  /** Eject a spent casing from the slide's ejection port. */
  ejectCasing(position: THREE.Vector3, rightDir: THREE.Vector3, forwardDir: THREE.Vector3, power = 1): void {
    this.casings.eject(position, rightDir, forwardDir, power);
    // Thin wisp of propellant smoke trailing the case out of the port.
    this.tmpVecA.copy(UP).addScaledVector(rightDir, 0.38).normalize();
    this.spawnSmoke(position, this.tmpVecA, 1, 0x8f8e88, 0.22, 0.46, 0.9);
  }

  private spawnMuzzleFlash(muzzleWorld: THREE.Vector3, direction: THREE.Vector3, flash: number): void {
    const dir = direction.clone();
    if (flash < 0.2) {
      this.spawnMuzzleSmoke(muzzleWorld, dir);
      return;
    }
    const scale = (0.86 + Math.random() * 0.42) * flash;
    this.flashScale = scale;
    this.flashGroup.position.copy(muzzleWorld).addScaledVector(dir, 0.02);
    this.flashGroup.visible = true;
    this.flashTime = this.flashDuration * (0.9 + Math.random() * 0.22);
    // The light is pushed ~0.35 m down-range so it illuminates the room without
    // over-exposing the pistol and glove that sit centimetres from the muzzle.
    this.flashPeak = 34 * scale;
    this.flashFrame = -1;

    // Soft white-hot core + warm halo at the muzzle (first ~50 ms).
    const roll = Math.random() * Math.PI * 2;
    this.flashHalo.scale.set(0.15 * scale, 0.15 * scale, 1);
    this.flashHalo.material.rotation = roll;
    this.flashHalo.material.opacity = 0.62;
    this.flashCore.scale.set(0.072 * scale, 0.072 * scale, 1);
    this.flashCore.material.opacity = 1;

    // Fireball plume: quad billboarded around the bore axis (local +X = bore,
    // local +Z toward camera), rolled a little for variety, playing the
    // procedural fireball flipbook as the flash decays.
    const toCam = this.camera.getWorldPosition(new THREE.Vector3()).sub(muzzleWorld).normalize();
    const xAxis = dir.clone().addScaledVector(toCam, -dir.dot(toCam));
    if (xAxis.lengthSq() < 1e-6) xAxis.copy(dir);
    xAxis.normalize();
    const yAxis = new THREE.Vector3().crossVectors(toCam, xAxis).normalize();
    this.tmpMatrix.makeBasis(xAxis, yAxis, toCam);
    const coneQuat = new THREE.Quaternion().setFromRotationMatrix(this.tmpMatrix);
    coneQuat.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (Math.random() - 0.5) * 2.2));
    this.flashCone.quaternion.copy(coneQuat);
    this.flashCone.position.copy(muzzleWorld).addScaledVector(dir, 0.004);
    this.flashPlumeLen = 0.17 * scale + Math.random() * 0.05 * scale;
    this.flashPlumeWidth = 0.085 * scale + Math.random() * 0.025 * scale;
    this.flashCone.visible = true;
    this.flashConeMaterial.opacity = 1;

    // Well ahead of the muzzle, or the support hand and barrel burn out.
    this.flashLight.position.copy(muzzleWorld).addScaledVector(dir, 0.9);
    this.flashLight.intensity = this.flashPeak;

    // Powder sparks / embers spitting ahead and sideways.
    const sparkCount = 9 + Math.floor(Math.random() * 6);
    for (let i = 0; i < sparkCount; i++) {
      const fwd = 1.6 + Math.random() * 4.8;
      this.tmpVecC
        .copy(dir)
        .multiplyScalar(fwd)
        .add(this.tmpVecD.set((Math.random() - 0.5) * 2.4, (Math.random() - 0.2) * 1.8, (Math.random() - 0.5) * 2.4));
      this.spawnSpark(muzzleWorld, this.tmpVecC, 0xffb45a, 0.05 + Math.random() * 0.2, 2.8, 2.3);
    }

    this.spawnMuzzleSmoke(muzzleWorld, dir);
  }

  /** Hot fast puff plus a slower rising cloud. */
  private spawnMuzzleSmoke(muzzleWorld: THREE.Vector3, dir: THREE.Vector3): void {
    const smokeDir = dir.clone().multiplyScalar(0.95).addScaledVector(UP, 0.22).normalize();
    this.spawnSmoke(muzzleWorld, smokeDir, 1, 0x8b8a84, 0.2, 0.5, 1.3);
    smokeDir.copy(dir).multiplyScalar(0.4).addScaledVector(UP, 0.55).normalize();
    this.spawnSmoke(muzzleWorld, smokeDir, 1, 0x77766f, 0.14, 0.85, 1.7);
  }

  // ---------------------------------------------------------------------------
  // Projectile integration & impact resolution
  // ---------------------------------------------------------------------------

  private updateProjectiles(dt: number): void {
    // Drop over one 60 Hz step is under 2 mm, so finer steps only cost raycasts.
    const stepMax = 1 / 60;
    for (const p of this.projectiles) {
      if (p.active) {
        let remaining = dt;
        while (remaining > 1e-6 && p.active) {
          const step = Math.min(remaining, stepMax);
          const prev = this.tmpVecA.copy(p.position);
          const speed = p.velocity.length();
          // Semi-implicit Euler with quadratic drag and gravity.
          const dragFactor = Math.max(0, 1 - DRAG_K * speed * step);
          p.velocity.multiplyScalar(dragFactor);
          p.velocity.y -= GRAVITY * step;
          p.position.addScaledVector(p.velocity, step);
          const segDir = this.tmpVecB.copy(p.position).sub(prev);
          const segLen = segDir.length();
          const baseTraveled = p.traveled;
          const baseTime = p.time;
          p.traveled += segLen;
          p.time += step;

          if (segLen > 1e-7) {
            segDir.multiplyScalar(1 / segLen);
            const hit = this.findHit(prev, segDir, segLen, p.owner);
            if (hit) {
              const impactDistance = baseTraveled + hit.distance;
              const impactTime = baseTime + step * Math.min(1, hit.distance / segLen);
              this.resolveImpact(p, hit, impactDistance, impactTime);
              p.active = false;
              break;
            }
          }
          if (p.traveled >= MAX_RANGE || p.time >= PROJECTILE_LIFE) {
            p.active = false;
            break;
          }
          remaining -= step;
        }
      }
      this.updateTracer(p, dt);
    }
  }

  private updateTracer(p: Projectile, dt: number): void {
    let brightness = 0;
    if (p.active && p.time <= TRACER_LIFE) {
      // The streak converges from the muzzle onto the true ballistic path.
      const blend = Math.min(1, p.traveled / 5.5);
      const dir = this.tmpVecA.copy(p.velocity).normalize();
      const tailLen = Math.min(p.traveled, 2.3);
      p.tracerHead.copy(p.muzzle).lerp(p.position, blend);
      const tailWorld = this.tmpVecC.copy(p.position).addScaledVector(dir, -tailLen);
      p.tracerTail.copy(p.muzzle).lerp(tailWorld, blend);
      const u = p.time / TRACER_LIFE;
      brightness = Math.min(1, 0.7 + u * 4) * Math.pow(1 - u, 1.25);
    } else if (!p.active && p.echoLife > 0) {
      // Short afterglow so the streak still reads on impact in a small room.
      p.echoLife -= dt;
      const e = Math.max(0, p.echoLife / TRACER_ECHO_LIFE);
      brightness = 0.75 * e * e;
    }
    if (brightness <= 0.012) {
      if (p.tracer.visible) {
        p.tracer.visible = false;
        p.tracerMaterial.opacity = 0;
      }
      if (!p.active) p.echoLife = 0;
      return;
    }

    const head = p.tracerHead;
    const tail = p.tracerTail;
    const axis = this.tmpVecA.copy(head).sub(tail);
    if (axis.lengthSq() < 1e-8) {
      p.tracer.visible = false;
      return;
    }
    const cam = this.tmpCamPos;
    this.camera.getWorldPosition(cam);
    const mid = this.tmpVecB.copy(tail).lerp(head, 0.5);
    const toCam = this.tmpVecC.copy(cam).sub(mid);
    const camDist = toCam.length();
    toCam.multiplyScalar(1 / Math.max(camDist, 1e-4));
    const side = this.tmpVecD.crossVectors(axis, toCam);
    if (side.lengthSq() < 1e-10) side.copy(UP);
    side.normalize().multiplyScalar(0.011 + camDist * 0.0008);
    const pos = p.tracerPositions;
    // tail-, head-, head+, tail+
    pos[0] = tail.x - side.x;
    pos[1] = tail.y - side.y;
    pos[2] = tail.z - side.z;
    pos[3] = head.x - side.x;
    pos[4] = head.y - side.y;
    pos[5] = head.z - side.z;
    pos[6] = head.x + side.x;
    pos[7] = head.y + side.y;
    pos[8] = head.z + side.z;
    pos[9] = tail.x + side.x;
    pos[10] = tail.y + side.y;
    pos[11] = tail.z + side.z;
    (p.tracer.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    p.tracerMaterial.opacity = brightness;
    p.tracer.visible = true;
  }

  private resolveImpact(p: Projectile, hit: ResolvedHit, distance: number, timeOfFlight: number): void {
    p.echoLife = TRACER_ECHO_LIFE;
    const point = hit.point;
    const normal = hit.normal;
    const speed = p.velocity.length();
    const energyJ = 0.5 * BULLET_MASS_KG * speed * speed;
    const dirAtImpact = this.tmpVecC.copy(p.velocity).normalize().clone();

    if (hit.object.userData.player !== undefined) {
      // The room or the campaign decides the damage; this is the puff off the jacket.
      if (!p.owner) this.options.onPersonHit?.(hit.object.userData.player as number, hit.object);
      this.spawnDebris(point, normal, [0x4a4640, 0x6d665c], 8, 0.7);
      this.spawnSmoke(point, normal, 2, 0xa89c88, 0.4, 0.7);
      this.audio.impact('rubber', point);
      this.finishImpact({ surface: 'target', distance, speed, energyJ, timeOfFlightMs: timeOfFlight * 1000, targetId: null });
      return;
    }

    if (hit.isReset && !p.owner) {
      this.targets.resetAll();
      this.audio.resetClunk();
      this.audio.resetBeep();
      this.audio.resetMechanism();
      this.options.onReset?.();
      this.spawnSparks(point, normal, 16, 0xffb35a, 1.25);
      this.spawnDebris(point, normal, [0xd8d8d2, 0x8a8a86], 8, 1.0);
      this.spawnImpactLight(point, normal, 0xffb060, 20, 0.1);
      this.spawnSmoke(point, normal, 2, 0x8e8d88, 0.4, 0.8);
      const report: ImpactReport = {
        surface: 'metal',
        distance,
        speed,
        energyJ,
        timeOfFlightMs: timeOfFlight * 1000,
        targetId: null,
      };
      this.finishImpact(report);
      return;
    }

    if (hit.targetId !== null) {
      const energyScale = THREE.MathUtils.clamp(energyJ / (0.5 * BULLET_MASS_KG * MUZZLE_SPEED * MUZZLE_SPEED), 0.65, 1.25);
      const result = this.targets.hit(hit.targetId, point, normal, dirAtImpact, energyScale);
      if (result?.kind === 'dummy') {
        // Foam and vinyl: a dull thud and crumbs, no ringing steel.
        this.spawnDebris(point, normal, [0xd9cdb8, 0xb9a98c, 0x4a4640], 12, 0.8);
        this.spawnSmoke(point, normal, 2, 0xa89c88, 0.4, 0.8);
        this.audio.impact('rubber', point);
        if (!p.owner) this.options.onTargetHit?.(result, result.label);
        this.targetHits += 1;
        this.finishImpact({ surface: 'target', distance, speed, energyJ, timeOfFlightMs: timeOfFlight * 1000, targetId: hit.targetId });
        return;
      }
      this.spawnSparks(point, normal, 26, 0xffd684, 1.55);
      this.spawnDebris(point, normal, [0xe8e6df, 0xcfcdc6, 0x3a3a3c, 0xe4b33a], 9, 1.25);
      this.spawnSmoke(point, normal, 2, 0x77766f, 0.55, 0.85);
      this.spawnImpactLight(point, normal, 0xffb45e, 30 * energyScale, 0.12);
      this.audio.targetPing(point, result?.kind ?? 'torso', result?.pitchScale ?? 1);
      if (result && !p.owner) this.options.onTargetHit?.(result, result.label);
      this.targetHits += 1;
      this.finishImpact({
        surface: 'target',
        distance,
        speed,
        energyJ,
        timeOfFlightMs: timeOfFlight * 1000,
        targetId: hit.targetId,
      });
      return;
    }

    const worldSurface: ImpactSurface = hit.surface ?? 'concrete';
    // Whoever shot it tells everyone what broke.
    const prop = p.owner ? null : this.options.breakables.hit(hit.object, hit.faceIndex, 1);
    if (prop?.broken) {
      this.breakEffects(prop, point, normal);
      this.options.onWorldHit?.(worldSurface);
      this.worldHits += 1;
      this.finishImpact({ surface: worldSurface, distance, speed, energyJ, timeOfFlightMs: timeOfFlight * 1000, targetId: null });
      return;
    }
    if (prop?.kind === 'drum' || prop?.kind === 'fuelDrum') this.audio.drumDent(point);
    this.audio.impact(worldSurface, point);
    this.addDecal(point, normal, worldSurface);

    if (worldSurface === 'plywood') {
      this.spawnSparks(point, normal, 4, 0xffb765, 0.7);
      this.spawnDebris(point, normal, [0xc9a577, 0xa9865f, 0x7c5a38, 0x5a3f26], 18, 1.0);
      this.spawnImpactLight(point, normal, 0xff9d52, 5, 0.07);
      this.spawnSmoke(point, normal, 3, 0x9a8365, 0.5, 1.05);
    } else if (worldSurface === 'rubber') {
      this.spawnSparks(point, normal, 2, 0xff9b5a, 0.55);
      this.spawnDebris(point, normal, [0x3f4144, 0x55585c, 0x2c2e30], 10, 0.8);
      this.spawnImpactLight(point, normal, 0xff8a4a, 2, 0.05);
      this.spawnSmoke(point, normal, 1, 0x3c3e40, 0.4, 0.7);
    } else if (worldSurface === 'metal') {
      this.spawnSparks(point, normal, 18, 0xffcf8a, 1.35);
      this.spawnDebris(point, normal, [0xd5d7da, 0x9fa3a8, 0x56595d], 8, 1.1);
      this.spawnImpactLight(point, normal, 0xffb05c, 16, 0.09);
      this.spawnSmoke(point, normal, 2, 0x8e8c86, 0.5, 0.85);
    } else {
      this.spawnSparks(point, normal, 7, 0xffc27a, 0.9);
      this.spawnDebris(point, normal, [0xb7b0a4, 0x989186, 0x7d766c, 0xd0cabf], 20, 1.0);
      this.spawnImpactLight(point, normal, 0xffb070, 7, 0.07);
      this.spawnSmoke(point, normal, 3, 0x94928b, 0.5, 1.15);
    }

    this.options.onWorldHit?.(worldSurface);
    this.worldHits += 1;
    this.finishImpact({
      surface: worldSurface,
      distance,
      speed,
      energyJ,
      timeOfFlightMs: timeOfFlight * 1000,
      targetId: null,
    });
  }

  /** Show and sound a prop breaking, and take along what it held up or blew up. */
  breakEffects(prop: BreakableProp, point: THREE.Vector3, normal: THREE.Vector3): void {
    const { breakables, targets } = this.options;
    // Its bullet holes go with it.
    const reach = prop.box.clone().expandByScalar(0.06);
    for (let i = this.decals.length - 1; i >= 0; i--) {
      if (!reach.containsPoint(this.decals[i].position)) continue;
      this.decalGroup.remove(this.decals[i]);
      this.decals.splice(i, 1);
    }
    const center = prop.box.getCenter(new THREE.Vector3());
    if (prop.kind === 'lamp' || prop.kind === 'exit') {
      this.audio.glassBreak(center);
      this.audio.sparkZap(center);
      this.spawnSparks(point, normal, 30, 0xffe2a0, 1.3);
      this.spawnDebris(point, normal, [0xe8f0f2, 0xb9c6c9, 0x55585c], 16, 0.9);
      this.spawnImpactLight(point, normal, 0xffe0a0, 26, 0.14);
    } else if (prop.kind === 'fuelDrum') {
      this.audio.drumBlast(center);
      const up = new THREE.Vector3(0, 1, 0);
      this.spawnSparks(center, up, 60, 0xffa040, 2.6);
      this.spawnDebris(center, up, [0x8a2a1e, 0x3a3a3c, 0x1c1c1c], 26, 2.2);
      this.spawnSmoke(center, up, 8, 0x3a3632, 1.6, 1.8);
      this.spawnImpactLight(center, up, 0xff8a30, 160, 0.4);
      for (const other of breakables.near(center, BLAST_RADIUS)) this.breakToo(other, up);
      const at = new THREE.Vector3();
      for (const t of targets.targets) {
        t.plateGroup.getWorldPosition(at);
        if (at.distanceTo(center) > BLAST_RADIUS + 0.8) continue;
        const push = at.clone().sub(center).setY(0.01).normalize();
        targets.hit(t.id, at, push.clone().negate(), push, 4);
      }
    } else {
      const wood = prop.kind !== 'sign';
      if (wood) this.audio.woodBreak(center);
      else this.audio.impact('metal', center);
      const palette = wood ? [0xc9a577, 0xa9865f, 0x7c5a38, 0x5a3f26] : [0xd5d7da, 0x9fa3a8, 0x56595d];
      this.spawnDebris(center, normal, palette, 34, 1.3);
      this.spawnSmoke(center, normal, wood ? 5 : 2, wood ? 0x9a8365 : 0x8e8c86, 0.8, 1.2);
    }
    for (const other of breakables.restingOn(prop)) this.breakToo(other, normal);
  }

  private breakToo(prop: BreakableProp, normal: THREE.Vector3): void {
    if (prop.broken) return;
    this.options.breakables.break(prop.id);
    this.options.breakables.onBreak?.(prop);
    this.breakEffects(prop, prop.box.getCenter(new THREE.Vector3()), normal);
  }

  private finishImpact(report: ImpactReport): void {
    this.lastReport = report;
    this.options.onImpact?.(report);
  }

  // ---------------------------------------------------------------------------
  // Stats / telemetry
  // ---------------------------------------------------------------------------

  getStats(): BallisticsStats {
    let inFlight = 0;
    for (const p of this.projectiles) if (p.active) inFlight += 1;
    return {
      shots: this.shotsFired,
      targetHits: this.targetHits,
      worldHits: this.worldHits,
      roundsInFlight: inFlight,
      accuracy: this.shotsFired > 0 ? this.targetHits / this.shotsFired : 0,
      lastDistance: this.lastReport.distance,
      lastSpeed: this.lastReport.speed,
      lastEnergyJ: this.lastReport.energyJ,
      lastTimeOfFlightMs: this.lastReport.timeOfFlightMs,
    };
  }

  /** Compact HUD/debug string: shots -> target hits, accuracy, last energy + speed. */
  getTelemetry(): string {
    const s = this.getStats();
    const acc = Math.round(s.accuracy * 100);
    return `BALL ${s.targetHits}/${s.shots} · ${acc}% · ${Math.round(s.lastEnergyJ)} J · ${Math.round(s.lastSpeed)} M/S`;
  }

  // ---------------------------------------------------------------------------
  // Impact pool helpers
  // ---------------------------------------------------------------------------

  /** One mesh per bullet-hole material, for building shaders at boot. */
  decalSamples(): THREE.Mesh[] {
    return Object.values(this.decalMaterials).flat().map((m) => new THREE.Mesh(this.decalGeometry, m));
  }

  private addDecal(point: THREE.Vector3, normal: THREE.Vector3, surface: ImpactSurface): void {
    const assets = this.decalAssets[surface];
    const variant = Math.random() < 0.5 ? 0 : 1;
    const asset = assets[variant];
    const material = this.decalMaterials[surface][variant];
    const mesh = new THREE.Mesh(this.decalGeometry, material);
    mesh.position.copy(point).addScaledVector(normal, 0.0035 + Math.random() * 0.0018);
    mesh.quaternion.setFromUnitVectors(Z_AXIS, normal);
    mesh.rotateZ(Math.random() * Math.PI * 2);
    const size = asset.worldSize * (0.82 + Math.random() * 0.46);
    const flip = Math.random() < 0.5 ? -1 : 1;
    mesh.scale.set(size * flip, size, 1);
    mesh.renderOrder = 1;
    mesh.raycast = () => undefined;
    // A wall hit belongs to the room in front of the wall too (sample a little
    // along the surface normal, which points into the shooter's room).
    const zoneMask = zoneMaskAt(point.x, point.z) | zoneMaskAt(point.x + normal.x * 0.25, point.z + normal.z * 0.25);
    mesh.userData.zoneMask = zoneMask;
    if ((zoneMask & this.visibleMask) === 0) mesh.visible = false;
    this.decalGroup.add(mesh);
    this.decals.push(mesh);
    while (this.decals.length > this.maxDecals) {
      const old = this.decals.shift();
      if (old) this.decalGroup.remove(old);
    }
  }

  private spawnImpactLight(point: THREE.Vector3, normal: THREE.Vector3, colorHex: number, peak: number, duration: number): void {
    const slot = this.impactLights[this.nextImpactLight];
    this.nextImpactLight = (this.nextImpactLight + 1) % this.impactLights.length;
    slot.light.position.copy(point).addScaledVector(normal, 0.055);
    slot.light.color.setHex(colorHex);
    slot.time = duration;
    slot.maxTime = duration;
    slot.peak = peak;
    slot.light.intensity = peak;
  }

  private spawnSpark(
    origin: THREE.Vector3,
    velocity: THREE.Vector3,
    colorHex: number,
    life: number,
    gravity: number,
    drag: number,
  ): void {
    const spark = this.sparks[this.nextSpark];
    this.nextSpark = (this.nextSpark + 1) % SPARK_POOL;
    spark.position.copy(origin);
    spark.velocity.copy(velocity);
    spark.maxLife = Math.max(0.02, life);
    spark.life = spark.maxLife;
    spark.gravity = gravity;
    spark.drag = drag;
    spark.color.setHex(colorHex);
  }

  private spawnSparks(point: THREE.Vector3, normal: THREE.Vector3, count: number, colorHex: number, power = 1): void {
    const baseColor = this.tmpColor.setHex(colorHex);
    for (let i = 0; i < count; i++) {
      const spark = this.sparks[this.nextSpark];
      this.nextSpark = (this.nextSpark + 1) % SPARK_POOL;
      spark.position.copy(point).addScaledVector(normal, 0.014);
      const tangent = this.tmpVecA.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
      tangent.addScaledVector(normal, -tangent.dot(normal));
      if (tangent.lengthSq() > 1e-6) tangent.normalize();
      const speed = (1.3 + Math.random() * 4.6) * power;
      spark.velocity
        .copy(normal)
        .multiplyScalar(speed * (0.3 + Math.random() * 0.8))
        .addScaledVector(tangent, speed * (0.3 + Math.random() * 0.95));
      spark.maxLife = 0.16 + Math.random() * 0.44;
      spark.life = spark.maxLife;
      spark.gravity = 9.8;
      spark.drag = 1.1 + Math.random() * 0.8;
      spark.color.copy(baseColor).lerp(this.tmpColor.setHex(0xffffe6), Math.random() * 0.6);
    }
  }

  private spawnDebris(point: THREE.Vector3, normal: THREE.Vector3, palette: number[], count: number, power = 1): void {
    for (let i = 0; i < count; i++) {
      const chip = this.debris[this.nextDebris];
      this.nextDebris = (this.nextDebris + 1) % DEBRIS_POOL;
      chip.position.copy(point).addScaledVector(normal, 0.006);
      const tangent = this.tmpVecA.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
      tangent.addScaledVector(normal, -tangent.dot(normal));
      if (tangent.lengthSq() > 1e-6) tangent.normalize();
      const speed = (0.8 + Math.random() * 3.4) * power;
      chip.velocity
        .copy(normal)
        .multiplyScalar(speed * (0.35 + Math.random() * 0.9))
        .addScaledVector(tangent, speed * (0.25 + Math.random() * 0.85));
      chip.velocity.y += 0.4 + Math.random() * 1.3;
      chip.maxLife = 0.45 + Math.random() * 0.95;
      chip.life = chip.maxLife;
      chip.gravity = 9.8;
      chip.bounce = 0.15 + Math.random() * 0.3;
      const hex = palette[Math.floor(Math.random() * palette.length)] ?? 0x9a9a94;
      chip.color.setHex(hex).multiplyScalar(0.72 + Math.random() * 0.4);
    }
  }

  private spawnSmoke(
    point: THREE.Vector3,
    pushDir: THREE.Vector3,
    count: number,
    colorHex: number,
    opacity: number,
    lifeScale = 1,
    pushScale = 1,
  ): void {
    // Translucent smoke puffs are pure fill-rate: skipped in potato mode.
    if (this.quality === 'potato') return;
    for (let i = 0; i < count; i++) {
      const puff = this.smokePuffs[this.nextSmoke];
      this.nextSmoke = (this.nextSmoke + 1) % SMOKE_POOL;
      puff.sprite.position.copy(point).addScaledVector(pushDir, 0.05 + Math.random() * 0.09);
      puff.velocity
        .copy(pushDir)
        .multiplyScalar((0.3 + Math.random() * 0.55) * pushScale)
        .add(this.tmpSmoke.set((Math.random() - 0.5) * 0.36, 0.08 + Math.random() * 0.28, (Math.random() - 0.5) * 0.36));
      puff.maxLife = (0.8 + Math.random() * 0.75) * lifeScale;
      puff.life = puff.maxLife;
      puff.startScale = 0.07 + Math.random() * 0.06;
      puff.endScale = (0.36 + Math.random() * 0.34) * (lifeScale < 0.6 ? 0.85 : 1);
      puff.peakOpacity = opacity * (0.62 + Math.random() * 0.34);
      puff.rise = 0.1 + Math.random() * 0.16;
      puff.drag = 1.5 + Math.random() * 1.0;
      puff.phase = Math.random() * Math.PI * 2;
      puff.spin = (Math.random() - 0.5) * 0.9;
      const mat = puff.sprite.material as THREE.SpriteMaterial;
      mat.color.setHex(colorHex);
      mat.rotation = Math.random() * Math.PI * 2;
      mat.opacity = 0;
      puff.sprite.scale.set(puff.startScale, puff.startScale, 1);
      puff.sprite.visible = true;
    }
  }

  // ---------------------------------------------------------------------------
  // Per-frame update
  // ---------------------------------------------------------------------------

  update(dt: number): void {
    const stepDt = Math.min(Math.max(dt, 0.0001), 0.05);

    this.updateProjectiles(stepDt);

    // --- Muzzle flash decay + light flicker ------------------------------------
    if (this.flashTime > 0) {
      this.flashTime -= stepDt;
      if (this.flashTime <= 0) {
        this.flashTime = 0;
        this.flashGroup.visible = false;
        this.flashCone.visible = false;
        this.flashLight.intensity = 0;
      } else {
        const k = Math.min(1, this.flashTime / this.flashDuration);
        const age = 1 - k;
        const flicker = 0.62 + 0.38 * Math.random();
        // Light: sharp initial flash then a short hot afterburn.
        this.flashLight.intensity = this.flashPeak * Math.pow(k, 1.35) * (0.55 + 0.45 * flicker);

        // Soft muzzle burst (core + halo) dies within the first ~55 ms.
        const burst = THREE.MathUtils.clamp(this.flashTime / this.flashBurstTime, 0, 1);
        const burstEnv = burst * burst;
        this.flashHalo.material.opacity = 0.62 * burstEnv;
        const haloScale = 0.15 * this.flashScale * (1 + age * 0.4);
        this.flashHalo.scale.set(haloScale, haloScale, 1);
        this.flashCore.material.opacity = Math.min(1, burstEnv * 1.8);
        const coreScale = 0.072 * this.flashScale * (0.9 + age * 0.35);
        this.flashCore.scale.set(coreScale, coreScale, 1);

        // Fireball plume: play the procedural flipbook as it expands/cools.
        const frame = Math.min(this.flashFrames.length - 1, Math.floor(age * this.flashFrames.length));
        if (frame !== this.flashFrame) {
          this.flashFrame = frame;
          this.flashConeMaterial.map = this.flashFrames[frame];
        }
        const len = this.flashPlumeLen * (0.7 + 0.75 * age);
        const width = this.flashPlumeWidth * (0.72 + 0.62 * age);
        const pos = this.flashConePositions;
        pos[0] = 0;
        pos[1] = -width * 0.5;
        pos[2] = 0;
        pos[3] = len;
        pos[4] = -width * 0.5;
        pos[5] = 0;
        pos[6] = len;
        pos[7] = width * 0.5;
        pos[8] = 0;
        pos[9] = 0;
        pos[10] = width * 0.5;
        pos[11] = 0;
        (this.flashCone.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
        const plumeEnv = Math.min(1, 0.5 + age * 10) * (1 - age * age);
        this.flashConeMaterial.opacity = Math.min(1, plumeEnv * 1.15) * (0.82 + 0.18 * flicker);
        this.flashCone.visible = true;
      }
    }

    // --- Impact lights ---------------------------------------------------------
    for (const slot of this.impactLights) {
      if (slot.time <= 0) {
        if (slot.light.intensity !== 0) slot.light.intensity = 0;
        continue;
      }
      slot.time -= stepDt;
      if (slot.time <= 0) {
        slot.time = 0;
        slot.light.intensity = 0;
      } else {
        const k = slot.time / slot.maxTime;
        slot.light.intensity = slot.peak * k * k * (0.85 + 0.15 * Math.random());
      }
    }

    // --- Sparks (HDR additive point cloud) -------------------------------------
    for (let i = 0; i < SPARK_POOL; i++) {
      const spark = this.sparks[i];
      const posIndex = i * 3;
      if (spark.life <= 0) {
        this.sparkColors[posIndex] = 0;
        this.sparkColors[posIndex + 1] = 0;
        this.sparkColors[posIndex + 2] = 0;
        continue;
      }
      spark.life -= stepDt;
      if (spark.life <= 0) {
        this.sparkPositions[posIndex + 1] = -50;
        this.sparkColors[posIndex] = 0;
        this.sparkColors[posIndex + 1] = 0;
        this.sparkColors[posIndex + 2] = 0;
        continue;
      }
      spark.velocity.y -= spark.gravity * stepDt;
      spark.velocity.multiplyScalar(Math.exp(-spark.drag * stepDt));
      spark.position.addScaledVector(spark.velocity, stepDt);
      if (spark.position.y < 0.008) {
        spark.position.y = 0.008;
        // Sparks die on the floor: small skip, heavy energy loss.
        spark.velocity.y = Math.abs(spark.velocity.y) * 0.24;
        spark.velocity.x *= 0.55;
        spark.velocity.z *= 0.55;
        spark.life = Math.min(spark.life, 0.1);
      }
      this.sparkPositions[posIndex] = spark.position.x;
      this.sparkPositions[posIndex + 1] = spark.position.y;
      this.sparkPositions[posIndex + 2] = spark.position.z;
      const f = Math.max(0, spark.life / spark.maxLife);
      const heat = Math.pow(f, 0.65);
      // Fade sparks that drift right up to the lens so they never pop as huge
      // soft blobs over the viewmodel.
      const camNear = THREE.MathUtils.clamp((spark.position.distanceTo(this.camera.position) - 0.12) / 0.28, 0, 1);
      const intensity = f * (0.4 + 2.9 * heat) * camNear;
      // White-hot at birth cooling through amber to deep orange.
      this.sparkColors[posIndex] = spark.color.r * intensity;
      this.sparkColors[posIndex + 1] = spark.color.g * intensity * (0.42 + 0.58 * heat);
      this.sparkColors[posIndex + 2] = spark.color.b * intensity * (0.18 + 0.82 * heat * heat);
    }
    (this.sparkGeometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.sparkGeometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;

    // --- Debris chips ----------------------------------------------------------
    for (let i = 0; i < DEBRIS_POOL; i++) {
      const chip = this.debris[i];
      const idx = i * 3;
      if (chip.life <= 0) {
        this.debrisAlpha[i] = 0;
        this.debrisPositions[idx + 1] = -50;
        continue;
      }
      chip.life -= stepDt;
      if (chip.life <= 0) {
        this.debrisAlpha[i] = 0;
        this.debrisPositions[idx + 1] = -50;
        continue;
      }
      chip.velocity.y -= chip.gravity * stepDt;
      chip.velocity.multiplyScalar(Math.exp(-0.55 * stepDt));
      chip.position.addScaledVector(chip.velocity, stepDt);
      if (chip.position.y < 0.004) {
        chip.position.y = 0.004;
        chip.velocity.y = Math.abs(chip.velocity.y) * chip.bounce;
        chip.velocity.x *= 0.55;
        chip.velocity.z *= 0.55;
        if (chip.velocity.y < 0.08) {
          chip.velocity.set(0, 0, 0);
          chip.life = Math.min(chip.life, 0.4 + Math.random() * 0.4);
        }
      }
      this.debrisPositions[idx] = chip.position.x;
      this.debrisPositions[idx + 1] = chip.position.y;
      this.debrisPositions[idx + 2] = chip.position.z;
      this.debrisColors[idx] = chip.color.r;
      this.debrisColors[idx + 1] = chip.color.g;
      this.debrisColors[idx + 2] = chip.color.b;
      const a = chip.life / chip.maxLife;
      this.debrisAlpha[i] = Math.min(1, a * 3.2) * Math.min(1, (1 - a) * 14 + 0.2);
    }
    (this.debrisGeometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.debrisGeometry.getAttribute('aColor') as THREE.BufferAttribute).needsUpdate = true;
    (this.debrisGeometry.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;

    // --- Smoke / dust ----------------------------------------------------------
    for (const puff of this.smokePuffs) {
      if (puff.life <= 0) continue;
      puff.life -= stepDt;
      const material = puff.sprite.material as THREE.SpriteMaterial;
      if (puff.life <= 0) {
        puff.sprite.visible = false;
        material.opacity = 0;
        continue;
      }
      puff.velocity.multiplyScalar(Math.exp(-puff.drag * stepDt));
      puff.velocity.y += puff.rise * stepDt;
      // Gentle turbulence as the puff dissipates.
      puff.phase += stepDt * 1.7;
      puff.sprite.position.x += (puff.velocity.x + Math.sin(puff.phase) * 0.045) * stepDt;
      puff.sprite.position.y += (puff.velocity.y + Math.cos(puff.phase * 0.8) * 0.03) * stepDt;
      puff.sprite.position.z += (puff.velocity.z + Math.sin(puff.phase * 0.6 + 1.7) * 0.045) * stepDt;
      const age = 1 - puff.life / puff.maxLife;
      const scale = THREE.MathUtils.lerp(puff.startScale, puff.endScale, Math.sqrt(age));
      puff.sprite.scale.set(scale, scale, 1);
      material.opacity =
        puff.peakOpacity * Math.sin(Math.min(1, age * 4.5) * (Math.PI / 2)) * (1 - age) * (1 - age * 0.25);
      material.rotation += puff.spin * stepDt;
    }

    // --- Brass casings (rigid bodies) --------------------------------------------
    this.casings.update(stepDt);
  }

  dispose(): void {
    this.tracerTexture.dispose();
    this.shellGeometry.dispose();
    this.shellMaterial.map?.dispose();
    this.shellMaterial.roughnessMap?.dispose();
    this.shellMaterial.dispose();
    this.decalGeometry.dispose();
    for (const surface of Object.keys(this.decalAssets) as ImpactSurface[]) {
      for (const asset of this.decalAssets[surface]) {
        asset.map.dispose();
        asset.normalMap.dispose();
      }
      for (const mat of this.decalMaterials[surface]) mat.dispose();
    }
    this.sparkGeometry.dispose();
    (this.sparkPoints.material as THREE.PointsMaterial).dispose();
    this.debrisGeometry.dispose();
    this.debrisMaterial.dispose();
    this.flashCone.geometry.dispose();
    for (const tex of this.flashFrames) tex.dispose();
    this.flashConeMaterial.dispose();
    this.flashHalo.material.map?.dispose();
    this.flashHalo.material.dispose();
    this.flashCore.material.dispose();
    for (const p of this.projectiles) {
      p.tracer.geometry.dispose();
      p.tracerMaterial.dispose();
    }
  }
}
