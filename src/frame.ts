import { esc } from './html';
import { icon, type Icon } from './icons';
import { t } from './i18n';

/**
 * The frame that every screen stands in: what the screen is at the top, one row of keys at the foot, and the words
 * between. The first key is always the way back. In the page the row follows the top at once, so a keyboard and a
 * screen reader come to it before a long list, but after a short one.
 */
export const app = document.getElementById('app')!;
const root = document.documentElement;

let leaving: (() => void)[] = [];
/** Something to put away when this screen goes. */
export const onLeave = (fn: () => void): void => { leaving.push(fn); };
export function leaveScreen(): void {
  const all = leaving;
  leaving = [];
  for (const fn of all) fn();
}

export interface Key { act: string; icon: Icon; word: string; go?: boolean }
const keyHtml = (k: Key): string => `<button type="button" class="key${k.go ? ' key--go' : ''}" data-act="${k.act}">${icon(k.icon)}<span>${esc(k.word)}</span></button>`;
/** A key as wide as the column, for a page among the words. */
export const rowKey = (href: string, word: string, attrs = ''): string => `<a class="key key--row" href="${esc(href)}"${attrs}><span>${esc(word)}</span>${icon('next')}</a>`;

export interface Screen {
  /** The kind of screen, for the stylesheet: hall, door, list or text. */
  kind: 'hall' | 'door' | 'list' | 'text';
  title: string;
  /** The sentence a search engine or a chat shows under the title. The museum's own where there is none. */
  says?: string;
  hall?: number;
  top: string;
  keys: Key[];
  rest?: string;
  /** The rest is short, and the keyboard comes to it before the row of keys, as the eye does. */
  short?: boolean;
}
export function screen(s: Screen): void {
  document.title = s.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', s.says || t('site.description'));
  app.innerHTML = `<main id="main" class="scr scr--${s.kind}" tabindex="-1"${s.hall ? ` data-hall="${s.hall}"` : ''}>${s.top}
${s.short ? s.rest ?? '' : ''}<nav class="dock" aria-label="${esc(t('key.row'))}">${s.keys.map(keyHtml).join('')}</nav>
${s.short ? '' : s.rest ?? ''}</main>`;
  sizes.disconnect(); laid = '';
  for (const el of app.querySelectorAll('.dock, .scr__top, .film, .gist, .view__say')) sizes.observe(el);
  lay();
}
/** The name of a page for the browser tab. */
export const titled = (page: string): string => t('title.page', { page, site: t('site.name') });

/** What each key does on this screen. */
export function acts(map: Record<string, () => void>): void {
  const fn = (e: MouseEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-act]');
    if (el && map[el.dataset.act!]) map[el.dataset.act!]();
  };
  app.addEventListener('click', fn);
  onLeave(() => app.removeEventListener('click', fn));
}
/** What else a key can say on this screen, besides what it says now. */
const others = new WeakMap<Element, string[]>();
/** Give a key another word and sign. The key itself stays, and so does the keyboard on it. `or` is all that it can come to say here. */
export function setKey(act: string, word: string, sign?: Icon, or?: string[]): void {
  const key = app.querySelector<HTMLElement>(`.dock [data-act="${act}"]`), span = key?.querySelector('span');
  if (!key || !span) return;
  if (or) others.set(key, or);
  if (span.textContent === word && !sign) return;
  span.textContent = word;
  if (sign) key.querySelector('svg')!.outerHTML = icon(sign);
  lay();
}

/**
 * The row of keys is one row where every word fits its key whole. Where one does not, in a language of long words,
 * on a narrow phone or with large text, the keys stand in two rows, there without their signs if need be, and with very large text two abreast. What counts are all the
 * words that the keys can come to say here, so that the row, and the picture over it, stay as high as they are from press to press.
 */
export function lay(): void {
  const dock = app.querySelector<HTMLElement>('.dock');
  // with the picture on the whole screen there is no row to be measured
  if (!dock || root.classList.contains('is-full')) return;
  // nor where the strip of pictures has its place
  if (!dock.getClientRects().length) { root.classList.toggle('is-big', innerWidth / parseFloat(getComputedStyle(root).fontSize) < 15); return measure(); }
  const text = parseFloat(getComputedStyle(root).fontSize);
  // text as large as this leaves a phone fifteen letters wide. Counted from the letters, so that it holds for a browser set to large text as well
  root.classList.toggle('is-low', innerWidth > innerHeight && innerHeight / text < 18);
  root.classList.toggle('is-big', innerWidth / text < 15);
  const keys = [...dock.querySelectorAll<HTMLElement>('.key:not([hidden])')].map((k) => { const span = k.querySelector('span')!, now = span.textContent!; return { k, span, now, all: [...new Set([now, ...(others.get(k) ?? [])])] }; });
  // a row that has been measured with the same words in the same window is as it was
  const like = JSON.stringify([innerWidth, innerHeight, text, document.fonts.status, keys.map(({ all }) => [...all].sort())]);
  if (dock.dataset.keys && laid === like) return measure();
  const cut = ({ k, span: w }: (typeof keys)[number]) => { const r = k.getBoundingClientRect(), s = w.getBoundingClientRect(); return w.scrollWidth > w.clientWidth + 1 || k.scrollWidth > k.clientWidth + 1 || s.right > r.right - 3 || s.left < r.left + 3; };
  const each = (fn: (n: number) => boolean) => { for (let n = 0; n < Math.max(...keys.map(({ all }) => all.length)); n++) { for (const { span, all } of keys) span.textContent = all[n % all.length]; if (fn(n)) return true; } return false; };
  dock.dataset.keys = String(keys.length); dock.style.minHeight = '';
  // before a third row the signs make way for the words
  for (const [rows, tight] of [['1', false], ['2', false], ['2', true], ['3', true]] as const) { dock.dataset.rows = rows; dock.toggleAttribute('data-tight', tight); if (!each(() => keys.some(cut))) break; }
  // as high as it is with the tallest word on each key
  const tall = keys.map(() => ({ high: 0, word: '' }));
  each(() => { keys.forEach(({ span }, i) => { if (span.offsetHeight > tall[i].high) tall[i] = { high: span.offsetHeight, word: span.textContent! }; }); return false; });
  keys.forEach(({ span }, i) => { span.textContent = tall[i].word; });
  const high = dock.offsetHeight;
  for (const { span, now } of keys) span.textContent = now;
  dock.style.minHeight = `${high}px`;
  laid = like;
  measure();
}
let laid = '';
/** The picture takes what the top and the row of keys leave of the window: how high the two are is measured whenever either changes. */
const measure = (): void => {
  for (const [name, of] of [['--dock', '.dock'], ['--top', '.scr__top']] as const) { const el = app.querySelector<HTMLElement>(of); if (el) root.style.setProperty(name, `${el.offsetHeight}px`); }
  // on a phone: how high the strip is, and what stands on the sheet over it until the visitor begins to read
  const film = app.querySelector<HTMLElement>('.film'), main = film?.parentElement;
  if (!film || !main || main.hasAttribute('data-reading') || root.classList.contains('is-full')) return;
  const rest = ['.scr__top', '.gist', '.view__say'].reduce((sum, of) => sum + (main.querySelector<HTMLElement>(of)?.offsetHeight ?? 0), 0);
  if (rest && film.offsetHeight) { root.style.setProperty('--film', `${film.offsetHeight}px`); root.style.setProperty('--rest', `${rest}px`); }
};
const sizes = new ResizeObserver(measure);
let laying = 0;
window.addEventListener('resize', () => { cancelAnimationFrame(laying); laying = requestAnimationFrame(lay); });
void document.fonts.ready.then(() => { laid = ''; lay(); });

/** Bring the top of the screen into view. */
export const toTop = (smooth = false): void => { if (window.scrollY > 4) window.scrollTo({ top: 0, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' }); };
