/**
 * Magnified sight picture. The camera itself zooms, and this draws the tube,
 * lens edge and reticle in CSS on top, so glass costs no second render and
 * works on every graphics preset.
 */
export class ScopeView {
  private readonly root = document.createElement('div');
  private readonly lens: HTMLElement;
  private readonly reticle: HTMLElement;
  private shown = false;

  constructor(parent: HTMLElement) {
    this.root.className = 'scope';
    this.root.setAttribute('aria-hidden', 'true');
    // Mil-style reticle: fine cross with ticks, heavy posts outside.
    let ticks = '';
    for (let i = 1; i <= 5; i++) {
      const d = i * 9;
      const h = i % 5 === 0 ? 4 : 2.2;
      ticks += `M${-d} ${-h}V${h}M${d} ${-h}V${h}M${-h} ${d}H${h}`;
      if (i < 4) ticks += `M${-h} ${-d}H${h}`;
    }
    this.root.innerHTML = `
      <div class="scope-lens"></div>
      <svg class="scope-reticle" viewBox="-100 -100 200 200">
        <path class="scope-fine" d="M-60 0H-3M3 0H60M0 -60V-3M0 3V60${ticks}"/>
        <path class="scope-post" d="M-100 0H-60M60 0H100M0 60V100"/>
        <circle r="0.9"/>
      </svg>`;
    this.lens = this.root.querySelector<HTMLElement>('.scope-lens')!;
    this.reticle = this.root.querySelector<HTMLElement>('.scope-reticle')!;
    parent.appendChild(this.root);
  }

  update(blend: number, zoom: number, lag: { yaw: number; pitch: number; roll: number }): void {
    const on = blend > 0;
    if (on !== this.shown) {
      this.shown = on;
      this.root.classList.toggle('is-on', on);
    }
    if (!on) return;
    this.root.style.opacity = blend.toFixed(3);
    // Off-axis eye: the lens shadow slides, the reticle stays on the bore.
    const x = (-lag.yaw * 520).toFixed(1);
    const y = (lag.pitch * 520).toFixed(1);
    this.lens.style.transform = `translate(${x}px, ${y}px) scale(${(1.12 - 0.12 * blend).toFixed(3)})`;
    this.reticle.style.transform = `rotate(${(-lag.roll * 20).toFixed(2)}deg)`;
    this.root.dataset.zoom = String(zoom);
  }
}
