import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { footprint, THREE, type Built } from './kit';

const UP = new THREE.Vector3(0, 1, 0);
/** The lens the still pictures of the pieces were taken with, in degrees. Another lens stands as much nearer or further as shows the piece the same size. */
const LENS = 30;

/** How much further back one stands in a frame that is taller than wide, to keep the whole piece in it. A square one, as the still pictures are, has a hair to spare. */
const fit = (aspect: number, narrow = 1) => 1.02 / Math.min(1, aspect) / (1 + (narrow - 1) * THREE.MathUtils.clamp((1 - aspect) / 0.4, 0, 1));
/** After the still picture has given way: how long the camera stays just as it was taken, and how long it then takes to come to rest, in milliseconds. */
const HOLD = 400, EASE = 900;

/** What there is to know about the place a stand is in. */
export interface Setting {
  /** Height the camera looks at, and how far back it stands. */
  targetY: number;
  reach: number;
  /** As high as the camera may go. Past it you would be looking down through the roof. */
  headroom?: number;
  /** The lens for the whole piece, in degrees. */
  fov?: number;
  /** How far back it stands for the tallest pieces, where the usual distance would cut off their tops. */
  reachTall?: number;
}

/**
 * How one piece is looked at: turned, zoomed, seen from the front or from its own places. The room of a single piece
 * and the hall both look through this, so a drag, a key and a view do the same in both.
 *
 * It works in the measures of a stand: the middle of the block is at the origin and the piece faces +z. Whoever has the
 * stand somewhere else in a building carries the camera over to there (Gallery.see).
 */
export class Look {
  readonly camera: THREE.PerspectiveCamera;
  private controls?: OrbitControls;
  private piece?: Built;
  private home = { az: 28, el: 13, dist: 5.1 };
  private fov: number;
  private dragged = false;
  private eyeAt?: THREE.Vector3;
  private eyeTo?: THREE.Vector3;
  private eyePlay = 0.1;
  private eyeT0 = 0;
  private viewId: string | null = null;
  private sway: { rate: number; reach: number; up?: number } | undefined;
  private walk: { period: number; round?: boolean; near?: number } | undefined;
  private drift = false;
  /** Where the visitor has put the camera, when the roof has had to pull it in from there. */
  private free?: THREE.Vector3;
  /** The piece's own time, as whoever shows it last gave it. */
  clock = 0;
  /** Called the first time the visitor turns the piece. */
  onTouch?: () => void;
  /** Called when the camera has been put somewhere, so that the picture has to be drawn again. */
  onMove?: () => void;

  constructor(private at: Setting, private canvas?: HTMLCanvasElement) {
    this.fov = at.fov ?? LENS;
    this.camera = new THREE.PerspectiveCamera(this.fov, 1, 0.05, 700);
    if (!canvas) return;
    // the canvas may be someone else's at this moment: it is only listened to when asked
    const c = new OrbitControls(this.camera, null);
    c.enabled = false;
    c.enablePan = false; c.enableDamping = true; c.dampingFactor = 0.08;
    c.minPolarAngle = 0.2; c.maxPolarAngle = Math.PI / 2 - 0.03;
    c.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
    c.target.set(0, at.targetY, 0);
    c.addEventListener('start', () => { if (!this.dragged) { this.dragged = true; this.onTouch?.(); } });
    this.controls = c;
  }

  /** Hear the hand on the canvas, or leave the canvas to someone else. One canvas shows the hall and the room of a single piece in turn. */
  listen(on: boolean): void {
    if (!this.asItStands) this.piece?.approach?.(on);
    const c = this.controls;
    if (!c || !this.canvas || on === c.enabled) return;
    c.enabled = on;
    if (on) c.connect(this.canvas); else c.disconnect();
    // a sideways drag turns the piece, a vertical swipe still scrolls the page. The cursor is the stylesheet's
    this.canvas.style.touchAction = 'pan-y'; this.canvas.style.cursor = '';
  }

  /** The id of the view that is on, or null for the ordinary turning view. */
  get inView(): string | null { return this.viewId; }
  /** Whether the piece has a place to look from under this id. */
  hasView(id: string): boolean { return !!this.piece?.views?.[id]; }
  /** What the camera turns about. */
  get target(): THREE.Vector3 { return this.controls?.target ?? this.still.set(0, this.orbitY, 0); }
  private still = new THREE.Vector3();
  /** The piece is shown as it stands there, and nobody steps up to it: for still pictures. */
  asItStands = false;

  /** Turn to another piece, or to none, and stand where the whole of it is seen. */
  take(b: Built | undefined): void {
    if (this.piece !== b) this.piece?.approach?.(false);
    this.piece = b;
    if (!b) return;
    b.approach?.(!this.asItStands);
    this.home = { az: b.view?.[0] ?? 28, el: b.view?.[1] ?? 13, dist: 5.1 / (b.zoom ?? 1) };
    this.dragged = false;
    this.goHome();
  }

  /** Put the camera back where the visitor left it, before working from its position. */
  private release(): void { if (this.free) { this.camera.position.copy(this.free); this.free = undefined; } }

  /** Keep the camera under the roof: past the headroom it slides in along its own line of sight. */
  private restrain(): void {
    const top = this.at.headroom, centre = this.target;
    if (top === undefined || this.eyeAt || this.camera.position.y <= top) return;
    this.free = this.camera.position.clone();
    this.camera.position.sub(centre).multiplyScalar((top - centre.y) / (this.camera.position.y - centre.y)).add(centre);
  }

  private project(): void {
    const spot = this.viewId && this.piece?.views?.[this.viewId];
    this.camera.zoom = (spot && spot.keepWidth ? Math.min(1, this.camera.aspect) : 1) * (spot && spot.across ? Math.max(1, (Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.camera.aspect) / Math.tan(THREE.MathUtils.degToRad(spot.across / 2))) : 1) * this.crop;
    this.camera.updateProjectionMatrix();
  }

  /** How much nearer than usual the piece is shown, to be seen just as the still picture shows it. */
  private crop = 1; private crop0 = 1; private cropAt = 0;
  /**
   * Take over from the still picture without a jump. The still is square and fills its frame, so in a wider frame it is
   * cut off above and below. The camera begins with that very cut, and comes back from it once the still has gone.
   */
  matchStill(): void {
    this.crop = this.crop0 = Math.max(1, this.camera.aspect); this.cropAt = 0;
    this.project(); this.onMove?.();
  }
  /** Come back from the cut of the still. True while on the way. */
  private relax(): boolean {
    if (this.crop0 === 1) return false;
    const now = performance.now(), k = THREE.MathUtils.smootherstep(now - (this.cropAt ||= now), HOLD, HOLD + EASE);
    this.crop = this.crop0 + (1 - this.crop0) * k;
    if (k === 1) this.crop0 = 1;
    this.project();
    return true;
  }

  /** The picture has another shape. */
  shape(aspect: number): void {
    const slim = this.piece?.narrow, k = fit(aspect, slim) / fit(this.camera.aspect, slim);
    this.release();
    this.camera.aspect = aspect;
    this.project();
    // a taller frame is a narrower view: step back far enough to keep the whole piece in it
    const c = this.controls;
    if (c && !this.eyeAt && Math.abs(k - 1) > 0.01) {
      this.camera.position.sub(c.target).multiplyScalar(k).add(c.target);
      c.minDistance *= k; c.maxDistance *= k;
      c.update();
    }
  }

  private get orbitY(): number { return this.at.targetY + (this.piece?.aimLift ?? 0); }

  private place(az: number, el: number, dist: number): void {
    this.eyeAt = this.eyeTo = undefined; this.free = undefined; this.viewId = null; this.crop = this.crop0 = 1; this.onMove?.();
    this.camera.fov = this.fov; this.camera.near = 0.05;
    this.project();
    const a = THREE.MathUtils.degToRad(az), e = THREE.MathUtils.degToRad(el), half = (deg: number) => Math.tan(THREE.MathUtils.degToRad(deg / 2));
    // a metre high is still an ordinary height: from there to a metre and a half, and for the glasses that stand higher, one steps back by degrees
    const tall = THREE.MathUtils.clamp(((this.piece?.root.userData.tall ?? 0) - 0.95) / 0.45, 0, 1), reach = this.at.reach + ((this.at.reachTall ?? this.at.reach) - this.at.reach) * tall;
    const d = dist * reach * fit(this.camera.aspect, this.piece?.narrow) * (half(LENS) / half(this.fov)), ty = this.orbitY;
    this.camera.position.set(Math.sin(a) * Math.cos(e) * d, ty + Math.sin(e) * d, Math.cos(a) * Math.cos(e) * d);
    this.camera.lookAt(0, ty, 0);
    const c = this.controls;
    if (c) {
      c.target.set(0, ty, 0);
      c.minAzimuthAngle = -Infinity; c.maxAzimuthAngle = Infinity;
      c.minPolarAngle = 0.2; c.maxPolarAngle = Math.PI / 2 - 0.03;
      c.minDistance = d * (this.piece?.nearest ?? 0.4); c.maxDistance = d * 1.45;
      c.update();
    }
  }

  goHome(): void { this.nearer = undefined; this.place(this.home.az, this.home.el, this.home.dist); }
  /** How far off the visitor would stand in a large picture, and where `fill` has put them instead. */
  nearer?: { usual: number; dist: number };
  /**
   * In a small picture, as on a phone, the usual place leaves an object no larger than a thumb. There the look comes in until
   * the object takes most of the picture, as it stands and from every side it can be turned to. It never goes further off.
   */
  fill(): void {
    this.nearer = undefined;
    // through a lens one comes to the enlarged model by itself, which is shown as large as it should be
    if (!this.piece || this.piece.approach || !this.controls || this.eyeAt) return;
    this.release();
    const root = this.piece.root, box = footprint(root, true), stand = root.parent, off = new THREE.Spherical().setFromVector3(this.camera.position.clone().sub(this.target)), far = off.radius;
    if (box.isEmpty()) return;
    // the hall has the stand somewhere else: back to the measures of the stand
    if (stand) box.applyMatrix4(new THREE.Matrix4().copy(stand.matrixWorld).invert());
    const up = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) / this.camera.zoom, wide = up * this.camera.aspect;
    // it turns about its own middle, which stands a little above the middle of the picture: the key to turn it is at the foot
    const c = box.getCenter(new THREE.Vector3()), low = 0.07;
    const out = new THREE.Vector3(), right = new THREE.Vector3(), top = new THREE.Vector3(), v = new THREE.Vector3();
    const holds = (turn: number, d: number, across: number, tall: number): boolean => {
      out.setFromSphericalCoords(1, off.phi, off.theta + turn); right.set(out.z, 0, -out.x).normalize(); top.crossVectors(out, right);
      for (let i = 0; i < 8; i++) {
        v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(c);
        const z = d - v.dot(out);
        if (z < 0.05 || Math.abs(v.dot(right)) > z * wide * across || Math.abs(v.dot(top) + d * up * low) > z * up * tall) return false;
      }
      return true;
    };
    const fits = (d: number) => holds(0, d, 0.77, 0.8) && [...Array(11).keys()].every((k) => holds((k + 1) * Math.PI / 6, d, 1.04, 0.92));
    let d = far;
    const least = Math.max(far * 0.42, this.controls.minDistance * 1.15);
    while (d * 0.96 > least && fits(d * 0.96)) d *= 0.96;
    if (d > far * 0.95) return;
    c.y -= d * up * low;
    this.target.copy(c); this.camera.position.setFromSpherical(off.set(d, off.phi, off.theta)).add(c);
    this.controls.update(); this.onMove?.();
    this.nearer = { usual: far, dist: d };
  }
  /** Straight on and closer, to read the lit surface. */
  goFront(): void { this.place(0, 4, this.home.dist * 0.78); }
  /** Any angle, for checking a model from behind or above. */
  goTo(az: number, el: number, zoom = 1): void { this.place(az, el, this.home.dist / zoom); }

  /**
   * Look from one of the piece's own places. A person view holds the head nearly still and lets it drift a little,
   * which is how depth shows on a flat screen. A detail view lets the camera wander round the part.
   */
  goView(id: string, detail = false): void {
    const spot = this.piece?.views?.[id];
    if (!spot) return;
    this.free = undefined;
    this.crop = this.crop0 = 1;
    const root = this.piece!.root;
    root.updateMatrix();
    const at = new THREE.Vector3(...spot.at), to = new THREE.Vector3(...spot.to).applyMatrix4(root.matrix);
    if (!spot.room) at.applyMatrix4(root.matrix);
    this.eyeAt = at; this.eyeTo = to; this.eyePlay = spot.play ?? (detail ? 0.5 : 0.1); this.eyeT0 = this.clock;
    this.viewId = id; this.drift = !detail || !!spot.sway || !!spot.walk; this.sway = spot.sway; this.walk = spot.walk; this.onMove?.();
    this.dragged = false;
    this.camera.fov = spot.fov ?? (detail ? 32 : 38); this.camera.near = 0.004;
    this.project();
    this.camera.position.copy(at); this.camera.lookAt(to);
    const c = this.controls;
    if (c) {
      c.target.copy(to);
      const sph = new THREE.Spherical().setFromVector3(at.clone().sub(to));
      c.minDistance = sph.radius * (detail ? 0.6 : 0.94); c.maxDistance = sph.radius * (detail ? 1.5 : 1.04);
      c.minAzimuthAngle = sph.theta - this.eyePlay; c.maxAzimuthAngle = sph.theta + this.eyePlay;
      c.minPolarAngle = Math.max(0.02, sph.phi - this.eyePlay * 0.7); c.maxPolarAngle = Math.min(Math.PI - 0.02, sph.phi + this.eyePlay * 0.7);
      // a walk goes beyond where a visitor could turn the view: leave the way open for it
      if (spot.walk?.round) { c.minAzimuthAngle = -Infinity; c.maxAzimuthAngle = Infinity; }
      if (spot.walk?.near) c.minDistance = sph.radius * spot.walk.near * 0.9;
      c.update();
    }
  }

  /** Turn or tilt by degrees, zoom by a factor. For keys and buttons. */
  nudge(dAz: number, dEl: number, zoom = 1): void {
    const c = this.controls;
    if (!c) return;
    this.dragged = true;
    this.onMove?.();
    this.release();
    const k = this.eyeAt ? (this.drift ? 0.12 : 0.4) : 1;
    const off = this.camera.position.clone().sub(c.target);
    const sph = new THREE.Spherical().setFromVector3(off);
    sph.theta = THREE.MathUtils.clamp(sph.theta + THREE.MathUtils.degToRad(dAz * k), c.minAzimuthAngle, c.maxAzimuthAngle);
    sph.phi = THREE.MathUtils.clamp(sph.phi - THREE.MathUtils.degToRad(dEl * k), c.minPolarAngle, c.maxPolarAngle);
    sph.radius = THREE.MathUtils.clamp(sph.radius * zoom, c.minDistance, c.maxDistance);
    this.camera.position.copy(c.target).add(new THREE.Vector3().setFromSpherical(sph));
    c.update();
  }

  /**
   * Take over a press that began on the still picture, before the model was there to feel it. The controls are told
   * of it as of a press on the canvas, there where the pointer is now, and the drag goes on from that place.
   */
  grab(held: { pointerId: number; pointerType: string; clientX: number; clientY: number }): void {
    const c = this.canvas;
    if (!this.controls || !c) return;
    const doc = c.ownerDocument;
    // a finger that has left the glass since cannot be taken hold of: then there is no press to take over
    try { c.setPointerCapture(held.pointerId); } catch { return; }
    const at = (type: string, x: number, y: number) => {
      const e = new PointerEvent(type, { pointerId: held.pointerId, pointerType: held.pointerType, clientX: x, clientY: y, button: 0, buttons: type === 'pointerdown' ? 1 : 0, isPrimary: true, bubbles: true, cancelable: true });
      // the controls measure a finger from the top of the page, and a press made here does not know how far it is scrolled
      Object.defineProperties(e, { pageX: { value: x + window.scrollX }, pageY: { value: y + window.scrollY } });
      return e;
    };
    // A mouse always can be, even when its button came up where the page did not see it. The first time it then
    // moves with no button down, the drag is ended for it: the model must never be left following a free pointer.
    const watch = (m: PointerEvent) => {
      if (m.pointerId !== held.pointerId) return;
      if (m.type === 'pointermove' && (m.pointerType !== 'mouse' || m.buttons & 1)) return;
      for (const name of ['pointermove', 'pointerup', 'pointercancel']) doc.removeEventListener(name, watch as EventListener, true);
      if (m.type === 'pointermove') c.dispatchEvent(at('pointerup', m.clientX, m.clientY));
    };
    for (const name of ['pointermove', 'pointerup', 'pointercancel']) doc.addEventListener(name, watch as EventListener, true);
    c.dispatchEvent(at('pointerdown', held.clientX, held.clientY));
  }

  /** Move the camera on to this moment. `idle`: nothing is to move by itself. Says whether the camera has moved. */
  step(clock: number, idle: boolean): boolean {
    this.clock = clock;
    if (!!this.eyeAt && !!this.eyeTo && this.drift && !this.dragged && !idle) {
      // until the visitor takes over, the head drifts from side to side so that near things slide across far ones
      const w = this.walk, e = clock - this.eyeT0;
      if (w) {
        // a walk starts where the view starts: round the point at the same height, or up to it and back
        const off = this.eyeAt.clone().sub(this.eyeTo);
        if (w.round) off.applyAxisAngle(UP, (e / w.period) * Math.PI * 2);
        if (w.near) off.multiplyScalar(1 - (1 - w.near) * (0.5 - 0.5 * Math.cos((e / w.period) * Math.PI * 2)));
        this.camera.position.copy(this.eyeTo).add(off);
        this.camera.lookAt(this.eyeTo);
      }
      const dir = this.eyeTo.clone().sub(this.eyeAt), s = this.sway, reach = dir.length() * (s ? s.reach : Math.sin(this.eyePlay) * 0.6);
      const side = dir.clone().cross(UP).normalize(), lift = side.clone().cross(dir).normalize(), ph = e * (s ? s.rate : 1.2);
      if (!w) {
        this.camera.position.copy(this.eyeAt).addScaledVector(side, Math.sin(ph) * reach);
        if (s?.up) this.camera.position.addScaledVector(lift, Math.sin(ph * 2) * reach * s.up);
        this.camera.lookAt(this.eyeTo);
      }
    }
    this.release();
    const eased = this.controls ? this.relax() : false, moved = this.controls?.update() || eased;
    this.restrain();
    return moved;
  }

  dispose(): void { this.listen(false); }
}
