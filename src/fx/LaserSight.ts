import * as THREE from 'three';
import { createLaserBeamTexture, createLaserDotTexture } from './FxTextures';

export interface LaserHit {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  distance: number;
}

// HDR tints so the beam/dot sit above 1.0 and pick up the bodycam's highlight
// halation without looking like flat neon paint.
const BEAM_COLOR = new THREE.Color(2.9, 0.16, 0.08);
const DOT_COLOR = new THREE.Color(3.2, 0.3, 0.14);

/**
 * Weapon-mounted aiming laser rendered as a coherent-light device:
 * - a thin camera-facing ribbon with a white-hot core (exponential falloff
 *   across the beam) and a very soft scatter halo, whose width follows true
 *   angular divergence (a pixel floor keeps it visible at distance),
 * - the beam starts a few centimetres clear of the aperture so it never
 *   clips through the accessory or the hand,
 * - an impact spot aligned to the struck surface normal with a hot centre and
 *   speckled halo, sized by throw distance,
 * - a small red point light at the spot that tints the struck surface,
 * - subtle atmospheric shimmer on brightness.
 */
export class LaserSight {
  private readonly beam: THREE.Mesh;
  private readonly beamPositions: Float32Array;
  private readonly beamMaterial: THREE.MeshBasicMaterial;
  private readonly dot: THREE.Mesh;
  private readonly dotMaterial: THREE.MeshBasicMaterial;
  private readonly light: THREE.PointLight;
  private enabled = true;
  private lowRes = false;

  private readonly axis = new THREE.Vector3();
  private readonly toCam = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly mid = new THREE.Vector3();
  private readonly start = new THREE.Vector3();
  private readonly end = new THREE.Vector3();
  private readonly cam = new THREE.Vector3();
  private readonly normal = new THREE.Vector3(0, 0, 1);
  private readonly zAxis = new THREE.Vector3(0, 0, 1);

  constructor(scene: THREE.Scene) {
    // --- Beam ribbon --------------------------------------------------------
    this.beamPositions = new Float32Array(4 * 3);
    const beamGeometry = new THREE.BufferGeometry();
    beamGeometry.setAttribute('position', new THREE.BufferAttribute(this.beamPositions, 3).setUsage(THREE.DynamicDrawUsage));
    beamGeometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
    beamGeometry.setIndex([0, 1, 2, 0, 2, 3]);
    this.beamMaterial = new THREE.MeshBasicMaterial({
      map: createLaserBeamTexture(32),
      color: BEAM_COLOR,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.beam = new THREE.Mesh(beamGeometry, this.beamMaterial);
    this.beam.frustumCulled = false;
    this.beam.renderOrder = 6;
    this.beam.visible = false;
    scene.add(this.beam);

    // --- Impact spot (aligned to the surface normal) -------------------------
    // depthTest is off: the dot is the projected aiming spot, so decorative
    // geometry in front of the solid hit surface (straps, shelf stock, chains,
    // rails) must not slice it into fragments.
    this.dotMaterial = new THREE.MeshBasicMaterial({
      map: createLaserDotTexture(128),
      color: DOT_COLOR,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
    });
    this.dot = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.dotMaterial);
    this.dot.renderOrder = 9;
    this.dot.frustumCulled = false;
    this.dot.visible = false;
    scene.add(this.dot);

    // --- Spot light ----------------------------------------------------------
    this.light = new THREE.PointLight(0xff2416, 0, 1.25, 2);
    this.light.position.set(0, -10, 0);
    scene.add(this.light);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.beam.visible = false;
      this.dot.visible = false;
      this.light.intensity = 0;
    }
  }

  /** Potato mode drops the red spill light; beam + dot stay, slightly bolder so they survive 0.55x rendering. */
  setQuality(mode: 'high' | 'balanced' | 'potato'): void {
    this.light.visible = mode === 'high';
    this.lowRes = mode === 'potato';
    // Potato tone maps per material, which washes the red out.
    for (const m of [this.beamMaterial, this.dotMaterial]) {
      m.toneMapped = !this.lowRes;
      m.needsUpdate = true;
    }
    if (mode !== 'high') this.light.intensity = 0;
  }

  /**
   * @param emitterWorld world position of the laser aperture
   * @param direction    unit beam direction (emitter -> aimed point)
   * @param hit          probe result along `direction`, or null for open air
   */
  update(
    ctx: { camera: THREE.Camera; elapsed: number },
    emitterWorld: THREE.Vector3,
    direction: THREE.Vector3,
    hit: LaserHit | null,
  ): void {
    if (!this.enabled) return;
    const { camera, elapsed } = ctx;
    // Atmospheric scintillation: a faint irregular breathing of brightness.
    const shimmer = 0.9 + 0.06 * Math.sin(elapsed * 47.0 + 1.1) + 0.04 * Math.sin(elapsed * 29.3);
    // Clear the aperture housing before the beam becomes visible.
    const apertureClear = 0.04;
    const start = this.start.copy(emitterWorld).addScaledVector(direction, apertureClear);
    const maxBeam = 45;
    let length: number;
    if (hit) {
      length = Math.max(0.05, Math.min(maxBeam, hit.distance - apertureClear));
      this.end.copy(start).addScaledVector(direction, length);
    } else {
      length = maxBeam;
      this.end.copy(start).addScaledVector(direction, length);
    }
    // Beam scatter fades gently with throw but stays visible down the full
    // length of the deep range hall.
    const fade = 1 - THREE.MathUtils.clamp((length - 18) / 34, 0, 0.55);

    // --- Beam ribbon: billboard around the beam axis, per-end half widths ----
    camera.getWorldPosition(this.cam);
    const axis = this.axis.copy(this.end).sub(start);
    this.mid.copy(start).addScaledVector(axis, 0.5);
    this.toCam.copy(this.cam).sub(this.mid).normalize();
    const side = this.side.crossVectors(axis, this.toCam);
    if (side.lengthSq() < 1e-10) side.set(0, 1, 0).cross(axis);
    side.normalize();
    // True angular width is ~0.5 mrad; clamp to a couple of pixels near the
    // camera and grow gently with distance so it stays a hairline, not a band.
    const camDistStart = this.cam.distanceTo(start);
    const camDistEnd = this.cam.distanceTo(this.end);
    const boost = this.lowRes ? 7 : 1;
    const wStart = THREE.MathUtils.clamp(camDistStart * 0.00055, 0.0011, 0.02) * boost;
    const wEnd = THREE.MathUtils.clamp(camDistEnd * 0.00072, 0.0014, 0.032) * boost;
    const p = this.beamPositions;
    // verts: start-, end-, end+, start+
    p[0] = start.x - side.x * wStart;
    p[1] = start.y - side.y * wStart;
    p[2] = start.z - side.z * wStart;
    p[3] = this.end.x - side.x * wEnd;
    p[4] = this.end.y - side.y * wEnd;
    p[5] = this.end.z - side.z * wEnd;
    p[6] = this.end.x + side.x * wEnd;
    p[7] = this.end.y + side.y * wEnd;
    p[8] = this.end.z + side.z * wEnd;
    p[9] = start.x + side.x * wStart;
    p[10] = start.y + side.y * wStart;
    p[11] = start.z + side.z * wStart;
    (this.beam.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    // Fade the tail near the aperture so the beam emerges softly from the lens.
    this.beamMaterial.opacity = Math.min(1, 0.62 * fade * shimmer * (this.lowRes ? 1.25 : 1));
    this.beam.visible = true;

    // --- Impact dot + spot light ---------------------------------------------
    if (hit) {
      const n = this.normal.copy(hit.normal).normalize();
      this.dot.position.copy(hit.point).addScaledVector(n, 0.0045);
      this.dot.quaternion.setFromUnitVectors(this.zAxis, n);
      this.dot.rotateZ(elapsed * 0.7);
      // Spot grows with throw (beam divergence + surface scatter). Fade the
      // physical size down when the muzzle is almost touching the surface so
      // the spot never balloons into a giant blob at point-blank range.
      const nearFade = THREE.MathUtils.clamp(hit.distance / 0.55, 0.32, 1);
      const dotSize =
        THREE.MathUtils.clamp(0.02 + hit.distance * 0.0016, 0.022, 0.1) * (0.95 + 0.05 * shimmer) * nearFade * (this.lowRes ? 5.5 : 1);
      this.dot.scale.set(dotSize, dotSize, 1);
      // Dimmer at grazing incidence (energy spread over more surface).
      const facing = Math.abs(n.dot(this.toCam.copy(this.cam).sub(hit.point).normalize()));
      this.dotMaterial.opacity = (0.35 + 0.6 * Math.pow(facing, 0.6)) * (0.8 + 0.2 * fade) * shimmer;
      this.dot.visible = true;

      // The red spill is a distance cue, not a flashlight: fade it out when
      // the muzzle is right up against the surface so it cannot flood the wall.
      const spill = THREE.MathUtils.clamp((hit.distance - 0.25) / 1.4, 0, 1);
      this.light.position.copy(hit.point).addScaledVector(n, 0.06);
      this.light.intensity = 0.34 * fade * shimmer * spill;
    } else {
      this.dot.visible = false;
      this.light.intensity = 0;
    }
  }

  /** Current beam segment in world space, for the dust field's laser glints. */
  getBeam(outStart: THREE.Vector3, outEnd: THREE.Vector3): boolean {
    if (!this.enabled || !this.beam.visible) return false;
    outStart.copy(this.start);
    outEnd.copy(this.end);
    return true;
  }

  dispose(): void {
    this.beam.geometry.dispose();
    this.beamMaterial.map?.dispose();
    this.beamMaterial.dispose();
    this.dot.geometry.dispose();
    this.dotMaterial.map?.dispose();
    this.dotMaterial.dispose();
  }
}
