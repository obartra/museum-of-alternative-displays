import { caughtUp } from '../card';
import { engine } from '../engine';
import { openGallery, type Gallery, type GalleryOptions } from './gallery';
import { shareOfSky, slab } from './hall';
import { concrete } from './stands';

/** Let the page answer whatever the visitor has done meanwhile, and draw. */
const breath = () => new Promise<void>((done) => setTimeout(done, 0));

/**
 * The hall, brought up behind a still picture of it, so that it stands there when the visitor walks in. It goes into `into`, under
 * whatever is there, and is worked out one piece at a time, so that the page goes on answering a touch. It is drawn there only when
 * something in it has changed, and the models keep still, until `enter` says that it can be seen. `whole` says when nothing in it
 * will come up late. Asked for again it is the same hall. Where it is no longer wanted by the time it could be put up, nothing is.
 */
export async function prepareHall(o: GalleryOptions, into: HTMLElement, wanted: () => boolean = () => true): Promise<Gallery | undefined> {
  const on = engine();
  if (!on.gallery) {
    const lite = o.lite ?? matchMedia('(pointer: coarse)').matches;
    // the canvas has its size before anything is asked of the graphics card. To change it later, the page has to wait until the card has done all that it was asked before
    on.size(into, lite);
    for (const work of [shareOfSky, () => slab(lite), concrete]) { await breath(); if (!wanted()) return; work(); }
    await breath(); if (!wanted()) return;
  }
  const hall = openGallery(o), hot = hall.stood;
  if (!hot) await caughtUp(on.renderer);
  if (!wanted() || hall.gone) return;
  hall.attach(into);
  hall.waiting = true;
  if (hot) { if (!document.hidden) hall.start(); return hall; }
  hall.begin();
  await hall.warm();
  if (hall.gone) return;
  if (!wanted()) { if (into.contains(hall.canvas)) hall.rest(); return; }
  if (!document.hidden) hall.start();
  return hall;
}
