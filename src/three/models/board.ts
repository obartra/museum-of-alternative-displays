import { G, THREE, played, screen, type Built } from '../kit';
import { coloured, painted, realSize, type Paint } from '../scale';
import { now } from '../../sims/draw';
import { plinthOf } from '../plinths';
import { flapClock } from './h1';

/**
 * The departures board of hall 1, at its real size: nine rows of thirty-five flaps on two posts, 2.6 m wide, with the clock on top of it.
 * One module is 73.6 mm wide and 152.4 mm high and its letters stand 63.5 mm, as in the boards that are still made
 * (Oat Foundry). A board that hung in an airport was larger: MoMA's, by Solari di Udine, is 330 x 167 cm.
 */
const COLS = 35, ROWS = 9, PX = 0.0736, PY = 0.1524, FW = 0.056, FH = 0.0943;
/** One unit of the clock's own drawing, in metres: its figures stand 0.566 of them high. */
const CLOCK = 0.0635 / 0.566;
const FONT = '"Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif';
/** What is printed on the flaps, in the order in which they come round. */
const DRUM = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:', ACROSS = 8, DOWN = Math.ceil(DRUM.length / ACROSS);
/** How long one flap takes to fall. */
const FALL = 0.055;

const CITIES = ['BARCELONA', 'UDINE', 'LIEGE', 'LLEIDA', 'PARIS', 'MILANO', 'GIRONA', 'PRAHA', 'LISBOA', 'ZURICH', 'VALENCIA', 'TRIESTE', 'MADRID', 'WIEN', 'MARSEILLE', 'TORINO', 'SEVILLA', 'LYON', 'NAPOLI', 'BOLOGNA'];
const LINES = ['R4', 'IC', 'R12', 'AVE', 'EC', 'R5'];
const some = (n: number, salt: number) => { const x = Math.sin(n * 12.9898 + salt * 78.233) * 43758.5453; return x - Math.floor(x); };
/** The next trains: one leaves in two minutes out of three. Between them, now and then, one is sent to another platform. */
function timetable(h: number, m: number, s: number): string[] {
  const at = h * 60 + m, rows: string[] = [];
  for (let k = at + 1; rows.length < ROWS; k++) {
    const t = k % 1440;
    if (some(t, 1) < 0.34) continue;
    const moved = s >= 30 && Math.floor(some(at, 5) * ROWS) === rows.length ? 1 : 0;
    const n = (t * 7 + Math.floor(t / 20)) % CITIES.length, city = CITIES[n], via = CITIES[(n + 1 + Math.floor(some(t, 4) * (CITIES.length - 1))) % CITIES.length], line = LINES[Math.floor(some(t, 2) * LINES.length)];
    rows.push(`${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')} ${city.padEnd(9)} VIA ${via.padEnd(9)} ${line.padEnd(3)} ${1 + ((Math.floor(some(t, 3) * 9) + moved * 4) % 9)}`);
  }
  return rows;
}

/** Split-flap: a departures board, with a clock on it whose case is open, so that the drums can be seen at work. */
export function splitFlap(): Built {
  const clock = flapClock();
  const N = COLS * ROWS, W = COLS * PX, HEAD = 0.125, FOOT = 0.66, H = ROWS * PY + HEAD + 0.035, front = 0.075, face = front - 0.012;
  const x0 = -W / 2, top = FOOT + H - HEAD;
  // the alphabet, and under it the heading of the board, all on one sheet
  const CW = 96, CH = Math.round((CW * FH) / FW), SW = CW * ACROSS, HH = Math.round((SW * 2 * HEAD * 0.62) / W), SH = CH * DOWN + 8 + HH * 2, atlas = screen(SW, SH), g = atlas.ctx;
  g.fillStyle = '#17191b'; g.fillRect(0, 0, SW, SH); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `800 ${CH * 0.94}px ${FONT}`;
  [...DRUM].forEach((c, i) => {
    const x = (i % ACROSS) * CW, y = Math.floor(i / ACROSS) * CH;
    g.fillStyle = '#f3f1e9'; g.fillText(c, x + CW / 2, y + CH * 0.55, CW * 0.9);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x, y + CH / 2, CW, CH * 0.05);
    g.fillStyle = '#050505'; g.fillRect(x, y + CH / 2 - 1.5, CW, 3);
  });
  // the heading is as wide as two sheets, and is printed on two lines
  g.fillStyle = '#f0c21c'; g.font = `800 ${HH * 0.92}px ${FONT}`; g.textAlign = 'left';
  const line = (k: number) => CH * DOWN + 8 + HH * (k + 0.55);
  g.fillText('SORTIDES   DEPARTURES', 4, line(0)); g.textAlign = 'right'; g.fillText('PARTENZE   ABFAHRT', SW - 4, line(1));
  atlas.tex.generateMipmaps = true; atlas.tex.anisotropy = 8; atlas.tex.needsUpdate = true;

  // Every flap that is seen, four halves to a module: the one that stands, the one that hangs, and the two sides of the
  // one that is falling. It is one shape, and only what falls is written again.
  const pos = new Float32Array((N * 4 + 2) * 12), nor = new Float32Array(pos.length), uv = new Float32Array((N * 4 + 2) * 8), idx: number[] = [];
  const write = (q: number, p: number[], n: [number, number]) => { pos.set(p, q * 12); for (let i = 0; i < 4; i++) { nor[q * 12 + i * 3 + 1] = n[0]; nor[q * 12 + i * 3 + 2] = n[1]; } };
  /** Which half of which sign: its corners run from the lower left round to the upper left. */
  const print = (q: number, c: number, upper: boolean) => {
    const a = (c % ACROSS) * CW, b = Math.floor(c / ACROSS) * CH + (upper ? 0 : CH / 2), u0 = (a + 1) / SW, u1 = (a + CW - 1) / SW, v1 = 1 - (b + 0.5) / SH, v0 = 1 - (b + CH / 2 - 0.5) / SH;
    uv.set([u0, v0, u1, v0, u1, v1, u0, v1], q * 8);
  };
  const mid = (i: number): [number, number] => [x0 + ((i % COLS) + 0.5) * PX, top - (Math.floor(i / COLS) + 0.5) * PY];
  const half = FH / 2 - 0.0008;
  const flat = (q: number, i: number, upper: boolean, z: number) => { const [x, y] = mid(i), a = upper ? y + 0.0008 : y - FH / 2, b = a + half; write(q, [x - FW / 2, a, z, x + FW / 2, a, z, x + FW / 2, b, z, x - FW / 2, b, z], [0, 1]); };
  /** The falling flap, `a` radians on its way from standing to hanging. */
  const swing = (i: number, a: number) => {
    const [x, y] = mid(i), l = x - FW / 2, r = x + FW / 2, s = Math.sin(a), c = Math.cos(a), ye = y + c * half, ze = face + 0.0016 + s * half, zh = face + 0.0016;
    write(i * 4 + 2, [l, y, zh, r, y, zh, r, ye, ze, l, ye, ze], [-s, c]);
    // its back carries the lower half of the next sign: right way up when it hangs
    write(i * 4 + 3, [l, ye, ze - 0.0004, r, ye, ze - 0.0004, r, y, zh - 0.0004, l, y, zh - 0.0004], [s, -c]);
  };
  for (let q = 0; q < N * 4 + 2; q++) idx.push(q * 4, q * 4 + 1, q * 4 + 2, q * 4, q * 4 + 2, q * 4 + 3);
  const shown = new Uint8Array(N), wanted = new Uint8Array(N), fall = new Float32Array(N).fill(1);
  const rest = (i: number) => { const c = shown[i]; print(i * 4, c, true); print(i * 4 + 1, c, false); print(i * 4 + 2, c, true); print(i * 4 + 3, c, false); swing(i, 0); };
  let stamp = '';
  const ask = () => { const n = now(), key = `${n.hhmm}${n.s >= 30}`; if (key === stamp) return; stamp = key; timetable(n.h, n.m, n.s).forEach((row, r) => { for (let c = 0; c < COLS; c++) wanted[r * COLS + c] = Math.max(0, DRUM.indexOf(row[c] ?? ' ')); }); };
  ask(); shown.set(wanted);
  for (let i = 0; i < N; i++) { flat(i * 4, i, true, face); flat(i * 4 + 1, i, false, face); rest(i); }
  for (const k of [0, 1]) {
    const w = W / 2, h = (HH * w) / SW, x = x0 + k * w, y = top + HEAD * 0.5 - h / 2, z = front + 0.0075, a = CH * DOWN + 8 + HH * k;
    write(N * 4 + k, [x, y, z, x + w, y, z, x + w, y + h, z, x, y + h, z], [0, 1]);
    uv.set([0, 1 - (a + HH) / SH, 1, 1 - (a + HH) / SH, 1, 1 - a / SH, 0, 1 - a / SH], (N * 4 + k) * 8);
  }
  const geo = new THREE.BufferGeometry(), P = new THREE.BufferAttribute(pos, 3), NO = new THREE.BufferAttribute(nor, 3), U = new THREE.BufferAttribute(uv, 2);
  geo.setAttribute('position', P); geo.setAttribute('normal', NO); geo.setAttribute('uv', U); geo.setIndex(idx);
  geo.boundingBox = new THREE.Box3(new THREE.Vector3(x0, FOOT, 0), new THREE.Vector3(-x0, FOOT + H, front + 0.05)); geo.boundingSphere = geo.boundingBox.getBoundingSphere(new THREE.Sphere());
  const flaps = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: atlas.tex, roughness: 0.62 })); flaps.userData.loose = true;

  // the case: sheet steel, painted. In front, a grid of bars leaves a window to every module
  const DARK: Paint = 0x1c1f23, INK: Paint = 0x15130f, STEEL: Paint = 0x3a3f45, parts: [THREE.BufferGeometry, Paint][] = [];
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, c: Paint) => parts.push([new THREE.BoxGeometry(w, h, d).translate(x, y, z), c]);
  const E = 0.018, wide = W + 2 * E;
  box(wide, H, 0.135, 0, FOOT + H / 2, -0.0175, INK);
  for (const s of [-1, 1]) box(E, H, 0.175, s * (W / 2 + E / 2), FOOT + H / 2, 0, DARK);
  box(wide, 0.012, 0.175, 0, FOOT + H + 0.006, 0, DARK); box(wide, 0.012, 0.175, 0, FOOT - 0.006, 0, DARK);
  for (let c = 0; c <= COLS; c++) box(PX - FW - 0.002, ROWS * PY, 0.022, x0 + c * PX, top - (ROWS * PY) / 2, front - 0.005, DARK);
  for (let r = 0; r <= ROWS; r++) box(W, PY - FH - 0.006, 0.026, 0, top - r * PY, front - 0.004, DARK);
  box(W, HEAD, 0.03, 0, top + HEAD / 2, front - 0.008, DARK);
  // behind: four doors on hinges, and a rail to lift it by
  for (let k = 0; k < 4; k++) { const x = x0 + (k + 0.5) * (W / 4); box(W / 4 - 0.012, H - 0.06, 0.006, x, FOOT + H / 2, -0.088, STEEL); box(0.012, 0.09, 0.012, x + W / 8 - 0.05, FOOT + H / 2, -0.095, DARK); }
  // two square posts, each on a flat bar that lies across, and between them a third bar
  for (const s of [-1, 1]) { box(0.16, 0.016, 0.86, s * 0.98, 0.008, 0, STEEL); box(0.08, FOOT, 0.08, s * 0.98, FOOT / 2, 0, STEEL); for (const z of [-0.34, 0.34]) box(0.03, 0.012, 0.03, s * 0.98, 0.022, z, DARK); }
  box(1.96 - 0.08, 0.05, 0.03, 0, 0.2, 0, STEEL);
  const body = new THREE.Mesh(coloured(...parts), painted(0.55, 0.15));

  // the clock stands on the case, at its right end: over the platforms, where the eye of a reader comes to rest
  const up = FOOT + H + 0.012, c = clock.root;
  c.scale.setScalar(CLOCK); c.updateMatrixWorld(true);
  c.position.set(W / 2 - 0.3, up + 1.02 * CLOCK, 0.012);
  const root = G.group(flaps, body, c), v = (x: number, y: number, z: number): [number, number, number] => [c.position.x + x * CLOCK, c.position.y + y * CLOCK, c.position.z + z * CLOCK];

  // The whole board changes: every module runs on to its blank flap, the rows one after the other, and then to the trains of another hour
  const change = played('change', 13);
  let other: string[] = [], turn = 0, was = -1;
  const sweep = (p: number) => {
    if (p < 0) { if (was >= 0) { was = -1; stamp = ''; ask(); } return; }
    if (was < 0 || p < was) { const n = now(); turn += 1; other = timetable((n.h + 5 * turn) % 24, (n.m + 17 * turn) % 60, 0); }
    was = p;
    for (let i = 0; i < N; i++) { const r = Math.floor(i / COLS), c = i % COLS, late = r * 0.13 + c * 0.014; if (p > 3.4 + late) wanted[i] = Math.max(0, DRUM.indexOf(other[r][c] ?? ' ')); else if (p > 0.7 + late) wanted[i] = 0; }
  };
  let last = Number.NaN;
  return realSize({
    root, inDark: 'vanishes', view: [18, 8], narrow: 1.05,
    views: {
      change: { at: [-1.55, 1.62, 2.35], to: [-0.12, 1.36, 0], fov: 44, play: 0.3 },
      flaps: { at: v(2.3, 1.25, 1.05), to: v(1.4, 0.15, -0.05) },
    },
    update: (env) => {
      const { t } = env;
      clock.update(t);
      const dt = Number.isNaN(last) ? 0 : THREE.MathUtils.clamp(t - last, 0, 0.1); last = t;
      const p = change(env); if (p < 0) ask(); sweep(p);
      let moved = false;
      for (let i = 0; i < N; i++) {
        if (fall[i] >= 1 && shown[i] === wanted[i]) continue;
        moved = true;
        const next = (shown[i] + 1) % DRUM.length;
        // they all start together, but no two motors run quite alike
        if (fall[i] >= 1) { fall[i] = 0; print(i * 4, next, true); print(i * 4 + 3, next, false); }
        fall[i] += (dt / FALL) * (0.85 + 0.3 * some(i, 9));
        if (fall[i] >= 1) { shown[i] = next; rest(i); } else swing(i, Math.PI * fall[i] ** 1.6);
      }
      if (moved) P.needsUpdate = NO.needsUpdate = U.needsUpdate = true;
    },
  }, 1, plinthOf('split-flap'));
}
