import { trails } from './data/trails';
import { hallById, halls } from './data/halls';
import { inHall, pieceById, pieces } from './data/pieces';
import { tourStops, type Tour, type TourPart } from './data/tours';
import { viewsOf } from './data/views';
import { visit } from './data/visit';
import { onTap } from './tap';
import { brief } from './brief';
import { centre, filmHtml, hallKey, nameTags, onPhone, onTurned, sheet } from './film';
import { acts, app, lay, leaveScreen, onLeave, screen, setKey, titled, toTop, type Key } from './frame';
import { putOn, wear, wearing } from './glasses';
import { keyTaken } from './hands';
import { esc } from './html';
import { icon } from './icons';
import { said, standIn, t, tx } from './i18n';
import { plateHtml, wordsHtml } from './label';
import { doorSigns } from './door-signs';
import { doorPic, doorSet, isDay, onLights, ownLight, poster, posterSet, setDay } from './lights';
import { beenInHall, carry, carryClose, carryOver, clearLeft, hallAhead, hallStands, openHall, stepUpTo, upIn } from './open-hall';
import { drawStand, evenPlates } from './still';
import { markSvg } from './mark';
import { placeOf } from './three/walk/plan';
import { giveBack, goTo, link, stepNow, stepTo } from './place';
import { asked3d, still, wants3d } from './power';
import { captionAt, clipOf, hush, justAsked, keepStop, keepVoice, preview, ready, resumed, speak, tourAt, tourName, voice, wantsVoice } from './tour';
import { comeUp, fromBehind, goPlace, inDark, nextCloseUp, sideOf, stopTurning, throughGlass, turnOn, turnRound } from './turning';
import type { Gallery } from './three/walk/gallery';

/**
 * The building: the door, and the one hall behind it. A visitor comes in, stands in front of an object, steps up to
 * it, looks closer, and steps back the same way. The place and the row of keys are the same all the while.
 *
 * Where the visitor is follows from the address and the entry of the browser's history (place.ts), and from nothing
 * else: a key writes the next place there, and `move` brings the hall to it. So the back button of a phone, the Step
 * back key and a link from outside all arrive at the same places in the same way.
 */

/** Bring the hall up while the visitor looks at something else, so that nobody waits for it. Not where it waits to be asked for: with low power or saved data. */
export function getReady(picture?: HTMLImageElement): void {
  if (hallStands()) return;
  // the page comes first, with whatever the visitor does at once
  const idle = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 200));
  idle(() => { if (!inHallNow() && wants3d()) void hallAhead({ start: pieces[0].id, day: isDay(), picture }); });
}

// ---------- the door ----------
/**
 * The mark of the museum stands beside its name on a phone and above it on a computer. It is there to be looked at, and takes nothing
 * from the rest: the name beside it is a little smaller, so that the picture below keeps its height, and where there is no room for it,
 * as with a long name or large text, it is not there.
 */
function hangMark(top: HTMLElement): void {
  const fit = () => {
    const h1 = top.querySelector('h1')!, whole = () => h1.scrollWidth <= h1.clientWidth + 1;
    top.dataset.mark = 'none'; top.style.removeProperty('--less');
    const plain = top.offsetHeight, foot = app.querySelector<HTMLElement>('.dock')!, view = app.querySelector('.view')!.getBoundingClientRect(), box = top.getBoundingClientRect();
    // beside the picture there may be as much of it as the window holds above the keys. Over the picture it is to be no higher than before
    const beside = view.right <= box.left + 1 || view.left >= box.right - 1, most = beside ? innerHeight - foot.offsetHeight : plain + 3;
    const lines = () => Math.round(h1.offsetHeight / parseFloat(getComputedStyle(h1).lineHeight)), before = lines(), name = h1.offsetHeight;
    // as high as the name it stands beside, or, beside a name of one line, as the name and the sentence together
    const sizes = [1, .94, .88, .82].flatMap((less) => [['beside', less, Math.min(74, name)], ['across', less, 74]] as [string, number, number][]);
    for (const [mark, less, size] of [...(beside ? [['above', 1, 132]] : []), ...sizes] as [string, number, number][]) {
      if (size < 54) continue;
      top.dataset.mark = mark; top.style.setProperty('--less', String(less)); top.style.setProperty('--mark', `${size}px`);
      if (whole() && top.offsetHeight <= most && lines() <= before) return;
    }
    top.dataset.mark = 'none'; top.style.removeProperty('--less');
  };
  fit();
  let soon = 0;
  const again = () => { cancelAnimationFrame(soon); soon = requestAnimationFrame(fit); };
  window.addEventListener('resize', again); void document.fonts.ready.then(() => { if (top.isConnected) again(); });
  onLeave(() => { cancelAnimationFrame(soon); window.removeEventListener('resize', again); });
}

/** The switch of the lights: a small round key in the corner of the picture. It has words only where it matters how light it is. */
function lampSays(lamp: HTMLElement, words = ''): void {
  const does = t(isDay() ? 'key.dark' : 'key.light');
  lamp.innerHTML = `${icon(isDay() ? 'dark' : 'light')}${words ? `<span>${esc(words)}</span>` : ''}`;
  lamp.toggleAttribute('data-word', !!words); lamp.title = does; lamp.setAttribute('aria-label', words && words !== does ? `${does}. ${words}` : does);
}

export function door(): void {
  screen({
    kind: 'door', title: t('site.title'),
    top: `<div class="scr__top hello">${markSvg('hello__mark')}<h1>${tx('site.name')}</h1><p>${tx('door.hello')}</p></div>
<div class="view view--door" data-act="in"><div class="door__pic"><img data-door src="${doorPic(1600)}" srcset="${doorSet()}" sizes="(min-width: 900px) 70vw, 180vh" width="1600" height="900" alt="${tx('door.picture')}" fetchpriority="high" decoding="async">${doorSigns()}</div><button type="button" class="chip chip--go">${icon('next')}<span>${tx('door.in')}</span></button><button type="button" class="round lamp" data-act="light"></button></div>`,
    keys: [
      // on a phone the halls and the box to search in are one page
      ...(onPhone() ? [] : [{ act: 'find', icon: 'find', word: t('key.find') } as Key]), { act: 'halls', icon: 'halls', word: t('key.halls') },
      { act: 'language', icon: 'language', word: t('lang.label') }, { act: 'about', icon: 'about', word: t('key.about') },
    ],
  });
  hangMark(app.querySelector<HTMLElement>('.hello')!);
  const lit = () => lampSays(app.querySelector<HTMLElement>('.lamp')!);
  lit(); onLeave(onLights(lit));
  getReady(app.querySelector<HTMLImageElement>('[data-door]')!);
  acts({ light: () => setDay(!isDay()), in: () => stepTo(onPhone() ? 'hall-1' : `walk-${pieces[0].id}`), find: () => stepTo('index'), halls: () => stepTo('halls'), language: () => stepTo('language'), about: () => stepTo('about') });
}

// ---------- where the visitor is ----------
interface At {
  id: string;
  /** 0 in front of the object, 1 stepped up to it, 2 and more looking closer. */
  up: number;
  view?: string;
  /** The whole of this hall is shown, and no object in it is singled out: how a phone opens a hall. */
  whole?: number;
  /** Another way through the hall than from each object to the next. */
  by?: { tour: Tour; part: TourPart } | { visit: number };
  /** A piece in someone else's page: the picture and its keys, and no way into the rest of the building. */
  alone?: boolean;
}

/** The place in the building that a name stands for, or nothing where it is no place in the building. */
function placeAt(name: string): At | undefined {
  const params = new URLSearchParams(location.search), step = stepNow();
  const known = (id: string | undefined) => (id && pieceById(id) ? id : undefined);
  const near = (id: string): At => {
    const view = viewsOf(id).find((v) => v.id === (step.view ?? params.get('view')))?.id;
    return { id, up: step.up ?? (view ? 2 : 1), view };
  };
  if (name === 'walk') return { id: pieces[0].id, up: 0, whole: onPhone() ? 1 : undefined };
  const walk = known(/^walk-(.+)$/.exec(name)?.[1]);
  // on a phone one sees a hall whole, or an object from near
  if (walk) return onPhone() ? near(walk) : { id: walk, up: 0 };
  const hall = /^hall-(\d+)$/.exec(name), first = hall && hallById(Number(hall[1])) ? inHall(Number(hall[1]))[0] : undefined;
  if (first) return { id: first.id, up: 0, whole: onPhone() ? first.hall : undefined };
  const piece = known(/^piece-(.+)$/.exec(name)?.[1]);
  if (piece) return near(piece);
  const alone = known(/^embed-(.+)$/.exec(name)?.[1]);
  if (alone) return { ...near(alone), alone: true };
  const asked = tourAt(name);
  if (asked) {
    const { tour, part } = resumed(asked), stops = tourStops(tour);
    if (tour.draft) preview();
    const id = stops.find((s) => s.id === part)?.id ?? stops[part === 'end' ? stops.length - 1 : 0].id;
    // a language that does not tell the tour walks its trail
    return { id, up: step.up ?? 0, view: step.view, by: said.tour(tour) ? { tour, part: tour.parts.find((p) => p.id === part)! } : undefined };
  }
  const short = /^visit(?:-(.+))?$/.exec(name), n = short ? (short[1] ? visit.indexOf(short[1]) : 0) : -1;
  if (n >= 0) return { id: visit[n], up: step.up ?? 0, view: step.view, by: { visit: n } };
  return undefined;
}

const nameOf = (id: string): string => said.piece(pieceById(id)!).name;
const nextOf = (id: string, by = 1): string => pieces[(pieces.findIndex((p) => p.id === id) + by + pieces.length) % pieces.length].id;
/** The name a tour or the short visit gives the place an entry is at. The levels of coming nearer share it. */
const nameBy = (at: At): string | undefined => (!at.by ? undefined : 'tour' in at.by ? tourName(at.by.tour, at.by.part.id) : `visit-${at.id}`);

let move: ((to: At) => void) | undefined;
let shownIn = '';

/** Draw the place in the building that the address names. Says whether it names one. */
export function building(name: string): boolean {
  const at = placeAt(name);
  if (!at) return false;
  const lang = document.documentElement.lang + (at.alone ? ' alone' : '');
  if (move && shownIn === lang) move(at);
  else { leaveScreen(); enter(at); shownIn = lang; }
  return true;
}
/** Whether the hall is on the screen, so that the next place in it is a few steps away and not another page. */
export const inHallNow = (): boolean => !!move;

// ---------- the hall ----------
/** The visitor has turned an object, in this visit. */
let turned = false;
function enter(first: At): void {
  let now = first, hall: Gallery | undefined, alive = true, turn = 0;
  /** Whether the hall is opening, waits to be asked for, is there, or cannot be. */
  let offline = false;
  let state: 'opening' | 'asks' | 'live' | 'flat' = wants3d() || (beenInHall() && asked3d() !== 'off') ? 'opening' : 'asks';
  /** The visitor has walked or looked away, and stands in front of nothing. */
  let astray = false;
  /** Which side of the object is its front, once the visitor has stepped up to it. */
  let front = 28, up = false, borrowed = false;
  /** The place that the dark is for at the moment, or what the address asked for. */
  let lent: string | undefined;
  /** From in front of an object, Look closer steps up to it and then goes on to its first close-up. It was one press, and one press of the back button undoes it. */
  let further: string | boolean = false;
  /** What the visitor asked for from up close, to be done once the whole object is in front of them again. */
  let turning: 'round' | 1 | -1 | undefined;
  /** The visitor has asked for something that has to wait for the hall. Until then nothing says that it is still on its way. */
  let eager = false;
  /** What was asked for up close while the hall was on its way. It is done one after the other once the visitor stands there, as if it were asked for then. */
  const wishes: (() => void)[] = [];
  let granting = 0;
  const grant = () => {
    window.clearTimeout(granting);
    if (wishes.length) granting = window.setTimeout(() => { if (!alive || state !== 'live') return; if (up && !further && !turning) wishes.shift()?.(); grant(); }, still() ? 60 : 900);
  };
  /** The object a step has just sent the visitor to. Until they are there, the ones they pass are not arrivals. */
  let aiming = '', aimed = 0;

  const alone = first.alone;
  const keys: Key[] = [
    { act: 'back', icon: 'out', word: t('key.out') },
    { act: 'closer', icon: 'closer', word: t('walk.near') },
    ...(alone ? [] : [{ act: 'next', icon: 'next', word: t('key.next'), go: true } as Key]),
  ];
  screen({
    kind: 'hall', title: '', keys, hall: pieceById(now.id)!.hall,
    top: `${alone ? '' : '<nav class="film"></nav>'}<div class="scr__top"></div>
<div class="view" id="view"><div class="view__still"><img alt="" fetchpriority="high" decoding="async"></div><p class="view__wait" role="status"></p><button type="button" class="chip" data-act="touch">${icon('up')}<span></span></button>${alone ? '' : `<button type="button" class="round step" data-act="prev" aria-label="${esc(t('archive.previous'))}" title="${esc(t('archive.previous'))}">${icon('left')}</button><button type="button" class="round step step--next" data-act="next">${icon('right')}</button>`}<button type="button" class="chip chip--guide" data-act="listen" hidden></button><button type="button" class="round lamp" data-act="light"></button><div class="corner"><button type="button" class="round" data-act="glasses" aria-pressed="false" aria-label="${esc(t('stage.stereo'))}" title="${esc(t('stage.stereo'))}" hidden>${icon('glasses')}<span aria-hidden="true">3D</span></button><button type="button" class="round" data-act="full" aria-pressed="false" aria-label="${esc(t('key.full'))}" title="${esc(t('key.full'))}">${icon('full')}</button></div>${alone ? '' : `<div class="over over--top"><button type="button" class="pill pill--hall" data-act="place"></button><button type="button" class="pill lamp" data-act="light"></button></div><div class="over over--foot"><button type="button" class="pill" data-act="back">${icon('back')}<span>${tx('key.back')}</span></button><p class="hint" aria-hidden="true">${tx('key.turn')}</p><button type="button" class="pill" data-act="closer">${icon('closer')}<span>${tx('walk.near')}</span></button></div>`}</div>
<p class="gist"></p><p class="view__say" aria-live="polite"></p>`,
    rest: '<div class="words"></div>',
  });
  // in someone else's page: the name of the object, and the way into the museum. Not on a pupil's page
  if (alone && !new URLSearchParams(location.search).has('pupil')) document.getElementById('view')!.insertAdjacentHTML('beforeend', `<a class="embed__name" href="${new URL(link(`piece-${now.id}`), document.baseURI).href}" target="_blank" rel="noopener">${esc(nameOf(now.id))}<span>${tx('site.name')}</span></a>`);
  const box = document.getElementById('view')!, pic = box.querySelector<HTMLElement>('.view__still')!, chip = box.querySelector<HTMLButtonElement>('.chip')!, specs = box.querySelector<HTMLButtonElement>('[data-act="glasses"]')!, guide = box.querySelector<HTMLButtonElement>('.chip--guide')!, large = box.querySelector<HTMLButtonElement>('[data-act="full"]')!;
  const wait = box.querySelector<HTMLElement>('.view__wait')!, say = app.querySelector<HTMLElement>('.view__say')!, top = app.querySelector<HTMLElement>('.scr__top')!, words = app.querySelector<HTMLElement>('.words')!;
  const main = app.querySelector<HTMLElement>('main')!, film = app.querySelector<HTMLElement>('.film'), gist = app.querySelector<HTMLElement>('.gist')!;
  const over = (act: string) => box.querySelector<HTMLElement>(`.over [data-act="${act}"]`);
  if (!alone) { main.classList.add('scr--film'); film!.setAttribute('aria-label', t('key.next')); }
  /** The words of the object, which on a phone come up over the picture. */
  const words_ = sheet(main);

  // ---------- what the screen says ----------
  let lettered = '';
  /** The name plate and the words, for the object the visitor is at. */
  const letter = () => {
    const p = pieceById(now.id)!, tour = now.by && 'tour' in now.by ? now.by : undefined, mark = `${now.id} ${nameBy(now) ?? ''} ${now.whole ?? ''}`, hallOf = said.hall(hallById(p.hall));
    document.title = now.whole ? titled(t('nav.hall', { n: now.whole, name: hallOf.name })) : tour ? titled(said.tour(tour.tour)!.title) : titled(t('title.piece', { name: nameOf(now.id) }));
    if (lettered === mark) return;
    lettered = mark;
    main.dataset.hall = String(p.hall);
    main.toggleAttribute('data-whole', !!now.whole); words_.shut();
    // on a tour the key beside the name leads on, as the guide does. The words come up with a swipe
    const key = alone ? '' : tour || now.by ? '<button type="button" class="read" data-act="next"></button>' : '<button type="button" class="read" data-act="read" aria-expanded="false"></button>';
    top.innerHTML = (now.whole ? `<h1 class="plate"><span class="plate__title">${esc(hallOf.name)}</span></h1>` : plateHtml(now.id)) + key; if (!now.whole || onPhone()) evenPlates(plateHtml, now.id);
    words.innerHTML = now.whole ? `<section class="about-hall"><p>${esc(hallOf.intro)}</p></section>` : (alone ? '' : byHtml(now)) + wordsHtml(now.id);
    const stop = now.by && words.querySelector('.by__kind')?.textContent;
    gist.textContent = now.whole ? hallOf.intro : stop ? `${stop}. ${words.querySelector('.by p:not(.by__kind)')?.textContent ?? ''}` : `${p.yearText && p.yearText.length > 14 ? p.year : said.piece(p).yearText ?? p.year}. ${said.piece(p).lead}`;
    words_.sign();
    if (film) { film.innerHTML = filmHtml({ id: now.id, whole: now.whole, tour: tour?.tour, part: tour?.part.id, visiting: !!now.by && !tour }); centre(film, false); }
    const place = over('place');
    if (place) { place.dataset.hall = String(p.hall); place.classList.toggle('pill--leave', !!now.by); place.innerHTML = now.by ? `${icon('out')}<span>${tx(tour ? 'tour.leave' : 'visit.leave')}</span>` : hallKey(p.hall); }
    document.querySelector('meta[name="description"]')?.setAttribute('content', brief(now.whole ? hallOf.intro : said.piece(p).lead));
    const vr = words.querySelector<HTMLElement>('[data-act="vr"]'); if (vr && hall && xr) vr.hidden = false;
    hall?.canvas.setAttribute('aria-label', now.whole ? hallOf.name : nameOf(now.id));
    lay();
  };
  /** The still picture, for as long as the hall is not there. Without the hall, whoever steps up to the object sees the picture of it by itself. */
  let sharp: HTMLImageElement | undefined;
  const draw = () => {
    if (state === 'live') return;
    drawStand(pic, now.id, t('stage.poster', { name: nameOf(now.id) }));
    const near = now.up > 0 && state !== 'opening';
    if (!near) { sharp?.remove(); sharp = undefined; return; }
    if (!sharp) { sharp = new Image(760, 760); sharp.className = 'view__near'; sharp.decoding = 'async'; pic.after(sharp); }
    if (sharp.dataset.poster !== now.id) { sharp.dataset.poster = now.id; sharp.srcset = posterSet(now.id); sharp.sizes = '(min-width: 900px) 65vw, 100vw'; sharp.src = poster(now.id, 760); }
    sharp.alt = pic.querySelector('img')!.alt;
  };
  const fitted = new ResizeObserver(() => { evenPlates(plateHtml, now.id); draw(); });
  /** One line under the picture: what is to be seen from here. */
  let line = '';
  /** The picture has the whole window, and the screen too where the browser lets it. */
  let full = false;
  /** The 3D glasses have just gone on, or the hall has come up again for somebody who wears them: until the next step the line says which ones to wear. */
  let paired = false;
  const speakLine = (text: string, english = false) => { line = text; if (english) say.lang = 'en'; else say.removeAttribute('lang'); say.textContent = text; main.toggleAttribute('data-says', !!text); };
  const sayPlace = () => {
    if (state === 'flat') return speakLine(t(offline ? 'stage.fail.load' : 'stage.fail.graphics'));
    // by night some objects cannot be seen at all, and that is how they are
    const gone = state === 'live' && now.up > 0 && !isDay() && inDark(hall?.look) === 'vanishes';
    const v = now.view ? viewsOf(now.id).find((x) => x.id === now.view) : undefined;
    if (state === 'live' && now.up >= 2 && v && !gone) {
      const dark = v.dark && isDay() ? ` ${t('say.dark')}` : '';
      return speakLine((said.view(now.id, v).hint ?? '') + dark, !!standIn.view(now.id, v.id));
    }
    if (state === 'live' && now.up === 1 && hall?.closeTo && fromBehind(hall.look)) return speakLine(t('say.behind'));
    speakLine([...(paired ? [t('stage.stereo.on')] : []), ...(gone ? [t('stage.note.vanishes')] : [])].join(' '));
  };
  /** The words on the keys and on the picture. */
  /** Whether there is a close-up of the object still to come, or the object itself, from in front of it. */
  const nextOne = () => viewsOf(now.id).find((v) => v.id === nextCloseUp(now.id, now.view, hall?.look));
  const ahead = (): boolean => !now.whole && (state === 'live' || state === 'opening' ? !!nextOne() : now.up < 2);
  let untag: (() => void) | undefined, tagged = 0;
  const sign = () => {
    const near = now.up > 0;
    const tour = now.by && 'tour' in now.by, visiting = now.by && 'visit' in now.by;
    if (alone) { const key = app.querySelector<HTMLElement>('.dock [data-act="back"]')!; if (key.hidden !== now.up < 2) { key.hidden = now.up < 2; lay(); } }
    // the whole screen is for the hall itself, and not for a still picture
    const none = state !== 'live' && state !== 'opening';
    if (none) fill(false);
    if (none && document.activeElement === large) box.querySelector<HTMLElement>('.lamp')!.focus({ preventScroll: true });
    large.hidden = none;
    setKey('back', t(near ? 'key.back' : tour ? 'tour.leave' : visiting ? 'visit.leave' : 'key.out'), near ? 'back' : 'out', [t('key.back'), t(tour ? 'tour.leave' : visiting ? 'visit.leave' : 'key.out')]);
    // some objects are better in the dark, and some cannot be seen in it. In front of one of those the switch says so. On a tour the guide does
    const want = state === 'live' && near && !tour && !visiting && !now.whole ? inDark(hall?.look) : undefined;
    for (const lamp of box.querySelectorAll<HTMLElement>('.lamp')) lampSays(lamp, want === 'better' && isDay() ? t('light.better') : want === 'vanishes' && !isDay() ? t('key.light') : '');
    // Look closer leads from one close-up to the next. After the last it stays where it is, so that no other key comes under the finger
    const closerKey = app.querySelector<HTMLElement>('.dock [data-act="closer"]')!, none_ = !viewsOf(now.id).some((v) => v.kind === 'detail') && state !== 'asks' && state !== 'flat';
    if (closerKey.hidden !== none_) { closerKey.hidden = none_; lay(); }
    closerKey.setAttribute('aria-disabled', String(!ahead()));
    if (film) {
      // on a phone the key says what there is to be seen next, or what will happen
      const to = state === 'live' || state === 'opening' ? nextOne() : undefined; over('closer')!.querySelector('span')!.textContent = to ? said.view(now.id, to).label : t('walk.near');
      over('closer')!.hidden = !ahead() || !(near || now.by) || state === 'asks'; over('back')!.hidden = now.up < 2;
      box.querySelector<HTMLElement>('.hint')!.hidden = !(state === 'live' && now.up === 1 && !turned);
      const whole = state === 'live' ? now.whole ?? 0 : 0;
      if (whole !== tagged) { untag?.(); untag = undefined; tagged = whole; if (whole && hall) untag = nameTags(box, hall, whole); }
      main.dataset.state = state; main.dataset.up = String(now.up);
    }
    const part = tour ? (now.by as { part: TourPart }).part.id : '';
    const on = t(part === 'start' ? 'tour.first' : part && part !== 'end' ? 'tour.next' : 'key.next');
    // a tour says in words where it goes on. Everywhere else, and on the whole screen, there are two arrows beside the picture
    const guided = !!(tour || visiting), key = app.querySelector<HTMLElement>('.dock [data-act="next"]');
    for (const k of app.querySelectorAll<HTMLElement>('.scr__top [data-act="next"]')) k.textContent = on;
    if (key) { if (key.hidden === guided) { key.hidden = !guided; lay(); } setKey('next', on, 'next', tour ? [t('tour.first'), t('tour.next'), t('key.next')] : []); }
    for (const step of box.querySelectorAll<HTMLElement>('.step')) step.hidden = guided && !full;
    const way = box.querySelector<HTMLElement>('.step--next'); if (way) { way.setAttribute('aria-label', on); way.title = on; }
    const [word, pict] = state === 'opening' && eager ? [t('key.ready'), 'turn' as const] : state === 'flat' ? (offline ? [t('stage.start'), 'play' as const] : near ? [t('key.back'), 'back' as const] : [t('key.up'), 'up' as const]) : state === 'asks' ? [t('stage.start'), 'play' as const] : !near ? (astray ? [t('key.return'), 'back' as const] : [t('key.up'), 'up' as const]) : [t('key.turn'), 'turn' as const];
    chip.innerHTML = `${icon(pict)}<span>${esc(word)}</span>`;
    box.dataset.up = String(Math.min(3, now.up));
    box.dataset.state = state;
    // a place to stand is there to look from. Its picture still turns the object, but nothing on it says so
    chip.hidden = state === 'live' && now.up > 1 && viewsOf(now.id).find((v) => v.id === now.view)?.kind === 'person' || (onPhone() && state !== 'asks' && (!!now.whole || state === 'live'));
    chip.classList.toggle('chip--wait', state === 'opening' && eager);
    // whoever has turned an object knows how: in a small picture the key gives the object its room back. On a tour the guide has that place
    chip.classList.toggle('chip--known', near && (!!tour || (turned && state === 'live'))); chip.setAttribute('aria-label', word); chip.title = word;
    wait.textContent = state === 'opening' && eager ? t('key.ready') : '';
    draw();
    document.documentElement.toggleAttribute('data-busy', state === 'opening');
  };

  // ---------- going there ----------
  const goPiece = (cut: boolean) => {
    const stand = now.by && 'tour' in now.by ? now.by.part.stand : undefined;
    aiming = now.id; window.clearTimeout(aimed); aimed = window.setTimeout(() => { aiming = ''; }, 5000);
    carry(hall!, now.id, { cut, stand });
  };
  /** From close up to close up, in one movement. The visitor may press on meanwhile: then only the last one counts. */
  const leap = async (g: Gallery, was: At, mine: number): Promise<boolean> => {
    const order = (id: string) => pieces.findIndex((p) => p.id === id);
    const stand = now.by && 'tour' in now.by ? now.by.part.stand : undefined;
    aiming = now.id; window.clearTimeout(aimed); aimed = window.setTimeout(() => { aiming = ''; }, 5000);
    return carryClose(g, now.id, {
      stand, back: order(now.id) < order(was.id), wanted: () => mine === turn && alive,
      there: () => { up = true; front = sideOf(g.look); approach(); box.dataset.side = 'front'; },
    });
  };
  /** Bring the hall to where the visitor is said to be. `was` is where they were, or nothing when the hall has just opened. */
  const follow = (was: At | undefined) => go(was).catch((err) => { console.warn('the hall did not follow', err); if (alive && state === 'live') speakLine(t('stage.fail.load')); });
  const go = async (was: At | undefined) => {
    const mine = ++turn, g = hall;
    if (!g) return sayPlace();
    stopTurning();
    if (now.whole) { clearLeft(g); up = false; carryOver(g, now.whole, !was); return sayPlace(); }
    const away = !was || was.id !== now.id, over = !!was?.whole;
    // from the view of the whole hall it is one way to the object, without a stop in front of it. A room is not in that view
    if (over && now.up > 0 && !placeOf(now.id)?.room) { clearLeft(g); up = false; }
    else if (over) { up = false; speakLine(''); if (now.up > 0) { if (await leap(g, was, mine)) sayPlace(); return; } goPiece(false); return sayPlace(); }
    else
    if (away && was && now.up > 0 && was.up > 0 && !astray) {
      up = false; speakLine('');
      try { if (await leap(g, was, mine)) { if (now.up > 1 && now.view) goPlace(now.id, now.view, g.look); sayPlace(); } } catch (err) { if (mine === turn && alive) { clearLeft(g); throw err; } }
      return;
    }
    clearLeft(g);
    if (!over && (away || (now.up === 0 && (was.up === 0 || astray)))) {
      if (g.closeTo) g.stepBack();
      up = false;
      if (was) goPiece(now.up > 0);
    }
    if (now.up === 0) {
      // also where they were still on their way up to it, and waited for its model
      if (up) { up = false; g.stepBack(); goPiece(false); } else g.stepBack();
      return sayPlace();
    }
    if (!up) {
      if (astray && !over) goPiece(true);
      await stepUpTo(g, now.id, () => mine === turn && alive);
      if (mine !== turn || !alive || g.closeTo !== now.id) return;
      up = true; front = sideOf(g.look); approach();
      if (held) { g.look.grab(held); held = undefined; }
      if (flung) { const way = flung; flung = 0; window.setTimeout(() => { if (alive && mine === turn && up && now.up === 1) goOn(way, 0); }, upIn(g)); }
      // once the visitor has arrived in front of it
      if (further && now.up === 1) window.setTimeout(() => { if (alive && mine === turn && further && up && now.up === 1) { const view = further; further = false; if (view === true) { if (!throughGlass(g.look)) closer(true); } else nearer(view as string, true); } }, still() ? 0 : upIn(g));
    }
    if (now.up === 1) { if (was && was.up > 1 && !away) { g.look.goHome(); approach(); } } else if (now.view && (!was || away || was.view !== now.view || was.up > now.up || g.look.inView !== now.view)) goPlace(now.id, now.view, g.look);
    if (now.up === 1 && turning) { const how = turning; turning = undefined; window.setTimeout(() => { if (alive && mine === turn && up && now.up === 1) { if (how === 'round') touch(); else arrow(how); } }, still() ? 0 : 900); }
    sign(); sayPlace();
  };

  /** Nearer than from the aisle, whatever the size of the object. */
  const approach = () => { const p = placeOf(now.id); if (hall && p) { comeUp(hall.look, Math.min(Math.abs(hall.z - p.z), p.room ? Infinity : 4), hall.camera.fov); if (box.clientWidth < 600) hall.look.fill(); } };

  /**
   * Some places are for the dark, such as the window that a show over the town is seen from: going to one turns the daylight off, and going
   * on from it brings back the light that was. The light a class link or a shared picture asks for lasts as long as its object is on the screen.
   * Neither is remembered as the visitor's own choice, and whoever uses the switch meanwhile keeps what they chose.
   */
  const light = () => {
    const asked = new URLSearchParams(location.search).get('lights'), dark = now.up > 1 && viewsOf(now.id).find((v) => v.id === now.view)?.dark;
    const want = dark ? 'off' : asked === 'on' || asked === 'off' ? asked : undefined, by = dark ? `${now.id} ${now.view}` : want;
    if (dark && by === lent) return;
    lent = by;
    if (want) { borrowed = true; if (isDay() !== (want === 'on')) setDay(want === 'on', false); } else if (borrowed) { borrowed = false; ownLight(); }
  };
  move = (to) => {
    if (to.up !== 1 || to.id !== now.id) { further = false; turning = undefined; }
    if (to.up === 0 || to.id !== now.id) wishes.length = 0;
    const was = now, other = to.id !== was.id || to.whole !== was.whole;
    paired = false;
    now = to;
    if (other || to.up !== was.up || nameBy(to) !== nameBy(was)) { if (other || nameBy(to) !== nameBy(was)) toTop(); else if (onPhone()) { if (window.scrollY > 4) toTop(true); } else if (box.getBoundingClientRect().top < -40 || say.getBoundingClientRect().top < 0) toTop(true); }
    light(); letter(); sign();
    void follow(was);
    astray = false; sign();
    toured(was);
    prompt();
  };

  // ---------- what the keys do ----------
  const here = () => nameBy(now) ?? `${alone ? 'embed' : 'piece'}-${now.id}`;
  const stand = () => nameBy(now) ?? `walk-${now.id}`;
  /**
   * One step nearer: a new entry in the history, which the back button gives back. The second half of a press that has already come
   * nearer goes `on` in the entry of the first half, which then says that the whole object was passed over.
   */
  const nearer = (view = now.view, on = false) => {
    const { soft = 0, over } = now.up ? stepNow() : {};
    stepTo(here(), { step: { up: view ? Math.max(2, now.up + 1) : now.up + 1, view, soft: on ? soft : soft + 1, over: over || (on && soft > 0) || undefined }, replace: alone || on });
  };
  const leaving = () => { hush(); stepTo('about'); };
  const back = () => {
    // whoever leaves a tour or the short visit is back where these are chosen
    if (now.up === 0) { hush(); return now.by ? stepTo('about') : goDoor(); }
    if (stepNow().soft && !alone) return history.back();
    // the visitor came straight here from outside: the step back is written in the place of where they are
    if (now.up > 1) stepTo(here(), { step: { up: 1 }, replace: true }); else if (!alone) stepTo(stand(), { step: { up: 0 }, replace: true });
  };
  const goDoor = () => stepTo('');
  /** Once the hall is there, it does what was asked of it meanwhile. */
  const later = (what: () => void) => { eager = true; if (wishes.length < 3) wishes.push(what); sign(); };
  const closer = (on = false) => {
    if (!ahead()) return;
    if (now.up === 0) { further = state === 'live' || state === 'opening'; eager = state === 'opening'; return nearer(); }
    if (state === 'opening') return later(() => closer());
    if (state !== 'live') { return nearer(); }
    if (up && hall) nearer(nextCloseUp(now.id, now.view, hall.look), on);
  };
  /** Where Next, or the key P, leads from a place: to the next stop on a tour or a visit, and otherwise to the next object. */
  type Goal = { name: string; at?: At };
  const beyond = (from: At, by: 1 | -1): Goal => {
    if (from.by && 'tour' in from.by) {
      const { tour, part } = from.by, to = tour.parts[tour.parts.indexOf(part) + by], stops = tourStops(tour);
      if (to) return { name: tourName(tour, to.id), at: { id: stops.find((s) => s.id === to.id)?.id ?? stops[to.id === 'end' ? stops.length - 1 : 0].id, up: 0, by: { tour, part: to } } };
    } else if (from.by) {
      const n = from.by.visit + by;
      if (visit[n]) return { name: `visit-${visit[n]}`, at: { id: visit[n], up: 0, by: { visit: n } } };
      if (by > 0) return { name: 'visit-end' };
    }
    const id = nextOf(from.id, by);
    return { name: `walk-${id}`, at: { id, up: 0 } };
  };
  /** Whoever was close up to the one is close up to the next. It is one entry in the history, so that the back button leads to what was seen before the press. */
  const goBeyond = (by: 1 | -1) => {
    const { name, at } = beyond(now, by), near = now.up > 0;
    if (at?.by && 'tour' in at.by) ready(at.by.tour, at.by.part.id);
    if (near && at) stepTo(at.by ? name : `piece-${at.id}`, { step: { up: 1 } }); else stepTo(name);
  };
  const next = () => goBeyond(1);
  /** The object was touched: step up to it, or turn it round. From up close it is seen whole again first, since it cannot be turned from there. */
  const touch = () => {
    if (state === 'asks') return void open();
    if (state === 'flat') return offline ? void open() : now.up ? back() : nearer();
    if (state === 'opening') { if (!now.up) { eager = true; return nearer(); } return later(touch); }
    if (!hall) return;
    if (now.up === 0) { if (astray) { goPiece(false); astray = false; return sign(); } return nearer(); }
    if (!up) return;
    if (now.up === 1) { speakLine(''); return void turnRound(hall.look, front).then(() => { if (alive && now.up === 1) sided(); }); }
    turning = 'round'; whole();
  };
  /** Back from a close-up to the whole object, giving back the steps that came nearer. */
  const whole = () => {
    const n = now.up - 1, { soft = 0, over } = stepNow();
    // a press that passed over the whole object has left no entry for it: it takes the place of the first close-up
    if (over && !alone) giveBack(soft - 1, () => stepTo(here(), { step: { up: 1, soft: 1 }, replace: true }));
    else if (!alone && soft >= n) history.go(-n); else stepTo(here(), { step: { up: 1 }, replace: true });
  };
  /** Have the hall drawn for the glasses, or without them. If what they need does not come down the line they are off again, and the line says so. */
  const fit = (g: Gallery) => void putOn(g).catch(() => { if (alive && wearing()) { glasses(); speakLine(t('stage.fail.load')); } });
  /** The red and cyan glasses go on or come off, here and wherever the visitor goes next. While the hall is on its way they are kept for it. */
  const glasses = () => {
    const on = !wearing();
    wear(on);
    specs.setAttribute('aria-pressed', String(on)); specs.querySelector('svg')!.outerHTML = icon(on ? 'worn' : 'glasses');
    if (hall) fit(hall);
    paired = on; sayPlace();
    // up close the line has words of its own, which make way for once
    if (on && !line.startsWith(t('stage.stereo.on'))) speakLine(t('stage.stereo.on'));
  };
  /** Give the picture the whole screen, or the page its place back. An iPhone gives no page the whole screen, so there the picture fills the window. The glasses are only for the large picture, and come off with it. */
  const fill = (on: boolean) => {
    if (full === on) return;
    full = on;
    const root = document.documentElement;
    if (!on && wearing()) glasses();
    root.classList.toggle('is-full', on);
    if (!on && document.activeElement === specs) large.focus({ preventScroll: true });
    if (now.by) sign();
    specs.hidden = !on; large.setAttribute('aria-pressed', String(on)); large.querySelector('svg')!.outerHTML = icon(on ? 'small' : 'full');
    if (on) void root.requestFullscreen?.().catch(() => undefined);
    else { if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined); lay(); }
  };
  /** The browser has its own ways out of the whole screen. */
  const filled = () => { if (!document.fullscreenElement) fill(false); };
  document.addEventListener('fullscreenchange', filled);
  acts({
    back, closer: () => closer(), next, prev: () => goBeyond(-1), touch, full: () => fill(!full),
    place: () => (now.by ? leaving() : stepTo('halls')), read: () => words_.toggle(), specs: () => { toTop(); fill(true); if (!wearing()) glasses(); },
    light: () => setDay(!isDay()), glasses: () => glasses(),
    listen: () => { if (telling()) { keepVoice(false); hush(); } else { keepVoice(true); tell(); } },
    vr: () => { if (!hall) return; if (now.up) stepTo(stand(), { step: { up: 0 }, replace: true }); void hall.enterVR(() => undefined).catch(() => speakLine(t('walk.vr.fail'))); },
  });
  // a place to look from that the words name
  const onPlace = (e: MouseEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-view]');
    if (!el) return;
    toTop(true);
    if (state === 'opening') { eager = true; if (now.up) return nearer(el.dataset.view); further = el.dataset.view!; return nearer(); }
    // without the hall the place is named under the picture of the object
    if (state !== 'live') { if (!now.up) nearer(); const v = viewsOf(now.id).find((x) => x.id === el.dataset.view); return speakLine(v ? said.view(now.id, v).hint ?? '' : ''); }
    if (!now.up) { further = el.dataset.view!; return nearer(); }
    nearer(el.dataset.view);
  };
  words.addEventListener('click', onPlace);

  // ---------- hands on the picture ----------
  /** A finger that swipes across the object from in front of it wants to turn it: the visitor steps up, and the swipe goes on as a turn. */
  let held: { pointerId: number; pointerType: string; clientX: number; clientY: number } | undefined, press: { id: number; x: number; y: number } | undefined;
  /** The finger on the object, where it came down and when it last moved, and from which side the object was seen then. */
  let swipe: { id: number; from: number; x: number; at: number; began: number; moves: number; side: number } | undefined, flung: 0 | 1 | -1 = 0;
  /** A quick swipe turns the object the whole way. One that is held still before it is let go leaves it as it is. */
  const goOn = (way: 1 | -1, side: number) => { speakLine(''); void turnOn(hall!.look, way, Math.abs(side) <= 90, front).then(() => { if (alive && now.up === 1) sided(); }); };
  const down = (e: PointerEvent) => {
    // the look's own beginning of a swipe that it takes over
    if (!e.isTrusted) return;
    press = held = swipe = undefined; flung = 0;
    if (e.isPrimary && state === 'live' && !(e.target as Element).closest('button')) swipe = { id: e.pointerId, from: e.clientX, x: e.clientX, at: e.timeStamp, began: e.timeStamp, moves: 0, side: now.up && hall ? sideOf(hall.look) : 0 };
    if (!e.isPrimary || state !== 'live' || astray || now.up || now.whole || (e.target as Element).closest('button')) return;
    const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (x > 0.12 && x < 0.88 && y > 0.18 && y < 0.8) press = { id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  const drag = (e: PointerEvent) => {
    if (e.isTrusted && swipe?.id === e.pointerId && e.clientX !== swipe.x) { swipe.x = e.clientX; swipe.at = e.timeStamp; swipe.moves++; }
    if (held?.pointerId === e.pointerId) { held.clientX = e.clientX; held.clientY = e.clientY; if (!up) e.stopPropagation(); return; }
    if (!press || press.id !== e.pointerId) return;
    const dx = Math.abs(e.clientX - press.x), dy = Math.abs(e.clientY - press.y);
    if (dx < 5 && dy < 5) return;
    if (dy > dx) { press = undefined; return; }
    e.stopPropagation();
    if (dx < 12) return;
    press = undefined;
    held = { pointerId: e.pointerId, pointerType: e.pointerType, clientX: e.clientX, clientY: e.clientY };
    nearer();
  };
  const let_go = (e: PointerEvent) => {
    if (press?.id === e.pointerId) press = undefined;
    if (held?.pointerId === e.pointerId) held = undefined;
    const s = swipe;
    swipe = undefined;
    if (s && s.id === e.pointerId && e.type === 'pointerup' && now.up > 0 && !still() && Math.abs(s.x - s.from) >= 60 && e.timeStamp - s.at < Math.max(120, 2.5 * (s.at - s.began) / s.moves)) {
      // from a place to stand a drag looks about, as its words may say. Only a close look at a part gives way to the whole object
      if (now.up > 1) { if (up && viewsOf(now.id).find((v) => v.id === now.view)?.kind !== 'person') touch(); return; }
      const way = s.x > s.from ? -1 : 1;
      if (up) goOn(way, s.side); else flung = way;
      return;
    }
    // the object goes on turning for a moment after the finger has gone
    if (up && now.up === 1) window.setTimeout(() => { if (alive && up && hall && now.up === 1) sided(); }, 700);
  };
  box.addEventListener('pointerdown', down, true);
  box.addEventListener('pointermove', drag, true);
  box.addEventListener('pointerup', let_go, true);
  box.addEventListener('pointercancel', let_go, true);
  const untap = onTap(box, (e) => { if (!(e.target as Element).closest('button') && (now.up > 0 || state === 'asks' || (state === 'opening' && !now.whole))) touch(); });
  const grabbed = () => stopTurning();
  box.addEventListener('pointerdown', grabbed);

  // ---------- keys ----------
  /** An arrow does with the object what a quick swipe does: from in front of it the visitor steps up first, and each press shows its other side. */
  const arrow = (way: 1 | -1) => {
    if (now.whole) return;
    if (state === 'opening') { if (now.up) return later(() => arrow(way)); turning = way; eager = true; return nearer(); }
    // without the hall there is nothing to turn: the line under the picture says so
    if (state !== 'live' || !hall) return cannot();
    if (box.getBoundingClientRect().bottom < 60) toTop(true);
    if (!now.up) { turning = way; return nearer(); }
    if (!up) return;
    if (now.up > 1) { turning = way; return whole(); }
    goOn(way, sideOf(hall.look));
  };
  const cannot = () => { if (state === 'asks') speakLine(t('say.still')); else sayPlace(); flash(); };
  /** Draw the eye to the line under the picture. */
  const flash = () => { toTop(true); if (!still()) say.animate([{ background: 'var(--signal)' }, {}], { duration: 900 }); };
  const sided = () => { if (!turned) { turned = true; sign(); } box.dataset.side = fromBehind(hall!.look) ? 'back' : 'front'; sayPlace(); };
  const onKey = (e: KeyboardEvent) => {
    if (keyTaken(e)) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const own = (fn: () => void) => { e.preventDefault(); if (!e.repeat) fn(); };
    if (k === 'Escape') { if (full) own(() => fill(false)); else if (now.up) own(back); return; }
    if (k === 'l') return own(() => setDay(!isDay()));
    if (/^[fg]$/.test(k) && (state === 'live' || state === 'opening')) return own(() => { if (k === 'f') return fill(!full); fill(true); glasses(); });
    if (!alone && /^(?:n|ArrowRight)$/.test(k)) return own(next);
    if (!alone && /^(?:p|ArrowLeft)$/.test(k)) return own(() => goBeyond(-1));
    if (!alone && /^[1-7]$/.test(k) && Number(k) <= halls.length) return own(() => stepTo(`hall-${k}`));
    // in the hall A and D walk, and up close they turn the object. In someone else's page the arrows do that as well
    if ((now.up && /^[ad]$/.test(k)) || k === 'ArrowRight' || k === 'ArrowLeft') return own(() => arrow(k === 'ArrowRight' || k === 'd' ? 1 : -1));
    if (state !== 'live' && /^[+=-]$/.test(k)) return own(() => { if (k === '-') { if (now.up) back(); else if (state !== 'opening') cannot(); } else closer(); });
    if (now.up && up && hall && /^[+=-]$/.test(k)) { e.preventDefault(); return hall.look.nudge(0, 0, k === '-' ? 1.14 : 0.88); }
    if (!now.up && hall && /^[wasd+=-]$/.test(k)) hall.key(e, true);
  };
  const onKeyUp = (e: KeyboardEvent) => hall?.key(e, false);
  const onBlur = () => hall?.letGo();
  document.addEventListener('keydown', onKey); document.addEventListener('keyup', onKeyUp); window.addEventListener('blur', onBlur);

  // ---------- the hall itself ----------
  let xr = false, strolled = 0;
  /** The hall says that the visitor stands in front of another object, or of none: they walked there themselves. */
  const onWhere = (piece: string | undefined) => {
    if (aiming) { if (piece !== aiming) return; aiming = ''; window.clearTimeout(aimed); arrived(); }
    window.clearTimeout(strolled);
    if (now.up || now.whole) return;
    strolled = window.setTimeout(() => {
      if (!alive || !hall || now.up || aiming) return;
      if (hall.gliding) return onWhere(hall.where.piece);
      const at = hall.where.piece;
      if (at && at !== now.id) { astray = false; now = { id: at, up: 0 }; stepTo(`walk-${at}`, { quiet: true }); letter(); sign(); toured(undefined); return; }
      if (astray !== !at) { astray = !at; sign(); }
    }, 350);
  };
  /** The graphics card was taken away while the visitor is in the hall. The picture of the object stands there again, and the hall comes up behind it once more. */
  const cardGone = () => {
    const g = hall;
    if (!g || !alive) return;
    stopTurning(); turn++;
    box.querySelector('.view__left')?.remove(); g.canvas.classList.remove('is-live');
    // whoever was up close steps up again when the hall is back
    g.rest(); g.attach(box); g.waiting = true;
    hall = undefined; up = astray = false;
    pic.hidden = false;
    void open();
  };
  /** What a bad line cost is tried once more by itself. After that the key on the picture asks for it again. */
  let tried = 0;
  const open = async () => {
    state = 'opening'; speakLine(''); sign();
    try {
      const g = await openHall(box, {
        start: now.id, at: () => now.id, day: isDay(), picture: pic.querySelector('img'), onWhere, onTouched: () => { if (!now.up && !now.whole) touch(); },
        // on a phone one touch leads all the way up to an object
        onPick: (id) => { if (!onPhone() || alone || now.by || now.up) return false; goTo(link(`piece-${id}`)); return true; },
        // the pictures stay, and say why nothing moves
        onAway: () => { if (alive && state === 'opening') { state = 'flat'; eager = offline = false; wishes.length = 0; sign(); sayPlace(); } },
      }, () => alive);
      if (!g || !alive) return;
      hall = g; fit(g);
      g.canvas.addEventListener('webglcontextlost', cardGone, { once: true });
      g.canvas.tabIndex = -1; g.canvas.setAttribute('role', 'img'); g.canvas.setAttribute('aria-label', nameOf(now.id));
      // the visitor may have gone on while the hall was opening
      if (now.whole) g.overlook(now.whole, true); else if (g.where.piece !== now.id) carry(g, now.id, { cut: true });
      // the hall comes up in the place of the picture, seen from the same spot. Whoever is to stand closer then steps up to the object
      g.step(0, true);
      state = 'live'; up = eager = false;
      requestAnimationFrame(() => {
        // the card may have gone again before the page was shown
        if (!alive || hall !== g) return;
        g.canvas.classList.add('is-live'); sign(); paired = wearing(); sayPlace(); arrived(); grant();
        window.setTimeout(() => { if (alive && hall === g) pic.hidden = true; }, 300);
        if (now.up) window.setTimeout(() => { if (alive && now.up && !up) void follow(undefined); }, 500);
      });
      const headset = (navigator as Navigator & { xr?: { isSessionSupported(mode: string): Promise<boolean> } }).xr;
      void headset?.isSessionSupported('immersive-vr').then((yes) => { xr = yes && !alone; const key = words.querySelector<HTMLElement>('[data-act="vr"]'); if (key) key.hidden = !xr; }, () => undefined);
    } catch (err) {
      if (!alive) return;
      console.warn('the hall did not open', err);
      offline = !/webgl|context/i.test(String(err));
      if (offline && !tried++) { await new Promise((done) => setTimeout(done, 1200)); if (alive) return open(); return; }
      state = 'flat'; eager = false; wishes.length = 0; pic.hidden = false; sign(); sayPlace();
      arrived();
    }
  };
  const seen = () => { if (document.hidden) hall?.stop(); else hall?.start(); };
  document.addEventListener('visibilitychange', seen);
  /** The line is back, and the visitor is still in front of a picture. */
  const online = () => { if (state === 'flat' && offline) void open(); };
  window.addEventListener('online', online);
  const unturned = onTurned(() => { words_.shut(); lay(); sign(); });
  const unlit = onLights(() => { sign(); sayPlace(); });

  // ---------- a guided tour, told in the hall ----------
  const a = voice();
  /** The part whose words wait for the visitor to reach its stop. */
  let waiting = '';
  const telling = () => !!waiting || (!a.paused && !a.ended);
  const part = () => (now.by && 'tour' in now.by ? now.by : undefined);
  const tell = () => {
    waiting = '';
    const on = part();
    if (on && wantsVoice()) void speak(on.tour, on.part.id).then(listening);
    listening();
  };
  const arrived = () => { if (waiting && waiting === part()?.part.id) window.setTimeout(() => { if (alive && waiting && waiting === part()?.part.id) tell(); }, 400); };
  /** The key that hears or pauses the guide, and what she is saying at this moment, under the picture. */
  const listening = (): void => {
    const on = part();
    if (!on || !alive) { guide.hidden = true; return; }
    for (const key of [guide, words.querySelector<HTMLElement>('[data-act="listen"]')]) if (key) { key.hidden = !clipOf(on.tour, on.part.id); const go = telling(), word = t(go ? 'tour.pause' : 'tour.play'); if (key.textContent !== word) key.innerHTML = `${icon(go ? 'pause' : 'play')}<span>${esc(word)}</span>`; }
    if (!a.paused && !a.ended) { const text = captionAt(on.tour, on.part.id, a.currentTime); if (text && say.textContent !== text) { say.setAttribute('aria-live', 'off'); say.textContent = text; } } else if (say.textContent !== line) { say.setAttribute('aria-live', 'polite'); say.textContent = line; }
  };
  /** The tour has moved on to another part, or there is none any more. */
  const toured = (was: At | undefined) => {
    const on = part(), before = was?.by && 'tour' in was.by ? was.by : undefined;
    if (!on) { waiting = ''; if (before || !was) hush(); return; }
    keepStop(on.tour, on.part.id);
    if (before?.part === on.part) return listening();
    hush();
    // she speaks once the visitor stands there. A visitor who has come by a link of a click hears her, any other asks for her
    if (wantsVoice() && (was || justAsked())) { waiting = on.part.id; if (was && was.id === now.id && state !== 'opening') arrived(); window.setTimeout(arrived, 6000); }
    listening();
  };
  for (const name of ['play', 'pause', 'timeupdate', 'ended', 'error'] as const) a.addEventListener(name, listening);

  /** A class link leads to one prompt among the words. */
  const prompt = () => {
    if (!location.hash.startsWith('#in-class-')) return;
    const el = document.getElementById(location.hash.slice(1));
    el?.focus({ preventScroll: true }); el?.scrollIntoView();
  };
  words.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('[data-print-notes]')) return;
    main.classList.add('print-notes');
    window.addEventListener('afterprint', () => main.classList.remove('print-notes'), { once: true });
    window.print();
  });

  fitted.observe(box); if (film) requestAnimationFrame(() => centre(film, false));
  onLeave(() => {
    document.removeEventListener('fullscreenchange', filled); fill(false);
    fitted.disconnect();
    alive = false; move = undefined; turn++;
    window.clearTimeout(aimed); window.clearTimeout(strolled);
    stopTurning(); untap(); unlit(); unturned(); untag?.(); words_.end();
    document.removeEventListener('keydown', onKey); document.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlur);
    document.removeEventListener('visibilitychange', seen); window.removeEventListener('online', online);
    for (const name of ['play', 'pause', 'timeupdate', 'ended', 'error'] as const) a.removeEventListener(name, listening);
    hush();
    if (borrowed) ownLight();
    if (hall && box.contains(hall.canvas)) hall.rest();
    hall?.canvas.removeEventListener('webglcontextlost', cardGone);
    document.documentElement.removeAttribute('data-busy');
  });

  light(); letter(); sign(); sayPlace();
  if (!part()) hush();
  toured(part() && justAsked() ? undefined : now);
  if (part() && !justAsked()) listening();
  if (state === 'opening') void open();
  prompt();
}

/** What stands above the words of an object on a guided tour or the short visit: the stop, and what the guide says there. */
function byHtml(at: At): string {
  if (!at.by) return '';
  if ('visit' in at.by) return `<section class="by"><p class="by__kind">${tx('visit.step', { n: at.by.visit + 1, of: visit.length })}</p><p class="lead">${tx((['visit.note.1', 'visit.note.2', 'visit.note.3'] as const)[at.by.visit])}</p></section>`;
  const { tour, part } = at.by, told = said.tour(tour)!, stops = tourStops(tour), n = stops.indexOf(part) + 1, own = told.parts[part.id];
  return `<section class="by" style="--trail: ${trails.find((tr) => tr.id === tour.id)?.colour ?? 'currentColor'}"><p class="by__kind">${esc(told.title)}${n ? `. ${tx('tour.stop', { n, total: stops.length })}` : ''}</p>
<button type="button" class="key key--row" data-act="listen" hidden></button><h2>${esc(own.title)}</h2>${own.text.map((line) => `<p>${esc(line)}</p>`).join('')}</section>`;
}
