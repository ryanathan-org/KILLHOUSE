import * as THREE from 'three';
import type { PistolAsset } from '../weapon/ProceduralPistol';
import { buildGun, fitPistol, type GunAsset } from '../guns';
import { ATTACHMENTS, GUNS, GUN_ORDER, resolveStats, SLOTS, SLOT_LABEL, type GunId, type GunStats, type Loadout, type Slot } from '../guns/catalog';
import type { SavedLoadouts } from '../guns/loadouts';

/** Bars shown under the gun. Each maps stats to 0..1 where longer is better. */
const BARS: readonly { label: string; value: (s: GunStats) => number }[] = [
  { label: 'Recoil control', value: (s) => 1 / (1 + s.recoil) },
  { label: 'Accuracy', value: (s) => 1 / (1 + s.spread * 0.8) },
  { label: 'Aim speed', value: (s) => 1.3 - s.aimTime * 0.55 },
  { label: 'Movement', value: (s) => (s.mobility - 0.7) / 0.35 },
  { label: 'Quietness', value: (s) => 1 - s.loudness / 1.7 },
];

/** Clone the supplied pistol so the bench never touches the one in hand. */
function clonePistol(src: PistolAsset): PistolAsset {
  const root = src.root.clone(true);
  const find = <T extends THREE.Object3D>(name: string): T => root.getObjectByName(name) as T;
  return {
    ...src, root, slide: find('pistol_slide'), magazine: find('pistol_magazine'), triggerPivot: find('trigger_pivot'),
    muzzle: find('muzzle_anchor'), flashlightLens: find('flashlight_lens_anchor'), laserEmitter: find('laser_emitter_anchor'),
  };
}

/** Loadout screen: pick a gun, fit parts, see it turn and compare the stats. */
export class Gunsmith {
  isOpen = false;

  private readonly root = document.createElement('section');
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(26, 1, 0.05, 20);
  private readonly turntable = new THREE.Group();
  private readonly pistol: PistolAsset;
  private readonly size = new THREE.Vector2();
  private gun: GunId = 'g17';
  private slot: Slot = 'optic';
  private asset: GunAsset | null = null;
  private onClose: (() => void) | null = null;
  private yaw = 0.5;
  private pitch = 0.12;
  private idle = 0;
  private span = 0.8;
  private drag: { x: number; y: number } | null = null;

  constructor(
    parent: HTMLElement,
    private readonly renderer: THREE.WebGLRenderer,
    pistol: PistolAsset,
    private readonly saved: SavedLoadouts,
    private readonly onChange: (gun: GunId) => void,
  ) {
    this.pistol = clonePistol(pistol);
    this.scene.background = new THREE.Color(0x2c3336);
    const key = new THREE.DirectionalLight(0xfff1dc, 5.5);
    key.position.set(1.4, 2.4, 1.6);
    const rim = new THREE.DirectionalLight(0x9fc8e6, 5);
    rim.position.set(-1.6, 1.0, -2);
    this.scene.add(key, rim, new THREE.HemisphereLight(0xb9c6cc, 0x4a4238, 3), this.turntable);

    this.root.className = 'gunsmith';
    this.root.setAttribute('role', 'dialog');
    this.root.setAttribute('aria-label', 'Gunsmith');
    this.root.hidden = true;
    parent.appendChild(this.root);

    this.root.addEventListener('click', (e) => this.click(e));
    this.root.addEventListener('pointerdown', (e) => {
      if ((e.target as Element).closest('button')) return;
      this.drag = { x: e.clientX, y: e.clientY };
      this.root.setPointerCapture(e.pointerId);
    });
    this.root.addEventListener('pointermove', (e) => {
      if (!this.drag) return;
      this.yaw += (e.clientX - this.drag.x) * 0.008;
      this.pitch = THREE.MathUtils.clamp(this.pitch + (e.clientY - this.drag.y) * 0.006, -0.7, 0.9);
      this.drag = { x: e.clientX, y: e.clientY };
      this.idle = 0;
    });
    for (const type of ['pointerup', 'pointercancel'] as const) this.root.addEventListener(type, () => (this.drag = null));
    // Clicks and keys on the bench must not reach the weapon input.
    for (const type of ['mousedown', 'mouseup'] as const) this.root.addEventListener(type, (e) => e.stopPropagation());
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen || e.repeat) return;
      if (e.code === 'Escape' || e.code === 'KeyG') {
        // The key that opened the bench is still in this event's queue.
        e.stopImmediatePropagation();
        this.close();
      }
    }, true);
  }

  open(gun: GunId, onClose: () => void): void {
    this.gun = gun;
    this.onClose = onClose;
    this.isOpen = true;
    this.root.hidden = false;
    this.yaw = 0.5;
    this.pitch = 0.12;
    this.refresh();
    this.root.querySelector<HTMLButtonElement>('[data-gun][aria-pressed="true"]')?.focus();
  }

  close(): void {
    this.isOpen = false;
    this.root.hidden = true;
    this.asset?.dispose();
    this.asset?.root.removeFromParent();
    this.asset = null;
    this.onClose?.();
  }

  private click(e: Event): void {
    const b = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!b) return;
    const { gun, slot, part, act } = b.dataset;
    if (act === 'done') return this.close();
    if (act === 'strip') this.saved.fitted[this.gun] = {};
    else if (gun) this.gun = gun as GunId;
    else if (slot) this.slot = slot as Slot;
    else if (part !== undefined) {
      const next = { ...this.saved.fitted[this.gun] };
      if (part) next[this.slot] = part;
      else delete next[this.slot];
      this.saved.fitted[this.gun] = next;
    }
    if (!slot) this.onChange(this.gun);
    const mark = b.dataset;
    this.refresh(!!slot);
    // The panel was rebuilt: put keyboard focus back on the same control.
    const again = [...this.root.querySelectorAll<HTMLButtonElement>('button')].find(
      (x) => x.dataset.gun === mark.gun && x.dataset.slot === mark.slot && x.dataset.part === mark.part && x.dataset.act === mark.act,
    );
    again?.focus();
  }

  private refresh(panelOnly = false): void {
    const def = GUNS[this.gun];
    const lo: Loadout = this.saved.fitted[this.gun];
    const slots = SLOTS.filter((s) => def.slots[s]);
    if (!slots.includes(this.slot)) this.slot = slots[0];
    const stock = resolveStats(this.gun, {});
    const now = resolveStats(this.gun, lo);

    const guns = GUN_ORDER.map((id, i) => `
      <button type="button" data-gun="${id}" aria-pressed="${id === this.gun}">
        <kbd>${i + 1}</kbd><b>${GUNS[id].name}</b><span>${GUNS[id].kind}</span>
      </button>`).join('');
    const tabs = slots.map((s) => `
      <button type="button" data-slot="${s}" aria-pressed="${s === this.slot}">
        <span>${SLOT_LABEL[s]}</span><b>${lo[s] ? ATTACHMENTS[lo[s]].name : 'Standard'}</b>
      </button>`).join('');
    const parts = ['', ...(def.slots[this.slot] ?? [])].map((id) => {
      const a = ATTACHMENTS[id];
      const on = (lo[this.slot] ?? '') === id;
      return `<button type="button" data-part="${id}" aria-pressed="${on}"><b>${a?.name ?? 'Standard'}</b><span>${a?.note ?? 'As it left the bench'}</span></button>`;
    }).join('');
    const bars = BARS.map(({ label, value }) => {
      const pct = (v: number): number => Math.round(THREE.MathUtils.clamp(v, 0.03, 1) * 100);
      const a = pct(value(stock));
      const b = pct(value(now));
      const d = b - a;
      const tone = d > 0 ? 'up' : d < 0 ? 'down' : '';
      return `<div class="gs-bar"><span>${label}</span><i style="--a:${Math.min(a, b)}%;--b:${Math.max(a, b)}%" class="${tone}"></i><em class="${tone}">${d ? (d > 0 ? '+' : '') + d : ''}</em></div>`;
    }).join('');

    this.root.innerHTML = `
      <header><h2>Gunsmith</h2><p>Drag to turn the gun. Changes save as you make them.</p>
        <button type="button" data-act="strip">Remove all parts</button><button type="button" data-act="done" class="gs-done">Done <kbd>G</kbd></button></header>
      <nav aria-label="Guns">${guns}</nav>
      <div class="gs-slots" role="group" aria-label="Slots">${tabs}</div>
      <div class="gs-parts" role="group" aria-label="${SLOT_LABEL[this.slot]} options">${parts}</div>
      <div class="gs-stats"><h3>${def.name}</h3>
        <p>${now.magSize} rounds, ${def.auto ? 'full auto' : def.reloadStyle === 'shell' ? 'pump action' : 'semi auto'}, ${Math.round(now.rpm)} rpm, ${now.zoom}x sight</p>${bars}</div>`;
    if (panelOnly && this.asset) return;

    this.asset?.dispose();
    this.asset?.root.removeFromParent();
    this.asset = this.gun === 'g17' ? fitPistol(this.pistol, lo, this.pistol.environment) : buildGun(this.gun, lo, this.pistol.environment);
    this.turntable.position.set(0, 0, 0);
    this.turntable.rotation.set(0, 0, 0);
    this.turntable.add(this.asset.root);
    // Turn about the middle of the gun and keep it filling the bench.
    this.asset.root.position.set(0, -0.06, -0.045);
    this.turntable.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(this.asset.root);
    this.asset.root.position.sub(box.getCenter(new THREE.Vector3()));
    this.span = Math.max(0.34, box.getSize(new THREE.Vector3()).z);
  }

  render(dt: number): void {
    const r = this.renderer;
    if (!this.drag) this.idle += dt;
    // Slow presentation turn once the player lets go for a while.
    if (this.idle > 3 && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.yaw += dt * 0.12;
    this.turntable.rotation.set(0, this.yaw + Math.PI / 2, 0);
    r.getSize(this.size);
    this.camera.aspect = this.size.x / this.size.y;
    const half = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    // The gun gets the middle 56% of the width between the side panels.
    const dist = this.span / (2 * half * this.camera.aspect * 0.5);
    this.camera.position.set(0, Math.sin(this.pitch) * dist, Math.cos(this.pitch) * dist);
    this.camera.lookAt(0, 0, 0);
    this.camera.setViewOffset(this.size.x, this.size.y, 0, this.size.y * 0.07, this.size.x, this.size.y);
    const tone = r.toneMapping;
    const shadows = r.shadowMap.enabled;
    r.setRenderTarget(null);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.shadowMap.enabled = false;
    r.render(this.scene, this.camera);
    r.toneMapping = tone;
    r.shadowMap.enabled = shadows;
  }
}
