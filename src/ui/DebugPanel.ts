export type QualityPreset = 'high' | 'balanced' | 'potato';

export interface DebugSettings {
  fisheye: number;
  deadzone: number;
  /** Valorant's number. */
  sens: number;
  aimSensitivity: number;
  volume: number;
  exposure: number;
  grain: number;
  chromatic: number;
  vignette: number;
  motionBlur: number;
  bloom: number;
  bob: number;
  fov: number;
  autoExposure: boolean;
}

export const DEFAULT_DEBUG_SETTINGS: DebugSettings = {
  fisheye: 0.72,
  deadzone: 4.5,
  sens: 0.5,
  aimSensitivity: 1,
  volume: 0.82,
  exposure: 0,
  grain: 0.55,
  chromatic: 0.5,
  vignette: 0.62,
  motionBlur: 0.75,
  bloom: 0.55,
  bob: 1,
  fov: 96,
  autoExposure: true,
};

type NumericKey = {
  [K in keyof DebugSettings]: DebugSettings[K] extends number ? K : never;
}[keyof DebugSettings];

interface SliderDef {
  key: NumericKey;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
  /** Typed in instead of dragged. */
  typed?: true;
}

const pct = (v: number): string => `${Math.round(v * 100)}%`;
const signedEv = (v: number): string => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)} EV`;

const SLIDERS: SliderDef[] = [
  { key: 'sens', label: 'SENSITIVITY (SAME AS VALORANT)', min: 0.01, max: 10, step: 0.001, format: () => '', typed: true },
  { key: 'aimSensitivity', label: 'AIMED SENSITIVITY', min: 0.2, max: 2, step: 0.05, format: (v) => `${v.toFixed(2)}x` },
  { key: 'volume', label: 'VOLUME', min: 0, max: 1, step: 0.01, format: pct },
  { key: 'fisheye', label: 'FISHEYE LENS', min: 0, max: 1, step: 0.01, format: pct },
  { key: 'deadzone', label: 'AIM DEADZONE', min: 0, max: 12, step: 0.1, format: (v) => `${v.toFixed(1)}°` },
  { key: 'exposure', label: 'EXPOSURE BIAS', min: -2, max: 2, step: 0.05, format: signedEv },
  { key: 'grain', label: 'SENSOR GRAIN', min: 0, max: 1.5, step: 0.01, format: pct },
  { key: 'chromatic', label: 'CHROMATIC ABERRATION', min: 0, max: 1, step: 0.01, format: pct },
  { key: 'vignette', label: 'VIGNETTE', min: 0, max: 1, step: 0.01, format: pct },
  { key: 'motionBlur', label: 'MOTION BLUR', min: 0, max: 1.5, step: 0.01, format: pct },
  { key: 'bloom', label: 'HIGHLIGHT BLOOM', min: 0, max: 1.5, step: 0.01, format: pct },
  { key: 'bob', label: 'HEAD BOB SCALE', min: 0, max: 2, step: 0.01, format: pct },
  { key: 'fov', label: 'BASE FOV', min: 78, max: 112, step: 1, format: (v) => `${v.toFixed(0)}°` },
];

/**
 * Collapsible [H] diagnostics drawer. Sliders write straight into the shared
 * DebugSettings object and fire onChange so main can push values to the rig,
 * post stack and renderer without any reload.
 */
export class DebugPanel {
  onChange?: (settings: DebugSettings) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onQuality?: (mode: QualityPreset) => void;

  private readonly root: HTMLElement;
  private readonly settings: DebugSettings;
  private readonly valueEls = new Map<NumericKey, HTMLElement>();
  private readonly inputEls = new Map<NumericKey, HTMLInputElement>();
  private readonly qualityBtns = new Map<QualityPreset, HTMLButtonElement>();
  private readonly autoInput: HTMLInputElement;
  private readonly fpsEl: HTMLElement;
  private readonly evEl: HTMLElement;
  private readonly modeEl: HTMLElement;
  private openState = false;

  constructor(root: HTMLElement, settings: DebugSettings, onChange?: (settings: DebugSettings) => void) {
    this.settings = settings;
    this.onChange = onChange;

    const panel = document.createElement('aside');
    panel.id = 'debug-panel';
    panel.className = 'debug-panel';
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML = `
      <header class="debug-head">
        <div>
          <span class="debug-kicker">AXON BODY 3 · FIELD SERVICE</span>
          <h2>SETTINGS <span>[\`]</span></h2>
        </div>
        <button class="debug-close" type="button" aria-label="Close settings menu">×</button>
      </header>
      <div class="debug-stats">
        <span id="debug-fps">-- FPS</span>
        <span id="debug-ev">AE -- EV</span>
        <span id="debug-mode">RUNNING</span>
      </div>
      <div class="debug-quality">
        <span class="debug-quality-label">Render quality <em>P toggles potato mode</em></span>
        <div class="debug-quality-opts" role="group" aria-label="Render quality">
          <button type="button" data-quality="high">High</button>
          <button type="button" data-quality="balanced">Balanced</button>
          <button type="button" data-quality="potato">Potato</button>
        </div>
      </div>
      <div class="debug-rows"></div>
      <footer class="debug-foot">
        <button class="debug-reset" type="button">RESTORE DEFAULTS</button>
        <span>\` / H · CLOSE</span>
      </footer>
    `;
    root.appendChild(panel);
    this.root = panel;

    const rows = panel.querySelector<HTMLElement>('.debug-rows');
    if (!rows) throw new Error('DebugPanel: missing rows container');

    for (const def of SLIDERS) {
      const row = document.createElement('label');
      row.className = 'debug-row';
      const head = document.createElement('span');
      head.className = 'debug-row-head';
      const name = document.createElement('span');
      name.textContent = def.label;
      const value = document.createElement('output');
      value.className = 'debug-row-value';
      head.append(name, value);
      const input = document.createElement('input');
      input.type = def.typed ? 'number' : 'range';
      input.min = String(def.min);
      input.max = String(def.max);
      input.step = String(def.step);
      input.value = String(this.settings[def.key]);
      input.dataset.key = def.key;
      input.addEventListener('input', () => {
        const next = input.valueAsNumber;
        // Half typed, or out of range: keep the last good one.
        if (!(next >= def.min && next <= def.max)) return;
        this.settings[def.key] = next;
        value.textContent = def.format(next);
        this.emit();
      });
      row.append(head, input);
      rows.appendChild(row);
      this.valueEls.set(def.key, value);
      this.inputEls.set(def.key, input);
    }

    // Boolean toggle: auto exposure.
    const toggleRow = document.createElement('label');
    toggleRow.className = 'debug-row debug-toggle';
    const toggleText = document.createElement('span');
    toggleText.textContent = 'AUTO EXPOSURE';
    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = this.settings.autoExposure;
    toggle.addEventListener('change', () => {
      this.settings.autoExposure = toggle.checked;
      this.emit();
    });
    toggleRow.append(toggleText, toggle);
    rows.appendChild(toggleRow);
    this.autoInput = toggle;

    this.fpsEl = panel.querySelector<HTMLElement>('#debug-fps') ?? panel.appendChild(document.createElement('span'));
    this.evEl = panel.querySelector<HTMLElement>('#debug-ev') ?? panel.appendChild(document.createElement('span'));
    this.modeEl = panel.querySelector<HTMLElement>('#debug-mode') ?? panel.appendChild(document.createElement('span'));

    const closeBtn = panel.querySelector<HTMLButtonElement>('.debug-close');
    closeBtn?.addEventListener('click', () => this.close());
    const resetBtn = panel.querySelector<HTMLButtonElement>('.debug-reset');
    resetBtn?.addEventListener('click', () => this.restoreDefaults());

    panel.querySelectorAll<HTMLButtonElement>('.debug-quality-opts button').forEach((btn) => {
      const mode = btn.dataset.quality as QualityPreset | undefined;
      if (!mode) return;
      this.qualityBtns.set(mode, btn);
      btn.addEventListener('click', () => this.onQuality?.(mode));
    });

    this.syncControls();
  }

  /** Reflect the active render-quality preset in the segmented control. */
  setQuality(mode: QualityPreset): void {
    for (const [key, btn] of this.qualityBtns) {
      const active = key === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  get isOpen(): boolean {
    return this.openState;
  }

  private emit(): void {
    this.onChange?.({ ...this.settings });
  }

  private syncControls(): void {
    for (const def of SLIDERS) {
      const input = this.inputEls.get(def.key);
      const value = this.valueEls.get(def.key);
      if (input) input.value = String(this.settings[def.key]);
      if (value) value.textContent = def.format(this.settings[def.key]);
    }
    this.autoInput.checked = this.settings.autoExposure;
  }

  restoreDefaults(): void {
    Object.assign(this.settings, DEFAULT_DEBUG_SETTINGS);
    this.syncControls();
    this.emit();
  }

  open(): void {
    if (this.openState) return;
    this.openState = true;
    this.root.classList.add('is-open');
    this.root.setAttribute('aria-hidden', 'false');
    this.syncControls();
    this.onOpen?.();
  }

  close(): void {
    if (!this.openState) return;
    this.openState = false;
    this.root.classList.remove('is-open');
    this.root.setAttribute('aria-hidden', 'true');
    this.onClose?.();
  }

  toggle(): void {
    if (this.openState) this.close();
    else this.open();
  }

  /** Live readouts from the render loop (FPS, exposure the AE pass has settled on). */
  setReadout(fps: number, exposureEv: number, mode: string): void {
    if (!this.openState) return;
    const fpsText = `${Math.round(fps)} FPS`;
    if (this.fpsEl.textContent !== fpsText) this.fpsEl.textContent = fpsText;
    const evText = `AE ${exposureEv >= 0 ? '+' : '−'}${Math.abs(exposureEv).toFixed(2)} EV`;
    if (this.evEl.textContent !== evText) this.evEl.textContent = evText;
    if (this.modeEl.textContent !== mode) this.modeEl.textContent = mode;
    this.root.dataset.mode = mode;
  }
}
