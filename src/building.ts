import { trails } from './data/trails';
import { hallById, halls } from './data/halls';
import { inHall, pieceById, pieces } from './data/pieces';
import { tourStops, type Tour, type TourPart } from './data/tours';
import { viewsOf } from './data/views';
import { visit } from './data/visit';
import { onTap } from './tap';
import { brief } from './brief';
import { acts, app, lay, leaveScreen, onLeave, screen, setKey, titled, toTop, type Key } from './frame';
import { keyTaken } from './hands';
import { esc } from './html';
import { icon } from './icons';
import { said, standIn, t, tx } from './i18n';
import { plateHtml, wordsHtml } from './label';
import { doorSigns } from './door-signs';
import { doorPic, doorSet, isDay, onLights, ownLight, poster, posterSet, setDay } from './lights';
import { carry, hallStands, openHall } from './open-hall';
import { placeOf } from './three/walk/plan';
import { giveBack, link, stepNow, stepTo } from './place';
import { asked3d, still, wants3d } from './power';
import { captionAt, clipOf, hush, justAsked, keepStop, keepVoice, preview, ready, resumed, speak, tourAt, tourName, voice, wantsVoice } from './tour';
import { comeUp, fromBehind, goPlace, inDark, nextNearer, pastPlace, sideOf, stopTurning, turnBy, turnOn, turnRound, zoomIn } from './turning';
import type { Gallery } from './three/walk/gallery';

/**
 * The building: the door, and the one hall behind it. A visitor comes in, stands in front of an object, steps up to
 * it, looks closer, and steps back the same way. The place and the row of keys are the same all the while.
 *
 * Where the visitor is follows from the address and the entry of the browser's history (place.ts), and from nothing
 * else: a key writes the next place there, and `move` brings the hall to it. So the back button of a phone, the Step
 * back key and a link from outside all arrive at the same places in the same way.
 */

// ---------- the door ----------
export function door(): void {
  screen({
    kind: 'door', title: t('site.title'),
    top: `<div class="scr__top hello"><h1>${tx('site.name')}</h1><p>${tx('door.hello')}</p></div>
<div class="view view--door" data-act="in"><div class="door__pic"><img data-door src="${doorPic(1600)}" srcset="${doorSet()}" sizes="(min-width: 900px) 70vw, 180vh" width="1600" height="900" alt="${tx('door.picture')}" fetchpriority="high" decoding="async">${doorSigns()}</div><button type="button" class="chip chip--go">${icon('next')}<span>${tx('door.in')}</span></button></div>`,
    keys: [
      { act: 'find', icon: 'find', word: t('key.find') }, { act: 'halls', icon: 'halls', word: t('key.halls') },
      { act: 'language', icon: 'language', word: t('lang.label') }, { act: 'about', icon: 'about', word: t('key.about') },
    ],
  });
  acts({ in: () => stepTo(`walk-${pieces[0].id}`), find: () => stepTo('index'), halls: () => stepTo('halls'), language: () => stepTo('language'), about: () => stepTo('about') });
}

// ---------- where the visitor is ----------
interface At {
  id: string;
  /** 0 in front of the object, 1 stepped up to it, 2 and more looking closer. */
  up: number;
  view?: string;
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
  if (name === 'walk') return { id: pieces[0].id, up: 0 };
  const walk = known(/^walk-(.+)$/.exec(name)?.[1]);
  if (walk) return { id: walk, up: 0 };
  const hall = /^hall-(\d+)$/.exec(name), first = hall && hallById(Number(hall[1])) ? inHall(Number(hall[1]))[0] : undefined;
  if (first) return { id: first.id, up: 0 };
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
function enter(first: At): void {
  let now = first, hall: Gallery | undefined, alive = true, turn = 0;
  /** Whether the hall is opening, waits to be asked for, is there, or cannot be. */
  let offline = false;
  let state: 'opening' | 'asks' | 'live' | 'flat' = wants3d() || (hallStands() && asked3d() !== 'off') ? 'opening' : 'asks';
  /** The visitor has walked or looked away, and stands in front of nothing. */
  let astray = false;
  /** Which side of the object is its front, once the visitor has stepped up to it. */
  let front = 28, up = false, borrowed = false;
  /** From in front of an object, Look closer steps up to it and then goes on to its first close-up: two steps, which the back button undoes one by one. */
  let further: string | boolean = false;
  /** What the visitor asked for from up close, to be done once the whole object is in front of them again. */
  let turning: 'round' | 1 | -1 | undefined;
  /** The object a step has just sent the visitor to. Until they are there, the ones they pass are not arrivals. */
  let aiming = '', aimed = 0;

  const alone = first.alone;
  const keys: Key[] = [
    { act: 'back', icon: 'out', word: t('key.out') },
    { act: 'closer', icon: 'closer', word: t('walk.near') },
    { act: 'light', icon: isDay() ? 'dark' : 'light', word: t(isDay() ? 'key.dark' : 'key.light') },
    ...(alone ? [] : [{ act: 'next', icon: 'next', word: t('key.next'), go: true } as Key]),
  ];
  screen({
    kind: 'hall', title: '', keys, hall: pieceById(now.id)!.hall,
    top: `<div class="scr__top"></div>
<div class="view" id="view"><img class="view__still" data-poster="${now.id}" src="${poster(now.id, 760)}" srcset="${posterSet(now.id)}" sizes="(min-width: 900px) 65vw, 100vw" width="760" height="760" alt="${tx('stage.poster', { name: nameOf(now.id) })}" fetchpriority="high" decoding="async"><p class="view__wait" role="status"></p><button type="button" class="chip" data-act="touch">${icon('up')}<span></span></button></div>
<p class="view__say" aria-live="polite"></p>`,
    rest: '<div class="words"></div>',
  });
  // in someone else's page: the name of the object, and the way into the museum. Not on a pupil's page
  if (alone && !new URLSearchParams(location.search).has('pupil')) document.getElementById('view')!.insertAdjacentHTML('beforeend', `<a class="embed__name" href="${new URL(link(`piece-${now.id}`), document.baseURI).href}" target="_blank" rel="noopener">${esc(nameOf(now.id))}<span>${tx('site.name')}</span></a>`);
  const box = document.getElementById('view')!, pic = box.querySelector<HTMLImageElement>('.view__still')!, chip = box.querySelector<HTMLButtonElement>('.chip')!;
  const wait = box.querySelector<HTMLElement>('.view__wait')!, say = app.querySelector<HTMLElement>('.view__say')!, top = app.querySelector<HTMLElement>('.scr__top')!, words = app.querySelector<HTMLElement>('.words')!;
  const main = app.querySelector<HTMLElement>('main')!;

  // ---------- what the screen says ----------
  let lettered = '';
  /** The name plate and the words, for the object the visitor is at. */
  const letter = () => {
    const p = pieceById(now.id)!, tour = now.by && 'tour' in now.by ? now.by : undefined, mark = `${now.id} ${nameBy(now) ?? ''}`;
    document.title = tour ? titled(said.tour(tour.tour)!.title) : titled(t('title.piece', { name: nameOf(now.id) }));
    if (lettered === mark) return;
    lettered = mark;
    main.dataset.hall = String(p.hall);
    top.innerHTML = plateHtml(now.id);
    words.innerHTML = (alone ? '' : byHtml(now)) + wordsHtml(now.id);
    document.querySelector('meta[name="description"]')?.setAttribute('content', brief(said.piece(p).lead));
    if (hall && xr) words.querySelector<HTMLElement>('[data-act="vr"]')!.hidden = false;
    if (state !== 'live') { pic.dataset.poster = now.id; pic.srcset = posterSet(now.id); pic.src = poster(now.id, 760); pic.alt = t('stage.poster', { name: nameOf(now.id) }); }
    hall?.canvas.setAttribute('aria-label', nameOf(now.id));
    lay();
  };
  /** One line under the picture: what is to be seen from here. */
  let line = '';
  const speakLine = (text: string, english = false) => { line = text; if (english) say.lang = 'en'; else say.removeAttribute('lang'); say.textContent = text; };
  const sayPlace = () => {
    if (state === 'asks') return speakLine(t('say.still'));
    if (state === 'flat') return speakLine(t(offline ? 'stage.fail.load' : 'stage.fail.graphics'));
    // by night some objects cannot be seen at all, and that is how they are
    const gone = state === 'live' && now.up > 0 && !isDay() && inDark(hall?.look) === 'vanishes';
    const v = now.view ? viewsOf(now.id).find((x) => x.id === now.view) : undefined;
    if (state === 'live' && now.up >= 2 && v && !gone) {
      const dark = v.dark && isDay() ? ` ${t('say.dark')}` : '';
      return speakLine((said.view(now.id, v).hint ?? '') + dark, !!standIn.view(now.id, v.id));
    }
    if (state === 'live' && now.up === 1 && hall?.closeTo && fromBehind(hall.look)) return speakLine(t('say.behind'));
    speakLine(gone ? t('stage.note.vanishes') : '');
  };
  /** The words on the keys and on the picture. */
  const sign = () => {
    const near = now.up > 0;
    const tour = now.by && 'tour' in now.by, visiting = now.by && 'visit' in now.by;
    if (alone) { const key = app.querySelector<HTMLElement>('.dock [data-act="back"]')!; if (key.hidden !== now.up < 2) { key.hidden = now.up < 2; lay(); } }
    setKey('back', t(near ? 'key.back' : tour ? 'tour.leave' : visiting ? 'visit.leave' : 'key.out'), near ? 'back' : 'out');
    const part = tour ? (now.by as { part: TourPart }).part.id : '';
    setKey('next', t(part === 'start' ? 'tour.first' : part && part !== 'end' ? 'tour.next' : 'key.next'), 'next');
    chip.hidden = state === 'opening' || state === 'flat';
    const [word, pict] = state === 'asks' ? [t('stage.start'), 'play' as const] : !near ? (astray ? [t('key.return'), 'back' as const] : [t('key.up'), 'up' as const]) : [t('key.turn'), 'turn' as const];
    chip.innerHTML = `${icon(pict)}<span>${esc(word)}</span>`;
    box.dataset.up = String(Math.min(3, now.up));
    box.dataset.state = state;
    wait.textContent = state === 'opening' ? t('key.ready') : '';
    document.documentElement.toggleAttribute('data-busy', state === 'opening');
  };

  // ---------- going there ----------
  const goPiece = (cut: boolean) => {
    const stand = now.by && 'tour' in now.by ? now.by.part.stand : undefined;
    aiming = now.id; window.clearTimeout(aimed); aimed = window.setTimeout(() => { aiming = ''; }, 5000);
    carry(hall!, now.id, { cut, stand });
  };
  /** Bring the hall to where the visitor is said to be. `was` is where they were, or nothing when the hall has just opened. */
  const follow = async (was: At | undefined) => {
    const mine = ++turn, g = hall;
    if (!g) return sayPlace();
    stopTurning();
    const away = !was || was.id !== now.id;
    if (away || (now.up === 0 && (was.up === 0 || astray))) {
      if (g.closeTo) g.stepBack();
      up = false;
      if (was) goPiece(now.up > 0);
    }
    if (now.up === 0) {
      if (up) { up = false; g.stepBack(); goPiece(false); }
      return sayPlace();
    }
    if (!up) {
      if (astray) goPiece(true);
      await g.stepUp(now.id);
      if (mine !== turn || !alive || g.closeTo !== now.id) return;
      up = true; front = sideOf(g.look); approach();
      if (held) { g.look.grab(held); held = undefined; }
      if (flung) { const way = flung; flung = 0; window.setTimeout(() => { if (alive && mine === turn && up && now.up === 1) goOn(way, 0); }, 900); }
      // once the visitor has arrived in front of it
      if (further && now.up === 1) window.setTimeout(() => { if (alive && mine === turn && further && up && now.up === 1) { const view = further; further = false; if (view === true) closer(); else nearer(view as string); } }, still() ? 0 : 900);
    }
    if (now.up === 1) { if (was && was.up > 1 && !away) { g.look.goHome(); approach(); } } else if (now.view && (!was || away || was.view !== now.view || was.up > now.up || g.look.inView !== now.view)) goPlace(now.id, now.view, g.look);
    if (now.up === 1 && turning) { const how = turning; turning = undefined; window.setTimeout(() => { if (alive && mine === turn && up && now.up === 1) { if (how === 'round') touch(); else arrow(how); } }, still() ? 0 : 900); }
    // an entry of the history that came nearer without going to another place
    if (now.up > 1 && was && was.up < now.up && was.view === now.view && was.id === now.id) zoomIn(g.look);
    sayPlace();
  };

  /** Nearer than from the aisle, whatever the size of the object. */
  const approach = () => { const p = placeOf(now.id); if (hall && p) comeUp(hall.look, Math.abs(hall.z - p.z), hall.camera.fov); };

  /** The light a class link or a shared picture asks for lasts as long as its object is on the screen. */
  const light = () => {
    const asked = new URLSearchParams(location.search).get('lights');
    if (asked === 'on' || asked === 'off') { borrowed = true; if (isDay() !== (asked === 'on')) setDay(asked === 'on', false); } else if (borrowed) { borrowed = false; ownLight(); }
  };
  move = (to) => {
    if (to.up !== 1) { further = false; turning = undefined; }
    const was = now, other = to.id !== was.id;
    now = to;
    if (other || to.up !== was.up || nameBy(to) !== nameBy(was)) { if (other || nameBy(to) !== nameBy(was)) toTop(); else if (box.getBoundingClientRect().top < -40 || say.getBoundingClientRect().top < 0) toTop(true); }
    light(); letter(); sign();
    void follow(was);
    astray = false; sign();
    toured(was);
    prompt();
  };

  // ---------- what the keys do ----------
  const here = () => nameBy(now) ?? `piece-${now.id}`;
  const stand = () => nameBy(now) ?? `walk-${now.id}`;
  /** One step nearer: a new entry in the history, which the back button gives back. */
  const nearer = (view = now.view) => stepTo(here(), { step: { up: view ? Math.max(2, now.up + 1) : now.up + 1, view, soft: (now.up ? stepNow().soft ?? 0 : 0) + 1 }, replace: alone });
  const back = () => {
    if (now.up === 0) { hush(); return now.by ? stepTo(`walk-${now.id}`) : goDoor(); }
    if (stepNow().soft && !alone) return history.back();
    // the visitor came straight here from outside: the step back is written in the place of where they are
    if (now.up > 1) stepTo(here(), { step: { up: 1 }, replace: true }); else if (!alone) stepTo(stand(), { step: { up: 0 }, replace: true });
  };
  const goDoor = () => stepTo('');
  const closer = () => {
    if (now.up === 0) { further = state === 'live'; return nearer(); }
    if (state !== 'live') { if (now.up < 2) return nearer(); return speakLine(t('say.nearest')); }
    if (!up || !hall) return;
    const view = nextNearer(now.id, hall.look);
    if (view) return nearer(view);
    if (now.up < 9 && !pastPlace(hall.look, now.view) && canZoom()) return nearer();
    speakLine(t('say.nearest'));
  };
  /** Whether the look can still come nearer where it is: tried, and taken back. */
  const canZoom = (): boolean => { const l = hall!.look, d = l.camera.position.distanceTo(l.target), did = zoomIn(l); if (did) l.nudge(0, 0, d / l.camera.position.distanceTo(l.target)); return did; };
  const leaveTo = (to: string) => giveBack(alone ? 0 : stepNow().soft ?? 0, () => stepTo(to));
  const next = () => {
    if (now.by && 'tour' in now.by) {
      const { tour, part } = now.by, to = tour.parts[tour.parts.indexOf(part) + 1];
      if (to) { ready(tour, to.id); return leaveTo(tourName(tour, to.id)); }
    }
    if (now.by && 'visit' in now.by) return leaveTo(now.by.visit + 1 < visit.length ? `visit-${visit[now.by.visit + 1]}` : 'visit-end');
    leaveTo(`walk-${nextOf(now.id)}`);
  };
  /** The object was touched: step up to it, or turn it round. From up close it is seen whole again first, since it cannot be turned from there. */
  const touch = () => {
    if (state === 'asks') return void open();
    if (state !== 'live' || !hall) return;
    if (now.up === 0) { if (astray) { goPiece(false); astray = false; return sign(); } return nearer(); }
    if (!up) return;
    if (now.up === 1) { speakLine(''); return void turnRound(hall.look, front).then(() => { if (alive && now.up === 1) sided(); }); }
    turning = 'round'; whole();
  };
  /** Back from a close-up to the whole object, giving back the steps that came nearer. */
  const whole = () => {
    const n = now.up - 1;
    if (!alone && (stepNow().soft ?? 0) >= n) history.go(-n); else stepTo(here(), { step: { up: 1 }, replace: true });
  };
  acts({
    back, closer, next, touch,
    light: () => setDay(!isDay()),
    listen: () => { if (telling()) { keepVoice(false); hush(); } else { keepVoice(true); tell(); } },
    vr: () => { if (!hall) return; if (now.up) stepTo(stand(), { step: { up: 0 }, replace: true }); void hall.enterVR(() => undefined).catch(() => speakLine(t('walk.vr.fail'))); },
  });
  // a place to look from that the words name
  const onPlace = (e: MouseEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-view]');
    if (!el || state !== 'live') return;
    toTop(true);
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
    if (!e.isPrimary || state !== 'live' || astray || now.up || (e.target as Element).closest('button')) return;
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
      if (now.up > 1) { if (up) touch(); return; }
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
  const untap = onTap(box, (e) => { if (!(e.target as Element).closest('button') && (now.up > 0 || state === 'asks')) touch(); });
  const grabbed = () => stopTurning();
  box.addEventListener('pointerdown', grabbed);

  // ---------- keys ----------
  /** An arrow does with the object what a swipe does: from in front of it the visitor steps up first, and each press is a quarter of the way round. */
  const arrow = (way: 1 | -1) => {
    if (state !== 'live' || !hall) return;
    if (box.getBoundingClientRect().bottom < 60) toTop(true);
    if (!now.up) { turning = way; return nearer(); }
    if (!up) return;
    if (now.up > 1) { turning = way; return whole(); }
    speakLine(''); void turnBy(hall.look, way * 90).then(() => { if (alive && now.up === 1) sided(); });
  };
  const sided = () => { box.dataset.side = fromBehind(hall!.look) ? 'back' : 'front'; sayPlace(); };
  const onKey = (e: KeyboardEvent) => {
    if (keyTaken(e)) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const own = (fn: () => void) => { e.preventDefault(); if (!e.repeat) fn(); };
    if (k === 'Escape') { if (now.up) own(back); return; }
    if (k === 'l') return own(() => setDay(!isDay()));
    if (!alone && k === 'n') return own(next);
    if (!alone && k === 'p') return own(() => leaveTo(`walk-${nextOf(now.id, -1)}`));
    if (!alone && /^[1-7]$/.test(k) && Number(k) <= halls.length) return own(() => leaveTo(`hall-${k}`));
    if (k === 'ArrowRight' || k === 'ArrowLeft') return own(() => arrow(k === 'ArrowRight' ? 1 : -1));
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
    if (now.up) return;
    strolled = window.setTimeout(() => {
      if (!alive || !hall || now.up || aiming) return;
      if (hall.gliding) return onWhere(hall.where.piece);
      const at = hall.where.piece;
      if (at && at !== now.id) { astray = false; now = { id: at, up: 0 }; stepTo(`walk-${at}`, { quiet: true }); letter(); sign(); toured(undefined); return; }
      if (astray !== !at) { astray = !at; sign(); }
    }, 350);
  };
  const open = async () => {
    state = 'opening'; speakLine(''); sign();
    try {
      const g = await openHall(box, { start: now.id, day: isDay(), onWhere, onTouched: () => { if (!now.up) touch(); } }, () => alive);
      if (!g || !alive) return;
      hall = g;
      g.canvas.tabIndex = -1; g.canvas.setAttribute('role', 'img'); g.canvas.setAttribute('aria-label', nameOf(now.id));
      // the visitor may have gone on while the hall was opening
      if (g.where.piece !== now.id) carry(g, now.id, { cut: true });
      if (now.up) { await g.stepUp(now.id); if (!alive) return; }
      state = 'live';
      up = !!now.up && g.closeTo === now.id;
      if (up) { front = sideOf(g.look); approach(); if (now.view && now.up > 1) goPlace(now.id, now.view, g.look); }
      requestAnimationFrame(() => { g.canvas.classList.add('is-live'); sign(); sayPlace(); arrived(); window.setTimeout(() => { if (alive) pic.hidden = true; }, 450); });
      const headset = (navigator as Navigator & { xr?: { isSessionSupported(mode: string): Promise<boolean> } }).xr;
      void headset?.isSessionSupported('immersive-vr').then((yes) => { xr = yes && !alone; const key = words.querySelector<HTMLElement>('[data-act="vr"]'); if (key) key.hidden = !xr; }, () => undefined);
    } catch (err) {
      if (!alive) return;
      if (import.meta.env.DEV) console.error(err);
      offline = !/webgl|context/i.test(String(err));
      state = 'flat'; sign(); sayPlace();
      arrived();
    }
  };
  const seen = () => { if (document.hidden) hall?.stop(); else hall?.start(); };
  document.addEventListener('visibilitychange', seen);
  const unlit = onLights((on) => { setKey('light', t(on ? 'key.dark' : 'key.light'), on ? 'dark' : 'light'); sayPlace(); });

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
    const on = part(), key = words.querySelector<HTMLElement>('[data-act="listen"]');
    if (!on || !alive) return;
    if (key) { key.hidden = !clipOf(on.tour, on.part.id); const go = telling(), word = t(go ? 'tour.pause' : 'tour.play'); if (key.textContent !== word) key.innerHTML = `${icon(go ? 'pause' : 'play')}<span>${esc(word)}</span>`; }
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

  onLeave(() => {
    alive = false; move = undefined; turn++;
    window.clearTimeout(aimed); window.clearTimeout(strolled);
    stopTurning(); untap(); unlit();
    document.removeEventListener('keydown', onKey); document.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlur);
    document.removeEventListener('visibilitychange', seen);
    for (const name of ['play', 'pause', 'timeupdate', 'ended', 'error'] as const) a.removeEventListener(name, listening);
    hush();
    if (borrowed) ownLight();
    if (hall && box.contains(hall.canvas)) hall.rest();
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
