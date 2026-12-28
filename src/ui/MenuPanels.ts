import { clock } from '../campaign/Campaign';
import { MISSIONS, openMissions, type Mission } from '../campaign/missions';
import { GRADES } from '../campaign/score';
import { GUN_ORDER, GUNS } from '../guns/catalog';
import { MAX_LEVEL, rankFor, UNLOCK_LEVEL, type Career } from '../net/career';
import { CODE_PATTERN, NAME_MAX, SKINS, type Rules, type Skin } from '../net/shared';

const KEY = 'killhouse.player';
const SKIN_NAME: Record<Skin, string> = { mita: 'Mita', rumi: 'Rumi' };
/** No vowels, so a random code never spells a word. */
const LETTERS = 'BCDFGHJKLMNPQRSTVWXZ';

function make<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...children: (Node | string)[]): HTMLElementTagNameMap[K] {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
}

/** A row of buttons of which one is pressed. */
function choice<T extends string>(options: readonly (readonly [T, string])[], now: T, pick: (value: T) => void): HTMLElement {
  const all = options.map(([value, text]) => {
    const b = make('button', { type: 'button', textContent: text });
    b.setAttribute('aria-pressed', String(value === now));
    b.addEventListener('click', () => {
      pick(value);
      all.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    });
    return b;
  });
  return make('div', { className: 'menu-pick' }, ...all);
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
export function multiplayerPage(host: HTMLElement, invited: string, join: (code: string, name: string, skin: Skin, rules?: Rules) => Promise<void>, back: () => void): void {
  const player = savedPlayer();
  const name = make('input', { value: player.name, maxLength: NAME_MAX, placeholder: 'Your name', autocomplete: 'off', spellcheck: false, id: 'net-name' });
  const code = make('input', { value: invited, maxLength: 4, placeholder: 'Room code', autocomplete: 'off', spellcheck: false, id: 'net-code' });
  code.addEventListener('input', () => (code.value = code.value.toUpperCase().replace(/[^A-Z]/g, '')));
  const status = make('p', { className: 'menu-status' });
  status.setAttribute('role', 'status');
  const skins = choice(SKINS.map((s) => [s, SKIN_NAME[s]] as const), player.skin, (s) => (player.skin = s));
  const rules: Rules = { mode: 'duel', friendly: false, mission: 0 };
  const modes = choice([['duel', '1v1'], ['free', 'Free for all'], ['career', 'Co-op, up to 4']] as const, rules.mode, (m) => (rules.mode = m));
  const friendly = choice([['off', 'Off'], ['on', 'On']] as const, 'off', (v) => (rules.friendly = v === 'on'));
  const go = async (room: string, open = false): Promise<void> => {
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
      await join(room, player.name, player.skin, open ? rules : undefined);
      status.textContent = '';
    } catch (e) {
      status.textContent = e instanceof Error ? e.message : String(e);
    }
    buttons.forEach((b) => (b.disabled = false));
  };
  const create = make('button', { type: 'button', className: 'overlay-begin', textContent: 'Create a room' });
  create.addEventListener('click', () => {
    const pick = crypto.getRandomValues(new Uint32Array(4));
    void go([...pick].map((n) => LETTERS[n % LETTERS.length]).join(''), true);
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
    make('div', { className: 'menu-field' }, 'Character', skins),
    ...(invited ? [] : [
      make('div', { className: 'menu-field' }, 'Mode', modes),
      make('div', { className: 'menu-field' }, 'Friendly fire', friendly),
      create,
    ]),
    make('div', { className: 'menu-field' }, 'Join a friend', form),
    status,
    make('p', { className: 'menu-note', textContent: 'You both start in the training range; friendly fire lets you shoot each other there. The computer by the exit door starts the match and changes these settings: C for the mode, V for friendly fire or, in career, the mission. On a mission, hold X beside a partner who is down to help them up.' }),
  );
  (invited || player.name ? (invited && !player.name ? name : code) : name).focus();
}

export function campaignPage(host: HTMLElement, c: Career, gun: string, play: (m: Mission) => void, back: () => void): void {
  const rows = MISSIONS.map((m, i) => {
    const open = i < openMissions(Object.keys(c.missions).length) || m.id in c.missions;
    const best = c.missions[m.id];
    const go = make('button', { type: 'button', className: 'overlay-gunsmith', textContent: best ? 'Play again' : 'Start', disabled: !open });
    go.addEventListener('click', () => play(m));
    return make('li', { className: open ? '' : 'is-shut' },
      make('div', {}, make('b', { textContent: `${i + 1}. ${m.name}` }), make('span', { textContent: open ? (best ? `Grade ${GRADES[(c.ratings[m.id] ?? 1) - 1]}, best time ${clock(best)}` : `${m.reward} experience`) : 'Finish one more mission first' })),
      make('p', { textContent: m.brief }), go);
  });
  host.replaceChildren(
    backButton(back),
    make('ul', { className: 'mission-list' }, ...rows),
    make('p', { className: 'menu-note', textContent: `You take the ${gun}${gun === 'G17' ? '' : ' and the G17'}; press G in the range to change guns first. Shout with Z before you shoot: people who give up are worth far more than dead ones. X opens a door, held it cracks one or cuffs someone; V kicks a door in. 3 flashbang, 4 taser, 5 wedge, 6 mirror under a door, 7 bandage. Tab shows the jobs.` }),
  );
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
