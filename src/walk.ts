import { halls, hallById } from './data/halls';
import { people } from './data/people';
import { inHall, pieceById, pieces } from './data/pieces';
import type { Piece } from './data/schema';
import { trailById } from './data/trails';
import { onTap } from './bare';
import { dock, icon, measure, setDock, type Key } from './dock';
import { openGuide } from './guide';
import { arrowScrolls, keyTaken } from './hands';
import { esc } from './html';
import { comma, said, t, tx } from './i18n';
import { stepBack, takeInHand, type Hand } from './near';
import { goTo, link, nameNow, placeOf, setAddress } from './place';
import { forget, inside, settled, step, unstep } from './steps';
import type { Stand } from './data/tours';
import { shared } from './three/shared';
import { hush, keepStop, tourName, toursNow } from './tour';

/**
 * The hall: the one place where the objects of the museum are looked at. A visitor stands in front of an object,
 * steps up to it, touches it, looks closer, and steps back. The words of the object are under the picture, and
 * the keys at the foot of the screen are the same four everywhere. The address of an object, of a hall and of a
 * guided tour all open this screen.
 *
 * The 3D hall comes up by itself behind its still picture. Where it cannot, or the visitor is saving data or power, the
 * still pictures stand in for it: every key works on them, and a touch asks for the hall.
 */
export interface HallOptions {
  /** The object to start at, and whether to start up close to it. */
  start: string;
  up?: boolean;
  /** The hall whose introduction stands first under the picture, for an address that names a hall. */
  hall?: number;
  lights: boolean;
  setLights(on: boolean): void;
  /** Bring the 3D hall up without being asked. */
  auto: boolean;
  /** Never bring it up. */
  never: boolean;
  tour?: { id: string; part: string };
  /** The visitor has just asked for that tour, by a click: the guide may speak. */
  asked?: boolean;
  /** A few objects to go through in place of all, with a line about each, and the place that follows the last of them. */
  trip?: { stops: string[]; note(id: string): string; end: string };
  /** The words under the object, and the page of everything else that is known of it. */
  words(id: string): string;
  more(id: string): { html: string; wire(root: HTMLElement): () => void };
  poster(id: string, on: boolean): string;
  /** The visitor is at another object. */
  onAt(id: string): void;
  onTour(title: string | undefined): void;
}
export interface Hall { setLights(on: boolean): void; close(): void }

type Gallery = import('./three/walk/gallery').Gallery;
const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const still = (on: boolean) => `./walk-${on ? 'day' : 'night'}-1600.webp`;

export function openHall(host: HTMLElement, o: HallOptions): Hall {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, coarse = matchMedia('(pointer: coarse)').matches;
  const benchmark = new URLSearchParams(location.search).get('benchmark') === 'walk' && nameNow().startsWith('walk');
  const nameOf = (id: string) => said.piece(pieceById(id)!).name;
  let lights = o.lights, closed = false, gallery: Gallery | null = null, begun = false;
  /** The object the visitor is at. `bound`: the one they are on their way to. */
  let here = o.start, bound = here;
  /** Up close to it, or standing in front of it in the hall. */
  let up = false, hand: Hand | undefined, failed = false;
  /**
   * They stepped up themselves, so they can step back. Someone whom a link or the list brought straight to the object did
   * not: the first key is their way out, as they have never seen the hall.
   */
  let own = false;

  host.innerHTML = `
<h1 class="m-plate" tabindex="-1"><span class="m-plate__name"></span> <span class="m-plate__sub"></span></h1>
<div class="m-view">
  <img class="m-view__still" alt="" decoding="async" fetchpriority="high">
  <button type="button" class="m-chip">${icon('up')}<span></span></button>
</div>
<p class="m-say" aria-live="polite"></p><p class="m-say" role="status"></p>
${dock([])}
<section class="m-words guide" aria-label="${tx('tour.label')}" hidden></section>
<div class="m-words" id="hall-words"></div>
<p class="vh" id="hall-said" aria-live="polite"></p>`;
  const $ = <T extends HTMLElement>(sel: string) => host.querySelector<T>(sel)!;
  const view = $('.m-view'), img = $<HTMLImageElement>('.m-view__still'), chip = $<HTMLButtonElement>('.m-chip'), row = $('.m-dock'), words = $('#hall-words');
  const [say, note] = host.querySelectorAll<HTMLElement>('.m-say');

  // ---------- what the screen says ----------
  /** The next object: of the trip, or of the whole collection, which begins again after its last. */
  const order = () => o.trip?.stops ?? pieces.map((p) => p.id);
  const after = (id: string, by = 1): string => {
    const list = order(), i = list.indexOf(id);
    return list[(i + by + list.length) % list.length];
  };
  const keys = () => {
    const tour = guide.tour, list: Key[] = [];
    if (up && (own || hand?.near)) list.push({ act: 'back', icon: 'back', word: t('m.away') });
    else list.push({ act: 'out', icon: 'back', word: t(tour ? 'tour.leave' : 'm.out') });
    if (tour && !up && guide.heard) list.push({ act: 'voice', icon: guide.speaking ? 'pause' : 'hear', word: t(guide.speaking ? 'tour.pause' : 'tour.play') });
    else list.push({ act: 'closer', icon: 'closer', word: t(hand?.near ? 'm.again' : 'walk.near') });
    list.push({ act: 'light', icon: lights ? 'dark' : 'light', word: t(lights ? 'm.dark' : 'm.light') });
    if (tour) { if (!guide.last) list.push({ act: 'next', icon: 'next', word: t('tour.next'), go: true }); }
    else if (o.trip && here === o.trip.stops.at(-1)) list.push({ act: 'finish', icon: 'next', word: t('visit.finish'), go: true });
    else list.push({ act: 'next', icon: 'next', word: t('m.next'), go: true });
    setDock(row, list);
    if (!up) { chip.innerHTML = `${icon('up')}<span>${tx('m.up')}</span>`; say.textContent = ''; }
    chip.hidden = o.never || failed;
    view.classList.toggle('is-up', up);
    measure();
  };
  /** The name plate, with the place of the object in the order that the next key follows. A tour counts its own stops. */
  let counted = !o.tour;
  const plate = (p: Piece) => {
    const x = said.piece(p);
    $('.m-plate__name').textContent = x.name;
    $('.m-plate__sub').innerHTML = `${esc(x.yearText ?? String(p.year))}${counted ? ` <bdi class="m-plate__place">${tx('m.place', { n: order().indexOf(p.id) + 1, total: order().length })}</bdi>` : ''}`;
  };
  // on a phone on its side the picture stays while the words are read. At their end is one more key: there the one on the picture steps aside
  const atEnd = new IntersectionObserver((list) => host.classList.toggle('is-read', list[list.length - 1].isIntersecting));
  /** The still picture: of an object, or of the hall. It goes from day to night with the sky, as every picture of the page does (`relight` in main.ts). */
  const picture = (id?: string) => {
    if (id) { img.dataset.poster = id; delete img.dataset.hallpic; } else { img.dataset.hallpic = ''; delete img.dataset.poster; }
    img.removeAttribute('srcset'); img.src = id ? o.poster(id, lights) : still(lights);
  };
  let introduced = false;
  /** The visitor is at an object: its plate, its words and its address. */
  const arrive = (id: string, quiet = false) => {
    const p = pieceById(id)!, x = said.piece(p);
    here = id;
    host.dataset.hall = String(p.hall);
    plate(p);
    const hall = o.hall && !introduced ? hallById(o.hall) : undefined;
    introduced = true;
    words.innerHTML = `${o.trip ? `<p class="m-lead">${esc(o.trip.note(id))}</p>` : ''}${hall ? `<p class="m-hall"><b aria-hidden="true">${hall.id}</b><span>${tx('nav.hall', { n: hall.id, name: said.hall(hall).name })}</span></p><p>${esc(said.hall(hall).intro)}</p>` : ''}${o.words(id)}<button type="button" class="m-key m-key--row" data-key="more"><span>${tx('m.more')}</span></button>`;
    atEnd.disconnect(); atEnd.observe(words.lastElementChild!);
    if (!img.hidden && (!gallery || up)) picture(id);
    if (!quiet) $('#hall-said').textContent = x.name;
    o.onAt(id);
  };
  const top = () => { if (window.scrollY > 40) window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); };

  // ---------- the object in hand ----------
  let near = false;
  const take = (id: string) => {
    hand?.close();
    hand = takeInHand(id, {
      look: () => gallery?.look, lights: () => lights, setLights: o.setLights, calm,
      told: (word, line, english) => {
        chip.innerHTML = `${icon('turn')}<span>${esc(word)}</span>`;
        say.textContent = line;
        if (english) say.lang = 'en'; else say.removeAttribute('lang');
        if (!hand) return;
        // out of a close-up: the object is what there is to see, not the words that were being read
        if (near && !hand.near) top();
        near = hand.near;
        keys();
      },
    });
  };
  /** Step up to the object in front of the visitor. */
  const stepUp = async (closer = false, marked = true) => {
    if (!gallery || up) return;
    const id = here;
    up = true; own = marked; top();
    if (marked) step(stepDown);
    keys();
    try { await gallery.stepUp(id); } catch { up = false; keys(); return; }
    if (closed || !up || here !== id) return;
    take(id); keys();
    if (closer) hand!.closer();
  };
  const stepDown = () => {
    if (!up) return;
    up = false; hand?.close(); hand = undefined;
    gallery?.stepBack();
    keys();
  };
  /** Carry the visitor to an object. They arrive as they left: up close, or standing in the hall. */
  let arriving = 0;
  const carry = (id: string, stand?: Stand, near = up) => {
    const mine = own || !up;
    window.clearTimeout(arriving);
    if (up) { up = false; hand?.close(); hand = undefined; gallery?.stepBack(); }
    bound = id;
    arrive(id); top();
    if (!gallery) { waiting = { id, stand, near }; keys(); return; }
    gallery.goPiece(id, false, stand);
    keys();
    const there = () => {
      if (closed || bound !== id || !gallery) return;
      if (gallery.gliding) { arriving = window.setTimeout(there, 80); return; }
      guide.arrive(id);
      if (near) void stepUp(false, mine);
    };
    arriving = window.setTimeout(there, 80);
  };
  const next = (by: 1 | -1 = 1) => {
    if (guide.tour) { if (by > 0 && !guide.last) stop(); else if (by < 0) unstep(); return; }
    const near = up, came = up && !own, from = here;
    settled(() => {
      const to = after(from, by);
      step(() => carry(from, undefined, came), o.trip ? `visit-${to}` : `piece-${to}`);
      carry(to, undefined, near);
    });
  };

  // ---------- the guided tour ----------
  const guide = openGuide($('.guide'), {
    goTo: (id, stand) => { carry(id, stand, false); return gallery ? 'soon' : o.never || failed ? 'never' : 'later'; },
    moving: () => !!gallery?.gliding,
    onPart: () => { if (guide.tour) { setAddress(tourName(guide.tour, guide.part)); keepStop(guide.tour, guide.part); } keys(); },
    onState: () => { if (!closed) keys(); },
    onKey: () => go(),
  });
  /** On to the next stop. The back key of a phone goes back to the one before. */
  const stop = () => settled(() => {
    const tour = guide.tour!, part = guide.part, to = tour.parts[tour.parts.findIndex((p) => p.id === part) + 1];
    if (!to) return;
    step(() => guide.take(tour, part, true), tourName(tour, to.id));
    guide.step(1);
  });
  const leaveTour = () => {
    guide.take(undefined); hush(); counted = true; plate(pieceById(here)!);
    host.classList.remove('is-toured'); gallery?.follow(undefined);
    setAddress(`piece-${here}`); o.onTour(undefined); keys();
  };

  // ---------- everything else that is known of an object, on a page of its own over this one ----------
  let sheet: HTMLElement | undefined, unwire: (() => void) | undefined;
  const openMore = () => {
    if (sheet) return;
    const { html, wire } = o.more(here), opener = document.activeElement as HTMLElement | null;
    sheet = document.createElement('div');
    sheet.className = 'm-sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', nameOf(here));
    sheet.dataset.hall = host.dataset.hall!;
    sheet.innerHTML = `<h1 class="m-head" tabindex="-1">${esc(nameOf(here))}</h1><div class="m-words">${html}</div>${dock([{ act: 'shut', icon: 'close', word: t('stage.close') }])}`;
    const y = window.scrollY;
    host.hidden = true; host.after(sheet); gallery?.stop(); measure();
    window.scrollTo(0, 0);
    sheet.querySelector<HTMLElement>('h1')!.focus({ preventScroll: true });
    unwire = wire(sheet);
    sheet.addEventListener('click', onClick);
    const vr = sheet.querySelector<HTMLButtonElement>('[data-vr]'), xr = (navigator as Navigator & { xr?: { isSessionSupported(mode: string): Promise<boolean> } }).xr;
    if (vr && gallery) void xr?.isSessionSupported('immersive-vr').then((yes) => { vr.hidden = !yes; }, () => undefined);
    step(() => {
      unwire?.(); unwire = undefined; sheet?.remove(); sheet = undefined;
      host.hidden = false; measure(); window.scrollTo(0, y);
      if (!document.hidden) gallery?.start();
      opener?.focus({ preventScroll: true });
    });
  };

  // ---------- the 3D hall ----------
  let waiting: { id: string; stand?: Stand; near: boolean } | undefined;
  const fail = (text: string) => { failed = true; delete document.documentElement.dataset.busy; note.textContent = text; chip.hidden = true; guide.stranded(); };
  const go = async () => {
    if (begun || closed || o.never) return;
    begun = true;
    document.documentElement.dataset.busy = '1';
    try {
      const [{ openGallery }] = await Promise.all([import('./three/walk/gallery'), document.fonts.load('16px "PT Mono"').catch(() => undefined)]);
      if (closed) return;
      const makers = Object.fromEntries(pieces.map((p) => {
        const who = people[p.id]?.people.find((e) => !e.aside)?.who ?? [], year = said.piece(p).yearText ?? String(p.year);
        return [p.id, [who.length > 3 ? `${who.slice(0, 2).join(comma())} +${who.length - 2}` : who.join(comma()), year].filter(Boolean).join(comma())];
      }));
      try {
        gallery = openGallery({
          lights, start: benchmark ? undefined : bound, lite: coarse || innerWidth < 760, calm, fixed: false, display: css('--display'), text: css('--text') || undefined,
          signs: halls.map((h) => ({ no: h.id, name: said.hall(h).name, ground: css(`--h${h.id}`), ink: h.id === 4 || h.id === 5 ? '#14171a' : '#ffffff' })),
          names: Object.fromEntries(pieces.map((p) => [p.id, nameOf(p.id)])), makers,
          // while they are carried somewhere the objects on the way are not arrivals. When they walk by themselves each is
          onWhere: (w) => { if (w.piece && !gallery?.gliding && w.piece !== here && !up) { bound = w.piece; arrive(w.piece); if (!guide.tour && !o.trip) setAddress(`piece-${w.piece}`); guide.arrive(w.piece); keys(); } },
          onOpen: () => { void stepUp(); }, onRelease: () => row.querySelector<HTMLElement>('button')?.focus(), onTouch: () => undefined,
          onStep: (by) => { next(by); return true; },
          onLook: () => { if (!dragging) void stepUp(); },
        });
        gallery.attach(view);
      } catch { gallery?.rest(); gallery = null; return fail(t('stage.fail.graphics')); }
      const canvas = gallery.canvas;
      canvas.tabIndex = -1; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', t('walk.canvas'));
      if (guide.tour) gallery.follow(trailById(guide.tour.id)?.stops);
      if (benchmark) return measureWalk(gallery);
      const hot = canvas.classList.contains('is-live');
      if (waiting?.stand) gallery.goPiece(waiting.id, true, waiting.stand);
      await gallery.warm(); if (closed) return;
      if (!document.hidden) gallery.start();
      const near = waiting ? waiting.near : !!o.up;
      waiting = undefined;
      // a visitor who came for this very object finds themselves in front of it, up close
      if (near) { up = false; await stepUp(false, false); if (closed) return; }
      if (!hot) { await gallery.whole(); if (closed) return; }
      requestAnimationFrame(() => {
        canvas.classList.add('is-live');
        window.setTimeout(() => { if (closed) return; img.hidden = true; delete document.documentElement.dataset.busy; for (const fn of owed.splice(0)) fn(); }, 420);
      });
      guide.arrive(here);
    } catch { fail(t('walk.fail')); }
  };
  /** What was pressed while the hall was still coming up is done once it is there. */
  const owed: (() => void)[] = [];
  const once = (fn: () => void) => { if (gallery && img.hidden) fn(); else if (!failed && !o.never) { owed.length = 0; owed.push(fn); void go(); } };

  /** `?benchmark=walk`: 95 seconds of the same walk, and a report to copy (scripts/walk-benchmark-browser.mjs). */
  const measureWalk = async (g: Gallery) => {
    const meter = document.createElement('progress');
    meter.max = 95; meter.value = 0; meter.style.width = '100%';
    view.after(meter);
    const abort = () => g.endBenchmark('interrupted'), events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    const release = () => { for (const e of events) document.removeEventListener(e, abort, true); };
    await g.warm(); if (closed) return;
    g.start(); g.canvas.classList.add('is-live'); img.hidden = true;
    g.beginBenchmark((json) => {
      release(); meter.remove();
      const result = document.createElement('textarea');
      result.readOnly = true; result.rows = 12; result.style.width = '100%'; result.setAttribute('aria-label', 'JSON'); result.value = json;
      view.after(result); result.scrollIntoView({ block: 'nearest' });
    }, (s) => { meter.value = s; });
    for (const e of events) document.addEventListener(e, abort, { capture: true, once: true });
  };

  // ---------- hands ----------
  const touch = () => { if (up) hand?.touch(); else void stepUp(); };
  chip.addEventListener('click', () => once(touch));
  /**
   * A drag across an object that stands in front of the visitor takes hold of the object, not of the room: they step
   * up to it and it turns under the finger. A tap is the hall's: it goes to whatever was tapped.
   */
  let held: { id: number; x: number; y: number } | undefined, dragging = false, turned = 0;
  const onDown = (e: PointerEvent) => { if (!(e.target as Element).closest('button')) { held = { id: e.pointerId, x: e.clientX, y: e.clientY }; dragging = false; turned = 0; } };
  const onMove = (e: PointerEvent) => {
    if (!held || e.pointerId !== held.id || up && !dragging || !gallery || gallery.gliding) return;
    const dx = e.clientX - held.x;
    if (!dragging && (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(e.clientY - held.y))) return;
    e.stopPropagation();
    if (!dragging) { dragging = true; void stepUp(); }
    const deg = -dx * 0.5;
    if (hand) { hand.nudge(deg - turned, 0); turned = deg; }
  };
  const onUp = (e: PointerEvent) => { const far = !!held && Math.abs(e.clientX - held.x) > 8; held = undefined; if (dragging) window.setTimeout(() => { dragging = false; }, 60); else if (up && far) window.setTimeout(() => hand?.turned(), 400); };
  view.addEventListener('pointerdown', onDown, true); view.addEventListener('pointermove', onMove, true);
  view.addEventListener('pointerup', onUp, true); view.addEventListener('pointercancel', onUp, true);
  const untap = onTap(view, (e) => { if ((e.target as Element).closest('button')) return; if (!gallery || !img.hidden) once(touch); else if (up && !dragging) hand?.touch(); });

  /** Leave for another place of the museum: what is open over the hall is given back first. */
  const leaveTo = (href: string) => settled(() => goTo(href));
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (a && inside() && a.target !== '_blank' && placeOf(new URL(a.href)) && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); return leaveTo(a.href); }
    if ((e.target as Element).closest('[data-vr]') && gallery) { const g = gallery; unstep(); void g.enterVR(() => undefined).catch(() => { note.textContent = t('walk.vr.fail'); }); return; }
    const act = (e.target as Element).closest<HTMLElement>('[data-key]')?.dataset.key;
    if (act) press(act);
  };
  const press = (act: string) => {
    if (act === 'shut') unstep();
    // the step up may have been made for the visitor, by an address: then there is nothing in the history to undo
    if (act === 'back' && !stepBack()) stepDown();
    if (act === 'out') { if (guide.tour) leaveTour(); else leaveTo(link('')); }
    if (act === 'closer') once(() => { top(); if (up) hand?.closer(); else void stepUp(true); });
    if (act === 'light') { top(); o.setLights(!lights); }
    if (act === 'next') next();
    if (act === 'finish') leaveTo(link(o.trip!.end));
    if (act === 'voice') guide.toggle();
    if (act === 'more') openMore();
  };
  host.addEventListener('click', onClick);

  // the keys of a keyboard: wherever on the page they are pressed, unless a field there has a use for them
  const onKey = (e: KeyboardEvent) => {
    if (e.type === 'keyup') { gallery?.key(e, false); return; }
    if (closed || sheet || keyTaken(e) || e.altKey || e.ctrlKey || e.metaKey) { if (sheet && e.key === 'Escape') unstep(); return; }
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === 'Escape') { if (up && (own || hand?.near)) press('back'); return; }
    if (k === 'n' || k === 'p') { e.preventDefault(); next(k === 'n' ? 1 : -1); return; }
    if (k === 'd') { e.preventDefault(); press('light'); return; }
    const turn: Record<string, [number, number]> = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] };
    if (!turn[k]) return;
    // up and down go on scrolling the words, unless the object's own key has the focus
    if ((k === 'ArrowUp' || k === 'ArrowDown') && document.activeElement !== chip && arrowScrolls(e, false)) return;
    e.preventDefault();
    // as a finger does: a visitor who is not up at the object yet takes hold of it, and it turns
    if (hand) { top(); hand.nudge(...turn[k]); } else if (!up) once(() => void stepUp().then(() => hand?.nudge(...turn[k])));
  };
  const letGo = () => gallery?.letGo();
  const onHide = () => { if (document.hidden) gallery?.stop(); else if (!closed && !sheet) gallery?.start(); };
  document.addEventListener('keydown', onKey); document.addEventListener('keyup', onKey);
  window.addEventListener('blur', letGo);
  document.addEventListener('visibilitychange', onHide);

  // ---------- begin ----------
  // a step back within the hall begins at the top of the screen, where the object is, not where the words were left
  try { history.scrollRestoration = 'manual'; } catch { /* the browser puts it where it likes */ }
  up = !!o.up && !benchmark;
  picture(o.up ? here : undefined);
  // the picture is of the object, or of the hall before one gets to it
  const tour = o.tour ? toursNow().find((x) => x.id === o.tour!.id) : undefined;
  arrive(here, true);
  if (tour) { host.classList.add('is-toured'); up = false; guide.take(tour, o.tour!.part, !!o.asked); o.onTour(said.tour(tour)?.title); }
  keys();
  if (up) { up = false; take(here); up = true; chip.innerHTML = `${icon('turn')}<span>${tx('m.back')}</span>`; }
  if (benchmark) {
    // the measuring waits for a tap, as it always has: a browser is steadiest after one
    const start = document.createElement('button');
    start.type = 'button'; start.id = 'walk-start'; start.className = 'm-chip'; start.textContent = t('walk.start');
    chip.replaceWith(start);
    start.addEventListener('click', () => { start.remove(); void go(); });
  } else if (o.auto) void go();

  return {
    setLights(on) {
      lights = on;
      gallery?.setLights(on);
      keys();
    },
    close() {
      closed = true;
      try { history.scrollRestoration = 'auto'; } catch { /* as above */ }
      delete document.documentElement.dataset.busy;
      window.clearTimeout(arriving);
      hand?.close(); hand = undefined;
      untap(); unwire?.(); sheet?.remove();
      document.removeEventListener('keydown', onKey); document.removeEventListener('keyup', onKey);
      window.removeEventListener('blur', letGo); atEnd.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      guide.close(); forget();
      gallery?.rest(); gallery = null;
    },
  };
}
/** The first object of a hall. */
export const firstOf = (hall: number): string => inHall(hall)[0].id;
export const hot = (): boolean => !!shared.engine?.gallery;
