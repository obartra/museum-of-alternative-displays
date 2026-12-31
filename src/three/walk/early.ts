import { early } from '../line';
import { landPictures } from '../land';
import { makerOf } from '../roster';
import { address } from '../../clock/edition';
import { DOOR, placeOf, places, standing } from './plan';

/** How far round the visitor each block has its own picture and not a small one from the sheet: less on a phone. */
export const near = (lite: boolean): number => (lite ? 20 : 30);
export const cutout = (id: string, day: boolean) => address('cutouts', id, day ? 'day' : 'night');
/** The shapes on which the pictures lie (relief.ts). */
export const reliefFile = './cutouts/relief.bin';
export const sheetOf = (day: boolean) => address('cutouts', 'far', day ? 'day' : 'night');

/**
 * Ask for all that the hall opens with at the same moment: its code, the first model, the pictures. One after the other, as each part
 * finds out what it needs, every one of them is another journey to the server and back. Fetching this costs the page next to nothing.
 */
export function sendEarly(start: string | undefined, day: boolean): void {
  const at = start ? placeOf(start) : undefined, from = at ? standing(at, 3.3) : DOOR, by = (p: { x: number; z: number }) => Math.hypot(p.x - from.x, p.z - from.z);
  const round = [...places].sort((a, b) => by(a) - by(b)), first = at ?? round[0], lite = matchMedia('(pointer: coarse)').matches;
  void import('./ahead').catch(() => undefined);
  void makerOf(first.id).catch(() => undefined);
  landPictures().catch(() => undefined);
  // the hall opens with a small picture on every block. The large ones of those nearby come after that, and do not hold it up on a slow line
  early(sheetOf(day)).then(() => { early(reliefFile).catch(() => undefined); for (const p of [first, ...round.filter((x) => x !== first)]) if (by(p) < Math.min(12, near(lite))) early(cutout(p.id, day)).catch(() => undefined); }, () => undefined);
}
