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
  sizes.disconnect();
  for (const el of app.querySelectorAll('.dock, .scr__top')) sizes.observe(el);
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
/** Give a key another word and sign. The key itself stays, and so does the keyboard on it. */
export function setKey(act: string, word: string, sign?: Icon): void {
  const key = app.querySelector<HTMLElement>(`.dock [data-act="${act}"]`), span = key?.querySelector('span');
  if (!key || !span || (span.textContent === word && !sign)) return;
  span.textContent = word;
  if (sign) key.querySelector('svg')!.outerHTML = icon(sign);
  lay();
}

/**
 * The row of keys is one row where every word fits its key whole. Where one does not, in a language of long words,
 * on a narrow phone or with large text, the keys stand in two rows, and with very large text two abreast.
 */
export function lay(): void {
  const dock = app.querySelector<HTMLElement>('.dock');
  if (!dock) return;
  // text as large as this leaves a phone fifteen letters wide. Counted from the letters, so that it holds for a browser set to large text as well
  root.classList.toggle('is-low', innerWidth > innerHeight && innerHeight / parseFloat(getComputedStyle(root).fontSize) < 18);
  root.classList.toggle('is-big', innerWidth / parseFloat(getComputedStyle(root).fontSize) < 15);
  const cut = () => [...dock.querySelectorAll<HTMLElement>('.key:not([hidden])')].some((k) => { const w = k.querySelector('span')!, r = k.getBoundingClientRect(), s = w.getBoundingClientRect(); return w.scrollWidth > w.clientWidth + 1 || k.scrollWidth > k.clientWidth + 1 || s.right > r.right - 3 || s.left < r.left + 3; });
  dock.dataset.rows = '1';
  dock.dataset.keys = String([...dock.children].filter((k) => !(k as HTMLElement).hidden).length);
  if (cut()) { dock.dataset.rows = '2'; if (cut()) dock.dataset.rows = '3'; }
  measure();
}
/** The picture takes what the top and the row of keys leave of the window: how high the two are is measured whenever either changes. */
const measure = (): void => {
  for (const [name, of] of [['--dock', '.dock'], ['--top', '.scr__top']] as const) { const el = app.querySelector<HTMLElement>(of); if (el) root.style.setProperty(name, `${el.offsetHeight}px`); }
};
const sizes = new ResizeObserver(measure);
let laying = 0;
window.addEventListener('resize', () => { cancelAnimationFrame(laying); laying = requestAnimationFrame(lay); });
void document.fonts.ready.then(lay);

/** Bring the top of the screen into view. */
export const toTop = (smooth = false): void => { if (window.scrollY > 4) window.scrollTo({ top: 0, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' }); };
