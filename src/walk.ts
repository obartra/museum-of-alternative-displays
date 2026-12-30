import { halls } from './data/halls';
import { people } from './data/people';
import { trailById, trails } from './data/trails';
import { tourStops, type Stand } from './data/tours';
import { openGuide } from './guide';
import { nearHtml, openNear } from './near';
import { labelPeople, openWho } from './who';
import { hush, tourName, toursNow, keepStop } from './tour';
import { goTo, link, nameNow, placeOf, setAddress } from './place';
import { bareKey, fullKey, nameFullKey } from './icons';
import { openBare, onTap } from './bare';
import { arrowScrolls, inWindow, keyTaken, pressOn } from './hands';
import { pieceById, pieces } from './data/pieces';
import { comma, said, t, tx } from './i18n';
import { pending } from './hush';
import * as plan from './three/walk/plan';
import { shared } from './three/shared';

/**
 * Walk the museum: seven halls in a row, every piece on its block in the hall it belongs to, to stroll through
 * or jump across. This is the page round the picture: where the visitor is, what the hall they are in is about,
 * the plan of the building, the buttons that do what the keys do. The building itself, and the visitor in it,
 * live in `three/walk` and load only when the walk starts.
 * The address follows the visitor from piece to piece, so the back button of a piece's page returns to its block.
 *
 * A trail that has a guided tour in the language in use is walked as that tour: the band under the picture
 * (`guide.ts`) takes the place of the Next and Previous buttons, and the address is the tour's, at its stop.
 * In a tour the visitor is carried from stop to stop, so the picture is left to the piece: the words on how to
 * walk go after a few seconds, and under a finger the walking buttons fold behind one key.
 *
 * In front of a piece, a key on the picture, or a click on the piece, brings it up for a closer look (`near.ts`):
 * the visitor steps up to it, turns it and looks into it, and a tour that is being told goes on being told.
 */
export interface WalkOptions {
  /** Piece to start in front of. Without one the walk starts at the door. */
  start?: string;
  /** Day or night, as the building's one switch stands. */
  lights: boolean;
  /** Start without being asked. Not where the picture would be drawn in software, or the visitor is saving data. */
  auto: boolean;
  /** Where the visitor has to ask for it: get the hall ready behind the still picture all the same, so that it is there when they do. */
  ahead?: boolean;
  /** The daylight switch, as the rest of the site draws it. */
  switchHtml: string;
  /** A guided tour to take up as the walk opens, and the part of it to be at. */
  tour?: { id: string; part: string };
  /** The visitor has just asked for that tour by a link: a small screen gives it the whole screen. */
  asked?: boolean;
  /** A tour was taken up or put down: its title, or nothing. For the title of the page. */
  onTour?: (title: string | undefined) => void;
}
export interface Walk {
  /** Day turned to night, or back. */
  setLights(on: boolean): void;
  /** The visitor has left the page: stop drawing and let go of everything. */
  close(): void;
}

const hallCss = (n: number, name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}${n}`).trim();
/** The ink that reads on each hall's enamel, as the stylesheet has it. */
const INK: Record<number, string> = { 4: '#14171a', 5: '#14171a' };
const still = (on: boolean, w: 800 | 1600) => `./walk-${on ? 'day' : 'night'}-${w}.webp`;
const LOOK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a7.5 7.5 0 015.96 12.05l4.25 4.24-1.42 1.42-4.24-4.25A7.5 7.5 0 1110.5 3zm0 2a5.5 5.5 0 100 11 5.5 5.5 0 000-11zm1 2.5v2h2v2h-2v2h-2v-2h-2v-2h2v-2z"/></svg>';

export function openWalk(host: HTMLElement, o: WalkOptions): Walk {
  let lightsOn = o.lights, closed = false;
  let benchmark = !o.start && !o.tour && new URLSearchParams(location.search).get('benchmark') === 'walk';
  const coarse = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const names = Object.fromEntries(pieces.map((p) => [p.id, said.piece(p).name]));
  // the second line of each plate: the first people named for the piece as its makers, and its year
  const makers = Object.fromEntries(pieces.map((p) => {
    const who = people[p.id]?.people.find((e) => !e.aside)?.who ?? [], year = said.piece(p).yearText ?? String(p.year);
    return [p.id, [who.length > 3 ? `${who.slice(0, 2).join(comma())} +${who.length - 2}` : who.join(comma()), year].filter(Boolean).join(comma())];
  }));
  const hallName = (n: number) => said.hall(halls[n - 1]).name;

  host.innerHTML = `
<div class="walk__view" id="walk-view">
  <img class="walk__still" id="walk-still" data-hallpic src="${still(lightsOn, 800)}" srcset="${still(lightsOn, 800)} 800w, ${still(lightsOn, 1600)} 1600w" sizes="100vw" width="1600" height="900" alt="${tx('walk.still')}" fetchpriority="high" decoding="async">
  <button type="button" class="btn walk__start" id="walk-start"${o.auto && !benchmark ? ' hidden' : ''}>${tx('walk.start')}</button>
  <p class="walk__hint" id="walk-hint"></p>
  <p class="walk__note" id="walk-note" role="status"></p>
  <div class="walk__who" id="walk-who" role="group" aria-label="${tx('walk.who')}" hidden></div>
  <button type="button" class="walk__key walk__step walk__step--prev" data-step="-1" aria-label="${tx('walk.prev')}" title="${tx('walk.prev')}" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <button type="button" class="walk__key walk__step walk__step--next" data-step="1" aria-label="${tx('walk.next')}" title="${tx('walk.next')}" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <div class="walk__zoom" id="walk-zoom" role="group" aria-label="${tx('keys.zoom')}" hidden>
    <button type="button" class="walk__key" data-zoom="1.5" aria-label="${tx('walk.zoom.in')}" title="${tx('walk.zoom.in')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>
    <button type="button" class="walk__key" data-zoom="0.6667" aria-label="${tx('walk.zoom.out')}" title="${tx('walk.zoom.out')}" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>
  </div>
  <button type="button" class="walk__key walk__fold" id="walk-fold" aria-controls="walk-pad" aria-expanded="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.5 4.5H13V11h4.5V8.5L22 12l-4.5 3.5V13H13v4.5h2.5L12 22l-3.5-4.5H11V13H6.5v2.5L2 12l4.5-3.5V11H11V6.5H8.5z"/></svg><span>${tx('walk.walk')}</span></button>
  <div class="walk__pad" id="walk-pad" role="group" aria-label="${tx('walk.pad')}" hidden>
    <button type="button" class="walk__key" data-go="1" data-turn="0" aria-label="${tx('walk.go.forward')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5l7 9H5z"/></svg></button>
    <button type="button" class="walk__key" data-go="0" data-turn="1" aria-label="${tx('walk.go.left')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l9-7v14z"/></svg></button>
    <button type="button" class="walk__key" data-go="-1" data-turn="0" aria-label="${tx('walk.go.back')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19l-7-9h14z"/></svg></button>
    <button type="button" class="walk__key" data-go="0" data-turn="-1" aria-label="${tx('walk.go.right')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12l-9 7V5z"/></svg></button>
  </div>
  <button type="button" class="walk__key walk__look" id="walk-look" hidden>${LOOK}<span>${tx('walk.near')}</span></button>
  <p class="walk__cc" id="walk-cc" aria-hidden="true" hidden></p>
  ${nearHtml()}
  <p class="bare__hint" id="walk-bare" aria-live="polite"></p>
</div>
<section class="guide" id="walk-guide" aria-label="${tx('tour.label')}" hidden></section>
<p class="walk__where" id="walk-where"></p><p class="vh" id="walk-said" aria-live="polite"></p>
<div class="walk__plan" id="walk-plan" role="group" aria-label="${tx('walk.plan')}" style="--long: ${plan.LENGTH}; --wide: ${2 * plan.HALF}">
  ${halls.map((h) => { const b = plan.bayOf(h.id), long = b.to - b.from, clear = (h.id === 1 ? 2 : 1) * plan.PITCH - plan.BLOCK / 2; return `<button type="button" class="walk__bay" data-hall="${h.id}" data-bay="${h.id}" style="flex-grow: ${long}; --at: ${(((h.id === 1 ? 0.62 : 0.5) * clear / long) * 100).toFixed(2)}%" disabled><span aria-hidden="true">${h.id}</span><span class="vh">${tx('nav.hall', { n: h.id, name: hallName(h.id) })}</span></button>`; }).join('')}
  <svg class="walk__blocks" viewBox="0 ${-plan.HALF} ${plan.LENGTH} ${2 * plan.HALF}" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    ${plan.walls.map((x) => [-1, 1].map((side) => `<rect class="walk__wall" x="${x - 0.4}" y="${side < 0 ? -plan.HALF : plan.GATE / 2}" width="0.8" height="${plan.HALF - plan.GATE / 2}"/>`).join('')).join('')}
    ${trails.map((tr) => {
      const stops = tr.stops.map((id) => plan.placeOf(id)).filter((p) => !!p);
      if (!stops.length) return '';
      // as on the floor: each trail has its own place in front of a block, so that two that stop there lie side by side
      const spur = (p: plan.Place) => p.x + tr.spur, end = (p: plan.Place) => p.z - p.side * (plan.BLOCK / 2 + 0.34);
      const d = `M${plan.DOOR.x} ${tr.lane}H${Math.max(...stops.map(spur))}` + stops.map((p) => `M${spur(p)} ${tr.lane}V${end(p)}`).join('');
      return `<path class="walk__trail walk__trail--under" data-trail="${tr.id}" d="${d}"/><path class="walk__trail" data-trail="${tr.id}" d="${d}" stroke="${tr.colour}"/><path class="walk__trail walk__stops" data-trail="${tr.id}" d="${stops.map((p) => `M${spur(p)} ${end(p)}h0`).join('')}" stroke="${tr.colour}"/>`;
    }).join('')}
    ${plan.places.map((p) => `<rect class="walk__block" data-piece="${p.id}" x="${p.x - plan.BLOCK / 2}" y="${p.z - plan.BLOCK / 2}" width="${plan.BLOCK}" height="${plan.BLOCK}" fill="${INK[p.hall] ?? '#ffffff'}"><title>${names[p.id]}</title></rect>`).join('')}
  </svg>
  <span class="walk__me" id="walk-me" aria-hidden="true"><svg viewBox="-10 -10 20 20" focusable="false"><path d="M9 0L-7 7.5L-3.5 0L-7 -7.5Z"/></svg></span>
</div>
<div class="walk__bar">
  <label class="pickbox walk__goto walk__pick"><span aria-hidden="true">${tx('trail.label')}</span><select id="walk-trail" aria-label="${tx('trail.label')}"><option value="">${tx('trail.none')}</option>${trails.map((tr) => `<option value="${tr.id}">${tx(`trail.${tr.id}`)}</option>`).join('')}</select></label>
  <button type="button" class="btn" data-walk="prev" disabled>${tx('walk.prev')}</button>
  <button type="button" class="btn" data-walk="next" disabled>${tx('walk.next')}</button>
  <label class="pickbox walk__goto"><span aria-hidden="true">${tx('walk.goto')}</span><select id="walk-goto" aria-label="${tx('walk.goto')}" disabled><option value="">${tx('walk.goto')}</option>${halls.map((h) => `<optgroup label="${tx('nav.hall', { n: h.id, name: hallName(h.id) })}">${plan.places.filter((p) => p.hall === h.id).map((p) => `<option value="${p.id}">${names[p.id]}</option>`).join('')}</optgroup>`).join('')}</select></label>
  <span class="gap"></span>
  ${o.switchHtml}
  <button type="button" class="btn" data-walk="vr" hidden>${tx('walk.vr')}</button>
  ${bareKey('data-walk="bare"', tx('stage.clear'))}
  ${fullKey('data-walk="full"', tx('stage.expand'))}
</div>
<p class="walk__intro" id="walk-intro"></p>
<p class="walk__keys small muted">${tx(coarse ? 'walk.hint.touch' : 'walk.keys')}</p>
<dialog class="sheet" id="walk-sheet" aria-labelledby="walk-sheet-title"></dialog>`;

  const view = document.getElementById('walk-view')!, stillImg = document.getElementById('walk-still') as HTMLImageElement;
  const startBtn = document.getElementById('walk-start') as HTMLButtonElement, hint = document.getElementById('walk-hint')!, note = document.getElementById('walk-note')!;
  // The still picture stands for the hall. Where the hall waits to be asked for, a tap on the picture or a press
  // of the mouse asks, as the key over it does, and does nothing else.
  const wake = (e: Event) => { if (begun || closed || startBtn.hidden) return; e.preventDefault(); startBtn.click(); };
  stillImg.draggable = false;
  stillImg.addEventListener('click', wake);
  stillImg.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch') wake(e); });
  // A finger that drags sideways across the picture asks as well. And whichever press it was, if it is still down
  // when the hall comes up, the hall takes it over: the drag that asked for the hall is the first one in it.
  // A tour is not begun this way: it speaks, and a browser lets a page speak only after a tap or a key.
  const hand = pressOn(stillImg, { swipe: () => { if (!begun && !closed && !startBtn.hidden && !guide.tour) startBtn.click(); } });
  const where = document.getElementById('walk-where')!, planEl = document.getElementById('walk-plan')!, me = document.getElementById('walk-me')!, pad = document.getElementById('walk-pad')!;
  const zoomEl = document.getElementById('walk-zoom')!, steps = [...host.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const intro = document.getElementById('walk-intro')!, fold = document.getElementById('walk-fold') as HTMLButtonElement, look = document.getElementById('walk-look') as HTMLButtonElement;
  let introFor = 0;
  const btn = (name: string) => host.querySelector<HTMLButtonElement>(`[data-walk="${name}"]`)!;
  const fullBtn = btn('full'), vrBtn = btn('vr'), goto = document.getElementById('walk-goto') as HTMLSelectElement;
  const fine = matchMedia('(pointer: fine)').matches;

  type Gallery = import('./three/walk/gallery').Gallery;
  let gallery: Gallery | null = null, canvas: HTMLCanvasElement | null = null, begun = false, raf = 0, trailNow: string[] | undefined;
  let releaseBenchmark: (() => void) | undefined;
  let benchmarkInterrupted = false;
  /** The piece the visitor last stood in front of: where the address points. */
  let last = o.start && plan.placeOf(o.start) ? o.start : '';
  /**
   * Keep the address on the piece in front of the visitor, or in a tour on the stop the tour is at.
   * Nothing is added to the browser's history. In full view the address is left alone, as the step back out of
   * full view has to land on this very page: `anyway` is for the moment that step has been taken.
   */
  const mark = (anyway = false) => {
    if (benchmark) return;
    if (guide.tour && !closed) keepStop(guide.tour, guide.part);
    const now = nameNow();
    if (closed || (!anyway && host.classList.contains('is-full')) || !/^(walk|tour)/.test(now)) return;
    const to = guide.tour ? tourName(guide.tour, guide.part) : last ? `walk-${last}` : now.startsWith('tour') ? 'walk' : '';
    if (to && now !== to) setAddress(to);
  };

  /** Say where the visitor is: the hall, and the piece in front of them if there is one, with the way to its page. */
  const said_ = document.getElementById('walk-said')!;
  let saying = 0;
  const tell = (w: { hall: number; piece?: string }) => {
    const p = w.piece ? pieceById(w.piece) : undefined;
    host.dataset.hall = String(w.hall || 1);
    where.innerHTML = w.hall
      ? `<b class="walk__no" aria-hidden="true">${w.hall}</b><span>${tx('nav.hall', { n: w.hall, name: hallName(w.hall) })}</span>${p ? `<a class="btn walk__open" href="${link(`piece-${p.id}`)}">${tx('walk.open', { name: names[p.id] })}</a>` : ''}`
      : '';
    // a screen reader hears where the visitor came to rest, once, and not each piece passed on the way
    window.clearTimeout(saying);
    saying = window.setTimeout(() => { said_.textContent = w.hall ? [t('nav.hall', { n: w.hall, name: hallName(w.hall) }), p ? names[p.id] : ''].filter(Boolean).join('. ') : ''; }, 900);
    for (const b of planEl.querySelectorAll<HTMLElement>('[data-bay]')) b.setAttribute('aria-current', String(Number(b.dataset.bay) === w.hall));
    // what the hall the visitor has walked into is about, as its own page says it
    if (w.hall && w.hall !== introFor) { introFor = w.hall; intro.textContent = said.hall(halls[w.hall - 1]).intro; }
    for (const b of planEl.querySelectorAll<SVGElement>('[data-piece]')) b.classList.toggle('is-here', b.dataset.piece === w.piece);
    goto.value = w.piece ?? '';
    if (w.piece) { last = w.piece; mark(); }
    guide.arrive(w.piece);
    layLook();
  };
  /** Where the tour wants the visitor stood, asked for before the hall was there to stand in. */
  let waiting: { piece: string; stand?: Stand } | undefined, failed = false;
  /** A phone, held upright or on its side: the screen that a tour is given the whole of. */
  const small = () => matchMedia('(max-width: 619px), (orientation: landscape) and (max-height: 500px)').matches;
  /** The words on how to walk leave the picture: at once, or after a while. */
  let quieting = 0;
  const quiet = (after = 0) => {
    window.clearTimeout(quieting);
    if (after) quieting = window.setTimeout(() => { hint.style.opacity = '0'; }, after); else hint.style.opacity = '0';
  };
  /** The walking buttons are for a finger. In a tour they wait behind one key until the visitor asks for them. */
  let padOpen = false;
  const layPad = () => {
    const live = !!gallery && coarse, folded = live && !!guide.tour;
    fold.hidden = !folded;
    fold.setAttribute('aria-expanded', String(folded && padOpen));
    pad.hidden = !live || (folded && !padOpen);
  };
  /** The key that offers a closer look is on the picture while the visitor stands in front of a piece. */
  /** The visitor has walked in, and nothing stands before the hall any more. */
  let entered = false;
  const layLook = () => { look.hidden = !entered || !gallery?.where.piece || !!near.piece; };
  const near = openNear(document.getElementById('walk-near')!, {
    stepUp: async (id) => { await gallery!.stepUp(id); return gallery!.look; },
    stepBack: () => gallery?.stepBack(),
    canvas: () => canvas,
    lights: () => lightsOn,
    onOpen: () => { host.classList.add('is-near'); layLook(); layWho(); },
    onShut: (had) => {
      // also from a face on the plate, which stands outside the look
      const within = had || host.querySelector('#walk-who')!.contains(document.activeElement);
      bare.set(false);
      host.classList.remove('is-near');
      layLook();
      layWho();
      if (within) (look.hidden ? canvas : look)?.focus({ preventScroll: true });
    },
  });
  // picture only: the hall or the piece up close, and nothing else on it
  const bare = openBare({
    root: host,
    hint: document.getElementById('walk-bare')!,
    keys: () => [...host.querySelectorAll<HTMLElement>('[data-walk="bare"]')],
    canvas: () => canvas,
    active: () => !closed && !who.open && host.isConnected,
    show: () => { const r = view.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) view.scrollIntoView({ block: r.height > innerHeight ? 'start' : 'center', behavior: calm ? 'auto' : 'smooth' }); },
  });
  // up close, a tap on the piece brings the controls back. In the hall the hall itself is asked (gallery.tapped)
  const untapNear = onTap(view, () => { if (bare.on && near.piece) bare.set(false); });
  /** Bring the piece the visitor stands in front of up close. Not on the way somewhere: the hall has to have come to rest. */
  const lookAt = (id?: string) => {
    if (!id || !entered || !gallery || gallery.gliding || near.piece === id) return;
    near.open(id);
    host.querySelector<HTMLElement>('.near__back')?.focus({ preventScroll: true });
  };
  const guide = openGuide(document.getElementById('walk-guide')!, {
    goTo: (piece, stand) => {
      // the tour moves on: a closer look at the stop before is over
      near.shut();
      if (gallery) { gallery.goPiece(piece, false, stand); return 'soon'; }
      waiting = { piece, stand };
      return failed ? 'never' : 'later';
    },
    moving: () => !!gallery?.gliding,
    // a tour asked for with a click: the guide begins, the walk starts if it had not, and a phone gives it the whole screen
    enter: (id) => { follow(id, { say: true }); if (guide.tour && small()) setFull(true); else void go(); },
    leave: () => { follow(''); (host.querySelector<HTMLElement>('.guide__start') ?? canvas)?.focus({ preventScroll: true }); },
    onPart: () => { mark(); layWho(); },
    onTold: () => bare.set(false),
    onKey: () => { if (gallery) quiet(); void go(); },
  });
  /**
   * The people of the piece the visitor is at, on the plate in the corner of the picture. In a tour, the people
   * its stop is about. Up close to a piece, the people of its label. A profile opens over the picture, and takes
   * one step in the history, so that the back button of a phone closes it and stays in the hall.
   */
  let sheetStep = false, sheetPop = false;
  const who = openWho(document.getElementById('walk-who')!, document.getElementById('walk-sheet') as HTMLDialogElement, {
    onOpen: () => { try { history.pushState({ who: true }, ''); sheetStep = true; } catch { sheetStep = false; } },
    onClose: () => { if (sheetStep) { sheetStep = false; sheetPop = true; history.back(); } },
  });
  const layWho = () => {
    const tour = guide.tour, part = tour?.parts.find((x) => x.id === guide.part);
    const stop = tour && part && tourStops(tour).includes(part) ? part.id : '';
    if (stop && part?.who?.length && (!near.piece || near.piece === stop)) who.show(stop, part.who, trailById(tour!.id)?.colour ?? '#1f9d55');
    else if (near.piece) who.show(near.piece, labelPeople(near.piece));
    else who.show('', []);
  };
  const fail = (text: string) => { hint.textContent = ''; note.textContent = text; startBtn.hidden = true; failed = true; guide.stranded(); };

  /** Keep the mark on the plan under the visitor's feet, pointing the way they face. */
  let marked = '';
  const track = () => {
    raf = requestAnimationFrame(track);
    if (!gallery) return;
    const pc = (v: number) => Math.max(0, Math.min(100, v * 100)).toFixed(2);
    // on the plan the hall runs to the right and the windows are along the top
    const spot = `${pc(gallery.x / plan.LENGTH)}|${pc(gallery.z / (2 * plan.HALF) + 0.5)}|${Math.round((Math.atan2(-Math.cos(gallery.yaw), -Math.sin(gallery.yaw)) * 180) / Math.PI)}`;
    if (spot === marked) return;
    marked = spot;
    const [x, y, turn] = spot.split('|');
    me.style.left = `${x}%`; me.style.top = `${y}%`; me.style.setProperty('--turn', `${turn}deg`);
  };

  /** The hall, from when it is in the page. `gallery` is the same one, from when the visitor has asked for it. */
  let hall: Gallery | null = null, readying: Promise<Gallery | null> | undefined;
  /** Its scripts have not come. */
  let missing = false;
  const getReady = () => readying ??= (async () => {
    const there = pending();
    try {
      // the picture of it comes first, and the hall after that. A hall that is standing already needs none
      if (!shared.engine?.gallery) { await Promise.race([stillImg.decode(), new Promise((r) => setTimeout(r, 2500))]).catch(() => undefined); if (closed) return null; }
      missing = true;
      const { prepareHall } = await import('./three/walk/ahead');
      missing = false;
      if (closed) return null;
      const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return hall = await prepareHall({
        lights: lightsOn, start: o.start, calm, fixed: false,
        signs: halls.map((h) => ({ no: h.id, name: hallName(h.id), ground: hallCss(h.id, 'h'), ink: INK[h.id] ?? '#ffffff' })),
        names, makers, display: css('--display'), text: css('--text') || undefined,
        onWhere: (at) => { if (gallery) tell(at); },
        onOpen: (id) => leaveTo(link(`piece-${id}`)),
        onRelease: () => { if (host.classList.contains('is-full')) setFull(false); else ((guide.tour ? host.querySelector<HTMLElement>('[data-guide="next"]:not(:disabled)') : null) ?? where.querySelector('a') ?? btn('next')).focus(); },
        onTouch: () => { hint.style.opacity = '0'; },
        onStep: (by) => guide.step(by),
        onLook: (id) => lookAt(id),
        // a key of the lens that has nowhere further to go is put out
        onZoom: (zoom, most) => { for (const b of zoomEl.querySelectorAll<HTMLButtonElement>('button')) { const off = Number(b.dataset.zoom) > 1 ? zoom >= most : zoom <= 1; if (off && b === document.activeElement) canvas?.focus({ preventScroll: true }); b.disabled = off; } },
      }, view, () => !closed) ?? null;
    } finally { there(); }
  })();

  /** The graphics card may be away for a moment, or for longer. The still picture stays until it is back, and after a while the visitor is told why. */
  const cardFor = async (up: Gallery): Promise<void> => {
    while (up.lost && !closed) {
      const back = new Promise((done) => up.canvas.addEventListener('webglcontextrestored', done, { once: true }));
      await up.whole();
      if (!up.lost || closed) return;
      hint.textContent = ''; note.textContent = t('walk.fail.graphics'); guide.stranded();
      await back;
      if (closed) return;
      note.textContent = ''; hint.textContent = t('walk.loading');
      await up.whole();
    }
  };

  const go = async () => {
    if (begun || closed) return;
    begun = true;
    startBtn.hidden = true;
    // the hall as the visitor left it a moment ago stands there at once. In another language it is made anew, behind the still picture
    host.classList.toggle('is-hot', shared.engine?.gallery?.seen === document.documentElement.lang && shared.engine.gallery.stood && !shared.engine.gallery.lost);
    // a visitor who has started the walk once in this tab gets it back by itself, after Back from a page opened in it
    if (!benchmark) { try { sessionStorage.setItem('walked', '1'); } catch { /* it waits for a tap again */ } }
    window.clearTimeout(quieting); hint.style.opacity = '';
    hint.textContent = t('walk.loading');
    const there = pending();
    try {
      try {
        const up = await getReady();
        if (closed) return;
        if (!up) throw new Error('the hall did not come up');
        await cardFor(up);
        if (closed) return;
        gallery = up;
        canvas = gallery.canvas;
        // in another language it is another hall, and has not been seen
        if (!gallery.seen) host.classList.remove('is-hot');
        canvas.setAttribute('aria-label', t('walk.canvas'));
        gallery.setFree(host.classList.contains('is-full'));
        gallery.tapped = () => { if (!bare.on) return false; bare.set(false); return true; };
      } catch {
        hall?.rest(); hall = gallery = null; canvas = null;
        if (missing) throw new Error('the hall did not come down the line');
        return fail(t('walk.fail.graphics'));
      }
      for (const b of planEl.querySelectorAll<HTMLButtonElement>('[data-bay]')) b.disabled = false;
      planEl.classList.add('is-live'); goto.disabled = false;
      if (waiting) { gallery.goPiece(waiting.piece, true, waiting.stand); waiting = undefined; }
      tell(gallery.where);
      gallery.follow(trailNow);
      if (benchmark) {
        // Keep the existing translated walk start control and show one copyable JSON report.
        const abort = () => gallery?.endBenchmark('interrupted');
        const events = ['pointerdown', 'keydown', 'change', 'wheel', 'touchmove'] as const;
        const release = () => { for (const event of events) document.removeEventListener(event, abort, true); window.removeEventListener('blur', abort); releaseBenchmark = undefined; };
        releaseBenchmark = release;
        const meter = document.createElement('progress');
        meter.max = 95; meter.value = 0; meter.style.width = '100%';
        meter.setAttribute('aria-label', t('walk.start'));
        view.after(meter);
        gallery.beginBenchmark((json) => {
          release(); meter.remove(); benchmark = false;
          if (closed) return;
          const panel = document.createElement('section');
          const result = document.createElement('textarea');
          result.readOnly = true; result.rows = 12; result.style.width = '100%';
          result.setAttribute('aria-label', 'JSON'); result.value = json;
          const copy = document.createElement('button');
          copy.type = 'button'; copy.className = 'btn'; copy.textContent = t('embed.copy');
          copy.addEventListener('click', () => {
            if (navigator.clipboard?.writeText) {
              void navigator.clipboard.writeText(result.value).catch(() => { result.focus(); result.select(); });
            } else { result.focus(); result.select(); }
          });
          panel.append(result, copy); view.after(panel);
          panel.scrollIntoView({ block: 'nearest' });
        }, (seconds) => { meter.value = seconds; });
        for (const event of events) document.addEventListener(event, abort, { capture: true, once: true });
        window.addEventListener('blur', abort, { once: true });
        if (document.hidden || benchmarkInterrupted) gallery.endBenchmark('interrupted');
      }
      const hot = host.classList.contains('is-hot');
      const held = hand.held();
      if (held && !benchmark) gallery.grab(held);
      track();
      // the still picture stays until the live hall can show all that it shows, the town and the mountain too
      if (!hot && !benchmark) { await gallery.whole(); if (gallery.lost) await cardFor(gallery); if (closed) return; }
      gallery.enter(); entered = true; layLook();
      requestAnimationFrame(() => { canvas!.classList.add('is-live'); window.setTimeout(() => { if (!closed) stillImg.hidden = true; }, 500); });
      for (const b of host.querySelectorAll<HTMLButtonElement>('[data-walk]')) b.disabled = false;
      zoomEl.hidden = false; for (const b of steps) b.hidden = false;
      layPad();
      hint.textContent = benchmark ? '' : t(coarse ? 'walk.hint.touch' : 'walk.hint.keys');
      if (guide.tour) quiet(4500);
      if (!coarse) canvas.focus({ preventScroll: true });
      // a headset, where there is one
      const xr = (navigator as Navigator & { xr?: { isSessionSupported(mode: string): Promise<boolean> } }).xr;
      void xr?.isSessionSupported('immersive-vr').then((yes) => { if (yes && !closed) vrBtn.hidden = false; }, () => undefined);
    } catch {
      fail(t('walk.fail'));
    } finally { there(); }
  };

  // Full view takes one step in the browser's history, so the back button of a phone closes it and stays on the page.
  let stepped = false;
  const setFull = (full: boolean, byBack = false) => {
    if (full === host.classList.contains('is-full')) return;
    if (!full) bare.set(false);
    // leaving full view by its button ends a closer look as well: the step back is then full view's own
    if (!full && !byBack) near.shut();
    // closing by the button takes the step back, and the browser tells us when it has: `onPop` then sees to the address
    let pending = false;
    if (full) { try { history.pushState({ full: true }, ''); stepped = true; } catch { stepped = false; } }
    else if (stepped) { stepped = false; if (!byBack) { pending = true; history.back(); } }
    host.classList.toggle('is-full', full);
    for (const el of document.querySelectorAll<HTMLElement>('body > .vh, .top, .foot, .walk__lead')) el.inert = full;
    nameFullKey(fullBtn, full, t(full ? 'stage.close' : 'stage.expand'));
    document.body.style.overflow = full ? 'hidden' : '';
    gallery?.setFree(full);
    gallery?.resize();
    if (full && !begun) void go();
    if (!full && !pending) mark();
  };
  /**
   * Leave the walk for another page of the site. Out of full view, its step in the history is taken back first,
   * so that the way back from that page leads straight to this piece or this stop, and not through a page twice.
   */
  let leaving = '';
  const leaveTo = (href: string) => {
    // the profile's own step in the history is taken back as well
    const steps = (sheetStep ? 1 : 0) + (host.classList.contains('is-full') && stepped ? 1 : 0);
    if (sheetStep) { sheetStep = false; who.shut(true); }
    if (host.classList.contains('is-full')) stepped = false;
    if (steps) { leaving = href; history.go(-steps); }
    else { mark(true); goTo(href); }
  };
  // the step back out of full view lands on this page again: only then is the address brought up to date
  const onPop = () => {
    if (leaving) { const to = leaving; leaving = ''; mark(true); goTo(to); return; }
    // the step of a profile, taken back as it closed. Or the back button of a phone, with a profile open: it closes
    if (sheetPop) { sheetPop = false; return; }
    if (who.open) { sheetStep = false; who.shut(); return; }
    // the back button of a phone, with a closer look open: back to the hall and no further. The step that full view
    // had taken has just been spent, so it is taken again
    if (near.piece) {
      near.shut();
      if (host.classList.contains('is-full')) { try { history.pushState({ full: true }, ''); stepped = true; } catch { stepped = false; setFull(false, true); } }
      return;
    }
    if (host.classList.contains('is-full')) { stepped = false; setFull(false, true); } else mark();
  };
  const onKey = (e: KeyboardEvent) => {
    // with a profile open, Escape is the profile's: it closes it and nothing else
    if (e.key !== 'Escape' || e.defaultPrevented || who.open) return;
    if (near.piece) { e.preventDefault(); near.shut(); }
    else if (host.classList.contains('is-full') && document.activeElement !== canvas) setFull(false);
  };

  // The hall is the one thing on this page that keys can move. So its keys are the hall's wherever on the page they
  // are pressed, with or without the focus, unless a field or a list there has a use for them. An arrow that
  // scrolls the page, or a part of it, goes on scrolling it, and Enter opens a piece only with the focus on nothing
  // at all, where it could mean nothing else. Before the hall is open, a key that would walk it asks for it.
  const HALL_KEY = /^(Arrow(Left|Right|Up|Down)|[wasdnp1-9+=-]|Enter|Shift)$/;
  const onKeys = (e: KeyboardEvent) => {
    // the hall has heard this one itself, unless the visitor is up close: then the piece is turned by it
    if (e.target === canvas && !near.piece) return;
    // a key let go is let go, wherever the focus has gone since
    if (e.type === 'keyup') return gallery?.key(e, false);
    if (closed || who.open || keyTaken(e) || !inWindow(view)) return;
    if (near.piece) return near.key(e, e.target === canvas);
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (!HALL_KEY.test(k) || (k === 'Enter' && e.target !== document.body) || arrowScrolls(e, false)) return;
    if (gallery) return gallery.key(e, true);
    // a tour is begun by its own key, which says what it will do: it takes the screen on a phone, and it speaks
    if (k !== 'Shift' && k !== 'Enter' && !begun && !failed && !startBtn.hidden && !guide.tour) { e.preventDefault(); startBtn.click(); }
  };
  const onBlur = () => gallery?.letGo();

  const onClick = (e: MouseEvent) => {
    // a link to another page, followed out of full view
    const out = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (out && placeOf(new URL(out.href)) && (host.classList.contains('is-full') || sheetStep) && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); return leaveTo(out.href); }
    const el = (e.target as Element).closest<HTMLElement | SVGElement>('[data-walk], [data-bay], [data-piece], [data-step], [data-zoom], #walk-start, #walk-fold, #walk-look');
    if (!el) return;
    if (el.dataset.zoom) return gallery?.zoomBy(Number(el.dataset.zoom));
    // the arrows on the picture do what N and P do: in a tour the step is the guide's
    if (el.dataset.step) { const by = Number(el.dataset.step) as 1 | -1; near.shut(); if (!guide.step(by)) gallery?.next(by); return; }
    if (el.id === 'walk-look') return lookAt(gallery?.where.piece);
    // the button on the picture: in a tour the guide begins once the visitor stands at the stop, and a phone gives the tour the whole screen
    if (el.id === 'walk-start') { if (guide.tour) { guide.begin(); if (small()) return setFull(true); } return void go(); }
    if (el.id === 'walk-fold') { padOpen = !padOpen; return layPad(); }
    const name = el.dataset.walk;
    // going somewhere else in the hall ends a closer look
    if (el.dataset.piece || el.dataset.bay || name === 'prev' || name === 'next' || name === 'vr') near.shut();
    if (el.dataset.piece) gallery?.goPiece(el.dataset.piece);
    if (el.dataset.bay && gallery) {
      // with a mouse the plan is a map: go to the very place. From the keyboard, or under a finger, go into that bay
      const r = planEl.getBoundingClientRect();
      if (fine && e.detail > 0 && r.width > 0) {
        const [x, z] = plan.free(((e.clientX - r.left) / r.width) * plan.LENGTH, ((e.clientY - r.top) / r.height - 0.5) * 2 * plan.HALF);
        const far = Math.hypot(x - gallery.x, z - gallery.z);
        gallery.goTo({ x, z, yaw: far > 1.5 ? Math.atan2(gallery.x - x, gallery.z - z) : gallery.yaw });
      } else gallery.goHall(Number(el.dataset.bay));
    }
    if (name === 'prev') gallery?.next(-1);
    if (name === 'next') gallery?.next(1);
    if (name === 'full') setFull(!host.classList.contains('is-full'));
    if (name === 'bare') bare.set(!bare.on);
    if (name === 'vr' && gallery) {
      vrBtn.disabled = true;
      void gallery.enterVR(() => { vrBtn.disabled = false; }).catch(() => { vrBtn.disabled = false; note.textContent = t('walk.vr.fail'); });
    }
  };
  // a walking button works for as long as it is held, under a finger or under the space bar
  const hold = (e: Event, on: boolean) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('.walk__key');
    if (!el && on) return;
    gallery?.hold(on && el ? Number(el.dataset.go) : 0, on && el ? Number(el.dataset.turn) : 0);
  };
  const padDown = (e: Event) => { e.preventDefault(); hold(e, true); };
  const padUp = (e: Event) => hold(e, false);
  const padKey = (e: KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); hold(e, e.type === 'keydown'); } };
  const onHide = () => {
    if (benchmark && begun && document.hidden) benchmarkInterrupted = true;
    if (document.hidden) hall?.stop(); else if (!closed) hall?.start();
  };

  const onGoto = () => { if (goto.value) { near.shut(); gallery?.goPiece(goto.value); } };
  /**
   * The trail being followed: shown on the plan, and what Next and Previous stop at. A trail is kept from one visit
   * to the next. Where the language tells a guided tour of the trail, following it is taking that tour, from the
   * stop the visitor stands at or from its opening words, and a tour is not kept: it is taken up by asking for it.
   */
  const pick = document.getElementById('walk-trail') as HTMLSelectElement;
  const follow = (id: string, how: { step?: boolean; say?: boolean; part?: string } = {}) => {
    const tr = trailById(id), tour = tr ? toursNow().find((x) => x.id === tr.id) : undefined;
    pick.value = tr ? tr.id : '';
    if (tr) planEl.dataset.trail = tr.id; else delete planEl.dataset.trail;
    // of the lines on the plan, the one being followed is drawn in full and any other stays quiet
    for (const el of planEl.querySelectorAll<SVGElement>('.walk__trail')) el.classList.toggle('is-followed', el.dataset.trail === tr?.id);
    try { if (tr && !tour) localStorage.setItem('trail', tr.id); else localStorage.removeItem('trail'); } catch { /* remembering is a courtesy */ }
    trailNow = tr?.stops;
    gallery?.follow(trailNow);
    host.classList.toggle('is-toured', !!tour);
    layPad();
    if (tour && gallery) quiet(4500);
    startBtn.textContent = t(tour ? 'tour.start' : 'walk.start');
    const here = gallery ? gallery.where.piece : o.start;
    guide.take(tour, how.part ?? (here && tr?.stops.includes(here) ? here : 'start'), how.say);
    layWho();
    o.onTour?.(tour ? said.tour(tour)?.title : undefined);
    if (!tour) { mark(); if (how.step && tr && gallery) gallery.next(1); }
  };
  // chosen from the list: a click, so a tour may begin to speak
  pick.addEventListener('change', () => { near.shut(); follow(pick.value, { step: true, say: true }); if (guide.tour) { if (small()) setFull(true); else void go(); } });
  let kept = '';
  try { kept = localStorage.getItem('trail') ?? ''; } catch { /* fine */ }
  // a visitor who has just asked for a stop of a tour hears the guide there once the hall has opened. The link made her ready
  if (o.tour) follow(o.tour.id, { part: o.tour.part, say: !!o.asked && o.auto && o.tour.part !== 'start' });
  else follow(toursNow().some((x) => x.id === kept) ? '' : kept);
  // a voice that a link began belongs to the tour it led to
  if (!guide.tour) hush();
  host.addEventListener('click', onClick);
  goto.addEventListener('change', onGoto);
  pad.addEventListener('pointerdown', padDown); pad.addEventListener('pointerup', padUp); pad.addEventListener('pointercancel', padUp); pad.addEventListener('pointerleave', padUp);
  pad.addEventListener('keydown', padKey); pad.addEventListener('keyup', padKey);
  pad.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('popstate', onPop);
  document.addEventListener('keydown', onKey);
  document.addEventListener('keydown', onKeys); document.addEventListener('keyup', onKeys);
  window.addEventListener('blur', onBlur);
  document.addEventListener('visibilitychange', onHide);

  tell({ hall: o.start ? pieceById(o.start)?.hall ?? 1 : 1 });
  if (o.auto && !benchmark) { if (guide.tour && o.asked && small()) setFull(true); else void go(); }
  // the still picture first, and then the hall behind it. If that fails, it is tried again when the visitor asks for it
  else if (o.ahead && !benchmark) void stillImg.decode().catch(() => undefined).then(() => { if (!closed && !begun) return getReady().then((up) => up?.whole()); }).catch(() => { if (!begun) readying = undefined; });

  return {
    setLights(on) {
      lightsOn = on;
      for (const s of host.querySelectorAll('[data-lights-switch]')) s.setAttribute('aria-checked', String(on));
    },
    close() {
      closed = true;
      releaseBenchmark?.();
      cancelAnimationFrame(raf);
      window.clearTimeout(quieting);
      if (host.classList.contains('is-full')) { host.classList.remove('is-full'); document.body.style.overflow = ''; for (const el of document.querySelectorAll<HTMLElement>('body > .vh, .top, .foot')) el.inert = false; }
      host.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('keydown', onKeys); document.removeEventListener('keyup', onKeys);
      window.removeEventListener('blur', onBlur);
      hand.close();
      document.removeEventListener('visibilitychange', onHide);
      guide.close();
      who.close();
      near.close();
      bare.set(false); bare.close(); untapNear();
      hall?.rest(); hall = gallery = null;
    },
  };
}
