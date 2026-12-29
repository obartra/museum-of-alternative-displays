/**
 * The sky over the museum as it goes from day to night and back. The daylight switch does not cut from one to the other:
 * the sun crosses the south, sets behind the mountain and the moon comes up beside it. The other way round the moon
 * goes down and the sun rises in the east. The rooms, the view and the colours of the page all follow this one course,
 * each with a clock of its own started by the same switch, so they stay together.
 *
 * Directions are those of the room: a compass bearing in degrees (north is behind whoever faces the stand, the mountain
 * is to the south) and a height above the level.
 */
export interface Sky {
  /** What a piece is told: 1 with the daylight on, 0 in the dark. */
  L: number;
  /** How much of the day is in the sky, 0 to 1. */
  day: number;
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
  s.sun.up = soft(-0.5, 5, s.sun.el); s.moon.up = soft(-0.5, 3.8, s.moon.el);
  return s;
}

/** A clock for that course. Asked to turn back halfway, it goes back the way it came. */
export class Daylight {
  readonly sky: Sky = { L: 1, day: 1, warm: 0, lamps: 0, sun: { ...SUN_AT, up: 1 }, moon: { ...MOON_AT, up: 0 } };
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
    this.on = on;
    skyAt(this.arc, this.p, this.sky);
  }
  /** Move on by `dt` seconds. True while the sky is still changing. */
  step(dt: number): boolean {
    if (!this.turning) return false;
    this.p += (Math.max(0, dt) / (this.arc === 'dusk' ? DUSK : DAWN)) * (this.way < 0 ? 1.8 : 1) * this.way;
    // back where it began: the start of a dusk is the end of a dawn
    if (this.p <= 0 && this.way < 0) { this.arc = this.on ? 'dawn' : 'dusk'; this.p = 1; this.way = 1; }
    this.p = Math.min(1, this.p);
    skyAt(this.arc, this.p, this.sky);
    return true;
  }
}

/** A still sky, for pictures that are not moving: by day, by night. */
export const restSky = (on: boolean): Sky => new Daylight(on).sky;
