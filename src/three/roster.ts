/// <reference types="vite/client" />
import type { Built } from './kit';
import { files, halls } from 'virtual:models';

/**
 * The makers of the models, fetched a hall at a time. All seventy together are the largest script of the site, and the page
 * of a piece needs one of them. The list itself is `models/index.ts`: the build reads it there and says which file holds
 * which piece (`apart` in vite.config.ts), so a new piece is entered in one place as before.
 */
export type Maker = () => Built;
export const makerOf = async (id: string): Promise<Maker> => {
  const get = files[id];
  if (!get) throw new Error(`no model of ${id}`);
  // a request can fail once on a phone's line and work a moment later
  for (const wait of [300, 1200]) try { return await get(); } catch { await new Promise((r) => setTimeout(r, wait)); }
  return get();
};

let asked = false;
/**
 * Fetch the rest, as soon as what the visitor came for has come down the line: the graphics card is still busy with it then, and the
 * line is not. The next piece opens as fast as if all had come at once, also where the line has gone meanwhile. Not for a visitor who
 * saves data. What fails is asked for again when it is needed.
 */
export function fetchRest(): void {
  if (asked || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  asked = true;
  // one hall after the other: a phone needs a moment to read each, and the visitor is looking about by now
  void (async () => { for (const get of halls) { await get().catch(() => { asked = false; }); await new Promise((r) => setTimeout(r, 50)); } })();
}
