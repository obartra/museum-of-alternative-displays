import { deep } from '../plinths';
import { THREE, ownLamps, type Built } from '../kit';
import { fetchRest, makerNow, makerOf } from '../roster';
import { seat, shed, type Made, type Pool } from '../pool';
import { compiled, handedOver } from '../card';
import { aside } from '../swift';
import { shared, surface } from '../picture';
import { rehearse } from '../rehearse';
import { BEYOND } from '../lens';
import { compileShadows } from '../shadows';
import { TOP, contact, fairFaced, lettering, once, sheet, stones, wear } from '../room';
import { BLOCK, EYE, FLOOR, HALF, places, type Place } from './plan';
import { cutout, near as nearby, reliefFile, sheetOf } from './early';
import { BESIDE, FIGURES, H, MOST, SMALL, boarded, clockOf, lay, point, signs, strips, timeNow } from './clocks';
import type { Clock } from '../../clock/lay';
import { RELIEF, eyeOf, plain, reliefs, type Relief } from './relief';
import { glows } from './glows';
import { beginsAt } from './moments';
import type { Sign } from './hall';

/**
 * The blocks and what stands on them. A phone could not run every model at once, and nobody can look
 * at all of them at once. So each block carries a still picture of its piece, cut out and stood upright, which
 * turns to face the visitor. Only the few pieces nearest the visitor are the real models, running.
 * A picture taken from the front would be wrong for someone coming down the hall, who sees every piece ahead
 * from well round its side. So each piece has three pictures, and the one nearest the visitor's angle is shown.
 */

/** The upright rectangle over a block that a cut-out covers, and how far in front of the block it was taken from. */
export const CARD = { w: 2.6, h: 1.95, y0: TOP - 0.1, back: 9 };
/** The same for one piece: what is small has a small one, as fine as that of a large one. */
export const cardOf = (p: Place): typeof CARD => {
  // the eye looks down on the block, and so its front edge is lower in the picture than its middle
  const far = Math.max(p.plinth.w, deep(p.plinth)) / 2, low = 0.05 * p.plinth.card + (Math.max(0, EYE - p.plinth.h) * far) / (CARD.back - far), k = p.plinth.card * 1.03 + low / CARD.h;
  return { w: CARD.w * k, h: CARD.h * k, y0: TOP + p.rise - low, back: CARD.back };
};
/**
 * The sides a piece is photographed from, as turns about the upright away from straight in front of it:
 * straight on, and from 72 degrees round to either side, which is how a piece further down the hall is seen.
 */
export const VIEWS = [0, 72, -72].map((deg) => (deg * Math.PI) / 180);
/** Between which angles one picture gives way to the next. */
const TURNING = [(48 * Math.PI) / 180, (60 * Math.PI) / 180];
/** How the small pictures of every piece are laid out in the one sheet used for those far away: once for each side, one set under another. */
export const SHEET = { cols: 5, rows: Math.ceil(places.length / 5) };
/**
 * Where the pictures are kept: one file a piece for day and for night, and the sheet of small ones.
 * In a piece's own file the three sides are one under another. Every picture is twice as wide as it is: colour, then cover.
 */
export { cutout, sheetOf };

/** Flat rectangles gathered into one mesh, each with its own corner of one picture. */
class Quads {
  private pos: number[] = []; private nor: number[] = []; private uv: number[] = []; private idx: number[] = [];
  /** A rectangle `w` by `h` centred at `at`, turned by `ry` about the upright, showing the part of the picture from (u0, v0) to (u1, v1). */
  add(at: THREE.Vector3, ry: number, w: number, h: number, u0: number, v0: number, u1: number, v1: number): void {
    const n = this.pos.length / 3, cx = Math.cos(ry), sx = Math.sin(ry);
    for (const [a, b, u, v] of [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, 1, u0, v1]]) {
      this.pos.push(at.x + (a * w * cx) / 2, at.y + (b * h) / 2, at.z - (a * w * sx) / 2);
      this.nor.push(sx, 0, cx); this.uv.push(u, v);
    }
    this.idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  /** How many there are. */
  get count(): number { return this.idx.length / 6; }
  mesh(mat: THREE.Material): THREE.Mesh {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.setIndex(this.idx);
    return new THREE.Mesh(g, mat);
  }
}

/** The largest parts of a model that have no lamp in them. */
function unlit(o: THREE.Object3D): THREE.Object3D[] {
  let lamp = false; o.traverse((c) => { lamp ||= !!(c as THREE.Light).isLight; });
  return lamp ? o.children.flatMap(unlit) : [o];
}

/**
 * A cut-out is two pictures side by side: the piece as it shows against black, and beside it how much of
 * what is behind it the piece hides. Kept apart like this, a glow can add its light to the hall and hide nothing.
 */
const FRAG = /* glsl */ `
  uniform sampler2D tDay, tNight; uniform vec4 cDay, cNight, cDay2, cNight2, sDay, sNight; uniform float uL, uShow, uMix; varying vec2 vUv; varying float vSide, vFar, vOver; varying vec3 vPane; uniform float uPlain; uniform vec4 uCard, uGlass; uniform vec3 uAt[2], uRight[2], uAhead[2], uGlassTo;
  ${FIGURES}
  // the colour of one picture, and in the fourth place how much it hides
  // What lies far behind a glass is hidden in the photograph by the thing that is seen in it, but not at the rim: the middle has what is there at the rim
  const float uRoom = 0.0;
  ${BEYOND}
  vec2 place(vec3 on, int s) { vec3 p = uGlass.xyz + on * uGlass.w - uAt[s]; float k = uCard.w / dot(p, uAhead[s]); return vec2(dot(p, uRight[s]) * k / uCard.x + 0.5, (p.y * k - uCard.z) / uCard.y); }
  vec4 plainly(sampler2D t, vec4 c, vec2 uv) { vec2 a = c.xy + uv * c.zw; float b = 0.5 * log2(float(textureSize(t, 0).x) * c.z) - 1.5; return vec4(textureLod(t, a, b).rgb, textureLod(t, a + vec2(c.z, 0.0), b).g); }
  vec4 look(sampler2D t, vec4 c) {
    if (vFar > 0.5) {
      // above as in the lens itself, and below it what the photograph has at the lower rim
      int s = vSide < 0.5 ? 0 : 1; vec3 up = normalize(vec3(0.0, 1.0, 0.0) - uGlassTo * uGlassTo.y);
      return mix(plainly(t, c, place(up * -0.84, s)), vec4(sRGBTransferEOTF(vec4(beyond(uGlass.xyz + vPane * uGlass.w, normalize(normalize(uGlass.xyz + vPane * uGlass.w - cameraPosition) - 0.3 * vPane)), 1.0)).rgb, 1.0), smoothstep(-0.2, 0.1, dot(vPane, up)));
    }
    vec2 a = c.xy + vUv * c.zw; return vec4(texture2D(t, a).rgb, texture2D(t, a + vec2(c.z, 0.0)).g);
  }
  // from in front, or from round the side
  vec4 seen(sampler2D t, vec4 c, vec4 c2, vec4 s, int ink) {
    return vSide < 0.5 ? (uFigures + uHands > 0 && vFar < 0.5 ? timed(t, c, s, 0, ink) : look(t, c)) : (uFigures2 + uHands2 > 0 && vFar < 0.5 ? timed(t, c2, s, 1, ink) : look(t, c2));
  }
  void main() {
    float round_ = length(vPane); if (round_ > 0.995) discard;
    vec4 px;
    if (uL >= 1.0) px = seen(tDay, cDay, cDay2, sDay, 0);
    else if (uL <= 0.0) px = seen(tNight, cNight, cNight2, sNight, 2);
    else px = mix(seen(tNight, cNight, cNight2, sNight, 2), seen(tDay, cDay, cDay2, sDay, 0), uL);
    if (max(px.a, max(px.r, max(px.g, px.b))) < 0.015) discard;
    // how much is hidden was measured as the screen shows it, and is laid on as the screen shows it
    px.a = sRGBTransferOETF(vec4(px.a)).r;
    gl_FragColor = px * uShow * (vOver > 0.5 ? uMix : uPlain > 0.5 ? 1.0 - uMix : 1.0);
    #include <colorspace_fragment>
  }`;

type Cell = THREE.Vector4;
interface Stand {
  place: Place;
  /** Where the model goes: the middle of the block, turned to face the aisle. */
  anchor: THREE.Group;
  card: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  /** The shape its pictures lie on, and the flat card that does for it at the far end of the hall. */
  relief: Relief; flat: Relief;
  /** The same cut-out, turned to the sun and seen by nothing but the shadow map. */
  shade: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  /** Its number in the collection, which is its place in the sheet of small pictures. */
  no: number;
  near: { day?: THREE.Texture; night?: THREE.Texture; asked: { day?: boolean; night?: boolean } };
  /** Whether the picture now shown for day, and for night, is the piece's own file or a corner of the sheet. */
  own: { day: boolean; night: boolean };
  built?: Built;
  /** The time and the sides its picture has the figures for. */
  told?: string;
  /** The minute its model has come to rest at, while time stands still. */
  rests?: string;
  /** Its swarms that have had no colours of their own so far. */
  plain?: THREE.InstancedMesh[];
  /** The model is being made, is on its block, or is on its way out. */
  state: 'still' | 'making' | 'live' | 'leaving';
  /** 1 shows the picture, 0 the model. */
  fade: number;
  born: number;
  dist: number;
  /** Its model could not be had: not before this moment is it tried again. Until then its picture stands there. */
  again: number;
  /** Out of the way of someone looking closely at the piece next to it. */
  aside: boolean;
}

export interface Viewer {
  /** Where the visitor's eye is. */
  eye: THREE.Vector3;
  /** Where the visitor is, or is on the way to: models are made ready there. */
  focus: { x: number; z: number };
  /** The pieces that have to be models before any other, first things first: the one the visitor stands or will stand in front of, and the one a step on leads to. */
  first: string[];
  /** No models for now: the hall itself comes first. */
  hold: boolean;
  /** Daylight now, 0 to 1, and where the switch stands. */
  L: number;
  day: boolean;
  /** Seconds of the pieces' own time, which stands still when paused. */
  clock: number;
  /** It stands still while somebody looks: paused, or for whoever asked for no movement. */
  calm?: boolean;
  camera: THREE.Camera;
  /** The piece being looked at up close, and the place it is being looked at from. */
  close?: { id: string; view?: string };
}

export interface StandsOptions {
  lite: boolean;
  /** How many models may run at once. */
  cap: number;
  names: Record<string, string>;
  /** Under the name on each plate: who made the piece and when. A piece without one has a plate of the old height's worth of name. */
  makers?: Record<string, string>;
  signs: Sign[];
  display: string;
  /** The face for running text. */
  text?: string;
  sunward: THREE.Vector3;
  /** Day or night to begin with: only the pictures of that light are fetched, until the switch is thrown. */
  day: boolean;
}

/** The face of a block, as in the single room: cast concrete. */
export const concrete = () => once('fair', () => fairFaced(21, BLOCK, TOP - 0.03 - FLOOR));

/** The corners of a relief are not where three.js thinks: say how much room it takes. */
const round = (r: Relief, size: typeof CARD) => { r.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 0.75 * Math.hypot(size.w, size.h)); };

/** Let go of a picture, on the graphics card and beside it. */
const drop = (t?: THREE.Texture) => { t?.dispose(); (t?.image as Partial<ImageBitmap> | undefined)?.close?.(); };

export class Stands {
  readonly group = new THREE.Group();
  /** Where each running model stands. Kept apart from the blocks, so one can be shown without them. */
  readonly models = new THREE.Group();
  private stands: Stand[];
  private byId = new Map<string, Stand>();
  private uL = { value: 1 };
  private far: { day?: THREE.Texture; night?: THREE.Texture } = {};
  private blank: THREE.Texture;
  /** At night, the pools of their own colour that glowing pieces throw on the floor in front of them. */
  private pools?: THREE.InstancedMesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private since = 1;
  private busy = false;
  private gone = false;
  private lastDay: boolean;
  /** Seconds since the light last changed. The hall opens in a light that has long settled. */
  private settled = 2;
  /** Set when shadows have to be worked out again. */
  stale = true;
  /** Set when something has arrived that changes the picture. */
  fresh = true;

  /** Two lamps that are always in the scene, and off unless a live piece brings its own: what a piece that lights itself adds, one of these gives up in turn. */
  private spare = [0, 1].map(() => { const l = new THREE.PointLight(0xffffff, 0, 1, 1); return l; });

  constructor(private renderer: THREE.WebGLRenderer, private scene: THREE.Scene, private camera: THREE.Camera, private pool: Pool, private o: StandsOptions) {
    this.lastDay = o.day;
    this.spare.forEach((l) => this.scene.add(l));
    const n = places.length;
    const m4 = new THREE.Matrix4(), as = new THREE.Vector3(), at = new THREE.Vector3();
    const UPRIGHT = new THREE.Vector3(0, 1, 0), flat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);

    // the blocks, as in the single room: cast concrete, and a steel plate floating a finger's width above. A piece with a room of its own has none
    const blocks = places.filter((p) => !p.room);
    const cast = concrete();
    // Each as large as its piece asks for, and all of them one shape
    const shape = stones(blocks.map((p) => ({ x: p.x, z: p.z, turn: p.side < 0 ? 0 : Math.PI, w: p.plinth.w, d: p.plinth.d, h: p.plinth.h })));
    const many = (geo: THREE.BufferGeometry, mat: THREE.Material, shadows = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = shadows; m.frustumCulled = false; this.group.add(m); };
    many(shape.cast, wear(cast, [1, 1], [1, 1], { bump: 0.9, rough: 0.82 }));
    many(shape.gap, new THREE.MeshStandardMaterial({ color: 0x060606, roughness: 1 }), false);
    many(shape.steel, new THREE.MeshStandardMaterial({ color: 0x2a2e32, roughness: 0.4, metalness: 0.55 }));
    // the darkening of the floor where a block meets it
    const patch = contact(3.2, 3.2, 0, 0, 0.42), under = new THREE.InstancedMesh(patch.geometry, patch.material, blocks.length);
    blocks.forEach((p, i) => under.setMatrixAt(i, m4.compose(at.set(p.x, FLOOR + 0.0015, p.z), flat, as.set(p.plinth.w / BLOCK, deep(p.plinth) / BLOCK, 1))));
    under.instanceMatrix.needsUpdate = true; under.frustumCulled = false;
    this.group.add(under);

    // cast into each block, the number of its hall; fixed to it, a small enamel plate with the name of the piece
    const [nc, nx] = sheet(256 * o.signs.length, 320);
    o.signs.forEach((s, i) => {
      nx.font = `700 300px ${o.display}`; nx.textAlign = 'center'; nx.textBaseline = 'alphabetic';
      // the sun is to the left: the left wall of the cut is in shade, the right one catches the light
      nx.fillStyle = 'rgba(255,255,255,.5)'; nx.fillText(String(s.no), i * 256 + 130.5, 262);
      nx.fillStyle = 'rgba(40,42,44,.62)'; nx.fillText(String(s.no), i * 256 + 126, 260);
      nx.fillStyle = 'rgba(118,120,118,.9)'; nx.fillText(String(s.no), i * 256 + 128, 261);
    });
    const cut = new THREE.CanvasTexture(nc); cut.colorSpace = THREE.SRGBColorSpace; cut.anisotropy = 4;
    const numerals = new Quads(), labels = new Quads();
    const COLS = 4, ROWS = Math.ceil(n / COLS), CW = o.lite ? 256 : 512, CH = o.lite ? 76 : 152, [lc, lx] = sheet(COLS * CW, ROWS * CH), PLATE = 0.94 * (CH / CW);
    const face = new THREE.Vector3();
    places.forEach((p, i) => {
      const s = o.signs[p.hall - 1], turn = p.side < 0 ? 0 : Math.PI, u = (p.hall - 1) / o.signs.length;
      // that of a room hangs on the wall beside the way in, to the left of whoever comes, at the height of the eyes. To the right are the portraits
      if (p.room) labels.add(face.set(p.x + p.room.gate / 2 + 0.72, FLOOR + 1.55, HALF - 0.012), Math.PI, 0.94, PLATE, (i % COLS) / COLS, 1 - (Math.floor(i / COLS) + 1) / ROWS, ((i % COLS) + 1) / COLS, 1 - Math.floor(i / COLS) / ROWS);
      // on the face towards the aisle and on the one behind, as the single room has them
      else for (const [f, ry] of [[1, 0], [-1, Math.PI]] as const) {
        if (f < 0 && p.plinth.h < 0.6) continue;
        const { number: a, plate: b } = lettering(p.plinth.w, p.plinth.h, deep(p.plinth));
        if (a.k) numerals.add(face.set(f * a.x, FLOOR + a.y, f * (deep(p.plinth) / 2 + 0.0004)).applyAxisAngle(UPRIGHT, turn).add(at.set(p.x, 0, p.z)), ry + turn, 0.36 * a.k, 0.45 * a.k, u, 0, u + 1 / o.signs.length, 1);
        // that of a low plinth stands on a board of its own, which would be left there empty: its name stays, cut or not
        if (f === 1 && p.plinth.h >= 0.6) this.plateAt.set(p.id, [labels.count, a.k ? numerals.count - 1 : -1]);
        labels.add(face.set(f * b.x, FLOOR + b.y, f * b.z).applyAxisAngle(UPRIGHT, turn).add(at.set(p.x, 0, p.z)), ry + turn, 0.94 * b.k, PLATE * b.k, (i % COLS) / COLS, 1 - (Math.floor(i / COLS) + 1) / ROWS, ((i % COLS) + 1) / COLS, 1 - Math.floor(i / COLS) / ROWS);
      }
      this.label(lx, (i % COLS) * CW, Math.floor(i / COLS) * CH, CW, CH, o.names[p.id] ?? p.id, s, o.makers?.[p.id]);
    });
    const cutMesh = numerals.mesh(new THREE.MeshStandardMaterial({ map: cut, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    cutMesh.receiveShadow = true;
    const names = new THREE.CanvasTexture(lc); names.colorSpace = THREE.SRGBColorSpace; names.anisotropy = 8;
    const nameMesh = labels.mesh(new THREE.MeshStandardMaterial({ map: names, roughness: 0.36, alphaTest: 0.5 }));
    nameMesh.receiveShadow = true;
    this.group.add(cutMesh, nameMesh); this.names = nameMesh; this.numbers = cutMesh;

    // the pictures: nothing to show until the sheet of small ones has come
    const [bc] = sheet(2, 2);
    this.blank = new THREE.CanvasTexture(bc);
    const plane = new THREE.PlaneGeometry(CARD.w, CARD.h), sunYaw = Math.atan2(o.sunward.x, o.sunward.z);
    const none = Array.from({ length: MOST }, () => new THREE.Vector4());
    const pair = () => [new THREE.Vector4(), new THREE.Vector4()], inks = (c?: Clock) => (c?.hands ? [...c.hands.ink.day, ...c.hands.ink.night] : [[], [], [], []]).map(([r = 0, g = 0, b = 0]) => new THREE.Vector3(r, g, b));
    this.stands = places.map((p, i) => {
      const anchor = new THREE.Group();
      anchor.position.set(p.x, p.rise, p.z); anchor.rotation.y = p.side < 0 ? 0 : Math.PI;
      this.models.add(anchor);
      const corner = () => ({ value: new THREE.Vector4(0, 0, 0.5, 1) }), some = () => ({ value: clockOf(p.id) ? Array.from({ length: MOST }, () => new THREE.Vector4()) : none });
      const two = () => [new THREE.Vector3(), new THREE.Vector3()], relief = plain(), size = cardOf(p), card = new THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>(relief.geometry, new THREE.ShaderMaterial({
        uniforms: { tDay: { value: this.blank }, tNight: { value: this.blank }, cDay: corner(), cNight: corner(), cDay2: corner(), cNight2: corner(), uMix: { value: 0 }, uL: this.uL, uShow: { value: 0 },
          uCard: { value: new THREE.Vector4(size.w, size.h, size.y0 - FLOOR - EYE, size.back) }, uSide: { value: 0 }, uNear: { value: 0 }, uPlain: { value: 1 }, uGlass: { value: new THREE.Vector4() }, uGlassTo: { value: new THREE.Vector3(0, 0, 1) }, uAt: { value: two() }, uRight: { value: two() }, uAhead: { value: two() },
          sDay: { value: new THREE.Vector4() }, sNight: { value: new THREE.Vector4() }, uFigures: { value: 0 }, uFigures2: { value: 0 }, uCover: { value: clockOf(p.id)?.cover ? 1 : 0 }, uTo: some(), uFrom: some(), uTo2: some(), uFrom2: some(),
          uHands: { value: 0 }, uHands2: { value: 0 }, uHand: { value: pair() }, uHand2: { value: pair() }, uWide: { value: new THREE.Vector2() }, uWide2: { value: new THREE.Vector2() }, uInk: { value: inks(clockOf(p.id)) },
          uPaint: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 0)) }, tSigns: { value: clockOf(p.id)?.sides[0]?.grid ? signs(this.told) : this.blank }, uGrid: { value: new THREE.Matrix3() }, uGrid2: { value: new THREE.Matrix3() }, uSign: { value: new THREE.Vector4() }, uSign2: { value: new THREE.Vector4() } },
        vertexShader: RELIEF, fragmentShader: FRAG, transparent: true, side: THREE.DoubleSide, forceSinglePass: true, premultipliedAlpha: true,
      }));
      card.position.set(p.x, size.y0 + size.h / 2, p.z); card.visible = false; round(relief, size);
      const u = card.material.uniforms; eyeOf(p, VIEWS[0], CARD.back, u.uAt.value[0], u.uRight.value[0], u.uAhead.value[0]);
      const shade = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ alphaMap: this.blank, colorWrite: false, depthWrite: false, alphaTest: 0.5, side: THREE.DoubleSide }));
      shade.position.copy(card.position); shade.scale.setScalar(size.w / CARD.w); shade.rotation.y = sunYaw; shade.castShadow = true; shade.visible = false;
      this.group.add(card, shade);
      const stand: Stand = { place: p, anchor, card, relief, flat: relief, shade, no: i, near: { asked: {} }, own: { day: false, night: false }, state: 'still', fade: 1, born: 0, dist: 0, again: 0, aside: false };
      this.byId.set(p.id, stand);
      return stand;
    });
    this.raise();

    // what the pieces that glow throw on the floor at night: a soft pool of their own colour in front of each, the whole length of the hall.
    // They are painted on the floor and are not lamps: a lamp is worked out for every surface in the building, and its glint slides about the polish
    const lit = places.filter((p) => glows[p.id] !== undefined);
    if (lit.length) {
      const [gc, gx] = sheet(128, 128), soft = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
      soft.addColorStop(0, 'rgba(255,255,255,1)'); soft.addColorStop(0.3, 'rgba(255,255,255,.5)'); soft.addColorStop(0.65, 'rgba(255,255,255,.12)'); soft.addColorStop(1, 'rgba(255,255,255,0)');
      gx.fillStyle = soft; gx.fillRect(0, 0, 128, 128);
      const pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(5.4, 4.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), lit.length);
      const tint = new THREE.Color();
      lit.forEach((p, i) => {
        // in front of the block, on its aisle side, or before the doorway of its room
        pools.setMatrixAt(i, m4.compose(at.set(p.x, FLOOR + 0.006, p.room ? HALF - 1.5 : p.z - p.side * (deep(p.plinth) / 2 + 0.75)), flat, as.setScalar(1)));
        pools.setColorAt(i, tint.setHex(glows[p.id]));
      });
      pools.instanceMatrix.needsUpdate = true; pools.instanceColor!.needsUpdate = true; pools.frustumCulled = false; pools.visible = false; pools.renderOrder = 1;
      this.pools = pools;
      this.group.add(pools);
    }
    this.sheet(o.day);
  }

  private names!: THREE.Mesh; private numbers!: THREE.Mesh; private plateAt = new Map<string, [number, number]>(); private corner_ = new THREE.Vector3();
  private bare: [string | undefined, string | undefined] = [undefined, undefined];
  /**
   * The name plates and the hall numbers of a plinth, front and back, as the near eye `cam` sees them. What the edge of the
   * picture would cut through goes, for as long as the visitor is up close (`stay`), and with no eye given all are there.
   */
  plates(id?: string, cam?: THREE.Camera, stay = true): void {
    const first = id === undefined ? undefined : this.plateAt.get(id);
    [this.names, this.numbers].forEach((m, kind) => {
      const from = first?.[kind] ?? -1, P = m.geometry.attributes.position;
      let cut = from >= 0 && !!cam && stay && this.bare[kind] === id;
      if (from >= 0 && cam && !cut) for (const q of [from, from + 1]) {
        let inside = 0;
        for (let i = 0; i < 4; i++) { const v = this.corner_.fromBufferAttribute(P, q * 4 + i).project(cam); if (v.z < 1 && Math.abs(v.x) < 0.98 && Math.abs(v.y) < 0.98) inside++; }
        cut ||= inside > 0 && inside < 4;
      }
      const bare = cut ? id : undefined;
      if (bare === this.bare[kind]) return;
      this.bare[kind] = bare;
      const all = m.geometry.index!, gone = bare ? [from, from + 1] : [];
      for (let i = 0; i < all.count; i++) { const q = Math.floor(i / 6); all.setX(i, gone.includes(q) ? 0 : q * 4 + [0, 1, 2, 0, 2, 3][i % 6]); }
      all.needsUpdate = true;
    });
  }

  /** One name plate, drawn into its corner of the sheet of plates. */
  private label(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, name: string, s: Sign, maker?: string): void {
    // the name has the upper two thirds of the plate, and the maker's line the rest
    const k = w / 512, text = name.toLocaleUpperCase(), mid = 112 * k / 2 + (maker ? -3 * k : (h - 112 * k) / 2);
    c.save(); c.translate(x, y);
    c.fillStyle = s.ground; c.beginPath(); c.roundRect(2 * k, 2 * k, w - 4 * k, h - 4 * k, 9 * k); c.fill();
    c.globalAlpha = 0.78; c.strokeStyle = s.ink; c.lineWidth = 2.5 * k; c.beginPath(); c.roundRect(9 * k, 9 * k, w - 18 * k, h - 18 * k, 5 * k); c.stroke(); c.globalAlpha = 1;
    c.fillStyle = s.ink; c.textAlign = 'center'; c.textBaseline = 'middle';
    const fit = (line: string, size: number) => { c.font = `800 ${size * k}px ${this.o.display}`; return c.measureText(line).width <= w - 44 * k; };
    let size = 70;
    while (size > 46 && !fit(text, size)) size -= 2;
    if (fit(text, size)) c.fillText(text, w / 2, mid + 3 * k);
    else {
      // too long for one line: break it at the space nearest the middle
      const words = text.split(' ');
      let best = 1;
      for (let i = 1; i < words.length; i++) if (Math.abs(words.slice(0, i).join(' ').length - text.length / 2) < Math.abs(words.slice(0, best).join(' ').length - text.length / 2)) best = i;
      const lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')].filter(Boolean);
      size = 44;
      while (size > 26 && !lines.every((l) => fit(l, size))) size -= 2;
      c.font = `800 ${size * k}px ${this.o.display}`;
      lines.forEach((l, i) => c.fillText(l, w / 2, mid + 3 * k + (i - (lines.length - 1) / 2) * size * 0.95 * k));
    }
    if (maker) {
      // a rule, then the line in the text face, shortened from the end if it will not fit
      c.globalAlpha = 0.55; c.fillRect(34 * k, 103 * k, w - 68 * k, 1.5 * k); c.globalAlpha = 1;
      c.font = `700 ${30 * k}px ${this.o.text ?? this.o.display}`;
      let line = maker;
      while (line.length > 8 && c.measureText(line).width > w - 52 * k) line = line.slice(0, line.lastIndexOf(' ', line.length - 3)).replace(/[,.]$/, '') + ' …';
      c.fillText(line, w / 2, 126 * k);
    }
    c.restore();
  }

  private picture(url: string, done: (t: THREE.Texture | undefined) => void): void {
    void surface(url).then((t) => {
      if (this.gone) { drop(t); return; }
      t.anisotropy = 4;
      // at once, and as itself: its shadow shares it, and may come and go before the picture is ever in view
      this.renderer.initTexture(t);
      this.stashed.add(url);
      done(t);
    }, () => done(undefined));
  }

  /** Fetch the shapes the pictures lie on. Until they are there these are flat. */
  private raise(): void {
    void reliefs().then((all) => {
      if (this.gone) return;
      this.raised = all; this.stashed.add(reliefFile); this.shape();
    }, () => { setTimeout(() => { if (!this.gone && !this.raised) this.raise(); }, 8000); });
  }
  private raised?: Map<string, Relief>;
  /** Lay the pictures on their shapes, or for the workshop (photo.ts) on flat cards. */
  shape(flat = false): void {
    for (const s of this.stands) {
      const r = (!flat && this.raised?.get(s.place.id)) || s.flat, u = s.card.material.uniforms, g = r.glass, p = s.place;
      round(r, cardOf(p)); s.relief = r; this.lay(s, r);
      if (g) { u.uGlass.value.set(p.x + g.at.x, g.at.y, p.z + g.at.z, g.r); u.uGlassTo.value.copy(g.to); }
    }
    this.fresh = true;
  }
  private lay(s: Stand, r: Relief): void { s.card.geometry = r.geometry; s.card.material.uniforms.uPlain.value = r.plain ? 1 : 0; }
  /** For the workshop: whether the shapes are there, and the large picture of this piece. */
  sharp(id: string): boolean { return !!this.raised && !!this.byId.get(id)!.near[this.lastDay ? 'day' : 'night']; }

  private asking = new Set<string>();
  /** Fetch the sheet of small pictures for day or for night. */
  private sheet(day: boolean): void {
    const key = day ? 'day' : 'night';
    if (this.asking.has(key)) return;
    this.asking.add(key);
    this.picture(sheetOf(day), (t) => {
      this.asking.delete(key);
      // without the sheet there is no reason to wait for it: the pieces near the visitor get their own pictures at once
      if (!t) { this.put = 32; this.tick = 0; setTimeout(() => { if (!this.gone && !this.far[key] && this.lastDay === day) this.sheet(day); }, 8000); return; }
      this.far[key] = t; for (const s of this.stands) this.dress(s);
      this.tick = 0;
    });
  }

  /**
   * Where the colour half of one side of a piece lies in a picture: in the piece's own file, or in the sheet of small ones.
   * The cover half lies beside it, one width to the right.
   */
  private corner(out: Cell, s: Stand, own: boolean, view: number): Cell {
    const n = VIEWS.length, tall = own ? n * H + (clockOf(s.place.id)?.rows ?? 0) : (SHEET.rows * n * H) / SMALL, h = own ? H : H / SMALL;
    return own
      ? out.set(0, 1 - ((view + 1) * h) / tall, 0.5, h / tall)
      : out.set((s.no % SHEET.cols) / (SHEET.cols + BESIDE), 1 - ((view * SHEET.rows + Math.floor(s.no / SHEET.cols) + 1) * h) / tall, 0.5 / (SHEET.cols + BESIDE), h / tall);
  }
  /** Where the figures of a clock lie in a picture: under its own three sides, or in the sheet of small ones in a column beside them all. */
  private strip(out: Cell, s: Stand, own: boolean): void {
    const c = clockOf(s.place.id);
    if (!c?.rows) return;
    if (own) { const tall = VIEWS.length * H + c.rows; out.set(0, 0, 1, c.rows / tall); return; }
    const tall = (SHEET.rows * VIEWS.length * H) / SMALL, rows = c.rows / SMALL;
    out.set(SHEET.cols / (SHEET.cols + BESIDE), 1 - (strips.get(s.place.id)! + rows) / tall, 1 / (SHEET.cols + BESIDE), rows / tall);
  }
  /** Put the time on a clock, on the sides of it that are seen. */
  private time(s: Stand, first: number, second: number): void {
    const c = clockOf(s.place.id), key = `${this.told}${first}${second}`;
    if (!c || s.told === key) return;
    s.told = key;
    const u = s.card.material.uniforms;
    u.uFigures.value = lay(c, first, this.told, u.uTo.value, u.uFrom.value); u.uFigures2.value = second === first ? 0 : lay(c, second, this.told, u.uTo2.value, u.uFrom2.value);
    u.uHands.value = Number(point(c, first, this.told, u.uHand.value, u.uWide.value)); u.uHands2.value = Number(second !== first && point(c, second, this.told, u.uHand2.value, u.uWide2.value));
    if (c.paint) (['day', 'night'] as const).forEach((when, i) => [first, second].forEach((view, k) => { const [r, g, b] = c.paint![when][view] ?? [0, 0, 0]; (u.uPaint.value as THREE.Vector4[])[i * 2 + k].set(r, g, b, 1); }));
    if (c.sides[0]?.grid) { signs(this.told, u.tSigns.value as THREE.DataTexture); boarded(c, first, u.uGrid.value, u.uSign.value); if (second === first || !boarded(c, second, u.uGrid2.value, u.uSign2.value)) u.uSign2.value.set(0, 0, 0, 0); }
  }
  /** The time on the clocks that are photographs. */
  private told = timeNow();

  /** Show the side of a piece that someone standing `turn` round from straight in front of it would see. */
  private face(s: Stand, turn: number): void {
    const u = s.card.material.uniforms, by = Math.abs(turn), side = turn >= 0 ? 1 : 2;
    const k = THREE.MathUtils.smoothstep(by, TURNING[0], TURNING[1]);
    this.corner(u.cDay.value as Cell, s, s.own.day, 0); this.corner(u.cNight.value as Cell, s, s.own.night, 0);
    this.corner(u.cDay2.value as Cell, s, s.own.day, side); this.corner(u.cNight2.value as Cell, s, s.own.night, side);
    u.uMix.value = k;
    if (u.uSide.value !== side) { u.uSide.value = side; eyeOf(s.place, VIEWS[side], CARD.back, u.uAt.value[1], u.uRight.value[1], u.uAhead.value[1]); }
    s.card.geometry.setDrawRange(0, k > 0 ? Infinity : (s.card.geometry === s.flat.geometry ? s.flat : s.relief).under);
    this.strip(u.sDay.value as Cell, s, s.own.day); this.strip(u.sNight.value as Cell, s, s.own.night);
    this.time(s, 0, side);
  }

  /** Give a stand the best pictures there are for it now. */
  private dress(s: Stand): void {
    const u = s.card.material.uniforms;
    const pick = (key: 'day' | 'night'): [THREE.Texture, boolean] | undefined => (s.near[key] ? [s.near[key]!, true] : this.far[key] ? [this.far[key]!, false] : undefined);
    const day = pick('day') ?? pick('night'), night = pick('night') ?? day;
    if (!day || !night) return;
    u.tDay.value = day[0]; s.own.day = day[1];
    u.tNight.value = night[0]; s.own.night = night[1];
    this.face(s, 0);
    // the shadow comes from whichever picture the light is nearer to, and from the piece seen straight on
    const [t, own] = this.lastDay ? day : night, c = this.corner(new THREE.Vector4(), s, own, 0);
    if (s.shade.material.alphaMap?.source !== t.source) {
      if (s.shade.material.alphaMap !== this.blank) s.shade.material.alphaMap?.dispose();
      const matte = shared(t);
      matte.offset.set(c.x + c.z, c.y); matte.repeat.set(c.z, c.w);
      s.shade.material.alphaMap = matte;
      this.stale = true;
    }
    this.fresh = true;
  }

  /** The graphics card has lost everything, and the pictures were nowhere else: fetch them again. The models are handed over by themselves. */
  restored(): void {
    drop(this.far.day); drop(this.far.night); this.far = {}; this.put = 0;
    for (const s of this.stands) {
      drop(s.near.day); drop(s.near.night); s.near = { asked: {} }; s.own = { day: false, night: false };
      const u = s.card.material.uniforms; u.tDay.value = u.tNight.value = this.blank;
      if (s.shade.material.alphaMap !== this.blank) { s.shade.material.alphaMap?.dispose(); s.shade.material.alphaMap = this.blank; }
    }
    this.sheet(this.lastDay);
  }

  /** Whether a piece has a picture to show while its model is away. */
  private pictured(s: Stand): boolean { return s.card.material.uniforms.tDay.value !== this.blank; }

  /** Start making the model of a piece. It joins the hall when it is ready to be drawn without a stall. */
  private async make(s: Stand): Promise<void> {
    this.busy = true; s.state = 'making'; this.newest = s.place.id;
    try {
      // one turn of the page first, so that two models are never made in the same frame
      await new Promise((r) => setTimeout(r, 0));
      if (this.gone) return;
      const made = this.pool.take(s.place.id);
      if (made) return this.stand(s, made, !this.pictured(s));
      const make = await makerOf(s.place.id);
      if (this.gone || s.state !== 'making') return;
      const { made: b, left } = aside(make);
      // the light of a room of its own takes long to work out. Where somebody looks, a little of that between one picture and the next
      for (let t = performance.now(); left.length;) {
        left.shift()!();
        if (!this.unseen && performance.now() - t > 5) { await new Promise((r) => setTimeout(r, 0)); if (this.gone || s.state !== 'making') { shed(b.root); return; } t = performance.now(); }
      }
      // and its first picture of its own, which is often a screen full of letters, in a turn of the page for itself
      if (!this.unseen) { await new Promise((r) => setTimeout(r, 0)); if (this.gone || s.state !== 'making') { shed(b.root); return; } }
      seat(b);
      const t = beginsAt(s.place.id);
      b.update?.({ t, lights: this.uL.value, camera: this.camera });
      const bringing = ownLamps(b.root);
      try {
        // where somebody looks, the hall is drawn in between: after the model is made, and after every few of its surfaces
        const bit = (go: () => void) => this.withLamp(bringing, go), over = () => this.gone || s.state !== 'making';
        if (!this.unseen) await new Promise((r) => setTimeout(r, 0));
        const built = this.unseen
          ? this.withLamp(bringing, () => [compiled(this.renderer, b.root, this.camera, this.scene), compileShadows(this.renderer, b.root, this.camera, this.scene).then((x) => x.done)])
          : [(await handedOver(this.renderer, b.root, this.camera, this.scene, bit, over)).done, (await compileShadows(this.renderer, b.root, this.camera, this.scene, bit, over)).done];
        // it is on its block for the length of each such drawing only: the visitor goes on seeing its picture
        await rehearse(this.renderer, this.scene, b.root, (draw) => { s.anchor.add(b.root); try { this.withLamp(bringing, draw); } finally { s.anchor.remove(b.root); } }, () => this.gone);
        await Promise.all(built);
        // it draws the hall on a picture of its own. Behind the still picture nobody sees the page stand still, and there it is not worth the wait
        if (s.place.id === 'camera-obscura' && !this.unseen) await rehearse(this.renderer, this.scene, this.scene, undefined, () => this.gone, true);
      } catch { /* the first frame builds the shaders instead */ }
      if (this.gone || s.state !== 'making') { shed(b.root); return; }
      this.stand(s, { built: b, t }, !this.pictured(s) || this.unseen);
      fetchRest();
    } catch (err) {
      console.error('the model did not start for', s.place.id, err);
      s.state = 'still'; s.again = performance.now() + 15000;
    } finally { this.busy = false; }
  }

  /** Whether the hall still waits behind a picture of it: nobody would see one thing give way to another. */
  unseen = false;
  /** Put a model on its block, at the moment of its own time that it had come to. `now`: at once, where there is no picture for it to come up from. */
  private stand(s: Stand, m: Made, now: boolean): void {
    s.built = m.built; s.state = 'live'; s.born = this.since - m.t;
    m.built.house?.(!!s.place.room);
    s.anchor.add(m.built.root);
    s.plain = []; m.built.root.traverse((o) => { const x = o as THREE.InstancedMesh; if (x.isInstancedMesh && !x.instanceColor) s.plain!.push(x); });
    const bringing = ownLamps(m.built.root);
    if (bringing) this.lamp(bringing);
    if (now) s.fade = 0;
    this.stale = true; this.fresh = true;
  }
  /**
   * A swarm that is given colours for the first time while it runs, as the ripples under the water curtain with the first drop that lands,
   * is another kind of surface from then on. It stays away for the moment it takes to build that, so that the hall does not stand still.
   */
  private coloured(s: Stand): void {
    const some = s.plain!.filter((x) => x.instanceColor);
    s.plain = s.plain!.filter((x) => !x.instanceColor);
    for (const x of some) x.layers.disable(0);
    void Promise.all(some.map((x) => compiled(this.renderer, x, this.camera, this.scene))).catch(() => undefined).then(() => { for (const x of some) x.layers.enable(0); this.fresh = true; });
  }
  /** Take a model off its block, for whoever has a use for it now. */
  private lift(s: Stand): Made {
    const built = s.built!, bringing = ownLamps(built.root);
    if (bringing) this.unlamp(bringing);
    // nothing of it is kept here, or the whole model would stay in memory with it when it is thrown away
    s.anchor.remove(built.root); s.built = s.plain = undefined; s.state = 'still'; s.fade = 1; this.stale = true;
    built.root.visible = true; built.house?.(false);
    return { built, t: this.since - s.born };
  }

  /** Whether the model of this piece is on its block. */
  holds(id: string): boolean { return !!this.byId.get(id)?.built; }
  /** Have the model of this piece stand there at once, and not come up from its picture. False if there is no model of it yet: then one is made without delay. */
  show(id: string): boolean {
    const s = this.byId.get(id);
    if (!s?.built || s.state !== 'live') { this.tick = 0; return false; }
    if (s.fade) { s.fade = 0; this.stale = true; }
    return true;
  }
  /** How far the model of this piece is into its own time. */
  clockOf(id: string): number | undefined { const s = this.byId.get(id); return s?.built && this.since - s.born; }
  /** Let the models that draw pictures of their own do so, before the one they are seen in. */
  before(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera): void { for (const s of this.stands) if (s.built?.before && s.built.root.visible) s.built.before(renderer, scene, camera); }
  /**
   * Leave the models that `hidden` names out of the next picture. The answer brings them back. A model's lamps stay,
   * since every surface of the hall is made ready for the number of lamps there is.
   */
  screen(hidden: (p: Place) => boolean): () => void {
    const gone: THREE.Object3D[] = [];
    for (const s of this.stands) {
      const root = s.built?.root; if (!root?.visible || !hidden(s.place)) continue;
      const parts = (root.userData.dark ??= unlit(root)) as THREE.Object3D[];
      for (const o of parts) if (o.visible) { o.visible = false; gone.push(o); }
    }
    return () => { for (const o of gone) o.visible = true; };
  }

  /** Hand the model of this piece over to the room of a single piece. */
  give(id: string): Made | undefined { const s = this.byId.get(id); return s?.built ? this.lift(s) : undefined; }
  /** Someone comes back to a piece whose model is made: it is on its block when they arrive. */
  greet(id: string): void { const s = this.byId.get(id), m = s && !s.built ? this.pool.take(id) : undefined; if (s && m) this.stand(s, m, true); }
  /** The model of the piece the visitor stands in front of, as soon as it is on its block. */
  async ready(id: string): Promise<Built> {
    const s = this.byId.get(id)!;
    // its file may never come: whoever asks is told so after a while
    if (!s.built && !this.pool.has(id)) await Promise.race([makerOf(id), new Promise((_, no) => setTimeout(() => no(new Error(`the file with ${id} does not come`)), 15000))]);
    for (let tries = 0; !this.gone && tries < 3; ) {
      if (s.built && s.state === 'live') return s.built;
      if (s.state === 'still' && !this.busy) { tries++; await this.make(s); } else await new Promise((r) => setTimeout(r, 40));
    }
    throw new Error(`no model of ${id}`);
  }
  /** The light a piece throws on its own block in the dark, for as long as it is looked at up close. One of the spare lamps gives it. */
  glow(id: string | undefined, strength = 0): void {
    const l = this.spare[1], s = id ? this.byId.get(id) : undefined, colour = s?.built?.glow;
    l.intensity = colour !== undefined ? strength : 0;
    if (!s || colour === undefined) return;
    l.distance = 9; l.decay = 1.4; l.color.set(colour); l.position.set(s.place.x, 2.2, s.place.z - s.place.side * 1.5);
  }

  /** One of the spare lamps goes dark for each lamp a live piece brings, and comes back when it leaves, so the count in the scene stays two. */
  /** While `run` looks at the scene to prepare a model for it, the spare lamps its own lamp will replace are already off, so it is prepared for the count it will really see. */
  private withLamp<T>(n: number, run: () => T): T {
    const flip = this.spare.slice(this.lampsOut, this.lampsOut + n);
    flip.forEach((l) => { l.visible = false; });
    const r = run();
    flip.forEach((l) => { l.visible = true; });
    return r;
  }
  private lampsOut = 0;
  private lamp(n: number): void { this.lampsOut = Math.min(2, this.lampsOut + n); this.spare.forEach((l, i) => { l.visible = i >= this.lampsOut; }); }
  private unlamp(n: number): void { this.lampsOut = Math.max(0, this.lampsOut - n); this.spare.forEach((l, i) => { l.visible = i >= this.lampsOut; }); }

  private drop(s: Stand): void {
    if (s.built) { const m = this.lift(s); this.pool.put(s.place.id, m.built, m.t); }
    s.state = 'still'; s.fade = 1;
    this.stale = true;
  }

  /** Which pieces should be models now: the nearest few. One that already runs is kept a little longer than its distance earns. */
  private choose(focus: { x: number; z: number }, first: string[], hold: boolean): void {
    const REACH = 17;
    // a room is as near as its doorway, and nothing is nearer than the room one is in
    for (const s of this.stands) s.dist = Math.hypot(s.place.x - focus.x, s.place.room ? Math.max(0, HALF - focus.z) * 0.6 : s.place.z - focus.z);
    // Someone who looks at a piece stands back from it, and so nearer to the blocks behind them. Where only a few models run,
    // those would take its place: what is looked at does not go by distance
    const rank = (s: Stand) => { const i = first.indexOf(s.place.id); return i < 0 ? s.dist - (s.state === 'live' ? 2.5 : 0) : i - 1000; };
    const order = [...this.stands].sort((a, b) => rank(a) - rank(b));
    const wanted = new Set(order.slice(0, this.o.cap).filter((s) => rank(s) < REACH));
    for (const s of this.stands) {
      if (s.state === 'live' && !wanted.has(s)) s.state = 'leaving';
      else if (s.state === 'leaving' && wanted.has(s)) s.state = 'live';
      else if (s.state === 'making' && !wanted.has(s)) s.state = 'still';
    }
    const running = this.stands.filter((s) => s.state !== 'still').length;
    if (!hold && !this.busy && running < this.liveCap) { const next = order.find((s) => wanted.has(s) && s.state === 'still' && performance.now() >= s.again && (this.pool.has(s.place.id) || !!makerNow(s.place.id, (came) => { if (!came) s.again = performance.now() + 15000; }))); if (next) void this.make(next); }

    // the full pictures of the pieces round about, and no others. After the sheet of small ones: without that the hall does not open
    if (!this.furnished && ++this.put < 32) return;
    const NEAR = nearby(this.o.lite);
    for (const s of this.stands) {
      for (const key of ['day', 'night'] as const) {
        const want = s.dist < NEAR && (key === (this.lastDay ? 'day' : 'night') || this.settled < 2);
        if (want && !s.near.asked[key]) {
          s.near.asked[key] = true;
          this.picture(cutout(s.place.id, key === 'day'), (t) => {
            // a picture that did not come is asked for again after a while: the line may be back
            if (!t) { setTimeout(() => { if (!s.near[key]) s.near.asked[key] = false; }, 8000); return; }
            // nor is one kept that is there already: after a lost graphics card the same picture may be on its way twice
            if (!s.near.asked[key] || s.near[key]) { drop(t); return; }
            s.near[key] = t; this.dress(s);
          });
        } else if (!want && s.near.asked[key] && (s.dist > NEAR + 12 || this.settled >= 2) && s.near[key] && this.furnished) {
          const old = s.near[key]!; s.near[key] = undefined; s.near.asked[key] = false;
          this.dress(s); drop(old);
        }
      }
    }
    if (this.settled >= 2 && this.count.live && this.stands.every((s) => s.dist >= NEAR || !!s.near[this.lastDay ? 'day' : 'night'])) for (let i = 0; i < 4; i++) this.stash(NEAR);
  }

  private stashed = new Set<string>();
  /**
   * Keep the pictures of the other light at hand, a few at a time, as soon as those of this one are there: on the device, and not on
   * the graphics card. The switch then turns the hall also where the line has gone meanwhile.
   */
  private stash(near: number): void {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const other = !this.lastDay, url = [sheetOf(other), ...this.stands.filter((s) => s.dist < near).map((s) => cutout(s.place.id, other))].find((u) => !this.stashed.has(u));
    if (!url) return;
    this.stashed.add(url);
    void fetch(url).then((r) => (r.ok ? r.blob() : Promise.reject(new Error(url)))).catch(() => { setTimeout(() => this.stashed.delete(url), 8000); });
  }

  private tick = 0;
  private led?: string;
  private put = 0;
  /** There is a picture for every block. */
  get furnished(): boolean { return !!(this.far.day ?? this.far.night); }
  /** And it is one taken in the light there is now. */
  get lit(): boolean { const key = this.lastDay ? 'day' : 'night'; return !!this.far[key] || this.stands.every((s) => !!s.near[key]); }
  private toEye = new THREE.Vector3();

  /** Once a frame. Says whether anything is still on its way in or out, so the hall knows to keep drawing. */
  update(dt: number, v: Viewer): boolean {
    const e = v.L * v.L * (3 - 2 * v.L);
    this.uL.value = e; this.since = v.clock;
    // the other set of pictures is wanted from the moment the switch is thrown until the light has settled
    const moving = v.day !== v.L > 0.5 || (v.L > 0.004 && v.L < 0.996);
    this.settled = moving ? 0 : this.settled + dt;
    if (v.day !== this.lastDay) { this.lastDay = v.day; if (!this.far[v.day ? 'day' : 'night']) this.sheet(v.day); this.tick = 0; }
    if (v.first[0] !== this.led) { this.led = v.first[0]; this.tick = 0; }
    if ((this.tick -= dt) <= 0) { this.tick = 0.25; this.choose(v.focus, v.first, v.hold); }

    // the photographs keep time as well
    const time = timeNow();
    if (time.slice(0, 5) !== this.told.slice(0, 5)) { this.told = time; this.fresh = true; }
    let busy = this.busy;
    for (const s of this.stands) {
      const has = this.pictured(s), to = s.state === 'live' ? 0 : 1;
      if (s.fade !== to) {
        s.fade = !has ? to : to > s.fade ? Math.min(1, s.fade + dt / 0.3) : Math.max(0, s.fade - dt / 0.7);
        busy = true;
        if (s.fade === to) this.stale = true;
      }
      if (s.state === 'leaving' && s.fade === 1) this.drop(s);
      const aside = !!v.close && s.place.id !== v.close.id && this.between(s.place, v);
      if (aside !== s.aside) { s.aside = aside; this.stale = true; busy = true; }
      // no picture can stand in for a room: until its piece is there, it is dark
      const show = has && s.fade > 0 && !aside && !s.place.room;
      s.card.visible = show; s.shade.visible = show && !s.built;
      if (s.built) {
        s.built.root.visible = s.fade < 1 && !aside;
        // a piece behind the visitor's back keeps its place in time but is not redrawn
        this.toEye.set(s.place.x - v.eye.x, 0, s.place.z - v.eye.z);
        const go = () => s.built!.update?.({ t: v.clock - s.born, lights: v.L, camera: v.camera, view: v.close?.id === s.place.id ? v.close.view : undefined });
        // while its own time stands still a clock would stop in the middle of a figure: with each new minute it is taken on ten seconds at once, to where nothing in it turns any more
        if (!v.calm) s.rests = undefined;
        else if (s.state === 'live' && s.rests !== time.slice(0, 5) && clockOf(s.place.id)) { s.rests = time.slice(0, 5); for (let i = 0; i < 100; i++) { s.born -= 0.1; go(); } this.fresh = true; }
        go();
        if (s.plain?.some((x) => x.instanceColor)) this.coloured(s);
      }
      if (!show) continue;
      const k = s.fade * s.fade * (3 - 2 * s.fade);
      s.card.material.uniforms.uShow.value = k;
      // the side of the piece that whoever is looking would see from there, and in front of the model while the two change places
      const p = s.place, away = Math.hypot(v.eye.x - p.x, v.eye.z - p.z), r = away > (s.card.geometry === s.flat.geometry ? 21 : 23) ? s.flat : s.relief;
      if (r.geometry !== s.card.geometry) this.lay(s, r);
      const turn = Math.atan2(v.eye.x - p.x, v.eye.z - p.z) - s.anchor.rotation.y;
      this.face(s, turn - Math.round(turn / (2 * Math.PI)) * 2 * Math.PI);
      s.card.material.uniforms.uNear.value = s.built ? 0.16 : 0.05;
    }

    // night: the pools on the floor come up as the daylight goes
    if (this.pools) { this.pools.material.opacity = (1 - e) * 0.55; this.pools.visible = e < 0.995; }
    return busy || this.stands.some((s) => s.state === 'making');
  }

  /** Whether a block stands between someone looking closely at a piece and that piece, or right where they are. */
  private between(p: Place, v: Viewer): boolean {
    const at = this.byId.get(v.close!.id)!.place, dx = v.eye.x - at.x, dz = v.eye.z - at.z, len = dx * dx + dz * dz;
    const k = len > 0 ? Math.min(1, Math.max(0, ((p.x - at.x) * dx + (p.z - at.z) * dz) / len)) : 0;
    return Math.hypot(at.x + dx * k - p.x, at.z + dz * k - p.z) < 1.5;
  }

  /** The piece whose model was begun last, for the speed test. */
  newest = '';
  /** A model is being made. */
  get making(): boolean { return this.busy; }
  /** Whether any model is running: if so there is always something moving to draw. */
  get lively(): boolean { return this.stands.some((s) => s.built); }
  /** Count attached models, including those fading out, not the empty anchors on all blocks. */
  get liveCount(): number { return this.stands.filter((s) => s.built !== undefined).length; }
  /** Steady-state target, plus one overlapping model while the previous one fades out. */
  get liveTarget(): number { return this.o.cap; }
  get liveCap(): number { return this.liveTarget + 1; }
  /**
   * Whether a ray that passes over a block lands on the piece that stands there. A model that is running is asked
   * itself, so the wall can be reached past it and through it. A picture of a piece counts as the whole of its room.
   */
  strikes(id: string, ray: THREE.Raycaster): boolean {
    const s = this.byId.get(id);
    if (!s?.built || s.state !== 'live') return true;
    const p = s.place;
    if (p.room) return true;
    const block = new THREE.Box3(new THREE.Vector3(p.x - p.plinth.w / 2, FLOOR, p.z - deep(p.plinth) / 2), new THREE.Vector3(p.x + p.plinth.w / 2, TOP + p.rise, p.z + deep(p.plinth) / 2));
    if (ray.ray.intersectsBox(block)) return true;
    // a line or a cloud of points is not struck by coming within a metre of it, which is what the rule would otherwise be
    const was = { line: ray.params.Line.threshold, points: ray.params.Points.threshold };
    ray.params.Line.threshold = ray.params.Points.threshold = 0.02;
    const hits = ray.intersectObject(s.built.root, true);
    ray.params.Line.threshold = was.line; ray.params.Points.threshold = was.points;
    return hits.some((h) => {
      // what is not shown is not in the way, and neither is a glow, which is only light
      for (let o: THREE.Object3D | null = h.object; o; o = o.parent) if (!o.visible) return false;
      const of = (h.object as THREE.Mesh).material, mat = Array.isArray(of) ? of[0] : of;
      if (!mat) return true;
      // nor is the scene inside a piece, which is drawn only where one of its openings lets it be seen: the sky
      // inside the headset is sixty metres across and would otherwise be in the way of the whole wall
      if (!mat.colorWrite || (mat.stencilWrite && mat.stencilFunc === THREE.EqualStencilFunc)) return false;
      return mat.blending === THREE.NormalBlending && mat.opacity > 0.05;
    });
  }
  /** How many models are on their blocks now, and how many pictures stand in for the rest. */
  get count(): { live: number; making: number; pictured: number } {
    return { live: this.stands.filter((s) => s.built).length, making: this.stands.filter((s) => s.state === 'making').length, pictured: this.stands.filter((s) => this.pictured(s)).length };
  }

  dispose(): void {
    this.gone = true;
    for (const s of this.stands) {
      if (s.built) shed(s.built.root);
      drop(s.near.day); drop(s.near.night);
      s.shade.material.alphaMap?.dispose(); s.shade.material.dispose(); s.card.material.dispose(); s.relief.geometry.dispose(); s.flat.geometry.dispose();
    }
    drop(this.far.day); drop(this.far.night); this.blank.dispose();
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      for (const mat of (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) as THREE.Material[]) {
        for (const val of Object.values(mat)) if (val && (val as THREE.Texture).isTexture) (val as THREE.Texture).dispose();
        mat.dispose();
      }
    });
  }
}
