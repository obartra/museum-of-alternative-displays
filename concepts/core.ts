import '../src/styles/fonts.css';
import '../src/styles/tokens.css';
import './concepts.css';
import { halls, hallById } from '../src/data/halls';
import { inHall, pieceById, pieces } from '../src/data/pieces';
import { people } from '../src/data/people';
import { viewsOf } from '../src/data/views';
import { esc } from '../src/html';
import { langNow, offered, said, t, useLang, wanted, comma, type Lang } from '../src/i18n';
import { onTap } from '../src/bare';
import { turnPage } from '../src/dusk';
import * as plan from '../src/three/walk/plan';
import type { Stage } from '../src/three/stage';
import type { Look } from '../src/three/look';
import type { Gallery } from '../src/three/walk/gallery';
import { w, type Word } from './words';

export { halls, hallById, inHall, pieceById, pieces, esc, said, t, w, langNow, plan };
export const app = document.getElementById('app')!;
const root = document.documentElement;
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();
const params = new URLSearchParams(location.search);
if (params.has('rtl')) root.dir = 'rtl';

// ---------- places: every screen has an address, so the back button of a phone always works ----------
/**
 * A step that stays on the screen: a close-up, or the next object of the hall. It takes one place in the history, so that
 * the back key of a phone undoes it. `undo` is told, and says whether that was all there was to do.
 */
const undos: { undo: () => void; soft: boolean }[] = [];
let after: (() => void) | undefined;
export const step = (undo: () => void, to?: string): void => { undos.push({ undo, soft: to === undefined }); history.pushState({}, '', to === undefined ? location.hash : `#/${to}`); };
export const unstep = (): void => { if (undos.length) history.back(); };
/** Going on from a close-up: its places in the history are given back first, so that no press of the back key does nothing. */
export const settled = (then: () => void): void => {
  let n = 0;
  while (undos.at(-1)?.soft) { undos.pop(); n++; }
  if (n) { after = then; history.go(-n); } else then();
};
export const go = (to: string): void => settled(() => { if (location.hash === `#/${to}`) draw(); else { going = true; location.hash = `/${to}`; } });
/** A browser says popstate for a link as well: this one was ours. */
let going = false;
type Draw = (path: string[]) => void;
let paint: Draw = () => {};
let leaving: (() => void)[] = [];
/** Something to put away when this screen goes. */
export const onLeave = (fn: () => void): void => { leaving.push(fn); };
function draw(): void {
  for (const fn of leaving) fn();
  leaving = []; undos.length = 0;
  big();
  paint(location.hash.replace(/^#\/?/, '').split('/').filter(Boolean));
  measureDock();
  window.scrollTo(0, 0);
}

// ---------- day and night ----------
let day = true;
try { day = localStorage.getItem('lights') !== 'off'; } catch { /* storage is optional */ }
root.dataset.lights = day ? 'on' : 'off';
export const isDay = (): boolean => day;
const lightFns = new Set<(on: boolean) => void>();
export const onLight = (fn: (on: boolean) => void): void => { lightFns.add(fn); onLeave(() => lightFns.delete(fn)); };
export const toTop = (): void => { if (window.scrollY > 40) window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); };
export function setDay(on: boolean): void {
  toTop();
  day = on;
  turnPage(on, calm, () => undefined);
  try { localStorage.setItem('lights', on ? 'on' : 'off'); } catch { /* fine */ }
  for (const fn of lightFns) fn(on);
}
export const poster = (id: string, size: 380 | 760 = 760, on = day): string => `./posters/${id}-${on ? 'day' : 'night'}-${size}.webp`;

// ---------- drawing ----------
const P: Record<string, string> = {
  turn: '<path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6"/><path d="M18 2v5h-5M6 22v-5h5"/>',
  closer: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/>',
  away: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7.5 10.5h6"/>',
  dark: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  light: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/>',
  next: '<path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"/>',
  back: '<path d="M20 12H5M11 5.5L4.5 12l6.5 6.5"/>',
  menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
  close: '<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>',
  find: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  walk: '<circle cx="13" cy="4" r="1.8"/><path d="M12.5 8l-3 5 3.5 2.5 1 6M9.5 13l-1.5 4-3 4M12.5 8l3 3.5 3 .5M12.5 8L8 9.5 6.5 13"/>',
  halls: '<path d="M4 21V9l8-6 8 6v12M9 21v-7h6v7"/>',
  lang: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  start: '<path d="M3 11.5L12 4l9 7.5M6 9.5V20h12V9.5"/>',
  about: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/>',
};
export const icon = (name: string): string => `<svg class="ic${/next|back/.test(name) ? ' ic--way' : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${P[name]}</svg>`;
export interface Key { act: string; icon?: string; word: string; go?: boolean; pic?: string }
const keyHtml = (k: Key) => `<button type="button" class="key${k.go ? ' key--go' : ''}${k.pic ? ' key--pic' : ''}" data-act="${k.act}">${k.pic ? `<img src="${k.pic}" alt="" width="190" height="120">` : k.icon ? icon(k.icon) : ''}<span>${esc(k.word)}</span></button>`;
/** The one row of keys. It is at the foot of every screen, and the way back is always the first of them. */
export const dock = (keys: Key[]): string => `<nav class="dock" aria-label="${esc(t('site.name'))}">${keys.map(keyHtml).join('')}</nav>`;
export const setKey = (act: string, word: string, ic?: string, pic?: string): void => {
  const b = app.querySelector<HTMLElement>(`[data-act="${act}"]`);
  if (!b) return;
  b.querySelector('span')!.textContent = word;
  if (ic) b.querySelector('svg')?.replaceWith(document.createRange().createContextualFragment(icon(ic)));
  if (pic) b.querySelector('img')!.src = pic;
};
export const lightKey = (): Key => ({ act: 'light', icon: day ? 'dark' : 'light', word: w(day ? 'dark' : 'light') });
export function screen(cls: string, inner: string, keys: Key[], hall?: number): void {
  app.className = `scr scr--${cls}`;
  if (hall) app.dataset.hall = String(hall); else delete app.dataset.hall;
  app.innerHTML = inner;
  const row = document.createRange().createContextualFragment(dock(keys)), words = app.querySelector('.words, .hold');
  if (cls === 'object' && words) words.before(row); else app.append(row);
}
/** What each key does on this screen. */
export function acts(map: Record<string, () => void>): void {
  const fn = (e: Event) => { const el = (e.target as Element).closest<HTMLElement>('[data-act]'); if (el && map[el.dataset.act!]) map[el.dataset.act!](); };
  app.addEventListener('click', fn);
  onLeave(() => app.removeEventListener('click', fn));
}
export const plateHtml = (id: string): string => {
  const p = pieceById(id)!, x = said.piece(p);
  return `<h1 class="plate"><span class="plate__name">${esc(x.name)}</span><span class="plate__sub">${esc(x.yearText ?? String(p.year))}</span></h1>`;
};
export const nextOf = (id: string): string => pieces[(pieces.findIndex((p) => p.id === id) + 1) % pieces.length].id;
/** The words of a piece: read by going on down the page. Who made it and the sources are on a page of their own. */
export const wordsHtml = (id: string): string => {
  const x = said.piece(pieceById(id)!);
  return `<div class="words"><p class="lead">${esc(x.lead)}</p><p>${esc(x.look)}</p>${x.how.map((p) => `<p>${esc(p)}</p>`).join('')}
<h2>${esc(t('piece.good'))}</h2><ul>${x.good.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><h2>${esc(t('piece.bad'))}</h2><ul>${x.bad.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
<button type="button" class="key key--row" data-act="more"><span>${esc(w('more'))}</span></button></div>`;
};

// ---------- pages that all three share: finding, languages, halls, about ----------
const plain = (s: string) => s.toLowerCase().normalize('NFKD').replace(/\p{M}+/gu, '').replace(/[^\p{L}\p{N}]+/gu, '');
export const rowHtml = (id: string): string => `<button type="button" class="row" data-piece="${id}"><img src="${poster(id, 380, true)}" alt="" width="380" height="380" loading="lazy" decoding="async"><span>${esc(said.piece(pieceById(id)!).name)}</span></button>`;
export const onRows = (attr: 'piece' | 'lang' | 'hall', fn: (v: string) => void): void => {
  const f = (e: Event) => { const el = (e.target as Element).closest<HTMLElement>(`[data-${attr}].row`); if (el) fn(el.dataset[attr]!); };
  app.addEventListener('click', f); onLeave(() => app.removeEventListener('click', f));
};
/** What was looked for is still there when the visitor comes back from an object, and gone once the page was closed. */
let sought = '';
export function findPage(back: Key, onBack: () => void, open: (id: string) => void): void {
  screen('list', `<h1 class="head">${esc(w('find'))}</h1><input class="find" type="search" aria-label="${esc(w('type'))}" placeholder="${esc(w('type'))}" autocomplete="off" enterkeyhint="search"><div class="rows" id="rows"></div><p class="none" role="status"></p>`, [back]);
  const box = app.querySelector<HTMLInputElement>('.find')!, rows = document.getElementById('rows')!, none = app.querySelector('.none')!;
  const show = () => {
    const q = plain(box.value);
    const hit = pieces.filter((p) => { const x = said.piece(p); return [x.name, x.aka ?? '', p.name, p.aka ?? '', p.id].some((s) => plain(s).includes(q)); });
    rows.innerHTML = hit.map((p) => rowHtml(p.id)).join('');
    none.textContent = hit.length ? '' : w('none');
  };
  box.value = sought;
  box.addEventListener('input', () => { sought = box.value; show(); }); show();
  // with a keyboard the visitor can type at once. On a phone the letters would come up over the pictures
  if (matchMedia('(hover: hover)').matches) setTimeout(() => box.focus(), 0);
  acts({ [back.act]: () => { sought = ''; onBack(); } }); onRows('piece', open);
}
export function langPage(back: Key, done: () => void): void {
  screen('list', `<h1 class="head">${esc(w('lang'))}</h1><div class="rows rows--lang">${offered().map((l) => `<button type="button" class="row" data-lang="${l.code}" lang="${l.tag}"${l.code === langNow().code ? ' aria-current="true"' : ''}><span>${esc(l.name)}</span></button>`).join('')}</div>`, [back]);
  acts({ [back.act]: done });
  onRows('lang', (code) => { void useLang(code as Lang, { keep: true }).then(done); });
}
export function hallsPage(back: Key, onBack: () => void, open: (n: number) => void): void {
  screen('list', `<h1 class="head">${esc(w('halls'))}</h1><div class="rows">${halls.map((h) => `<button type="button" class="row row--hall" data-hall="${h.id}"><b>${h.id}</b><span>${esc(said.hall(h).name)}</span></button>`).join('')}</div>`, [back]);
  acts({ [back.act]: onBack }); onRows('hall', (n) => open(Number(n)));
}
export function aboutPage(back: Key, onBack: () => void): void {
  screen('text', `<h1 class="head">${esc(t('site.name'))}</h1><div class="words"><p class="lead">${esc(w('hello'))}</p><p>${esc(t('entrance.intro'))}</p><p>${esc(t('entrance.room.1'))}</p><p>${esc(t('entrance.room.2'))}</p><p>Os Bartra</p></div>`, [back]);
  acts({ [back.act]: onBack });
}
export function morePage(id: string, back: Key, onBack: () => void): void {
  const p = pieceById(id)!, c = people[id], told = c ? said.credit(id, c) : undefined;
  screen('text', `${plateHtml(id)}<div class="words">${c && told ? `<h2>${esc(t('piece.people'))}</h2>${c.people.map((e, k) => `<p><b>${esc(e.who.join(comma()))}</b><br>${esc(told.did[k])}</p>`).join('')}` : ''}<h2>${esc(t('piece.sources'))}</h2>${p.sources.map((s) => `<a class="src" href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a>`).join('')}</div>`, [back], p.hall);
  acts({ [back.act]: onBack });
}

// ---------- an object: it can be touched, looked into, and seen in the dark ----------
export interface Handle { touch(): void; closer(): void; further(): void; readonly near: boolean; key(e: KeyboardEvent): void }
/**
 * The one way an object is handled, on a stand of its own or in the hall. `half`: a touch shows the other side.
 * Otherwise a touch turns it a quarter. Up close a touch goes to the next of the object's own places to look from.
 */
export function handle(id: string, look: () => Look | undefined, half: boolean, told: (s: { chip: string; near: boolean; say: string }) => void): Handle {
  const views = viewsOf(id).map((v) => ({ ...v, ...said.view(id, v) })).sort((a, b) => Number(a.kind !== 'detail') - Number(b.kind !== 'detail'));
  let at = -1, back = false, raf = 0, dimmed = false, side = 1;
  onLeave(() => { cancelAnimationFrame(raf); if (dimmed) setDay(true); });
  // the arrow keys turn it from anywhere on the page. Up and down go on scrolling, unless the object's own key has the focus
  const arrows = (e: KeyboardEvent) => { if (/^Arrow(Left|Right)$/.test(e.key) && !(e.target as Element).closest('input, .chip') && !e.altKey) { e.preventDefault(); toTop(); look()?.nudge(e.key === 'ArrowLeft' ? -12 : 12, 0); } };
  document.addEventListener('keydown', arrows); onLeave(() => document.removeEventListener('keydown', arrows));
  const tell = () => told({ chip: at >= 0 ? w('another') : half ? w(back ? 'front' : 'back') : w('turn'), near: at >= 0, say: at >= 0 ? views[at].hint ?? '' : '' });
  const turn = (deg: number, ms: number) => {
    cancelAnimationFrame(raf);
    if (calm) { look()?.nudge(deg, 0); return; }
    let t0 = 0, done = 0;
    const step = (now: number) => {
      t0 ||= now;
      const k = Math.min(1, (now - t0) / ms), to = deg * (k * k * (3 - 2 * k));
      look()?.nudge(to - done, 0); done = to;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const lightFor = (dark: boolean) => { if (dark && day) { setDay(false); dimmed = true; } else if (!dark && dimmed) { dimmed = false; if (!day) setDay(true); } };
  const show = (n: number) => {
    const l = look(); if (!l) return;
    at = n;
    if (n < 0) { l.goHome(); back = false; lightFor(false); } else {
      l.goView(views[n].id, views[n].kind === 'detail');
      // the close-ups were composed for a wide picture. On a tall one stand a little further back, so that what is shown can be told
      if (views[n].kind === 'detail' && l.camera.aspect < 0.95) l.nudge(0, 0, Math.min(1.45, 1 / l.camera.aspect));
      lightFor(!!views[n].dark);
    }
    tell();
  };
  tell();
  return {
    get near() { return at >= 0; },
    touch() {
      if (!look()) return;
      toTop();
      if (at >= 0) { if (views.length > 1) show((at + 1) % views.length); else { turn(22 * side, 700); side = -side; } return; }
      if (half) { back = !back; turn(180, 1300); tell(); } else turn(90, 800);
    },
    closer() { toTop(); if (at >= 0) unstep(); else { step(() => show(-1)); show(0); } },
    further() { if (at >= 0) show((at + 1) % views.length); else { step(() => show(-1)); show(0); } },
    key(e) {
      const k: Record<string, [number, number]> = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] };
      if (k[e.key]) { e.preventDefault(); look()?.nudge(k[e.key][0], k[e.key][1]); }
    },
  };
}
const chipHtml = `<button type="button" class="chip" data-chip>${icon('turn')}<span></span></button>`;
const hallColour = (n: number) => css(`--h${n}`);

/** An object on a stand of its own. The still picture is there at once, and the live one takes its place by itself. */
export const objectHtml = (id: string): string => `<div class="view"><img class="view__still" src="${poster(id)}" alt="">${chipHtml}</div><p class="view__say" aria-live="polite"></p>`;
let stage: Stage | undefined, hallNow: Gallery | undefined;
(window as unknown as Record<string, unknown>).museumState = () => {
  const l = app.querySelector('.view--hall') ? hallNow?.look : stage?.look, c = l?.camera.position, o = l?.target;
  return { at: location.hash, day, lang: langNow().code, chip: app.querySelector('.chip')?.textContent, keys: [...app.querySelectorAll('.dock .key')].map((x) => x.textContent), title: app.querySelector('h1, .where, .lead')?.textContent, hallPiece: hallNow?.where.piece, upTo: hallNow?.closeTo, view: l?.inView ?? null, az: c && o ? Math.round((Math.atan2(c.x - o.x, c.z - o.z) * 180) / Math.PI) : null };
};
export function runObject(id: string, half: boolean, onNear: (near: boolean) => void): Handle {
  const box = app.querySelector<HTMLElement>('.view')!, still = box.querySelector<HTMLImageElement>('.view__still')!, say = app.querySelector('.view__say')!, chip = box.querySelector<HTMLButtonElement>('.chip')!;
  let live = false, alive = true, owed: (() => void) | undefined;
  const h = handle(id, () => (live ? stage?.look : undefined), half, (s) => { chip.querySelector('span')!.textContent = s.chip; say.textContent = s.say; box.classList.toggle('is-near', s.near); onNear(s.near); });
  const asked = (fn: () => void) => { if (live) fn(); else owed = fn; };
  const touch = () => asked(() => h.touch());
  chip.addEventListener('click', (e) => { e.stopPropagation(); touch(); });
  chip.addEventListener('keydown', (e) => h.key(e));
  const untap = onTap(box, (e) => { if (!(e.target as Element).closest('button')) touch(); });
  const vis = () => { if (!live) return; if (document.hidden) stage!.stop(); else stage!.start(); };
  document.addEventListener('visibilitychange', vis);
  onLight((on) => { if (live) stage!.setLights(on, calm); else still.src = poster(id); });
  onLeave(() => { alive = false; untap(); document.removeEventListener('visibilitychange', vis); if (live) stage!.rest(); live = false; });
  root.dataset.busy = '1';
  void (async () => {
    try {
      const [{ stageOf, builders }] = await Promise.all([import('../src/three/runtime'), document.fonts.load('16px "PT Mono"').catch(() => undefined)]);
      if (!alive) return;
      stage = stageOf(); stage.attach(box);
      const cv = stage.renderer.domElement; cv.tabIndex = -1; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', said.piece(pieceById(id)!).name);
      const p = pieceById(id)!;
      stage.setPiece(id, builders[id], hallColour(p.hall), p.hall); stage.setLights(day, true);
      await Promise.all([stage.warm(), stage.whole()]);
      if (!alive) { return; }
      stage.setLights(day, true);
      live = true; vis();
      requestAnimationFrame(() => { if (!alive) return; cv.classList.add('is-live'); setTimeout(() => { if (alive) still.hidden = true; delete root.dataset.busy; }, 420); });
      owed?.();
    } catch (err) { console.error(err); delete root.dataset.busy; chip.hidden = true; }
  })();
  return { touch, closer: () => asked(() => h.closer()), further: () => asked(() => h.further()), key: h.key, get near() { return h.near; } };
}

// ---------- the building ----------
export const hallPic = (): string => `./walk-${day ? 'day' : 'night'}-1600.webp`;
export const hallHtml = (): string => `<div class="view view--hall"><img class="view__still" src="${hallPic()}" alt="">${chipHtml}</div><p class="view__say" aria-live="polite"></p>`;
export interface Building { gallery(): Gallery | undefined; here(): string; next(place: string, leave?: () => void): void; chip(word: string): void; say(text: string): void }
/** `touched`: the object in front of the visitor was touched. */
export function runHall(start: string, o: { touched: (id: string) => void; where: (id: string | undefined, hall: number) => void; chip: Word; onReady?: () => void }): Building {
  const box = app.querySelector<HTMLElement>('.view')!, still = box.querySelector<HTMLImageElement>('.view__still')!, chip = box.querySelector<HTMLButtonElement>('.chip')!, say = app.querySelector('.view__say')!;
  let g: Gallery | undefined, alive = true, here = start, bound = start, owed = '';
  const name = (id: string) => said.piece(pieceById(id)!).name;
  chip.querySelector('span')!.textContent = w(o.chip);
  chip.addEventListener('click', () => { if (g) o.touched(here); });
  root.dataset.busy = '1';
  onLight((on) => { g?.setLights(on); if (!still.hidden) still.src = hallPic(); });
  const vis = () => { if (document.hidden) g?.stop(); else g?.start(); };
  document.addEventListener('visibilitychange', vis);
  onLeave(() => { alive = false; document.removeEventListener('visibilitychange', vis); g?.rest(); g = undefined; });
  void (async () => {
    try {
      const { openGallery } = await import('../src/three/walk/gallery');
      if (!alive) return;
      const makers = Object.fromEntries(pieces.map((p) => { const who = people[p.id]?.people.find((e) => !e.aside)?.who ?? [], y: string = said.piece(p).yearText ?? String(p.year); return [p.id, [who.length > 3 ? `${who.slice(0, 2).join(comma())} +${who.length - 2}` : who.join(comma()), y].filter(Boolean).join(comma())]; }));
      g = openGallery({
        lights: day, start, lite: true, calm, fixed: false, display: css('--display'), text: css('--text'),
        signs: halls.map((h) => ({ no: h.id, name: said.hall(h).name, ground: hallColour(h.id), ink: h.id === 4 || h.id === 5 ? '#14171a' : '#ffffff' })),
        names: Object.fromEntries(pieces.map((p) => [p.id, name(p.id)])), makers,
        onWhere: (at) => { if (at.piece) here = at.piece; o.where(at.piece, at.hall); },
        onOpen: (id) => o.touched(id), onRelease: () => undefined, onTouch: () => undefined, onLook: (id) => o.touched(id),
      });
      hallNow = g; g.attach(box); g.canvas.tabIndex = -1; g.canvas.setAttribute('role', 'img'); g.canvas.setAttribute('aria-label', t('walk.canvas'));
      await g.warm(); if (!alive) return;
      vis(); await g.whole(); if (!alive) return;
      const cv = g.canvas;
      requestAnimationFrame(() => { cv.classList.add('is-live'); setTimeout(() => { still.hidden = true; delete root.dataset.busy; }, 450); });
      o.where(g.where.piece, g.where.hall);
      if (owed) g.goPiece(owed);
      o.onReady?.();
    } catch (err) { console.error(err); delete root.dataset.busy; chip.hidden = true; }
  })();
  return { gallery: () => g, here: () => here, next: (place, leave) => settled(() => {
    leave?.(); toTop();
    if (!g?.gliding) bound = here;
    const was = bound, to = bound = nextOf(was);
    step(() => { leave?.(); bound = was; g?.goPiece(was); }, `${place}/${to}`);
    if (g) g.goPiece(to); else owed = to;
  }), chip: (s) => { chip.querySelector('span')!.textContent = s; }, say: (s) => { say.textContent = s; } };
}

/** Text as large as this leaves a phone fifteen letters wide. Counted from the letters, so that it holds for a browser set to large text as well. */
const big = () => root.classList.toggle('is-big', innerWidth / parseFloat(getComputedStyle(root).fontSize) < 15);
const measureDock = () => { const d = app.querySelector<HTMLElement>('.dock'); if (d) app.style.setProperty('--dock', `${d.offsetHeight}px`); };

export async function begin(fn: Draw): Promise<void> {
  paint = fn;
  await useLang(wanted());
  document.title = t('site.name');
  addEventListener('resize', () => { big(); measureDock(); });
  void document.fonts.ready.then(measureDock);
  let undone = false;
  window.addEventListener('popstate', () => {
    if (going) { going = false; return; }
    if (after) { const f = after; after = undefined; f(); return; }
    const u = undos.pop(); undone = !!u; u?.undo(); setTimeout(() => { undone = false; }, 30);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && undos.at(-1)?.soft) unstep(); });
  window.addEventListener('hashchange', () => { if (undone) return; draw(); if (document.activeElement?.closest('input')) return; const h = app.querySelector<HTMLElement>('h1, .where'); h?.setAttribute('tabindex', '-1'); h?.focus({ preventScroll: true }); });
  draw();
}
