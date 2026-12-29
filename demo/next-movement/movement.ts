import { THREE } from '../../src/three/kit';
import { TOP } from '../../src/three/room';
import type { Gallery } from '../../src/three/walk/gallery';
import * as plan from '../../src/three/walk/plan';
import type { DecalOptions } from '../../src/three/walk/decals';
import { Blocks, asBuilt, type Order } from './blocks';

/**
 * Seven ways from one piece to the next, in the hall of the museum itself. The hall is not changed: this takes hold of one
 * that is open and moves its visitor, its blocks or its picture. Idea 0 is the hall's own movement, asked for as the page of the museum asks for it.
 */
export interface Idea { name: string; what: string; secs: number }
export const ideas: Idea[] = [
  { name: 'Today', what: 'The visitor turns round and walks, as in the museum now.', secs: 1.4 },
  { name: 'One side, then the other', what: 'The pieces stand in order along the windows, then back along the blind wall. Next is a sidestep.', secs: 0.8 },
  { name: 'Dissolve', what: 'The next view fades in over this one. Nothing moves.', secs: 0.3 },
  { name: 'Down the aisle', what: 'The visitor looks along the hall and passes each piece at an angle.', secs: 0.9 },
  { name: 'The piece comes to you', what: 'The visitor stands still and the blocks glide past.', secs: 0.8 },
  { name: 'Step back, step in', what: 'The view widens until both pieces are in it, then closes in on the next.', secs: 1.8 },
  { name: 'Lean and fade', what: 'The next view fades in and slides the last half metre into place, from the right for Next and from the left for Previous. No turn.', secs: 0.45 },
];
const orderOf = (idea: number): Order => (idea === 1 ? 'row' : idea === 4 ? 'belt' : 'museum');

/** What this needs to reach inside the hall for. */
interface Inside {
  rig: THREE.Group; x: number; z: number; yaw: number; pitch: number;
  zoom: number; zoomWant: number; baseFov: number; back: number; owed: number; aimed: number;
  glide?: { pts: [number, number][]; at: number[]; len: number; t: number; T: number; yaw0: number; yaw1: number; pitch0: number; pitch1: number };
  here: { hall: number; piece?: string }; on: number; nearest: number; seer: THREE.PerspectiveCamera;
  keys: Set<string>; held: { go: number; turn: number }; close?: unknown;
  o: { calm: boolean; onWhere: (w: { hall: number; piece?: string }) => void };
  stands: { stale: boolean; tick: number }; hall: Gallery['hall']; camera: THREE.PerspectiveCamera; renderer: THREE.WebGLRenderer;
  lens(): void; pose(): void; tilt(): number; put(to: Pose, pitch?: number): void; zoomTo(to: number, now?: boolean): void;
  advance(dt: number): boolean; locate(): void; resize(): void; eyeful(cam: THREE.PerspectiveCamera): void; step(dt: number, force?: boolean): void;
  goPiece(id: string, cut?: boolean): void; next(by: 1 | -1): void;
}
export interface Pose { x: number; z: number; yaw: number }
interface View extends Pose { pitch: number; /** How much wider than its own the lens is: 1 as it is, less for wider. */ zoom: number }
/** One way from here to there. `at` puts everything where it is when so much of the way is done, from 0 to 1. */
interface Move { to: number; T: number; t: number; at: (t: number) => void; /** The hall's own movement, which it carries out by itself. */ own?: boolean; /** Not a step: the idea was changed. */ quiet?: boolean }
export interface Took { idea: number; to: number; ms: number; frames: number[]; planned: number }

const RIGHT = -Math.PI / 2;                                                                                 // looking down the hall, away from the door
const wrap = (a: number) => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** The hall's own way of starting and stopping. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const soft = (t: number) => t * t * (3 - 2 * t);
/** How long the hall takes over a way of so many metres and such a turn. */
const usual = (len: number, turn: number) => Math.min(2.6, Math.max(0.55, 0.5 + len * 0.085, Math.abs(turn) * 0.45));
const HALF_TURN = usual(0, Math.PI), ONE_ON = usual(plan.PITCH, 0);
const mix = (a: View, b: View, k: number): View => ({ x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k, yaw: a.yaw + (b.yaw - a.yaw) * k, pitch: a.pitch + (b.pitch - a.pitch) * k, zoom: a.zoom + (b.zoom - a.zoom) * k });
/** The same direction as `yaw`, written so that turning to it from `from` goes past `by`. */
const past = (from: number, by: number, yaw: number): [number, number] => { const mid = from + wrap(by - from); return [mid, mid + wrap(yaw - mid)]; };

export class Movement {
  idea = 0;
  /** Seconds for one step to the next piece, for each idea. */
  secs = ideas.map((i) => i.secs);
  /** Steps that lead further than to a neighbour are a dissolve, whatever the idea. */
  far = false;
  /** The device asks for less motion. */
  calm = false;
  readonly blocks: Blocks;
  onArrive: (took: Took) => void = () => undefined;
  onGo: (to: number) => void = () => undefined;
  /** Nothing is drawn: the movements are being measured by the numbers alone. */
  dry = false;

  private g: Inside;
  private move?: Move;
  private stood?: Pose & { piece: number };
  private queue?: () => void;
  private started = 0; private last = 0; private frames: number[] = [];
  private own: Pick<Inside, 'advance' | 'locate' | 'goPiece' | 'eyeful' | 'resize' | 'step'>;
  // the view that is being left, kept as a picture
  private kept?: THREE.FramebufferTexture;
  private veil: { scene: THREE.Scene; cam: THREE.OrthographicCamera; u: { t: { value: THREE.Texture | null }; k: { value: number }; by: { value: number } } };
  private veiled = false;

  constructor(gallery: Gallery, words: DecalOptions) {
    const g = this.g = gallery as unknown as Inside;
    this.blocks = new Blocks(gallery.stands, gallery.hall, words);
    this.own = { advance: g.advance.bind(g), locate: g.locate.bind(g), goPiece: g.goPiece.bind(g), eyeful: g.eyeful.bind(g), resize: g.resize.bind(g), step: g.step.bind(g) };
    // the hall learns where the eye is from the frame before. After a cut that is somewhere else, and a picture would face the wrong way for a frame
    const pose = g.pose.bind(g); g.pose = () => { pose(); g.rig.updateMatrixWorld(true); };
    g.advance = (dt) => this.advance(dt);
    g.locate = () => this.locate();
    g.goPiece = (id) => this.go(plan.placeOf(id)!.no);
    g.next = (by) => this.next(by);
    g.eyeful = (cam) => { this.own.eyeful(cam); this.cover(); };
    g.resize = () => {
      const back = g.back, aspect = g.camera.aspect, s = this.stood;
      this.own.resize();
      // another shape of window is another place to stand, for someone who stands where they were put
      if (s && !this.move && !g.close && (back !== g.back || aspect !== g.camera.aspect) && Math.abs(wrap(g.yaw - s.yaw)) < 0.1) this.stand(s.piece);
    };
    g.step = (dt, force) => { const now = performance.now(); if (this.move && this.last) this.frames.push(now - this.last); this.last = now; this.own.step(dt, force); };

    const u = { t: { value: null as THREE.Texture | null }, k: { value: 0 }, by: { value: 0 } }, scene = new THREE.Scene();
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: 'uniform sampler2D t; uniform float k, by; varying vec2 at; void main() { float x = at.x + by, edge = by == 0.0 ? 1.0 : smoothstep(0.0, 0.08, min(x, 1.0 - x)); gl_FragColor = vec4(texture2D(t, vec2(x, at.y)).rgb, k * edge); }',
    }));
    sheet.frustumCulled = false; scene.add(sheet);
    this.veil = { scene, cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), u };
  }

  // ---------- what the page asks for ----------

  /** The piece the visitor is in front of, or on the way to. One who has only looked round is still at the piece they came to. */
  get piece(): number {
    const g = this.g, s = this.stood;
    return this.move ? this.move.to : g.on >= 0 ? g.on : s && Math.hypot(g.x - s.x, g.z - s.z) < 1 ? s.piece : g.nearest;
  }
  get moving(): boolean { return !!this.move; }
  get planned(): number { return this.move?.T ?? 0; }

  next(by: 1 | -1): void { this.go(clamp(this.piece + by, 0, plan.places.length - 1)); }

  go(to: number): void {
    const g = this.g;
    if (g.close) { this.after(() => this.go(to)); return; }
    if (!this.move && this.stood?.piece === to && Math.hypot(g.x - this.stood.x, g.z - this.stood.z) < 0.02 && Math.abs(wrap(g.yaw - this.stood.yaw)) < 0.02) return;
    this.started = performance.now(); this.last = this.started; this.frames = [];
    this.onGo(to);
    if (this.calm) { if (this.idea === 0) this.cut(to); else this.fade(to, Math.min(0.2, this.secs[this.idea])); }
    else if (this.far && this.idea !== 2 && this.idea !== 6 && this.isFar(this.piece, to)) this.fade(to, this.secs[2]);
    else [this.today, this.along, this.dissolve, this.aisle, this.belt, this.wide, this.lean][this.idea].call(this, to);
  }

  /** Change the idea where the visitor stands: the same piece stays in front of them. */
  choose(idea: number): void {
    const g = this.g;
    if (g.close) { this.after(() => this.choose(idea)); return; }
    const piece = this.piece, order = orderOf(idea);
    this.capture(); this.settle();
    this.idea = idea;
    const post = plan.bays[asBuilt[piece].hall - 1], cols = Math.round((post.to - post.from) / plan.PITCH);
    this.blocks.gap = undefined; this.blocks.at = piece; this.blocks.post = { hall: post.hall, x: post.from + Math.round(cols / 2) * plan.PITCH };
    if (order !== this.blocks.order || order === 'belt') { this.blocks.set(order); g.stands.tick = 0; }
    this.stand(piece);
    this.begin({ to: piece, T: this.calm ? 0.15 : 0.25, t: 0, quiet: true, at: (k) => { this.veil.u.k.value = 1 - soft(k); this.veil.u.by.value = 0; } }, true);
  }

  private after(then: () => void): void { this.queue = then; (this.g as unknown as Gallery).stepBack(); }

  /** Whether a step leads further than to a neighbour. In idea 1 the piece across the aisle is not one: getting to it takes a turn. */
  private isFar(a: number, b: number): boolean {
    const p = plan.places[a], q = plan.places[b];
    if (asBuilt[a].hall !== asBuilt[b].hall) return true;
    return this.idea === 1 ? p.side !== q.side || Math.abs(p.x - q.x) > plan.PITCH * 1.5 : Math.abs(a - b) > 3;
  }

  // ---------- where one stands to see a piece ----------

  /** The place of a piece, and the visitor's place in front of it, for the idea in use. */
  station(i: number): View {
    const g = this.g, p = plan.places[i], wide = this.halfWide();
    if (this.idea === 3) {
      const off = 3.66, turn = Math.atan2(plan.ROW, off), slack = clamp(wide - 0.3, 0, 0.26), look = turn - slack;
      return { x: p.x - off, z: 0, yaw: RIGHT - p.side * look, pitch: Math.atan2(TOP + 0.62 - (plan.FLOOR + plan.EYE), Math.hypot(off, plan.ROW)), zoom: 1 };
    }
    if (this.idea === 4) return { x: this.blocks.post.x, z: -plan.ROW + g.back, yaw: 0, pitch: g.tilt(), zoom: 1 };
    return { ...plan.standing(p, g.back), pitch: g.tilt(), zoom: 1 };
  }
  /** How far the view reaches to either side of its middle, in radians. */
  private halfWide(): number { return Math.atan(Math.tan(THREE.MathUtils.degToRad(this.g.baseFov / 2)) * this.g.camera.aspect); }

  private get view(): View { const g = this.g; return { x: g.x, z: g.z, yaw: g.yaw, pitch: g.pitch, zoom: g.zoom }; }
  private show(v: View): void {
    const g = this.g;
    g.x = v.x; g.z = v.z; g.yaw = v.yaw; g.pitch = v.pitch;
    if (g.zoom !== v.zoom) { g.zoom = g.zoomWant = v.zoom; g.lens(); }
  }
  private stand(i: number): void {
    const v = this.station(i);
    v.yaw = wrap(v.yaw); this.show(v); this.g.glide = undefined; this.g.pose(); this.g.owed = 4;
    this.stood = { x: v.x, z: v.z, yaw: v.yaw, piece: i };
    this.locate();
  }

  // ---------- the seven ----------

  private begin(m: Move, veiled = false): void {
    const g = this.g, end = m.to >= 0 ? this.station(m.to) : this.view;
    this.move = m; this.veiled = veiled; this.stood = undefined;
    if (!m.own) {
      // the hall makes the models ready where a glide leads, and counts the visitor as being on the way there
      g.glide = { pts: [[end.x, end.z]], at: [0], len: 0, t: 0, T: 1, yaw0: g.yaw, yaw1: g.yaw, pitch0: 0, pitch1: 0 };
      if (veiled) this.veil.u.k.value = 1;
      m.at(0); g.pose();
    }
    g.aimed = m.to; g.owed = 4;
  }
  private get pace(): number { return this.secs[this.idea]; }

  private cut(to: number): void { this.settle(); this.stand(to); this.begin({ to, T: 0, t: 0, at: () => undefined }); this.arrive(); }

  /** 0. The hall's own glide, at the pace asked for. */
  private today(to: number): void {
    const g = this.g;
    this.move = undefined;
    this.own.goPiece(plan.places[to].id);
    if (!g.glide) { this.stand(to); return; }
    g.glide.T *= this.pace / HALF_TURN;
    this.begin({ to, T: g.glide.T, t: 0, at: () => undefined, own: true });
  }

  /** 1. Along the row: a sidestep. At the end of a row a turn, and from one hall to the next a walk that looks where it goes. */
  private along(to: number): void {
    const from = this.view, end = this.station(to), way = soften(plan.route(from.x, from.z, end.x, end.z)), at = [0];
    for (let i = 1; i < way.length; i++) at.push(at[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]));
    const len = at[at.length - 1], turn = wrap(end.yaw - from.yaw), dx = end.x - from.x;
    const yaw1 = Math.abs(turn) < 0.6 ? from.yaw + turn : past(from.yaw, dx < -0.1 ? -RIGHT : RIGHT, end.yaw)[1];
    this.begin({ to, t: 0, T: this.pace * (usual(len, yaw1 - from.yaw) / ONE_ON), at: (t) => {
      const k = ease(t), s = k * len;
      let i = 1; while (i < at.length - 1 && at[i] < s) i++;
      const f = at[i] > at[i - 1] ? (s - at[i - 1]) / (at[i] - at[i - 1]) : 1;
      this.show({ ...mix(from, { ...end, yaw: yaw1 }, k), x: way[i - 1][0] + (way[i][0] - way[i - 1][0]) * f, z: way[i - 1][1] + (way[i][1] - way[i - 1][1]) * f });
    } });
  }

  /** 2. */
  private dissolve(to: number): void { this.fade(to, this.pace); }
  private fade(to: number, T: number): void {
    this.capture(); this.settle();
    if (this.idea === 4) { this.blocks.at = to; this.blocks.set('belt'); }
    const end = this.station(to);
    this.begin({ to, T, t: 0, at: (t) => { this.show(end); this.veil.u.k.value = 1 - soft(t); this.veil.u.by.value = 0; } }, true);
  }

  /** 3. */
  private aisle(to: number): void {
    const from = this.view, end = this.station(to), len = Math.hypot(end.x - from.x, end.z - from.z);
    end.yaw = from.yaw + wrap(end.yaw - from.yaw);
    this.begin({ to, t: 0, T: this.pace * Math.max(1, usual(len, 0) / ONE_ON), at: (t) => this.show(mix(from, end, ease(t))) });
  }

  /** 4. The row of blocks is moved on. Of a long jump only the ends are shown: the pieces left behind, and those that come. */
  private belt(to: number): void {
    const b = this.blocks, here = this.view, end = this.station(to);
    if (b.gap) { b.gap = undefined; b.at = this.move?.to ?? to; }
    const a = b.at, near = Math.round(a), way = to > a ? 1 : -1, off = Math.abs(to - near);
    let last = to;
    if (off > 3) {
      last = near + 3 * way;
      const by = to - last;
      b.gap = (i) => ((i - near) * way <= 1 ? i : (i - to) * way >= -1 ? i - by : NaN);
    }
    const steps = Math.min(3, Math.max(1, off));
    this.begin({ to, t: 0, T: this.pace * (1 + 0.25 * (steps - 1)), at: (t) => { const k = ease(t); this.show(mix(here, { ...end, yaw: here.yaw + wrap(end.yaw - here.yaw) }, k)); b.at = a + (last - a) * k; b.set('belt'); this.g.stands.stale = true; } });
  }

  /** 5. From the middle of the aisle, looking along the hall, both pieces are in view. */
  private wide(to: number): void {
    const from = this.view, end = this.station(to), fromX = plan.places[this.piece].x, dx = end.x - fromX, along = dx < -0.1 ? -1 : 1, tall = this.g.camera.aspect < 1;
    const half = THREE.MathUtils.degToRad(tall ? 50 : 32), reach = Math.tan(half) * this.g.camera.aspect;
    const off = clamp((plan.ROW + 0.7) / reach, 3.4, 7), zoom = Math.min(1, Math.tan(THREE.MathUtils.degToRad(this.g.baseFov / 2)) / Math.tan(half));
    const [mid, last] = past(from.yaw, along * RIGHT, end.yaw);
    const spot = (x: number): View => ({ x: clamp(x - along * off, 0.9, plan.LENGTH - 0.9), z: 0, yaw: mid, pitch: -0.03, zoom });
    // both in view from one spot, unless a hall or more lies between them
    const near = Math.abs(dx) < plan.PITCH * 2.5, one = spot(along > 0 ? Math.min(fromX, end.x) : Math.max(fromX, end.x)), two = near ? one : spot(end.x), stop = { ...end, yaw: last };
    const T = this.pace * (near ? 1 : clamp(usual(Math.abs(dx), 0) / ONE_ON, 1, 2));
    this.begin({ to, t: 0, T, at: (t) => {
      const u = ease(clamp(t / 0.52)), w = ease(clamp((t - 0.48) / 0.52)), m = near ? one : mix(one, two, ease(clamp((t - 0.2) / 0.6)));
      this.show(mix(mix(from, m, u), stop, w));
    } });
  }

  /**
   * 6. The next view fades in from the press on, and comes to rest from half a metre to the side, as if one had leant that way: from the right
   * for Next and from the left for Previous. The view that is left goes the same way at the same speed, so the two are one movement.
   */
  private lean(to: number): void {
    this.capture();
    const way = to >= this.piece ? 1 : -1, by = 0.5;
    this.settle();
    const end = this.station(to), metre = 1 / (2 * this.g.back * Math.tan(this.halfWide()));
    this.begin({ to, t: 0, T: this.pace, at: (t) => {
      const gone = 1 - (1 - t) ** 3, d = -by * way * (1 - gone);
      // how much of the width of the picture a metre is, at the distance of the piece
      this.veil.u.k.value = 1 - soft(clamp(t / 0.7)); this.veil.u.by.value = by * way * gone * metre;
      this.show({ ...end, x: end.x + Math.cos(end.yaw) * d, z: end.z - Math.sin(end.yaw) * d });
    } }, true);
  }

  // ---------- carrying it out ----------

  private advance(dt: number): boolean {
    const g = this.g, m = this.move;
    if (this.queue && !g.close) { const run = this.queue; this.queue = undefined; run(); return true; }
    if (!m) return this.own.advance(dt);
    // the visitor takes over, by a drag or a key: what is under way ends, and they go on from where they are
    if (g.keys.size || g.held.go || g.held.turn || !g.glide) {
      const end = this.station(m.to);
      this.settle(); g.glide = undefined;
      if (Math.hypot(g.x - end.x, g.z - end.z) < 0.3) this.stood = { x: end.x, z: end.z, yaw: end.yaw, piece: m.to };
      this.locate();
      return this.own.advance(dt);
    }
    m.t = Math.min(m.T, m.t + dt);
    if (m.own) { this.own.advance(dt); if (!g.glide) this.arrive(); return true; }
    m.at(m.T > 0 ? m.t / m.T : 1);
    g.pose();
    if (m.t >= m.T) this.arrive();
    return true;
  }

  /** Let go of what is under way. A row of blocks that moves goes to where it was going. */
  private settle(): void {
    const m = this.move, b = this.blocks;
    if (!m) return;
    this.move = undefined; this.veiled = false;
    if (b.order === 'belt') { b.gap = undefined; b.at = m.to; b.set('belt'); }
    // a wider lens goes back by itself
    this.g.zoomWant = 1;
  }

  private arrive(): void {
    const m = this.move!, took = { idea: this.idea, to: m.to, ms: performance.now() - this.started, frames: this.frames, planned: m.T };
    this.settle(); this.stand(m.to);
    this.frames = [];
    if (!m.quiet) this.onArrive(took);
  }

  /** Which piece the visitor stands in front of: by the place they were put in, and after that by the hall's own rule. */
  private locate(): void {
    const g = this.g, s = this.stood;
    if (this.move && !this.move.own) return;
    if (s && Math.hypot(g.x - s.x, g.z - s.z) < 0.3 && Math.abs(wrap(g.yaw - s.yaw)) < 0.7) {
      const piece = plan.places[s.piece].id, hall = asBuilt[s.piece].hall;
      if (g.here.piece !== piece || g.here.hall !== hall) { g.here = { hall, piece }; g.o.onWhere(g.here); }
      return;
    }
    this.own.locate();
  }

  // ---------- one view over another ----------

  /** Keep the view as it is now, as a picture. */
  private capture(): void {
    this.veil.u.by.value = 0;
    if (this.dry) return;
    const g = this.g, size = g.renderer.getDrawingBufferSize(new THREE.Vector2());
    g.camera.updateMatrixWorld();
    g.eyeful(g.seer);
    if (!this.kept || this.kept.image.width !== size.x || this.kept.image.height !== size.y) { this.kept?.dispose(); this.kept = new THREE.FramebufferTexture(size.x, size.y); }
    g.renderer.copyFramebufferToTexture(this.kept);
    this.veil.u.t.value = this.kept;
  }
  private cover(): void {
    if (!this.veiled || this.veil.u.k.value <= 0) return;
    const r = this.g.renderer, was = r.autoClear;
    r.autoClear = false; r.render(this.veil.scene, this.veil.cam); r.autoClear = was;
  }
  get veilK(): number { return this.veiled ? this.veil.u.k.value : 0; }
  /** Seconds into the movement, for those who measure. */
  get clock(): number { return this.move?.t ?? 0; }
}

/** Round the corners of a way, as the hall does for its own glides (gallery.ts). */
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
