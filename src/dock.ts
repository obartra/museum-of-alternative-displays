import { esc } from './html';
import { t } from './i18n';

/**
 * The keys at the foot of every screen. There are at most five, each says in words what it does, and the first is
 * always the way back. Nothing else on a screen looks like them.
 */
const P: Record<string, string> = {
  turn: '<path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6"/><path d="M18 2v5h-5M6 22v-5h5"/>',
  closer: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/>',
  dark: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  light: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/>',
  next: '<path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"/>',
  back: '<path d="M20 12H5M11 5.5L4.5 12l6.5 6.5"/>',
  close: '<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>',
  find: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  up: '<path d="M12 20V5M5.5 11.5L12 5l6.5 6.5"/>',
  halls: '<path d="M4 21V9l8-6 8 6v12M9 21v-7h6v7"/>',
  lang: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  about: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/>',
  hear: '<path d="M7.5 4.5v15L20 12z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
};
export const icon = (name: string): string => `<svg class="m-ic${/next|back|hear/.test(name) ? ' m-ic--way' : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${P[name]}</svg>`;
/** A key that acts, or with `href` one that leads to another place of the museum. */
export interface Key { act: string; icon: string; word: string; go?: boolean; href?: string }
export const keyHtml = (k: Key): string => {
  const inner = `${icon(k.icon)}<span>${esc(k.word)}</span>`, cls = `m-key${k.go ? ' m-key--go' : ''}`;
  return k.href === undefined ? `<button type="button" class="${cls}" data-key="${k.act}">${inner}</button>` : `<a class="${cls}" href="${k.href}" data-key="${k.act}">${inner}</a>`;
};
export const dock = (keys: Key[]): string => `<nav class="m-dock" aria-label="${esc(t('stage.views'))}">${keys.map(keyHtml).join('')}</nav>`;
/** Draw the keys again, leaving alone each that stays as it is, so that none is taken from under a finger or the keyboard. */
export function setDock(row: HTMLElement, keys: Key[]): void {
  const now = [...row.children] as HTMLElement[];
  keys.forEach((k, i) => {
    const el = now[i], made = document.createRange().createContextualFragment(keyHtml(k)).firstElementChild as HTMLElement;
    if (!el) { row.append(made); return; }
    if (el.tagName !== made.tagName) { el.replaceWith(made); return; }
    if (el.outerHTML === made.outerHTML) return;
    el.className = made.className; el.dataset.key = k.act; el.innerHTML = made.innerHTML;
    if (k.href !== undefined) el.setAttribute('href', k.href);
  });
  for (const el of now.slice(keys.length)) el.remove();
}

/**
 * Text set to twice its size leaves a phone fifteen letters wide. The keys then stand two and two without their
 * drawings, so that words stay whole and the object keeps its part of the screen. Counted from the letters, so
 * that it holds for a browser that is set to large text as well.
 */
const root = document.documentElement;
/** What stands over the picture may take another line: a longer name, or letters that came late. */
let above: Element | null = null;
const grown = new ResizeObserver(() => measure());
const pen = document.createElement('canvas').getContext('2d');
/** Whether five keys can stand side by side without a word being broken. Fewer than five always do. */
function fits(row: HTMLElement): boolean {
  if (row.children.length < 5 || !pen) return true;
  const s = getComputedStyle(row), gap = parseFloat(s.columnGap) || 0, n = row.children.length;
  const room = (row.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - gap * (n - 1)) / n - 4;
  const word = row.querySelector('span')!, w = getComputedStyle(word);
  pen.font = `${w.fontWeight} ${w.fontSize} ${w.fontFamily}`;
  // Chinese and Japanese break between any two letters
  return [...row.querySelectorAll('span')].every((x) => /[\u3040-\u30ff\u3400-\u9fff]/.test(x.textContent!) || x.textContent!.split(/[\s-]+/).every((part) => pen.measureText(part).width <= room));
}
export function measure(): void {
  root.classList.toggle('is-big', innerWidth / parseFloat(getComputedStyle(root).fontSize) < 15);
  for (const row of document.querySelectorAll<HTMLElement>('.m-dock')) if (row.offsetHeight) row.classList.toggle('is-two', !fits(row));
  const d = [...document.querySelectorAll<HTMLElement>('.m-dock')].find((x) => x.offsetHeight);
  // what stands over the picture, so that the picture and the key on it end above the row of keys however long the words are
  const view = [...document.querySelectorAll<HTMLElement>('.m-view')].find((x) => x.offsetHeight);
  if ((view?.previousElementSibling ?? null) !== above) { grown.disconnect(); above = view?.previousElementSibling ?? null; if (above) grown.observe(above); }
  if (view && getComputedStyle(view).position === 'relative') root.style.setProperty('--over', `${Math.round(view.getBoundingClientRect().top + window.scrollY)}px`);
  if (d) root.style.setProperty('--dock', `${d.offsetHeight}px`); else root.style.removeProperty('--dock');
}
window.addEventListener('resize', measure);
void document.fonts?.ready.then(measure);
