import * as THREE from 'three';

export type DustQuality = 'high' | 'balanced' | 'potato';

export interface DustLightState {
  flashOn: boolean;
  flashPos: THREE.Vector3;
  flashDir: THREE.Vector3;
  flashColor: THREE.Color;
  cosInner: number;
  cosOuter: number;
  laserOn: boolean;
  laserStart: THREE.Vector3;
  laserDir: THREE.Vector3;
  laserLen: number;
}

const DUST_COUNTS: Record<DustQuality, number> = {
  high: 2000,
  balanced: 1100,
  potato: 450,
};

// Half-open wrap volume that follows the camera: motes fade out before they
// reach the boundary, so wrapping is invisible.
const BOX_X = 12.0;
const BOX_Y = 3.3;
const BOX_Z = 12.0;

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Musty-air dust field. One GPU-animated THREE.Points cloud follows the camera
 * and models three kinds of airborne particulates:
 *   - fine dust specks (soft, sub-pixel to a few px, the sparkle in a beam),
 *   - out-of-focus bokeh motes near the lens (translucent soft discs with a
 *     slightly brighter rim, like real dust filmed wide open),
 *   - tumbling lint / fibres (elongated soft ellipses that rotate slowly).
 *
 * Lighting is physically motivated rather than a flat "lit by cone" constant:
 *   - inverse-square-ish falloff from the flashlight, with a soft penumbra and
 *     forward-scattering boost (dust scatters more light back toward a lamp
 *     sitting next to the lens, which is why your own flashlight beam looks
 *     dustiest),
 *   - narrow red glints with a faint mist around the aiming-laser segment,
 *   - a barely-there ambient floor so dark corners still feel thick,
 *   - camera motion wake: motes lag and swirl slightly as you move,
 *   - boundary fade on the wrap volume so particles never pop in or out.
 *
 * Everything is evaluated in the vertex/fragment shaders: zero per-particle
 * CPU work, one draw call.
 */
export class DustField {
  readonly points: THREE.Points;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.ShaderMaterial;
  private readonly maxCount: number;

  constructor(scene: THREE.Scene) {
    this.maxCount = DUST_COUNTS.high;
    const rand = seededRandom(0x5eedd057);
    const positions = new Float32Array(this.maxCount * 3);
    const seeds = new Float32Array(this.maxCount * 3);
    const sizes = new Float32Array(this.maxCount);
    const kinds = new Float32Array(this.maxCount);

    for (let i = 0; i < this.maxCount; i++) {
      positions[i * 3] = (rand() - 0.5) * BOX_X;
      positions[i * 3 + 1] = rand() * BOX_Y;
      positions[i * 3 + 2] = (rand() - 0.5) * BOX_Z;
      seeds[i * 3] = rand();
      seeds[i * 3 + 1] = rand();
      seeds[i * 3 + 2] = rand();
      const kindRoll = rand();
      const sizeRoll = rand();
      if (kindRoll < 0.68) {
        // Fine airborne dust: mostly tiny with a few larger flecks.
        kinds[i] = 0;
        sizes[i] = 0.0032 + sizeRoll * sizeRoll * 0.0095;
      } else if (kindRoll < 0.86) {
        // Larger out-of-focus fluff close to the lens.
        kinds[i] = 1;
        sizes[i] = 0.007 + sizeRoll * 0.012;
      } else {
        // Lint / fibres: elongated, tumbling.
        kinds[i] = 2;
        sizes[i] = 0.0055 + sizeRoll * 0.009;
      }
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    this.geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    this.geometry.setAttribute('aKind', new THREE.BufferAttribute(kinds, 1));
    this.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1.7, 0), 13);

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uCamPos: { value: new THREE.Vector3() },
        uWake: { value: new THREE.Vector3() },
        uBox: { value: new THREE.Vector3(BOX_X, BOX_Y, BOX_Z) },
        uPointScale: { value: 520 },
        uAmbient: { value: 0.022 },
        uFlashPos: { value: new THREE.Vector3() },
        uFlashDir: { value: new THREE.Vector3(0, 0, -1) },
        uFlashColor: { value: new THREE.Color(1, 1, 1) },
        uFlashOn: { value: 1 },
        uFlashRange: { value: 16.0 },
        uCosInner: { value: 0.996 },
        uCosOuter: { value: 0.896 },
        uLaserPos: { value: new THREE.Vector3() },
        uLaserDir: { value: new THREE.Vector3(0, 0, -1) },
        uLaserColor: { value: new THREE.Color(4.4, 0.34, 0.15) },
        uLaserLen: { value: 20 },
        uLaserOn: { value: 1 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uCamPos;
        uniform vec3 uWake;
        uniform vec3 uBox;
        uniform float uPointScale;
        uniform float uAmbient;
        uniform vec3 uFlashPos;
        uniform vec3 uFlashDir;
        uniform vec3 uFlashColor;
        uniform float uFlashOn;
        uniform float uFlashRange;
        uniform float uCosInner;
        uniform float uCosOuter;
        uniform vec3 uLaserPos;
        uniform vec3 uLaserDir;
        uniform vec3 uLaserColor;
        uniform float uLaserLen;
        uniform float uLaserOn;

        attribute vec3 aSeed;
        attribute float aSize;
        attribute float aKind;

        varying vec3 vColor;
        varying float vFade;
        varying float vKind;
        varying float vAngle;
        varying float vOpacity;

        void main() {
          float t = uTime;
          float ph1 = aSeed.x * 6.2831853;
          float ph2 = aSeed.y * 6.2831853;
          float ph3 = aSeed.z * 6.2831853;
          float speed = 0.45 + aSeed.z * 0.95;

          // Two-octave drift: slow room-air circulation plus a fine brownian
          // wobble, and a very slow settling drift for the heavier flecks.
          vec3 drift;
          drift.x = sin(t * 0.13 * speed + ph1) * 0.62 + sin(t * 0.31 * speed + ph2 * 1.7) * 0.22 + sin(t * 0.9 + ph3) * 0.028;
          drift.y = sin(t * 0.10 * speed + ph2) * 0.30 + cos(t * 0.27 * speed + ph3) * 0.12 + sin(t * 0.8 + ph1) * 0.024
                  - t * 0.0045 * (0.35 + aSeed.x * 0.75);
          drift.z = cos(t * 0.12 * speed + ph3) * 0.62 + cos(t * 0.29 * speed + ph1) * 0.22 + cos(t * 0.85 + ph2) * 0.028;

          // Motes lag slightly as the camera moves, each at its own rate.
          drift += uWake * (0.45 + aSeed.y * 1.0);

          vec3 base = position + drift;
          vec3 rel = base - vec3(uCamPos.x, 0.0, uCamPos.z);
          rel.x = mod(rel.x + 0.5 * uBox.x, uBox.x) - 0.5 * uBox.x;
          rel.z = mod(rel.z + 0.5 * uBox.z, uBox.z) - 0.5 * uBox.z;
          float wy = mod(base.y, uBox.y);
          vec3 wp = vec3(uCamPos.x + rel.x, wy + 0.08, uCamPos.z + rel.z);

          vec4 mv = viewMatrix * vec4(wp, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = max(-mv.z, 0.001);

          // --- Lighting ------------------------------------------------------
          float albedo = 0.68 + 0.32 * aSeed.x;
          vec3 light = vec3(uAmbient) * (0.35 + 0.65 * aSeed.z) * albedo;

          // Weapon flashlight: soft penumbra cone, inverse-square-ish falloff,
          // and a forward-scattering lobe (brightest when the lamp is beside
          // the lens, as it is with a weapon light).
          vec3 toL = wp - uFlashPos;
          float dl = max(length(toL), 1e-3);
          vec3 lDir = toL / dl;
          float cone = smoothstep(uCosOuter, uCosInner, dot(lDir, uFlashDir));
          float attF = uFlashRange / (uFlashRange + dl * dl);
          vec3 viewDir = normalize(uCamPos - wp);
          float forward = 0.5 + 0.5 * pow(clamp(dot(-lDir, viewDir), 0.0, 1.0), 1.6);
          light += uFlashColor * (uFlashOn * cone * attF * forward * 2.9 * albedo);

          // Aiming laser: tight red glints where a mote crosses the beam plus a
          // faint mist hugging the beam line.
          vec3 lp = wp - uLaserPos;
          float tl = clamp(dot(lp, uLaserDir), 0.04, uLaserLen);
          vec3 closest = uLaserPos + uLaserDir * tl;
          vec3 ld = wp - closest;
          float d2 = dot(ld, ld);
          float core = exp(-d2 / (2.0 * 0.09 * 0.09));
          float mist = exp(-d2 / (2.0 * 0.42 * 0.42));
          // The gun sits by the lens, so motes at arm's length would all flare red.
          float laserNear = smoothstep(0.9, 2.4, dist);
          light += uLaserColor * (uLaserOn * laserNear * (core + 0.22 * mist) * albedo);

          vColor = light;

          // --- Fades ---------------------------------------------------------
          // Never pop at the wrap volume boundary.
          float fx = 1.0 - smoothstep(0.40 * uBox.x, 0.5 * uBox.x, abs(rel.x));
          float fz = 1.0 - smoothstep(0.40 * uBox.z, 0.5 * uBox.z, abs(rel.z));
          float fy = smoothstep(0.0, 0.28, wy) * (1.0 - smoothstep(uBox.y - 0.28, uBox.y, wy));
          float boundary = fx * fz * fy;
          // Out-of-focus motes right against the lens are hidden; far motes
          // dim with distance like real suspended dust in still air.
          float nearFade = smoothstep(0.32, 1.05, dist);
          float farFade = exp(-dist * dist * 0.0032);
          vFade = boundary * nearFade * mix(0.22, 1.0, farFade);

          // --- Shape ---------------------------------------------------------
          vKind = aKind;
          // Fluff and fibres tumble slowly; fine dust only shimmers its roll.
          float spin = aKind > 1.5 ? 1.5 : (aKind > 0.5 ? 0.55 : 0.22);
          vAngle = ph1 + t * (0.12 + aSeed.z * 0.3) * spin;
          // Per-particle opacity: most motes are faint, a minority are bright.
          float r = fract(aSeed.y * 7.31 + aSeed.z * 3.17);
          float bright = 0.42 + 0.58 * r * r;
          vOpacity = aKind > 1.5 ? bright * 0.9 : (aKind > 0.5 ? bright * 0.3 : bright * 0.95);

          // --- Screen size ----------------------------------------------------
          // Slight defocus growth for motes right in front of the lens.
          float defocus = 1.0 + 1.4 * (1.0 - smoothstep(0.35, 1.6, dist));
          float px = aSize * defocus * uPointScale / max(dist, 0.25);
          gl_PointSize = clamp(px, 1.15, 26.0);
          if (-mv.z < 0.3) gl_PointSize = 0.0;
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec3 vColor;
        varying float vFade;
        varying float vKind;
        varying float vAngle;
        varying float vOpacity;

        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float c = cos(vAngle);
          float s = sin(vAngle);
          p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);

          float a;
          if (vKind > 1.5) {
            // Lint / fibre: soft elongated ellipse.
            p.y *= 2.3; // squeeze rather than stretch: the sprite square would clip it
            float r2 = dot(p, p) * 4.0;
            a = pow(smoothstep(1.0, 0.02, r2), 1.5);
          } else if (vKind > 0.5) {
            // Out-of-focus bokeh: flat translucent disc with a faint rim.
            float r = length(p) * 2.0;
            float wob = 1.0 + 0.05 * sin(atan(p.y, p.x) * 3.0 + vAngle);
            float disc = smoothstep(1.0, 0.74, r * wob);
            float rim = 0.62 + 0.38 * smoothstep(0.25, 0.82, r);
            a = disc * rim;
          } else {
            // Fine dust speck: soft gaussian-like core.
            float r2 = dot(p, p) * 4.0;
            a = pow(smoothstep(1.0, 0.0, r2), 1.7);
          }

          a *= vOpacity * vFade;
          if (a <= 0.002) discard;
          gl_FragColor = vec4(vColor, a);
        }
      `,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.name = 'dust_field';
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.points.matrixAutoUpdate = false;
    scene.add(this.points);
    this.setQuality('high');
  }

  setQuality(mode: DustQuality): void {
    const count = Math.min(this.maxCount, DUST_COUNTS[mode]);
    this.geometry.setDrawRange(0, count);
  }

  update(
    camera: THREE.PerspectiveCamera,
    renderHeightPx: number,
    light: DustLightState,
    wake: THREE.Vector3,
    elapsed: number,
  ): void {
    const u = this.material.uniforms;
    u.uTime.value = elapsed;
    camera.getWorldPosition(u.uCamPos.value);
    u.uWake.value.copy(wake);
    // Pixels per world metre at 1 m: projection [5] = 1/tan(fov/2).
    u.uPointScale.value = camera.projectionMatrix.elements[5] * renderHeightPx * 0.5;
    u.uFlashOn.value = light.flashOn ? 1 : 0;
    u.uFlashPos.value.copy(light.flashPos);
    u.uFlashDir.value.copy(light.flashDir);
    u.uFlashColor.value.copy(light.flashColor);
    u.uCosInner.value = light.cosInner;
    u.uCosOuter.value = light.cosOuter;
    u.uLaserOn.value = light.laserOn ? 1 : 0;
    u.uLaserPos.value.copy(light.laserStart);
    u.uLaserDir.value.copy(light.laserDir);
    u.uLaserLen.value = light.laserLen;
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
