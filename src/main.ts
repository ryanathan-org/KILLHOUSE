import * as THREE from 'three';
import './style.css';
import { InputManager } from './core/InputManager';
import { Physics } from './core/Physics';
import { BodycamRig } from './camera/BodycamRig';
import { PostProcessing, type MotionBlurSignal } from './camera/PostProcessing';
import { SoundSynth } from './audio/SoundSynth';
import { clonePistol, FpsArms, loadPistol } from './weapon/ProceduralPistol';
import { Ballistics } from './weapon/Ballistics';
import { WeaponSystem } from './weapon/WeaponSystem';
import { KillhouseMap } from './world/KillhouseMap';
import { SimpleMaterials } from './world/SimpleMaterials';
import { DeployDesk } from './world/DeployDesk';
import { loadProps } from './world/Props';
import { loadDummies, loadPeople } from './world/Dummies';
import { TargetRange } from './world/Targets';
import { BodycamHUD, type AimStance } from './ui/BodycamHUD';
import { isUnlocked, UNLOCK_LEVEL } from './net/career';
import { Session } from './net/Session';
import { CODE_PATTERN } from './net/shared';
import { Campaign } from './campaign/Campaign';
import { Doors } from './world/Doors';
import { openMissions } from './campaign/missions';
import { campaignPage, careerPage, multiplayerPage } from './ui/MenuPanels';
import { NetHud } from './ui/NetHud';
import { loadGunModels } from './guns';
import { Gunsmith } from './ui/Gunsmith';
import { ScopeView } from './ui/ScopeView';
import { loadLoadouts, saveLoadouts } from './guns/loadouts';
import { cleanLoadout, GUN_ORDER, GUNS, type GunId, type Loadout } from './guns/catalog';
import { DebugPanel, DEFAULT_DEBUG_SETTINGS, type DebugSettings, type QualityPreset } from './ui/DebugPanel';

const QUALITY_KEY = 'killhouse.quality';
const QUALITY_ORDER: QualityPreset[] = ['high', 'balanced', 'potato'];
const QUALITY_LABEL: Record<QualityPreset, string> = { high: 'High', balanced: 'Balanced', potato: 'Potato' };

type QualityChoice = Exclude<QualityPreset, 'potato'>;

/** Starting preset by graphics chip: shared-memory GPUs begin on Balanced. */
function guessQuality(renderer: THREE.WebGLRenderer): QualityPreset {
  const gl = renderer.getContext();
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  if (/swiftshader|llvmpipe|basic render/i.test(name)) return 'potato';
  if (/arc\(?(tm)?\)? ?[ab]\d|radeon (rx|pro)|geforce|nvidia/i.test(name)) return 'high';
  return /intel|iris|uhd|radeon|vega|mali|adreno|powervr/i.test(name) ? 'balanced' : 'high';
}

function loadQuality(): QualityPreset | null {
  try {
    const saved = window.localStorage.getItem(QUALITY_KEY);
    if (saved === 'high' || saved === 'balanced' || saved === 'potato') return saved;
  } catch {
    // Storage can be unavailable in private / sandboxed frames.
  }
  return null;
}

function saveQuality(mode: QualityPreset): void {
  try {
    window.localStorage.setItem(QUALITY_KEY, mode);
  } catch {
    // Ignore: the preset just won't persist between visits.
  }
}

const SETTINGS_KEY = 'killhouse.settings';

function loadSettings(): DebugSettings {
  const out = { ...DEFAULT_DEBUG_SETTINGS };
  try {
    const saved = JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? '{}') as Record<string, unknown>;
    for (const [k, v] of Object.entries(DEFAULT_DEBUG_SETTINGS)) if (typeof saved[k] === typeof v) Object.assign(out, { [k]: saved[k] });
  } catch {
    // Missing, blocked or damaged storage: start from the defaults.
  }
  return out;
}

function saveSettings(s: DebugSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    // Private windows: settings last until the tab closes.
  }
}

interface GameContext {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  rig: BodycamRig;
  physics: Physics;
  map: KillhouseMap;
  targets: TargetRange;
  ballistics: Ballistics;
  weapon: WeaponSystem;
  post: PostProcessing;
  input: InputManager;
  audio: SoundSynth;
  hud: BodycamHUD;
  debugPanel: DebugPanel;
  settings: DebugSettings;
  testMode: boolean;
  gunsmith: Gunsmith;
  session: Session;
  campaign: Campaign;
  doors: Doors;
  /** Put a gun in hand; without a loadout its saved one is used. */
  equip(id: GunId, loadout?: Loadout): void;
  popperTotal: number;
  /** Test hook: move the player and snap the look direction. */
  teleport(x: number, z: number, yawRad?: number, pitchRad?: number): void;
  /** Test hook: snap the aim onto a world point. */
  aimAt(x: number, y: number, z: number): void;
  /** Test hook: restore all steel plates. */
  resetTargets(): void;
  /** Graphics preset: high (full), balanced (lighter), potato (direct render). */
  setQuality(mode: QualityPreset, manual?: boolean): void;
  getQuality(): QualityPreset;
  /** Current dynamic-resolution multiplier applied on top of the preset. */
  getRenderScale(): number;
}

const ZERO_MOTION: MotionBlurSignal = { x: 0, y: 0, amount: 0 };

/**
 * Device-pixel-ratio caps per preset. Potato mode renders at 0.55x and skips
 * shadows / post; Balanced at 0.85x with MSAA off; High caps HiDPI at 1.25x.
 */
function qualityPixelRatio(mode: QualityPreset): number {
  const dpr = window.devicePixelRatio || 1;
  if (mode === 'potato') return Math.min(dpr, 1) * 0.55;
  if (mode === 'balanced') return Math.min(dpr, 1) * 0.85;
  return Math.min(dpr, 1.25);
}

/** Loading steps the game can start without: a stalled one must not hold it up. */
function atMost(seconds: number, step: Promise<unknown>): Promise<unknown> {
  return Promise.race([step, new Promise((resolve) => window.setTimeout(resolve, seconds * 1000))]);
}

// One dropped request must not stop the whole game from loading.
const fetchOnce = window.fetch.bind(window);
window.fetch = async (input, init) => {
  for (let wait = 400; wait < 3000; wait *= 2) {
    try {
      return await fetchOnce(input instanceof Request ? input.clone() : input, init);
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
  return fetchOnce(input, init);
};

function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => resolve());
  });
}

async function main(): Promise<void> {
  const app = document.querySelector<HTMLDivElement>('#app');
  if (!app) throw new Error('KILLHOUSE: #app container is missing');

  const query = new URLSearchParams(window.location.search);
  const testMode = query.get('autostart') === '1';

  const canvas = document.createElement('canvas');
  canvas.id = 'viewport';
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  canvas.setAttribute('aria-label', 'Killhouse first-person viewport');
  app.appendChild(canvas);

  const hud = new BodycamHUD(app);
  hud.showLoading(0.01, 'Starting renderer');

  // Graphics preset state: restored from the last visit, overridable with
  // P / the HUD chip / the ` settings menu, and auto-stepped down when the
  // default preset cannot hold a playable frame rate. On top of the presets,
  // built-in anti-lag continuously trims the render resolution to hold 60 fps.
  const savedQuality = loadQuality();
  let quality: QualityPreset = savedQuality ?? 'high';
  let previousQuality: QualityChoice = quality === 'balanced' ? 'balanced' : 'high';
  let qualityLocked = false;
  let renderScale = 1;
  const antiLag = { warm: 0, time: 0, frames: 0, goodWindows: 0 };
  const autoQuality = { warm: 0, time: 0, frames: 0 };
  function pixelRatio(): number {
    return qualityPixelRatio(quality) * renderScale;
  }
  function minRenderScale(): number {
    return quality === 'potato' ? 0.55 : 0.6;
  }

  const settings = loadSettings();
  const audio = new SoundSynth();
  const input = new InputManager(canvas);
  // `?autostart=1` skips the click-to-capture overlay: play starts directly
  // with unlocked mouse input.
  if (testMode) input.setUnlockedInput(true);
  // While unlocked (autostart, or free-mouse fallback when the host refuses
  // pointer capture), each viewport click retries pointer capture, so turning
  // becomes unlimited as soon as the browser grants it. Edge-turn covers the
  // rest.
  canvas.addEventListener('mousedown', () => {
    if (!input.isLocked) input.requestPointerLock();
  });

  let game: GameContext | null = null;
  let playing = false;
  /** Left the start card at least once since the last main menu. */
  let started = false;
  let invited = (query.get('room') ?? '').toUpperCase();
  if (!CODE_PATTERN.test(invited)) invited = '';
  let lockFallbackTimer = 0;
  let pointerHintShown = false;
  let simpleMaterials: SimpleMaterials | null = null;
  const loadouts = loadLoadouts();
  const scopeView = new ScopeView(app);

  const debugPanel = new DebugPanel(app, settings, (next) => {
    applySettings(next);
  });
  debugPanel.onOpen = () => {
    // Hand the cursor back to the desktop so the drawer is usable.
    if (game && playing && !testMode) input.exitPointerLock();
  };

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      stencil: false,
      depth: true,
      powerPreference: 'high-performance',
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    hud.showError(`WebGL2 could not be initialised in this browser.\n${detail}`);
    return;
  }

  if (!savedQuality) quality = guessQuality(renderer);
  if (quality !== 'potato') previousQuality = quality;

  renderer.setPixelRatio(pixelRatio());
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // The composer renders HDR linear into half-float targets; tone mapping and
  // sRGB encoding happen inside the bodycam shader, so keep the renderer raw.
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x040607, 1);

  function applySettings(s: DebugSettings): void {
    if (!game) return;
    game.rig.setDeadzoneDegrees(s.deadzone);
    game.rig.sensitivity = s.sens;
    game.rig.aimSensitivity = s.aimSensitivity;
    audio.setVolume(s.volume);
    saveSettings(s);
    game.rig.setBobScale(s.bob);
    game.rig.setBaseFov(s.fov);
    // Balanced trims the most fill-rate-hungry bodycam effects; potato skips
    // the composer entirely so only the exposure bias still applies.
    const balanced = quality === 'balanced';
    game.post.setParams({
      fisheye: s.fisheye,
      chromatic: balanced ? s.chromatic * 0.6 : s.chromatic,
      vignette: s.vignette,
      grain: balanced ? s.grain * 0.7 : s.grain,
      bloom: balanced ? 0 : s.bloom,
      motionBlur: balanced ? 0 : s.motionBlur,
      exposureBias: s.exposure,
      autoExposure: s.autoExposure,
    });
  }

  function resizeRenderTargets(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pr = pixelRatio();
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    if (game) {
      game.camera.aspect = w / h;
      game.camera.updateProjectionMatrix();
      game.post.setSize(w, h, pr);
      game.weapon.setRenderHeight(renderer.domElement.height);
    }
  }

  /** Anti-lag: rescale the internal render resolution without touching the preset. */
  function applyRenderScale(): void {
    resizeRenderTargets();
    antiLag.warm = 0;
    antiLag.time = 0;
    antiLag.frames = 0;
    antiLag.goodWindows = 0;
  }

  function qualityToast(mode: QualityPreset): string {
    if (mode === 'potato') return 'Potato mode on — 0.55x resolution, no shadows, no post FX (P to undo)';
    if (mode === 'balanced') return 'Balanced mode — 0.85x resolution, no MSAA, bloom and motion blur off';
    return 'High quality — full bodycam post FX and shadows';
  }

  function applyQuality(mode: QualityPreset, announce: boolean, persist = true): void {
    quality = mode;
    if (mode !== 'potato') previousQuality = mode;
    renderScale = 1;
    autoQuality.warm = 0;
    autoQuality.time = 0;
    autoQuality.frames = 0;
    antiLag.warm = 0;
    antiLag.time = 0;
    antiLag.frames = 0;
    antiLag.goodWindows = 0;
    if (!game) return;
    const g = game;
    renderer.shadowMap.enabled = mode !== 'potato';
    // Balanced redraws the weapon-light shadow every second frame.
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    g.weapon.setQuality(mode);
    g.ballistics.setQuality(mode);
    g.map.setQuality(mode);
    g.targets.setQuality(mode);
    simpleMaterials?.set(mode === 'potato');
    g.post.setQuality(mode);
    applySettings(g.settings);
    resizeRenderTargets();
    g.post.compile();
    g.hud.setQualityLabel(mode);
    g.debugPanel.setQuality(mode);
    if (persist) saveQuality(mode);
    if (announce) g.hud.flashToast(qualityToast(mode), 'info');
  }

  /**
   * Draw the whole map once, including rooms out of view, so every texture,
   * mesh and shader reaches the GPU now instead of at the first doorway.
   */
  function drawEverything(g: GameContext): void {
    const saved: Array<[THREE.Object3D, boolean, boolean]> = [];
    g.scene.traverse((o) => {
      if (o instanceof THREE.Light) return;
      saved.push([o, o.visible, o.frustumCulled]);
      o.visible = true;
      o.frustumCulled = false;
    });
    renderer.shadowMap.needsUpdate = true;
    g.post.render(1 / 60, ZERO_MOTION, 0);
    renderer.getContext().finish();
    for (const [o, visible, culled] of saved) {
      o.visible = visible;
      o.frustumCulled = culled;
    }
  }

  function userSetQuality(mode: QualityPreset): void {
    qualityLocked = true;
    applyQuality(mode, true);
  }

  hud.onCycleQuality = () => {
    if (!game) return;
    const next = QUALITY_ORDER[(QUALITY_ORDER.indexOf(quality) + 1) % QUALITY_ORDER.length];
    userSetQuality(next);
  };
  debugPanel.onQuality = (mode) => {
    if (!game) return;
    qualityLocked = true;
    applyQuality(mode, true);
  };

  function toggleDebugPanel(): void {
    if (debugPanel.isOpen) debugPanel.close();
    else debugPanel.open();
  }

  hud.onBegin = () => {
    // Must happen inside the click gesture for Web Audio + pointer lock.
    void audio.unlock();
    if (!game) return;
    if (testMode) {
      playing = true;
      hud.hideOverlay();
      return;
    }
    if (input.isLocked) {
      playing = true;
      hud.hideOverlay();
      return;
    }
    input.requestPointerLock();
    // Some embedded previews neither lock the pointer nor report an error;
    // give the lock a beat, then continue in free-mouse mode regardless.
    window.clearTimeout(lockFallbackTimer);
    lockFallbackTimer = window.setTimeout(() => {
      if (input.isLocked || playing) return;
      startFreeMouseMode();
      if (!pointerHintShown) {
        pointerHintShown = true;
        hud.flashToast('Free-mouse mode: park the cursor on an edge to keep turning', 'info');
      }
    }, 650);
  };

  input.onLockChange = (locked: boolean) => {
    if (!game) return;
    if (locked) {
      pointerHintShown = false;
      if (testMode) {
        input.consumeMouseDelta();
        return;
      }
      window.clearTimeout(lockFallbackTimer);
      playing = true;
      if (debugPanel.isOpen) debugPanel.close();
      hud.hideOverlay();
      input.consumeMouseDelta();
    } else if (!testMode && playing && !input.hasUnlockedInput) {
      playing = false;
      hud.showPaused(game?.session.online ? 'The room goes on without you. You can still be shot.' : undefined, undefined, game?.session.phase === 'play');
    }
  };

  input.onLockError = () => {
    if (!game || input.isLocked) return;
    // Pointer capture was refused (common inside embedded preview panes).
    // Keep the session playable: raw mouse look and viewport clicks still
    // steer and fire, and parking the cursor on a viewport edge keeps the
    // turn going for full 360s. Only hint once per session.
    if (!testMode) startFreeMouseMode();
    if (!pointerHintShown) {
      pointerHintShown = true;
      hud.flashToast('Free-mouse mode: park the cursor on an edge to keep turning', 'info');
    }
  };

  /** Open the gunsmith from play or from the start / pause card. */
  function openGunsmith(): void {
    if (!game || game.gunsmith.isOpen) return;
    if (game.campaign.active) {
      hud.flashToast('Guns are chosen before a mission', 'warn');
      return;
    }
    const resume = playing;
    playing = false;
    if (debugPanel.isOpen) debugPanel.close();
    hud.hideAll();
    game.gunsmith.open(game.weapon.gunId, () => {
      if (!game) return;
      if (resume) hud.onBegin?.();
      else if (started) hud.showPaused('Loadout saved.');
      else hud.showReady();
    });
    if (input.isLocked) input.exitPointerLock();
  }
  hud.onGunsmith = openGunsmith;

  /** The gun carried into the mission, next to the pistol. */
  let missionGun: GunId = 'g17';

  /** Take a gun in hand, unless this match does not allow it yet. */
  function chooseGun(id: GunId): boolean {
    if (!game) return false;
    const { session, weapon, campaign } = game;
    if (campaign.active && id !== missionGun && id !== 'g17') {
      hud.flashToast(`This mission: ${[...new Set([GUNS[missionGun].name, GUNS.g17.name])].join(' and ')}`, 'warn');
      return false;
    }
    if (session.phase === 'play' && !isUnlocked(session.career, id)) {
      hud.flashToast(`${GUNS[id].name} unlocks at level ${UNLOCK_LEVEL[id]}`, 'warn');
      return false;
    }
    weapon.equip(id, loadouts.fitted[id]);
    return true;
  }

  /** Back to the start card with a fresh range. */
  function toMainMenu(sub?: string): void {
    if (!game) return;
    playing = false;
    started = false;
    input.setUnlockedInput(testMode);
    input.exitPointerLock();
    game.session.leave();
    game.campaign.stop();
    game.targets.resetAll();
    game.map.breakables.reset(game.physics.position);
    game.weapon.restock();
    game.teleport(game.map.spawn.x, game.map.spawn.z);
    hud.showReady(undefined, sub);
  }

  hud.onMenu = (what) => {
    if (!game) return;
    const { session } = game;
    if (what === 'settings') toggleDebugPanel();
    else if (what === 'menu') toMainMenu();
    else if (what === 'end') {
      session.send({ t: 'end' });
      hud.onBegin?.();
    }
    else if (what === 'campaign') {
      const { campaign, weapon } = game;
      hud.page((host) => campaignPage(host, session.career, GUNS[weapon.gunId].name, (mission) => {
        hud.page(null);
        session.leave();
        missionGun = weapon.gunId;
        campaign.start(mission);
        hud.onBegin?.();
      }, () => hud.page(null)));
    }
    else if (what === 'career') hud.page((host) => careerPage(host, session.career, () => hud.page(null)));
    else {
      hud.page((host) => multiplayerPage(host, invited, async (code, name, skin, rules) => {
        void audio.unlock();
        await session.join(code, name, skin, rules);
        // Reloading or sharing the address leads back to this room.
        const url = new URL(window.location.href);
        url.searchParams.set('room', code);
        window.history.replaceState(null, '', url);
        invited = code;
        hud.onBegin?.();
      }, () => hud.page(null)));
    }
  };

  function startFreeMouseMode(): void {
    if (!game || playing) return;
    input.setUnlockedInput(true);
    playing = true;
    if (debugPanel.isOpen) debugPanel.close();
    hud.hideOverlay();
  }

  window.addEventListener('resize', () => {
    resizeRenderTargets();
    autoQuality.warm = 0;
    autoQuality.time = 0;
    autoQuality.frames = 0;
    antiLag.warm = 0;
    antiLag.time = 0;
    antiLag.frames = 0;
    antiLag.goodWindows = 0;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing && !testMode) input.exitPointerLock();
  });

  function pressReset(g: GameContext): void {
    if (g.session.online) {
      // The room puts everyone's range back, ours included.
      g.session.send({ t: 'reset' });
      return;
    }
    g.targets.resetAll();
    g.map.breakables.reset(g.physics.position);
    g.audio.resetClunk();
    g.audio.resetBeep();
    g.audio.resetMechanism();
    g.rig.addPositionJolt(0.02, 0.012);
    g.hud.clearFeed();
    g.hud.flashToast('Targets reset', 'info');
  }

  try {
    // -----------------------------------------------------------------------
    // Load the supplied G17 GLB (with progress on the boot overlay)
    // -----------------------------------------------------------------------
    const sounds = audio.preload();
    hud.setProgress(0.03, 'Loading pistol');
    const pistol = await loadPistol(renderer, (fraction) => {
      hud.setProgress(0.03 + Math.min(1, Math.max(0, fraction)) * 0.42, 'Loading pistol');
    });
    const sparePistol = clonePistol(pistol);
    hud.setProgress(0.46, 'Loading guns');
    const gunMasks = await loadGunModels(pistol.environment, (f) => hud.setProgress(0.46 + f * 0.17, 'Loading guns'));
    hud.setProgress(0.64, 'Loading dummies');
    const [dummies, people, props] = await Promise.all([loadDummies(pistol.environment), loadPeople(pistol.environment), loadProps(pistol.environment)]);
    hud.setProgress(0.67, 'Loading arms');
    const arms = await FpsArms.load(pistol.environment);
    await nextFrame();

    // -----------------------------------------------------------------------
    // Scene graph
    // -----------------------------------------------------------------------
    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(96, width / height, 0.025, 70);
    scene.add(camera);

    const rig = new BodycamRig(camera);
    const physics = new Physics();
    const post = new PostProcessing(renderer, scene, camera);
    post.setSize(width, height, pixelRatio());

    const anisotropy = renderer.capabilities.getMaxAnisotropy();

    hud.setProgress(0.78, 'Building range');
    await nextFrame();
    const map = new KillhouseMap(scene, physics, pistol.environment, anisotropy, props);
    physics.setSpawn(map.spawn.x, map.spawn.z);
    const desk = new DeployDesk(scene, physics);

    hud.setProgress(0.84, 'Setting targets');
    await nextFrame();
    const targets = new TargetRange(scene, pistol.environment, anisotropy, dummies);
    for (const [minX, maxX, minZ, maxZ, height] of targets.solids) physics.addBox(minX, maxX, 0, height, minZ, maxZ);
    // Solid reset console so the player walks around it, not through it.
    physics.addBox(
      targets.resetSwitchPosition.x - 0.36,
      targets.resetSwitchPosition.x + 0.36,
      0,
      1.5,
      targets.resetSwitchPosition.z - 0.36,
      targets.resetSwitchPosition.z + 0.36,
    );
    const popperTotal = targets.targets.reduce((count, t) => count + (t.kind === 'popper' || t.kind === 'dummy' ? 1 : 0), 0);

    hud.setProgress(0.88, 'Preparing ballistics');
    await nextFrame();
    const ballistics = new Ballistics({
      scene,
      camera,
      audio,
      targets,
      physics,
      solids: [...map.solids, ...desk.solids],
      breakables: map.breakables,
      environment: pistol.environment,
      onTargetHit: (result) => {
        hud.pushHit(result.label, result.kind, result.knockedNow);
      },
      onPersonHit: (id, piece) => campaign.struck(id, piece),
      onReset: () => {
        if (session.online) {
          session.send({ t: 'reset' });
          return;
        }
        map.breakables.reset(physics.position);
        hud.clearFeed();
        hud.flashToast('Targets reset', 'info');
      },
    });

    const doors = new Doors(map, props, ballistics);
    const weapon = new WeaponSystem(scene, camera, rig, physics, audio, ballistics, pistol, arms);
    weapon.onShotFired = () => {
      post.kickExposure(0.32 + weapon.lastShotStrength * 0.14);
    };
    weapon.onDryFire = () => {
      hud.flashToast('Slide locked — press R to reload', 'warn');
    };
    const netHud = new NetHud(app);
    const session: Session = new Session({
      scene, camera, rig, physics, map, targets, ballistics, weapon, audio, dummies, pistol: sparePistol, desk,
      hud: netHud,
      campaign: () => campaign,
      onMatch: () => {
        if (!isUnlocked(session.career, weapon.gunId)) chooseGun('g17');
      },
      onLost: (why) => toMainMenu(why),
    });
    const campaign: Campaign = new Campaign({ scene, camera, rig, physics, map, doors, ballistics, weapon, audio, hud: netHud, career: session.career, people, pistol: sparePistol, onStart: () => {
      if (weapon.gunId !== 'g17') missionGun = weapon.gunId;
    } });
    simpleMaterials = new SimpleMaterials([...['killhouse_map', 'steel_target_range'].flatMap((n) => scene.getObjectByName(n) ?? []), ...campaign.pool.map((q) => q.body.root)]);
    const gunsmith = new Gunsmith(app, renderer, pistol, loadouts, (id) => {
      saveLoadouts(loadouts, id);
      chooseGun(id);
    });
    // `?gun=mp5&optic=scope2` overrides the saved loadout for one visit.
    const askedGun = GUN_ORDER.find((g) => g === query.get('gun'));
    if (askedGun) weapon.equip(askedGun, cleanLoadout(askedGun, Object.fromEntries(query)));
    else weapon.equip(loadouts.last, loadouts.fitted[loadouts.last]);

    // -----------------------------------------------------------------------
    // Debug / test hooks
    // -----------------------------------------------------------------------
    const testApi: Pick<GameContext, 'teleport' | 'aimAt' | 'resetTargets' | 'setQuality' | 'getQuality' | 'getRenderScale' | 'equip'> = {
      equip(id, loadout) {
        weapon.equip(id, loadout ?? loadouts.fitted[id]);
      },
      teleport(x, z, yawRad = 0, pitchRad = 0) {
        physics.setSpawn(x, z);
        rig.reset(yawRad, pitchRad);
      },
      aimAt(x, y, z) {
        const eye = camera.getWorldPosition(new THREE.Vector3());
        const dx = x - eye.x;
        const dy = y - eye.y;
        const dz = z - eye.z;
        const yaw = Math.atan2(-dx, -dz);
        const pitch = Math.atan2(dy, Math.hypot(dx, dz));
        rig.reset(yaw, pitch);
      },
      resetTargets() {
        if (game) pressReset(game);
      },
      setQuality(mode, manual = true) {
        if (manual) qualityLocked = true;
        applyQuality(mode, false);
      },
      getQuality() {
        return quality;
      },
      getRenderScale() {
        return renderScale;
      },
    };

    game = {
      renderer,
      scene,
      camera,
      rig,
      physics,
      map,
      targets,
      ballistics,
      weapon,
      post,
      input,
      audio,
      hud,
      debugPanel,
      settings,
      testMode,
      gunsmith,
      session,
      campaign,
      doors,
      popperTotal,
      ...testApi,
    };
    (window as unknown as { __killhouse?: GameContext }).__killhouse = game;

    // Apply the restored / detected preset before the warm-up render so the
    // right shader variants are compiled while the loading overlay is up.
    applyQuality(quality, false, false);

    // Place the camera, arms and weapon once before the shader warm-up.
    rig.update(1 / 60, physics, { lean: 0, ads: 0, sprinting: false });
    weapon.update(1 / 60, input);
    input.consumeMouseDelta();
    input.endFrame();

    hud.setProgress(0.94, 'Calibrating camera');
    await nextFrame();
    // Draw every gun once, so switching never waits for an upload.
    gunMasks.forEach((t) => renderer.initTexture(t));
    const rack = weapon.prebuild(loadouts.fitted);
    const marks = [...ballistics.decalSamples(), targets.markSample()];
    scene.add(...rack, ...marks);
    // Low frame rates step the preset down during play, so the lower presets
    // are made ready too. The chosen one goes last and stays active.
    const chosen = quality;
    const presets: QualityPreset[] = ['high', 'balanced', 'potato'];
    netHud.warm();
    const warm = [...presets.slice(presets.indexOf(chosen) + 1), chosen];
    for (let i = 0; i < warm.length; i++) {
      hud.setProgress(0.94 + (0.05 * i) / warm.length, 'Loading every room');
      await nextFrame();
      applyQuality(warm[i], false, false);
      await atMost(6, post.precompile());
      drawEverything(game);
    }
    await atMost(6, sounds);
    netHud.hide();
    scene.remove(...marks);
    rack.forEach((r) => r.removeFromParent());
    post.render(1 / 60, ZERO_MOTION, 0);
    post.autoExpose.reset(renderer, 1.2);

    if (testMode) {
      playing = true;
      hud.hideOverlay();
    } else {
      hud.showReady();
      if (invited) hud.onMenu?.('multi');
    }
  } catch (error) {
    console.error('[KILLHOUSE] Boot failed', error);
    hud.showError(error instanceof Error ? error.message : String(error));
    return;
  }

  // -------------------------------------------------------------------------
  // Simulation step (only runs while the pointer is captured / test mode)
  // -------------------------------------------------------------------------
  let ammoCrateCooldown = 0;

  function switchGun(g: GameContext, id: GunId): void {
    if (g.weapon.gunId === id || !chooseGun(id)) return;
    saveLoadouts(loadouts, id);
    g.audio.magInsert(id);
  }

  function stepGame(g: GameContext, dt: number, elapsed: number): void {
    const { rig, physics, weapon, targets, audio, map, ballistics, hud } = g;
    const mouse = input.consumeMouseDelta();
    // Unlocked play: the OS cursor stops at a viewport edge, so parking it on
    // an edge keeps turning instead of dead-ending there. Pointer lock and
    // injected test deltas bypass this.
    const edge = input.getEdgeTurn();
    if (edge.x !== 0 || edge.y !== 0) {
      const edgeSpeed = 780 * dt;
      mouse.x += edge.x * edgeSpeed;
      mouse.y += edge.y * edgeSpeed;
    }
    rig.applyLook(mouse.x, mouse.y);

    const axes = input.getMoveAxes();
    const sprintHeld = input.sprintHeld;
    const adsReq = weapon.getAdsRequest(input, axes.forward, sprintHeld);
    const adsHeld = adsReq > 0.5;
    // Sprinting is suppressed while aiming down sights or reloading.
    const wantsSprint = sprintHeld && !adsHeld && !weapon.isReloading && !weapon.wantsFire;

    // C and V belong to the computer while standing at it.
    const atDesk = g.session.online && g.session.nearComputer;
    if (input.wasPressed('KeyC') && !atDesk) physics.toggleCrouch();
    if (input.wasPressed('Space') && !physics.climbing) {
      if (!physics.tryClimb(rig.getAimYaw()) && physics.crouch > 0.5) physics.toggleCrouch();
    }
    if (input.wasPressed('KeyV') && !atDesk && !physics.climbing && !(g.campaign.active && g.campaign.kick()) && weapon.melee()) {
      if (g.campaign.active) g.campaign.melee();
      else if (g.session.online) g.session.send({ t: 'melee' });
    }
    physics.update(dt, {
      forward: axes.forward,
      strafe: axes.strafe,
      sprint: wantsSprint,
      speedScale: weapon.getSpeedScale(adsHeld),
      yaw: rig.getAimYaw(),
    });

    rig.update(dt, physics, {
      lean: input.getLeanAxis(),
      ads: adsReq,
      // Hands are busy while climbing: the gun goes down as in a sprint.
      sprinting: physics.sprinting || physics.climbing || g.campaign.busy,
    });

    // On a raid the rest of the numbers are gear.
    (g.campaign.active ? [missionGun, 'g17' as const] : GUN_ORDER).forEach((id, i) => {
      if (input.wasPressed(`Digit${i + 1}`)) switchGun(g, id);
    });
    if (input.wheelStep) {
      const { session } = g;
      const usable = GUN_ORDER.filter((id) => g.campaign.active ? id === missionGun || id === 'g17' : session.phase !== 'play' || isUnlocked(session.career, id));
      switchGun(g, usable[(usable.indexOf(weapon.gunId) + input.wheelStep + usable.length) % usable.length]);
    }
    weapon.update(dt, input);

    // Physical reset button: X only works beside the console at the entry bay.
    if (input.wasPressed('KeyX') && !g.campaign.active) {
      if (g.session.nearComputer) {
        if (g.session.online) g.session.send({ t: 'deploy' });
        else hud.flashToast('Start multiplayer from the main menu first', 'info');
        audio.uiClick();
      } else if (g.session.phase !== 'play' && targets.isNearResetSwitch(physics.position)) {
        pressReset(g);
      } else {
        hud.flashToast('Reset console is in the entry bay', 'warn');
      }
    }

    if (physics.justStepped && physics.crouch < 0.5) {
      audio.footstep(map.getFloorSurface(physics.position.x, physics.position.z), physics.sprinting);
    }

    // Resupply ammo crates scattered through the range: walk up with a
    // partial reserve to top it back up.
    ammoCrateCooldown = Math.max(0, ammoCrateCooldown - dt);
    if (ammoCrateCooldown <= 0 && weapon.reserve < weapon.reserveMax) {
      if (map.getNearbyAmmoCrate(physics.position.x, physics.position.z) >= 0) {
        weapon.refillReserve();
        ammoCrateCooldown = 3;
        audio.uiClick();
        hud.flashToast(`Ammo crate — reserve ${weapon.reserve}`, 'info');
      }
    }

    map.update(dt, elapsed, g.camera.position);
    g.doors.update(dt);
    targets.update(dt, elapsed);
    ballistics.update(dt);
  }

  // -------------------------------------------------------------------------
  // Frame loop: always renders (so pause overlay keeps the frozen frame),
  // steps the sim only while playing.
  // -------------------------------------------------------------------------
  let lastTime = performance.now();
  let elapsed = 0;
  let fps = 60;
  let frameMs = 1000 / 60;
  let lastExposureEv = 1.2;
  let frameIndex = 0;

  function frame(now: number): void {
    window.requestAnimationFrame(frame);
    if (!game) return;
    const g = game;
    // Hide the OS cursor while a session is live (free-mouse mode included);
    // the pause / boot overlays bring it back.
    canvas.classList.toggle('is-playing', playing);

    const rawDt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.1);
    lastTime = now;
    frameMs += (rawDt * 1000 - frameMs) * 0.08;
    fps = 1000 / Math.max(frameMs, 0.001);
    const dt = Math.min(rawDt, 0.05);

    if (g.gunsmith.isOpen) {
      g.session.update(dt, 0, false);
      g.gunsmith.render(rawDt);
      input.consumeMouseDelta();
      input.endFrame();
      return;
    }
    if (g.session.online && g.session.nearComputer) {
      const { rules } = g.session;
      if (input.wasPressed('KeyC')) g.session.send({ t: 'rules', rules: { ...rules, mode: ({ duel: 'free', free: 'career', career: 'duel' } as const)[rules.mode] } });
      if (input.wasPressed('KeyV')) {
        // Career offers the missions this player has reached.
        const open = openMissions(Object.keys(g.session.career.missions).length);
        g.session.send({ t: 'rules', rules: rules.mode === 'career' ? { ...rules, mission: (rules.mission + 1) % open } : { ...rules, friendly: !rules.friendly } });
      }
    }
    if (input.wasPressed('KeyG') && playing && g.session.alive) {
      openGunsmith();
      input.endFrame();
      return;
    }
    if (input.wasPressed('KeyH') || input.wasPressed('Backquote')) toggleDebugPanel();
    if (input.wasPressed('KeyP')) {
      userSetQuality(quality === 'potato' ? previousQuality : 'potato');
    }

    const live = playing && document.visibilityState !== 'hidden';

    // --- Built-in anti-lag 1: dynamic resolution scaling -------------------
    // Every 0.5 s check the measured frame rate. Below ~53 fps the internal
    // render resolution steps down (faster if the frame rate collapses), down
    // to 60% of the preset (55% in potato mode); sustained 59+ fps slowly
    // climbs back up to the preset's native resolution.
    if (live) {
      antiLag.warm += rawDt;
      if (antiLag.warm > 0.8) {
        antiLag.time += rawDt;
        antiLag.frames += 1;
        if (antiLag.time >= 0.5) {
          const measured = antiLag.frames / Math.max(antiLag.time, 1e-4);
          antiLag.time = 0;
          antiLag.frames = 0;
          const floor = minRenderScale();
          if (measured < 53 && renderScale > floor) {
            renderScale = Math.max(floor, renderScale * (measured < 36 ? 0.82 : 0.9));
            applyRenderScale();
          } else if (measured > 59.2 && renderScale < 1) {
            antiLag.goodWindows += 1;
            if (antiLag.goodWindows >= 8) {
              renderScale = Math.min(1, renderScale * 1.06);
              applyRenderScale();
            }
          } else if (measured <= 59.2) {
            antiLag.goodWindows = 0;
          }
        }
      }
    } else {
      antiLag.warm = 0;
      antiLag.time = 0;
      antiLag.frames = 0;
      antiLag.goodWindows = 0;
    }

    // --- Built-in anti-lag 2: automatic preset step-down -------------------
    // If the frame rate still cannot hold ~26 fps for a 2 s window (after a
    // 1.5 s settle), step down one preset and say so. Any manual choice
    // (P / HUD chip / settings menu) locks this off for the session.
    if (live) {
      autoQuality.warm += rawDt;
      if (autoQuality.warm > 1.5 && !qualityLocked && quality !== 'potato') {
        autoQuality.time += rawDt;
        autoQuality.frames += 1;
        if (autoQuality.time >= 2.0) {
          const avg = autoQuality.frames / autoQuality.time;
          autoQuality.time = 0;
          autoQuality.frames = 0;
          if (avg < 26) {
            const next: QualityPreset = quality === 'high' ? 'balanced' : 'potato';
            applyQuality(next, false);
            g.hud.flashToast(`Low FPS (${Math.round(avg)}) — switched to ${QUALITY_LABEL[next]} mode. P toggles potato.`, 'info');
          }
        }
      }
    } else {
      autoQuality.warm = 0;
      autoQuality.time = 0;
      autoQuality.frames = 0;
    }

    let motion: MotionBlurSignal = ZERO_MOTION;
    if (playing) started = true;
    // A room goes on while we are in a menu; only our own hands stop.
    if (playing && g.campaign.over && input.wasPressed('KeyX')) g.campaign.next();
    const running = playing || g.session.online;
    if (running) {
      elapsed += dt;
      input.muted = !playing || !g.session.alive || !g.campaign.alive || g.campaign.over;
      stepGame(g, dt, elapsed);
      input.muted = false;
      motion = g.rig.getMotionBlur();
      const fallen = g.session.fallen || g.campaign.fallen;
      if (fallen) {
        g.camera.position.y -= 1.15 * fallen * fallen;
        g.camera.rotation.z += 0.9 * fallen * fallen;
      }
    }

    g.campaign.applyMirror(g.camera);
    // Portal visibility: draw only the room the camera is in plus rooms seen
    // through doorways inside the view frustum. Targets and decals follow the
    // same mask; solids stay raycastable even while hidden so shots resolve.
    const zoneMask = g.map.updateVisibility(g.camera);
    g.targets.setVisibilityMask(zoneMask);
    g.ballistics.setVisibilityMask(zoneMask);
    g.audio.listen(g.camera);
    g.session.update(dt, zoneMask, playing && input.isDown('Tab'));
    if (running) g.campaign.update(dt, zoneMask, {
      use: input.isDown('KeyX'), shout: input.wasPressed('KeyZ'), bang: input.wasPressed('Digit3'), taser: input.wasPressed('Digit4'), wedge: input.wasPressed('Digit5'),
      mirror: input.isDown('Digit6'), bandage: input.isDown('Digit7'), jobs: input.isDown('Tab'),
    });

    renderer.shadowMap.needsUpdate = g.weapon.lightLit && (quality === 'high' || frameIndex++ % 2 === 0);
    g.post.render(running ? dt : 0, motion, elapsed);
    scopeView.update(g.weapon.scopeBlend, g.weapon.zoom, g.rig.getWeaponLag());

    const w = g.weapon;
    const stance: AimStance = w.isReloading
      ? 'RELOAD'
      : g.rig.adsBlend > 0.55
        ? 'ADS'
        : g.rig.sprintBlend > 0.45
          ? 'SPRINT'
          : 'HIP';
    g.hud.update(
      {
        ammo: w.ammo,
        magazineSize: w.magazineSize,
        reserve: w.reserve,
        gunName: GUNS[w.gunId].name,
        flashlightOn: w.hasLight ? w.flashlightOn : null,
        laserOn: w.hasLaser ? w.laserOn : null,
        isReloading: w.isReloading,
        reloadProgress: w.reloadFraction,
        stance,
        hits: g.targets.totalHits,
        knocked: g.targets.knockedCount,
        popperTotal: g.popperTotal,
        prompt: g.campaign.active ? g.campaign.prompt : g.session.nearComputer ? (g.session.phase === 'count' ? 'Call off the deployment' : 'Deploy') : g.session.phase !== 'play' && g.targets.isNearResetSwitch(g.physics.position) ? 'Reset targets' : null,
        fps,
      },
      now,
    );

    if (debugPanel.isOpen) {
      lastExposureEv = g.post.readExposureEv();
    }
    debugPanel.setReadout(fps, Number.isFinite(lastExposureEv) ? lastExposureEv : 0, playing ? 'LIVE' : 'PAUSED');

    input.endFrame();
  }

  lastTime = performance.now();
  window.requestAnimationFrame(frame);
}

void main().catch((error: unknown) => {
  console.error('[KILLHOUSE] Fatal error', error);
});
