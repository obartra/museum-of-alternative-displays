import { deep as deepOf } from '../plinths';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { THREE } from '../kit';
import { DAY, DUSK, HEAD, NIGHT, SILL, TALL, crease, glazed, lampAt, mirror, once, polished, sheet, shine, trough, wear, type Skin } from '../room';
import { SUN_AT, type Sky } from '../../daylight';
import { glassy, skylight, underSky, type Skylight } from '../skylight';
import { toward, vista } from '../vista';
import { trails } from '../../data/trails';
import { buildDecals, type Hung } from './decals';
import { passage, shell as dark } from './chamber';
import { DOOR, FLOOR, GATE, GATE_H, HALF, LENGTH, PITCH, ROOMS, WALL, WINDOW, bays, placeOf, plateAt, rooms, walls, windows } from './plan';

/**
 * The museum as a building: seven halls in a row, one for each hall of the collection, with a wall and a
 * doorway between each and the next. White walls, a polished floor, tall windows down one side. Over every
 * doorway hangs the plate of the hall it leads to, and each hall carries its own name on its blind wall.
 * Nothing lights the building but the windows.
 */
export interface Hall {
  group: THREE.Group;
  /** Light the hall for this sky. True if the light now comes from somewhere else, so that the shadows are out of date. */
  light: (sky: Sky, scene: THREE.Scene, dt?: number) => boolean;
  /** Told where the visitor's eye is, so that the land outside stays as far away as it looks. */
  follow: (eye: THREE.Vector3) => void;
  /** What the polished floor mirrors, drawn before each picture. Only where the device can afford it. */
  prepare?: (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, spare?: boolean) => void;
  /** The portraits on the two long walls, for finding the one under a click. */
  hung: Hung[];
  /** Whether some that have arrived still have to be put up, of all of them or of those within so many metres of the visitor: a few go up with each picture that is drawn. */
  hanging: (near?: number) => boolean;
  /** Hang those near the visitor that have come, before the first picture. */
  hang: () => Promise<void>;
  /** And before each picture for a visitor at `x` along the hall. */
  put: (renderer: THREE.WebGLRenderer, x: number) => void;
  /** Send for the portraits further off as well. */
  sendForRest: () => void;
  /** Send for those round this place along the hall: where the visitor is, or is going. */
  sendForNear: (x: number) => void;
  /** Whether the floor mirrors at all. Not in a headset, where the mirror is not redrawn for each eye. */
  reflect: (on: boolean) => void;
  /** What shiny things in the hall see around them. */
  surroundings: THREE.Scene;
  /** Lay the whole shadow map over the few metres round this place along the hall, for a close look at what stands there, or over the building again. */
  focus: (x?: number) => void;
  /** Which way the sun stands, as seen from inside the hall. */
  sunward: THREE.Vector3;
  sun: THREE.DirectionalLight;
  /** Everything of the building itself, to put away when one piece is photographed alone. */
  shell: THREE.Group;
  ready: Promise<void>;
  settle: () => void;
  dispose: () => void;
}

/** What a sign needs to know of a hall: its number, its name and its enamel colour. */
export interface Sign { no: number; name: string; ground: string; ink: string }
export interface HallOptions {
  /** A phone: no mirror in the floor, smaller pictures on the surfaces, a coarser shadow. */
  lite: boolean;
  signs: Sign[];
  /** The typeface of the signs, as the page names it. */
  display: string;
  /** The names of the pieces and the face for running text, for the lines under the portraits on the wall. */
  names?: Record<string, string>;
  text?: string;
}

/**
 * The building is turned on its plot. Its windows face south-east, so the low morning sun comes in through
 * the same wall that looks at the mountain, and crosses the floor of every bay. Turned square to the south,
 * that wall would get no sun at all.
 */
const TURN = THREE.MathUtils.degToRad(-33);
const UP = new THREE.Vector3(0, 1, 0);

/** Many small meshes of one material become one mesh, so that a long wall costs one drawing call and not hundreds. */
function fuse(root: THREE.Object3D): THREE.Group {
  const out = new THREE.Group(), lots = new Map<string, { like: THREE.Mesh; geos: THREE.BufferGeometry[] }>();
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || Array.isArray(m.material)) return;
    const key = `${m.material.uuid}|${m.castShadow}|${m.receiveShadow}|${m.renderOrder}`;
    let lot = lots.get(key);
    if (!lot) lots.set(key, lot = { like: m, geos: [] });
    const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrixWorld);
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    lot.geos.push(g);
  });
  for (const { like, geos } of lots.values()) {
    const m = new THREE.Mesh(mergeGeometries(geos, false), like.material);
    m.castShadow = like.castShadow; m.receiveShadow = like.receiveShadow; m.renderOrder = like.renderOrder;
    out.add(m);
  }
  return out;
}

/** The plate over an opening: the number and name of the hall beyond, in white on that hall's enamel. */
function plate(s: Sign, display: string, numbered = true): THREE.CanvasTexture {
  const W = 1152, H = 320, [cv, c] = sheet(W, H);
  const round = (x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  c.fillStyle = s.ground; round(0, 0, W, H, 22); c.fill();
  const shine = c.createLinearGradient(0, 0, 0, H); shine.addColorStop(0, 'rgba(255,255,255,.14)'); shine.addColorStop(0.4, 'rgba(255,255,255,0)');
  c.fillStyle = shine; round(0, 0, W, H, 22); c.fill();
  c.globalAlpha = 0.78; c.strokeStyle = s.ink; c.lineWidth = 5; round(17, 17, W - 34, H - 34, 10); c.stroke(); c.globalAlpha = 1;
  c.fillStyle = s.ink; c.textBaseline = 'alphabetic';
  c.font = `900 330px ${display}`;
  const no = String(s.no), nw = numbered ? c.measureText(no).width : -60;
  if (numbered) c.fillText(no, 74, 276);
  // the name is set as large as the plate allows, and no larger than the number is tall
  const name = s.name.toLocaleUpperCase(), room = W - 74 - nw - 60 - 70;
  let size = numbered ? 150 : 260;
  c.font = `800 ${size}px ${display}`;
  const w = c.measureText(name).width;
  if (w > room) { size = Math.floor((size * room) / w); c.font = `800 ${size}px ${display}`; }
  if (numbered) c.fillText(name, 74 + nw + 60, 160 + size * 0.36);
  else { c.textAlign = 'center'; c.fillText(name, W / 2, 160 + size * 0.36); }
  for (const x of [40, W - 40]) { const g = c.createRadialGradient(x - 2, H / 2 - 2, 1, x, H / 2, 10); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = g; c.beginPath(); c.arc(x, H / 2, 9, 0, 7); c.fill(); }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/**
 * The hall lies along the morning sun, which would pass all its windows and come in at none. So here the sun stands further
 * round to the south, and higher, and lays the shape of every window across the floor. It still sets where it sets.
 */
const slant = (at: { az: number; el: number }): { az: number; el: number } => { const k = 1 - Math.min(1, Math.max(0, (at.az - SUN_AT.az) / 70)); return { az: at.az + 40 * k, el: at.el + 12 * k }; };

let share: Skylight | undefined;
/** How much of the sky each part of the building sees, bay by bay: the cross walls stand between one hall's windows and the next hall's floor. */
export const shareOfSky = (): Skylight => share ??= (() => {
  const wm = FLOOR + (SILL + HEAD) / 2, tall = (HEAD - SILL) / 2, bayOf = (x: number) => walls.filter((w) => w < x).length;
  return skylight(new THREE.Box3(new THREE.Vector3(0, FLOOR, -HALF), new THREE.Vector3(LENGTH, FLOOR + TALL, HALF)), [Math.min(256, Math.round(LENGTH / 0.8)), 8, 14],
    [...windows.map((w) => ({ at: new THREE.Vector3((w.from + w.to) / 2, wm, -HALF), half: new THREE.Vector3((w.to - w.from) / 2, 0, 0), tall, faces: new THREE.Vector3(0, 0, 1) })),
      { at: new THREE.Vector3(LENGTH, wm, 0), half: new THREE.Vector3(0, 0, 2.1), tall, faces: new THREE.Vector3(-1, 0, 0) }],
    (p, o) => bayOf(p.x) === bayOf(Math.min(o.at.x, LENGTH - 0.1)));
})();
/** The one slab of the floor. Smaller on a phone. */
export const slab = (lite: boolean): Skin => once('polished', () => polished(lite ? 1024 : 2048, 13));

export function buildHall(o: HallOptions): Hall {
  const g = new THREE.Group(), raw = new THREE.Group();
  const plaster = new THREE.MeshLambertMaterial({ color: 0xf1f1ef });
  const frame = new THREE.MeshStandardMaterial({ color: 0x1d2023, roughness: 0.45, metalness: 0.4 });
  const pane = glassy(new THREE.Box3(new THREE.Vector3(0, FLOOR, -HALF), new THREE.Vector3(LENGTH, FLOOR + TALL, HALF)));
  const y0 = FLOOR - 0.2, y1 = FLOOR + TALL, mid = (y0 + y1) / 2;
  const share = shareOfSky();
  underSky(plaster, share, 0.6, 0.7, PITCH);
  const wall = (w: number, h: number, mat: THREE.Material = plaster) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.castShadow = m.receiveShadow = true; return m; };

  // the long walls: windows the whole length of the south one, the north one blind
  const south = glazed(-0.2, LENGTH + 0.2, windows, plaster, frame, pane);
  south.wall.position.z = -HALF;
  // the blind one is whole but for the doorways of the rooms behind it
  const north = new THREE.Group(), stretch = (a: number, b: number, low = y0) => { const m = wall(b - a, y1 - low); m.position.set((a + b) / 2, (low + y1) / 2, HALF); m.rotation.y = Math.PI; north.add(m); };
  let from = -0.2;
  for (const c of rooms) { stretch(from, c.x - c.gate / 2); from = c.x + c.gate / 2; stretch(c.x - c.gate / 2, from, FLOOR + c.gateHigh); }
  stretch(from, LENGTH + 0.2);
  // the ends: the door behind the visitor, and one more window at the far end of the centre line
  const door = wall(2 * HALF + 0.4, y1 - y0); door.position.set(0, mid, 0); door.rotation.y = Math.PI / 2;
  const far = glazed(-(HALF + 0.2), HALF + 0.2, [{ from: -2.1, to: 2.1, panes: 4 }], plaster, frame, pane);
  far.wall.position.x = LENGTH; far.wall.rotation.y = -Math.PI / 2;
  const lid = wall(LENGTH + 1.4, 2 * HALF + 1.4, underSky(new THREE.MeshLambertMaterial({ color: 0xf3f2ee }), share, 0.68, 0.56, PITCH));
  lid.rotation.x = Math.PI / 2; lid.position.set(LENGTH / 2, y1, 0);
  raw.add(south.wall, north, door, far.wall, lid);
  // a second skin over the ceiling, which only the shadow map ever sees. What throws a shadow on something nearer than the leeway of the map throws none:
  // without this the sun would come in along the top of every wall and beam
  const roof = wall(LENGTH + 2, 2 * HALF + 1.8); roof.rotation.x = Math.PI / 2; roof.position.set(LENGTH / 2, y1 + 0.45, 0); raw.add(roof);

  // the door itself: two dark leaves in a dark frame, shut
  const leaf = new THREE.MeshStandardMaterial({ color: 0x24282c, roughness: 0.5, metalness: 0.35 });
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; raw.add(m); return m; };
  const DW = 2.3, DH = 3.1;
  box(0.05, DH, DW - 0.04, 0.03, FLOOR + DH / 2, 0, leaf);
  for (const z of [-DW / 2 - 0.035, DW / 2 + 0.035]) box(0.1, DH + 0.07, 0.07, 0.05, FLOOR + (DH + 0.07) / 2, z, frame);
  box(0.1, 0.07, DW + 0.14, 0.05, FLOOR + DH + 0.035, 0, frame);
  box(0.062, DH - 0.04, 0.012, 0.03, FLOOR + DH / 2, 0, frame);
  for (const z of [-0.09, 0.09]) box(0.05, 0.9, 0.028, 0.085, FLOOR + 1.25, z, new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.3, metalness: 0.9 }));

  // the way into each room: a dark lining through the thickness of the wall
  for (const c of rooms) for (const geo of passage(c)) { const m = new THREE.Mesh(geo, frame); m.position.set(c.x, FLOOR, HALF); m.castShadow = m.receiveShadow = true; raw.add(m); }

  // cross walls: a panel either side of the opening and a deep beam over it
  const side = HALF - GATE / 2;
  for (const x of walls) {
    for (const s of [-1, 1]) box(WALL, y1 - y0, side + 0.2, x, mid, s * (GATE / 2 + (side + 0.2) / 2), plaster);
    box(WALL, y1 - (FLOOR + GATE_H), GATE, x, (y1 + FLOOR + GATE_H) / 2, 0, plaster);
  }

  // the ceiling lies on beams, one over every pier: from below one sees three sides of each
  const deep = 0.34, broad = 0.26;
  for (let x = PITCH; x < LENGTH - 1; x += PITCH) if (!walls.some((w) => Math.abs(w - x) < 0.6)) {
    const under = wall(broad, 2 * HALF); under.rotation.x = Math.PI / 2; under.position.set(x, y1 - deep, 0); raw.add(under);
    for (const f of [-1, 1]) { const m = wall(2 * HALF, deep); m.rotation.y = (f * Math.PI) / 2; m.position.set(x + (f * broad) / 2, y1 - deep / 2, 0); raw.add(m); }
  }

  // What a hall has overhead. Along the blind side a duct painted with the ceiling, from hall to hall, hung from the beams, with a grille in every
  // bay. Under the beams two dark rails for lamps, a few of which were left where the last show had them. A conduit with its boxes over the windows.
  // All of it is of the plaster or of the dark of the frames, so that it is drawn with them, and only the sides that are seen from below are there
  const DUCT = { r: 0.21, y: y1 - deep - 0.25, z: HALF - 0.95 }, RAIL = 2.35, under = y1 - deep;
  const hang = (geo: THREE.BufferGeometry, x: number, y: number, z: number, mat: THREE.Material) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; raw.add(m); return m; };
  const tube = (x0: number, x1: number, r: number) => hang(new THREE.CylinderGeometry(r, r, x1 - x0, 16, 1, true).rotateZ(Math.PI / 2), (x0 + x1) / 2, DUCT.y, DUCT.z, plaster);
  /** A small box against the ceiling: its underside and two long sides. */
  const lying = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material) => hang(trough(w, d, h).rotateX(Math.PI / 2), x, y, z, mat);
  const chance = (i: number, k: number) => Math.abs(Math.sin((i + 1) * k) * 43758.5453) % 1;
  bays.forEach((b, n) => {
    const a = b.from + (b.from ? WALL / 2 : 0), z = b.to - (b.to < LENGTH ? WALL / 2 : 0);
    tube(a, z, DUCT.r); lying(z - a, 0.02, 0.022, (a + z) / 2, y1 - 0.045, -HALF + 0.42, plaster);
    for (const s of [-1, 1]) lying(z - a - 0.5, 0.034, 0.036, (a + z) / 2, under - 0.018, s * RAIL, frame);
    for (let x = Math.ceil((a + 0.1) / PITCH) * PITCH, i = 0; x < z; x += PITCH, i++) {
      const id = n * 20 + i;
      if (!walls.some((w) => Math.abs(w - x) < 0.6)) for (const q of [-1, 1]) hang(new THREE.PlaneGeometry(0.014, 0.26).rotateY((q * Math.PI) / 2 - q * 0.6), x, under - 0.12, DUCT.z + q * DUCT.r, frame);
      if (x + PITCH / 2 < z) { tube(x + PITCH / 2 - 0.012, x + PITCH / 2 + 0.012, DUCT.r + 0.007); hang(new THREE.PlaneGeometry(0.5, 0.13).rotateY(Math.PI), x + PITCH / 2 - 0.75, DUCT.y - 0.13, DUCT.z - 0.172, frame).rotation.x = -0.65; }
      lying(0.09, 0.05, 0.09, x + 0.6, y1 - 0.03, -HALF + 0.42, plaster);
      // a lamp on the rail: a box that clips in, a yoke, and the head, turned to where something stood
      for (const s of [-1, 1]) for (let k = 0; k < 2; k++) if (chance(id * 4 + k + (s > 0 ? 2 : 0), 7.31) > 0.45) {
        const lx = x + 0.7 + k * 1.3 + chance(id + k, 3.17) * 0.9; if (lx > z - 0.5) continue;
        const ry = (chance(id + k, 5.71) - 0.5) * 1.8, rx = 0.45 + chance(id + k, 9.13) * 0.5, y = under - 0.036;
        lying(0.13, 0.03, 0.034, lx, y - 0.015, s * RAIL, frame); hang(new THREE.CylinderGeometry(0.007, 0.007, 0.09, 3, 1, true), lx, y - 0.07, s * RAIL, frame);
        hang(new THREE.CylinderGeometry(0.043, 0.038, 0.17, 8), lx, y - 0.15, s * RAIL, frame).rotation.set(s * rx, s * ry, 0, 'YXZ');
      }
      // a smoke detector to a bay
      hang(new THREE.CylinderGeometry(0.055, 0.045, 0.04, 10), x + 1.3, y1 - 0.02, 0.4, plaster);
    }
  });

  // the soft shadow where two surfaces meet, along every wall, top and foot, and up every corner
  const tops = crease(1, 0.7, 0.3), feet = crease(1, 0.3, 0.3, 0.07), ups = crease(1, 0.6, 0.22);
  const strip = (like: THREE.Mesh, len: number, wide: number, x: number, y: number, z: number, ry: number, rz = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, wide), like.material); m.position.set(x, y, z); m.rotation.set(0, ry, rz, 'YXZ'); raw.add(m);
  };
  /** One face of a wall: `ry` turns it to look into the room, `len` is how far it runs, `at` its middle. */
  const edges = (len: number, x: number, z: number, ry: number, corners = true, foot = true) => {
    const out = new THREE.Vector3(0, 0, 0.004).applyAxisAngle(UP, ry), along = new THREE.Vector3(1, 0, 0).applyAxisAngle(UP, ry);
    strip(tops, len, 0.7, x + out.x, y1 - 0.35, z + out.z, ry);
    if (foot) strip(feet, len, 0.3, x + out.x, FLOOR + 0.15, z + out.z, ry, Math.PI);
    if (corners) for (const end of [-1, 1]) strip(ups, TALL, 0.48, x + out.x + along.x * end * (len / 2 - 0.24), FLOOR + TALL / 2, z + out.z + along.z * end * (len / 2 - 0.24), ry, (-end * Math.PI) / 2);
  };
  edges(2 * HALF, 0, 0, Math.PI / 2); edges(2 * HALF, LENGTH, 0, -Math.PI / 2);
  bays.forEach((b) => {
    const a = b.from + (b.from ? WALL / 2 : 0), z = b.to - (b.to < LENGTH ? WALL / 2 : 0);
    edges(z - a, (a + z) / 2, -HALF, 0); edges(z - a, (a + z) / 2, HALF, Math.PI, true, false);
    // along the foot of the blind wall, but not across a doorway
    let on = a;
    for (const c of [...rooms.filter((q) => q.x > a && q.x < z), undefined]) { const end = c ? c.x - c.gate / 2 - 0.07 : z; strip(feet, end - on, 0.3, (on + end) / 2, FLOOR + 0.15, HALF - 0.004, Math.PI, Math.PI); if (c) on = c.x + c.gate / 2 + 0.07; }
  });
  for (const x of walls) for (const [f, ry] of [[-1, -Math.PI / 2], [1, Math.PI / 2]] as const) {
    edges(2 * HALF, x + (f * WALL) / 2, 0, ry, true, false);
    for (const s of [-1, 1]) strip(feet, side, 0.3, x + f * (WALL / 2 + 0.004), FLOOR + 0.15, s * (GATE / 2 + side / 2), ry, Math.PI);
  }

  // the ends of the cross walls, in each doorway: the same shadow gap, and the shade over it
  for (const x of walls) for (const s of [-1, 1]) strip(feet, WALL + 0.012, 0.3, x, FLOOR + 0.15, s * (GATE / 2 - 0.004), s < 0 ? 0 : Math.PI, Math.PI);
  // and on the floor along the foot of every wall, where the wall keeps half of the light away
  const lies = (len: number, x: number, z: number, ry: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.55), tops.material); m.rotation.set(-Math.PI / 2, 0, ry, 'YXZ'); m.position.set(x, FLOOR + 0.004, z); raw.add(m); };
  lies(LENGTH, LENGTH / 2, -HALF + 0.275, 0); lies(LENGTH, LENGTH / 2, HALF - 0.275, Math.PI);
  for (const x of walls) for (const s of [-1, 1]) { lies(side, x + WALL / 2 + 0.275, s * (GATE / 2 + side / 2), Math.PI / 2); lies(side, x - WALL / 2 - 0.275, s * (GATE / 2 + side / 2), -Math.PI / 2); lies(WALL, x, s * (GATE / 2 - 0.275), s < 0 ? 0 : Math.PI); }

  const shell = fuse(raw);
  g.add(shell);

  // over each opening, on both faces of the wall: the hall you are about to walk into
  const signs: THREE.Mesh[] = [];
  walls.forEach((x, i) => {
    for (const [f, hall] of [[-1, i + 2], [1, i + 1]] as const) {
      const s = o.signs[hall - 1];
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1), new THREE.MeshStandardMaterial({ map: plate(s, o.display), roughness: 0.2, alphaTest: 0.5 }));
      m.position.set(x + f * (WALL / 2 + 0.012), FLOOR + (GATE_H + TALL) / 2, 0); m.rotation.y = (f * Math.PI) / 2; m.receiveShadow = true;
      signs.push(m); shell.add(m);
    }
  });

  // on the blind wall just inside each doorway: the name of the hall you are standing in, large
  bays.forEach((b) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1), new THREE.MeshStandardMaterial({ map: plate(o.signs[b.hall - 1], o.display), roughness: 0.2, alphaTest: 0.5 }));
    m.position.set(plateAt(b.hall), FLOOR + 3.1, HALF - 0.014); m.rotation.y = Math.PI; m.receiveShadow = true;
    signs.push(m); shell.add(m);
  });

  // behind each doorway the dark, for the room itself comes with its piece. Over it the name of what is in there, on the enamel of the hall
  for (const c of rooms) {
    const inside = dark(ROOMS[c.id]); inside.position.set(c.x, FLOOR, c.z0 + ROOMS[c.id].front); inside.rotation.y = Math.PI; shell.add(inside);
    const hall = placeOf(c.id)!.hall, m = new THREE.Mesh(new THREE.PlaneGeometry(2.16, 0.6), new THREE.MeshStandardMaterial({ map: plate({ ...o.signs[hall - 1], name: o.names?.[c.id] ?? c.id }, o.display, false), roughness: 0.34, alphaTest: 0.5 }));
    m.position.set(c.x, FLOOR + c.gateHigh + 0.6, HALF - 0.014); m.rotation.y = Math.PI; m.receiveShadow = true;
    signs.push(m); shell.add(m);
  }

  // the floor: one slab, polished, the whole length
  const ground = slab(o.lite);
  const fw = LENGTH + 0.3, fd = 2 * HALF + 0.3;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(fw, fd), wear(ground, [fw, fd], [6.5, 6.5], { bump: 0, rough: 1 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(LENGTH / 2, FLOOR, 0); floor.receiveShadow = true;
  shell.add(floor);
  const mirrored = o.lite ? undefined : mirror(floor, [floor]);
  underSky(floor.material as THREE.MeshStandardMaterial, share);
  // the people: ink portraits on the wall behind the piece they worked on
  const decals = buildDecals({ lite: o.lite, names: o.names ?? {}, text: o.text ?? o.display });
  if (decals.mesh) shell.add(decals.mesh);
  // the trails: a painted line down the aisle for each, with a spur and a dot at every piece it stops at
  trails.forEach((trail, layer) => {
    const stops = trail.stops.map((id) => placeOf(id)).filter((p) => !!p);
    if (!stops.length) return;
    // where the spur of one trail crosses the line of another, the later trail is the upper coat of paint
    const lift = -4 - 2 * layer;
    const paint = new THREE.MeshStandardMaterial({ color: trail.colour, roughness: 0.5, metalness: 0, polygonOffset: true, polygonOffsetFactor: lift, polygonOffsetUnits: lift });
    const strip = (x1: number, z1: number, x2: number, z2: number, wide = 0.1) => {
      const g = new THREE.PlaneGeometry(Math.hypot(x2 - x1, z2 - z1) + wide, wide);
      g.rotateX(-Math.PI / 2); g.rotateY(-Math.atan2(z2 - z1, x2 - x1)); g.translate((x1 + x2) / 2, FLOOR + 0.014, (z1 + z2) / 2);
      return g;
    };
    const parts: THREE.BufferGeometry[] = [strip(DOOR.x, trail.lane, Math.max(...stops.map((p) => p.x + trail.spur)), trail.lane)];
    for (const p of stops) {
      // each trail has its own place in front of a block, so that two that stop there lie side by side. A piece with a room
      // has its dot before the doorway: inside it is dark, no floor shows, and the paint would seem to float
      const x = p.x + trail.spur, end = p.room ? HALF - 0.5 : p.z - p.side * (deepOf(p.plinth) / 2 + 0.34);
      parts.push(strip(x, trail.lane, x, end));
      const dot = new THREE.CircleGeometry(0.21, 32); dot.rotateX(-Math.PI / 2); dot.translate(x, FLOOR + 0.015, end);
      parts.push(dot);
    }
    const line = new THREE.Mesh(mergeGeometries(parts.map((g) => g.toNonIndexed())), paint);
    line.receiveShadow = true;
    shell.add(line);
  });

  // outside: the same land and sky, turned with the plot, and big enough to stand beyond the far end of the hall
  const out = vista();
  out.group.rotation.y = TURN; out.group.scale.setScalar(2.6);
  g.add(out.group);
  const sunward = toward(slant(SUN_AT)).applyAxisAngle(UP, TURN);

  // light: the sun through the south windows, and the sky. One shadow map for the whole building, laid along it.
  const sun = new THREE.DirectionalLight(0xffffff, 0);
  const centre = new THREE.Vector3(LENGTH / 2, FLOOR + TALL / 2, 0);
  sun.target.position.copy(centre);
  sun.castShadow = true;
  const cam = sun.shadow.camera;
  cam.up.set(1, 0, 0);
  const seen = new THREE.Box3(), corner = new THREE.Vector3(), inv = new THREE.Matrix4(), way = new THREE.Vector3(), was = new THREE.Vector3();
  /** How far along the building the map reaches. */
  let reach: [number, number] = [-1, LENGTH + 1];
  /** Turn the lamp to where the light now comes from, and lay its shadow map over the building again. True if it had moved. */
  const aim = (to: THREE.Vector3): boolean => {
    if (to.distanceToSquared(was) < 1e-7) return false;
    was.copy(to); sun.position.copy(to).multiplyScalar(120).add(centre); seen.makeEmpty();
    cam.position.copy(sun.position); cam.lookAt(centre); cam.updateMatrixWorld(); inv.copy(cam.matrixWorld).invert();
    for (const x of reach) for (const y of [FLOOR - 0.4, y1 + 0.4]) for (const z of [-HALF - 0.6, HALF + 0.4]) seen.expandByPoint(corner.set(x, y, z).applyMatrix4(inv));
    cam.left = seen.min.x; cam.right = seen.max.x; cam.bottom = seen.min.y; cam.top = seen.max.y; cam.near = -seen.max.z - 2; cam.far = -seen.min.z + 2;
    cam.updateProjectionMatrix();
    return true;
  };
  aim(sunward);
  const long = o.lite ? 2048 : 4096, across = Math.ceil((long * (seen.max.x - seen.min.x)) / (seen.max.y - seen.min.y) / 64) * 64;
  /** The fineness of the map, and the leeway a shadow needs at that fineness. Up close they are those of the room of a single piece. */
  const grain = (near: boolean) => {
    if (near) sun.shadow.mapSize.set(o.lite ? 1024 : 1536, o.lite ? 2048 : 3072); else sun.shadow.mapSize.set(across, long);
    sun.shadow.radius = near ? 2 : o.lite ? 1.2 : 1.6;
    sun.shadow.bias = near ? -0.0005 : -0.0002; sun.shadow.normalBias = near ? 0.035 : o.lite ? 0.09 : 0.05;
    sun.shadow.intensity = near ? 2 : 1;
    // a map of another size is another map
    sun.shadow.map?.depthTexture?.dispose(); sun.shadow.map?.dispose(); sun.shadow.map = null;
  };
  grain(false);
  const sky = new THREE.HemisphereLight(0xffffff, 0xffffff, 0);
  const fill = new THREE.DirectionalLight(0xeef2f8, 0); fill.position.set(3, 3, 8);                          // what the blind wall returns
  g.add(sun, sun.target, sky, fill);

  // what polished things on a block see around them: a row of bright windows to the south, pale walls, a grey floor
  const around = new THREE.Scene();
  const flat = (c: number, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide });
  const room = new THREE.Mesh(new THREE.BoxGeometry(22, TALL, 2 * HALF), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xc9c8c3).multiplyScalar(0.62), side: THREE.BackSide }));
  room.position.y = FLOOR + TALL / 2;
  const underfoot = new THREE.Mesh(new THREE.PlaneGeometry(22, 2 * HALF), flat(0x8e918c, 0.4)); underfoot.rotation.x = -Math.PI / 2; underfoot.position.y = FLOOR + 0.01;
  around.add(room, underfoot);
  for (let x = -8.8; x < 9; x += 4.4) { const m = new THREE.Mesh(new THREE.PlaneGeometry(WINDOW, HEAD - SILL), flat(0xe6edf2, 2.6)); m.position.set(x, FLOOR + (SILL + HEAD) / 2, -HALF + 0.02); around.add(m); }
  // the sun itself, where it stands in one of those windows
  const glare = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), flat(0xffe6c0, 26));
  glare.position.copy(sunward).multiplyScalar((-HALF + 0.04) / sunward.z); around.add(glare);

  return { hung: decals.hung, hanging: decals.hanging, hang: decals.hang, put: decals.put, sendForRest: () => decals.send(), sendForNear: (x) => decals.send(x),
    group: g, shell, surroundings: around, sunward, sun, ready: out.ready, settle: out.settle,
    prepare: mirrored?.prepare,
    reflect: (on) => mirrored?.show(on),
    focus: (x) => {
      reach = x === undefined ? [-1, LENGTH + 1] : [x - 14, x + 14];
      grain(x !== undefined);
      const to = sun.position.clone().sub(centre).normalize();
      centre.x = x ?? LENGTH / 2; sun.target.position.copy(centre); sun.target.updateMatrixWorld();
      was.set(0, 0, 0); aim(to);
    },
    follow: (eye) => {
      out.group.position.set(eye.x, 0, eye.z);
      // the land goes with whoever walks, since the hall is far longer than the view is deep. A little of the walk is let through, so that near roofs still pass before far ones
      way.set((eye.x - LENGTH / 2) * 0.09, 0, eye.z * 0.3).applyAxisAngle(UP, -TURN); out.walk(way.x, 0, way.z);
    },
    light: (now, scene, dt) => {
      const e = now.day;
      // by night the moon and the sky are a little brighter than in the room of one piece: a hall this long has to be read to its far end
      shine(sun, now, 3.4, 1.35); const moved = aim(toward(slant(lampAt(now)), way).applyAxisAngle(UP, TURN));
      sky.color.copy(NIGHT.sky).lerp(DAY.sky, e).lerp(DUSK.sky, now.warm * 0.8); sky.groundColor.copy(NIGHT.ground).lerp(DAY.ground, e).lerp(DUSK.ground, now.warm * 0.6); sky.intensity = 0.9 + 1.02 * e;
      fill.color.copy(DAY.sky).lerp(DUSK.sun, now.warm); fill.intensity = 0.2 * e + 0.34 * now.warm * (0.25 + 0.75 * e);
      scene.environmentIntensity = 0.085 + 0.45 * e;
      out.set({ ...now, sun: { ...now.sun, ...slant(now.sun) } }, dt); pane.hour(now);
      return moved;
    },
    dispose: () => {
      mirrored?.dispose(); share.texture.dispose();
      sun.shadow.dispose();
      g.traverse((obj) => {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose?.();
        for (const mat of (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) as THREE.Material[]) {
          for (const v of Object.values(mat)) if (v && (v as THREE.Texture).isTexture) (v as THREE.Texture).dispose();
          // the land and the sky keep their pictures in uniforms
          for (const u of Object.values((mat as THREE.ShaderMaterial).uniforms ?? {})) if ((u.value as THREE.Texture | null)?.isTexture) (u.value as THREE.Texture).dispose();
          mat.dispose();
        }
      });
      around.traverse((obj) => { const m = obj as THREE.Mesh; m.geometry?.dispose?.(); (m.material as THREE.Material | undefined)?.dispose?.(); });
    },
  };
}
