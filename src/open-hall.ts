import { halls } from './data/halls';
import { pieces } from './data/pieces';
import { putOn } from './glasses';
import { pending } from './hush';
import { said } from './i18n';
import { still } from './power';
import { inkOf, makersOf } from './still';
import { shared } from './three/shared';
import { sendEarly } from './three/walk/early';
import { throughGlass } from './turning';
import type { Gallery, GalleryOptions } from './three/walk/gallery';

/**
 * The one place where the page opens the 3D hall. Everything else of the page asks for it here. How the hall itself gets ready is in
 * `src/three/walk/ahead.ts`, and "How the hall gets ready" in docs/handbook.md says what a page has to do for it.
 */
export interface Visitor {
  /** The object to begin in front of. */
  start: string;
  /** The object they are in front of by now: they may go on while the hall is still on its way. */
  at?: () => string;
  day: boolean;
  /** The picture that is there to be looked at meanwhile. It comes down the line before anything of the hall. */
  picture?: HTMLImageElement | null;
  /** The visitor stands in front of another object, or of none. */
  onWhere?: (piece: string | undefined) => void;
  /** The object the visitor stands in front of was touched. */
  onTouched?: (piece: string) => void;
  /** An object further off was touched. True where the page takes the visitor to it. */
  onPick?: (piece: string) => boolean;
  /** The graphics card has been away for a while. The hall comes back by itself when the card does. */
  onAway?: () => void;
}

const css = (name: string): string => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
/** The language on the walls of a hall: in another one it is another hall. */
const worded = new WeakMap<Gallery, string>();
/** Whether the hall is standing already, got ready in time or as the visitor left it: then there is nothing to wait for. */
export const hallStands = (): boolean => { const g = shared.engine?.gallery; return !!g && g.stood && !g.lost && worded.get(g) === document.documentElement.lang; };
/** Whether the visitor has been in the hall since the page was opened. */
export const beenInHall = (): boolean => !!shared.engine?.gallery?.seen;

const hallFor = (v: Visitor): GalleryOptions => ({
  lights: v.day, start: v.start, calm: still(), fixed: false,
  display: css('--display'), text: css('--text') || undefined,
  signs: halls.map((h) => ({ no: h.id, name: said.hall(h).name, ground: css(`--h${h.id}`), ink: inkOf(h.id) })),
  names: Object.fromEntries(pieces.map((p) => [p.id, said.piece(p).name])), makers: Object.fromEntries(pieces.map((p) => [p.id, makersOf(p.id)])),
  onWhere: (w) => v.onWhere?.(w.piece), onOpen: (id) => v.onTouched?.(id), onLook: (id) => v.onTouched?.(id), onPick: (id) => !!v.onPick?.(id),
  onRelease: () => undefined, onTouch: () => undefined,
});

/** There is one hall, and one who brings it up at a time: whoever comes after waits, and finds it as far as it is. */
let last: Promise<unknown> = Promise.resolve();
function bringUp(into: HTMLElement, v: Visitor, wanted: () => boolean): Promise<Gallery | undefined> {
  const mine = last.then(async () => {
    if (!wanted()) return;
    const lang = document.documentElement.lang;
    const there = pending();
    try {
      if (!shared.engine?.gallery) {
        await Promise.race([v.picture?.decode().catch(() => undefined), new Promise((done) => setTimeout(done, 2500))]);
        if (!wanted()) return;
        sendEarly(v.start, v.day);
        // the face of the lines that some models type
        void document.fonts.load('16px "PT Mono"').catch(() => undefined);
      }
      const { prepareHall } = await import('./three/walk/ahead');
      if (!wanted()) return;
      const hall = await prepareHall(hallFor(v), into, wanted);
      if (hall) worded.set(hall, lang);
      return hall;
    } finally { there(); }
  });
  last = mine.catch(() => undefined);
  return mine;
}

/** The ring and the posts of the magnifying lenses, if there is one to be seen. A line that hangs is not waited for. */
const lens = async (): Promise<unknown> => Promise.race([(await import('./three/lens')).lensReady(), new Promise((done) => setTimeout(done, 5000))]);
/** The first second of the hall, before anyone sees it: a lens turns to whoever stands in front of it. The pictures are taken after the same four steps (scripts/stands.mjs). */
const firstSecond = (hall: Gallery): void => { for (let i = 0; i < 4; i++) hall.step(0.25); };
/** Wait until nothing in the hall will come up late. While the page is at the back nothing is drawn, and so nothing gets there: it goes on when the page is seen again. */
async function whole(hall: Gallery, wanted: () => boolean, id?: string): Promise<void> {
  const seen = () => { if (!wanted()) return; if (document.hidden) hall.stop(); else hall.start(); };
  document.addEventListener('visibilitychange', seen);
  seen();
  // and the brass of a lens, which comes in a file of its own
  try { await hall.whole(id); await lens(); } finally { document.removeEventListener('visibilitychange', seen); }
}

/** Counts the visitors who have asked to come in. Whoever gets the hall ready ahead lets go of it as soon as somebody does. */
let entries = 0, ahead = false, next: (() => void) | undefined;
/**
 * Get the hall ready while the visitor is still somewhere else, such as at the door, so that they walk straight into it. It comes up in
 * a box that nobody sees or touches, and stands still there once it is whole. Whoever comes in earlier takes it over as far as it is.
 */
export async function hallAhead(v: Visitor): Promise<void> {
  if (hallStands()) return;
  const mine = entries, lang = document.documentElement.lang, free = () => mine === entries && lang === document.documentElement.lang;
  // one that is under way for a visitor who has come in and gone again, or in another language, comes to its end first
  if (ahead) { next = () => { if (free()) void hallAhead(v); }; return; }
  ahead = true;
  try {
    let box = document.querySelector<HTMLElement>('.hall-ahead');
    if (!box) { box = document.createElement('div'); box.className = 'hall-ahead'; box.inert = true; box.setAttribute('aria-hidden', 'true'); document.body.append(box); }
    const hall = await bringUp(box, v, free);
    if (hall && free()) await whole(hall, free);
    // and the object that Next leads to, so that the first press finds it there
    if (free()) await hall?.onward();
    if (free()) hall?.stop();
  } catch (err) { console.warn('the hall could not be got ready early', err); } finally { ahead = false; const then = next; next = undefined; then?.(); }
}

/** The graphics card can be taken away from a page and given back, on a phone above all. Nothing can be brought up until it is there again. */
async function cardBack(hall: Gallery, away?: () => void): Promise<void> {
  if (!hall.lost) return;
  const late = window.setTimeout(() => away?.(), 8000);
  await new Promise((done) => hall.canvas.addEventListener('webglcontextrestored', done, { once: true }));
  window.clearTimeout(late);
}

/**
 * Bring the hall up in `into`, behind the picture that is there, and answer once nothing in it will come up late. Where it is no longer
 * `wanted` by then, nothing is left there. Fails where 3D cannot start.
 */
export async function openHall(into: HTMLElement, v: Visitor, wanted: () => boolean): Promise<Gallery | undefined> {
  entries++;
  for (;;) {
    if (shared.engine?.gallery) await cardBack(shared.engine.gallery, v.onAway);
    const hall = await bringUp(into, v, wanted);
    if (!hall) { if (wanted()) throw new Error('the hall did not come up'); return; }
    document.querySelector('.hall-ahead')?.remove();
    // they may have gone on meanwhile, and are followed once: whoever keeps pressing Next finds the hall open, with a picture on the block until the model is there
    for (let id: string | undefined, go = 0; go < 2 && wanted() && !hall.lost && id !== (v.at?.() ?? v.start); go++) {
      id = v.at?.() ?? v.start;
      if (id && hall.where.piece !== id) hall.goPiece(id, true);
      await whole(hall, wanted, id);
    }
    await putOn(hall).catch(() => undefined);
    if (!wanted()) { if (into.contains(hall.canvas)) hall.rest(); return; }
    // the card has gone meanwhile, and what was made on it is lost: once more, when it is back
    if (hall.lost) continue;
    hall.enter();
    hall.setPaused(false); firstSecond(hall); hall.setPaused(still());
    if (!document.hidden) hall.start();
    return hall;
  }
}

/**
 * How a visitor is carried from one object to the next: the next view fades in over the one before (`LEAN` in gallery.ts).
 * Os has not chosen among the seven ways on the branch demo/next-movement: another one goes here.
 */
export const carry = (hall: Gallery, to: string, o: { cut?: boolean; stand?: { wide?: number; aim?: number } } = {}): void => hall.goPiece(to, o.cut, o.stand);

/** What the hall keeps to itself and the page needs to go from close up to close up. Asked for in docs/interface.md. */
type Inside = { letClose(): void; close?: { t: number } };
/** How long the visitor is on the way up to what they look at, in milliseconds, with a moment to take it in. */
export const upIn = (hall: Gallery): number => hall.look.secs * 1000 + 50;
/** Step up to an object. Its model may come late down a slow line, or not at first: it is asked for twice more. */
export async function stepUpTo(hall: Gallery, id: string, wanted: () => boolean = () => true): Promise<void> {
  for (let tries = 0; ; tries++) try { return await hall.stepUp(id); } catch (err) { if (!wanted()) return; if (tries > 1) throw err; }
}
/** How long the view that is left can still be seen, in milliseconds, and how far it slides meanwhile, in widths of the picture: as `LEAN` in gallery.ts has it. */
const FADE = 450, SLIDE = 0.12;
const leftIn = (hall: Gallery) => hall.canvas.parentElement?.querySelector<HTMLCanvasElement>('.view__left') ?? undefined;
/** Let the view that was left go, on the way on, on the way back, or on the spot. */
function letGo(left: HTMLCanvasElement, way: number): void {
  left.dataset.going = 'yes';
  if (still()) return left.remove();
  void left.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${way * SLIDE * 100}%)` }], { duration: FADE, easing: 'cubic-bezier(.2, .7, .4, 1)', fill: 'forwards' }).finished.catch(() => undefined).then(() => left.remove());
}
/** The visitor has turned to something else while the next close view was on its way: nothing of the one before stays over it. */
export function clearLeft(hall: Gallery): void { const left = leftIn(hall); if (left && !left.dataset.going) letGo(left, 0); }
/** Keep the view there is at this moment over the picture, to be let go of once the next is there. */
function leave(hall: Gallery): HTMLCanvasElement {
  const live = hall.canvas;
  let left = leftIn(hall);
  // whoever presses again before the next one is there still sees the first one, and that stays
  if (!left || left.dataset.going) {
    const was = left;
    left = document.createElement('canvas'); left.className = 'view__left'; left.width = live.width; left.height = live.height;
    const c = left.getContext('2d')!;
    // the canvas holds a picture only until the page is next shown: so it is drawn again and copied in the same breath
    hall.step(0, true); c.drawImage(live, 0, 0);
    if (was) { c.globalAlpha = Number(getComputedStyle(was).opacity); c.drawImage(was, 0, 0, left.width, left.height); was.remove(); }
    live.after(left);
  }
  return left;
}
/**
 * From close up to one object to close up to another, in one movement: the close view of the next fades in over the view that is
 * left, which stays as it is until the model of the next is there. `wanted` says whether the visitor still wants to go there by then,
 * and `there` sets the eye before the first picture of it. Answers whether the visitor has arrived.
 */
export async function carryClose(hall: Gallery, to: string, o: { back: boolean; stand?: { wide?: number; aim?: number }; wanted: () => boolean; there: () => void }): Promise<boolean> {
  const inside = hall as unknown as Inside;
  const left = leave(hall);
  // behind it the visitor stands in front of the next one at once, so that its model is the first to be made
  inside.letClose(); hall.goPiece(to, true, o.stand);
  await stepUpTo(hall, to, o.wanted);
  if (!o.wanted()) return false;
  // through a magnifying lens the visitor goes as anywhere else: they see the glass first
  if (inside.close && !throughGlass(hall.look)) inside.close.t = 1;
  o.there();
  hall.step(0, true);
  letGo(left, o.back ? 1 : -1);
  return true;
}
/** Show the whole of a hall. In the hall the visitor is in already it is one movement. Any other fades in over the view that is left. */
export function carryOver(hall: Gallery, no: number, cut = false): void {
  if (cut || hall.where.hall === no) return hall.overlook(no, cut);
  leave(hall);
  (hall as unknown as Inside).letClose(); hall.overlook(no, true); hall.step(0, true);
  letGo(leftIn(hall)!, -1);
}
