import { brief } from './brief';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/hall.css';
import { en } from './i18n/en';
import { halls, hallById } from './data/halls';
import { inHall, inv, pieceById, pieces } from './data/pieces';
import { NEED_LABEL, PRINCIPLE_LABEL, STATUS_LABEL, type Need, type Piece, type Principle, type SourceKind, type Status } from './data/schema';
import { esc } from './html';
import { byName, comma, count, langNow, rich, said, standIn, t, tx, useLang, wanted } from './i18n';
import { langMenu, wireLangMenu } from './langmenu';
import { dock, measure, type Key } from './dock';
import { facts } from './data/facts';
import { helped } from './data/helped';
import { exhibitAt, weekAt, weeklyFacts } from './data/week';
import { sounds } from './data/sounds';
import { soundSection, wireSounds } from './sound';
import { people, type Entry } from './data/people';
import { portraits } from './data/portraits';
import { personByName, personBySlug, persons } from './data/persons';
import { trailById, trails, type Trail } from './data/trails';
import { tourById, tourStops, type Tour } from './data/tours';
import { visit } from './data/visit';
import { findKept, greet, hush, justAsked, keepTrail, preview, resumed, spokenMinutes, tourAt, tourName, tourPageHtml, toursNow } from './tour';
import { classVisit, goTo, langOfAddress, leaveAsSent, pictureAddress, link, nameNow, settle, typedPath, wirePlaces } from './place';
import { viewsOf } from './data/views';
import { archiveCount, archiveSection, creditsList, wireArchive } from './archive';
import { elsewhereItem, lifeOf, portraitCredit, portraitEmail, sourceItems } from './profile';
import { appFoot, appHtml, wireApp } from './app';
import { keepHtml, showKeep, wireKeep } from './keep';
import { AUTHOR, LICENCE, REPO } from './site';
import { markSvg } from './mark';
import { FILTER, LEFT, LIGHTS, RESET, RIGHT, SEARCH, WALK } from './icons';
import { keyTaken } from './hands';
import { turnPage } from './dusk';
import { calm as lowPower, setCalm } from './beyond';
import { shared } from './three/shared';
import { openStand, standHtml } from './stand';
import { named as keyed } from './near';

/** Studies for the room a piece is shown in. The original hall, and three colder ones to choose between. */

const app = document.getElementById('app')!;
const root = document.documentElement;
/** The name of a page for the browser tab. */
const titled = (page: string) => t('title.page', { page, site: t('site.name') });
/**
 * The sentence a search engine or a chat shows under the name of a page. A page says its own before it is drawn:
 * the lead of a piece, the introduction of a hall. A page that says nothing gets the sentence of the museum.
 */
let saying = '';
const says = (text: string): void => { saying = text; };
/** The models draw a typed line on a few of their screens. That face is fetched with them, and no page waits for it. */
const typed = () => document.fonts.load('16px "PT Mono"').catch(() => undefined);
const three = () => Promise.all([import('./three/runtime'), typed()]).then(([runtime]) => runtime);
const hallColour = (n: number) => getComputedStyle(root).getPropertyValue(`--h${n}`).trim();

// ---------- daylight: one switch for the whole building, day or night ----------
/** Whether the sky may take its time. Whoever asked for less motion, or for a page that spares the battery, gets the other light at once. */
const unhurried = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && !lowPower();
let lightsOn = true;
try { lightsOn = localStorage.getItem('lights') !== 'off'; } catch { /* storage is optional */ }
const lightListeners = new Set<(on: boolean, remember: boolean) => void>();
/** The still pictures on the page, which go over to their other light with the sky: see further down. */
let relight: (on: boolean, slowly: boolean) => void = () => undefined, rest: () => void = () => undefined;
let preferredLights = lightsOn;
function setLights(on: boolean, remember = true): void {
  lightsOn = on;
  const slowly = unhurried() && !document.hidden;
  relight(on, slowly);
  turnPage(on, !slowly, () => rest());
  if (remember) {
    preferredLights = on;
    try { localStorage.setItem('lights', on ? 'on' : 'off'); } catch { /* fine */ }
  }
  for (const sw of document.querySelectorAll<HTMLElement>('[data-lights-switch]')) sw.setAttribute('aria-checked', String(on));
  for (const fn of lightListeners) fn(on, remember);
}
// a place to look from that is meant to be seen in the dark asks for the daylight off, from here or from the walk
document.addEventListener('museum:lights', (e) => setLights((e as CustomEvent<boolean>).detail));
const switchHtml = () => `<button type="button" class="switch" role="switch" aria-checked="${lightsOn}" data-lights-switch><span class="switch__track" aria-hidden="true">${LIGHTS}<span class="switch__knob"></span></span><span>${tx('switch.daylight')}</span></button>`;
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('[data-lights-switch]')) setLights(!lightsOn);
  // a link into a guided tour, followed in this window: the guide may begin, since only a click lets a page start a voice
  const into = t.closest<HTMLAnchorElement>('a[href*="#tour-"]');
  if (into && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) greet(into.hash);
  // the skip link moves the keyboard and leaves the address alone
  if (t.closest('a.skip')) {
    e.preventDefault();
    const main = document.getElementById('main');
    if (main?.hasAttribute('data-plain')) main.style.visibility = 'visible';
    main?.focus();
  }
});

// ---------- low power: no room behind the page, and a model waits to be asked for ----------
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('[data-calm]')) return;
  setCalm(!lowPower());
  // what is running was started under the other setting: begin the page again
  location.reload();
});

// ---------- the keys, listed for whoever has a keyboard ----------
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('[data-keys]')) return;
  const opener = e.target as HTMLElement, box = document.createElement('dialog');
  const row = (keys: string[], what: string) => `<div><dt>${keys.map((k) => `<kbd>${esc(k)}</kbd>`).join(' ')}</dt><dd>${what}</dd></div>`;
  box.className = 'keys';
  box.setAttribute('aria-labelledby', 'keys-h');
  box.innerHTML = `<div class="keys__head"><h2 class="h-sec" id="keys-h">${tx('keys.title')}</h2><button type="button" class="btn" autofocus>${tx('stage.close')}</button></div>
<h3>${tx('keys.anywhere')}</h3><dl>${row(['P', 'N'], tx('keys.step'))}${row(['Tab'], tx('keys.tab'))}${row(['Esc'], tx('keys.esc'))}</dl>
<h3>${tx('keys.model')}</h3><dl>${row(['\u2190', '\u2192', '\u2191', '\u2193'], tx('keys.turn'))}${row(['+', '-'], tx('keys.zoom'))}${row(['R'], tx('stage.home'))}${row(['1', '2', '3'], tx('keys.views'))}${row(['D'], tx('switch.daylight'))}${row(['G'], tx('stage.stereo'))}${row(['F'], tx('keys.full'))}</dl>`;
  document.body.append(box);
  box.addEventListener('click', (ev) => { if (ev.target === box || (ev.target as HTMLElement).closest('button')) box.close(); });
  box.addEventListener('close', () => { box.remove(); opener.focus(); });
  box.showModal();
});

// ---------- the one live 3D stage, kept between pieces ----------
let leave: (() => void) | null = null;

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const waitsForInput = () => lowPower() ||
  !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const breathe = () => new Promise<void>((done) => setTimeout(done, 0));
/**
 * Whether this browser can put a piece in the visitor's own room. It asks the browser only: the code that does
 * the work is fetched when the button is pressed. iPhones have no such room view in their browsers and are not offered it.
 */
let roomReady: Promise<boolean> | undefined;
function canShowInRoom(): Promise<boolean> {
  roomReady ??= (async () => {
    const xr = (navigator as Navigator & { xr?: { isSessionSupported(mode: string): Promise<boolean> } }).xr;
    try { return !!xr && (await xr.isSessionSupported('immersive-ar')); } catch { return false; }
  })();
  return roomReady;
}

/**
 * Whether to start a model without being asked. Not when the browser would draw it in software, which is slow enough
 * to freeze a page, not when the visitor has asked to save data, in low power or with reduced motion. `?gl=force` and `?gl=off` in the
 * address override it.
 */
let hardware: boolean | undefined;
function wants3d(): boolean {
  const asked = new URLSearchParams(location.search).get('gl');
  if (asked === 'force' || asked === 'off') return asked === 'force';
  if (waitsForInput()) return false;
  if (hardware === undefined) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
      // some browsers hand over a software renderer without calling it a caveat: ask it for its name as well
      const info = gl?.getExtension('WEBGL_debug_renderer_info');
      const name = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
      hardware = !!gl && !/swiftshader|llvmpipe|software|basic render/i.test(name);
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch { hardware = false; }
  }
  return hardware;
}

const stillPhoto = (attrs: string) => `<img class="beyond beyond--still is-on" alt="" ${attrs} decoding="async">`;

/** Links in small print are taken out of a list where they would stand too close to be pressed. The full credit, with its links, is one page on. */
const unlinked = (html: string): string => html.replace(/<a\b[^>]*>|<\/a>/g, '');
/** The key that leads out: always the first at the foot of the screen, and always to the door. */
const wayOut = (): Key => ({ act: 'out', icon: 'back', word: t('m.out'), href: link('') });
/**
 * A screen of the hall: no header and no footer, and the row of keys at its foot.
 */
function screen(inner: string, hall?: number, keys: Key[] = [wayOut()], cls = 'm-page'): void {
  app.innerHTML = `<main id="main" class="${cls}" tabindex="-1"${hall ? ` data-hall="${hall}"` : ''}>${inner}</main>${keys.length ? dock(keys) : ''}`;
  measure();
  document.querySelector('meta[name="description"]')?.setAttribute('content', saying || t('site.description'));
  saying = '';
}
function shell(inner: string, hall?: number, current?: string): void {
  const tab = (n: number) => {
    const label = tx('nav.hall', { n, name: said.hall(hallById(n)).name });
    return `<a href="${link(`hall-${n}`)}" data-hall="${n}" title="${label}" aria-label="${label}"${hall === n ? ' aria-current="true"' : ''}>${n}</a>`;
  };
  const menu = langMenu();
  // behind a page with no model of its own, the hall as a still picture, as faint and as out of focus as the room
  // that a piece's stage draws behind its page. Not in low power, and not for a visitor saving data
  const still = !/id="(stage|walk)"/.test(inner) && !lowPower() && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  // At the entrance share the hero's selected file. Elsewhere only the small backdrop is needed.
  const backdrop = current === 'entrance' ? entrancePhoto(highlight()) : `src="${room(600)}"`;
  app.innerHTML = `${still ? stillPhoto(backdrop) : ''}
<header class="top">
  <a class="top__name" href="${link('')}">${markSvg('top__mark')}<span>${tx('site.name')}</span></a>
  <div class="top__tools">${menu}${switchHtml()}</div>
  <nav class="tabs" aria-label="${tx('nav.halls')}">${halls.map((x) => tab(x.id)).join('')}<a class="tabs__word" href="${link('index')}"${current === 'depot' ? ' aria-current="true"' : ''}>${SEARCH}${tx('nav.depot')}</a><a class="tabs__word tabs__about" href="${link('people')}"${current === 'people' ? ' aria-current="true"' : ''}>${tx('nav.people')}</a><a class="tabs__word tabs__about" href="${link('about')}"${current === 'about' ? ' aria-current="true"' : ''}>${tx('nav.about')}</a></nav>
</header>
<main id="main" class="frame" tabindex="-1"${hall ? ` data-hall="${hall}"` : ''}>${inner}
<footer class="foot"><a href="${link('teach')}" data-reload>${tx('teach.nav')}</a><a href="${link('people')}">${tx('nav.people')}</a><a href="${link('about')}">${tx('foot.sourced')}</a><a href="${REPO}/issues">${tx('foot.repo')}</a><button type="button" class="foot__keys" data-keys>${tx('keys.title')}</button><button type="button" class="foot__calm" data-calm aria-pressed="${lowPower()}" title="${tx('foot.calm.says')}">${tx('foot.calm')}</button>${current === 'about' ? '' : appFoot()}</footer>
</main>`;
  measure();
  document.querySelector('meta[name="description"]')?.setAttribute('content', saying || t('site.description'));
  saying = '';
}

const chip = (s: Status) => `<span class="chip chip--${s}">${esc(said.status(s))}</span>`;
/** The date of a piece as a list shows it: its year, or for a piece from before 1500 the words its label gives, since such a year is only kept for sorting. */
const yearOf = (p: Piece) => esc(p.year < 1500 ? said.piece(p).yearText ?? String(p.year) : String(p.year));

// ---------- entrance ----------
// Keep a visitor's choice across Back and language changes, but start each new week
// at the same piece worldwide. A full cycle in either direction comes back to this week.
let week = weekAt(Date.now()), featured = week;
const highlight = (offset = 0) => pieceById(exhibitAt(featured + offset))!;
const entrancePhoto = (p: Piece) => p.id === 'nixie-tube'
  ? `src="${room(1200)}" srcset="${roomSet()}" sizes="${ROOM_SIZES}"`
  : `data-poster="${p.id}" src="${poster(p.id, 760)}" srcset="${posterSet(p.id)}" sizes="${ROOM_SIZES}"`;

function showcase(): string {
  const p = highlight(), name = said.piece(p).name, chosen = p.id === exhibitAt(week);
  const image = p.id === 'nixie-tube'
    ? `data-room width="1200" height="800" alt="${tx('entrance.room.alt')}"`
    : 'width="760" height="760" alt=""';
  return `<a class="showcase__link" href="${link(`piece-${p.id}`)}" data-hall="${p.hall}">
    <img ${image} ${entrancePhoto(p)} fetchpriority="high" decoding="async">
    ${chosen ? `<span class="showcase__badge">${tx('entrance.week')}</span>` : ''}
    <span class="showcase__label">
      <span class="showcase__meta"><b>${tx('tile.no', { no: inv(p) })}</b> ${yearOf(p)}</span>
      <strong>${esc(name)} ${RIGHT}</strong>
      <span class="showcase__fact"${standIn.weekly(p.id)}>${esc(said.weekly(p.id) ?? weeklyFacts[p.id])}</span>
    </span>
  </a>`;
}

function entrance(): void {
  const now = weekAt(Date.now());
  if (now !== week) featured = week = now;
  document.title = t('site.title');
  const cell = (ch: string, cls = '') => `<span class="flap ${cls}" data-ch="${esc(ch)}">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`;
  const word = (text: string, n: number) => [...text.toLocaleUpperCase(langNow().tag).padEnd(n, ' ')].slice(0, n).map((c) => cell(c)).join('');
  // a row is as long as the longest hall name in the language in use, and never shorter than the English board
  const wide = Math.max(14, ...halls.map((x) => [...said.hall(x).name].length));
  const rows = halls.map((x) => {
    const n = inHall(x.id).length, name = said.hall(x).name;
    return `<a class="board__row" href="${link(`hall-${x.id}`)}" data-hall="${x.id}"><span class="vh">${tx('board.row', { n: x.id, name, count: count('count.pieces', n) })}</span><span aria-hidden="true" style="display:contents">${cell(String(x.id), 'flap--tag')}<span class="flap flap--gap"></span>${word(name, wide)}<span class="flap flap--gap"></span>${word(String(n).padStart(2, ' '), 2)}</span></a>`;
  }).join('');
  shell(`
<div class="stack entrance">
  <div class="hero">
    <div class="showcase" role="group" aria-label="${tx('board.pieces')}">
      <div class="showcase__current" aria-live="polite" aria-atomic="true">${showcase()}</div>
      <button type="button" class="showcase__back" hidden>${RESET}${tx('entrance.thisWeek')}</button>
      <div class="showcase__keys"><button type="button" class="btn btn--icon">${LEFT}</button><button type="button" class="btn btn--icon">${RIGHT}</button></div>
    </div>
    <div class="hero__words">
      <h1 class="hero__line">${tx('entrance.lead')}</h1>
      <p class="prose">${tx('entrance.intro')}</p>
      <p class="ways"><a class="btn btn--go" href="${link('hall-1')}">${tx('entrance.start')}${RIGHT}</a><a class="btn" href="${link('walk')}">${WALK}${tx('walk.title')}</a></p>
    </div>
    <section class="board" aria-label="${tx('board.label')}" style="--cells: ${wide + 3}">
      <div class="board__head"><span>${tx('board.hall')}</span><span class="board__clock" id="clock" aria-label="${tx('board.clock')}"></span><span>${tx('board.pieces')}</span></div>
      <div class="board__rows">${rows}</div>
    </section>
    <p class="hero__more"><a href="${link('index')}">${tx('entrance.browse')}</a><a href="${link('people')}">${tx('nav.people')}</a></p>
  </div>
  <a class="visitcard" href="${link('visit')}"><span class="visitcard__route" aria-hidden="true">${visit.map((id) => {
    const { hall } = pieceById(id)!;
    return `<b data-hall="${hall}">${hall}</b>`;
  }).join('')}</span><span class="visitcard__kind">${tx('visit.kind')}</span><strong class="visitcard__title">${tx('visit.title')}</strong><span class="visitcard__lead">${tx('visit.lead')}</span>${RIGHT}</a>
  ${toursNow().map(tourCard).join('')}
  <section class="hallpic">
    <a class="hallpic__img" href="${link('walk')}" tabindex="-1" aria-hidden="true"><img data-hallpic src="${hallPic(800)}" srcset="${hallPicSet()}" sizes="(min-width: 1240px) 720px, (min-width: 760px) 58vw, 100vw" width="1600" height="900" alt="" loading="lazy" decoding="async"></a>
    <div class="stack" style="--gap: 12px">
      <h2 class="h-sec">${tx('walk.title')}</h2>
      <p class="prose">${tx('walk.lead')}</p>
      <p class="ways"><a class="btn btn--go" href="${link('walk')}">${tx('walk.start')}</a></p>
    </div>
  </section>
  <section class="stack" style="--gap: 12px">
    <h2 class="h-sec">${tx('entrance.room')}</h2>
    <div class="prose"><p>${tx('entrance.room.1')}</p><p>${tx('entrance.room.2')}</p></div>
  </section>
</div>`, undefined, 'entrance');
  // The two keys stay in place (and keep focus) while the link and its caption change.
  const current = app.querySelector<HTMLElement>('.showcase__current')!;
  const [prev, next] = app.querySelectorAll<HTMLButtonElement>('.showcase__keys button');
  const back = app.querySelector<HTMLButtonElement>('.showcase__back')!;
  const labelKeys = () => {
    back.hidden = highlight().id === exhibitAt(week);
    prev.setAttribute('aria-label', t('pager.back', { name: said.piece(highlight(-1)).name }));
    next.setAttribute('aria-label', t('pager.next', { name: said.piece(highlight(1)).name }));
  };
  const show = (index: number) => {
    const refocus = current.contains(document.activeElement) || back === document.activeElement;
    featured = index;
    current.innerHTML = showcase();
    const [backdrop, ...extra] = app.querySelectorAll('img.beyond--still');
    for (const img of extra) img.remove();
    if (backdrop) backdrop.outerHTML = stillPhoto(entrancePhoto(highlight()));
    labelKeys();
    if (refocus) current.querySelector('a')!.focus({ preventScroll: true });
  };
  // A new week or an arrow can reach a picture the offline cache hasn't seen.
  // Leave the caption and link usable, then try the current exhibit on reconnect.
  const picture = (e: Event) => {
    if (!(e.target instanceof HTMLImageElement)) return;
    e.target.hidden = e.type === 'error';
    const backdrop = app.querySelector<HTMLImageElement>('img.beyond--still');
    if (backdrop) backdrop.hidden = e.target.hidden;
  };
  current.addEventListener('error', picture, true);
  current.addEventListener('load', picture, true);
  const retry = () => { if (current.querySelector('img[hidden]')) show(featured); };
  window.addEventListener('online', retry);
  labelKeys();
  prev.addEventListener('click', () => show(featured - 1));
  next.addEventListener('click', () => show(featured + 1));
  back.addEventListener('click', () => show(week));
  const refreshWeek = () => {
    const now = weekAt(Date.now());
    if (week !== now && !document.hidden) {
      week = now;
      show(week);
    }
  };
  document.addEventListener('visibilitychange', refreshWeek);

  // the board settles into place the way a real one does, one flap at a time
  const clock = document.getElementById('clock')!;
  let timer = 0;
  const tick = () => {
    refreshWeek();
    const d = new Date();
    clock.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    timer = window.setTimeout(tick, 60_000 - d.getSeconds() * 1000 - d.getMilliseconds());
  };
  tick();
  // Only turn the rows visible on arrival. A small screen often shows just the first one.
  let flipper = 0;
  const board = new IntersectionObserver((rows) => {
    board.disconnect();
    if (!clock.isConnected || waitsForInput() || document.hidden) return;
    const flaps = rows.filter((row) => row.isIntersecting).flatMap(({ target }) =>
      [...target.querySelectorAll<HTMLElement>('.flap[data-ch]')].filter((f) => f.dataset.ch !== ' '));
    if (!flaps.length) return;
    const left = flaps.map((_, i) => 2 + (i % 4));
    const glyphs = 'ABCDEFGHIJKLMNOPRSTUVZ0123456789';
    const flip = [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.08)' }, { transform: 'scaleY(1)' }];
    flipper = window.setInterval(() => {
      flaps.forEach((f, i) => {
        if (left[i] <= 0) return;
        left[i]--;
        f.textContent = left[i] === 0 ? f.dataset.ch! : glyphs[(i * 5 + left[i] * 3) % glyphs.length];
        f.animate(flip, { duration: 90 });
      });
      if (!left.some(Boolean)) clearInterval(flipper);
    }, 95);
  });
  if (!waitsForInput()) document.querySelectorAll('.board__row').forEach((row) => board.observe(row));
  leave = () => {
    clearTimeout(timer); clearInterval(flipper); board.disconnect();
    document.removeEventListener('visibilitychange', refreshWeek);
    window.removeEventListener('online', retry);
  };
}

// ---------- hall ----------
// Still pictures of every piece on its stand, made ahead of time by scripts/posters.mjs, so a list never starts 3D graphics.
const poster = (id: string, w: 380 | 760, on = lightsOn) => `./posters/${id}-${on ? 'day' : 'night'}-${w}.webp`;
const posterSet = (id: string, on = lightsOn) => `${poster(id, 380, on)} 380w, ${poster(id, 760, on)} 760w`;
/** The room itself, in one wide picture for the entrance. */
const room = (w: 600 | 1200, on = lightsOn) => `./room-${on ? 'day' : 'night'}-${w}.webp`;
const roomSet = (on = lightsOn) => `${room(600, on)} 600w, ${room(1200, on)} 1200w`;
/** How wide the room is drawn at the door. The page that opens this one asks for the picture early with the same words. */
const ROOM_SIZES = '(min-width: 900px) 56vw, 100vw';
/** The long hall of the walk, seen from its door. */
const hallPic = (w: 800 | 1600, on = lightsOn) => `./walk-${on ? 'day' : 'night'}-${w}.webp`;
const hallPicSet = (on = lightsOn) => `${hallPic(800, on)} 800w, ${hallPic(1600, on)} 1600w`;
type Lit = (on: boolean) => [src: string, set: string];
/**
 * The pictures that are on their way from one light to the other. The picture that was stays behind as the ground of its frame,
 * and its other light lies over it, as strong as that light is in the sky at that moment (`--seen`, from src/dusk.ts).
 * So a picture is never ahead of the page or of a room that is drawn, nor behind them. A switch thrown back halfway
 * changes nothing here: the sky goes back, and the picture with it.
 */
const going = new Map<HTMLImageElement, { of: Lit; side: boolean; here: boolean }>();
const show = (img: HTMLImageElement, [src, set]: [string, string]) => { img.srcset = set; img.src = src; };
const arrived = (img: HTMLImageElement): Promise<void> => img.decode().catch(() => undefined);
function settled(img: HTMLImageElement): void {
  going.delete(img);
  delete img.dataset.side; img.style.opacity = img.style.transition = '';
  img.parentElement?.classList.remove('is-relit'); img.parentElement?.style.removeProperty('--was');
}
function relit(img: HTMLImageElement, on: boolean, of: Lit, slowly: boolean): void {
  if (going.has(img)) { if (!slowly) { show(img, of(on)); settled(img); } return; }
  const frame = img.parentElement, was = img.currentSrc, box = img.getBoundingClientRect();
  // out of sight, or in no time at all, it is only swapped
  if (!slowly || !frame || !was || box.bottom <= 0 || box.top >= innerHeight || !box.width) return show(img, of(on));
  const it = { of, side: on, here: false };
  going.set(img, it);
  frame.classList.add('is-relit'); frame.style.setProperty('--was', `url("${was}")`);
  img.dataset.side = on ? 'on' : 'off'; img.style.opacity = '0';
  const t0 = performance.now();
  show(img, of(on));
  void arrived(img).then(() => {
    if (going.get(img) !== it) return;
    it.here = true;
    // one that took its time to come does not jump to where the sky is by now
    const late = performance.now() - t0 > 500 || !('turning' in document.documentElement.dataset);
    img.style.transition = late ? 'opacity .4s ease' : 'none'; img.style.opacity = '';
    if (late) window.setTimeout(() => { if (going.get(img) !== it) return; img.style.transition = 'none'; if (!('turning' in document.documentElement.dataset)) settled(img); }, 420);
  });
}
/** The picture behind the page has no frame of its own: its other light is a second picture, laid over it. */
function relitBehind(on: boolean, slowly: boolean): void {
  const layers = [...document.querySelectorAll<HTMLImageElement>('img.beyond--still')], back = layers[0];
  if (!back) return;
  const lit: [string, string] = back.dataset.poster ? [poster(back.dataset.poster, 760, on), posterSet(back.dataset.poster, on)] : [room(600, on), back.srcset ? roomSet(on) : ''];
  const set = (img: HTMLImageElement) => { if (lit[1]) img.srcset = lit[1]; img.src = lit[0]; };
  if (!slowly) { for (const extra of layers.slice(1)) extra.remove(); delete back.dataset.side; return set(back); }
  if (layers.length > 1) return;
  const next = back.cloneNode() as HTMLImageElement;
  back.dataset.side = on ? 'off' : 'on'; next.dataset.side = on ? 'on' : 'off';
  set(next); back.after(next);
}
relight = (on, slowly) => {
  relitBehind(on, slowly);
  for (const img of document.querySelectorAll<HTMLImageElement>('img[data-poster]:not(.beyond)')) { const id = img.dataset.poster!; relit(img, on, (by) => [poster(id, 760, by), posterSet(id, by)], slowly); }
  for (const img of document.querySelectorAll<HTMLImageElement>('img[data-room]')) relit(img, on, (by) => [room(1200, by), roomSet(by)], slowly);
  for (const img of document.querySelectorAll<HTMLImageElement>('img[data-hallpic]')) relit(img, on, (by) => [hallPic(800, by), hallPicSet(by)], slowly);
};
/** The sky has come to rest: the pictures let go of the light they came from. */
rest = () => {
  for (const [img, it] of [...going]) {
    if (!img.isConnected) going.delete(img);
    else if (it.side === lightsOn) { if (it.here) settled(img); }
    else {
      // the switch was thrown back on the way: what lies behind is the picture that stays. It is put in its place unseen
      img.style.transition = 'none'; img.style.opacity = '0'; it.side = lightsOn;
      show(img, it.of(lightsOn));
      void arrived(img).then(() => { if (going.get(img) === it && it.side === lightsOn) settled(img); });
    }
  }
  const layers = [...document.querySelectorAll<HTMLImageElement>('img.beyond--still')], stays = layers.find((img) => img.dataset.side === (lightsOn ? 'on' : 'off')) ?? layers[0];
  for (const img of layers) if (img === stays) delete img.dataset.side; else img.remove();
};

/** How wide a tile's picture is drawn: two to a row on a phone. The page that opens this one asks for the first picture early with the same words. */
const TILE_SIZES = '(max-width: 359px) 92vw, (max-width: 900px) 46vw, 300px';
/** The first tiles of a list are in view when the page opens: they load at once, the rest as they come near. */
function tile(p: Piece, i = 9): string {
  // as on the plate of its block in the halls: the first people named as its makers, and its date
  const who = people[p.id]?.people.find((e) => !e.aside)?.who ?? [];
  const by = [esc(who.length > 2 ? `${who.slice(0, 2).join(comma())} +${who.length - 2}` : who.join(comma())), yearOf(p)].filter(Boolean).join(esc(comma()));
  return `<a class="tile" href="${link(`piece-${p.id}`)}" data-hall="${p.hall}"><div class="tile__img"><img alt="" data-poster="${p.id}" src="${poster(p.id, 760)}" srcset="${posterSet(p.id)}" sizes="${TILE_SIZES}" width="760" height="760" decoding="async" ${i < 2 ? 'fetchpriority="high"' : 'loading="lazy"'}><span class="tile__no">${tx('tile.no', { no: inv(p) })}</span></div><div class="tile__name">${esc(said.piece(p).name)}</div><div class="tile__meta">${by}</div>${chip(p.status)}</a>`;
}

/** Leave room for the name on small screens. Keep the full direction for assistive technology. */
function pagerLink(place: string, label: string, name: string, forward = false): string {
  return `<a href="${link(place)}" aria-label="${label}" title="${label}">${forward ? '' : LEFT}<span>${name}</span>${forward ? RIGHT : ''}</a>`;
}
const backToEntrance = () => pagerLink('', tx('pager.entrance'), tx('pager.entrance'));
const onToIndex = () => pagerLink('index', tx('pager.depot'), tx('pager.depot'), true);

function hallView(n: number): void {
  const hall = hallById(n);
  if (!hall) return notFound();
  const words = said.hall(hall), named = (x: typeof hall) => ({ n: x.id, name: said.hall(x).name });
  document.title = titled(t('hall.title', { n, name: words.name }));
  says(brief(words.intro));
  const list = inHall(n);
  const prev = halls[n - 2], next = halls[n];
  shell(`
<div class="stack">
  <div class="hallhead">
    <h1 class="plate"><span class="plate__no">${n}</span><span><span class="plate__title">${esc(words.name)}</span><span class="plate__sub" style="padding-left:0">${esc(count('count.pieces', list.length))}</span></span></h1>
    <div class="stack" style="--gap: 16px"><p class="lead">${esc(words.intro)}</p>${list.length ? `<p class="ways"><a class="btn btn--go" href="${link(`walk-${list[0].id}`)}">${WALK}${tx('walk.hall')}</a></p>` : ''}</div>
  </div>
  <div class="pieces">${list.map((x, i) => tile(x, i)).join('')}</div>
  <nav class="pager" aria-label="${tx('pager.halls')}">
    ${prev ? pagerLink(`hall-${prev.id}`, tx('pager.backHall', named(prev)), esc(said.hall(prev).name)) : backToEntrance()}
    ${next ? pagerLink(`hall-${next.id}`, tx('pager.nextHall', named(next)), esc(said.hall(next).name), true) : onToIndex()}
  </nav>
</div>`, n);
  const onKey = (e: KeyboardEvent) => {
    if (keyTaken(e)) return;
    const key = e.key.toLowerCase();
    const to = key === 'arrowleft' || key === 'p' ? prev : key === 'arrowright' || key === 'n' ? next : undefined;
    if (to) goTo(link(`hall-${to.id}`));
  };
  document.addEventListener('keydown', onKey);
  leave = () => document.removeEventListener('keydown', onKey);
}

// ---------- people ----------
/**
 * A portrait, where one has been added by hand, with its credit (profile.ts). `named` puts the sitter's name under
 * it: a line that credits several people needs it, or a picture could be taken for the wrong one of them.
 */
const portraitHtml = (name: string, named = false): string => {
  const pic = portraits[name];
  if (!pic) return '';
  const credit = portraitCredit(name);
  return `<figure class="person__pic"><img src="./people/small/${esc(pic.file)}" alt="${esc(name)}" width="84" height="105" loading="lazy" decoding="async"><figcaption>${named ? `<span class="person__name">${esc(name)}</span>` : ''}${credit}</figcaption></figure>`;
};
/** A name, as a link to the person's own page in the museum. What is written of them elsewhere is linked from there. */
const personNameHtml = (name: string): string => {
  const who = personByName(name);
  return who ? `<a class="person__bio" href="${link(`person-${who.slug}`)}">${esc(name)}</a>` : esc(name);
};
/** One line of a People section. `main` picks the names to set in bold when the list is narrowed. */
const entryHtml = (pieceId: string, e: Entry, did: string, main?: (name: string) => boolean): string => {
  const pics = e.who.map((n) => portraitHtml(n, e.who.length > 1)).join('');
  return `<li class="person"><div><p class="person__who">${e.who.map((n) => `<span${main && !main(n) ? ' class="person__with"' : ''}>${personNameHtml(n)}</span>`).join(esc(comma()))}</p><p class="person__did"${standIn.people(pieceId)}>${esc(did)}</p></div>${pics ? `<div class="person__pics">${pics}</div>` : ''}</li>`;
};
let profiles: typeof import('./data/profiles') | undefined;
async function loadProfiles(): Promise<void> {
  if (profiles || !nameNow().startsWith('person-')) return;
  try { profiles = await import('./data/profiles'); } catch { /* the lines on the labels are still available */ }
}

/**
 * The page of one person: who they were, where an account has been written (data/person-bios.ts), every line the
 * museum has on them with its piece, the sources those rest on, and where to read more outside the museum.
 */
function personView(slug: string): void {
  const who = personBySlug(slug);
  if (!who) return notFound();
  const bio = profiles?.bios[who.name], out = profiles?.personLinks[who.name], pic = portraits[who.name];
  const lines = who.on.map(({ piece, k }) => said.credit(piece, people[piece]).did[k]);
  const first = pieceById(who.on[0].piece)!;
  document.title = titled(who.name);
  // the account in the language in use or, where it is not translated yet, in English and marked as English
  const about = bio ? said.bio(who.slug, bio.about) : [], english = bio ? standIn.bio(who.slug, bio.about) : '';
  says(brief(lines[0]));
  const life = lifeOf(bio);
  const told = toursNow();
  // the guided tours that tell of this person, each on the card the entrance shows it on
  const lanes = trails.filter((tr) => who.on.some(({ entry }) => tr.who(entry).includes(who.name)))
    .map((tr) => told.find((x) => x.id === tr.id)).filter((tour): tour is Tour => !!tour).map(tourCard).join('');
  const sources = profiles?.personSources(who) ?? who.on.flatMap(({ piece }) => people[piece].sources ?? []);
  const i = persons.indexOf(who), prev = persons[i - 1], next = persons[i + 1];
  // the picture: the portrait hung on the wall as a framed drawing or, where the museum has none, the piece itself
  const picture = pic
    ? `<figure class="pers__fig"><div class="pers__wall"><img class="pers__portrait" src="./people/${esc(pic.file)}" alt="${esc(who.name)}" decoding="async" fetchpriority="high"></div><figcaption class="pers__credit">${portraitCredit(who.name)}</figcaption></figure>`
    : `<figure class="pers__fig"><a class="pers__wall pers__wall--piece" href="${link(`piece-${first.id}`)}"><img data-poster="${first.id}" src="${poster(first.id, 760)}" srcset="${posterSet(first.id)}" sizes="(min-width: 980px) 44vw, 100vw" width="760" height="760" alt="${tx('stage.poster', { name: said.piece(first).name })}" decoding="async" fetchpriority="high"></a><figcaption class="pers__credit">${esc(said.piece(first).name)}</figcaption></figure>`;
  const rows = who.on.map(({ piece, entry }, n) => {
    const p = pieceById(piece)!, hall = hallById(p.hall), withThem = entry.who.filter((name) => name !== who.name);
    return `<li class="pers__on" data-hall="${p.hall}"><a class="pers__thumb" href="${link(`piece-${p.id}`)}" tabindex="-1" aria-hidden="true"><img data-poster="${p.id}" src="${poster(p.id, 380)}" alt="" width="380" height="380" loading="lazy" decoding="async"></a><div class="pers__what"><a class="crumb" href="${link(`hall-${hall.id}`)}"><b>${hall.id}</b><span>${esc(said.hall(hall).name)}</span></a><h3 class="pers__piece"><a href="${link(`piece-${p.id}`)}">${esc(said.piece(p).name)}</a></h3><p${standIn.people(piece)}>${esc(lines[n])}</p>${withThem.length ? `<p class="pers__with">${tx('person.with', { names: '\u0001' }).replace('\u0001', withThem.map(personNameHtml).join(esc(comma())))}</p>` : ''}</div></li>`;
  }).join('');
  shell(`
<article class="pers" data-hall="${first.hall}">
  ${picture}
  <div class="stack">
    <p class="crumbs"><a class="crumb pers__back" href="${link('people')}">${tx('people.more')}</a></p>
    <h1 class="plate" style="display:block"><span class="plate__title">${esc(who.name)}</span>${life ? `<span class="plate__sub">${life}</span>` : ''}</h1>
    ${about.length ? `<p class="lead pers__lead"${english}>${esc(about[0])}</p>${about.length > 1 ? `<div class="prose"${english}>${about.slice(1).map((line) => `<p>${esc(line)}</p>`).join('')}</div>` : ''}` : ''}
    <section class="pers__sec"><h2 class="h-sec">${tx('person.in')}</h2><ul class="pers__list">${rows}</ul></section>
    ${lanes ? `<div class="pers__tours">${lanes}</div>` : ''}
    ${sources.length ? `<section class="pers__sec"><h2 class="h-sec">${tx('piece.sources')}</h2><ol class="sources">${sourceItems(sources)}</ol></section>` : ''}
    ${out ? `<section class="pers__sec"><h2 class="h-sec">${tx('person.elsewhere')}</h2><ol class="sources">${elsewhereItem(out)}</ol></section>` : ''}
    <nav class="pager" aria-label="${tx('nav.people')}">
      ${prev ? pagerLink(`person-${prev.slug}`, tx('pager.back', { name: prev.name }), esc(prev.name)) : pagerLink('people', tx('people.more'), tx('people.more'))}
      ${next ? pagerLink(`person-${next.slug}`, tx('pager.next', { name: next.name }), esc(next.name), true) : ''}
    </nav>
  </div>
</article>`, undefined, 'people');
}

/** The trail whose people the People page is narrowed to, or nothing for everyone. */
let peopleOnly: '' | Trail['id'] = '';
function peopleView(): void {
  const asked = new URLSearchParams(location.search).get('who');
  if (asked !== null) peopleOnly = trailById(asked)?.id ?? '';
  document.title = titled(t('nav.people'));
  says(t('people.lead'));
  const pill = (value: string, label: string) => `<label class="pill"><input type="radio" name="who" value="${value}"${peopleOnly === value ? ' checked' : ''}><span>${label}</span></label>`;
  shell(`
<div class="stack">
  <div class="pagehead"><h1 class="title">${tx('nav.people')}</h1><p class="lead">${tx('people.lead')}</p></div>
  <form class="filters" id="who"><fieldset><legend>${tx('people.show')}</legend><div class="filters__keys">${pill('', tx('people.all'))}${trails.map((tr) => pill(tr.id, tx(`trail.${tr.id}`))).join('')}</div></fieldset></form>
  <p class="ways jump" id="who-jump" role="group" aria-label="${tx('people.jump')}"><span class="jump__word" aria-hidden="true">${tx('people.jump')}</span>${halls.map((h) => `<button type="button" class="btn" data-jump="${h.id}" aria-label="${tx('nav.hall', { n: h.id, name: said.hall(h).name })}">${h.id}</button>`).join('')}</p>
  <p class="count" id="who-count" role="status"></p>
  <p class="ways" id="who-walk" hidden></p>
  <div class="stack" id="who-rows" style="--gap: 44px"></div>
  <section class="stack" id="who-list" style="--gap: 6px" hidden></section>
</div>`, undefined, 'people');
  const rows = document.getElementById('who-rows')!, tally = document.getElementById('who-count')!;
  const walk = document.getElementById('who-walk')!, written = document.getElementById('who-list')!;
  const draw = () => {
    const tr = trailById(peopleOnly), names = new Set<string>();
    rows.innerHTML = halls.map((h) => {
      const blocks = inHall(h.id).map((p) => {
        const c = people[p.id];
        if (!c) return '';
        const told = said.credit(p.id, c);
        const list = c.people.map((e, k) => ({ e, did: told.did[k] })).filter(({ e }) => !tr || tr.who(e).length);
        if (!list.length) return '';
        for (const { e } of list) for (const n of tr ? tr.who(e) : e.who) names.add(n);
        return `<section class="who"><h3 class="who__piece"><a href="${link(`piece-${p.id}`)}">${esc(said.piece(p).name)}</a></h3><ul class="people__list">${list.map(({ e, did }) => entryHtml(p.id, e, did, tr ? (n) => tr.who(e).includes(n) : undefined)).join('')}</ul></section>`;
      }).join('');
      return blocks ? `<section class="stack" style="--gap: 4px" data-hall="${h.id}"><h2 class="h-sec who__hall"><b class="who__no" aria-hidden="true">${h.id}</b><span>${tx('hall.title', { n: h.id, name: said.hall(h).name })}</span></h2><div class="who__grid">${blocks}</div></section>` : '';
    }).join('');
    tally.textContent = t('people.count', { n: names.size });
    // a hall with nobody to show under this choice cannot be gone to
    for (const b of document.querySelectorAll<HTMLButtonElement>('#who-jump [data-jump]')) b.disabled = !rows.querySelector(`[data-hall="${b.dataset.jump}"]`);
    // the way into the halls along the trail: its guided tour where the language tells one, or the trail itself
    const tour = tr ? toursNow().find((x) => x.id === tr.id) : undefined;
    walk.hidden = !tr;
    walk.innerHTML = !tr ? '' : tour ? `<a class="btn btn--go" href="${link(tourName(tour))}">${tx('tour.take')}</a><a class="btn" href="${link(`words-${tour.id}`)}">${tx('tour.whole')}</a>` : `<a class="btn btn--go" href="${link(`walk-${tr.stops[0] ?? ''}`)}" data-trail="${tr.id}">${tx('trail.walk')}</a>`;
    // a trail whose people are written down by name shows the source that each name rests on
    const list = tr?.list?.filter((x) => names.has(x.name)) ?? [];
    written.hidden = !list.length;
    written.innerHTML = list.length ? `<h2 class="h-sec">${tx('trail.list')}</h2><p class="prose">${tr?.id === 'black' ? tx('trail.list.black') : ''}</p><ol class="sources">${list.map((x) => `<li><span class="kind">${esc(x.name)}</span><a href="${esc(x.source.url)}" rel="noopener">${esc(x.source.label)}</a></li>`).join('')}</ol>` : '';
  };
  walk.addEventListener('click', keepTrail);
  document.getElementById('who-jump')!.addEventListener('click', (ev) => {
    const to = (ev.target as Element).closest<HTMLElement>('[data-jump]')?.dataset.jump;
    const hall = rows.querySelector<HTMLElement>(`[data-hall="${to}"]`);
    if (!hall) return;
    const heading = hall.querySelector('h2')!;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    hall.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth', block: 'start' });
  });
  document.getElementById('who')!.addEventListener('change', (ev) => {
    peopleOnly = trailById((ev.target as HTMLInputElement).value)?.id ?? '';
    // the choice is written in the address, so that a reload or a link sent on opens the same list
    const url = new URL(location.href);
    if (peopleOnly) url.searchParams.set('who', peopleOnly); else url.searchParams.delete('who');
    try { history.replaceState(history.state, '', url.pathname + url.search + url.hash); } catch { /* the address is a courtesy */ }
    draw();
  });
  draw();
}

// ---------- a guided tour on the main page ----------

const HEADPHONES = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13v5a2 2 0 0 0 2 2h1a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H6a6 6 0 0 1 12 0h-1a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h1a2 2 0 0 0 2-2v-5a8 8 0 1 0-16 0z"/></svg>';

/**
 * A guided tour, offered on the main page in every language that tells it: the band of the walk, with the line
 * and its stops, what the tour is, and how long the guide speaks where she has been recorded in that language.
 * The whole of it is one link. Following it is the click that lets the guide begin.
 */
function tourCard(tour: Tour): string {
  const own = said.tour(tour)!, minutes = spokenMinutes(tour);
  return `<a class="tourcard" href="${link(tourName(tour))}" style="--trail: ${trailById(tour.id)?.colour ?? '#1f9d55'}; --stops: ${tourStops(tour).length}">
    <span class="tourcard__line" aria-hidden="true"></span>
    <span class="tourcard__kind">${tx('tour.label')}</span>
    <strong class="tourcard__title">${esc(own.title)}</strong>
    <span class="tourcard__lead">${esc(own.lead)}</span>
    <span class="tourcard__foot"><span class="tourcard__go">${tx('tour.take')}</span>${minutes ? `<span class="tourcard__audio">${HEADPHONES}${tx('tour.spoken', { n: minutes })}</span>` : ''}</span>
  </a>
  <p class="tourcard__more"><a href="${link(`words-${tour.id}`)}">${tx('tour.whole')}</a></p>`;
}

// ---------- the words of a guided tour, on one page ----------
function wordsView(id: string): void {
  const tour = tourById(id);
  if (!tour || !said.tour(tour)) return notFound();
  if (tour.draft) preview();
  document.title = titled(said.tour(tour)!.title);
  says(said.tour(tour)!.lead);
  shell(tourPageHtml(tour));
}

// ---------- piece ----------
/** The day of the last change to the museum, put in by the build. Empty when the build could not tell. */
declare const __CHANGED__: string;
/** That day in the visitor's language, as a line for the About page. */
function changedOn(): string {
  const day = typeof __CHANGED__ === 'string' && /^\d{4}-\d\d-\d\d$/.test(__CHANGED__) ? new Date(`${__CHANGED__}T12:00:00Z`) : null;
  if (!day) return '';
  const date = new Intl.DateTimeFormat(langNow().tag, { dateStyle: 'long', timeZone: 'UTC' }).format(day);
  return `<p class="small muted"><time datetime="${__CHANGED__}">${tx('about.changed', { date })}</time></p>`;
}
/** The trails a piece is a stop of, each with the colour of its line on the floor and the way onto it: its guided tour where the language tells one, or the walk. */
function linesHtml(id: string): string {
  const on = trails.filter((tr) => tr.stops.includes(id));
  if (!on.length) return '';
  return `<p class="lines">${on.map((tr) => {
    const tour = toursNow().find((x) => x.id === tr.id);
    return `<a class="line" style="--trail: ${tr.colour}" href="${link(tour ? tourName(tour, id) : `walk-${id}`)}" data-trail="${tr.id}"><span class="line__mark" aria-hidden="true"></span>${tx('piece.line', { name: t(`trail.${tr.id}`) })}</a>`;
  }).join('')}</p>`;
}

// ---------- the short visit: three pieces, each with a note above it ----------
const VISIT_NOTES = ['visit.note.1', 'visit.note.2', 'visit.note.3'] as const;
/** `#visit` is the first stop, `#visit-<piece>` a stop, and `#visit-end` the page after the last one. */
function visitView(at?: string): void {
  if (at === 'end') return visitEnd();
  const step = at ? visit.indexOf(at) : 0;
  if (step < 0) return notFound();
  hallOf({ start: visit[step], up: true, trip: { stops: visit, note: (id) => t(VISIT_NOTES[visit.indexOf(id)]), end: 'visit-end' } });
}
function visitEnd(): void {
  document.title = titled(t('visit.kind'));
  screen(`<h1 class="m-head">${tx('visit.end.title')}</h1><div class="m-words"><p>${tx('visit.end.1')}</p><p>${tx('visit.end.2')}</p></div>`, undefined,
    [wayOut(), { act: 'find', icon: 'find', word: t('m.find'), href: link('index') }, { act: 'in', icon: 'halls', word: t('m.in'), href: link('walk'), go: true }]);
}

// Ordinary visits do not load the activities. A class address works in a new tab.
let trial = classVisit() || nameNow().startsWith('pupil-') || new URLSearchParams(location.search).has('pupil');
let classroom: typeof import('./classroom') | undefined;
const school = () => ({ trial, ...said, ui: t, pre: langNow().code === 'en' ? '' : langNow().code + '/' });
/**
 * A piece on a stand of its own, with every control beside it. Only two places still open it: a piece inside someone
 * else's page (embedView), and a class with its activities (classroom.ts), which are written round it.
 */
function pieceView(id: string): void {
  const p = pieceById(id);
  if (!p) return notFound();
  const params = new URLSearchParams(location.search);
  const light = params.get('lights');
  if (light === 'off' || light === 'on') setLights(light === 'on', false);
  const x = said.piece(p), outside = root.classList.contains('embedded');
  // the name a search engine lists the page under says what the page answers
  document.title = titled(t('title.piece', { name: x.name }));
  says(x.lead);
  // one thing worth repeating, with the source it rests on. That source joins the list at the foot of the page
  const fact = facts[p.id];
  // the people behind the piece, and the sources that name them
  const credit = people[p.id], told = credit ? said.credit(p.id, credit) : undefined;
  const notes = !trial || outside ? [] : classroom!.notesFor(school(), id);
  const sources = [...p.sources];
  for (const extra of [...(fact ? [fact.source] : []), ...(trial ? classroom!.classSources(notes) : []), ...(credit?.sources ?? [])]) if (!sources.some((src) => src.url === extra.url)) sources.push(extra);
  screen(`
<article class="piece">
  <h1 class="plate"><span class="plate__title">${esc(x.name)}</span><span class="plate__sub">${yearOf(p)}</span></h1>
  ${standHtml(p.id, poster(p.id, 760), t('stage.poster', { name: x.name }))}
  <div class="stack">
    ${notes.length ? `<img class="on-paper print-picture" src="${poster(id, 760)}" srcset="${posterSet(id)}" sizes="(min-width: 900px) 50vw, 100vw" data-poster="${id}" alt="">` : ''}
    <p class="lead">${esc(x.lead)}</p>
    ${trial ? classroom!.classLine(school(), id, notes) : ''}
    <section class="stack" style="--gap: 10px"><h2 class="h-sec">${tx('piece.look')}</h2><p class="prose">${esc(keyed(p.id, x.look))}</p><div id="surface"></div></section>
    ${soundSection(sounds[p.id])}
    ${factHtml(p.id)}
    ${cardHtml(p)}
    ${credit && told ? `<section class="people stack" style="--gap: 8px"><h2 class="h-sec">${tx('piece.people')}</h2><ul class="people__list">${credit.people.map((e, k) => entryHtml(p.id, e, told.did[k])).join('')}</ul>${linesHtml(p.id)}${told.note ? `<p class="people__note"${standIn.people(p.id)}>${esc(told.note)}</p>` : ''}</section>` : ''}
    ${archiveSection(p.id)}
    <section class="stack" style="--gap: 10px"><h2 class="h-sec">${tx('piece.how')}</h2><div class="prose">${x.how.map((par) => `<p>${esc(par)}</p>`).join('')}</div></section>
    <div class="duo">
      <section><h3>${tx('piece.good')}</h3><ul>${x.good.map((li) => `<li>${esc(li)}</li>`).join('')}</ul></section>
      <section><h3>${tx('piece.bad')}</h3><ul>${x.bad.map((li) => `<li>${esc(li)}</li>`).join('')}</ul></section>
    </div>
    ${trial ? classroom!.inClass(school(), p, notes) : ''}
    <button type="button" class="m-key m-key--row" data-share="${pictureAddress(id, null, null, false)}" data-title="${esc(x.name)}">${tx('piece.share')}</button>
    ${notes.length ? `<button class="btn" type="button" data-print-notes>${tx('teach.printAll')}</button>` : ''}
    <section class="stack" style="--gap: 6px"><h2 class="h-sec">${tx('piece.sources')}</h2><ol class="sources">${sources.map((src) => `<li><span class="kind">${esc(said.sourceKind(src.kind))}</span><a href="${esc(src.url)}" rel="noopener">${esc(src.label)}</a></li>`).join('')}</ol></section>
  </div>
</article>`, p.hall, outside ? [] : [wayOut()], 'frame m-frame');
  app.querySelector('[data-print-notes]')?.addEventListener('click', () => {
    const label = app.querySelector('main')!;
    label.classList.add('print-notes');
    window.addEventListener('afterprint', () => label.classList.remove('print-notes'), { once: true });
    window.print();
  });
  const stand = openStand(app, {
    id: p.id, name: x.name, hall: p.hall, colour: hallColour(p.hall), lights: lightsOn, setLights: (on) => setLights(on, !outside),
    at: params.get('view') ?? undefined, auto: wants3d(), never: params.get('gl') === 'off', ...(outside ? {} : { out: wayOut(), on: { act: 'on', icon: 'next', word: t('m.next'), go: true, href: link(`piece-${pieces[(pieces.indexOf(p) + 1) % pieces.length].id}`) } }),
    surface: (canvas) => {
      const holder = document.getElementById('surface');
      if (!holder) return;
      holder.className = 'surface'; holder.append(canvas);
      canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', t('stage.surface', { name: x.name }));
    },
  });
  const heard = (on: boolean) => stand.setLights(on);
  lightListeners.add(heard);
  const unwire = wireArchive(app, p.id, x.name), unsound = wireSounds(document.querySelector('.piece')!);
  leave = () => { unsound(); unwire(); lightListeners.delete(heard); stand.close(); if (lightsOn !== preferredLights) setLights(preferredLights, false); };
}

// ---------- depot ----------
type Sort = 'hall' | 'year' | 'name';
type DepotState = { principle: Principle | ''; status: Status | ''; needs: Set<Need>; inClass: boolean; sort: Sort; query: string; open: boolean };
let depotState: DepotState = { principle: '', status: '', needs: new Set(), inClass: false, sort: 'hall', query: '', open: false };
const depotBySeat = new Map<number, DepotState>();

// A name can be typed without its Latin accents or hyphens. Keep marks that change a letter in other scripts.
const searchText = (text: string) => text.toLowerCase().normalize('NFKD')
  .replace(/(\p{Script=Latin})\p{M}+/gu, '$1').replace(/ł/g, 'l').replace(/['‘’ʼ]/g, '')
  .replace(/[\s\p{Pd}·・,]+/gu, ' ').trim();

function depot(): void {
  document.title = titled(t('depot.head'));
  says(t('depot.says'));
  const pill = (group: string, value: string, label: string, type: 'radio' | 'checkbox', checked: boolean) =>
    `<label class="pill"><input type="${type}" name="${group}" value="${value}" id="f-${group}-${value || 'any'}"${checked ? ' checked' : ''}><span>${label}</span></label>`;
  // A new visit starts with the last choices, but changing them leaves earlier history entries intact.
  const s = depotBySeat.get(seat) ?? { ...depotState, needs: new Set(depotState.needs) };
  depotBySeat.set(seat, s);
  depotState = s;
  const words = school();
  const withNotes = trial && classroom!.hasNotes(words) && (!words.pre || !!words.classroom('ui.class.filter'));
  shell(`
<div class="stack">
  <div class="pagehead"><h1 class="title">${tx('depot.title')}</h1><p class="lead">${tx('depot.lead')}</p></div>
  <form class="filters" id="filters" role="search">
    <div class="catalogue">
      <label class="find">${SEARCH}<span class="vh">${tx('entrance.browse')}</span><input type="search" name="query" value="${esc(s.query)}" placeholder="${tx('entrance.browse')}" autocomplete="off"></label>
      <button class="btn" type="button" id="filter-toggle" aria-controls="choices" aria-expanded="${s.open}" aria-describedby="filter-names">${FILTER}<span>${tx(s.open ? 'stage.close' : 'people.show')}</span><span id="applied" hidden></span></button>
      <span hidden id="filter-names">${tx('depot.light')} · ${tx('depot.must')} · ${tx('depot.status')}</span>
      <label class="order"><span>${tx('depot.order')}</span><select name="sort">${(['hall', 'year', 'name'] as const).map((k) => `<option value="${k}"${s.sort === k ? ' selected' : ''}>${tx(`depot.sort.${k}`)}</option>`).join('')}</select><span class="order__value" aria-hidden="true"></span></label>
    </div>
    <div class="filters" id="choices"${s.open ? '' : ' hidden'}>
    <fieldset><legend>${tx('depot.light')}</legend><div class="filters__keys">${pill('principle', '', tx('depot.any'), 'radio', s.principle === '')}${(Object.keys(PRINCIPLE_LABEL) as Principle[]).map((k) => pill('principle', k, esc(said.principle(k)), 'radio', s.principle === k)).join('')}</div></fieldset>
    <fieldset><legend>${tx('depot.must')}</legend><div class="filters__keys">${(Object.keys(NEED_LABEL) as Exclude<Need, 'dark'>[]).filter((k) => (k as Need) !== 'dark').map((k) => pill('needs', k, tx(`depot.must.${k}`), 'checkbox', s.needs.has(k))).join('')}${withNotes ? pill('class', 'yes', tx('class.filter'), 'checkbox', s.inClass) : ''}</div></fieldset>
    <fieldset><legend>${tx('depot.status')}</legend><div class="filters__keys">${pill('status', '', tx('depot.any'), 'radio', s.status === '')}${(Object.keys(STATUS_LABEL) as Status[]).map((k) => pill('status', k, esc(said.status(k)), 'radio', s.status === k)).join('')}</div></fieldset>
    </div>
    <div class="results"><p class="count" id="count" role="status"></p><button type="button" id="reset" hidden>${RESET}${tx('depot.count.all')}</button></div>
  </form>
  <div class="rows" id="rows"></div>
</div>`, undefined, 'depot');
  const form = document.getElementById('filters') as HTMLFormElement;
  const search = form.querySelector<HTMLInputElement>('input[type=search]')!;
  const toggle = document.getElementById('filter-toggle')!, choices = document.getElementById('choices')!;
  const applied = document.getElementById('applied')!, reset = document.getElementById('reset')!;
  const rows = document.getElementById('rows')!;
  // Keep one link per piece. Typing only changes which links are shown, without rebuilding their contents.
  const items = pieces.map((p) => {
    const x = said.piece(p);
    const row = document.createElement('a');
    row.className = 'row';
    row.href = link(`piece-${p.id}`);
    row.dataset.hall = String(p.hall);
    row.innerHTML = `<span class="row__hall"><span class="vh">${tx('board.hall')} ${p.hall}, </span>${inv(p)}</span><span><span class="row__name">${esc(x.name)}</span><span class="small muted">${esc(x.lead)}</span></span><span><span class="row__year">${yearOf(p)}</span>${chip(p.status)}</span>`;
    // Join the words of a name for searches like "splitflap", keeping unrelated fields separate.
    const text = [x.name, x.aka, p.name, p.aka, p.id, inv(p), x.yearText, p.year < 1500 ? '' : p.year]
      .map((field) => searchText(String(field ?? '')).replaceAll(' ', '')).join(' ');
    return { p, text, row };
  });
  const prefix = searchText(t('tile.no', { no: '' }));
  let order: Sort | undefined;
  const draw = () => {
    const f = new FormData(form);
    s.query = search.value;
    s.principle = (f.get('principle') as Principle | '') ?? '';
    s.status = (f.get('status') as Status | '') ?? '';
    s.sort = (f.get('sort') as Sort) ?? 'hall';
    s.needs = new Set(f.getAll('needs') as Need[]);
    s.inClass = withNotes && f.has('class');
    // Accept a pasted inventory number, without making "no" match every piece.
    const q = searchText(s.query), number = q.startsWith(prefix) ? q.slice(prefix.length).trimStart() : '';
    const needs = [...s.needs], terms = (/^\d/.test(number) ? number : q).split(' ').filter(Boolean);
    const filters = Number(!!s.principle) + Number(!!s.status) + needs.length + Number(s.inClass);
    applied.hidden = filters === 0;
    applied.textContent = String(filters);
    reset.hidden = !filters && !s.query && s.sort === 'hall';
    if (order !== s.sort) {
      form.querySelector('.order__value')!.textContent = t(`depot.sort.${s.sort}`);
      const sorted = [...items];
      if (s.sort === 'year') sorted.sort((a, b) => a.p.year - b.p.year);
      if (s.sort === 'name') sorted.sort((a, b) => byName(said.piece(a.p).name, said.piece(b.p).name));
      rows.replaceChildren(...sorted.map(({ row }) => row));
      order = s.sort;
    }
    let n = 0;
    for (const { p, text, row } of items) {
      const show = (!trial || !s.inClass || classroom!.notesFor(words, p.id).length > 0) && (!s.principle || p.principle === s.principle) && (!s.status || p.status === s.status)
        && needs.every((need) => p.needs.includes(need)) && terms.every((term) => text.includes(term));
      if (show) n++;
      row.toggleAttribute('hidden', !show);
    }
    document.getElementById('count')!.textContent = n === pieces.length ? count('count.pieces', n)
      : n || terms.length ? t('depot.count.some', { n, total: pieces.length }) : t('depot.count.none');
  };
  toggle.addEventListener('click', () => {
    s.open = !s.open;
    toggle.setAttribute('aria-expanded', String(s.open));
    toggle.querySelector('span')!.textContent = t(s.open ? 'stage.close' : 'people.show');
    choices.hidden = !s.open;
  });
  reset.addEventListener('click', () => {
    // A return from a piece can have non-default selections in the markup, so form.reset() would restore those.
    search.value = '';
    for (const field of choices.querySelectorAll<HTMLInputElement>('input')) field.checked = field.value === '';
    form.querySelector('select')!.value = 'hall';
    draw();
    search.focus();
  });
  form.addEventListener('input', draw);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    rows.querySelector<HTMLElement>('a:not([hidden])')?.focus();
  });
  draw();
}

// ---------- about ----------
function about(): void {
  document.title = titled(t('nav.about'));
  says(t('about.says'));
  const kinds = new Map<SourceKind, number>();
  for (const p of pieces) {
    const own = facts[p.id]?.source;
    const all = [...p.sources, ...(own ? [own] : []), ...(trial ? classroom!.classSources(classroom!.notesFor(school(), p.id)) : [])];
    for (const src of new Map(all.map(s => [s.url, s])).values()) kinds.set(src.kind, (kinds.get(src.kind) ?? 0) + 1);
  }
  const total = [...kinds.values()].reduce((a, b) => a + b, 0);
  const byKind = [...kinds.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n} ${said.sourceKind(k)}`).join(comma());
  const held = archiveCount();
  shell(`
<div class="stack">
  <div class="pagehead"><h1 class="title">${tx('nav.about')}</h1><p class="lead">${tx('about.lead')}</p></div>
  <div class="split">
    <section class="stack prose" style="--gap: 12px">
      <h2 class="h-sec">${tx('about.began')}</h2>
      <p>${rich('about.began.1', { a: 'https://blair-neal.gitbook.io/survey-of-alternative-displays' })}</p>
      <h2 class="h-sec">${tx('about.piece')}</h2>
      <p>${tx('about.piece.1')}</p>
      <p><a href="${link('teach')}" data-reload>${tx('teach.nav')}</a> · ${tx('teach.about')}</p>
      <h2 class="h-sec">${tx('about.sourced')}</h2>
      <p>${tx('about.sourced.1')}</p>
      <p>${tx('about.sourced.2', { links: total, kinds: byKind })}</p>
      <p>${tx('about.sourced.3')}</p>
      <h2 class="h-sec">${tx('about.pictures')}</h2>
      <p>${tx('about.pictures.1')}</p>
      <p>${tx('about.pictures.2')}</p>
      ${held ? `<p>${tx('about.pictures.archive')}</p>` : ''}
      ${Object.keys(portraits).length ? `<p>${tx('about.portraits')}</p>` : ''}
      ${toursNow().length ? `<p>${tx('about.tour')}</p>` : ''}
      ${held ? `<h2 class="h-sec">${tx('about.credits')}</h2><p>${tx('about.credits.1', { n: held })}</p>${creditsList()}` : ''}
      <h2 class="h-sec">${tx('about.corrections')}</h2>
      <p>${rich('about.corrections.1', { a: `${REPO}/issues`, b: REPO })}</p>
      <h2 class="h-sec">${tx('about.helped')}</h2>
      ${helped.map((x) => `<p>${rich(x.key, { a: x.url })}</p>`).join('')}
      <h2 class="h-sec">${tx('about.licence')}</h2>
      <p>${rich('about.licence.1', { a: LICENCE }, { name: AUTHOR })}</p>
      <p>${tx('about.licence.2')}</p>
      <p>${tx('about.removal.1', { email: portraitEmail }).replace(portraitEmail, `<a href="mailto:${portraitEmail}">${portraitEmail}</a>`)}</p>
      <p class="small muted">${tx('about.thanks')}</p>
      <p class="small muted">${tx('about.author', { name: AUTHOR })}</p>
      <p class="small muted">${tx('about.counted')}</p>
      ${changedOn()}
    </section>
    <section class="stack prose" style="--gap: 12px">
      <h2 class="h-sec">${tx('about.room')}</h2>
      <p>${tx('about.room.1')}</p>
      <p>${tx('about.room.2')}</p>
      <p>${tx('about.room.3')}</p>
      <p class="small muted">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, <a href="https://overturemaps.org/">Overture Maps</a>, <a href="https://www.scne.es/">scne.es</a>, <a href="https://www.icgc.cat/">Institut Cartogràfic i Geològic de Catalunya</a></p>
      ${appHtml()}
      ${keepHtml()}
    </section>
  </div>
</div>`, undefined, 'about');
  void showKeep();
}

// ---------- walk: the whole museum in one hall ----------
/**
 * `toured` is a guided tour to take up in the halls, at one of its parts. In a language that does not tell the
 * tour, its address opens the walk on the tour's trail.
 */
/**
 * A piece inside someone else's page, in an iframe: the stage alone, filling the frame, with the name of the piece
 * and a way into the museum. It is the piece's own page with everything but the stage put away, so it works as the
 * stage does, in every language: `?embed#embed-nixie-tube`, `ca/?embed#embed-nixie-tube`.
 */
function embedView(id: string): void {
  const p = pieces.find((x) => x.id === id);
  if (!p) return notFound();
  document.documentElement.classList.add('embedded');
  const pupil = trial && new URLSearchParams(location.search).has('pupil');
  document.documentElement.classList.toggle('pupil-model', pupil);
  pieceView(id);
  if (pupil) return;
  const own = new URL(link(`piece-${p.id}`), document.baseURI).href;
  document.querySelector('.stage .m-view')?.insertAdjacentHTML('beforeend', `<a class="embed__name" href="${own}" target="_blank" rel="noopener">${esc(said.piece(p).name)}<span>${tx('site.name')}</span></a>`);
}

/** The code that puts a piece into another page. */
const embedCode = (id: string, name: string): string => {
  const at = new URL(`./${langNow().code === 'en' ? '' : `${langNow().code}/`}?embed#embed-${id}`, new URL('./', document.baseURI)).href;
  return `<iframe src="${at}" title="${esc(name)}" width="640" height="480" style="border:0;max-width:100%" allow="fullscreen; xr-spatial-tracking" loading="lazy"></iframe>`;
};
document.addEventListener('click', (e) => {
  const open = (e.target as Element).closest<HTMLButtonElement>('[data-embed]');
  if (open) {
    const box = document.getElementById('embed-code');
    if (!box) return;
    box.hidden = !box.hidden;
    open.setAttribute('aria-expanded', String(!box.hidden));
    const area = box.querySelector('textarea')!;
    area.value = embedCode(open.dataset.embed!, open.dataset.title ?? '');
    if (!box.hidden) { area.focus(); area.select(); }
    return;
  }
  const copy = (e.target as Element).closest<HTMLButtonElement>('[data-embed-copy]');
  if (copy) {
    const area = copy.parentElement!.querySelector('textarea')!;
    void navigator.clipboard?.writeText(area.value).then(() => { copy.textContent = t('embed.copied'); setTimeout(() => { if (copy.isConnected) copy.textContent = t('embed.copy'); }, 2200); }, () => { area.select(); });
  }
});


/** The words under an object. They name no control, and hold no link: whoever reads them has the object above and its keys below. */
function pieceWords(id: string): string {
  const x = said.piece(pieceById(id)!);
  return `<p class="m-lead">${esc(x.lead)}</p><h2>${tx('piece.look')}</h2><p>${esc(keyed(id, x.look))}</p><h2>${tx('piece.how')}</h2>${x.how.map((l) => `<p>${esc(l)}</p>`).join('')}
<h2>${tx('piece.good')}</h2><ul>${x.good.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><h2>${tx('piece.bad')}</h2><ul>${x.bad.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;
}

/** One thing worth repeating about an object. */
const factHtml = (id: string): string => facts[id] ? `<section class="stack" style="--gap: 8px"><h2>${tx('piece.fact')}</h2><p class="m-lead"${standIn.fact(id)}>${esc(said.fact(id, facts[id].text))}</p></section>` : '';

/** The record of an object. */
const cardHtml = (p: Piece): string => {
  const x = said.piece(p), hall = hallById(p.hall), row = (k: string, v: string) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  return `<dl class="card">${row(tx('card.no'), inv(p))}${row(tx('card.year'), esc(x.yearText ?? String(p.year)))}${row(tx('nav.halls'), `${hall.id}. ${esc(said.hall(hall).name)}`)}${x.aka ? row(tx('piece.aka', { names: '' }).replace(/[\s:.]+$/, ''), esc(x.aka)) : ''}${row(tx('card.origin'), esc(x.origin))}${row(tx('card.status'), `${esc(said.status(p.status))}. ${esc(x.statusNote)}`)}${row(tx('card.principle'), esc(said.principle(p.principle)))}${p.needs.length ? row(tx('card.properties'), esc(p.needs.map((n) => said.need(n)).join('. '))) : ''}</dl>`;
};

/** Everything else that is known of an object: its record, its people, its pictures and sounds, its sources, and what can be done with it. */
function pieceMore(id: string): { html: string; wire(root: HTMLElement): () => void } {
  const p = pieceById(id)!, x = said.piece(p), fact = facts[id];
  const credit = people[id], told = credit ? said.credit(id, credit) : undefined, sources = [...p.sources];
  for (const extra of [...(fact ? [fact.source] : []), ...(credit?.sources ?? [])]) if (!sources.some((src) => src.url === extra.url)) sources.push(extra);
  const html = `
${credit && told ? `<section class="people stack" style="--gap: 8px"><h2>${tx('piece.people')}</h2><ul class="people__list">${credit.people.map((e, k) => entryHtml(id, e, told.did[k])).join('')}</ul>${linesHtml(id)}${told.note ? `<p class="people__note"${standIn.people(id)}>${esc(told.note)}</p>` : ''}</section>` : ''}
${factHtml(id)}
${soundSection(sounds[id])}
${unlinked(archiveSection(id))}
${cardHtml(p)}
<div class="m-do"><button type="button" class="m-key m-key--row" data-share="${link(`piece-${id}`)}" data-title="${esc(x.name)}">${tx('piece.share')}</button>
<button type="button" class="m-key m-key--row" data-ar hidden>${tx('stage.ar')}</button><button type="button" class="m-key m-key--row" data-vr hidden>${tx('walk.vr')}</button>
<button type="button" class="m-key m-key--row" data-embed="${id}" data-title="${esc(x.name)}" aria-expanded="false" aria-controls="embed-code">${tx('embed.button')}</button>
<div class="embed-code" id="embed-code" hidden><p>${tx('embed.says')}</p><textarea readonly rows="3" aria-label="${tx('embed.button')}"></textarea><button type="button" class="m-key m-key--row" data-embed-copy>${tx('embed.copy')}</button></div></div>
<section class="stack" style="--gap: 6px"><h2>${tx('piece.sources')}</h2><ol class="sources">${sourceItems(sources)}</ol></section>`;
  return {
    html,
    wire(root) {
      const unwire = wireArchive(root, id, x.name), unsound = wireSounds(root), ar = root.querySelector<HTMLButtonElement>('[data-ar]')!;
      void canShowInRoom().then((yes) => { ar.hidden = !yes; });
      ar.addEventListener('click', () => { void import('./three/ar').then(({ showInRoom }) => showInRoom(id, { hint: t('stage.ar.hint'), placed: t('stage.ar.placed'), close: t('stage.close') })).catch(() => { ar.textContent = t('stage.ar.fail'); }); });
      return () => { unwire(); unsound(); };
    },
  };
}

/**
 * The hall, where every object is looked at. The address of an object opens it up close to that object, the address
 * of a hall in front of the first object there, and the walk at the first of all. `toured` is a guided tour to take
 * up, at one of its parts. In a language that does not tell the tour, its address opens the hall at its first stop.
 */
function hallOf(at: { start?: string; up?: boolean; hall?: number; trip?: import('./walk').HallOptions['trip']; toured?: { tour: Tour; part: string } }): void {
  const { toured } = at;
  let start = at.start;
  if (toured) {
    if (toured.tour.draft) preview();
    const stops = tourStops(toured.tour);
    start = (toured.part === 'end' ? stops.at(-1) : stops.find((x) => x.id === toured.part) ?? stops[0])?.id;
  }
  const from = start ? pieceById(start) : at.hall ? inHall(at.hall)[0] : pieces[0];
  if (!from) return notFound();
  const gl = new URLSearchParams(location.search).get('gl'), asked = !!toured && justAsked();
  screen(`<div id="hall"><div class="m-view"><img class="m-view__still" src="${at.up ? poster(from.id, 760) : hallPic(1600)}" alt="" fetchpriority="high" decoding="async"></div></div>`, from.hall, [], 'm-object');
  const host = document.getElementById('hall')!;
  let hall: import('./walk').Hall | null = null, gone = false, tourTitle = toured ? said.tour(toured.tour)?.title : undefined;
  const title = (id: string) => { document.title = titled(tourTitle ?? t('title.piece', { name: said.piece(pieceById(id)!).name })); };
  says(at.hall ? said.hall(hallById(at.hall)).intro.slice(0, 200) : said.piece(from).lead);
  title(from.id);
  // the choice between day and night comes back with the first object. A link can bring its own
  const light = new URLSearchParams(location.search).get('lights'), want = light === 'off' || light === 'on' ? light === 'on' : preferredLights;
  if (want !== lightsOn) setLights(want, false);
  const heard = (on: boolean) => hall?.setLights(on);
  lightListeners.add(heard);
  void import('./walk').then(({ openHall }) => {
    if (gone) return;
    hall = openHall(host, {
      start: from.id, up: at.up, hall: at.hall, lights: lightsOn, setLights: (on) => setLights(on),
      // it comes up by itself wherever the device draws 3D with its graphics chip and the visitor is not saving data or
      // power. Anywhere else the first touch asks for it. Whoever wants less motion has it too, without the motion
      auto: !!shared.engine?.gallery || wants3d(), never: gl === 'off',
      tour: toured && { id: toured.tour.id, part: toured.part }, asked, trip: at.trip,
      words: pieceWords, more: pieceMore, poster: (id, on) => poster(id, 760, on), onAt: title, onTour: (name) => { tourTitle = name; },
    });
    measure();
  }).catch(() => { hush(); host.insertAdjacentHTML('beforeend', `<p class="m-say">${tx('walk.fail')}</p>${dock([wayOut()])}<div class="m-words">${pieceWords(from.id)}</div>`); measure(); });
  leave = () => { gone = true; lightListeners.delete(heard); hall?.close(); hush(); };
}


function notFound(): void {
  lost = true;
  document.title = titled(t('missing.page'));
  // one letter off a piece or a person, and the page names the place the visitor most likely meant
  const typed = typedPath(), m = /^(piece|person)\/([a-z0-9-]+)$/.exec(typed);
  const near = m ? closest(m[2], m[1] === 'piece' ? pieces.map((p) => p.id) : persons.map((x) => x.slug)) : undefined;
  const meant = near ? `<p class="prose">${rich('missing.near', { a: link(`${m![1]}-${near}`) }, { name: m![1] === 'piece' ? said.piece(pieces.find((p) => p.id === near)!).name : personBySlug(near)!.name })}</p>` : '';
  shell(`<div class="pagehead"><h1 class="title">${tx('missing.title')}</h1>${meant}<p class="prose">${rich('missing.text', { a: link(''), b: link('index') })}</p></div>`);
}

/** The word in `list` fewest edits away from `word`, if it is no more than two edits and a third of the word away. */
function closest(word: string, list: string[]): string | undefined {
  const far = (a: string, b: string) => {
    let row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  };
  let best: string | undefined, least = Math.min(2, Math.ceil(word.length / 3));
  for (const w of list) { const d = far(word, w); if (d <= least) { best = w; least = d - 1; } }
  return best;
}

// ---------- contact sheet, for checking every model at once ----------
async function sheet(q: URLSearchParams): Promise<void> {
  const on = q.get('lights') !== 'off';
  const size = Number(q.get('size') ?? 240);
  const only = q.get('ids')?.split(',');
  const num = (k: string) => (q.has(k) ? Number(q.get(k)) : undefined);
  const view = q.has('view') ? { view: q.get('view')! } : q.has('az') ? { az: num('az'), el: num('el'), zoom: num('zoom') } : undefined;
  const w = num('w') ?? size, h = num('h') ?? size;
  root.dataset.lights = on ? 'on' : 'off';
  app.innerHTML = `<div id="grid" style="display:grid;grid-template-columns:repeat(auto-fill,${q.has('w') ? Number(q.get('w')) : size}px);gap:4px;padding:4px"></div>`;
  const grid = document.getElementById('grid')!;
  const { thumb } = await three();
  for (const p of pieces) {
    if (only && !only.includes(p.id)) continue;
    // every named view of every piece, each beside the whole piece: `#sheet?view=*`
    if (q.get('view') === '*') {
      for (const v of [undefined, ...viewsOf(p.id)]) {
        const url = await thumb(p.id, hallColour(p.hall), on, size, { view: v?.id, az: v ? undefined : 24, el: v ? undefined : 10, zoom: v ? undefined : 1, no: p.hall, w, h });
        grid.insertAdjacentHTML('beforeend', `<figure style="margin:0"><img src="${url}" width="${w}" height="${h}" alt=""><figcaption style="font:600 11px var(--text)">${inv(p)} ${p.id} ${v ? `${v.kind}: ${v.id}` : ''}</figcaption></figure>`);
      }
      continue;
    }
    // a named view: only the pieces that have it
    if (view && 'view' in view && !viewsOf(p.id).some((v) => v.id === view.view)) continue;
    const shot = view || q.has('w') ? { ...view, no: p.hall, w, h } : undefined;
    const url = await thumb(p.id, hallColour(p.hall), on, size, shot);
    grid.insertAdjacentHTML('beforeend', `<figure style="margin:0"><img src="${url}" width="${w}" height="${h}" alt=""><figcaption style="font:600 11px var(--text)">${inv(p)} ${p.id}</figcaption></figure>`);
  }
  document.body.dataset.ready = '1';
}

// ---------- router ----------
/**
 * The visitor's place. Each entry of the browser's history that the museum has drawn carries a number, its seat,
 * and how far down the page was scrolled is kept by seat while the page stays open.
 */
let seat = 0, newest = Date.now();
const places = new Map<number, number>();
window.addEventListener('scroll', () => { places.set(seat, window.scrollY); }, { passive: true });
window.addEventListener('pagehide', () => { try { sessionStorage.setItem(`y ${seat}`, String(Math.round(window.scrollY))); } catch { /* the place is not kept */ } });
const keptY = (n: number): number | undefined => { try { const v = sessionStorage.getItem(`y ${n}`); return v === null ? undefined : Number(v); } catch { return undefined; } };

/** Set by the page that says there is nothing at an address. */
let lost = false;
let teaching: typeof import('./teaching') | undefined;
function route(): void {
  // Equipment, checklists and filtering are only needed on the teachers' page.
  if (trial && nameNow() === 'teach' && !teaching) {
    void import('./teaching').then(module => {
      teaching = module;
      if (nameNow() === 'teach') route();
    }, () => {
      if (nameNow() === 'teach' && document.querySelector('[data-plain]')) {
        document.documentElement.classList.remove('js');
        leaveAsSent();
      }
    });
    return;
  }
  leave?.(); leave = null;
  // the place the address names: hall-2, piece-nixie-tube, index, about, walk, and nothing at all for the entrance
  const [name, query] = nameNow().split('?');
  lost = false;
  const hall = /^hall-(\d)$/.exec(name), piece = /^piece-([a-z0-9-]+)$/.exec(name), walk = /^walk(?:-([a-z0-9-]+))?$/.exec(name), words = /^words-([a-z0-9-]+)$/.exec(name), visited = /^visit(?:-([a-z0-9-]+))?$/.exec(name), toured = tourAt(name);
  const activity = /^pupil-([a-z0-9-]+)-(try|work|guess|argue)$/.exec(name);
  const person = /^person-([a-z0-9-]+)$/.exec(name);
  if (name === 'sheet') { void sheet(new URLSearchParams(query ?? '')); return; }
  if (name === 'vista') { void import('./three/vista').then(({ landscape }) => landscape()).then(({ land, lights }) => { app.innerHTML = ''; for (const cv of [land, lights]) { cv.style.cssText = 'display:block;width:4096px;background:#cfd6dc;margin-bottom:8px'; app.append(cv); } lights.style.background = '#0a1020'; document.body.dataset.ready = '1'; }); return; }
  // the workshop that photographs the pieces for the walk: `scripts/cutouts.mjs` drives it
  if (name === 'cutouts') { void import('./three/walk/photo').then(({ workshop }) => workshop(app)); return; }
  const embedded = /^embed-([a-z0-9-]+)$/.exec(name);
  if (embedded) { embedView(embedded[1]); return; }
  // The index needs the history entry before drawing its results.
  const st = history.state as { seat?: number } | null;
  seat = typeof st?.seat === 'number' ? st.seat : ++newest;
  if (!name) entrance();
  else if (hall) hallView(Number(hall[1]));
  else if (piece) { if (trial && classroom!.notesFor(school(), piece[1]).length) pieceView(piece[1]); else if (pieceById(piece[1])) hallOf({ start: piece[1], up: true }); else notFound(); }
  else if (name === 'index' || name === 'depot') depot();
  else if (trial && name === 'teach' && classroom!.hasTeaching(school())) {
    document.title = titled(t('teach.title'));
    says(t('teach.intro'));
    shell(teaching!.teach(school()));
    teaching!.wireTeach(school());
  }
  else if (trial && activity && classroom!.hasTeaching(school())) {
    const [, id, kind] = activity;
    const n = classroom!.notesFor(school(), id).find(n => n.kind === kind);
    if (!n) notFound();
    else {
      const words = school();
      document.title = titled(words.piece(pieceById(id)!).name + ' · ' + t(`class.${n.kind}`));
      says(words.classroom(`piece.${id}.class.${kind}.hook`) ?? n.hook);
      app.innerHTML = `<main id="main" tabindex="-1">${classroom!.pupilPage(words, id, n)}</main>`;
      const screen = app.querySelector<HTMLButtonElement>('[data-screen]')!;
      screen.hidden = !document.fullscreenEnabled;
      screen.onclick = () => {
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen().catch(() => { screen.hidden = true; });
      };
      const paper = app.querySelector<HTMLButtonElement>('[data-paper]')!;
      paper.hidden = false;
      paper.onclick = () => window.print();
    }
  }
  else if (name === 'about') about();
  else if (name === 'people') peopleView();
  else if (person) personView(person[1]);
  else if (walk) hallOf({ start: walk[1] });
  else if (toured) hallOf({ toured: resumed(toured) });
  else if (words) wordsView(words[1]);
  else if (visited) visitView(visited[1]);
  else notFound();
  // The address bar is brought to the address this place is written with: an old address with a # becomes the
  // folder of the place, and the language in use stands in front. An address with nothing behind it is left alone.
  const place = name === 'depot' ? 'index' : name;
  if (shown?.startsWith('pupil-') && !activity) document.querySelector('meta[name="robots"][content="noindex"]')?.remove();
  settle(lost ? null : place);
  const skip = document.querySelector<HTMLAnchorElement>('a.skip');
  if (skip) {
    skip.href = new URL('#main', location.href).href;
    skip.textContent = t('site.skip');
  }
  // A place with words of its own has a page of its own on the server. That is the address a search engine should
  // take for it. The walk, a tour under way and the short visit are states of the entrance.
  const own = !lost && !link(place).includes('#');
  const canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canon) canon.href = new URL(link(own ? place : ''), document.baseURI).href;
  // what the page as the server sent it says of itself to a search engine is true of that place only
  for (const data of document.querySelectorAll<HTMLElement>('script[type="application/ld+json"]')) if (data.dataset.place !== `${langOfAddress()} ${place}`) data.remove();
  fitPlates();
  // A new place opens at its top. A place the visitor comes back to, with Back or Forward, or that is drawn again
  // in another language, opens where they left it.
  // a page reloaded into a newer build, or by the visitor, comes back where it was read: the place is kept for the tab
  if (typeof st?.seat === 'number') window.scrollTo({ top: places.get(seat) ?? keptY(seat) ?? 0, behavior: 'instant' });
  else {
    try { history.replaceState({ ...(history.state as object | null ?? {}), seat }, ''); } catch { /* the place is not kept */ }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  // After a step inside the site the link that was pressed is gone, and focus with it. A screen reader or a
  // keyboard starts at the new heading. A piece or a short visit starts at its labelled main region.
  const was = document.activeElement;
  if (shown !== null && (!was || was === document.body || !was.isConnected)) {
    const h = app.querySelector('h1'), main = document.getElementById('main')!;
    // A person can be credited on several pieces. Prefer the link in the restored viewport.
    const links = st?.seat && /^(piece|person)-[a-z0-9-]+$/.test(shown)
      ? [...app.querySelectorAll<HTMLElement>(`a:is(.tile, .row, .showcase__link, .person__bio, .who__piece a):not([hidden])[href="${link(shown)}"]`)] : [];
    const back = links.find((el) => {
      const rect = el.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < innerHeight;
    }) ?? links[0];
    const target = back ?? (h && !app.querySelector('.stage') ? h : main);
    if (target === main && h) { h.id ||= 'page-title'; main.setAttribute('aria-labelledby', h.id); }
    if (!back) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    // The browser can restore its own scroll position after popstate. Once it has, account for
    // a language change or resize that moved the link, unless the visitor has already moved on.
    if (back) requestAnimationFrame(() => {
      if (document.activeElement === back) back.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    });
  }
  if (piece && !st?.seat && location.hash.startsWith('#in-class-')) {
    const prompt = document.getElementById(location.hash.slice(1));
    prompt?.focus({ preventScroll: true });
    prompt?.scrollIntoView();
  }
  document.body.dataset.ready = '1';
  shown = name;
}

/**
 * From one page to the next, the way a visitor steps from the hall up to a piece: the picture they chose is carried
 * from its place in the list to the stand, and on the way back from the stand to its place. The rest of the page
 * changes under it in a short fade. Where the browser cannot do this, or the visitor has asked for stillness, the
 * page simply changes.
 */
let shown: string | null = null;
async function go(): Promise<void> {
  const destination = nameNow();
  if (destination.startsWith('person-') && !profiles) {
    await loadProfiles();
    // Back or another link may have won the race with the download.
    if (nameNow() !== destination) return;
  }
  if (motion.matches || typeof document.startViewTransition !== 'function') return route();
  const pictureOf = (name: string) => (/^piece-[a-z0-9-]+$/.test(name) ? document.querySelector<HTMLElement>(`a.tile[href="${link(name)}"] img`) : null);
  const carry = (img: HTMLElement | null) => img?.style.setProperty('view-transition-name', 'stage');
  const from = shown ?? '';
  carry(pictureOf(nameNow()));
  const change = document.startViewTransition(() => { route(); carry(pictureOf(from)); });
  const settle = () => { for (const img of document.querySelectorAll<HTMLElement>('a.tile img')) img.style.removeProperty('view-transition-name'); };
  change.finished.then(settle, settle);
  // a visitor who steps on before the change is over cuts it short, and that is no error
  change.ready.catch(() => undefined);
}

/**
 * The name of a hall is a single long word in some languages, and a plate cannot break a word. Where a plate would
 * be wider than the page, its lettering is made smaller until it fits. The plate of a piece is as wide as its column
 * and cannot grow: there a word too long for it would stick out of the plate, and is made smaller in the same way.
 */
function fitPlates(): void {
  for (const title of document.querySelectorAll<HTMLElement>('.plate .plate__title')) {
    title.style.fontSize = '';
    const plate = title.closest<HTMLElement>('.plate')!, within = plate.parentElement!;
    for (let i = 0; i < 6; i++) {
      const box = getComputedStyle(title), spill = title.scrollWidth - title.clientWidth;
      if (spill > 0.5) {
        const left = parseFloat(box.paddingLeft), room = title.clientWidth - left - parseFloat(box.paddingRight);
        title.style.fontSize = `${Math.max(15, (parseFloat(box.fontSize) * (room - 1)) / (title.scrollWidth - left))}px`;
        continue;
      }
      const over = plate.getBoundingClientRect().right - within.getBoundingClientRect().right, wide = title.getBoundingClientRect().width;
      if (over < 0.5 || wide < 40) break;
      title.style.fontSize = `${Math.max(15, (parseFloat(getComputedStyle(title).fontSize) * (wide - over - 1)) / wide)}px`;
    }
  }
}
let fitting = 0;
window.addEventListener('resize', () => { cancelAnimationFrame(fitting); fitting = requestAnimationFrame(fitPlates); });

root.dataset.lights = lightsOn ? 'on' : 'off';
// the museum as an app: wired before the router, so that a newer build can answer a change of page before the router does
wireApp();
wireKeep();
// a link onto a trail takes the trail with it, wherever the link stands
document.addEventListener('click', keepTrail);
// Share: the address of a piece's own page goes to the device's share sheet, or to the clipboard where there is none
document.addEventListener('click', (e) => {
  const btn = (e.target as Element).closest<HTMLButtonElement>('[data-share]');
  if (!btn) return;
  const url = new URL(btn.dataset.share ?? './', document.baseURI).href, title = btn.dataset.title ?? document.title;
  if (typeof navigator.share === 'function') { void navigator.share({ title, url }).catch(() => undefined); return; }
  void navigator.clipboard?.writeText(url).then(() => {
    btn.textContent = t('piece.copied');
    setTimeout(() => { if (btn.isConnected) btn.textContent = t('piece.share'); }, 2200);
  }, () => undefined);
});
void findKept();
// a link to a place of the museum, a step back or forward, a new name after the #: the place is drawn
wirePlaces(go);
/** A short word to the visitor at the top of the page, read out by a screen reader, gone after a few seconds. */
function note(text: string): void {
  const el = document.createElement('p');
  el.className = 'pagenote'; el.setAttribute('role', 'status');
  document.querySelector('.top')?.after(el);
  // a status said into a box that is already there is read; one that arrives with its words may not be
  requestAnimationFrame(() => { el.textContent = text; });
  window.setTimeout(() => el.remove(), 7000);
}
// choosing a language draws the same page again in it, and leaves the keyboard where it was: on the menu
let languageChange: AbortController | undefined;
wireLangMenu((code) => {
  languageChange?.abort();
  if (code === langNow().code) return;
  languageChange = new AbortController();
  const { signal } = languageChange;
  void useLang(code, { keep: true, signal, classroom: trial }).then((got) => {
    if (signal.aborted) return;
    // The visitor may already be typing by the time the language arrives.
    const y = window.scrollY, active = document.activeElement;
    const typing = active instanceof HTMLInputElement && active.type === 'search';
    const redirect = trial && nameNow() === 'teach' && !classroom!.hasTeaching(school());
    if (redirect) goTo(link('index'));
    else route();
    window.scrollTo({ top: redirect ? 0 : y, behavior: 'instant' });
    if (active?.id === 'lang') document.getElementById('lang')?.focus({ preventScroll: true });
    if (typing) {
      const input = app.querySelector<HTMLInputElement>('input[type=search]');
      input?.focus({ preventScroll: true });
      input?.setSelectionRange(active.selectionStart, active.selectionEnd);
    }
    if (!got) note(t('lang.offline'));
  });
});
// the two faces every page is set in. The page that opens this one has already asked for them
const faces = () => Promise.all([document.fonts.load('800 40px "Sofia Sans Extra Condensed Variable"'), document.fonts.load('500 16px "Sofia Sans Variable"')]).catch(() => undefined);
// The faces are asked for early and are often here before this script is. The first page is then drawn in a turn
// of its own, and not in the turn that read the script: two short pieces of work, where one long one would hold
// up a slow phone.
// the language the address names, and for an address that names none the visitor's own
const named = langOfAddress(), sent = document.documentElement.lang;
async function loadClassroom() {
  if (!trial) return;
  try {
    const [module] = await Promise.all([import('./classroom'), import('./styles/class.css')]);
    Object.assign(en, module.classUi);
    classroom = module;
  } catch {
    // The static teacher page and handouts also work without scripts.
  }
}
void Promise.all([useLang(named || (trial ? 'en' : wanted()), { classroom: trial }), faces(), loadProfiles(), loadClassroom()]).then(([got]) => {
  if (trial && !classroom) {
    // Offline the worker can only return the entrance on a first classroom
    // visit. Render the requested museum label instead of that entrance.
    if (nameNow().startsWith('piece-') && !document.querySelector('[data-plain] .lesson')) {
      trial = false;
    } else {
      document.documentElement.classList.remove('js');
      leaveAsSent();
      return;
    }
  }
  // Keep the server's own translation or biography at its canonical address if its script failed.
  // Offline the worker sends the English entrance for every address. Draw the requested page over it.
  const place = nameNow();
  const missingWords = (!got && named) || (!profiles && place.startsWith('person-'));
  if (missingWords && document.querySelector('[data-plain]') &&
      document.querySelector('script[data-place]')?.getAttribute('data-place') === `${named} ${place}`) {
    document.documentElement.lang = sent;
    document.documentElement.classList.remove('js');
    leaveAsSent();
    return;
  }
  return breathe().then(() => {
    // Keep a skip already made on the static page when the app replaces its main.
    const skipped = document.activeElement?.id === 'main' || location.hash === '#main';
    route();
    if (skipped) document.getElementById('main')?.focus();
  });
});
