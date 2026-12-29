/// <reference types="vite/client" />
import type { Built } from './kit';
import { files } from 'virtual:models';

/**
 * The makers of the models, fetched a hall at a time. All seventy together are the largest script of the site, and the page
 * of a piece needs one of them. The list itself is `models/index.ts`: the build reads it there and says which file holds
 * which piece (`apart` in vite.config.ts), so a new piece is entered in one place as before.
 */
export type Maker = () => Built;
export const makerOf = async (id: string): Promise<Maker> => {
  const get = files[id];
  if (!get) throw new Error(`no model of ${id}`);
  return get();
};

let asked = false;
/**
 * Fetch the rest, once the visitor has what they came for: one after another, whenever the page has nothing better to do. The
 * next piece then opens as fast as if all had come at once, also where the line has gone meanwhile. Not for a visitor who saves data.
 */
export function fetchRest(): void {
  if (asked || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  asked = true;
  const idle = () => new Promise<void>((done) => { if ('requestIdleCallback' in window) window.requestIdleCallback(() => done(), { timeout: 4000 }); else setTimeout(done, 400); });
  void (async () => { for (const get of Object.values(files)) { await idle(); await get().catch(() => undefined); } })();
}
