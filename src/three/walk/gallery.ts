import { Daylight, theSky } from '../../daylight';
import { THREE } from '../kit';
import { engine, type Engine } from '../engine';
import { Around } from '../around';
import { atWork, compiled, owe, sent, type Sent } from '../card';
import { rehearse } from '../rehearse';
import { compileShadows } from '../shadows';
import { Look } from '../look';
import { OUTSIDE, TOP } from '../room';
import { decalAt } from './decals';
import { buildHall, type Hall, type Sign } from './hall';
import * as plan from './plan';
import { Stands } from './stands';
import { landing } from './aim';
import { Leaving } from './leaving';
import type { Glasses } from './glasses';
import { enterVR, type VR } from './vr';
import { ROUTE_MS, WARMUP_MS, completeRoute, routeClock, routePose, summarise } from './benchmark';

/**
 * The hall and a visitor in it. One loop, and a visitor who walks, turns, looks about and can be carried quickly to any
 * piece, and who can step up to the piece in front of them and turn it, just as in the room of a single piece (look.ts).
 * It draws with the engine that room draws with too (engine.ts), and stays as it was while that room is on the screen.
 * Everything about the page round the picture is left to whoever opens it.
 */
export interface Where { hall: number; piece?: string }
export interface GalleryOptions {
  /** Day or night to begin with. */
  lights: boolean;
  /** Piece to begin in front of. Without one, the door. */
  start?: string;
  /** A phone or a tablet: fewer models, no mirror in the floor. Leave it out, and the hall finds out for itself: a computer has the whole of it, however small its window. */
  lite?: boolean;
  /** The visitor asked for less motion: every glide is a cut. */
  calm: boolean;
  /** How many models run at once. For making pictures only: otherwise the device decides. */
  cap?: number;
  /** Draw at full sharpness whatever it costs, for making pictures of the hall. */
  fixed: boolean;
  signs: Sign[];
  names: Record<string, string>;
  /** Who made each piece and when, for the second line of its plate. */
  makers?: Record<string, string>;
  display: string;
  /** The face for running text. */
  text?: string;
  /** The visitor is somewhere new: another hall, or in front of another piece, or of none. */
  onWhere: (w: Where) => void;
  /** Enter was pressed in front of a piece. */
  onOpen: (id: string) => void;
  /** Escape was pressed: the keyboard should leave the picture. */
  onRelease: () => void;
  /** The first time the visitor moves or looks. */
  onTouch: () => void;
  /** N or P was pressed. The page may take the step on itself, and says so: a guided tour does. */
  onStep?: (by: 1 | -1) => boolean;
  /** The piece the visitor stands in front of was clicked or tapped: they want a closer look at it. */
  onLook?: (id: string) => void;
  /** Another piece was tapped. True where the page takes the visitor to it itself. */
  onPick?: (id: string) => boolean;
  /** The lens was asked to bring things nearer or let them go: how near it will be, and how near it can be. */
  onZoom?: (zoom: number, most: number) => void;
}

const WALK = 1.6, RUN = 4.3, TURN = 1.25;
/** How a piece is looked at up close: with a wider lens than in a room of its own, and so from nearer, since there is another row of blocks across the aisle. */
const CLOSE = { targetY: 0.42, reach: 1.05, reachTall: 1.36, fov: 44 };
/** How long the visitor takes to step up to a piece, or back, in seconds, and how near the camera may come to a wall. */
const STEP_UP = 0.85, SHY = 0.3;
/** How much longer it takes where a magnifying lens stands over the piece: there is the glass to be seen first, and then to go through (Os, 2 January 2027). And how much longer for each metre from further off than the aisle, up to how much. */
const GLASS_MORE = 0.5, FAR_MORE = { from: 5, by: 0.06, most: 0.8 };
/** Where the whole of a hall is seen from: from the corner beside its doorway, over all of its objects, and higher than a visitor's own eye, as from a few steps of a stair. */
const OVER = { x: 0.5, z: 5.2, up: 1.9, turn: 0.58, pitch: -0.24 };
/**
 * From one piece to another nobody is carried through the hall: the next view fades in over this one and slides its last half metre into place,
 * from the right on the way on and from the left on the way back. For how many seconds, over how many metres, and how much of that time the view
 * that is left can still be seen. If the next piece has no model yet, the view that is left stays until it has, but no longer than `wait` seconds.
 */
const LEAN = { T: 0.45, by: 0.5, seen: 0.7, wait: 0.35 };
/**
 * A room is walked into: the next view is that of its doorway, and from there the visitor is carried in. They stand before it as many metres off as
 * shows all of it with a little wall round it, from `near` to `far`. If the room is not there yet they wait outside, for no more than `wait` seconds.
 */
const ENTER = { near: 2.2, far: 4.2, round: 1.25, wait: 8 };
/** How many times nearer the lens can bring things than they stand. */
const ZOOM = 4;
const wrap = (a: number) => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI;
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const KEYS: Record<string, [number, number]> = { ArrowUp: [1, 0], w: [1, 0], ArrowDown: [-1, 0], s: [-1, 0], ArrowLeft: [0, 1], a: [0, 1], ArrowRight: [0, -1], d: [0, -1] };

interface Glide { pts: [number, number][]; at: number[]; len: number; t: number; T: number; yaw0: number; yaw1: number; pitch0: number; pitch1: number; up0?: number; up1?: number; lean?: Lean }
/** A glide that is a lean: which way, which piece it leads to, how long it may still wait for the model of that, and how much of the view that was left there is and where. And for a room, where in it the visitor goes from its doorway. */
interface Lean { way: 1 | -1; id: string; wait: number; k: number; by: number; then?: Stop }
interface Stop { to: { x: number; z: number; yaw: number }; pitch: number }

export class Gallery {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  /** What moves when the visitor moves. Its origin is on the floor, under their feet. */
  readonly rig = new THREE.Group();
  readonly camera = new THREE.PerspectiveCamera(50, 1, 0.1, 900);
  /** The eye as the models are told of it: a camera with no parent, so its position is its place in the hall. */
  private witness = new THREE.PerspectiveCamera();
  readonly hall: Hall;
  readonly stands: Stands;
  readonly canvas: HTMLCanvasElement;
  private around: Around;
  private ro: ResizeObserver;
  private here_ = false;

  /** The piece the visitor has stepped up to or is stepping back from, how far along they are, 0 to 1, and which way. */
  private close?: { place: plan.Place; t: number; way: 1 | -1; /** For how many seconds they are on the way. */ T: number; /** They come from further off than the aisle, and are put there once nobody sees it. */ far?: boolean };
  /** How that piece is turned and looked at. */
  readonly look: Look;
  /** The eye that sees it: the visitor's own on the way there, and then the look's, carried over to where the block stands. */
  private near = new THREE.PerspectiveCamera(50, 1, 0.1, 900);

  // the visitor
  x = plan.DOOR.x; z = plan.DOOR.z; yaw = plan.DOOR.yaw; pitch = 0;
  /** How much higher than usual their eye is. */
  private up = 0;
  private speed = 0;
  private spin = 0;
  private keys = new Set<string>();
  private held = { go: 0, turn: 0 };
  /** Metres still to walk for a turn of the wheel. */
  /** The lens as the window gives it, in degrees, and how many times nearer than that things are brought and are asked to be. */
  private baseFov = 50; private zoom = 1; private zoomWant = 1;
  /** Fingers on the glass, by their number: where each one is. */
  private at = new Map<number, [number, number]>();
  /** When the page was last scrolled, and when the pointer was last looked under. */
  private scrolledAt = -Infinity; private aimedAt = 0;
  private glide?: Glide;
  /** For how long they have waited before the doorway of a room. */
  private outside = 0;
  /** How far back from the middle of a block to stand, for this shape of window. */
  private back = 3.3;
  private here: Where = { hall: 0 };
  /** The piece a glide is heading for, by its number in the collection. */
  private aimed = -1;
  /** The view that is left on the way from one piece to another. */
  private leaving = new Leaving();
  private touched = false;

  /** The sky over the museum. A hall that pictures are made in has one of its own. */
  private daylight: Daylight;
  private hour = -1;
  private clock = 0;
  private paused: boolean;
  private last = performance.now();
  private running = false;
  /** Frames still owed when nothing is moving: after that, nothing is drawn until something changes. */
  private owed = 4;
  private beat = 0;
  private free = false;
  /** A tap on the hall, offered first to whoever opened it: true takes it, and the visitor does not walk. */
  tapped?: () => boolean;
  private drag?: { id: number; x: number; y: number; x0: number; y0: number; t0: number; moved: boolean; two?: boolean; handed?: boolean };
  /** A second finger on the glass: while it is down, the two of them pinch, and nothing turns. */
  private twin?: number;
  private stops?: number[];
  /** How much smaller than asked the picture is drawn, when the device cannot keep up. */
  private thrift = 1;
  private slow = 0;
  private quick = 0;
  private raised = 0;
  private drew = false;
  private frames = 0;
  /** Seconds since the last picture was drawn, and how often the light has moved since its shadows were. */
  private since = 0;
  /** Whether the portraits of the whole building have been sent for, and for how long that has been put off. */
  private sent = false; private waited = 0;
  private moved = 0;
  private eye = new THREE.Vector3();
  private aim = new THREE.Raycaster();
  vr?: VR;
  /** Milliseconds the last picture took, for those who measure. */
  cost = 0;
  private benchmark?: {
    report: (json: string) => void; progress: (seconds: number) => void;
    started?: number; routeStarted?: number; previous?: number; second: number; elapsed: number; warmupElapsed: number;
    gaps: number[]; halls: number[]; ratios: Set<number>; maxLive: number;
    width: number; height: number; lights: number; pixelRatio: number;
    /** Every wait of over a tenth of a second: how long, when, in front of what, and what the card was given meanwhile. */
    waits: Record<string, number | string>[]; held?: number[];
  };

  constructor(private engine: Engine, private o: GalleryOptions) {
    this.canvas = engine.canvas;
    this.renderer = engine.renderer;
    this.daylight = o.fixed ? new Daylight(o.lights) : theSky;
    this.paused = o.calm;

    this.scene.background = new THREE.Color(OUTSIDE);
    this.hall = buildHall({ lite: !!o.lite, signs: o.signs, display: o.display, names: o.names, text: o.text });
    this.scene.add(this.hall.group);
    this.around = new Around(this.renderer, this.hall.surroundings, 0.035);
    this.scene.environment = this.around.texture;
    // the photographer draws with this hall in ways of its own, and does not wait
    if (o.fixed) this.surround();

    this.rig.add(this.camera);
    this.scene.add(this.rig);
    // a laptop with little memory runs fewer models than a desk machine
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    this.stands = new Stands(this.renderer, this.scene, this.witness, engine.pool, { lite: !!o.lite, cap: o.cap ?? (o.lite ? 3 : memory <= 4 ? 6 : 8), names: o.names, makers: o.makers, signs: o.signs, display: o.display, text: o.text, sunward: this.hall.sunward, day: this.daylight.on });
    this.scene.add(this.stands.group, this.stands.models);

    this.look = new Look(CLOSE, this.canvas);
    this.look.onMove = () => { this.owed = 4; };
    // a canvas of a new size is an empty one, and the page would show it empty until the next turn of the loop: a white flash, on a
    // phone each time the bars of the browser slide away. It is drawn here, before the page is painted
    this.ro = new ResizeObserver(() => { const was = `${this.canvas.width} ${this.canvas.height}`; this.resize(); if (this.running && was !== `${this.canvas.width} ${this.canvas.height}`) this.step(0, true); });
    this.arrive();
    // the land outside arrives a moment after the walls: draw it coming in
    void this.hall.ready.then(() => { this.owed = 70; });
  }

  /** Stand the visitor where this visit begins: in front of a piece, or at the door. */
  private arrive(): void {
    const start = this.o.start ? plan.placeOf(this.o.start) : undefined;
    if (start) { this.stands.greet(start.id); this.put(plan.standing(start, plan.backFrom(start, this.back)), this.tilt(start)); } else this.put(plan.DOOR);
    this.pose();
    this.here = { hall: 0 };
    this.locate();
  }

  /** The same hall for another visit: someone else is told what happens in it, and the visitor stands where they begin. */
  again(o: GalleryOptions): void {
    this.o = o; this.touched = false; this.stops = undefined; this.aimed = -1; this.paused = o.calm;
    this.zoomTo(1, true);
    this.arrive();
  }

  /** Come up in this box: the canvas goes into it, before what is there, and the engine is the hall's until someone else takes it. */
  attach(into: HTMLElement): void {
    this.engine.use(this, 'walk__gl');
    into.prepend(this.canvas);
    if (!this.here_) {
      this.here_ = true;
      const c = this.canvas;
      c.addEventListener('pointerdown', this.onDown); c.addEventListener('pointermove', this.onMove); c.addEventListener('pointerup', this.onUp); c.addEventListener('pointercancel', this.onCancel);
      c.addEventListener('wheel', this.onWheel, { passive: false });
      window.addEventListener('scroll', this.onScroll, { passive: true });
      c.addEventListener('keydown', this.onKey); c.addEventListener('keyup', this.onKeyUp); c.addEventListener('blur', this.onBlur);
      c.addEventListener('webglcontextlost', this.onLost);
    }
    this.canvas.style.touchAction = 'pan-y';
    this.ro.disconnect(); this.ro.observe(into);
    this.stands.stale = true;
    const was = this.back;
    this.resize();
    // the window is only known now: stand as far back as it asks for
    const p = this.here.piece ? plan.placeOf(this.here.piece) : undefined;
    if (p && was !== this.back) { this.put(plan.standing(p, plan.backFrom(p, this.back)), this.tilt(p)); this.pose(); }
  }
  /**
   * Have the shaders built that the first picture needs, beside the page where the browser can, and draw each surface once out of sight, so that the first
   * picture does not hold up the page. What lies behind the visitor is left for `later`: every kind of surface costs a phone some seventy milliseconds.
   */
  async warm(): Promise<void> {
    const r = this.renderer, all: THREE.Mesh[] = [];
    this.scene.updateMatrixWorld(); this.camera.updateMatrixWorld();
    this.scene.traverse((o) => { if ((o as THREE.Mesh).material) all.push(o as THREE.Mesh); });
    const view = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
    const now = all.filter((m) => !m.frustumCulled || !m.geometry || view.intersectsObject(m)), late = all.filter((m) => !now.includes(m));
    const some = (l: THREE.Mesh[]) => ({ traverse: (f: (o: THREE.Object3D) => void) => l.forEach(f), traverseVisible: () => undefined }) as unknown as THREE.Object3D;
    this.later = async () => { await compiled(r, some(late), this.camera, this.scene); if (!this.gone) await rehearse(r, this.scene, some(late), undefined, () => this.gone); };
    try {
      await Promise.all([
        this.hall.hang(), compiled(r, some(now), this.camera, this.scene), compileShadows(r, this.scene, this.camera, this.scene), compiled(r, this.leaving.scene, this.leaving.camera, this.leaving.scene),
        this.around.ready().then(() => { if (!this.gone) { this.surround(); owe(6); } }), rehearse(r, this.scene, some(now), undefined, () => this.gone),
      ]);
      if (!this.gone) { this.leaving.keep(r); this.leaving.over(r, 1, 0); }
    } catch { /* the first picture builds them instead */ }
  }
  private later?: () => Promise<void>;
  /**
   * Resolves when there is nothing more to come up late: the land outside, a picture on every block, and the model of the piece
   * the visit begins in front of, or another they have gone on to meanwhile (`at`). From the door every piece is some way off, and turns from its picture into its model as those further on do. Until then the page shows its still picture of the hall, and then calls `enter`. On a slow line that is not for ever.
   */
  async whole(at = this.o.start): Promise<void> {
    // it has been waited for already
    const first = at && plan.placeOf(at) ? at : undefined;
    if (this.stood && !this.lost && (!first || this.stands.holds(first))) return;
    let until = performance.now() + 8000;
    await Promise.race([this.hall.ready.catch(() => undefined), new Promise((r) => setTimeout(r, 6000))]);
    this.hall.settle();
    const there = () => { const c = this.stands.count; return c.pictured === plan.places.length && this.stands.lit && !this.hall.hanging(16) && (!first || this.stands.holds(first)); };
    while (this.here_ && (this.lost || !there()) && performance.now() < until) {
      const t = performance.now();
      await new Promise((r) => setTimeout(r, 50));
      // in a tab at the back nothing is drawn, and so nothing gets there: that time does not count
      if (document.hidden) until += performance.now() - t;
    }
    if (!this.here_ || this.lost) return;
    this.stood = there();
    // and now what is behind the visitor
    const { later } = this; this.later = undefined; void later?.().catch(() => undefined);
  }
  /** The object in front of the visitor and the one that Next leads to are made, or cannot be had. */
  async onward(): Promise<void> { await Promise.all(this.first.map((id) => this.stands.ready(id).catch(() => undefined))); }
  /** The visitor walks in: the hall takes the place of the still picture. */
  enter(): void {
    this.waiting = false; this.stood = true; this.seen = document.documentElement.lang;
    // at the door, begin with the very cut that the still picture has in this window: it was taken from there, 16 to 9, with a lens of 50 degrees
    if (this.o.start || this.o.calm || this.touched || this.glide) return;
    const tan = (deg: number) => Math.tan(THREE.MathUtils.degToRad(deg / 2));
    this.zoom = tan(this.baseFov) / (tan(50) * Math.min(1, 16 / 9 / this.camera.aspect)); this.opened = performance.now() + 450; this.lens(); this.owed = 4;
  }
  /** Until when the lens stays as the still picture has it. After that it comes back gently, once. */
  private opened = 0;

  /** Leave the canvas to someone else. The hall stays as it is, and draws nothing. */
  rest(): void {
    if (!this.here_) return;
    this.here_ = false; this.waiting = false;
    this.endBenchmark('interrupted');
    this.vr?.end();
    this.running = false; this.renderer.setAnimationLoop(null);
    this.letClose();
    this.keys.clear(); this.at.clear(); this.held = { go: 0, turn: 0 }; this.drag = undefined; this.twin = undefined; this.glide = undefined; this.free = false; this.tapped = undefined;
    this.ro.disconnect();
    const c = this.canvas;
    c.removeEventListener('pointerdown', this.onDown); c.removeEventListener('pointermove', this.onMove); c.removeEventListener('pointerup', this.onUp); c.removeEventListener('pointercancel', this.onCancel);
    c.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('scroll', this.onScroll);
    c.removeEventListener('keydown', this.onKey); c.removeEventListener('keyup', this.onKeyUp); c.removeEventListener('blur', this.onBlur); c.removeEventListener('webglcontextlost', this.onLost);
    c.remove();
  }

  // ---------- up close ----------

  /** The piece the visitor has stepped up to, if any. */
  get closeTo(): string | undefined { return this.close && this.close.way > 0 ? this.close.place.id : undefined; }

  private asked = '';
  /** Step up to a piece: from here on every hand on the picture turns it. Resolves once its model is there to be turned. */
  async stepUp(id: string): Promise<void> {
    const place = plan.placeOf(id);
    if (!place) throw new Error(`no such piece: ${id}`);
    this.asked = id;
    const b = await this.stands.ready(id);
    // they may have turned away again while the model was being made
    if (!this.here_ || this.asked !== id) return;
    this.zoomTo(1, true); this.keys.clear(); this.speed = this.spin = 0; this.drag = undefined; this.twin = undefined; this.at.clear();
    this.canvas.classList.remove('is-aimed');
    const same = this.close?.place === place;
    const off = Math.hypot(place.x - this.x, place.z - this.z), far = off > FAR_MORE.from && !place.room;
    const T = STEP_UP + (b.approach ? GLASS_MORE : 0) + (far ? Math.min(FAR_MORE.most, (off - FAR_MORE.from) * FAR_MORE.by) : 0);
    this.look.secs = this.o.calm ? 0 : T;
    if (!same) { this.look.take(b); this.hall.focus(place.x); this.stands.stale = true; }
    this.close = { place, t: this.o.calm ? 1 : same ? this.close!.t : 0, way: 1, T, far };
    this.look.listen(true); this.setFree(this.free);
    this.owed = 4; this.resize();
  }
  /** Step back to where the visitor stood. */
  stepBack(): void {
    this.asked = '';
    if (!this.close) return;
    this.close.way = -1; this.look.listen(false); this.look.onTouch = undefined; this.setFree(this.free); this.owed = 4;
    if (this.o.calm) this.letClose();
  }
  private letClose(): void {
    if (!this.close) return;
    this.close = undefined; this.look.listen(false); this.look.onTouch = undefined; this.look.take(undefined);
    this.hall.focus(); this.stands.glow(undefined); this.stands.plates(); this.stands.stale = true; this.owed = 4;
    if (this.here_) this.resize();
  }

  private spotAt = new THREE.Vector3(); private spotTo = new THREE.Vector3(); private quat = new THREE.Quaternion(); private own = new THREE.Quaternion();
  /** Set the near eye for this moment. True while it is on its way, or has been moved. */
  private see(dt: number): boolean {
    const c = this.close!, look = this.look, half = (cam: THREE.PerspectiveCamera) => Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) / cam.zoom;
    const born = this.stands.clockOf(c.place.id) ?? this.clock, moved = look.step(born, this.paused), going = c.t < 1 || c.way < 0;
    c.t = THREE.MathUtils.clamp(c.t + (c.way * dt) / (c.way > 0 ? c.T : Math.min(c.T, STEP_UP + (c.far ? 0.4 : 0))), 0, 1);
    if (c.far && c.way > 0 && c.t === 1) { c.far = false; this.goPiece(c.place.id, true); }
    if (c.way < 0 && c.t === 0) { this.letClose(); return true; }
    // from the measures of the stand to those of the building
    const turn = c.place.side < 0 ? 0 : Math.PI, out = (v: THREE.Vector3) => { if (turn) { v.x = -v.x; v.z = -v.z; } v.x += c.place.x; v.y += c.place.rise; v.z += c.place.z; return v; };
    const at = out(this.spotAt.copy(look.camera.position)), to = out(this.spotTo.copy(look.target));
    this.quat.copy(look.camera.quaternion); if (turn) this.quat.premultiply(this.own.set(0, 1, 0, 0));
    // the walls and the roof stop the camera: it comes in along its own line of sight, with a lens that much wider
    const own = c.place.room, bay = own ? { from: own.x0 - plan.WALL / 2, to: own.x1 + plan.WALL / 2 } : plan.bayOf(c.place.hall), pull = (a: number, b: number, lo: number, hi: number) => (b > hi ? (hi - a) / (b - a) : b < lo ? (lo - a) / (b - a) : 1);
    const k = Math.max(0.05, Math.min(pull(to.x, at.x, bay.from + plan.WALL / 2 + SHY, bay.to - plan.WALL / 2 - SHY), pull(to.z, at.z, own ? own.z0 + SHY : -plan.HALF + SHY, (own ? own.z1 : plan.HALF) - SHY), pull(to.y, at.y, -Infinity, plan.FLOOR + (own ? own.high : 6) - SHY)));
    at.sub(to).multiplyScalar(k); this.deep = at.length(); at.add(to);
    let lens = Math.min(half(look.camera) / k, Math.max(half(look.camera), 0.75)), near = look.camera.near;
    if (c.t < 1) {
      // on the way there: from the visitor's own eye, which may itself be walking off meanwhile
      const e = ease(c.t); this.camera.updateMatrixWorld();
      at.lerp(this.spotTo.setFromMatrixPosition(this.camera.matrixWorld), 1 - e);
      this.quat.slerp(this.own.setFromRotationMatrix(this.camera.matrixWorld), 1 - e);
      lens = half(this.camera) + (lens - half(this.camera)) * e; near = Math.min(0.1, near + (0.1 - near) * (1 - e));
    }
    const n = this.near;
    n.position.copy(at); n.quaternion.copy(this.quat); n.near = near; n.aspect = this.camera.aspect; n.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(lens));
    n.updateProjectionMatrix(); n.updateMatrixWorld();
    if (c.place.plinth.w < 1.2) this.stands.plates(c.place.id, n, c.way > 0);
    return moved || going;
  }

  // ---------- where the visitor is ----------

  /** How far to look up or down to take in a piece from where one stands to see it. */
  private tilt(p: plan.Place, aim = p.plinth.aim, back = plan.backFrom(p, this.back)): number { return Math.atan2(TOP + p.rise + aim - (plan.FLOOR + plan.EYE), back); }

  private put(to: { x: number; z: number; yaw: number }, pitch = 0, up = 0): void {
    this.x = to.x; this.z = to.z; this.yaw = to.yaw; this.pitch = pitch; this.up = up;
    this.glide = undefined; this.speed = this.spin = 0;
  }

  /** Set the rig and the camera from the visitor's place and gaze. In a headset the head is the headset's to move. */
  private pose(): void {
    if (this.vr?.active) return;
    this.rig.position.set(this.x, plan.FLOOR, this.z);
    this.rig.rotation.set(0, this.yaw, 0);
    this.camera.position.set(0, plan.EYE + this.up, 0);
    this.camera.rotation.set(this.pitch, 0, 0);
    // whatever turns to the eye does so by where the eye is now, and not where it was in the last picture: a lean begins somewhere else.
    // And whoever asks where the visitor is may do so before the next picture is drawn
    this.rig.updateMatrixWorld(true);
  }

  /** Work out which hall the visitor is in and which piece, if any, they are standing in front of. */
  private locate(): void {
    const hall = plan.bayAt(this.x).hall, fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    // in a room of its own a piece is all round the visitor, wherever they look
    const room = plan.roomAt(this.x, this.z);
    let piece = room && plan.placeOf(room.id), best = 0;
    if (!piece) for (const p of plan.places) {
      if (p.room) {
        // seen from the hall it is what lies behind its doorway
        const dx = p.room.x - this.x, dz = plan.HALF - this.z, d = Math.hypot(dx, dz), facing = (dx * fx + dz * fz) / d;
        if (d < 5.6 && Math.abs(dx) < 1.7 && facing > 0.7 && facing - d * 0.02 > best) { best = facing - d * 0.02; piece = p; }
        continue;
      }
      if (p.hall !== hall && Math.abs(p.x - this.x) > 3) continue;
      const dx = p.x - this.x, dz = p.z - this.z, d = Math.hypot(dx, dz);
      // in front of it means on its aisle side, near enough, and looking its way. Once there, a little more is forgiven
      const held = this.here.piece === p.id ? 1 : 0;
      if (d < plan.deep(p.plinth) / 2 + 0.3 || d > 5.6 + held * 0.6 || Math.abs(dx) > 1.7 + held * 0.5 || dz * p.side < plan.deep(p.plinth) / 2 + 0.2) continue;
      const facing = (dx * fx + dz * fz) / d;
      if (facing < 0.62 - held * 0.2) continue;
      const score = facing - d * 0.02 + held * 0.1;
      if (score > best) { best = score; piece = p; }
    }
    if (hall !== this.here.hall || piece?.id !== this.here.piece) { this.here = { hall, piece: piece?.id }; this.o.onWhere(this.here); }
    this.attend();
  }

  get where(): Where { return this.here; }
  get options(): GalleryOptions { return this.o; }
  /** The visitor is being carried somewhere, and has not yet come to a stand. */
  get gliding(): boolean { return !!this.glide; }
  /** Nothing is on its way: the visitor stands still, by day or by night, and every model near them is there. */
  get settled(): boolean { return !this.glide && !this.speed && !this.spin && !this.drag && !this.keys.size && !this.daylight.turning && !this.vr?.active && (!this.close || this.close.t === 1) && !this.stands.making; }

  // ---------- going somewhere ----------

  /** Carry the visitor to a place in the hall: a quick eased glide round whatever is in the way, or a cut. */
  goTo(to: { x: number; z: number; yaw: number }, pitch = 0, cut = false, up = 0): void {
    this.owed = 4; this.aimed = -1;
    if (this.vr?.active) { this.vr.land(to.x, to.z, to.yaw); return; }
    const pts = soften(plan.route(this.x, this.z, to.x, to.z)), at = [0], enters = plan.roomAt(to.x, to.z) && !plan.roomAt(this.x, this.z);
    for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const len = at[at.length - 1], turn = wrap(to.yaw - this.yaw);
    // going somewhere else, or turning to the piece across the aisle, the lens lets go of what it had brought near
    if (len > 0.6 || Math.abs(turn) > 0.6) this.zoomTo(1, cut || this.o.calm);
    if (cut || this.o.calm || (len < 0.02 && Math.abs(turn) < 0.01 && Math.abs(pitch - this.pitch) < 0.01 && up === this.up)) { this.put(to, pitch, up); this.pose(); this.locate(); return; }
    this.speed = this.spin = 0;
    this.glide = { pts, at, len, t: 0, T: Math.min(2.6, Math.max(enters ? Math.min(1.9, 0.7 + len * 0.2) : 0.55, 0.5 + len * 0.085, Math.abs(turn) * 0.45)), yaw0: this.yaw, yaw1: this.yaw + turn, pitch0: this.pitch, pitch1: pitch, up0: this.up, up1: up };
  }

  /**
   * Take the visitor to a place in front of another piece, as LEAN says. The view they leave is kept as it is on the screen at this moment, also
   * from close up or half way through such a change, and they stand at the new place at once. `then` is where they go on to from there.
   */
  private leanTo(p: plan.Place, { to, pitch }: Stop, then?: Stop): void {
    const from = this.on, midway = !!this.glide?.lean;
    this.pose(); this.camera.updateMatrixWorld();
    this.view(this.seer); this.leaving.keep(this.renderer);
    this.letClose(); this.zoomTo(1, true);
    this.put(to, pitch); this.owed = 4; this.aimed = p.no; this.outside = 0;
    this.glide = {
      pts: [[to.x, to.z]], at: [0], len: 0, t: 0, T: LEAN.T, yaw0: to.yaw, yaw1: to.yaw, pitch0: pitch, pitch1: pitch,
      // someone who presses on is not kept waiting
      lean: { way: from >= 0 && p.no < from ? -1 : 1, id: p.id, wait: midway ? 0 : LEAN.wait, k: 1, by: 0, then },
    };
    this.leaned(this.glide, this.glide.lean!); this.pose(); this.locate();
  }
  /** Put the visitor, and what there is left of the view before, where they are at this moment of a lean. */
  private leaned(g: Glide, l: Lean): void {
    const t = Math.min(1, g.t / g.T), gone = 1 - (1 - t) ** 3, off = -LEAN.by * l.way * (1 - gone), fade = Math.min(1, t / LEAN.seen);
    this.x = g.pts[0][0] + Math.cos(g.yaw1) * off; this.z = g.pts[0][1] - Math.sin(g.yaw1) * off;
    l.k = 1 - fade * fade * (3 - 2 * fade);
    // the view that is left goes the same way at the same speed: half a metre, at the distance of a piece, in widths of the picture
    l.by = (LEAN.by * l.way * gone) / (2 * this.back * Math.tan(THREE.MathUtils.degToRad(this.baseFov / 2)) * this.camera.aspect);
  }

  /**
   * Stand the visitor in front of a piece. A guided tour may ask for a nearer place than the usual one, by saying
   * how much of the block's width should fill the picture, and for a lower or higher gaze, where that is what
   * shows the thing its guide is talking about.
   */
  goPiece(id: string, cut = false, how?: { wide?: number; aim?: number }): void {
    const p = plan.placeOf(id);
    if (!p) return;
    // how much is seen to either side of the middle of the picture, for each metre of distance
    const reach = Math.tan(THREE.MathUtils.degToRad(this.baseFov / 2)) * this.camera.aspect;
    // never nearer than a body can stand to the block, and never further than the usual place
    const usual = plan.backFrom(p, this.back), k = p.plinth.seen / plan.BLOCK, back = how?.wide ? Math.min(usual, Math.max(plan.deep(p.plinth) / 2 + 0.65, (0.4 + how.wide / 2 / reach) * k)) : usual;
    const to = plan.standing(p, back), pitch = this.tilt(p, how?.aim === undefined ? undefined : how.aim * k, back);
    // on the way there already: only the place may be another, as when a tour asks for a nearer one
    if (this.glide?.lean?.id === id && !cut) { if (this.glide.lean.then) { this.glide.lean.then = { to, pitch }; return; } Object.assign(this.glide, { pts: [[to.x, to.z]], pitch0: pitch, pitch1: pitch }); this.pitch = pitch; return; }
    // in front of the piece already there is only a step to take. And there is no fade in a headset, where nobody sees the hall, or for whoever asked for less motion
    if (cut || this.o.calm || this.vr?.active || this.closeTo || !this.running || p.no === this.on) this.goTo(to, pitch, cut);
    // a room is come into through its doorway, and not by finding oneself inside
    else if (p.room) {
      const off = THREE.MathUtils.clamp(Math.max((p.room.gate * ENTER.round) / 2 / reach, ((p.room.gateHigh - plan.EYE) * ENTER.round * this.camera.aspect) / reach), ENTER.near, ENTER.far);
      this.leanTo(p, { to: { x: p.x, z: plan.HALF - off, yaw: to.yaw }, pitch: 0 }, { to, pitch });
    }
    else this.leanTo(p, { to, pitch });
    this.aimed = p.no;
  }
  goHall(n: number, cut = false): void { if (plan.bayOf(n)) { const at = plan.arrival(n); this.goTo(at, at.pitch ?? 0, cut); } }
  /**
   * Show the whole of a hall. Whoever is up close to a piece in it is taken back to there in one movement, and whoever walks in the same hall glides.
   */
  overlook(n: number, cut = false): void {
    const bay = plan.bayOf(n);
    if (!bay) return;
    const here = this.close, to = { x: bay.from + OVER.x, z: OVER.z, yaw: -Math.PI / 2 + OVER.turn };
    this.goTo(to, OVER.pitch, cut || !!here, OVER.up);
    if (here) { here.far = true; if (here.way > 0) this.stepBack(); }
  }
  /** Where on the picture the name of a piece belongs, from 0 to 1 across and down, and how many metres away the piece is. Nothing where it is not in view. */
  seenAt(id: string): { x: number; y: number; far: number } | undefined {
    const p = plan.placeOf(id);
    if (!p) return;
    const v = this.spotAt.set(p.x, p.room ? 2.2 : TOP + p.rise + p.plinth.aim * 2 + 0.2, p.room ? plan.HALF : p.z), far = v.distanceTo(this.spotTo.setFromMatrixPosition(this.camera.matrixWorld));
    v.project(this.camera);
    return v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 ? { x: (v.x + 1) / 2, y: (1 - v.y) / 2, far } : undefined;
  }
  /** The pieces that Next and Previous stop at: a trail's, or with nothing given every piece. */
  follow(ids?: string[]): void {
    this.stops = ids?.map((id) => plan.placeOf(id)?.no).filter((n): n is number => n !== undefined).sort((x, y) => x - y);
  }
  /** The next piece, or the one before: of the trail being followed, or of the whole collection. From nowhere in particular, the nearest. */
  next(by: 1 | -1): void {
    const on = this.on;
    this.goPiece(plan.places[on < 0 ? this.nearest : this.after(on, by)].id);
  }
  /** The stop nearest to where the visitor is, by its number. */
  private get nearest(): number {
    const far = (p: plan.Place) => { const at = plan.standing(p, plan.backFrom(p, this.back)); return Math.hypot(at.x - this.x, at.z - this.z); };
    return (this.stops?.length ? this.stops.map((n) => plan.places[n]) : plan.places).reduce((a, p) => (far(p) < far(a) ? p : a)).no;
  }
  /** The piece the visitor stands in front of, or is on the way to, by its number. -1 for none. */
  private get on(): number { return this.glide && this.aimed >= 0 ? this.aimed : this.here.piece ? plan.placeOf(this.here.piece)!.no : -1; }
  /** Where a step on from a piece leads, or a step back. */
  private after(on: number, by: 1 | -1): number {
    const stops = this.stops?.length ? this.stops : undefined;
    if (stops) return by > 0 ? stops.find((n) => n > on) ?? stops[stops.length - 1] : [...stops].reverse().find((n) => n < on) ?? stops[0];
    return Math.min(plan.places.length - 1, Math.max(0, on + by));
  }
  /** What has to be ready first: see Viewer. */
  private get first(): string[] { const on = this.on, near = (on < 0 ? [this.nearest] : [on, this.after(on, 1)]).map((n) => plan.places[n].id); return [...new Set(this.asked ? [this.asked, ...near] : near)]; }

  /** Buttons held down on the page: forward or back, left or right, each from -1 to 1. */
  hold(go: number, turn: number): void { this.held.go = go; this.held.turn = turn; this.owed = 4; if (go || turn) this.stir(); }
  /** One press of such a button from a keyboard: a step, or a part of a turn. */
  nudge(go: number, turn: number): void {
    this.stir();
    const yaw = this.yaw + turn * (Math.PI / 6), [x, z] = plan.step(this.x, this.z, -Math.sin(this.yaw) * go * 1.5, -Math.cos(this.yaw) * go * 1.5);
    this.goTo({ x, z, yaw }, this.pitch);
  }

  private stir(): void { if (!this.touched) { this.touched = true; this.o.onTouch(); } }

  // ---------- the lens ----------

  /** Set the lens from the window's own and from how near things are brought. */
  private lens(): void {
    this.camera.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(this.baseFov / 2)) / (this.zoom * this.heed)));
    this.camera.updateProjectionMatrix();
  }
  /** How much closer the visitor looks at the small thing they stand before. It comes and goes with the last step to it. */
  private heed = 1;
  /** For the still pictures, which are cut afterwards to what a window shows: no closer than the lens is. */
  heedless = false;
  private attend(): void {
    const p = this.here.piece && !this.heedless ? plan.placeOf(this.here.piece) : undefined;
    let to = 1;
    if (p?.plinth.fills) {
      const at = plan.standing(p, plan.backFrom(p, this.back)), off = Math.hypot(this.x - at.x, this.z - at.z), turned = Math.abs(wrap(this.yaw - at.yaw));
      to += (plan.heed(p, Math.tan(THREE.MathUtils.degToRad(this.baseFov / 2)), this.camera.aspect) - 1) * (1 - THREE.MathUtils.smoothstep(off, 0.05, 0.9)) * (1 - THREE.MathUtils.smoothstep(turned, 0.15, 0.7));
    }
    if (Math.abs(to - this.heed) > 0.0005) { this.heed = to; this.lens(); }
  }
  /** Ask for things so many times nearer than they stand. It goes there smoothly, or `now` at once. */
  private zoomTo(to: number, now = false): void {
    const want = THREE.MathUtils.clamp(to, 1, ZOOM);
    if (now && this.zoom !== want) { this.zoom = want; this.lens(); this.owed = 4; }
    if (want === this.zoomWant) return;
    this.zoomWant = want; this.owed = 4;
    this.o.onZoom?.(want, ZOOM);
  }
  /** Bring things nearer, or let them go back, by a factor. For keys and buttons. */
  zoomBy(by: number): void { if (this.closeTo) return; this.stir(); this.zoomTo(this.zoomWant * by, this.o.calm); }

  // ---------- keys and pointers ----------

  private onKey = (e: KeyboardEvent): void => {
    if (e.ctrlKey || e.metaKey || e.altKey || this.closeTo) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (KEYS[k] || k === 'Shift') { this.keys.add(k); this.owed = 4; if (KEYS[k]) { e.preventDefault(); this.stir(); } return; }
    if (k === '+' || k === '=' || k === '-') { e.preventDefault(); this.zoomBy(k === '-' ? 0.8 : 1.25); return; }
    if (e.repeat) { if (k === 'PageDown' || k === 'PageUp') e.preventDefault(); return; }
    if (k === 'n' || k === 'PageDown') { if (!this.o.onStep?.(1)) this.next(1); }
    else if (k === 'p' || k === 'PageUp') { if (!this.o.onStep?.(-1)) this.next(-1); }
    else if (k >= '1' && k <= String(plan.bays.length)) this.goHall(Number(k));
    else if (k === 'Enter') { if (this.here.piece) this.o.onOpen(this.here.piece); }
    else if (k === 'Escape') { this.keys.clear(); this.o.onRelease(); }
    else return;
    e.preventDefault(); this.stir();
  };
  private onKeyUp = (e: KeyboardEvent): void => { this.keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key); };
  private onBlur = (): void => { this.keys.clear(); };
  private onLost = (e: Event): void => { e.preventDefault(); this.endBenchmark('context-lost'); this.stopped = this.running; this.stop(); };
  /** Whether the hall was being drawn when the graphics card was taken away. */
  private stopped = false;
  /** It has come back: what it had drawn for itself is drawn again, and the hall goes on. */
  restored(): void {
    this.before = undefined;
    this.around.again(); this.leaving.drop();
    this.stands.restored(); this.stands.stale = true; this.owed = 8;
    if (this.stopped && this.here_ && !document.hidden) this.start();
    this.stopped = false;
    // behind a still picture it waits until all is there again
    if (!this.here_ || this.hidden) this.stood = false;
  }

  private onDown = (e: PointerEvent): void => {
    if (this.closeTo) return;
    // a second finger makes it a pinch: it brings things nearer or lets them go, and it is never a tap
    if (this.drag) {
      this.drag.two = true;
      if (e.pointerType === 'touch' && this.twin === undefined) { this.twin = e.pointerId; this.at.set(e.pointerId, [e.clientX, e.clientY]); }
      return;
    }
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // the first finger down is the only one down: one that was let go where nothing said so is forgotten here
    if (e.pointerType === 'touch' && e.isPrimary) { this.twin = undefined; this.at.clear(); }
    this.at.set(e.pointerId, [e.clientX, e.clientY]);
    this.canvas.classList.remove('is-aimed');
    // the time is the press's own, not the time it was heard: on a slow machine a quick tap is still a tap
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: e.timeStamp, moved: false };
    try { this.canvas.setPointerCapture(e.pointerId); } catch { /* the pointer has already gone */ }
  };
  private onMove = (e: PointerEvent): void => {
    const d = this.drag;
    if (!d) return this.point(e);
    if (this.twin !== undefined && (e.pointerId === d.id || e.pointerId === this.twin)) {
      // two fingers: as they part, things come nearer by as much
      const span = () => { const a = this.at.get(d.id), b = this.at.get(this.twin!); return a && b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 0; };
      const was = span();
      this.at.set(e.pointerId, [e.clientX, e.clientY]);
      const now = span();
      if (was > 8 && now > 8) {
        if (!d.moved) { d.moved = true; this.glide = undefined; this.stir(); }
        this.zoomTo(this.zoom * (now / was), true);
      }
      // when one finger lifts, the other goes on looking round from where it is
      if (e.pointerId === d.id) { d.x = e.clientX; d.y = e.clientY; }
      return;
    }
    if (d.id !== e.pointerId) return;
    // a press taken over from the still picture may be a mouse whose button came up where the page did not see it:
    // once it moves with no button down the drag is over, and the hall is never left following a free pointer
    if (d.handed && e.pointerType === 'mouse' && !(e.buttons & 1)) { this.drag = undefined; try { this.canvas.releasePointerCapture(e.pointerId); } catch { /* it was not held */ } return; }
    this.at.set(d.id, [e.clientX, e.clientY]);
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 6) return;
    if (!d.moved) { d.moved = true; this.glide = undefined; this.stir(); }
    // the hall is dragged like a picture: what was under the pointer stays under it, at any lens
    const per = THREE.MathUtils.degToRad(this.camera.fov) / Math.max(1, this.canvas.clientHeight);
    if (e.shiftKey) {
      // with Shift held the visitor slides along the floor instead, by as much as moves the pieces across the aisle with the pointer
      const reach = 3.4, by = -(e.clientX - d.x) * per * reach;
      [this.x, this.z] = plan.step(this.x, this.z, Math.cos(this.yaw) * by, -Math.sin(this.yaw) * by);
    }
    // a drag turns the visitor where they stand: they look round, as one does in a room
    else this.yaw = wrap(this.yaw + (e.clientX - d.x) * per);
    // inline, an up and down swipe belongs to the page
    if (this.free || e.pointerType === 'mouse') this.pitch = THREE.MathUtils.clamp(this.pitch + (e.clientY - d.y) * per, -0.9, 0.9);
    d.x = e.clientX; d.y = e.clientY; this.owed = 4;
    // the camera follows the hand at once, and so does the word on where the visitor stands: neither waits for a step
    this.pose(); this.locate();
  };
  private onUp = (e: PointerEvent): void => {
    this.at.delete(e.pointerId);
    if (e.pointerId === this.twin) { this.twin = undefined; return; }
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    this.drag = undefined;
    if (d.moved || d.two || e.timeStamp - d.t0 > 600) return;
    if (this.tapped?.()) return;
    // a click or a tap: go to the piece under it, or walk to that place on the floor
    const { hit, portrait } = this.under(e);
    this.stir();
    const to = portrait?.piece ?? hit.piece?.id;
    if (to && this.o.onPick?.(to)) return;
    if (portrait) this.goPiece(portrait.piece);
    // the piece one already stands in front of: a closer look. Any other: go and stand in front of it
    else if (hit.piece) { if (hit.piece.id === this.here.piece && !this.glide && this.o.onLook && (!hit.piece.room || plan.roomAt(this.x, this.z))) this.o.onLook(hit.piece.id); else this.goPiece(hit.piece.id); }
    else if (hit.floor) {
      const [x, z] = hit.floor, far = Math.hypot(x - this.x, z - this.z);
      // arrive looking the way one came, unless it was only a step
      this.goTo({ x, z, yaw: far > 1.5 ? Math.atan2(this.x - x, this.z - z) : this.yaw }, 0);
    }
  };
  /** What lies under the pointer: a piece on its block, a place on the floor, a portrait on the wall. */
  private under(e: PointerEvent): { hit: ReturnType<typeof landing>; portrait?: ReturnType<typeof decalAt> } {
    const r = this.canvas.getBoundingClientRect();
    this.camera.updateMatrixWorld();
    this.aim.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.camera);
    const hit = landing(this.aim.ray.origin, this.aim.ray.direction);
    // a portrait on the wall leads to the piece its sitter worked on, unless a piece is in the way of it
    const behind = decalAt(this.hall.hung, this.aim.ray.origin, this.aim.ray.direction);
    return { hit, portrait: behind && (!hit.piece || !this.stands.strikes(hit.piece.id, this.aim)) ? behind : undefined };
  }
  /** A mouse that moves with no button down: the cursor says where a click would lead somewhere. A few times a second is enough. */
  private point(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || this.vr?.active || this.closeTo) return;
    const now = performance.now();
    if (now - this.aimedAt < 70) return;
    this.aimedAt = now;
    const { hit, portrait } = this.under(e);
    this.canvas.classList.toggle('is-aimed', !!hit.piece || !!portrait);
  }
  /**
   * Take over a press that began on the still picture, before the hall was there to feel it. It goes on as a drag
   * from where the pointer is now, and is never a click on a piece, however short it turns out to be.
   */
  grab(held: { pointerId: number; pointerType: string; clientX: number; clientY: number }): void {
    if (this.drag) return;
    // a finger that has left the glass since cannot be taken hold of: then there is no press to take over
    try { this.canvas.setPointerCapture(held.pointerId); } catch { return; }
    this.drag = { id: held.pointerId, x: held.clientX, y: held.clientY, x0: held.clientX, y0: held.clientY, t0: -Infinity, moved: false, handed: true };
  }
  /** A key pressed or let go elsewhere on the page, which nothing there had a use for. */
  key(e: KeyboardEvent, down: boolean): void { if (down) this.onKey(e); else this.onKeyUp(e); }
  /** No key is held any more: the window has lost the keyboard. */
  letGo(): void { this.keys.clear(); }
  private onCancel = (e: PointerEvent): void => { this.at.delete(e.pointerId); if (e.pointerId === this.twin) this.twin = undefined; if (this.drag?.id === e.pointerId) this.drag = undefined; };
  private onScroll = (): void => { this.scrolledAt = performance.now(); };
  /**
   * The wheel brings things nearer as it turns away, and so does a pinch on a touchpad, which arrives as a wheel
   * with Ctrl. Inline the page comes first: a wheel that is already scrolling the page goes on scrolling it across
   * the hall, and at either end of the lens the wheel is the page's again, so the hall never holds a page fast.
   */
  private onWheel = (e: WheelEvent): void => {
    if (this.vr?.active || this.closeTo) return;
    const lines = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * 600 : e.deltaY;
    const want = THREE.MathUtils.clamp(this.zoomWant * Math.exp(-lines * (e.ctrlKey ? 0.012 : 0.0016)), 1, ZOOM);
    if (!this.free && !e.ctrlKey && (want === this.zoomWant || performance.now() - this.scrolledAt < 400)) return;
    e.preventDefault();
    this.stir(); this.zoomTo(want, this.o.calm);
  };

  // ---------- the loop ----------

  /** Move the visitor on by `dt` seconds. Says whether they moved. */
  advance(dt: number): boolean {
    let go = this.held.go, turn = this.held.turn;
    for (const k of this.keys) if (KEYS[k]) { go += KEYS[k][0]; turn += KEYS[k][1]; }
    go = Math.max(-1, Math.min(1, go)); turn = Math.max(-1, Math.min(1, turn));
    const fast = this.keys.has('Shift');
    if (this.vr?.active) {
      // in a headset the head is where the visitor is: the page behind it is told the same
      const moved = this.vr.update(dt), at = this.vr.head();
      this.x = at.x; this.z = at.z; this.yaw = at.yaw;
      this.locate();
      return moved;
    }
    if ((go || turn) && this.glide) this.glide = undefined;
    const g = this.glide, x0 = this.x, z0 = this.z, yaw0 = this.yaw, pitch0 = this.pitch, zoom0 = this.zoom;
    if (this.zoom === this.zoomWant) this.opened = 0;
    else if (performance.now() > this.opened) {
      this.zoom = Math.abs(this.zoomWant - this.zoom) < 0.004 ? this.zoomWant : this.zoom + (this.zoomWant - this.zoom) * (1 - Math.exp(-dt * (this.opened ? 4 : 14)));
      this.lens();
    }
    if (g?.lean) {
      const l = g.lean;
      // behind the view that is left the model takes the place of its picture at once
      if (g.t === 0 && !this.stands.show(l.id) && (l.wait -= dt) > 0) { this.leaned(g, l); this.pose(); return true; }
      // the frame of the press took as long as keeping the view did: that is not a part of the movement
      g.t = Math.min(g.T, g.t + (g.t ? dt : Math.min(dt, 0.02)));
      this.leaned(g, l);
      if (g.t >= g.T) {
        // before a room that is not there yet one waits at the door, and stays there if it does not come
        const ready = !l.then || this.stands.show(l.id);
        if (ready || (this.outside += dt) > ENTER.wait) this.glide = undefined;
        if (ready && l.then) { const on = this.aimed; this.goTo(l.then.to, l.then.pitch); this.aimed = on; }
      }
    } else if (g) {
      g.t = Math.min(g.T, g.t + dt);
      const k = ease(g.t / g.T), s = k * g.len;
      let i = 1;
      while (i < g.at.length - 1 && g.at[i] < s) i++;
      const span = g.at[i] - g.at[i - 1], f = span > 0 ? (s - g.at[i - 1]) / span : 1;
      this.x = g.pts[i - 1][0] + (g.pts[i][0] - g.pts[i - 1][0]) * f; this.z = g.pts[i - 1][1] + (g.pts[i][1] - g.pts[i - 1][1]) * f;
      this.yaw = g.yaw0 + (g.yaw1 - g.yaw0) * k; this.pitch = g.pitch0 + (g.pitch1 - g.pitch0) * k;
      if (g.up0 !== undefined) this.up = g.up0 + (g.up1! - g.up0) * k;
      if (g.t >= g.T) { this.glide = undefined; this.yaw = wrap(this.yaw); }
    } else {
      // walking is unhurried, and neither starts nor stops with a jolt
      this.speed += (go * (fast ? RUN : WALK) * (go < 0 ? 0.7 : 1) - this.speed) * (1 - Math.exp(-dt * 9));
      this.spin += (turn * TURN * (fast ? 1.5 : 1) - this.spin) * (1 - Math.exp(-dt * 11));
      if (Math.abs(this.speed) < 0.004 && !go) this.speed = 0;
      if (Math.abs(this.spin) < 0.004 && !turn) this.spin = 0;
      this.yaw = wrap(this.yaw + this.spin * dt);
      const by = this.speed * dt;
      if (by) [this.x, this.z] = plan.step(this.x, this.z, -Math.sin(this.yaw) * by, -Math.cos(this.yaw) * by);
      // walking levels the gaze again, slowly, and lets go of what the lens had brought near
      if (by && !this.drag) this.pitch += (0 - this.pitch) * (1 - Math.exp(-dt * 1.2));
      if (by && this.up) this.up = this.up < 0.004 ? 0 : this.up * Math.exp(-dt * 2);
      if (go) this.zoomTo(1);
    }
    const moved = this.x !== x0 || this.z !== z0 || this.yaw !== yaw0 || this.pitch !== pitch0 || this.zoom !== zoom0;
    if (moved) { this.pose(); this.locate(); }
    return moved;
  }

  /** Opt-in diagnostic. The ordinary renderer and its resolution adaptation stay in use. */
  beginBenchmark(report: (json: string) => void, progress: (seconds: number) => void): void {
    const el = this.canvas.parentElement ?? this.canvas;
    this.benchmark = {
      report, progress, waits: [], gaps: [], halls: [], ratios: new Set(), maxLive: 0, second: -1, elapsed: 0, warmupElapsed: 0,
      width: el.clientWidth, height: el.clientHeight, lights: this.daylight.on ? 1 : 0, pixelRatio: window.devicePixelRatio,
    };
    this.keys.clear(); this.held = { go: 0, turn: 0 };
    this.zoomTo(1, true);
    this.put(plan.DOOR); this.pose(); this.locate();
  }

  endBenchmark(reason: 'complete' | 'interrupted' | 'viewport-changed' | 'lighting-changed' | 'context-lost' | 'render-failed'): void {
    const b = this.benchmark;
    if (!b) return;
    this.benchmark = undefined;
    const halls = [...new Set(b.halls)];
    const complete = reason === 'complete' && completeRoute(b.halls, plan.bays.map((bay) => bay.hall), b.gaps);
    b.report(JSON.stringify({
      version: 3, status: complete ? 'complete' : 'invalid',
      reason: reason === 'complete' && !complete ? 'incomplete-route' : reason,
      route_ms: ROUTE_MS, warmup_ms: WARMUP_MS, warmup_elapsed_ms: Math.round(b.warmupElapsed),
      metric: 'render_loop_interval_ms',
      build: document.querySelector<HTMLMetaElement>('meta[name="build"]')?.content ?? null,
      mobile_quality: !!this.o.lite, reduced_motion: this.o.calm, daylight: b.lights > 0.5,
      viewport: [b.width, b.height], device_pixel_ratio: b.pixelRatio,
      render_pixel_ratios: [...b.ratios], live_model_target: this.stands.liveTarget, live_model_cap: this.stands.liveCap, max_live_models: b.maxLive,
      elapsed_ms: Math.round(b.elapsed),
      halls, overall: summarise(b.gaps), waits: b.waits,
      user_agent: navigator.userAgent,
    }, null, 2));
  }

  private frame = (): void => {
    const now = performance.now(), gap = now - this.last;
    this.last = now;
    if (!this.o.fixed && !this.vr?.active && this.drew && !this.hidden) this.economise(gap);
    this.drew = false;
    const b = this.benchmark;
    if (b) {
      const el = this.canvas.parentElement ?? this.canvas;
      if (document.hidden || this.vr?.active) this.endBenchmark('interrupted');
      else if (el.clientWidth !== b.width || el.clientHeight !== b.height || window.devicePixelRatio !== b.pixelRatio) this.endBenchmark('viewport-changed');
      else if ((this.daylight.on ? 1 : 0) !== b.lights || this.daylight.turning) this.endBenchmark('lighting-changed');
      else {
        b.started ??= now;
        const timing = routeClock(now, b.started, b.routeStarted);
        b.routeStarted = timing.routeStarted;
        b.warmupElapsed = timing.warmupElapsed;
        const elapsed = timing.elapsed;
        b.elapsed = Math.max(0, elapsed);
        const second = Math.min((ROUTE_MS + WARMUP_MS) / 1000, Math.floor((Math.min(WARMUP_MS, b.warmupElapsed) + b.elapsed) / 1000));
        if (second !== b.second) { b.second = second; b.progress(second); }
        try {
          this.put(routePose(elapsed, plan.DOOR.x, plan.LENGTH - plan.DOOR.x));
          this.pose(); this.locate();
          this.step(Math.min(0.1, gap / 1000), true);
        } catch {
          this.endBenchmark('render-failed'); this.stop(); return;
        }
        if (elapsed >= 0) {
          if (b.previous !== undefined) b.gaps.push(now - b.previous);
          const info = this.renderer.info, has = [info.programs?.length ?? 0, info.memory.textures, info.memory.geometries, this.stands.liveCount], had = b.held ?? has;
          if (b.previous !== undefined && now - b.previous > 100) b.waits.push({ ms: Math.round(now - b.previous), second: +(elapsed / 1000).toFixed(1), hall: this.where.hall, near: plan.places.reduce((h, m) => (Math.abs(m.x - this.x) < Math.abs(h.x - this.x) ? m : h)).id, programs: has[0] - had[0], textures: has[1] - had[1], shapes: has[2] - had[2], models: has[3] - had[3], made: this.stands.newest });
          b.held = has;
          b.previous = now;
          b.halls.push(this.where.hall);
          b.ratios.add(this.renderer.getPixelRatio());
          b.maxLive = Math.max(b.maxLive, this.stands.liveCount);
          if (elapsed >= ROUTE_MS) this.endBenchmark('complete');
        }
        return;
      }
    }
    this.step(Math.min(0.1, gap / 1000));
  };

  /** One turn of the loop: move, then draw if anything has changed. */
  step(dt: number, force = false): void {
    const moved = this.advance(dt);
    if (!this.still) this.clock += dt;
    if (this.daylight === theSky) this.daylight.tick();
    const turning = this.daylight.changes !== this.hour;
    this.hour = this.daylight.changes;
    this.since += dt;
    const xr = !!this.vr?.active;
    this.camera.updateMatrixWorld();
    const seen = !xr && !!this.close && this.see(dt), cam = this.seer, w = this.witness;
    this.eye.setFromMatrixPosition(cam.matrixWorld);
    w.position.copy(this.eye); w.quaternion.setFromRotationMatrix(cam.matrixWorld); w.updateMatrixWorld();
    if (this.close) this.stands.glow(this.close.place.id, (1 - this.daylight.sky.L) * 0.99 * ease(this.close.t));
    const focus = this.glide ? { x: this.glide.pts[this.glide.pts.length - 1][0], z: this.glide.pts[this.glide.pts.length - 1][1] } : { x: this.eye.x, z: this.eye.z };
    const busy = this.stands.update(dt, { eye: this.eye, focus, first: this.first, hold: this.hidden && !this.stood && (!this.here.piece || this.stands.holds(this.here.piece)), L: this.daylight.sky.L, day: this.daylight.on, clock: this.clock, calm: this.still && !this.hidden && !this.o.fixed, camera: w, close: this.close && { id: this.close.place.id, view: this.look.inView ?? undefined } });
    if (Math.abs(focus.x - this.toward) > 2) this.hall.sendForNear(this.toward = focus.x);
    // what the hall cannot open without comes down the line before a hundred portraits that are too far off to be seen
    if (!this.sent && (this.stands.furnished || (this.waited += dt) > 8)) { this.sent = true; this.hall.sendForRest(); }
    const alive = !this.still && this.stands.lively;
    if (moved || seen || busy || turning || this.stands.fresh || this.hall.hanging() || this.glide || xr) this.owed = 4;
    // at rest, with nothing running and the light settled, there is nothing new to draw: spare the battery,
    // and look again a few times a second in case a picture has arrived since. Behind the still picture nobody would see it
    if (!force && !alive && --this.owed < 0 && (this.hidden || ++this.beat % 20)) return;
    if (this.hidden && (atWork() || this.before && !this.before.done())) { this.owed = Math.max(this.owed, 1); return; }
    this.stands.fresh = false;
    this.draw(alive);
  }

  /** The eye the picture is drawn for. */
  private get seer(): THREE.PerspectiveCamera { return this.close && !this.vr?.active ? this.near : this.camera; }

  private surround(): void { if (this.around.draw()) this.scene.environment = this.around.texture; }
  private draw(alive: boolean): void {
    this.surround(); this.hall.put(this.renderer, this.eye.x);
    const cam = this.seer, t0 = performance.now(), L = this.daylight.sky.L, xr = !!this.vr?.active;
    if (this.hall.light(this.daylight.sky, this.scene, this.still ? 0 : Math.min(0.1, this.since))) this.moved++;
    this.since = 0;
    this.hall.follow(this.eye);
    (this.scene.background as THREE.Color).set(OUTSIDE).multiplyScalar(0.02 + 0.98 * L);
    // shadows: when something has come or gone, and now and then for whatever is moving on a block
    // and seen from a room, which shows a strip of the hall at most, no oftener than on a phone
    this.eye.setFromMatrixPosition(cam.matrixWorld);
    const room = xr ? undefined : plan.roomAt(this.eye.x, this.eye.z), every = (this.o.lite && !this.close) || xr || room ? 9 : 2, maps = this.renderer.shadowMap;
    // or when the sun has moved on: on a phone the shadows follow it in steps, and end where it ends
    if ((this.moved && (!this.daylight.turning || this.moved >= (this.o.lite || xr ? 4 : 1))) || this.stands.stale || (alive && ++this.frames % every === 0)) { this.late = true; this.moved = 0; this.stands.stale = false; }
    maps.needsUpdate = this.late;
    // the pictures that models draw of the hall are drawn from elsewhere, and what the floor mirrors is only right for the visitor
    this.hall.reflect(false); this.stands.before(this.renderer, this.scene, cam); this.hall.reflect(!xr);
    // from a room most of the hall is not drawn, and its shadows would be wrong without what throws them: they are drawn first, on their own.
    // Where the hall is out of sight altogether they wait until one looks at it again
    this.late = !!room && maps.needsUpdate && !this.doorway(cam, room);
    if (room && maps.needsUpdate && !this.late) { this.renderer.setRenderTarget(this.speck); this.renderer.render(this.scene, this.blind); this.renderer.setRenderTarget(null); }
    if (this.late) maps.needsUpdate = false;
    this.view(cam);
    this.cost = performance.now() - t0; this.drew = true;
    this.before = this.hidden ? sent(this.renderer) : undefined;
  }

  /** Whether the shadows in the hall still have to be brought up to date. */
  private late = false;
  /** An eye that looks away from everything, and one dot for it to be drawn on: with it only the shadows are drawn. */
  private blind = new THREE.PerspectiveCamera(1, 1, 0.1, 1).rotateX(Math.PI / 2).translateZ(-900); private speck = new THREE.WebGLRenderTarget(1, 1);
  /** Whether the visitor is in a room and does not see its doorway. */
  private shut = false;
  private sight = new THREE.Frustum(); private toSight = new THREE.Matrix4(); private gap = new THREE.Box3();
  /**
   * A wall stands between the hall and its rooms, which the graphics card knows nothing of. From a room only what is behind
   * its doorway is drawn of the hall, and from the hall a room only where its doorway is in sight. The answer puts all back.
   */
  private screen(cam: THREE.PerspectiveCamera): (() => void) | undefined {
    this.shut = false;
    if (!plan.rooms.length) return undefined;
    const e = this.eye.setFromMatrixPosition(cam.matrixWorld), here = plan.roomAt(e.x, e.z);
    this.sighted(cam);
    if (!here) return this.stands.screen((p) => !!p.room && !this.open(p.room));
    const door = this.doorway(cam, here);
    this.shut = !door;
    const models = this.stands.screen((p) => p.room !== here && (!door || !!p.room || !plan.through(here, e.x, e.z, p.x, p.z, 1.9)));
    if (door) return models;
    this.hall.shell.visible = this.stands.group.visible = false;
    return () => { models(); this.hall.shell.visible = this.stands.group.visible = true; };
  }

  private sighted(cam: THREE.PerspectiveCamera): void { this.sight.setFromProjectionMatrix(this.toSight.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); }
  /** Whether the doorway of a room is in the picture that was last asked about. */
  private open(c: plan.Chamber): boolean { this.gap.min.set(c.x - c.gate / 2, plan.FLOOR, plan.HALF - 0.1); this.gap.max.set(c.x + c.gate / 2, plan.FLOOR + c.gateHigh, c.z0 + 0.1); return this.sight.intersectsBox(this.gap); }
  /** The same for one who stands in that room, or in its doorway. */
  private doorway(cam: THREE.PerspectiveCamera, here: plan.Chamber): boolean { this.sighted(cam); return cam.matrixWorld.elements[14] < here.z0 + 0.3 || this.open(here); }

  /**
   * The one place where the scene is drawn for one eye: what the floor mirrors for it, the picture, and over that what there still is of the view
   * that was left. By now everything has been moved and lit, and the shadows, if they are due, are worked out with the first eye and hold for a second.
   */
  private eyeful(cam: THREE.PerspectiveCamera): void {
    const xr = !!this.vr?.active, back = xr ? undefined : this.screen(cam);
    // in a room whose doorway is out of sight, nothing of the hall is drawn, and nothing in its floor
    if (!xr && !this.shut) this.hall.prepare?.(this.renderer, this.scene, cam, !this.daylight.turning);
    this.renderer.render(this.scene, cam);
    back?.();
  }
  /** The picture on the screen: drawn once, or for each eye with the glasses on, and over it what there still is of the view that was left. */
  private view(cam: THREE.PerspectiveCamera): void {
    const l = this.glide?.lean, p = this.close?.place ?? (this.here.piece ? plan.placeOf(this.here.piece) : undefined);
    if (this.vr?.active || !this.worn) this.eyeful(cam);
    else {
      const from = (c: THREE.Camera) => (p ? Math.max(0.5, Math.hypot(c.matrixWorld.elements[12] - p.x, c.matrixWorld.elements[14] - plan.middleOf(p))) : this.back), hall = from(this.camera);
      // a room is looked at as a whole from close up too, until one goes to a place in it
      const far = this.close ? hall + ((p?.room && !this.look.inView ? from(this.near) : this.deep) - hall) * ease(this.close.t) : hall;
      if (!this.worn.look(this.scene, cam, far, !l && (!this.close || !!p?.room), p, (eye) => this.eyeful(eye))) this.owed = 4;
    }
    if (l && !this.vr?.active) this.leaving.over(this.renderer, l.k, l.by);
  }
  /** The red and cyan glasses, while the visitor wears them, and how far the eye that looks closely is from what it looks at. */
  private worn?: Glasses; private deep = 1;
  get wears(): boolean { return !!this.worn; }
  /** Put the glasses on, or take them off: then all is as it was before. */
  wear(Pair?: typeof Glasses): void {
    if (!Pair === !this.worn) return;
    if (Pair) this.bare = this.thrift; else this.thrift = this.bare;
    this.worn?.dispose(); this.worn = Pair && new Pair(this.renderer, !!this.o.lite);
    this.slow = this.quick = 0; this.resize(); this.owed = 4;
  }
  private bare = 1;

  /**
   * Pictures that come too slowly are drawn smaller. `gap` is the time since the frame before, in milliseconds.
   * It is tried larger again once, in case the slowness was a model being made, and never after that.
   */
  private economise(gap: number): void {
    this.slow = gap > 36 ? this.slow + 1 : 0; this.quick = gap < 19 ? this.quick + 1 : 0;
    if (this.slow > 24 && this.thrift > 0.5) { this.thrift = Math.max(0.5, this.thrift * 0.82); this.slow = 0; this.quick = 0; this.resize(); }
    else if (this.quick > 600 && this.thrift < 1 && this.raised < 1) { this.raised++; this.thrift = Math.min(1, this.thrift / 0.82); this.quick = 0; this.resize(); }
  }

  resize(): void {
    if (this.vr?.active || !this.here_) return;
    const { W, H } = this.engine.size(this.canvas.parentElement ?? this.canvas, !!this.o.lite && !this.close, this.thrift * (this.worn?.share ?? 1)), aspect = W / H;
    // a tall window is a narrow view: widen the lens, and stand further back from a piece
    // and a very wide window is not a wider lens, which would stretch what is at its edges: it shows less above and below
    const fov = Math.min(THREE.MathUtils.clamp(2 * THREE.MathUtils.radToDeg(Math.atan(0.5 / aspect)), 50, 74), 2 * THREE.MathUtils.radToDeg(Math.atan(1.11 / aspect)));
    this.baseFov = fov; this.camera.aspect = aspect; this.lens(); this.look.shape(aspect);
    const was = this.back;
    this.back = plan.backIn(Math.tan(THREE.MathUtils.degToRad(fov / 2)), aspect);
    // someone standing in front of a piece stays in front of it
    const p = this.here.piece ? plan.placeOf(this.here.piece) : undefined;
    if (p && !this.glide && Math.abs(was - this.back) > 0.05 && Math.abs(this.x - p.x) < 0.3 && Math.abs(Math.abs(this.z - p.z) - plan.backFrom(p, was)) < 0.3) { this.put(plan.standing(p, plan.backFrom(p, this.back)), this.tilt(p)); this.pose(); }
    this.attend(); this.owed = 4;
  }

  /** Full view hands every gesture to the hall. Inline, vertical swipes belong to the page. */
  setFree(free: boolean): void { this.free = free; this.canvas.style.touchAction = free ? 'none' : 'pan-y'; }
  /** Day or night at once, in a hall that has a sky of its own. */
  setLights(on: boolean): void { this.daylight.set(on, true); this.owed = 4; }
  get isPaused(): boolean { return this.paused; }
  /** Nobody sees the hall yet: a still picture is before it. Until the visitor walks in the models keep still, and it is drawn only when something in it has changed. */
  set waiting(on: boolean) { this.hidden = this.stands.unseen = on; this.canvas.inert = on; this.owed = 4; }
  private hidden = false;
  /** Where along the hall the portraits have been sent for last. */
  private toward = -1e9;
  /** The picture before, on its way through the graphics card. Nothing waits for a picture that is not shown, and so nothing else keeps the page from sending off the next one: a slow card would still be busy with all of them when the visitor walks in. */
  private before?: Sent;
  private get still(): boolean { return this.paused || this.hidden; }
  /** What the hall opens with is asked for and made while its surfaces are being got ready, and not after: the portraits round the visitor, and the piece they look at if they begin in front of one. */
  begin(): void {
    this.hall.sendForNear(this.toward = this.x);
    if (this.here.piece) void this.stands.ready(this.here.piece).catch(() => undefined);
  }
  /** The graphics card has been taken away and is not back yet. */
  get lost(): boolean { return this.renderer.getContext().isContextLost(); }
  /** Whether the hall has been up before: then there is nothing in it to get ready. */
  stood = false;
  /** Whether a visitor has walked in, and in which language: with other words on its walls it is another hall. */
  seen?: string;
  /** Put away for good, for another hall. */
  gone = false;
  setPaused(paused: boolean): void { this.paused = paused; this.owed = 4; }

  start(): void {
    if (this.running || !this.here_) return;
    this.running = true; this.last = performance.now(); this.owed = 4;
    this.renderer.setAnimationLoop(this.frame);
  }
  stop(): void {
    this.endBenchmark('interrupted');
    // a headset goes on drawing whatever the page behind it is doing
    if (this.vr?.active) return;
    this.running = false; this.keys.clear();
    this.renderer.setAnimationLoop(null);
  }

  /** Put the visitor in a headset, standing where they stand now. Resolves when they are in. */
  async enterVR(onEnd: () => void): Promise<void> {
    this.letClose();
    this.endBenchmark('interrupted');
    if (this.vr?.active) return;
    this.vr = await enterVR(this, () => {
      // back at the screen, where the headset left off
      const at = this.vr!.head();
      this.vr = undefined;
      this.hall.reflect(true);
      this.put({ x: at.x, z: at.z, yaw: at.yaw }, 0); [this.x, this.z] = plan.free(this.x, this.z);
      this.pose(); this.resize(); this.stands.stale = true;
      onEnd();
    });
    this.hall.reflect(false);
    this.stands.stale = true;
    if (!this.running) this.start();
  }

  dispose(): void {
    this.gone = true;
    this.rest(); this.worn?.dispose();
    if (this.engine.gallery === this) this.engine.gallery = undefined;
    this.look.dispose();
    this.stands.dispose();
    this.hall.dispose();
    this.around.dispose();
    this.leaving.dispose();
  }
}

/** The hall as the last visit left it, or a new one: the first time, and when it has to be another hall than it was. */
export function openGallery(asked: GalleryOptions): Gallery {
  const o = { ...asked, lite: asked.lite ?? matchMedia('(pointer: coarse)').matches };
  const on = engine(), like = (x: GalleryOptions) => JSON.stringify([x.lite, x.fixed, x.signs, x.names, x.makers, x.display, x.text]);
  if (on.gallery && like(on.gallery.options) === like(o)) on.gallery.again(o);
  else { on.gallery?.dispose(); on.gallery = new Gallery(on, o); }
  return on.gallery;
}

/** Round the corners of a way, so that a glide swings through them and does not jerk. */
function soften(pts: [number, number][]): [number, number][] {
  if (pts.length < 3) return pts;
  const out: [number, number][] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i], [cx, cz] = pts[i + 1];
    const la = Math.hypot(bx - ax, bz - az), lc = Math.hypot(cx - bx, cz - bz), r = Math.min(0.6, la / 2, lc / 2);
    if (r < 0.05) { out.push(pts[i]); continue; }
    const p: [number, number] = [bx + ((ax - bx) / la) * r, bz + ((az - bz) / la) * r], q: [number, number] = [bx + ((cx - bx) / lc) * r, bz + ((cz - bz) / lc) * r];
    for (let k = 0; k <= 5; k++) { const t = k / 5, u = 1 - t; out.push([u * u * p[0] + 2 * u * t * bx + t * t * q[0], u * u * p[1] + 2 * u * t * bz + t * t * q[1]]); }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
