import '../../src/styles/fonts.css';
import '../../src/styles/tokens.css';
import './demo.css';
import { halls } from '../../src/data/halls';
import { people } from '../../src/data/people';
import { pieces } from '../../src/data/pieces';
import { prepareHall } from '../../src/three/walk/ahead';
import type { Gallery } from '../../src/three/walk/gallery';
import { places } from '../../src/three/walk/plan';
import { Movement, ideas, type Took } from './movement';
import { measure } from './measure';

/** The page round the demo: the buttons, the keys, the slider and what a step took. The hall is the museum's own. */
const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const view = el('view'), wait = el('wait'), hint = el('hint'), what = el('what'), took = el('took');
const prev = el<HTMLButtonElement>('prev'), next = el<HTMLButtonElement>('next'), look = el<HTMLButtonElement>('look'), time = el<HTMLButtonElement>('time');
const secs = el<HTMLInputElement>('secs'), said = el<HTMLOutputElement>('said'), pick = el<HTMLSelectElement>('pick'), far = el<HTMLInputElement>('far');
const nameOf = Object.fromEntries(pieces.map((p) => [p.id, p.name]));
const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const still = matchMedia('(prefers-reduced-motion: reduce)');

el('ideas').innerHTML = ideas.map((i, n) => `<button type="button" data-idea="${n}" aria-pressed="false" aria-label="${n}, ${i.name}" disabled>${n}<span>${i.name}</span></button>`).join('');
pick.innerHTML = halls.map((h) => `<optgroup label="${h.id}. ${h.name}">${places.filter((p) => p.hall === h.id).map((p) => `<option value="${p.no}">${p.no + 1}. ${nameOf[p.id]}</option>`).join('')}</optgroup>`).join('');

// where a link to the page left off: #idea-seconds-piece
const asked = /^#(\d)-([\d.]+)-(far-)?([a-z0-9-]+)$/.exec(location.hash);
const start = places.find((p) => p.id === asked?.[4])?.id ?? places[2].id;

const makers = Object.fromEntries(pieces.map((p) => {
  const who = people[p.id]?.people.find((e) => !e.aside)?.who ?? [];
  return [p.id, [who.length > 3 ? `${who.slice(0, 2).join(', ')} +${who.length - 2}` : who.join(', '), p.yearText ?? String(p.year)].filter(Boolean).join(', ')];
}));
const words = { names: nameOf, display: css('--display'), text: css('--text') };

let hall: Gallery, m: Movement, closer = false, timing: { left: number; all: Took[]; back: number } | undefined;

function show(): void {
  const i = ideas[m.idea];
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-idea]')) b.setAttribute('aria-pressed', String(Number(b.dataset.idea) === m.idea));
  what.innerHTML = `<b>${m.idea}. ${i.name}.</b> ${m.calm ? `This device asks for less motion, so this is a ${m.idea === 0 ? 'plain cut' : 'short fade'}.` : i.what}`;
  secs.value = String(m.secs[m.idea]); said.textContent = `${m.secs[m.idea].toFixed(2)} s`;
  secs.setAttribute('aria-valuetext', `${m.secs[m.idea].toFixed(2)} seconds`);
  far.checked = m.far; far.disabled = m.idea === 2 || m.idea === 6;
  const at = m.piece;
  pick.value = String(at); prev.disabled = at === 0; next.disabled = at === places.length - 1;
  look.textContent = closer ? 'Step back' : 'Look closer';
  try { history.replaceState(null, '', `#${m.idea}-${m.secs[m.idea]}-${m.far ? 'far-' : ''}${places[at].id}`); } catch { /* the address is a convenience */ }
}
const go = (run: () => void) => { stopTiming(); if (closer) stepBack(); run(); show(); };
const choose = (n: number) => go(() => m.choose(n));
const pace = (to: number) => { m.secs[m.idea] = Math.min(3, Math.max(0.1, Math.round(to * 20) / 20)); show(); };

// ---------- a closer look ----------
async function lookAt(id: string): Promise<void> {
  if (closer) return stepBack();
  stopTiming(); closer = true; show();
  try { await hall.stepUp(id); if (closer) hint.innerHTML = '<span>Drag to turn it</span>'; } catch { closer = false; show(); }
}
function stepBack(): void { closer = false; hint.textContent = ''; hall.stepBack(); show(); }

// ---------- what a step took on this device ----------
const ms = (v: number) => `${Math.round(v)} ms`;
function arrived(t: Took): void {
  const longest = Math.max(0, ...t.frames);
  if (!timing) { took.textContent = `That step: ${(t.ms / 1000).toFixed(2)} s from the press, ${t.frames.length} frames, longest ${ms(longest)}.`; show(); return; }
  timing.all.push(t); timing.left--;
  took.textContent = `Timing: ${timing.all.length} of ${places.length - 1}`;
  if (timing.left > 0) window.setTimeout(() => { if (timing) { m.next(1); show(); } }, 350); else finish();
}
function finish(): void {
  const all = timing!.all, frames = all.flatMap((t) => t.frames).sort((a, b) => a - b), at = (k: number) => frames[Math.min(frames.length - 1, Math.floor(frames.length * k))], late = frames.filter((f) => f > 34).length;
  const mid = all.map((t) => t.ms).sort((a, b) => a - b)[all.length >> 1];
  const text = `Idea ${m.idea} at ${m.secs[m.idea].toFixed(2)} s${m.far ? ', far steps dissolve' : ''}, 69 steps on this device: usual step ${(mid / 1000).toFixed(2)} s, usual frame ${ms(at(0.5))}, longest frame ${ms(frames[frames.length - 1])}, ${late} of ${frames.length} frames over 34 ms, ${innerWidth} by ${innerHeight}.`;
  (window as unknown as { timed: unknown }).timed = { text, all };
  timing = undefined; time.textContent = 'Time all 69 steps'; took.textContent = text; show();
}
function stopTiming(): void { if (!timing) return; timing = undefined; time.textContent = 'Time all 69 steps'; took.textContent = ''; }

function wire(): void {
  el('ideas').addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-idea]'); if (b) choose(Number(b.dataset.idea)); });
  next.addEventListener('click', () => go(() => m.next(1)));
  prev.addEventListener('click', () => go(() => m.next(-1)));
  look.addEventListener('click', () => void lookAt(places[m.piece].id));
  pick.addEventListener('change', () => { const to = Number(pick.value); go(() => m.go(to)); });
  secs.addEventListener('input', () => pace(Number(secs.value)));
  far.addEventListener('change', () => { m.far = far.checked; show(); });
  time.addEventListener('click', () => {
    if (timing) return stopTiming();
    if (closer) stepBack();
    timing = { left: places.length - 1, all: [], back: m.piece }; time.textContent = 'Stop';
    took.textContent = 'Timing: 0 of 69';
    // the first piece first, and a moment for its model
    const first = timing;
    m.dry = false; if (m.piece !== 0) { const keep = m.onArrive; m.onArrive = () => { m.onArrive = keep; show(); window.setTimeout(() => { if (timing === first) m.next(1); }, 1200); }; m.go(0); } else m.next(1);
  });
  // the hall has keys of its own for some of these: here they are the demo's, wherever the focus is
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const field = e.target instanceof HTMLSelectElement, k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (field) return;
    const act = k >= '0' && k <= '6' && k.length === 1 ? () => choose(Number(k)) : ({
      n: () => next.click(), PageDown: () => next.click(), p: () => prev.click(), PageUp: () => prev.click(),
      l: () => look.click(), Escape: () => { if (closer) stepBack(); }, d: () => { if (!far.disabled) far.click(); },
      '[': () => pace(m.secs[m.idea] - 0.05), ']': () => pace(m.secs[m.idea] + 0.05),
    } as Record<string, () => void>)[k];
    if (act) { e.preventDefault(); e.stopPropagation(); if (!e.repeat || k === '[' || k === ']') act(); return; }
    if (k === '7' || k === '8' || k === '9') { e.stopPropagation(); return; }
    // a button that has the focus keeps its own keys, and an arrow pressed anywhere else walks
    if (e.target !== hall.canvas && !(e.target instanceof HTMLInputElement) && k.startsWith('Arrow') && !closer) hall.key(e, true);
  }, true);
  window.addEventListener('keyup', (e) => { if (e.target !== hall.canvas) hall.key(e, false); });
  window.addEventListener('blur', () => hall.letGo());
  const calm = () => { m.calm = still.matches; hall.options.calm = still.matches; hall.setPaused(still.matches); show(); };
  still.addEventListener('change', calm); calm();
  document.addEventListener('visibilitychange', () => { if (document.hidden) hall.stop(); else hall.start(); });
}

async function open(): Promise<void> {
  await Promise.all(['800 1em "Sofia Sans Extra Condensed Variable"', '700 1em "Sofia Sans Variable"', '500 1em "Sofia Sans Variable"', '16px "PT Mono"'].map((f) => document.fonts.load(f).catch(() => undefined)));
  const lite = matchMedia('(pointer: coarse)').matches || undefined;
  const got = await prepareHall({
    lights: true, start, calm: still.matches, fixed: false, lite, ...words, makers,
    signs: halls.map((h) => ({ no: h.id, name: h.name, ground: css(`--h${h.id}`), ink: h.id === 4 || h.id === 5 ? '#14171a' : '#ffffff' })),
    onWhere: () => { if (m && !m.moving && !timing) show(); },
    onOpen: (id) => void lookAt(id), onRelease: () => undefined, onTouch: () => undefined,
    onLook: (id) => void lookAt(id),
  }, view);
  if (!got) throw new Error('the hall did not come up');
  hall = got;
  hall.canvas.setAttribute('aria-label', 'The hall. Drag to look round.');
  hall.setFree(true);
  await hall.whole();
  hall.enter();
  hall.stands.stale = true;
  m = new Movement(hall, { lite: !!lite, ...words });
  m.onArrive = arrived; m.onGo = () => { if (!timing) show(); };
  if (asked) { m.secs[Number(asked[1])] = Math.min(3, Math.max(0.1, Number(asked[2]) || 1)); m.far = !!asked[3]; }
  m.choose(Math.min(6, Number(asked?.[1] ?? 0)));
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-idea]')) b.disabled = false;
  wire(); show();
  wait.hidden = true;
  Object.assign(window, { demo: { hall, m, measure: (list?: [number, number][]) => measure(hall, m, list), places, ideas } });
  document.body.dataset.ready = '1';
}
open().catch((err) => { console.error(err); wait.textContent = 'The hall did not start on this device. It needs a browser that can draw in 3D.'; });
