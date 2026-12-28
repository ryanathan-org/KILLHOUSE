import { GUNS } from '../guns/catalog';
import type { MatchResult } from '../net/career';
import type { MatchPhase, PlayerState, Rules } from '../net/shared';

export interface NetFrame {
  phase: MatchPhase;
  rules: Rules;
  /** Seconds left in this phase, 0 when it has no end. */
  left: number;
  code: string;
  hp: number;
  players: PlayerState[];
  me: number;
  board: boolean;
  down: { by: string; left: number } | null;
  ping: number;
}

const TEMPLATE = /* html */ `
  <div class="net-hurt"></div>
  <div class="net-flash"></div>
  <div class="net-dir"></div>
  <div class="net-top"><b></b><span></span></div>
  <ul class="net-jobs"></ul>
  <div class="net-kills" aria-live="polite"></div>
  <div class="net-mark"><i></i><i></i><i></i><i></i></div>
  <div class="net-banner"><b></b><span></span></div>
  <div class="net-hp"><span>Health</span><div><i></i></div><b></b></div>
  <div class="net-board">
    <table><thead><tr><th>Player</th><th>Kills</th><th>Deaths</th><th>Ping</th></tr></thead><tbody></tbody></table>
    <div class="net-result"></div>
  </div>
`;

/** Everything on screen that only exists in multiplayer. Names go in as text, never as HTML. */
export class NetHud {
  private readonly root = document.createElement('div');
  private hurtLevel = 0;
  private boardKey = '';
  private jobsKey = '';
  private bannerTimer = 0;
  private bannerUntil = 0;

  constructor(parent: HTMLElement) {
    this.root.className = 'net';
    this.root.hidden = true;
    this.root.innerHTML = TEMPLATE;
    parent.append(this.root);
  }

  private q(selector: string): HTMLElement {
    return this.root.querySelector<HTMLElement>(selector)!;
  }

  private text(selector: string, value: string): void {
    const el = this.q(selector);
    if (el.textContent !== value) el.textContent = value;
  }

  /** Behind the loading screen: the first red flash took 150 ms to paint in mid-fight. */
  warm(): void {
    this.root.hidden = false;
    this.hurt(0, 100);
    this.hit(true, true);
    this.q('.net-hurt').style.opacity = '1';
  }

  hide(): void {
    this.root.hidden = true;
    this.result(null);
    this.q('.net-kills').replaceChildren();
    this.alive();
    this.bannerUntil = 0;
  }

  feed(parts: string[], tone = ''): void {
    const line = document.createElement('div');
    line.className = tone;
    for (const [i, p] of parts.entries()) {
      const el = document.createElement(i % 2 ? 'span' : 'b');
      el.textContent = p;
      line.append(el);
    }
    const list = this.q('.net-kills');
    list.append(line);
    while (list.children.length > 5) list.firstElementChild!.remove();
    window.setTimeout(() => line.remove(), 6000);
  }

  kill(by: string, victim: string, gun: string, head: boolean, tone: string): void {
    this.feed([by, ` ${gun}${head ? ', headshot' : ''} `, victim], tone);
  }

  /** Our shot landed. */
  hit(head: boolean, killed: boolean): void {
    const el = this.q('.net-mark');
    el.className = 'net-mark';
    void el.offsetWidth;
    el.classList.add('is-on', ...(head ? ['is-head'] : []), ...(killed ? ['is-kill'] : []));
  }

  /** Someone hit us, from `angle` clockwise off straight ahead. */
  hurt(angle: number, hp: number): void {
    this.hurtLevel = Math.min(1, 0.45 + (100 - hp) / 130);
    const el = this.q('.net-dir');
    el.classList.remove('is-on');
    void el.offsetWidth;
    el.style.setProperty('--turn', `${angle}rad`);
    el.classList.add('is-on');
  }

  /** Blinded by a flashbang, 0..1. */
  flash(much: number): void {
    const el = this.q('.net-flash');
    el.style.transition = 'none';
    el.style.opacity = String(Math.min(1, much));
    void el.offsetWidth;
    el.style.transition = `opacity ${1.2 + 3.2 * much}s cubic-bezier(.7,0,.6,1)`;
    el.style.opacity = '0';
  }

  alive(): void {
    this.hurtLevel = 0;
  }

  banner(title: string, sub: string, ms: number): void {
    this.text('.net-banner b', title);
    this.text('.net-banner span', sub);
    this.q('.net-banner').classList.add('is-on');
    this.bannerUntil = performance.now() + ms;
    window.clearTimeout(this.bannerTimer);
    this.bannerTimer = window.setTimeout(() => this.q('.net-banner').classList.remove('is-on'), ms);
  }

  /** The end-of-match card under the scoreboard. */
  result(r: { title: string; career: MatchResult | null; notes?: string[] } | null): void {
    const el = this.q('.net-result');
    el.replaceChildren();
    if (!r) return;
    const add = (tag: string, text: string, cls = ''): HTMLElement => {
      const n = document.createElement(tag);
      n.textContent = text;
      n.className = cls;
      el.append(n);
      return n;
    };
    add('h2', r.title);
    for (const n of r.notes ?? []) add('p', n);
    if (!r.career) return;
    const { lines, xp, after, before, unlocked } = r.career;
    for (const [label, value] of lines) add('p', label).append(Object.assign(document.createElement('b'), { textContent: `+${value}` }));
    add('p', 'Experience', 'is-total').append(Object.assign(document.createElement('b'), { textContent: `+${xp}` }));
    add('p', after.level > before.level ? `Promoted to level ${after.level}, ${after.title}` : `Level ${after.level}, ${after.title}`, 'is-rank');
    const bar = add('div', '', 'career-bar');
    bar.append(Object.assign(document.createElement('i'), { style: `width:${after.needed ? (after.into / after.needed) * 100 : 100}%` }));
    if (unlocked.length) add('p', `Unlocked: ${unlocked.map((g) => GUNS[g].name).join(', ')}`, 'is-rank');
  }

  /** The campaign's screen: objective, health and the end card. */
  mission(f: { top: string; sub: string; partners: string; hp: number; down: boolean; card: boolean; gear: [string, string][]; jobs: { text: string; state: 'open' | 'done' | 'lost' }[] }): void {
    this.root.hidden = false;
    this.root.classList.add('is-mission');
    this.text('.net-top b', f.top);
    this.text('.net-top span', [f.sub, f.partners].filter(Boolean).join('  /  '));
    this.q('.net-hp').hidden = false;
    const key = JSON.stringify([f.jobs, f.gear]);
    if (key !== this.jobsKey) {
      this.jobsKey = key;
      this.q('.net-jobs').replaceChildren(
        ...f.jobs.map((j) => Object.assign(document.createElement('li'), { className: `is-${j.state}`, textContent: j.text })),
        ...f.gear.map(([k, what]) => {
          const li = Object.assign(document.createElement('li'), { className: 'is-gear', textContent: what });
          li.prepend(Object.assign(document.createElement('kbd'), { textContent: k }));
          return li;
        }));
    }
    this.health(f.hp, f.down);
    if (f.card || performance.now() > this.bannerUntil) this.q('.net-banner').classList.remove('is-on');
    this.q('.net-board').classList.toggle('is-on', f.card);
  }

  private health(hp: number, down: boolean): void {
    this.hurtLevel = Math.max(hp < 40 && !down ? 0.35 : 0, this.hurtLevel * 0.975);
    this.q('.net-hurt').style.opacity = String(down ? 1 : this.hurtLevel);
    this.q('.net-hp').classList.toggle('is-low', hp < 40);
    this.q('.net-hp i').style.width = `${hp}%`;
    this.text('.net-hp b', String(Math.ceil(hp)));
  }

  update(f: NetFrame): void {
    this.root.hidden = false;
    this.root.classList.remove('is-mission');
    this.q('.net-jobs').replaceChildren();
    this.jobsKey = '';
    // One against one shows our score first.
    const [mine, theirs] = [f.players.find((p) => p.id === f.me), f.players.find((p) => p.id !== f.me)];
    const duel = f.rules.mode === 'duel' && mine && theirs;
    this.text('.net-top b', f.phase === 'play' ? (duel ? `${mine.kills} : ${theirs.kills}` : `${mine?.kills ?? 0} kills`) : f.phase === 'count' ? `Deploying in ${Math.ceil(f.left)}` : f.phase === 'over' ? `Training in ${Math.ceil(f.left)}` : 'Training');
    const lead = f.players[0];
    this.text('.net-top span', f.phase === 'play' && duel ? `1v1 against ${theirs.name}` : f.phase === 'play' && !lead?.kills ? 'Free for all' : f.phase === 'play' ? `${lead.id === f.me ? 'You lead' : `${lead.name} leads`} with ${lead.kills}` : `Room ${f.code}, ${f.players.length} ${f.players.length === 1 ? 'player' : 'players'}`);

    this.health(f.hp, !!f.down);
    this.q('.net-hp').hidden = !f.rules.friendly && (f.phase === 'training' || f.phase === 'count');

    if (f.down) this.banner(`Shot by ${f.down.by}`, f.phase === 'over' ? '' : `${f.rules.mode === 'duel' && f.phase === 'play' ? 'Next round' : 'Back'} in ${Math.ceil(f.down.left)}`, 200);
    else if (performance.now() > this.bannerUntil) this.q('.net-banner').classList.remove('is-on');

    const board = this.q('.net-board');
    board.classList.toggle('is-on', f.board);
    if (!f.board) return;
    const key = f.players.map((p) => [p.id, p.name, p.kills, p.deaths, p.ping].join()).join('|');
    if (key === this.boardKey) return;
    this.boardKey = key;
    this.q('.net-board tbody').replaceChildren(...f.players.map((p) => {
      const tr = document.createElement('tr');
      if (p.id === f.me) tr.className = 'is-me';
      for (const v of [p.name, p.kills, p.deaths, p.ping]) tr.append(Object.assign(document.createElement('td'), { textContent: String(v) }));
      return tr;
    }));
  }
}
