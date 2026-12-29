import { viewsOf } from './data/views';
import { said, standIn, t } from './i18n';
import { pieceById } from './data/pieces';
import { inside, step, unstep } from './steps';
import type { Look } from './three/look';

/**
 * The one way an object is handled, wherever it stands. A touch turns it right round, to its back and to its front
 * again, from a close-up too. Look closer goes to a place where it was made to be looked at, and pressed again to the
 * next of those places. Dragging and pinching do what they always did, and nothing depends on them.
 */
export interface Hand {
  /** The object was touched, or the key on it was pressed. */
  touch(): void;
  /** Look closer. Pressed again, the next place to look from. */
  closer(): void;
  /** A close-up is on. */
  readonly near: boolean;
  /** An arrow key turns it by a little. */
  nudge(az: number, el: number): void;
  /** The visitor has turned it by hand: the key says again what a touch would show. */
  turned(): void;
  /** Back from a close-up to the whole of it. */
  away(): void;
  close(): void;
}
export interface HandOptions {
  look(): Look | undefined;
  lights(): boolean;
  setLights(on: boolean): void;
  /** The visitor has asked for less motion: a turn is a cut. */
  calm: boolean;
  /** What the key on the object says now, and the line about what a close-up shows. */
  told(chip: string, say: string, english: boolean): void;
}

/** `alone`: on a stand of its own, which has no steps to go back by, and may be asked for one of the places at once. */
export function takeInHand(id: string, o: HandOptions, alone?: { at?: string }): Hand {
  // a part of the object first, then the places to stand
  const places = viewsOf(id).map((v) => ({ ...v, ...said.view(id, v) })).sort((a, b) => Number(a.kind !== 'detail') - Number(b.kind !== 'detail'));
  let at = -1, raf = 0, turning = false, dimmed = false, home: number | undefined;
  const az = (): number => {
    const l = o.look();
    return l ? (Math.atan2(l.camera.position.x - l.target.x, l.camera.position.z - l.target.z) * 180) / Math.PI : 0;
  };
  /** Whether its front is what is seen: within a quarter turn of where it was first seen from. */
  const facing = (): boolean => { const d = Math.abs(az() - (home ?? az())) % 360; return Math.min(d, 360 - d) < 90; };
  const tell = (front = facing()) => {
    const v = places[at];
    o.told(t(v || front ? 'm.back' : 'm.front'), v?.hint ?? '', !!v && !!standIn.view(id, v.id));
  };
  const turn = (deg: number, ms: number) => {
    cancelAnimationFrame(raf);
    if (o.calm) { o.look()?.nudge(deg, 0); return; }
    let t0 = 0, done = 0;
    turning = true;
    const move = (now: number) => {
      t0 ||= now;
      const k = Math.min(1, (now - t0) / ms), to = deg * k * k * (3 - 2 * k);
      o.look()?.nudge(to - done, 0); done = to;
      turning = k < 1;
      if (turning) raf = requestAnimationFrame(move);
    };
    raf = requestAnimationFrame(move);
  };
  /** A view meant for the dark switches the daylight off, and leaving it puts the daylight back if it took it away. */
  const lightFor = (dark: boolean) => {
    if (dark && o.lights()) { o.setLights(false); dimmed = true; } else if (!dark && dimmed) { dimmed = false; if (!o.lights()) o.setLights(true); }
  };
  const show = (n: number) => {
    const l = o.look();
    if (!l) return;
    cancelAnimationFrame(raf); turning = false;
    at = n;
    const v = places[n];
    if (!v) { l.goHome(); lightFor(false); tell(true); return; }
    l.goView(v.id, v.kind === 'detail');
    // the close-ups were composed for a wide picture. On a tall one stand a little further back, so that what is shown can be told
    if (v.kind === 'detail' && l.camera.aspect < 0.95) l.nudge(0, 0, Math.min(1.45, 1 / l.camera.aspect));
    lightFor(!!v.dark);
    tell();
  };
  /** Right round: to its back, or to its front again. */
  const over = () => {
    home ??= az();
    const front = facing();
    let d = (home + (front ? 180 : 0) - az()) % 360;
    if (d <= -180) d += 360; else if (d > 180) d -= 360;
    turn(Math.abs(d) < 1 ? 180 : d, 1200);
    tell(!front);
  };
  let then: (() => void) | undefined;
  const hand: Hand = {
    get near() { return at >= 0; },
    touch() {
      if (!o.look()) return;
      if (at < 0) return over();
      // out of the close-up first, by the step it was gone into with, and then round
      if (alone) { show(-1); over(); } else { then = over; unstep(); }
    },
    closer() {
      if (!o.look() || !places.length) return;
      home ??= az();
      if (at < 0 && !alone) step(() => { const f = then; then = undefined; if (at >= 0) show(-1); f?.(); });
      show((at + 1) % places.length);
    },
    nudge(a, e) { home ??= az(); o.look()?.nudge(a, e); hand.turned(); },
    turned() { if (at < 0 && !turning) tell(); },
    away() { show(-1); },
    close() { cancelAnimationFrame(raf); lightFor(false); },
  };
  tell(true);
  const first = places.findIndex((v) => v.id === alone?.at);
  if (first >= 0) { home = az(); show(first); }
  return hand;
}
/**
 * Some words about an object tell the visitor to press a button by name: "Press the Look in button". Those buttons are one key
 * now, so its word stands where theirs stood. Which of them are buttons is read off the English, where it says so.
 */
export function named(id: string, text: string): string {
  const look = pieceById(id)?.look ?? '', near = t('walk.near');
  for (const v of viewsOf(id)) if (new RegExp(`ress the ${v.label} button`).test(look)) text = text.replaceAll(said.view(id, v).label, near);
  return /ress the Whole piece button/.test(look) ? text.replaceAll(t('stage.home'), t('m.away')) : text;
}
/** Leave a close-up, or whatever else was the last thing opened on this screen. */
export const stepBack = (): boolean => inside() && unstep();
