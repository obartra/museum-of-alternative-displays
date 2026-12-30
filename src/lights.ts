import { address, doorTimed, edition } from './clock/edition';
import { turnPage } from './dusk';
import { still } from './power';

/**
 * Day and night: one key for the whole building. The sky itself is one clock (daylight.ts), which the hall, the page
 * and the still pictures all follow. This is only where the visitor's choice is kept and passed on.
 */
let lightsOn = true;
try { lightsOn = localStorage.getItem('lights') !== 'off'; } catch { /* storage is optional */ }
let preferred = lightsOn;
export const isDay = (): boolean => lightsOn;
const told = new Set<(on: boolean) => void>();
/** Hear when day turns to night. Returns how to stop hearing it. */
export const onLights = (fn: (on: boolean) => void): (() => void) => { told.add(fn); return () => { told.delete(fn); }; };
/** Turn to day or night. `remember` is false for a picture whose address asks for one of the two: the visitor's own choice comes back after it. */
export function setDay(on: boolean, remember = true): void {
  lightsOn = on;
  const slowly = !still() && !document.hidden;
  relight(on, slowly);
  turnPage(on, !slowly, () => rest());
  if (remember) {
    preferred = on;
    try { localStorage.setItem('lights', on ? 'on' : 'off'); } catch { /* fine */ }
  }
  for (const fn of told) fn(on);
}
export const ownLight = (): void => { if (lightsOn !== preferred) setDay(preferred, false); };

// ---------- still pictures ----------
/** Every piece on its stand, made ahead of time by scripts/posters.mjs. */
export const poster = (id: string, w: 380 | 760, on = lightsOn): string => address('posters', id, `${on ? 'day' : 'night'}-${w}`);
export const posterSet = (id: string, on = lightsOn): string => `${poster(id, 380, on)} 380w, ${poster(id, 760, on)} 760w`;
/** What a visitor sees who stands in front of a piece, made by scripts/stands.mjs: for a tall window from the lighter hall of a phone, for a wide one from the whole hall. */
export type Shape = 'tall' | 'wide';
export const standPic = (id: string, shape: Shape, on = lightsOn): string => address('stands', id, `${on ? 'day' : 'night'}-${shape}`);
/** The hall seen from its door, with no words on its signs, so that it is the same picture in every language. */
export const doorPic = (w: 800 | 1600, on = lightsOn): string => (doorTimed() ? `./timed/door-${on ? 'day' : 'night'}-${w}.webp?${edition}` : `./door-${on ? 'day' : 'night'}-${w}.webp`);
export const doorSet = (on = lightsOn): string => `${doorPic(800, on)} 800w, ${doorPic(1600, on)} 1600w`;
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
function relight(on: boolean, slowly: boolean): void {
  for (const img of document.querySelectorAll<HTMLImageElement>('img[data-poster]')) { const id = img.dataset.poster!; relit(img, on, (by) => [poster(id, 760, by), posterSet(id, by)], slowly); }
  for (const img of document.querySelectorAll<HTMLImageElement>('img[data-stand]')) { const { stand, shape } = img.dataset; relit(img, on, (by) => [standPic(stand!, shape as Shape, by), ''], slowly); }
  for (const img of document.querySelectorAll<HTMLImageElement>('img[data-door]')) relit(img, on, (by) => [doorPic(1600, by), doorSet(by)], slowly);
}
/** The sky has come to rest: the pictures let go of the light they came from. */
function rest(): void {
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
}
