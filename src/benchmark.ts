import { app, onLeave } from './frame';
import { t, tx } from './i18n';
import { openHall } from './open-hall';

/**
 * The walk diagnostic, `?benchmark=walk#walk`: the camera goes down the aisle of all seven halls by itself, and the
 * page then shows one report to copy. scripts/walk-benchmark-browser.mjs runs it in a test browser.
 */
export const wantsBenchmark = (name: string): boolean => name === 'walk' && new URLSearchParams(location.search).get('benchmark') === 'walk';
export function benchmarkPage(): void {
  let alive = true;
  // the hall fills the window and keeps its size, or the report would be worth nothing
  app.innerHTML = `<style>.bench #walk-view{position:fixed;inset:0}.bench #walk-view canvas{position:absolute;inset:0;width:100%;height:100%}.bench #walk-start,.bench section{position:relative;z-index:2;margin:16px}.bench progress{position:fixed;left:0;right:0;bottom:0;width:100%;z-index:2}</style><main id="main" class="bench" tabindex="-1"><div id="walk-view"></div><button type="button" class="key key--row" id="walk-start">${tx('stage.start')}</button></main>`;
  const view = document.getElementById('walk-view')!, start = document.getElementById('walk-start') as HTMLButtonElement;
  onLeave(() => { alive = false; });
  start.addEventListener('click', () => void (async () => {
    start.remove();
    let stopped = false, end = () => { stopped = true; };
    const abort = () => end(), events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    const meter = document.createElement('progress');
    meter.max = 95; meter.value = 0; meter.setAttribute('aria-label', t('stage.start'));
    view.after(meter);
    const hall = await openHall(view, { start: '', day: true, onWhere: () => undefined, onTouched: () => undefined }, () => alive);
    if (!hall) return;
    hall.canvas.classList.add('is-live');
    end = () => hall.endBenchmark('interrupted');
    hall.beginBenchmark((json) => {
      for (const event of events) document.removeEventListener(event, abort, true);
      window.removeEventListener('blur', abort);
      meter.remove();
      if (!alive) return;
      const panel = document.createElement('section'), result = document.createElement('textarea'), copy = document.createElement('button');
      result.readOnly = true; result.rows = 12; result.value = json; result.setAttribute('aria-label', 'JSON');
      copy.type = 'button'; copy.className = 'key key--row'; copy.textContent = t('embed.copy');
      copy.addEventListener('click', () => { result.focus(); result.select(); void navigator.clipboard?.writeText(json).catch(() => undefined); });
      panel.append(result, copy); view.after(panel);
    }, (seconds) => { meter.value = seconds; });
    for (const event of events) document.addEventListener(event, abort, { capture: true, once: true });
    window.addEventListener('blur', abort, { once: true });
    onLeave(() => { hall.endBenchmark('interrupted'); hall.rest(); });
    if (document.hidden || stopped) end();
  })());
}
