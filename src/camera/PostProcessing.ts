import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js';

export interface PostFxParams {
  fisheye: number;
  chromatic: number;
  vignette: number;
  grain: number;
  bloom: number;
  motionBlur: number;
  exposureBias: number;
  autoExposure: boolean;
}

export const DEFAULT_POST_FX: PostFxParams = {
  fisheye: 0.72,
  chromatic: 0.5,
  vignette: 0.62,
  grain: 0.55,
  bloom: 0.48,
  motionBlur: 0.75,
  exposureBias: 0,
  autoExposure: true,
};

const FULLSCREEN_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// ---------------------------------------------------------------------------
// Auto exposure: meter (32x32 grid of cells, 6x6 taps per cell) -> reduce to
// 1x1 log-average luminance -> temporal adaptation in EV space (1x1 float).
// ---------------------------------------------------------------------------

const METER_SIZE = 16;

const METER_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tScene;

  void main() {
    vec2 cell = floor(gl_FragCoord.xy);
    float sum = 0.0;
    float wsum = 0.0;
    float seed = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);

    for (int y = 0; y < 6; y++) {
      for (int x = 0; x < 6; x++) {
        vec2 jitter = vec2(
          fract(seed + float(x) * 0.618 + float(y) * 0.371),
          fract(seed * 1.7 + float(y) * 0.577 + float(x) * 0.223)
        );
        vec2 sub = (vec2(float(x), float(y)) + 0.18 + jitter * 0.64) / 6.0;
        vec2 uv = (cell + sub) / ${METER_SIZE}.0;
        vec3 c = texture2D(tScene, clamp(uv, vec2(0.0005), vec2(0.9995))).rgb;
        float lum = dot(max(c, vec3(0.0)), vec3(0.2126, 0.7152, 0.0722));
        float l = log2(lum + 0.0001);

        // Centre-weighted metering, like the bodycam's exposure sensor.
        vec2 p = uv * 2.0 - 1.0;
        p.x *= 0.82;
        float w = 0.42 + 0.58 * exp(-dot(p, p) * 1.2);
        sum += l * w;
        wsum += w;
      }
    }
    gl_FragColor = vec4(sum / wsum, wsum, 0.0, 1.0);
  }
`;

const REDUCE_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tMeter;

  void main() {
    float sum = 0.0;
    float wsum = 0.0;
    for (int y = 0; y < ${METER_SIZE}; y++) {
      for (int x = 0; x < ${METER_SIZE}; x++) {
        vec4 m = texture2D(tMeter, (vec2(float(x), float(y)) + 0.5) / ${METER_SIZE}.0);
        sum += m.r * m.g;
        wsum += m.g;
      }
    }
    gl_FragColor = vec4(sum / max(wsum, 0.0001), wsum, 0.0, 1.0);
  }
`;

const ADAPT_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tPrev;
  uniform sampler2D tCurrent;
  uniform float uDelta;
  uniform float uKey;
  uniform float uMinEv;
  uniform float uMaxEv;
  uniform float uSpeedUp;
  uniform float uSpeedDown;
  uniform float uSnap;

  void main() {
    float prevEv = texture2D(tPrev, vec2(0.5)).r;
    float avgLog = texture2D(tCurrent, vec2(0.5)).r;
    float targetEv = clamp(log2(uKey) - avgLog, uMinEv, uMaxEv);
    float diff = targetEv - prevEv;
    float speed = diff > 0.0 ? uSpeedUp : uSpeedDown;
    float k = 1.0 - exp(-max(uDelta, 0.0) * speed);
    float ev = prevEv + diff * k;
    ev = mix(ev, targetEv, uSnap * 0.22);
    gl_FragColor = vec4(ev, targetEv, 0.0, 1.0);
  }
`;

/**
 * GPU exposure pass. Reads the HDR scene buffer (needsSwap = false so the
 * final ShaderPass still receives the scene) and maintains a 1x1 float target
 * holding the current exposure in EV (log2).
 */
export class AutoExposePass extends Pass {
  // Metered key: low enough that the killhouse reads as a dim, contrasty
  // night range instead of a brightly lit warehouse. Matches the dark,
  // dim look of the direct-render (potato) path. Exposure shifts per room
  // (weapon light on pushes EV up, dark bays pull it down) like a real bodycam.
  key = 0.0135;
  minEv = -3.0;
  maxEv = 3.5;
  /** EV per second when opening up after a dark frame. */
  speedUp = 1.45;
  /** EV per second when stopping down after a bright frame. */
  speedDown = 4.6;

  private readonly meterTarget: THREE.WebGLRenderTarget;
  private readonly reduceTarget: THREE.WebGLRenderTarget;
  private readonly history: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  private readonly meterMat: THREE.ShaderMaterial;
  private readonly reduceMat: THREE.ShaderMaterial;
  private readonly adaptMat: THREE.ShaderMaterial;
  private readonly quad: FullScreenQuad;
  private readonly readBuffer = new Float32Array(4);
  private index = 0;
  private frame = 0;

  constructor() {
    super();
    this.needsSwap = false;

    const shared = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    } as const;

    this.meterTarget = new THREE.WebGLRenderTarget(METER_SIZE, METER_SIZE, { ...shared, type: THREE.HalfFloatType });
    this.reduceTarget = new THREE.WebGLRenderTarget(1, 1, { ...shared, type: THREE.HalfFloatType });
    const historyA = new THREE.WebGLRenderTarget(1, 1, { ...shared, type: THREE.FloatType });
    const historyB = new THREE.WebGLRenderTarget(1, 1, { ...shared, type: THREE.FloatType });
    this.history = [historyA, historyB];
    for (const rt of [this.meterTarget, this.reduceTarget, historyA, historyB]) {
      rt.texture.colorSpace = THREE.NoColorSpace;
    }

    this.meterMat = new THREE.ShaderMaterial({
      name: 'BodycamMeterShader',
      uniforms: {
        tScene: { value: null as THREE.Texture | null },
      },
      vertexShader: FULLSCREEN_VERTEX,
      fragmentShader: METER_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });

    this.reduceMat = new THREE.ShaderMaterial({
      name: 'BodycamReduceShader',
      uniforms: {
        tMeter: { value: null as THREE.Texture | null },
      },
      vertexShader: FULLSCREEN_VERTEX,
      fragmentShader: REDUCE_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });

    this.adaptMat = new THREE.ShaderMaterial({
      name: 'BodycamAdaptShader',
      uniforms: {
        tPrev: { value: null as THREE.Texture | null },
        tCurrent: { value: null as THREE.Texture | null },
        uDelta: { value: 0.016 },
        uKey: { value: this.key },
        uMinEv: { value: this.minEv },
        uMaxEv: { value: this.maxEv },
        uSpeedUp: { value: this.speedUp },
        uSpeedDown: { value: this.speedDown },
        uSnap: { value: 1 },
      },
      vertexShader: FULLSCREEN_VERTEX,
      fragmentShader: ADAPT_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });

    this.quad = new FullScreenQuad(this.meterMat);
  }

  /** 1x1 float texture whose red channel contains the adapted exposure EV. */
  get texture(): THREE.Texture {
    return this.history[this.index].texture;
  }

  /** Force both history buffers to an exposure value (EV). */
  reset(renderer: THREE.WebGLRenderer, ev = 0): void {
    const prevTarget = renderer.getRenderTarget();
    const prevColor = renderer.getClearColor(new THREE.Color());
    const prevAlpha = renderer.getClearAlpha();
    renderer.setClearColor(new THREE.Color(ev, 0, 0), 1);
    for (const rt of this.history) {
      renderer.setRenderTarget(rt);
      renderer.clear(true, false, false);
    }
    renderer.setClearColor(prevColor, prevAlpha);
    renderer.setRenderTarget(prevTarget);
    this.frame = 0;
  }

  /** Read the current EV back from the GPU (used only by the debug panel). */
  readEv(renderer: THREE.WebGLRenderer): number {
    try {
      renderer.readRenderTargetPixels(this.history[this.index], 0, 0, 1, 1, this.readBuffer);
      return this.readBuffer[0];
    } catch {
      return Number.NaN;
    }
  }

  override render(
    renderer: THREE.WebGLRenderer,
    _writeBuffer: THREE.WebGLRenderTarget,
    readBuffer: THREE.WebGLRenderTarget,
    deltaTime: number,
    _maskActive?: boolean,
  ): void {
    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    renderer.autoClear = false;

    // 1. Reduce the HDR scene to a 16x16 grid of center-weighted log2 luminance.
    this.meterMat.uniforms.tScene.value = readBuffer.texture;
    this.quad.material = this.meterMat;
    renderer.setRenderTarget(this.meterTarget);
    this.quad.render(renderer);

    // 2. Collapse the grid into one log-average luminance value.
    this.reduceMat.uniforms.tMeter.value = this.meterTarget.texture;
    this.quad.material = this.reduceMat;
    renderer.setRenderTarget(this.reduceTarget);
    this.quad.render(renderer);

    // 3. Adapt exposure in EV space, ping-ponging the 1x1 float history.
    const prev = this.history[this.index];
    const next = this.history[1 - this.index];
    const u = this.adaptMat.uniforms;
    u.tPrev.value = prev.texture;
    u.tCurrent.value = this.reduceTarget.texture;
    u.uDelta.value = Math.min(Math.max(deltaTime, 0), 0.1);
    u.uKey.value = this.key;
    u.uMinEv.value = this.minEv;
    u.uMaxEv.value = this.maxEv;
    u.uSpeedUp.value = this.speedUp;
    u.uSpeedDown.value = this.speedDown;
    u.uSnap.value = this.frame < 20 ? 1 : 0;
    this.quad.material = this.adaptMat;
    renderer.setRenderTarget(next);
    this.quad.render(renderer);

    this.index = 1 - this.index;
    this.frame += 1;
    renderer.autoClear = prevAutoClear;
    renderer.setRenderTarget(prevTarget);
  }

  override dispose(): void {
    this.meterTarget.dispose();
    this.reduceTarget.dispose();
    this.history[0].dispose();
    this.history[1].dispose();
    this.meterMat.dispose();
    this.reduceMat.dispose();
    this.adaptMat.dispose();
    this.quad.dispose();
    super.dispose();
  }
}

// ---------------------------------------------------------------------------
// Bodycam composite: barrel fisheye, radial chromatic aberration, motion-blur
// taps, highlight halation, auto-exposure + shot kick, highlight rolloff
// (ACES fit), vignette, sensor grain and dither. Outputs display sRGB directly.
// ---------------------------------------------------------------------------

export const BodycamShader = {
  name: 'BodycamShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    tExposure: { value: null as THREE.Texture | null },
    uResolution: { value: new THREE.Vector2(1920, 1080) },
    uAspect: { value: 16 / 9 },
    uTime: { value: 0 },
    uFisheye: { value: 0.55 },
    uChromatic: { value: 0.5 },
    uVignette: { value: 0.62 },
    uGrain: { value: 0.55 },
    uBloom: { value: 0.55 },
    uMotionDir: { value: new THREE.Vector2(0, 0) },
    uMotionAmount: { value: 0 },
    uExposureBias: { value: 0 },
    uKick: { value: 0 },
    uAutoExposure: { value: 1 },
    uManualEv: { value: 1.2 },
  },
  vertexShader: FULLSCREEN_VERTEX,
  fragmentShader: /* glsl */ `
    precision highp float;

    varying vec2 vUv;

    uniform sampler2D tDiffuse;
    uniform sampler2D tExposure;
    uniform vec2 uResolution;
    uniform float uAspect;
    uniform float uTime;
    uniform float uFisheye;
    uniform float uChromatic;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uBloom;
    uniform vec2 uMotionDir;
    uniform float uMotionAmount;
    uniform float uExposureBias;
    uniform float uKick;
    uniform float uAutoExposure;
    uniform float uManualEv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    // Barrel-distortion sampling in [-1, 1] lens space. The zoom term keeps
    // the sampled rectangle inside the rendered frame at the corners while
    // magnifying the centre and compressing the periphery.
    vec2 lensP(vec2 uv) {
      vec2 p = uv * 2.0 - 1.0;
      float r2 = dot(p, p);
      float k1 = 0.245 * uFisheye;
      float k2 = 0.075 * uFisheye;
      float f = 1.0 + k1 * r2 + k2 * r2 * r2;
      float zoom = 1.0 / (1.0 + 2.0 * k1 + 4.0 * k2);
      return p * f * zoom;
    }

    vec2 toUv(vec2 p) {
      return clamp(p * 0.5 + 0.5, vec2(0.0008), vec2(0.9992));
    }

    // Single-tap distorted fetch for motion blur / halation taps (the main
    // view still pays the chromatic split once).
    vec3 sampleLens(vec2 outUv) {
      return texture2D(tDiffuse, toUv(lensP(outUv))).rgb;
    }

    vec3 sampleScene(vec2 outUv) {
      vec2 p = lensP(outUv);
      vec2 po = outUv * 2.0 - 1.0;
      float r2 = dot(po, po);
      float ca = uChromatic * (0.0011 + 0.0056 * r2);
      vec2 uvG = toUv(p);
      vec2 uvR = toUv(p * (1.0 + ca));
      vec2 uvB = toUv(p * (1.0 - ca));
      return vec3(texture2D(tDiffuse, uvR).r, texture2D(tDiffuse, uvG).g, texture2D(tDiffuse, uvB).b);
    }

    vec3 acesFilm(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    void main() {
      // --- Lens distortion + direction-aware motion blur --------------------
      vec3 color;
      float mb = clamp(uMotionAmount, 0.0, 1.5);
      if (mb > 0.004) {
        vec2 shift = uMotionDir * vec2(1.0 / uAspect, 1.0) * (mb * 0.052);
        vec3 acc = vec3(0.0);
        float wsum = 0.0;
        for (int i = 0; i < 4; i++) {
          float f = (float(i) + 0.5) / 4.0 - 0.5;
          float w = 1.0 - abs(f) * 1.25;
          acc += sampleLens(vUv + shift * f) * w;
          wsum += w;
        }
        color = acc / wsum;
      } else {
        color = sampleScene(vUv);
      }

      // --- Exposure: adapted EV + user bias + transient shot kick -----------
      float autoEv = texture2D(tExposure, vec2(0.5)).r;
      float ev = mix(uManualEv, autoEv, uAutoExposure) + uExposureBias + uKick;
      float exposure = exp2(clamp(ev, -6.0, 7.5));
      vec3 linearCol = color * exposure;

      // --- Highlight halation (cheap disc bloom on blown pixels) -------------
      // Jittered sunflower taps over a disc instead of a regular ring: a
      // coarse ring stamped shifted ghost copies of blown-out signage text
      // under the weapon light. Per-tap clamping keeps extreme highlights as
      // a soft glow rather than a hard second image.
      if (uBloom > 0.002) {
        vec3 halo = vec3(0.0);
        for (int i = 0; i < 12; i++) {
          float fi = float(i);
          float a = fi * 2.39996323 + 0.7;
          float rad = i < 5 ? 0.0048 : (i < 9 ? 0.0105 : 0.0175);
          vec2 off = vec2(cos(a) / uAspect, sin(a)) * rad;
          vec3 s = sampleLens(vUv + off) * exposure;
          vec3 hi = max(s - vec3(1.05), vec3(0.0));
          halo += min(hi, vec3(2.6));
        }
        halo *= (1.0 / 12.0) * uBloom * 2.6;
        // Soft-knee: only add noticeable glow once something is clipping.
        linearCol += halo;
      }

      // --- Filmic tone curve (Narkowicz ACES fit) ----------------------------
      vec3 mapped = acesFilm(linearCol);

      // Grade: slight saturation, gamma, cold lifted blacks for the sensor look.
      float luma = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
      mapped = mix(vec3(luma), mapped, 1.05);
      mapped = clamp(mapped, 0.0, 1.0);
      mapped = pow(mapped, vec3(1.0 / 2.2));
      mapped = mapped * 0.982 + vec3(0.011, 0.015, 0.019);

      // --- Vignette (optical + lens barrel falloff) --------------------------
      vec2 vp = (vUv - 0.5) * vec2(uAspect, 1.0);
      float vr = length(vp);
      float vig = smoothstep(1.08, 0.26, vr);
      mapped *= mix(1.0, 0.3 + 0.7 * vig, uVignette);

      // --- Animated sensor grain ---------------------------------------------
      if (uGrain > 0.001) {
        float t = floor(uTime * 30.0);
        vec2 gp = gl_FragCoord.xy + vec2(t * 17.13, t * 9.71);
        float n1 = hash12(gp) - 0.5;
        float n2 = hash12(gp + 31.7) - 0.5;
        float lum = dot(mapped, vec3(0.299, 0.587, 0.114));
        float amt = uGrain * (0.03 + 0.115 * (1.0 - lum));
        mapped += vec3(n1, mix(n1, n2, 0.45), n2) * amt;
      }

      // 8-bit dither to stop banding in the dark gradients.
      mapped += (hash12(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) / 255.0;

      gl_FragColor = vec4(clamp(mapped, 0.0, 1.0), 1.0);
    }
  `,
};

export interface MotionBlurSignal {
  x: number;
  y: number;
  amount: number;
}

/**
 * Owns the EffectComposer chain: RenderPass (HDR linear, MSAA) ->
 * AutoExposePass (meter + adapt) -> Bodycam ShaderPass (lens/composite).
 * The composite writes display-ready sRGB, so renderer.toneMapping and
 * outputColorSpace must stay neutral for this pass.
 */
export type PostQuality = 'high' | 'balanced' | 'potato';

export class PostProcessing {
  readonly composer: EffectComposer;
  readonly autoExpose: AutoExposePass;

  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly finalPass: ShaderPass;
  private readonly params: PostFxParams = { ...DEFAULT_POST_FX };
  private quality: PostQuality = 'high';
  private kick = 0;
  private evTimer = 0;
  private lastEv = 0;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const target = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      samples: 2,
    });

    this.composer = new EffectComposer(renderer, target);
    const renderPass = new RenderPass(scene, camera);
    this.autoExpose = new AutoExposePass();
    this.finalPass = new ShaderPass(BodycamShader);
    this.finalPass.uniforms.tExposure.value = this.autoExpose.texture;

    this.composer.addPass(renderPass);
    this.composer.addPass(this.autoExpose);
    this.composer.addPass(this.finalPass);
  }

  setParams(partial: Partial<PostFxParams>): void {
    Object.assign(this.params, partial);
  }

  /**
   * Graphics preset hook.
   * - high:     full bodycam chain, 2x MSAA HDR target
   * - balanced: same chain with MSAA off (and bloom/motion blur zeroed by main)
   * - potato:   composer bypassed entirely — one direct forward render with
   *             ACES tone mapping; no MSAA, halo taps, grain or auto-exposure.
   */
  setQuality(quality: PostQuality): void {
    if (this.quality === quality) return;
    this.quality = quality;
    const samples = quality === 'high' ? 2 : 0;
    for (const rt of [this.composer.renderTarget1, this.composer.renderTarget2]) {
      if (rt.samples !== samples) {
        rt.samples = samples;
        rt.dispose();
      }
    }
    // Direct rendering needs its own output transform; the composer shader
    // expects raw linear HDR and does tone mapping itself.
    this.renderer.toneMapping = quality === 'potato' ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
  }

  get qualityMode(): PostQuality {
    return this.quality;
  }

  /**
   * Build every shader the scene can need, hidden effects included, so the
   * first shot or reload does not stall. Programs depend on the output target.
   */
  async precompile(): Promise<void> {
    // Boot only: this waits on every material, so none may be disposed meanwhile.
    this.renderer.setRenderTarget(this.quality === 'potato' ? null : this.composer.renderTarget1);
    const done = this.renderer.compileAsync(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    await done;
  }

  /** Build missing shaders without waiting, for preset changes during play. */
  compile(): void {
    this.renderer.setRenderTarget(this.quality === 'potato' ? null : this.composer.renderTarget1);
    this.renderer.compile(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
  }

  /** Resize the composer in CSS pixels; the composer multiplies by pixelRatio. */
  setSize(cssWidth: number, cssHeight: number, pixelRatio: number): void {
    const w = Math.max(1, Math.round(cssWidth));
    const h = Math.max(1, Math.round(cssHeight));
    const ratio = Math.max(0.5, pixelRatio);
    this.composer.setPixelRatio(ratio);
    this.composer.setSize(w, h);
    this.finalPass.uniforms.uResolution.value.set(Math.max(1, Math.round(w * ratio)), Math.max(1, Math.round(h * ratio)));
    this.finalPass.uniforms.uAspect.value = w / h;
  }

  /**
   * Momentary exposure spike (EV) added on top of the adapted exposure; the
   * muzzle flash and wake light wash the sensor out then it recovers.
   */
  kickExposure(strength = 1.3): void {
    this.kick = Math.min(2.15, this.kick * 0.55 + strength);
  }

  render(dt: number, motion: MotionBlurSignal, elapsed: number): void {
    const step = Math.min(Math.max(dt, 0), 0.1);
    const p = this.params;

    // --- Potato mode: bypass the composer and draw straight to the canvas ---
    if (this.quality === 'potato') {
      const bias = Math.min(3, Math.max(-3, p.exposureBias));
      // Fixed gain standing in for the auto exposure of the full pipeline.
      this.renderer.toneMappingExposure = 2.1 * Math.pow(2, bias);
      this.renderer.setRenderTarget(null);
      this.renderer.render(this.scene, this.camera);
      return;
    }

    this.kick *= Math.exp(-step * 6.2);
    if (this.kick < 0.002) this.kick = 0;
    this.evTimer = Math.max(0, this.evTimer - step);
    const u = this.finalPass.uniforms;
    u.uTime.value = elapsed;
    u.uFisheye.value = p.fisheye;
    u.uChromatic.value = p.chromatic;
    u.uVignette.value = p.vignette;
    u.uGrain.value = p.grain;
    u.uBloom.value = p.bloom;
    u.uMotionDir.value.set(motion.x, motion.y);
    u.uMotionAmount.value = Math.min(1.6, Math.max(0, motion.amount) * p.motionBlur);
    u.uExposureBias.value = p.exposureBias;
    u.uKick.value = this.kick;
    u.uAutoExposure.value = p.autoExposure ? 1 : 0;

    this.composer.render(step);
  }

  /** Adapted EV read back from the GPU (throttled to ~5 Hz for the debug panel). */
  readExposureEv(): number {
    if (this.evTimer > 0) return this.lastEv;
    this.evTimer = 0.2;
    const ev = this.autoExpose.readEv(this.renderer);
    if (Number.isFinite(ev)) this.lastEv = ev;
    return ev;
  }

  dispose(): void {
    this.finalPass.dispose();
    this.autoExpose.dispose();
    this.composer.dispose();
  }
}
