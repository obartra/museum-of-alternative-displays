/**
 * The sky over the museum as it goes from day to night and back. The daylight switch does not cut from one to the other:
 * the sun crosses the south, sets behind the mountain and the moon comes up beside it. The other way round the moon
 * goes down and the sun rises in the east. The rooms, the view and the colours of the page all follow this one course,
 * by the one clock that the switch starts, so they stay together.
 *
 * Directions are those of the room: a compass bearing in degrees (north is behind whoever faces the stand, the mountain
 * is to the south) and a height above the level.
 */
export interface Sky {
  /** What a piece is told: 1 with the daylight on, 0 in the dark. */
  L: number;
  /** How much of the day is in the sky, 0 to 1. */
  day: number;
  /** How light a room looks by it, 1 by day and 0 by night. What is not lit by the sky itself, such as the page, goes by this. */
  seen: number;
  /** The red of a low sun in the air: nothing by day and by night, 1 in the middle of a dusk or a dawn. */
  warm: number;
  /** The lamps of the town, from none to all of them. */
  lamps: number;
  sun: Lamp;
  moon: Lamp;
}
export interface Lamp { az: number; el: number; /** How much of its light clears the land, 0 to 1. */ up: number }

/** Where the sun and the moon stand once everything has come to rest. */
export const SUN_AT = { az: 70, el: 14 }, MOON_AT = { az: 144, el: 4.4 };
/** How long each takes, in seconds. */
export const DUSK = 4, DAWN = 3.4;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const between = (a: number, b: number, v: number) => clamp((v - a) / (b - a));
const soft = (a: number, b: number, v: number) => { const t = between(a, b, v); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * How light the rooms look on the way, in even steps from the first moment to the last: measured from pictures of every
 * piece on its stand. The sun lights a room by its height as well as by its strength, so this is not quite the course of the day.
 */
const LOOKS = {
  dusk: [1, 0.98, 0.93, 0.9, 0.88, 0.85, 0.8, 0.73, 0.65, 0.55, 0.44, 0.32, 0.2, 0.1, 0.04, 0.01, 0],
  dawn: [0, 0.02, 0.09, 0.18, 0.28, 0.38, 0.49, 0.62, 0.74, 0.82, 0.88, 0.91, 0.94, 0.97, 0.99, 1, 1],
};
const along = (list: number[], p: number) => { const at = clamp(p) * (list.length - 1), i = Math.min(list.length - 2, Math.floor(at)); return mix(list[i], list[i + 1], at - i); };

/** The sky a share `p` of the way through a dusk or a dawn. */
export function skyAt(arc: 'dusk' | 'dawn', p: number, s: Sky): Sky {
  if (arc === 'dusk') {
    // the sun: over the south while it is still high, then down behind the ridge
    const a = between(0, 0.62, p), t = a * a * (3 - 2 * a);
    s.sun.az = mix(SUN_AT.az, 147, t); s.sun.el = SUN_AT.el * (1 - t) + 15 * Math.sin(Math.PI * t) - 3.5 * t;
    const b = between(0.56, 1, p), r = 1 - (1 - b) ** 2.4;
    s.moon.az = mix(137, MOON_AT.az, r); s.moon.el = mix(-5, MOON_AT.el, r);
    s.day = 1 - soft(0.3, 0.84, p); s.warm = soft(0.14, 0.5, p) * (1 - soft(0.6, 0.97, p)); s.lamps = between(0.5, 0.98, p);
    s.L = 1 - soft(0.36, 0.8, p);
  } else {
    // the sky grows light while the moon is still up, and the sun is over the edge soon after it: there is no moment without either
    const a = between(0.04, 0.5, p), t = a * a * (3 - 2 * a);
    s.moon.az = mix(MOON_AT.az, 178, t); s.moon.el = mix(MOON_AT.el, -5, t);
    const b = between(0.26, 1, p), r = 1 - (1 - b) ** 2.2;
    s.sun.az = mix(56, SUN_AT.az, r); s.sun.el = mix(-6, SUN_AT.el, r);
    s.day = soft(0, 0.86, p); s.warm = soft(0.06, 0.4, p) * (1 - soft(0.56, 1, p)); s.lamps = 1 - between(0.18, 0.62, p);
    s.L = soft(0.18, 0.72, p);
  }
  s.seen = along(LOOKS[arc], p);
  s.sun.up = soft(-0.5, 5, s.sun.el); s.moon.up = soft(-0.5, 3.8, s.moon.el);
  return s;
}

/** A clock for that course. Asked to turn back halfway, it goes back the way it came. */
export class Daylight {
  readonly sky: Sky = { L: 1, day: 1, seen: 1, warm: 0, lamps: 0, sun: { ...SUN_AT, up: 1 }, moon: { ...MOON_AT, up: 0 } };
  private arc: 'dusk' | 'dawn' = 'dawn';
  private p = 1;
  private way: 1 | -1 = 1;
  constructor(public on = true) { this.set(on, true); }
  get turning(): boolean { return this.p < 1; }
  /** How far through the turn, 0 to 1. */
  get at(): number { return this.p; }
  set(on: boolean, instant = false): void {
    if (instant) { this.arc = on ? 'dawn' : 'dusk'; this.p = 1; this.way = 1; }
    else if (on === this.on) return;
    else if (this.turning) this.way = -this.way as 1 | -1;
    else { this.arc = on ? 'dawn' : 'dusk'; this.p = 0; this.way = 1; }
    this.on = on; this.changes++;
    skyAt(this.arc, this.p, this.sky);
  }
  /** Goes up by one each time the sky changes. Whoever draws by a sky that others move on as well sees by it whether there is something new to draw. */
  changes = 0;
  private last = 0;
  /** Bring the sky to this moment. It may be asked for by several in one frame: they all get the same sky. */
  tick(now = performance.now()): void {
    const dt = Math.min(0.2, Math.max(0, now - this.last) / 1000);
    this.last = Math.max(this.last, now);
    this.step(dt);
  }
  /** Move on by `dt` seconds. True while the sky is still changing. */
  step(dt: number): boolean {
    if (!this.turning) return false;
    this.p += (Math.max(0, dt) / (this.arc === 'dusk' ? DUSK : DAWN)) * (this.way < 0 ? 1.8 : 1) * this.way;
    // back where it began: the start of a dusk is the end of a dawn
    if (this.p <= 0 && this.way < 0) { this.arc = this.on ? 'dawn' : 'dusk'; this.p = 1; this.way = 1; }
    this.p = Math.min(1, this.p);
    skyAt(this.arc, this.p, this.sky); this.changes++;
    return true;
  }
}

/**
 * The sky over the museum. There is one, and the rooms, the page and every picture on it go by it: so it is the same
 * hour everywhere, on a slow machine too, where each would fall behind by its own amount with a clock of its own.
 */
export const theSky = new Daylight();

/** A still sky, for pictures that are not moving: by day, by night. */
export const restSky = (on: boolean): Sky => new Daylight(on).sky;
