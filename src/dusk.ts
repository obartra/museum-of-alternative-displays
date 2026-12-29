import { theSky as clock } from './daylight';

/**
 * The page goes from day to night with the sky over the rooms, and back. The paper goes down through the rose of a dusk to the
 * deep blue of the night, a step at a time, while the ink changes over once, when the paper is as far from the one as
 * from the other. So there is no moment at which the words cannot be read.
 *
 * Both sets of colours are the stylesheet's own (tokens.css). They are read from it, so a colour changed there needs no word here.
 */
const PAPER = ['--wash', '--wash-2', '--block', '--plate', '--band', '--line', '--rim'], INK = ['--ink', '--ink-2'];

type Lab = [l: number, a: number, b: number, alpha: number];
const root = document.documentElement;

/** Any colour the stylesheet can hold, as lightness and two hues that mix evenly (OKLab). */
const pad = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
pad.canvas.width = pad.canvas.height = 1;
function lab(css: string): Lab {
  pad.clearRect(0, 0, 1, 1); pad.fillStyle = '#000'; pad.fillStyle = css.trim();
  // the alpha is read off the colour itself: a single drawn pixel would have lost the colour under it
  const alpha = /^rgba?\(.*[,/]\s*([\d.]+)\s*\)$/.exec(css.trim()), a = alpha && css.trim().startsWith('rgba') ? Number(alpha[1]) : 1;
  pad.globalAlpha = 1; if (a < 1) pad.fillStyle = css.trim().replace(/[\d.]+\s*\)$/, '1)');
  pad.fillRect(0, 0, 1, 1);
  const [r, g, b] = [...pad.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0815 * b), m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b), s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b);
  return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s, a];
}
const css = ([l, a, b, alpha]: Lab) => `oklab(${l.toFixed(4)} ${a.toFixed(4)} ${b.toFixed(4)}${alpha < 1 ? ` / ${alpha.toFixed(3)}` : ''})`;
const mix = (x: Lab, y: Lab, t: number): Lab => [0, 1, 2, 3].map((i) => x[i] + (y[i] - x[i]) * t) as Lab;
/** Light given back, roughly: the cube of the lightness. */
const contrast = (x: Lab, y: Lab) => { const [a, b] = [x[0] ** 3 + 0.05, y[0] ** 3 + 0.05]; return Math.max(a, b) / Math.min(a, b); };

let sets: Record<'on' | 'off', Record<string, Lab>> | undefined;
function colours(): NonNullable<typeof sets> {
  if (sets) return sets;
  const was = root.dataset.lights, read = (which: string) => { root.dataset.lights = which; const s = getComputedStyle(root); return Object.fromEntries([...PAPER, ...INK].map((k) => [k, lab(s.getPropertyValue(k))])); };
  sets = { on: read('on'), off: read('off') };
  root.dataset.lights = was;
  return sets;
}

// a visitor who left it at night comes back to a page that is dark already
clock.set(root.dataset.lights !== 'off', true);
let frame = 0, tick = 0, cost = 0, painted = -1;
let rested: (() => void) | undefined;

function stop(): void {
  cancelAnimationFrame(frame); frame = 0;
  for (const k of [...PAPER, ...INK]) root.style.removeProperty(k);
  for (const k of ['--dusk', '--seen']) root.style.removeProperty(k);
  delete root.dataset.turning;
}

function paint(): void {
  const { on, off } = colours(), { seen, warm } = clock.sky, night = 1 - seen;
  const paper = (k: string): Lab => { const c = mix(on[k], off[k], night); c[1] += 0.024 * warm; c[2] += 0.034 * warm * (0.2 + 0.8 * seen); return c; };
  const wash = paper('--wash'), light = contrast(on['--ink'], wash) >= contrast(off['--ink'], wash), ink = light ? on : off;
  if ((root.dataset.lights !== 'off') !== light) root.dataset.lights = light ? 'on' : 'off';
  for (const k of PAPER) root.style.setProperty(k, css(paper(k)));
  // while the paper is near neither end the ink goes all the way to black or white, and the paler of the two inks with it
  const near = Math.min(1, Math.max(0, (7 - contrast(ink['--ink'], wash)) / 3));
  const full = mix(ink['--ink'], [light ? 0 : 1, 0, 0, 1], near);
  root.style.setProperty('--ink', css(full)); root.style.setProperty('--ink-2', css(mix(ink['--ink-2'], full, near)));
  root.style.setProperty('--dusk', warm.toFixed(3)); root.style.setProperty('--seen', seen.toFixed(4));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', `rgb(${toRgb(wash).join(',')})`);
}
function toRgb([L, A, B]: Lab): number[] {
  const l = (L + 0.3963 * A + 0.2158 * B) ** 3, m = (L - 0.1056 * A - 0.0639 * B) ** 3, s = (L - 0.0895 * A - 1.2915 * B) ** 3;
  return [4.0767 * l - 3.3077 * m + 0.231 * s, -1.2684 * l + 2.6098 * m - 0.3413 * s, -0.0042 * l - 0.7034 * m + 1.7076 * s]
    .map((v) => Math.round(255 * Math.min(1, Math.max(0, v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))));
}

function run(): void {
  const now = performance.now();
  clock.tick(now);
  if (!clock.turning) { settle(clock.on); return; }
  frame = requestAnimationFrame(run);
  // a new colour for the page is a new look at every element on it. Where that is slow, it is done less often
  if (painted !== clock.changes && now >= tick) { painted = clock.changes; paint(); void document.body.offsetWidth; cost = cost * 0.7 + (performance.now() - now) * 0.3; tick = now + Math.max(10, cost * 4); }
}

function settle(on: boolean): void {
  stop();
  root.dataset.lights = on ? 'on' : 'off';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', on ? '#e8e9e3' : '#08101a');
  const done = rested; rested = undefined; done?.();
}

/** Turn the museum to day or night: over a few seconds, or at once. `then` is called when it has come to rest. */
export function turnPage(on: boolean, instant: boolean, then: () => void): void {
  rested = then;
  if (instant || document.hidden) { clock.set(on, true); settle(on); return; }
  // the clock has stood still since the last turn: it goes on from this moment, not from that one
  if (!clock.turning) clock.tick();
  clock.set(on);
  if (frame) return;
  if (!clock.turning) { settle(on); return; }
  colours();
  root.dataset.turning = '';
  tick = 0;
  frame = requestAnimationFrame(run);
}
