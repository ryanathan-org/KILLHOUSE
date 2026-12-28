import type { TargetKind } from '../world/Targets';

export type AimStance = 'HIP' | 'ADS' | 'SPRINT' | 'RELOAD';

export interface HudFrame {
  ammo: number;
  magazineSize: number;
  reserve: number;
  gunName: string;
  /** null when the fitted loadout has no light or laser. */
  flashlightOn: boolean | null;
  laserOn: boolean | null;
  isReloading: boolean;
  reloadProgress: number;
  stance: AimStance;
  hits: number;
  knocked: number;
  popperTotal: number;
  /** What X does here, or null. */
  prompt: string | null;
  fps: number;
}

interface FeedEntry {
  el: HTMLDivElement;
  removeAt: number;
}

const TEMPLATE = /* html */ `
  <div id="hud" class="hud is-hidden" aria-hidden="true">
    <header class="hud-top">
      <div class="hud-brand">
        <span class="hud-brand-axon">AXON</span>
        <span class="hud-brand-model">BODY 3</span>
        <span class="hud-rec"><span class="hud-rec-dot"></span>REC</span>
      </div>
      <div class="hud-top-right">
        <div class="hud-time" id="hud-time">--:--:--</div>
        <div class="hud-date" id="hud-date">----</div>
        <div class="hud-meta"><span>CAM 01</span><span id="hud-fps">-- FPS</span></div>
      </div>
    </header>

    <div class="hud-feed" id="hud-feed" aria-live="polite"></div>
    <div class="hud-toast" id="hud-toast"></div>

    <div class="hud-reset" id="hud-reset">
      <kbd>X</kbd><span id="hud-prompt"></span>
    </div>

    <footer class="hud-bottom">
      <div class="hud-bottom-left">
        <div class="hud-line" id="hud-light"><span>Light</span><kbd>F</kbd><b id="hud-light-state">ON</b></div>
        <div class="hud-line" id="hud-laser"><span>Laser</span><kbd>T</kbd><b id="hud-laser-state">ON</b></div>
        <div class="hud-line hud-line-stance" id="hud-stance">HIP</div>
        <button class="hud-quality" id="hud-quality" type="button" title="Render quality — click to cycle, P toggles potato mode">Quality: High</button>
      </div>

      <div class="hud-reload" id="hud-reload">
        <div class="hud-reload-head"><span>Reloading</span><span id="hud-reload-pct">0%</span></div>
        <div class="hud-reload-track"><div class="hud-reload-fill" id="hud-reload-fill"></div></div>
      </div>

      <div class="hud-bottom-right">
        <div class="hud-score">
          <div class="hud-score-block">
            <span class="hud-score-label">Hits</span>
            <span class="hud-score-value" id="hud-hits">0</span>
          </div>
          <div class="hud-score-block">
            <span class="hud-score-label">Poppers</span>
            <span class="hud-score-value" id="hud-knocked">0/0</span>
          </div>
        </div>
        <div class="hud-gun" id="hud-gun"></div>
        <div class="hud-ammo" id="hud-ammo">
          <div class="hud-ammo-meta">
            <span>Magazine</span>
            <span class="hud-ammo-reserve">Spare <span id="hud-ammo-reserve">68</span></span>
          </div>
          <span class="hud-ammo-current" id="hud-ammo-current">100%</span>
        </div>
      </div>
    </footer>
  </div>

  <div id="overlay" class="overlay" data-mode="loading">
    <div class="overlay-card" role="dialog" aria-modal="true" aria-labelledby="overlay-title">
      <div class="overlay-brand">
        <span class="overlay-axon">AXON</span>
        <span class="overlay-body">BODY 3</span>
        <span class="overlay-tag">Body-worn camera</span>
      </div>
      <h1 class="overlay-title" id="overlay-title">Killhouse 03</h1>
      <p class="overlay-sub" id="overlay-sub">Live-fire training range</p>

      <div class="overlay-load" id="overlay-load">
        <div class="overlay-load-track"><div class="overlay-load-fill" id="overlay-load-fill"></div></div>
        <div class="overlay-load-row"><span id="overlay-load-msg">Starting</span><span id="overlay-load-pct">0%</span></div>
      </div>

      <div class="overlay-error" id="overlay-error"></div>

      <div class="overlay-actions">
        <button class="overlay-begin" id="overlay-begin" type="button" disabled>Loading</button>
        <button class="overlay-begin is-second for-ready" id="overlay-campaign" type="button">Campaign</button>
        <button class="overlay-begin is-second for-ready" id="overlay-multi" type="button">Multiplayer</button>
      </div>
      <div class="overlay-more">
        <button class="overlay-gunsmith" id="overlay-gunsmith" type="button" disabled>Customise guns</button>
        <button class="overlay-gunsmith for-ready" id="overlay-career" type="button">Career</button>
        <button class="overlay-gunsmith" id="overlay-settings" type="button">Settings</button>
        <button class="overlay-gunsmith for-match" id="overlay-end" type="button">End match</button>
        <button class="overlay-gunsmith for-paused" id="overlay-menu" type="button">Main menu</button>
      </div>
      <div class="overlay-page" id="overlay-page"></div>

      <div class="overlay-keys">
        <div><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>Move</span></div>
        <div><kbd>Mouse</kbd><span>Look</span></div>
        <div><kbd>LMB</kbd><span>Fire</span></div>
        <div><kbd>RMB</kbd><span>Aim down sights</span></div>
        <div><kbd>R</kbd><span>Reload</span></div>
        <div><kbd>F</kbd><span>Flashlight</span></div>
        <div><kbd>T</kbd><span>Laser</span></div>
        <div><kbd>1</kbd>-<kbd>8</kbd><span>or wheel, switch gun</span></div>
        <div><kbd>G</kbd><span>Gunsmith</span></div>
        <div><kbd>Q</kbd><kbd>E</kbd><span>Lean</span></div>
        <div><kbd>Shift</kbd><span>Sprint</span></div>
        <div><kbd>C</kbd><span>Crouch, or slide while sprinting</span></div>
        <div><kbd>Space</kbd><span>Climb over low cover</span></div>
        <div><kbd>V</kbd><span>Hit with the gun (quiet from behind)</span></div>
        <div><kbd>X</kbd><span>Use console, computer or objective</span></div>
        <div><kbd>Tab</kbd><span>Scoreboard (multiplayer)</span></div>
        <div><kbd>\`</kbd><span>Settings menu (also H)</span></div>
        <div><kbd>P</kbd><span>Potato mode (low graphics)</span></div>
      </div>
      <div class="overlay-note" id="overlay-note">Headphones recommended. Click the viewport to capture the mouse. Esc pauses.</div>
    </div>
  </div>
`;

/**
 * AXON BODY 3 bodycam overlay. Zero crosshairs: all information lives in the
 * corners (recording + UTC-style clock top, weapon/score bottom) and the start
 * / pause overlay owns the pointer-lock handoff.
 */
export class BodycamHUD {
  onBegin?: () => void;
  onCycleQuality?: () => void;
  onGunsmith?: () => void;
  /** The start card's other buttons. */
  onMenu?: (what: 'campaign' | 'multi' | 'career' | 'settings' | 'menu' | 'end') => void;

  private readonly hud: HTMLElement;
  private readonly overlay: HTMLElement;
  private readonly overlayTitle: HTMLElement;
  private readonly overlaySub: HTMLElement;
  private readonly overlayError: HTMLElement;
  private readonly loadFill: HTMLElement;
  private readonly loadMsg: HTMLElement;
  private readonly loadPct: HTMLElement;
  private readonly beginButton: HTMLButtonElement;
  private readonly note: HTMLElement;
  private readonly gunsmithButton: HTMLButtonElement;
  private readonly gunEl: HTMLElement;

  private readonly timeEl: HTMLElement;
  private readonly dateEl: HTMLElement;
  private readonly fpsEl: HTMLElement;
  private readonly feedEl: HTMLElement;
  private readonly toastEl: HTMLElement;
  private readonly resetEl: HTMLElement;
  private readonly lightChip: HTMLElement;
  private readonly lightState: HTMLElement;
  private readonly laserChip: HTMLElement;
  private readonly laserState: HTMLElement;
  private readonly stanceEl: HTMLElement;
  private readonly reloadEl: HTMLElement;
  private readonly reloadFill: HTMLElement;
  private readonly reloadPct: HTMLElement;
  private readonly hitsEl: HTMLElement;
  private readonly knockedEl: HTMLElement;
  private readonly ammoEl: HTMLElement;
  private readonly ammoCurrent: HTMLElement;
  private readonly ammoReserve: HTMLElement;
  private readonly qualityEl: HTMLButtonElement;

  private readonly feed: FeedEntry[] = [];
  private toastTimer = 0;
  private toastToken = 0;
  private lastSecond = -1;
  private mode: 'loading' | 'ready' | 'paused' | 'hidden' | 'error' = 'loading';

  constructor(root: HTMLElement) {
    const holder = document.createElement('div');
    holder.id = 'hud-layer';
    holder.innerHTML = TEMPLATE;
    root.appendChild(holder);

    this.hud = this.el('hud');
    this.overlay = this.el('overlay');
    this.overlayTitle = this.el('overlay-title');
    this.overlaySub = this.el('overlay-sub');
    this.overlayError = this.el('overlay-error');
    this.loadFill = this.el('overlay-load-fill');
    this.loadMsg = this.el('overlay-load-msg');
    this.loadPct = this.el('overlay-load-pct');
    this.beginButton = this.el<HTMLButtonElement>('overlay-begin');
    this.note = this.el('overlay-note');
    this.gunsmithButton = this.el<HTMLButtonElement>('overlay-gunsmith');
    this.gunsmithButton.addEventListener('click', () => this.onGunsmith?.());
    for (const what of ['campaign', 'multi', 'career', 'settings', 'menu', 'end'] as const) this.el(`overlay-${what}`).addEventListener('click', () => this.onMenu?.(what));
    this.gunEl = this.el('hud-gun');

    this.timeEl = this.el('hud-time');
    this.dateEl = this.el('hud-date');
    this.fpsEl = this.el('hud-fps');
    this.feedEl = this.el('hud-feed');
    this.toastEl = this.el('hud-toast');
    this.resetEl = this.el('hud-reset');
    this.lightChip = this.el('hud-light');
    this.lightState = this.el('hud-light-state');
    this.laserChip = this.el('hud-laser');
    this.laserState = this.el('hud-laser-state');
    this.stanceEl = this.el('hud-stance');
    this.reloadEl = this.el('hud-reload');
    this.reloadFill = this.el('hud-reload-fill');
    this.reloadPct = this.el('hud-reload-pct');
    this.hitsEl = this.el('hud-hits');
    this.knockedEl = this.el('hud-knocked');
    this.ammoEl = this.el('hud-ammo');
    this.ammoCurrent = this.el('hud-ammo-current');
    this.ammoReserve = this.el('hud-ammo-reserve');
    this.qualityEl = this.el<HTMLButtonElement>('hud-quality');

    this.beginButton.addEventListener('click', () => {
      if (this.beginButton.disabled) return;
      this.onBegin?.();
    });
    // The button sits over the canvas: keep its clicks away from the weapon
    // input (document mousedown listener) and out of pointer-lock requests.
    this.qualityEl.addEventListener('mousedown', (event) => {
      event.stopPropagation();
      event.preventDefault();
    });
    this.qualityEl.addEventListener('click', (event) => {
      event.stopPropagation();
      this.onCycleQuality?.();
    });
  }

  /** Swap the start card for a page the caller fills, or back with null. */
  page(fill: ((host: HTMLElement) => void) | null): void {
    const host = this.el('overlay-page');
    host.replaceChildren();
    this.overlay.classList.toggle('has-page', !!fill);
    fill?.(host);
  }

  /** Show the active render-quality preset on the HUD chip. */
  setQualityLabel(mode: 'high' | 'balanced' | 'potato'): void {
    const label = mode === 'potato' ? 'Potato' : mode === 'balanced' ? 'Balanced' : 'High';
    this.setText(this.qualityEl, `Quality: ${label}`);
    this.qualityEl.dataset.mode = mode;
  }

  get isPlayingVisible(): boolean {
    return this.mode === 'hidden';
  }

  get overlayMode(): string {
    return this.mode;
  }

  private el<T extends HTMLElement = HTMLElement>(id: string): T {
    const node = document.getElementById(id);
    if (!node) throw new Error(`BodycamHUD: missing #${id}`);
    return node as T;
  }

  private setText(el: HTMLElement, value: string): void {
    if (el.textContent !== value) el.textContent = value;
  }

  private showOverlay(mode: 'loading' | 'ready' | 'paused' | 'error'): void {
    this.page(null);
    this.mode = mode;
    this.overlay.dataset.mode = mode;
    this.overlay.classList.remove('is-hidden');
    this.hud.classList.add('is-hidden');
  }

  // ---------------------------------------------------------------------------
  // Overlay / loading states
  // ---------------------------------------------------------------------------

  showLoading(progress: number, message = 'INITIALIZING'): void {
    this.showOverlay('loading');
    this.setProgress(progress, message);
  }

  setProgress(progress: number, message?: string): void {
    const clamped = Math.min(1, Math.max(0, progress));
    const pct = `${Math.round(clamped * 100)}%`;
    this.loadFill.style.width = pct;
    this.setText(this.loadPct, pct);
    if (message) this.setText(this.loadMsg, message);
  }

  showReady(beginLabel = 'Training', sub = 'Live-fire training range'): void {
    this.showOverlay('ready');
    this.overlayTitle.textContent = 'Killhouse 03';
    this.setText(this.overlaySub, sub);
    this.setProgress(1, 'Range ready');
    this.gunsmithButton.disabled = false;
    this.overlayError.textContent = '';
    this.beginButton.disabled = false;
    this.beginButton.textContent = beginLabel;
    this.setText(this.note, 'Headphones recommended. Click the viewport to capture the mouse. Esc pauses.');
  }

  showPaused(sub = 'Pointer released. Session is frozen.', beginLabel = 'Resume recording', inMatch = false): void {
    this.overlay.classList.toggle('in-match', inMatch);
    this.showOverlay('paused');
    this.overlayTitle.textContent = 'Recording paused';
    this.setText(this.overlaySub, sub);
    this.overlayError.textContent = '';
    this.beginButton.disabled = false;
    this.beginButton.textContent = beginLabel;
    this.setText(this.note, 'Press ` (or H) for the settings panel while paused.');
  }

  showError(message: string): void {
    this.showOverlay('error');
    this.overlayTitle.textContent = 'Camera unavailable';
    this.setText(this.overlaySub, 'The body-worn camera could not start.');
    this.overlayError.textContent = message;
    this.beginButton.disabled = true;
    this.beginButton.textContent = 'Unavailable';
  }

  /** Clear the screen for a full-page panel such as the gunsmith. */
  hideAll(): void {
    this.hideOverlay();
    this.hud.classList.add('is-hidden');
  }

  hideOverlay(): void {
    this.mode = 'hidden';
    this.overlay.dataset.mode = 'hidden';
    this.overlay.classList.add('is-hidden');
    this.hud.classList.remove('is-hidden');
  }

  // ---------------------------------------------------------------------------
  // Transient feedback
  // ---------------------------------------------------------------------------

  pushHit(label: string, _kind: TargetKind, knockedNow: boolean): void {
    const now = performance.now();
    const line = document.createElement('div');
    line.className = `hud-hit${knockedNow ? ' is-down' : ''}`;
    const name = document.createElement('span');
    name.className = 'hud-hit-label';
    name.textContent = label;
    const tag = document.createElement('span');
    tag.className = 'hud-hit-tag';
    tag.textContent = knockedNow ? 'DOWN' : 'HIT';
    line.append(name, tag);
    this.feedEl.appendChild(line);
    this.feed.push({ el: line, removeAt: now + 2600 });
    while (this.feed.length > 5) {
      const oldest = this.feed.shift();
      oldest?.el.remove();
    }
  }

  flashToast(text: string, tone: 'info' | 'warn' = 'info'): void {
    this.toastToken += 1;
    const token = this.toastToken;
    window.clearTimeout(this.toastTimer);
    this.toastEl.textContent = text;
    this.toastEl.dataset.tone = tone;
    this.toastEl.classList.add('is-on');
    this.toastTimer = window.setTimeout(() => {
      if (token === this.toastToken) this.toastEl.classList.remove('is-on');
    }, 1700);
  }

  clearFeed(): void {
    for (const entry of this.feed) entry.el.remove();
    this.feed.length = 0;
  }

  // ---------------------------------------------------------------------------
  // Per-frame HUD refresh
  // ---------------------------------------------------------------------------

  update(frame: HudFrame, nowMs: number): void {
    // nowMs is the rAF timestamp (needed for feed expiry), but the on-screen
    // recording clock must show real wall-clock time.
    const now = new Date(Date.now());
    const second = now.getSeconds();
    if (second !== this.lastSecond) {
      this.lastSecond = second;
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(second).padStart(2, '0');
      this.setText(this.timeEl, `${hh}:${mm}:${ss}`);
      this.setText(
        this.dateEl,
        `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`,
      );
    }

    this.setText(this.fpsEl, `${Math.round(frame.fps)} FPS`);
    // Magazine counter is shown as capacity rounded to the nearest quarter:
    // 100 / 75 / 50 / 25 / 0 %. Spare rounds stay as a small secondary readout.
    const magSize = Math.max(1, frame.magazineSize);
    const bucket = Math.max(0, Math.min(100, Math.round((frame.ammo / magSize) * 4) * 25));
    this.setText(this.ammoCurrent, `${bucket}%`);
    this.setText(this.ammoReserve, String(frame.reserve));
    const dry = bucket === 0 && !frame.isReloading;
    this.ammoEl.classList.toggle('is-low', bucket > 0 && bucket <= 25 && !frame.isReloading);
    this.ammoEl.classList.toggle('is-empty', dry);
    this.ammoEl.classList.toggle('is-loading', frame.isReloading);

    this.setText(this.gunEl, frame.gunName);
    this.lightChip.classList.toggle('is-on', frame.flashlightOn === true);
    this.laserChip.classList.toggle('is-on', frame.laserOn === true);
    this.setText(this.lightState, frame.flashlightOn === null ? 'NONE' : frame.flashlightOn ? 'ON' : 'OFF');
    this.setText(this.laserState, frame.laserOn === null ? 'NONE' : frame.laserOn ? 'ON' : 'OFF');

    this.setText(this.stanceEl, frame.stance);
    this.stanceEl.dataset.stance = frame.stance;

    const reloading = frame.isReloading;
    this.reloadEl.classList.toggle('is-active', reloading);
    if (reloading) {
      const pct = `${Math.round(Math.max(0, Math.min(1, frame.reloadProgress)) * 100)}%`;
      this.reloadFill.style.width = pct;
      this.setText(this.reloadPct, pct);
    }

    this.setText(this.hitsEl, String(frame.hits));
    this.setText(this.knockedEl, `${frame.knocked}/${frame.popperTotal}`);
    this.knockedEl.classList.toggle('is-alert', frame.popperTotal > 0 && frame.knocked >= frame.popperTotal);
    if (frame.prompt) this.setText(this.el('hud-prompt'), frame.prompt);
    this.resetEl.querySelector('kbd')!.textContent = frame.prompt?.startsWith('Bandaging') ? '7' : 'X';
    this.resetEl.classList.toggle('is-visible', !!frame.prompt && !reloading);

    for (let i = this.feed.length - 1; i >= 0; i--) {
      const entry = this.feed[i];
      if (nowMs >= entry.removeAt) {
        entry.el.remove();
        this.feed.splice(i, 1);
      }
    }
  }
}
