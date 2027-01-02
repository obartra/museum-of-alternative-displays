import { hallById, halls } from './data/halls';
import { inHall, pieceById } from './data/pieces';
import { tourStops, type Tour } from './data/tours';
import { visit } from './data/visit';
import { app } from './frame';
import { esc } from './html';
import { said, t, tx } from './i18n';
import { icon } from './icons';
import { poster } from './lights';
import { link } from './place';
import { tourName } from './tour';
import type { Gallery } from './three/walk/gallery';

/**
 * The museum on a phone held upright. The picture has most of the window. Below it stand the name of what is in it and a strip of small
 * pictures: first the whole hall, then every object in it, then the next hall. The words lie under the picture and come up over it, by
 * the key Read or by a swipe. "On a phone" in docs/interface.md says more.
 */
const KEPT = 'phone';
/** Until Os has tried it on his own phone it is only there for whoever asks for it: `?phone=new` keeps it on this device, `?phone=old` lets go of it. */
const asked = ((): boolean => {
  try {
    const now = new URLSearchParams(location.search).get(KEPT);
    if (now === 'new') localStorage.setItem(KEPT, 'new'); else if (now) localStorage.removeItem(KEPT);
    return localStorage.getItem(KEPT) === 'new';
  } catch { return false; }
})();
const upright = matchMedia('(max-width: 699.9px) and (orientation: portrait)'), root = document.documentElement, told = new Set<() => void>();
export const onPhone = (): boolean => root.classList.contains('is-phone');
/** Hear when the phone is turned on its side, or back. Returns how to stop hearing it. */
export const onTurned = (fn: () => void): (() => void) => { told.add(fn); return () => { told.delete(fn); }; };
const turned = () => {
  // the letters of some phones take half of the window, which is then wider than it is high. The phone has not been turned
  if (document.activeElement instanceof HTMLInputElement && onPhone()) return;
  const was = onPhone();
  root.classList.toggle('is-phone', asked && upright.matches);
  if (was !== onPhone()) for (const fn of told) fn();
};
turned(); upright.addEventListener('change', turned);

const thumb = (href: string, id: string, name: string, on: boolean): string =>
  `<a class="film__pic" href="${href}"${on ? ' aria-current="true"' : ''} aria-label="${esc(name)}" title="${esc(name)}"><img src="${poster(id, 380, true)}" alt="" width="60" height="60" decoding="async"></a>`;
const nameOf = (id: string): string => said.piece(pieceById(id)!).name;
/** One hall as a strip of its objects. */
export const objectsHtml = (hall: number, now?: string): string => inHall(hall).map((p) => thumb(link(`piece-${p.id}`), p.id, nameOf(p.id), p.id === now)).join('');

export interface InFilm { id: string; whole?: number; tour?: Tour; part?: string; visiting?: boolean }
/** The strip at the foot of the picture: the hall the visitor is in, or the stops of the tour they are on. */
export function filmHtml(at: InFilm): string {
  if (at.tour) return tourStops(at.tour).map((p) => thumb(link(tourName(at.tour!, p.id)), p.id, nameOf(p.id), p.id === at.part)).join('');
  if (at.visiting) return visit.map((id) => thumb(link(`visit-${id}`), id, nameOf(id), id === at.id)).join('');
  const hall = pieceById(at.id)!.hall, next = halls[hall % halls.length];
  return `<a class="film__hall" href="${link(`hall-${hall}`)}"${at.whole ? ' aria-current="true"' : ''}>${icon('halls')}<span>${tx('hall.whole')}</span></a>${objectsHtml(hall, at.whole ? undefined : at.id)}<a class="film__next" href="${link(`hall-${next.id}`)}" data-hall="${next.id}"><b>${next.id}</b><span>${esc(said.hall(next).name)}</span></a>`;
}
/** Bring what is marked in the strip to its middle. */
export function centre(strip: HTMLElement, smooth: boolean): void {
  const on = strip.querySelector<HTMLElement>('[aria-current]');
  if (on) strip.scrollTo({ left: on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'instant' });
}
/** The key with the hall on it, which leads to all of them. */
export const hallKey = (hall: number): string => `<b data-hall="${hall}" aria-hidden="true">${hall}</b><span>${esc(said.hall(hallById(hall)).name)}</span><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.500l6 6 6-6"/></svg>`;

/**
 * The names over the objects while the whole hall is shown. The nearest come first, and one that would lie on another is left out: the
 * strip has them all. Returns how to stop.
 */
export function nameTags(box: HTMLElement, hall: Gallery, no: number): () => void {
  const held = document.createElement('div');
  held.className = 'tags';
  held.innerHTML = inHall(no).map((p) => `<a class="tag" href="${link(`piece-${p.id}`)}" data-id="${p.id}" tabindex="-1"><span>${esc(nameOf(p.id))}</span></a>`).join('');
  box.append(held);
  const tags = [...held.children].map((e) => ({ e: e as HTMLElement, id: (e as HTMLElement).dataset.id!, w: 0, h: 0 }));
  for (const tag of tags) { tag.w = tag.e.offsetWidth; tag.h = tag.e.offsetHeight; }
  let raf = 0, was = '';
  const draw = () => {
    raf = requestAnimationFrame(draw);
    const W = box.clientWidth, H = box.clientHeight, key = [hall.x, hall.z, hall.yaw, hall.pitch, hall.camera.position.y, hall.camera.fov, W, H].map((n) => n.toFixed(3)).join();
    if (key === was) return;
    was = key;
    // the keys in the upper corners, and the sheet with the name of the hall, have their own place
    const foot = app.querySelector('.scr__top')!.getBoundingClientRect().top, taken: number[][] = [];
    const seen = tags.map((tag) => ({ tag, at: hall.seenAt(tag.id) })).filter((s) => s.at).sort((a, b) => a.at!.far - b.at!.far);
    for (const { e } of tags) e.hidden = true;
    for (const { tag: { e, w, h }, at } of seen) {
      const x = Math.min(W - w - 8, Math.max(8, at!.x * W - w / 2)), y = at!.y * H - h + 4;
      if (w > W * 0.62 || y < 68 || y + h > foot - 8 || Math.abs(x + w / 2 - at!.x * W) > w / 2) continue;
      if (taken.some(([a, b, c, d]) => x < c + 6 && x + w > a - 6 && y < d && y + h > b)) continue;
      taken.push([x, y, x + w, y + h]);
      e.hidden = false; e.style.translate = `${Math.round(x)}px ${Math.round(y)}px`;
      if (taken.length > 5) break;
    }
  };
  draw();
  return () => { cancelAnimationFrame(raf); held.remove(); };
}

/** The words under the picture: how far they have come up over it, and the key that brings them up or puts them away again. */
export function sheet(main: HTMLElement): { toggle: () => void; shut: () => void; sign: () => void; end: () => void } {
  const key = () => main.querySelector<HTMLElement>('[data-act="read"]');
  const reading = () => main.hasAttribute('data-reading') || main.hasAttribute('data-open');
  const sign = () => { const k = key(), word = t(reading() ? 'stage.close' : 'key.read'); if (k) { k.setAttribute('aria-expanded', String(reading())); if (k.textContent !== word) k.textContent = word; } };
  const scrolled = () => { main.toggleAttribute('data-far', onPhone() && window.scrollY > innerHeight / 3 && window.scrollY >= parseFloat(getComputedStyle(main).paddingTop) - 2); const on = onPhone() && window.scrollY > 20; if (on !== main.hasAttribute('data-reading')) { main.toggleAttribute('data-reading', on); if (on) main.removeAttribute('data-open'); sign(); } };
  window.addEventListener('scroll', scrolled, { passive: true });
  const go = (top: number) => window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return {
    sign,
    toggle: () => {
      // the introduction of a hall is short: it has room where it is
      if (main.hasAttribute('data-whole')) { main.toggleAttribute('data-open'); return sign(); }
      if (reading()) go(0); else go(parseFloat(getComputedStyle(main).paddingTop) - innerHeight * 0.3);
    },
    shut: () => { main.removeAttribute('data-open'); sign(); },
    end: () => window.removeEventListener('scroll', scrolled),
  };
}
