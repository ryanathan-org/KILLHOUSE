import { GUN_ORDER, GUNS } from '../guns/catalog';
import { MAX_LEVEL, rankFor, UNLOCK_LEVEL, type Career } from '../net/career';
import { CODE_PATTERN, NAME_MAX, SKINS, type Skin } from '../net/shared';

const KEY = 'killhouse.player';
const SKIN_NAME: Record<Skin, string> = { mita: 'Mita', rumi: 'Rumi' };
/** No vowels, so a random code never spells a word. */
const LETTERS = 'BCDFGHJKLMNPQRSTVWXZ';

function make<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...children: (Node | string)[]): HTMLElementTagNameMap[K] {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
}

function savedPlayer(): { name: string; skin: Skin } {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}') as { name?: unknown; skin?: unknown };
    return { name: typeof raw.name === 'string' ? raw.name.slice(0, NAME_MAX) : '', skin: SKINS.find((s) => s === raw.skin) ?? 'mita' };
  } catch {
    return { name: '', skin: 'mita' };
  }
}

/** Fills the start card with the multiplayer or career page. */
export function multiplayerPage(host: HTMLElement, invited: string, join: (code: string, name: string, skin: Skin) => Promise<void>, back: () => void): void {
  const player = savedPlayer();
  const name = make('input', { value: player.name, maxLength: NAME_MAX, placeholder: 'Your name', autocomplete: 'off', spellcheck: false, id: 'net-name' });
  const code = make('input', { value: invited, maxLength: 4, placeholder: 'Room code', autocomplete: 'off', spellcheck: false, id: 'net-code' });
  code.addEventListener('input', () => (code.value = code.value.toUpperCase().replace(/[^A-Z]/g, '')));
  const status = make('p', { className: 'menu-status' });
  status.setAttribute('role', 'status');
  const skins = SKINS.map((s) => {
    const b = make('button', { type: 'button', textContent: SKIN_NAME[s] });
    b.setAttribute('aria-pressed', String(s === player.skin));
    b.addEventListener('click', () => {
      player.skin = s;
      skins.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    });
    return b;
  });
  const go = async (room: string): Promise<void> => {
    if (!CODE_PATTERN.test(room)) {
      status.textContent = 'A room code is four letters.';
      code.focus();
      return;
    }
    player.name = name.value.trim() || 'Player';
    try {
      localStorage.setItem(KEY, JSON.stringify(player));
    } catch {
      // Private windows: asked again next time.
    }
    status.textContent = `Joining ${room}`;
    buttons.forEach((b) => (b.disabled = true));
    try {
      await join(room, player.name, player.skin);
      status.textContent = '';
    } catch (e) {
      status.textContent = e instanceof Error ? e.message : String(e);
    }
    buttons.forEach((b) => (b.disabled = false));
  };
  const create = make('button', { type: 'button', className: 'overlay-begin', textContent: 'Create a room' });
  create.addEventListener('click', () => {
    const pick = crypto.getRandomValues(new Uint32Array(4));
    void go([...pick].map((n) => LETTERS[n % LETTERS.length]).join(''));
  });
  const enter = make('button', { type: 'submit', className: 'overlay-gunsmith', textContent: 'Join' });
  const form = make('form', { className: 'menu-row' }, code, enter);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    void go(code.value);
  });
  const buttons = [create, enter];
  host.replaceChildren(
    backButton(back),
    make('label', { className: 'menu-field', htmlFor: 'net-name' }, 'Name', name),
    make('div', { className: 'menu-field' }, 'Character', make('div', { className: 'menu-pick' }, ...skins)),
    make('div', { className: 'menu-field' }, 'Join a friend', form),
    invited ? '' : create,
    status,
    make('p', { className: 'menu-note', textContent: 'Everyone trains in the same range first. Use the computer by the exit door to deploy the whole room into a match.' }),
  );
  (invited || player.name ? (invited && !player.name ? name : code) : name).focus();
}

export function careerPage(host: HTMLElement, c: Career, back: () => void): void {
  const rank = rankFor(c.xp);
  const stat = (label: string, value: string | number): HTMLElement => make('div', {}, make('b', { textContent: String(value) }), label);
  const guns = GUN_ORDER.map((g) => make('li', { className: rank.level >= UNLOCK_LEVEL[g] ? 'is-open' : '' }, GUNS[g].name, make('span', { textContent: rank.level >= UNLOCK_LEVEL[g] ? 'Unlocked' : `Level ${UNLOCK_LEVEL[g]}` })));
  const rows = c.history.slice(0, 6).map((m) => make('tr', {}, ...[new Date(m.date).toLocaleDateString(), `${m.place} of ${m.players}`, `${m.kills} / ${m.deaths}`, `+${m.xp}`].map((t) => make('td', { textContent: t }))));
  const bar = make('div', { className: 'career-bar' }, make('i'));
  (bar.firstElementChild as HTMLElement).style.width = `${rank.needed ? (rank.into / rank.needed) * 100 : 100}%`;
  host.replaceChildren(
    backButton(back),
    make('h2', { textContent: `Level ${rank.level}, ${rank.title}` }),
    bar,
    make('p', { className: 'menu-note', textContent: rank.level < MAX_LEVEL ? `${Math.ceil(rank.needed - rank.into)} experience to level ${rank.level + 1}` : 'Top rank' }),
    make('div', { className: 'career-stats' }, stat('Matches', c.matches), stat('Wins', c.wins), stat('Kills', c.kills), stat('Kills per death', (c.kills / Math.max(1, c.deaths)).toFixed(2)), stat('Headshots', c.headshots)),
    make('ul', { className: 'career-guns' }, ...guns),
    rows.length ? make('table', { className: 'career-table' }, make('thead', {}, make('tr', {}, ...['Match', 'Place', 'K / D', 'XP'].map((t) => make('th', { textContent: t })))), make('tbody', {}, ...rows)) : make('p', { className: 'menu-note', textContent: 'No matches yet. Guns unlock for matches as you level up; training has them all.' }),
  );
}

function backButton(back: () => void): HTMLElement {
  const b = make('button', { type: 'button', className: 'menu-back', textContent: 'Back' });
  b.addEventListener('click', back);
  return b;
}
