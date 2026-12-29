import { Daylight, theSky } from '../daylight';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Anaglyph } from './anaglyph';
import { render, type Engine } from './engine';
import { THREE, ownLamps, type Built } from './kit';
import { Look } from './look';
import { seat, shed } from './pool';
import { rehearse } from './rehearse';
import { OUTSIDE, buildRoom, type Room } from './room';

/** The moment of a piece's own time that its still picture shows. */
const POSE = 2.8;

/**
 * One stand in one room: see room.ts. How the piece on it is turned and looked at is in look.ts.
 * The light is the room's own daylight. Switch it off and it is night: only the moon, the town and what the piece emits.
 *
 * On the site it draws with the engine that the walk draws with too (engine.ts). For still pictures it is given a
 * canvas of its own.
 */
export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly look: Look;
  private canvas: HTMLCanvasElement;
  private engine?: Engine;
  private scene = new THREE.Scene();
  private glow = new THREE.PointLight(0xffffff, 0, 9, 1.4);
  /** Always in the scene, always off: takes the place of a piece's own lamp when it has none, so that the count of lamps in the scene, and so the code compiled for every surface in it, never changes from one piece to the next. */
  private spare = new THREE.PointLight(0xffffff, 0, 1, 1);
  private room: Room;
  private pmrem: THREE.PMREMGenerator;
  private around?: THREE.WebGLRenderTarget;
  private piece?: Built;
  private pieceId = '';
  /** The sky over the museum. A stage that only makes still pictures has one of its own, to have by day or by night as it needs. */
  private daylight: Daylight;
  private hour = -1;
  /** The piece's own time in seconds. It stands still while the stage is paused. */
  private clock = 0;
  private last = performance.now();
  private raf = 0;
  private running = false;
  /** Frames still owed while paused: nothing is drawn once the picture has stopped changing. */
  private owed = 3;
  private beat = 0;
  private ro?: ResizeObserver;
  /** The room carried on past the frame: a small second picture for a canvas that lies behind the page. See beyond(). */
  private outer?: CanvasRenderingContext2D;
  private wide = new THREE.PerspectiveCamera();
  private outerBeat = 0;
  private shadeBeat = 0;
  /** Pictures for which the shadows are drawn whatever happens: after a new piece, and while things are still arriving. */
  private fresh = 8;
  private still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** Motion that starts by itself can be stopped. A visitor who asked for less motion starts with it stopped. */
  private paused = this.still;
  /** Set while the picture is drawn for red and cyan glasses. */
  private stereo?: Anaglyph;
  /** Pixels of the picture to one of the page, and whether this is a phone or a tablet, where a costly piece gets fewer. */
  private ratio = 1;
  private sparing = false;
  /** How much smaller than asked the picture is drawn, when the device cannot keep up, and for how many pictures it has not. */
  private thrift = 1;
  private slow = 0;

  constructor(on: Engine | HTMLCanvasElement) {
    const shared = on instanceof HTMLCanvasElement ? undefined : on;
    this.engine = shared;
    this.canvas = shared ? shared.canvas : on as HTMLCanvasElement;
    this.renderer = shared ? shared.renderer : render(this.canvas, true);
    this.daylight = shared ? theSky : new Daylight();
    this.ratio = shared ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    this.sparing = !!shared && matchMedia('(pointer: coarse)').matches;

    this.pmrem = new THREE.PMREMGenerator(this.renderer);

    this.scene.add(this.glow);
    this.scene.add(this.spare);
    this.scene.background = new THREE.Color(OUTSIDE);
    this.room = buildRoom();
    this.scene.add(this.room.group);
    this.room.hall('#586067');
    this.surround();
    this.look = new Look(this.room, shared && this.canvas);
    this.look.onMove = () => { this.owed = 3; };

    if (shared) this.ro = new ResizeObserver(() => this.resize());
    // the landscape arrives a moment after the room: a paused stage still has to draw it coming in
    void this.room.ready?.then(() => { this.owed = 70; });
  }

  /** Come up in this box: the canvas goes into it, and the engine is this stage's until someone else takes it. */
  attach(into: HTMLElement): void {
    this.engine?.use(this, 'gl');
    into.append(this.canvas);
    this.look.listen(true);
    this.ro?.disconnect();
    this.ro?.observe(into);
    this.sharpen(); this.resize();
  }
  /** Leave the canvas to someone else. The piece goes back to where the hall can find it. */
  rest(): void {
    this.stop();
    this.ro?.disconnect();
    this.look.listen(false); this.look.onTouch = undefined;
    this.outer = undefined;
    this.setStereo(false);
    this.clear();
    this.canvas.remove();
  }

  get inDark(): Built['inDark'] | undefined { return this.piece?.inDark; }
  get surface(): HTMLCanvasElement | undefined { return this.piece?.surface; }
  get isStereo(): boolean { return !!this.stereo; }
  /** Draw for red and cyan glasses, or go back to the plain picture. */
  setStereo(on: boolean): void {
    if (on && !this.stereo) this.stereo = new Anaglyph(this.renderer, !matchMedia('(pointer: coarse)').matches);
    if (!on) { this.stereo?.dispose(); this.stereo = undefined; }
    this.owed = 3;
  }
  get isPaused(): boolean { return this.paused; }
  setPaused(paused: boolean): void { this.paused = paused; this.owed = 3; }
  /** Have the shaders built off the main thread where the browser can, and draw each surface once out of sight, so the first frame does not stall the page. */
  async warm(): Promise<void> {
    try { await this.renderer.compileAsync(this.scene, this.look.camera); await rehearse(this.renderer, this.scene); } catch { /* the first frame builds them instead */ }
  }
  /** Kept when the room has everything it shows. Still pictures wait for it. */
  get ready(): Promise<void> { return this.room.ready ?? Promise.resolve(); }
  settle(): void { this.room.settle?.(); }
  /** Resolves when the view from the windows is there as well, so that nothing of the picture comes up later than the rest. On a slow line it is not waited for for ever. */
  async whole(): Promise<void> {
    await Promise.race([this.ready.then(() => this.settle()).catch(() => undefined), new Promise((r) => setTimeout(r, 6000))]);
  }

  /** What glass and metal on the stand reflect: the room itself where it can say, a plain studio where it cannot. */
  private surround(): void {
    // above and in front by default, so that its mirror image never lands in a screen someone is looking at
    this.glow.position.set(...(this.room.glow?.at ?? [0, 2.5, 1.0]));
    this.around?.dispose();
    this.around = this.pmrem.fromScene(this.room.surroundings ?? new RoomEnvironment(), 0.035);
    this.scene.environment = this.around.texture;
  }

  /** The graphics card was away and has come back: what it had drawn for itself is drawn again. */
  restored(): void { this.pmrem = new THREE.PMREMGenerator(this.renderer); this.around = undefined; this.surround(); this.fresh = 8; this.owed = 8; }

  resize(w?: number, h?: number): void {
    const el = this.canvas.parentElement ?? this.canvas;
    const W = w ?? Math.max(1, el.clientWidth), H = h ?? Math.max(1, el.clientHeight);
    // a new drawing buffer is costly: only ask for one when the size has changed
    const now = this.renderer.getSize(new THREE.Vector2());
    if (now.x !== W || now.y !== H) this.renderer.setSize(W, H, false);
    this.owed = 3;
    this.look.shape(W / H);
  }

  /** Pixels asked for by the piece on the stand, before any thrift. */
  private wanted = 1;
  private sharpen(): void {
    const ratio = Math.max(Math.min(1, this.wanted), this.wanted * this.thrift);
    if (this.renderer.getPixelRatio() !== ratio) { this.renderer.setPixelRatio(ratio); this.owed = 3; }
  }
  /** Pictures that come too slowly for a while are drawn with fewer pixels, as in the walk. `gap` is the time since the one before, in milliseconds. */
  private economise(gap: number): void {
    if (gap > 400) return;   // the page was away, or a model was being made
    this.slow = gap > 36 ? this.slow + 1 : 0;
    if (this.slow > 24 && this.thrift > 0.6) { this.thrift *= 0.82; this.slow = 0; this.sharpen(); }
  }

  /** Put a piece on the plinth in front of its hall colour. `make` is asked only if it has not been made already. */
  setPiece(id: string, make: () => Built, hallColour: string, hallNo?: number): void {
    this.clear();
    const gallery = this.engine?.gallery, made = this.engine?.pool.take(id) ?? gallery?.stands.give(id), b = made?.built ?? make();
    seat(b);
    this.spare.visible = ownLamps(b.root) === 0;
    this.fresh = 8;
    // another piece may be a lighter one: try it a step finer than the last one ended
    this.wanted = this.sparing ? Math.max(1, this.ratio * (b.thrift ?? 1)) : this.ratio; this.thrift = Math.min(1, this.thrift / 0.82); this.slow = 0;
    this.sharpen();
    this.scene.add(b.root);
    this.piece = b; this.pieceId = id;
    this.room.hall(hallColour, hallNo);
    this.glow.color.set(b.glow ?? 0x000000);
    // a piece begins a few seconds into its cycle, at the moment its still picture was taken: at zero many have nothing lit yet
    this.clock = made?.t ?? POSE;
    this.look.clock = this.clock;
    this.look.take(b);
  }

  private clear(): void {
    const p = this.piece;
    if (!p) return;
    this.scene.remove(p.root);
    if (this.engine) this.engine.pool.put(this.pieceId, p, this.clock); else shed(p.root);
    this.piece = undefined;
    this.look.take(undefined);
  }

  /** Full view hands every gesture to the stage. Inline, vertical swipes belong to the page. */
  setFree(free: boolean): void { this.canvas.style.touchAction = free ? 'none' : 'pan-y'; }

  /** Day or night at once, on a stage that has a sky of its own. */
  setLights(on: boolean): void { this.daylight.set(on, true); this.owed = 3; }

  /**
   * Carry the room on past the frame. The canvas given lies behind the page, around the stage. Each frame it is
   * drawn the room as the same eye sees it through a wider lens, off its centre, whose middle is exactly the picture
   * in the frame: so the piece keeps its place and shape, and the hall goes on outside it. Pass nothing to stop.
   */
  beyond(canvas?: HTMLCanvasElement): void {
    this.outer = canvas?.getContext('2d') ?? undefined;
    this.owed = 3;
  }
  private drawBeyond(): void {
    const out = this.outer!, oc = out.canvas, box = this.canvas.getBoundingClientRect(), all = oc.getBoundingClientRect();
    if (box.width < 2 || all.width < 2 || !oc.isConnected) return;
    const cam = this.look.camera, wide = this.wide, near = cam.near;
    const top = near * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) / cam.zoom, right = top * cam.aspect;
    // how much of the near plane one pixel of the page covers: the frame fixes it, the outer canvas only adds pixels
    const perX = 2 * right / box.width, perY = 2 * top / box.height;
    cam.updateMatrixWorld();
    wide.position.copy(cam.position); wide.quaternion.copy(cam.quaternion); wide.near = near; wide.far = cam.far;
    wide.updateMatrixWorld();
    wide.projectionMatrix.makePerspective(-right - (box.left - all.left) * perX, right + (all.right - box.right) * perX, top + (box.top - all.top) * perY, -top - (all.bottom - box.bottom) * perY, near, cam.far);
    wide.projectionMatrixInverse.copy(wide.projectionMatrix).invert();
    // drawn small into a corner of the stage's own canvas, copied out, and then painted over by the frame itself:
    // one renderer, and the same light and tone as the picture in the frame
    const r = this.renderer, buf = r.getDrawingBufferSize(new THREE.Vector2()), pr = r.getPixelRatio();
    const w = Math.min(oc.width, buf.x), h = Math.min(oc.height, buf.y);
    r.setViewport(0, 0, w / pr, h / pr); r.setScissor(0, 0, w / pr, h / pr); r.setScissorTest(true);
    // only the room: the piece is in the frame, and out here, faint and out of focus, it would cost more than it
    // shows. The floor keeps the reflection it was given for the frame, and the shadows are not worked out again.
    const root = this.piece?.root, shown = root?.visible ?? false, auto = r.shadowMap.autoUpdate;
    if (root) root.visible = false;
    r.shadowMap.autoUpdate = false;
    r.render(this.scene, wide);
    r.shadowMap.autoUpdate = auto;
    if (root) root.visible = shown;
    out.drawImage(this.canvas, 0, buf.y - h, w, h, 0, 0, oc.width, oc.height);
    r.setScissorTest(false); r.setViewport(0, 0, buf.x / pr, buf.y / pr);
  }

  /** Advance and draw one frame. `at` pins the piece's clock, for still pictures. */
  step(at?: number): void {
    const now = performance.now(), live = at === undefined;
    const gap = now - this.last, dt = live ? Math.min(0.1, gap / 1000) : 0;
    if (!this.paused) this.clock += dt;
    this.last = now;
    if (this.daylight === theSky) this.daylight.tick(now);
    const turning = this.daylight.changes !== this.hour, sky = this.daylight.sky, L = sky.L;
    this.hour = this.daylight.changes;
    const moved = this.look.step(this.clock, this.paused || !live), camera = this.look.camera;
    // paused, with the camera at rest and the light settled, there is nothing new to draw: spare the battery,
    // and look again a few times a second in case a texture has arrived since
    if (live && this.paused && !moved && !turning && --this.owed < 0 && ++this.beat % 20) return;
    // the shadows of a piece that moves are drawn for every other picture, and for each one while the sun is moving
    if (!live || turning || this.fresh > 0 || ++this.shadeBeat % 2 === 0) { this.renderer.shadowMap.needsUpdate = true; if (this.fresh > 0) this.fresh--; }
    this.room.light(sky, this.scene, this.paused ? 0 : dt);
    this.room.seenFrom?.(camera);
    this.glow.intensity = this.piece?.glow ? (1 - L) * 9 * (this.room.glow?.gain ?? 1) : 0;
    (this.scene.background as THREE.Color).set(OUTSIDE).multiplyScalar(0.02 + 0.98 * L);
    this.piece?.update?.({ t: at ?? this.clock, lights: L, camera, view: this.look.inView ?? undefined });
    if (this.stereo) {
      // whatever is being looked at sits on the glass of the screen: the room falls away behind it
      const focus = camera.position.distanceTo(this.look.target);
      this.stereo.render(this.scene, camera, focus, (eye) => this.room.prepare?.(this.renderer, this.scene, eye));
      return;
    }
    // the room behind the page is drawn every other frame: it is out of focus, and nobody reads motion from it
    if (this.outer && live && ++this.outerBeat % 2 === 0) this.drawBeyond();
    if (live && this.running) this.economise(gap);
    this.room.prepare?.(this.renderer, this.scene, camera, live && !turning);
    this.renderer.render(this.scene, camera);
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now(); this.owed = 3;
    const loop = () => { if (!this.running) return; this.raf = requestAnimationFrame(loop); this.step(); };
    loop();
  }
  stop(): void { this.running = false; cancelAnimationFrame(this.raf); }

  /** A still picture of what is on the plinth. */
  snapshot(): string {
    this.step(2.6); this.step(POSE);
    return this.canvas.toDataURL('image/webp', 0.86);
  }
}
