import { lensReady } from './lens';
import type { THREE } from './kit';
import { Stage } from './stage';
import { makerOf } from './roster';
import { pieceById } from '../data/pieces';
import { viewsOf } from '../data/views';
import { shownAt } from './walk/moments';
import { placeOf } from './walk/plan';

let stage: Stage | null = null;
const cache = new Map<string, string>();
let chain: Promise<unknown> = Promise.resolve();
const idle = (fn: () => void) => ('requestIdleCallback' in window ? window.requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 16));

/** A view other than the opening one, for checking models: one of the piece's named views, or any angle. */
export interface Shot { view?: string; az?: number; el?: number; zoom?: number; no?: number; w?: number; h?: number; /** Not packed. */ raw?: boolean; /** Told what is on the plinth and which eye sees it, once it has been taken. */ seen?: (root: THREE.Object3D, eye: THREE.PerspectiveCamera) => void }

/** A still of a piece on its plinth, rendered once and kept. One at a time, so the page stays responsive. */
export function thumb(id: string, hallColour: string, lightsOn: boolean, size = 420, shot?: Shot): Promise<string> {
  const key = `${id}|${lightsOn}`;
  const hit = shot ? undefined : cache.get(key);
  if (hit) return Promise.resolve(hit);
  const job = chain.then(() => new Promise<string>((resolve) => {
    idle(async () => {
      try {
        if (placeOf(id)?.room) {
          const { roomThumb } = await import('./walk/photo');
          const url = await roomThumb(id, lightsOn, shot?.w ?? size, shot?.h ?? size, shot);
          if (!shot) cache.set(key, url);
          resolve(url);
          return;
        }
        if (!stage) stage = new Stage(document.createElement('canvas'));
        // a still should show the whole room: wait for whatever of it is still on its way
        await stage.ready; stage.settle();
        stage.resize(shot?.w ?? size, shot?.h ?? size);
        const make = await makerOf(id);
        stage.setPiece(id, make, hallColour, shot?.no ?? pieceById(id)?.hall);
        stage.setLights(lightsOn);
        await lensReady();
        if (shot?.view) stage.look.goView(shot.view, viewsOf(id).find((v) => v.id === shot.view)?.kind === 'detail');
        else if (shot?.az !== undefined) stage.look.goTo(shot.az, shot.el ?? 10, shot.zoom ?? 1);
        const url = stage.snapshot(shownAt(id), shot?.raw ? 'image/png' : undefined);
        if (!shot) cache.set(key, url);
        if (stage.seen) shot?.seen?.(...stage.seen);
        resolve(url);
      } catch (err) {
        console.error('thumbnail failed for', id, err);
        resolve('');
      }
    });
  }));
  chain = job.catch(() => undefined);
  return job;
}
