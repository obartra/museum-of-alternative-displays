import { onTap } from './bare';
import { dock, icon, measure, setDock, type Key } from './dock';
import { arrowScrolls, keyTaken } from './hands';
import { esc } from './html';
import { t, tx } from './i18n';
import { takeInHand, type Hand } from './near';
import { shared } from './three/shared';

/**
 * One object on a stand of its own, away from the hall: inside someone else's page, and on the page of an object for
 * a class. It is handled as it is in the hall, by the same keys: touch it, look closer, make it dark.
 */
export interface StandOptions {
  id: string;
  name: string;
  hall: number;
  colour: string;
  lights: boolean;
  setLights(on: boolean): void;
  /** The place to look from that the address names. */
  at?: string;
  /** Bring the model up without being asked. */
  auto: boolean;
  never: boolean;
  /** The key that leads out. Beside a close-up the key that leads back to the whole of it stands in its place. */
  out?: Key;
  /** The key that leads on. */
  on?: Key;
  /** The model's own picture, flat, for a piece that shows one. */
  surface?(canvas: HTMLCanvasElement): void;
}
export interface Stand { setLights(on: boolean): void; close(): void }

export const standHtml = (id: string, src: string, alt: string): string =>
  `<div class="stage"><div class="m-view is-up"><img class="m-view__still" data-poster="${id}" src="${src}" alt="${esc(alt)}" fetchpriority="high" decoding="async"><button type="button" class="m-chip">${icon('turn')}<span>${tx('m.back')}</span></button></div><p class="m-say" aria-live="polite"></p><p class="m-say" role="status"></p></div>`;

export function openStand(main: HTMLElement, o: StandOptions): Stand {
  const view = main.querySelector<HTMLElement>('.m-view')!, img = view.querySelector('img')!, chip = view.querySelector<HTMLButtonElement>('.m-chip')!;
  const [say, note] = main.querySelectorAll<HTMLElement>('.m-say');
  let row = main.querySelector<HTMLElement>('.m-dock');
  if (!row) { main.insertAdjacentHTML('beforeend', dock([])); row = main.querySelector<HTMLElement>('.m-dock')!; }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lights = o.lights, closed = false, live = false, begun = false, seen = true;
  let stage: import('./three/stage').Stage | undefined, hand: Hand | undefined;
  const owed: (() => void)[] = [];
  const keys = () => {
    setDock(row!, [...(hand?.near ? [{ act: 'back', icon: 'back', word: t('m.away') }] : o.out ? [o.out] : []), { act: 'closer', icon: 'closer', word: t(hand?.near ? 'm.again' : 'walk.near') }, { act: 'light', icon: lights ? 'dark' : 'light', word: t(lights ? 'm.dark' : 'm.light') }, ...(o.on ? [o.on] : [])]);
    chip.hidden = o.never;
    measure();
  };
  const fail = (why: string) => { note.textContent = why; chip.hidden = true; };
  const go = async () => {
    if (begun || closed || o.never) return;
    begun = true;
    try {
      const { stageOf, builders } = await import('./three/runtime');
      if (closed) return;
      try { stage = stageOf(); } catch { return fail(t('stage.fail.graphics')); }
      stage.attach(view);
      const canvas = stage.renderer.domElement;
      canvas.setAttribute('aria-label', t('stage.canvas', { name: o.name }));
      stage.setPiece(o.id, builders[o.id], o.colour, o.hall);
      await Promise.all([stage.warm(), stage.whole()]);
      if (closed) return;
      stage.look.matchStill();
      live = true;
      hand = takeInHand(o.id, {
        look: () => stage?.look, lights: () => lights, setLights: o.setLights, calm,
        told: (word, line, english) => {
          chip.innerHTML = `${icon('turn')}<span>${esc(word)}</span>`;
          say.textContent = line;
          if (english) say.lang = 'en'; else say.removeAttribute('lang');
          if (hand) keys();
        },
      }, { at: o.at });
      if (seen && !document.hidden) stage.start();
      requestAnimationFrame(() => {
        canvas.classList.add('is-live');
        window.setTimeout(() => { if (closed) return; img.hidden = true; for (const fn of owed.splice(0)) fn(); }, 420);
      });
      keys();
      if (stage.surface) o.surface?.(stage.surface);
    } catch { fail(t('stage.fail.load')); }
  };
  const once = (fn: () => void) => { if (live) fn(); else { owed.length = 0; owed.push(fn); void go(); } };
  const press = (act?: string) => {
    if (act === 'closer') once(() => { hand!.closer(); keys(); });
    if (act === 'back') { hand?.away(); keys(); }
    if (act === 'light') o.setLights(!lights);
  };
  const onClick = (e: MouseEvent) => press((e.target as Element).closest<HTMLElement>('[data-key]')?.dataset.key);
  row.addEventListener('click', onClick);
  chip.addEventListener('click', () => once(() => hand!.touch()));
  let x = 0, far = false;
  view.addEventListener('pointerdown', (e) => { x = e.clientX; far = false; }, true);
  view.addEventListener('pointermove', (e) => { if (e.buttons && Math.abs(e.clientX - x) > 8) far = true; }, true);
  view.addEventListener('pointerup', () => { if (far) window.setTimeout(() => hand?.turned(), 400); }, true);
  const untap = onTap(view, (e) => { if (!(e.target as Element).closest('button') && !far) once(() => hand!.touch()); });
  const onKey = (e: KeyboardEvent) => {
    if (e.defaultPrevented || keyTaken(e) || e.altKey || e.ctrlKey || e.metaKey || !seen) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === 'Escape' && hand?.near) press('back');
    if (k === 'd') { e.preventDefault(); press('light'); }
    const turn: Record<string, [number, number]> = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] };
    if (!turn[k] || document.activeElement !== chip && arrowScrolls(e, false)) return;
    e.preventDefault();
    once(() => hand!.nudge(...turn[k]));
  };
  document.addEventListener('keydown', onKey);
  const run = () => { if (live && !closed) { if (seen && !document.hidden) stage?.start(); else stage?.stop(); } };
  document.addEventListener('visibilitychange', run);
  const watch = new IntersectionObserver((list) => { seen = list[list.length - 1].isIntersecting; run(); if (seen && (o.auto || o.at || shared.engine?.has(o.id))) void go(); });
  watch.observe(view);
  keys();
  return {
    setLights(on) { lights = on; keys(); },
    close() {
      closed = true;
      hand?.close(); hand = undefined;
      untap(); watch.disconnect();
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', run);
      if (stage) stage.rest();
    },
  };
}
