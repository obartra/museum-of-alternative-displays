import { inv, pieces } from './data/pieces';
import { viewsOf } from './data/views';
import { app } from './frame';
import { words } from './words';

/** The workshop: pages that scripts and model makers open, and no visitor is led to. */
const root = document.documentElement;
const three = () => Promise.all([import('./three/runtime'), document.fonts.load('16px "PT Mono"').catch(() => undefined)]).then(([runtime]) => runtime);
const hallColour = (n: number) => getComputedStyle(root).getPropertyValue(`--h${n}`).trim();

/** Open the workshop page of this name, if it is one. */
export function workshop(name: string, query = ''): boolean {
  if (name === 'sheet') void sheet(new URLSearchParams(query));
  else if (name === 'vista') void import('./three/vista').then(({ landscape }) => landscape()).then(({ land, lights }) => { app.innerHTML = ''; for (const cv of [land, lights]) { cv.style.cssText = 'display:block;width:4096px;background:#cfd6dc;margin-bottom:8px'; app.append(cv); } lights.style.background = '#0a1020'; document.body.dataset.ready = '1'; });
  // photographs the pieces for the walk: `scripts/cutouts.mjs` drives it
  else if (name === 'cutouts') void import('./three/walk/photo').then((m) => m.workshop(app));
  else return false;
  return true;
}

/** The contact sheet, for checking every model at once. */
async function sheet(q: URLSearchParams): Promise<void> {
  words.parts = null;
  const on = q.get('lights') !== 'off';
  const size = Number(q.get('size') ?? 240);
  const only = q.get('ids')?.split(',');
  const num = (k: string) => (q.has(k) ? Number(q.get(k)) : undefined);
  const view = q.has('view') ? { view: q.get('view')! } : q.has('az') ? { az: num('az'), el: num('el'), zoom: num('zoom') } : undefined;
  const w = num('w') ?? size, h = num('h') ?? size;
  root.dataset.lights = on ? 'on' : 'off';
  app.innerHTML = `<div id="grid" style="display:grid;grid-template-columns:repeat(auto-fill,${q.has('w') ? Number(q.get('w')) : size}px);gap:4px;padding:4px"></div>`;
  const grid = document.getElementById('grid')!;
  const { thumb } = await three();
  for (const p of pieces) {
    if (only && !only.includes(p.id)) continue;
    // every named view of every piece, each beside the whole piece: `#sheet?view=*`
    if (q.get('view') === '*') {
      for (const v of [undefined, ...viewsOf(p.id)]) {
        const url = await thumb(p.id, hallColour(p.hall), on, size, { view: v?.id, az: v ? undefined : 24, el: v ? undefined : 10, zoom: v ? undefined : 1, no: p.hall, w, h });
        grid.insertAdjacentHTML('beforeend', `<figure style="margin:0"><img src="${url}" width="${w}" height="${h}" alt=""><figcaption style="font:600 11px var(--text)">${inv(p)} ${p.id} ${v ? `${v.kind}: ${v.id}` : ''}</figcaption></figure>`);
      }
      continue;
    }
    // a named view: only the pieces that have it
    if (view && 'view' in view && !viewsOf(p.id).some((v) => v.id === view.view)) continue;
    const shot = view || q.has('w') ? { ...view, no: p.hall, w, h } : undefined;
    const url = await thumb(p.id, hallColour(p.hall), on, size, shot);
    grid.insertAdjacentHTML('beforeend', `<figure style="margin:0"><img src="${url}" width="${w}" height="${h}" alt=""><figcaption style="font:600 11px var(--text)">${inv(p)} ${p.id}</figcaption></figure>`);
  }
  document.body.dataset.ready = '1';
}
