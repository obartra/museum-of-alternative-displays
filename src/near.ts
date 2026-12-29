import { pieceById } from './data/pieces';
import { viewsOf } from './data/views';
import { arrowScrolls } from './hands';
import { esc } from './html';
import { said, standIn, t, tx } from './i18n';
import type { Look } from './three/look';

/**
 * A closer look at a piece, without leaving the hall. The visitor steps up to the piece they stand in front of, and
 * from there turns it, zooms it and looks into it from its own places, as on the page of the piece. It is the very
 * model that stands in the hall, so there is nothing to load. Nothing else on the page changes: a guided tour goes on
 * being told, the daylight switch is the same switch, and one key leads back to where the visitor stood.
 *
 * This is what lies over the picture meanwhile: the way back, the places to look from, and the keys. The stepping up
 * itself is the hall's (Gallery.stepUp).
 */
export interface NearOptions {
  /** Step up to a piece. Resolves with the way to turn it, once its model is there. */
  stepUp(id: string): Promise<Look>;
  stepBack(): void;
  /** The canvas of the hall, whose name changes to that of the piece meanwhile. */
  canvas(): HTMLCanvasElement | null;
  /** Day or night at this moment. */
  lights(): boolean;
  /** The look begins, or is over. `hadFocus`: the focus was in the look, on the picture, or on the page body. */
  onOpen(): void;
  onShut(hadFocus: boolean): void;
}
export interface Near {
  /** The piece being looked at, or nothing. */
  readonly piece: string;
  open(id: string): void;
  shut(): void;
  /** A key pressed on the picture (`focused`), or elsewhere on the page where nothing had a use for it. */
  key(e: KeyboardEvent, focused: boolean): void;
  close(): void;
}

const BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 5L3.5 12l7 7v-4.6h10V9.6h-10z"/></svg>';

export const nearHtml = (): string => `
<div class="near" id="walk-near" hidden>
  <button type="button" class="walk__key near__back" aria-label="${tx('walk.near.back')}" title="${tx('walk.near.back')}">${BACK}<span class="near__short" aria-hidden="true">${tx('board.hall')}</span><span class="near__long" aria-hidden="true">${tx('walk.near.back')}</span></button>
  <p class="near__hint"></p>
  <div class="near__foot">
    <p class="near__say" aria-live="polite"></p>
    <div class="near__views" role="group" aria-label="${tx('stage.views')}"></div>
  </div>
</div>`;

export function openNear(root: HTMLElement, o: NearOptions): Near {
  const hint = root.querySelector<HTMLElement>('.near__hint')!, say = root.querySelector<HTMLElement>('.near__say')!, views = root.querySelector<HTMLElement>('.near__views')!;
  const HINT = { turn: t('stage.hint.turn'), person: t('stage.hint.person'), detail: t('stage.hint.detail') };
  let piece = '', look: Look | undefined, turn = 0;
  const tell = (text: string) => { hint.textContent = text; hint.style.opacity = text ? '1' : '0'; };
  const places = () => viewsOf(piece).map((v) => ({ ...v, ...said.view(piece, v) }));
  /** The keys along the foot: the whole piece, its front, and its own places to look from. Dead until the model runs. */
  const keys = () => {
    const list = places();
    return `<button type="button" class="btn" data-act="home" disabled>${tx('stage.home')}</button>${list.some((v) => v.kind === 'person') ? '' : `<button type="button" class="btn" data-act="front" disabled>${tx('stage.front')}</button>`}${list.map((v) => `<button type="button" class="btn" data-view="${v.id}" aria-pressed="false" disabled>${esc(v.label)}</button>`).join('')}`;
  };

  /** Look from one of the piece's own places. The same button again, or null, goes back to the whole piece. */
  let darkened = false;
  const lit = (on: boolean) => document.dispatchEvent(new CustomEvent('museum:lights', { detail: on }));
  const setView = (id: string | null) => {
    if (!look) return;
    const v = id && look.inView !== id ? places().find((x) => x.id === id) : undefined;
    if (v) look.goView(v.id, v.kind === 'detail'); else look.goHome();
    // a view meant for the dark switches the daylight off, and leaving it puts the daylight back if it took it away
    if (v?.dark && o.lights()) { lit(false); darkened = true; } else if (!v?.dark && darkened) { darkened = false; if (!o.lights()) lit(true); }
    for (const b of views.querySelectorAll<HTMLElement>('[data-view]')) b.setAttribute('aria-pressed', String(b.dataset.view === v?.id));
    tell(v ? HINT[v.kind] : HINT.turn);
    say.textContent = v?.hint ?? '';
    if (v && standIn.view(piece, v.id)) say.lang = 'en'; else say.removeAttribute('lang');
  };

  const run = async (id: string, mine: number) => {
    try {
      const got = await o.stepUp(id);
      if (mine !== turn) return;
      look = got; say.textContent = '';
      look.onTouch = () => { hint.style.opacity = '0'; };
      for (const b of views.querySelectorAll<HTMLButtonElement>('button')) b.disabled = !!b.dataset.view && !look.hasView(b.dataset.view);
      tell(HINT.turn);
    } catch {
      if (mine !== turn) return;
      tell('');
      say.textContent = t('stage.fail.load');
      // the line, or whatever else held it up, may come back while the visitor is still here
      const again = () => { clearTimeout(soon); window.removeEventListener('online', again); if (mine === turn) void run(id, mine); };
      const soon = setTimeout(again, 15_000);
      window.addEventListener('online', again);
    }
  };

  const onClick = (e: MouseEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-view], [data-act], .near__back');
    if (!el || !root.contains(el)) return;
    if (el.classList.contains('near__back')) return near.shut();
    if (!look) return;
    if (el.dataset.view) setView(el.dataset.view);
    else if (el.dataset.act === 'front') { setView(null); look.goFront(); }
    else setView(null);
  };
  // the keys turn the stand, as on the page of a piece: with the stand in focus, and from anywhere on the page that
  // has no use of its own for them. Up and down stay with a page that scrolls, unless the stand has the focus
  const turnBy = (e: KeyboardEvent, focused: boolean) => {
    if (!piece || !look || e.altKey || e.ctrlKey || e.metaKey) return;
    const k: Record<string, [number, number, number]> = { ArrowLeft: [-12, 0, 1], ArrowRight: [12, 0, 1], ArrowUp: [0, 8, 1], ArrowDown: [0, -8, 1], '+': [0, 0, 0.88], '=': [0, 0, 0.88], '-': [0, 0, 1.14] };
    if (k[e.key]) {
      if (!focused && arrowScrolls(e, false)) return;
      e.preventDefault(); e.stopPropagation();
      return look.nudge(...k[e.key]);
    }
    const key = e.key.toLowerCase();
    if (key === 'r' || key === '0') { e.preventDefault(); return setView(null); }
    if (/^[1-9]$/.test(key)) { e.preventDefault(); [...views.querySelectorAll<HTMLButtonElement>('button')].filter((b) => !b.disabled)[Number(key) - 1]?.click(); }
  };
  root.addEventListener('click', onClick);

  /** The picture goes by the name of the piece while it is looked at, and by its own again after. */
  let called: string | null = null;
  const over = () => {
    turn++; piece = '';
    if (darkened) { darkened = false; if (!o.lights()) lit(true); }
    if (look) look.onTouch = undefined;
    look = undefined;
    if (called !== null) { o.canvas()?.setAttribute('aria-label', called); called = null; }
  };
  const near: Near = {
    get piece() { return piece; },
    open(id) {
      const p = pieceById(id);
      if (!p || piece === id) return;
      over();
      const mine = turn, cv = o.canvas();
      piece = id;
      called = cv?.getAttribute('aria-label') ?? null;
      cv?.setAttribute('aria-label', t('stage.canvas', { name: said.piece(p).name }));
      views.innerHTML = keys();
      say.textContent = ''; say.removeAttribute('lang');
      root.hidden = false;
      tell('');
      o.onOpen();
      void run(id, mine);
    },
    shut() {
      if (!piece) return;
      // asked before the keys go: once they are gone the focus they had is on the page body
      const a = document.activeElement, had = root.contains(a) || !a || a === document.body || a === o.canvas();
      over();
      o.stepBack();
      root.hidden = true;
      views.innerHTML = ''; say.textContent = ''; tell('');
      o.onShut(had);
    },
    key(e, focused) { turnBy(e, focused); },
    close() {
      over();
      root.removeEventListener('click', onClick);
    },
  };
  return near;
}
