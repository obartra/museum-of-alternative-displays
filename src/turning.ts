import type { Look } from './three/look';
import { viewsOf } from './data/views';
import { still } from './power';

/**
 * What a visitor can do with an object once they have stepped up to it: turn it round with one press, and look
 * closer, which always comes nearer than where they are.
 */
const DEG = 180 / Math.PI;
/** From which side the object is seen, in degrees: 0 is straight in front, 180 straight behind. */
export const sideOf = (look: Look): number => Math.round(Math.atan2(look.camera.position.x - look.target.x, look.camera.position.z - look.target.z) * DEG);
/** The back is in full view. A side of the object, or a corner of its back, is not. */
export const fromBehind = (look: Look): boolean => Math.abs(sideOf(look)) > 135;

/** Behind the object, and a little to one side, so that its back is seen whole and still has depth. */
const BACK = 198;
let raf = 0;
export const stopTurning = (): void => { cancelAnimationFrame(raf); raf = 0; };
/**
 * Turn the object until its back faces the visitor, wherever they had turned it to before, or its front if its back
 * does already. One press is the whole of the way. Answers when it is there.
 */
export function turnRound(look: Look, front: number): Promise<void> {
  const to = fromBehind(look) ? front : BACK, way = ((to - sideOf(look)) % 360 + 360) % 360;
  // the short way round. Half a turn, or nearly, always goes on in the same direction
  return turnBy(look, way > 200 ? way - 360 : way);
}
/**
 * A swipe goes on by itself, the way it went, until the back, or the front, faces the visitor. Where it has gone too far for
 * that already, the object stays as it was left.
 */
export function turnOn(look: Look, way: 1 | -1, toBack: boolean, front: number): Promise<void> {
  const left = (((toBack ? BACK : front) - sideOf(look)) * way % 360 + 360) % 360;
  return left <= 215 ? turnBy(look, left * way) : left >= 290 ? turnBy(look, (left - 360) * way) : Promise.resolve();
}
/** Turn the object by so many degrees, at a pace the eye can follow. */
export function turnBy(look: Look, deg: number): Promise<void> {
  stopTurning();
  const to = sideOf(look) + deg, rest = () => ((to - sideOf(look)) % 360 + 540) % 360 - 180;
  return new Promise((done) => {
    if (still()) { look.nudge(deg, 0); return done(); }
    let t0 = 0, told = 0;
    const ms = 400 + Math.abs(deg) * 5;
    const step = (now: number) => {
      t0 ||= now;
      const k = Math.min(1, (now - t0) / ms), at = deg * (k * k * (3 - 2 * k));
      if (k < 1) { look.nudge(at - told, 0); told = at; raf = requestAnimationFrame(step); return; }
      // the last step is whatever is left, so that it ends where it should
      look.nudge(rest(), 0); raf = 0; done();
    };
    raf = requestAnimationFrame(step);
  });
}

type Spot = { at: number[]; to: number[]; fov?: number };
/** The object a look is turned on. The look keeps it to itself: asked for in docs/interface.md. */
const objectOf = (look?: Look) => (look as unknown as { piece?: { inDark?: string; views?: Record<string, Spot>; approach?: unknown; root: { scale: { x: number } } } } | undefined)?.piece;
/** What becomes of the object at night, as its model says it. */
export const inDark = (look?: Look): string | undefined => objectOf(look)?.inDark;
/** Stepping up to this object has led through the glass of its lens: that was a step nearer already, to the enlarged object by itself. */
export const throughGlass = (look: Look): boolean => !!objectOf(look)?.approach;
/** How much of the object is in the picture, across: the less, the nearer. */
const spread = (dist: number, fov: number): number => 2 * dist * Math.tan((fov / 2) / DEG);
const seen = (look: Look): number => spread(look.camera.position.distanceTo(look.target), look.camera.fov) / look.camera.zoom;
/**
 * Stepping up to an object must bring it nearer. The usual place to see a tall one whole is further off than where a
 * visitor stands in the aisle, so there the look comes in until the object is plainly larger than it was from there.
 */
export function comeUp(look: Look, back: number, fov: number): void {
  const most = spread(back, fov) * 0.8, now = seen(look);
  if (now > most) look.nudge(0, 0, most / now);
}
/**
 * The next of the object's own close-ups that is nearer than where the visitor is, the widest of them first. None
 * where the visitor is nearer than all of them already.
 */
export function nextNearer(id: string, look: Look): string | undefined {
  const spots = objectOf(look);
  const size = spots?.root.scale.x ?? 1, first = !look.inView && look.nearer, off = look.camera.position.distanceTo(look.target);
  // in a small picture the whole object is already shown nearer than usual. None of its close-ups is passed over for that
  const now = seen(look) * (first && off > first.dist * 0.97 ? Math.max(1, first.usual / off) : 1);
  return viewsOf(id).filter((v) => v.kind === 'detail' && spots?.views?.[v.id]).map((v) => {
    const s = spots!.views![v.id];
    return { id: v.id, wide: spread(size * Math.hypot(...s.at.map((n, i) => n - s.to[i])), s.fov ?? 32) };
  }).filter((v) => v.wide < now * 0.86).sort((a, b) => b.wide - a.wide)[0]?.id;
}
/** Whether the visitor has come clearly nearer already than the close-up they are at. Nearer still there is often nothing but an empty patch. */
export function pastPlace(look: Look, view?: string): boolean {
  const spots = objectOf(look), s = view ? spots?.views?.[view] : undefined;
  return !!s && seen(look) < 0.8 * spread(spots!.root.scale.x * Math.hypot(...s.at.map((n, i) => n - s.to[i])), s.fov ?? 32);
}
/** Come nearer without going anywhere else. Says whether there was any nearer to come. */
export function zoomIn(look: Look): boolean {
  const was = seen(look);
  look.nudge(0, 0, 0.68);
  return seen(look) < was * 0.94;
}
/** Go to one of the object's own places. The close-ups were composed for a wide picture: in a tall one stand a little further back. */
export function goPlace(id: string, view: string, look: Look): void {
  const detail = viewsOf(id).find((v) => v.id === view)?.kind === 'detail';
  look.goView(view, detail);
  if (detail && look.camera.aspect < 0.95) look.nudge(0, 0, Math.min(1.35, 1 / look.camera.aspect));
}
