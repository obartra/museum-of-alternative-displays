import { NOISE, THREE } from './kit';

/**
 * What the windows look out on: Montserrat across the roofs of a Catalan town, by day and by night.
 * Painted here, not photographed. The eastern three quarters of the ridge follow a photograph of the
 * massif taken from the north; the western end is drawn from the same hand to finish it.
 * The south windows frame the mountain. The east windows let the sun in, and later the moon.
 */

type RGB = [number, number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c: RGB, a = 1) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;

/** Directions are compass bearings: north is +z, east is -x, so that the mountain stands to the south, behind the stand. */
const AZ0 = 20, AZ1 = 262, SPLIT = 112, USPLIT = 0.2;
const EL0 = -19, EL1 = 7.5;
/** The stage is looked at from a little above, so the land is hung low: the mountain then stands in the window and not above it. */
const RADIUS = 90, DIP = 5.2, EYE = 1.7 - 90 * Math.tan(rad(DIP));
const SUN_AZ = 70, SUN_EL = 14;

/** Where the light comes from: low in the east-north-east, as on an early summer morning. The moon keeps the same place. */
export const SUN = new THREE.Vector3(-Math.sin(rad(SUN_AZ)) * Math.cos(rad(SUN_EL)), Math.sin(rad(SUN_EL)), Math.cos(rad(SUN_AZ)) * Math.cos(rad(SUN_EL)));

/** The skyline of Montserrat from the north, east to west, as a fraction of its height. Measured off a photograph. */
const RIDGE = [3, 8, 13, 16, 16, 17, 18, 19, 21, 23, 26, 27, 27, 31, 33, 35, 35, 38, 38, 39, 40, 41, 43, 44, 45, 47, 52, 54, 57, 60, 67, 69, 70, 70, 71, 71, 66, 64, 61, 62, 60, 62, 66, 67, 66, 61, 58, 58, 58, 60, 62, 63, 65, 66, 68, 70, 71, 70, 74, 78, 77, 75, 72, 79, 80, 78, 76, 74, 74, 81, 84, 89, 93, 92, 89, 88, 87, 86, 89, 92, 93, 93, 93, 98, 99, 93, 84, 79, 78, 81, 84, 76, 73, 78, 85, 95, 98, 98, 96, 94, 97, 94, 95, 92, 91, 91, 91, 94, 88, 86, 83, 81, 82, 80, 75, 75, 75, 72, 68, 68, 69, 71, 71, 71, 72, 72, 73, 74, 74, 75, 83, 86, 92, 93, 91, 88, 89, 93, 91, 92, 84, 85, 86, 85, 83, 82, 80, 79, 77, 77, 77, 84, 87, 88, 84, 86, 87, 84, 84, 86, 81, 78, 79, 81, 80, 68, 61, 58, 54, 52, 50];
/** The western end, past the edge of that photograph: the needles, then the fall to the pass. */
const WEST = [50, 46, 53, 63, 55, 49, 66, 75, 61, 54, 70, 82, 67, 57, 62, 73, 60, 49, 55, 44, 37, 41, 31, 24, 19, 13, 8, 4, 0];
const M_EAST = 121, M_WEST = 153, M_END = 165, M_BASE = -0.35, M_TALL = 4.3;

/** A smooth curve through evenly spaced samples, so that towers have round heads and not points. */
function through(v: number[], f: number): number {
  const i = Math.min(v.length - 2, Math.max(0, Math.floor(f))), t = f - i;
  const p0 = v[Math.max(0, i - 1)], p1 = v[i], p2 = v[i + 1], p3 = v[Math.min(v.length - 1, i + 2)];
  return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t) / 100;
}

function ridge(az: number): number {
  if (az < M_EAST - 3 || az > M_END) return 0;
  if (az < M_EAST) return (0.03 * (az - (M_EAST - 3))) / 3;
  if (az <= M_WEST) return Math.max(0, through(RIDGE, ((az - M_EAST) / (M_WEST - M_EAST)) * (RIDGE.length - 1)));
  return Math.max(0, through(WEST, ((az - M_WEST) / (M_END - M_WEST)) * (WEST.length - 1)));
}

function noise1(seed: number): (x: number) => number {
  const r = rng(seed), v = Array.from({ length: 512 }, () => r());
  const n = (x: number) => { const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f); return v[i & 511] * (1 - s) + v[(i + 1) & 511] * s; };
  return (x) => n(x) * 0.52 + n(x * 2.03 + 17) * 0.26 + n(x * 4.1 + 31) * 0.14 + n(x * 8.3 + 5) * 0.08;
}

/**
 * The land from the window, far to near. The sky is left clear: it is drawn behind, by the dome.
 * Two pictures come out of one pass: the land by day, and at half the size what the lights that are on in it at night
 * show. It is painted a little at a time, so the page never waits on it. All that makes the night (walls lit from the street,
 * roofs dark against the street behind them, the bloom of the lamps, the haze over the town) is in the picture, so it costs nothing to draw.
 */
function* paint(W: number, H: number): Generator<void, Land> {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  const lv = document.createElement('canvas'); lv.width = W / 2; lv.height = H / 2;
  // two sheets for the night: what gives light (l), and the light that falls on walls and streets (f). Whatever stands nearer is laid over both in black
  const l = lv.getContext('2d')!; l.scale(0.5, 0.5);
  const fv = document.createElement('canvas'); fv.width = lv.width; fv.height = lv.height;
  const f = fv.getContext('2d')!; f.scale(0.5, 0.5);
  for (const n of [l, f]) { n.fillStyle = '#000'; n.fillRect(0, 0, W, H); }
  /** Something nearer hides the lights behind it. */
  const hide = (shape: (n: CanvasRenderingContext2D) => void) => { for (const n of [l, f]) { n.globalCompositeOperation = 'source-over'; n.fillStyle = '#000'; n.beginPath(); shape(n); n.fill(); } };
  /** Light added round a point: `rx` wide and `ry` high. Each colour of glow is painted once and stamped from then on. */
  const stamps = new Map<string, HTMLCanvasElement>();
  const shine = (n: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, tone: RGB, a: number, tight = 0.3) => {
    const near = tone.map((v) => Math.min(255, Math.round(v / 20) * 20)) as RGB, key = `${near} ${tight}`;
    let s = stamps.get(key);
    if (!s) {
      s = document.createElement('canvas'); s.width = s.height = 48; stamps.set(key, s);
      const sc = s.getContext('2d')!, g = sc.createRadialGradient(24, 24, 0, 24, 24, 24);
      g.addColorStop(0, css(near)); g.addColorStop(tight, css(near, 0.36)); g.addColorStop(0.65, css(near, 0.08)); g.addColorStop(1, css(near, 0));
      sc.fillStyle = g; sc.fillRect(0, 0, 48, 48);
    }
    n.globalCompositeOperation = 'lighter'; n.globalAlpha = Math.min(1, a); n.drawImage(s, x - rx, y - ry, rx * 2, ry * 2);
    n.globalAlpha = 1; n.globalCompositeOperation = 'source-over';
  };
  const SODIUM: RGB = [255, 158, 74], LED: RGB = [255, 214, 164];
  const t0 = Math.tan(rad(EL0)), t1 = Math.tan(rad(EL1));
  const X = (az: number) => W * (az < SPLIT ? ((az - AZ0) / (SPLIT - AZ0)) * USPLIT : USPLIT + ((az - SPLIT) / (AZ1 - SPLIT)) * (1 - USPLIT));
  const AZ = (x: number) => { const u = x / W; return u < USPLIT ? AZ0 + (u / USPLIT) * (SPLIT - AZ0) : SPLIT + ((u - USPLIT) / (1 - USPLIT)) * (AZ1 - SPLIT); };
  const Y = (el: number) => H * (1 - (Math.tan(rad(el)) - t0) / (t1 - t0));
  const k = H / 704;                               // every size below was chosen at 704 rows
  /** The east end of the picture is squeezed sideways; things drawn there are squeezed to match. */
  const squeeze = (x: number) => (x < USPLIT * W ? (USPLIT / (SPLIT - AZ0)) / ((1 - USPLIT) / (AZ1 - SPLIT)) : 1);
  const HAZE: RGB = [208, 212, 212];
  const col = css;
  const under = (line: (az: number) => number, top: RGB, bottom: RGB, depth: number) => {
    c.beginPath(); c.moveTo(0, H);
    let hi = H;
    for (let x = 0; x <= W; x += 2) { const y = Y(line(AZ(x))); hi = Math.min(hi, y); c.lineTo(x, y); }
    c.lineTo(W, H); c.closePath();
    const g = c.createLinearGradient(0, hi, 0, hi + depth * k);
    g.addColorStop(0, col(top)); g.addColorStop(1, col(bottom));
    c.fillStyle = g; c.fill();
    hide((n) => { n.moveTo(0, H); for (let x = 0; x <= W; x += 6) n.lineTo(x, Y(line(AZ(x)))); n.lineTo(W, H); n.closePath(); });
  };

  // ---- ranges a long way off, the last blue before the sky
  const far1 = noise1(3), far2 = noise1(4);
  under((az) => 0.2 + 1.1 * far1(az * 0.045), [190, 200, 212], [200, 208, 215], 30);
  under((az) => -0.1 + 0.8 * far2(az * 0.08 + 9), [170, 183, 199], [188, 198, 208], 30);
  yield;

  // ---- the mountain
  const rough = noise1(7), long = noise1(8);
  const top = (az: number) => { const r = ridge(az); return r <= 0 ? -9 : M_BASE + M_TALL * r * (1 + 0.03 * (rough(az * 6) - 0.5)); };
  const x0 = X(M_EAST - 3), x1 = X(M_END), yBase = Y(M_BASE);
  c.save();
  c.beginPath(); c.moveTo(x0, yBase);
  for (let x = x0; x <= x1; x += 1) c.lineTo(x, Y(Math.max(M_BASE, top(AZ(x)))));
  c.lineTo(x1, yBase); c.lineTo(x1, Y(M_BASE - 1.2)); c.lineTo(x0, Y(M_BASE - 1.2)); c.closePath();
  const body = c.createLinearGradient(0, Y(M_BASE + M_TALL), 0, Y(M_BASE - 0.4));
  body.addColorStop(0, col([126, 137, 156])); body.addColorStop(0.55, col([140, 151, 168])); body.addColorStop(1, col([166, 175, 187]));
  c.fillStyle = body; c.fill(); c.clip();
  // the towers: where the crest climbs to the west a tower shows its eastern flank to the low sun, where it falls the flank is in shade
  const r = rng(21);
  for (let x = x0; x < x1; x += 2 * k) {
    const az = AZ(x), h = top(az), slope = (top(az + 0.1) - top(az - 0.1)) / 0.2;
    if (h < M_BASE + 0.15) continue;
    const yt = Y(h), len = (yBase - yt) * (0.5 + 0.4 * long(az * 1.7)), a = Math.min(0.55, Math.abs(slope) * 0.34) * (0.75 + 0.25 * r());
    if (a < 0.03) continue;
    const tint: RGB = slope > 0 ? [204, 208, 214] : [94, 106, 130];
    const g = c.createLinearGradient(0, yt, 0, yt + len);
    g.addColorStop(0, col(tint, a)); g.addColorStop(0.6, col(tint, a * 0.45)); g.addColorStop(1, col(tint, 0));
    c.fillStyle = g; c.fillRect(x, yt, 2 * k + 0.5, len);
  }
  // clefts between towers, and the bedding of the conglomerate
  for (let i = 0; i < 300; i++) {
    const az = M_EAST + r() * (M_END - M_EAST), h = top(az); if (h < M_BASE + 0.5) continue;
    const x = X(az), yt = Y(h) + r() * 10 * k;
    c.strokeStyle = col([80, 94, 124], 0.06 + r() * 0.14); c.lineWidth = (0.5 + r() * 1.6) * k;
    c.beginPath(); c.moveTo(x, yt); c.bezierCurveTo(x + (r() - 0.5) * 4 * k, yt + 16 * k, x + (r() - 0.5) * 6 * k, yt + 30 * k, x + (r() - 0.5) * 8 * k, yt + (26 + r() * 46) * k); c.stroke();
  }
  for (let i = 0; i < 8; i++) { const y = Y(M_BASE + M_TALL * (0.2 + i * 0.09)) + (r() - 0.5) * 4; c.fillStyle = col([96, 110, 138], 0.05 + r() * 0.05); c.fillRect(x0, y, x1 - x0, (1 + r() * 1.4) * k); }
  // scrub on the ledges between the pillars, broken and level, and the low sun on the rounded heads
  for (let i = 0; i < 900; i++) {
    const az = M_EAST + r() * (M_END - M_EAST), h = top(az), y = Y(M_BASE + (h - M_BASE) * Math.pow(r(), 0.8)), low = (yBase - y) / (yBase - Y(M_BASE + M_TALL));
    c.fillStyle = r() < 0.62 ? col([92, 108, 116], 0.1 + 0.2 * (1 - low)) : col([196, 192, 196], 0.1 + 0.16 * low);
    c.beginPath(); c.ellipse(X(az), y, (1.5 + r() * 5) * k, (0.6 + r() * 1.1) * k, (r() - 0.5) * 0.3, 0, 7); c.fill();
  }
  for (let x = x0; x < x1; x += 1.5 * k) { const az = AZ(x), h = top(az), face = top(az + 0.35) - top(az - 0.35); if (h < M_BASE + 0.4) continue; const g = c.createLinearGradient(0, Y(h), 0, Y(h) + 26 * k), a = 0.16 + Math.max(0, Math.min(0.34, face * 0.4)); g.addColorStop(0, col([255, 226, 196], a)); g.addColorStop(1, col([255, 226, 196], 0)); c.fillStyle = g; c.fillRect(x, Y(h), 1.5 * k + 0.5, 26 * k); }
  // pinewoods on the lower slopes, climbing unevenly
  const wood = noise1(9);
  c.beginPath(); c.moveTo(x0, Y(M_BASE - 1.2));
  for (let x = x0; x <= x1; x += 2) { const az = AZ(x); c.lineTo(x, Y(M_BASE + Math.min(top(az) - M_BASE, M_TALL * (0.12 + 0.3 * wood(az * 0.7))) * 0.92)); }
  c.lineTo(x1, Y(M_BASE - 1.2)); c.closePath();
  const pine = c.createLinearGradient(0, Y(M_BASE + M_TALL * 0.4), 0, yBase);
  pine.addColorStop(0, col([108, 124, 134], 0.7)); pine.addColorStop(1, col([134, 147, 152], 0.92));
  c.fillStyle = pine; c.fill();
  c.restore();
  yield;

  // tree tops seen from far above, each a dark side and a light one, on a cloth that repeats
  const tops = document.createElement('canvas'); tops.width = tops.height = 256;
  { const g = tops.getContext('2d')!, cr = rng(515); for (let i = 0; i < 1500; i++) { const x = cr() * 256, y = cr() * 256, s = 3 + cr() * 5; for (const ox of [0, -256]) for (const oy of [0, -256]) { if ((ox && x < 246) || (oy && y < 246)) continue; g.fillStyle = `rgba(24,40,36,${0.4 + cr() * 0.4})`; g.beginPath(); g.arc(x + ox + s * 0.3, y + oy + s * 0.3, s, 0, 7); g.fill(); g.fillStyle = `rgba(${150 + cr() * 50},${164 + cr() * 40},${110 + cr() * 30},${0.25 + cr() * 0.4})`; g.beginPath(); g.arc(x + ox - s * 0.25, y + oy - s * 0.3, s * 0.62, 0, 7); g.fill(); } } }
  const canopy = c.createPattern(tops, 'repeat')!;

  // ---- hills between: pine and holm oak, a few fields, a farmhouse here and there
  const hills: [(az: number) => number, RGB, RGB, number][] = [
    [((n, m) => (az: number) => -0.9 + 0.5 * n(az * 0.1 + 3) + 0.6 * Math.pow(m(az * 0.03 + 5), 2))(noise1(11), noise1(15)), [132, 144, 150], [146, 156, 158], 0.5],
    [((n, m) => (az: number) => -2.0 + 0.7 * n(az * 0.15 + 11) + 1.0 * Math.pow(m(az * 0.04 + 1), 2))(noise1(12), noise1(16)), [110, 124, 122], [128, 139, 134], 0.72],
    [((n, m) => (az: number) => -3.3 + 0.8 * n(az * 0.2 + 29) + 1.2 * Math.pow(m(az * 0.05 + 8), 2))(noise1(13), noise1(17)), [90, 106, 94], [112, 124, 110], 1],
    [((n, m) => (az: number) => -4.9 + 0.9 * n(az * 0.27 + 41) + 1.3 * Math.pow(m(az * 0.06 + 3), 2))(noise1(14), noise1(18)), [74, 92, 76], [100, 114, 96], 1.35],
  ];
  for (const [hi, [line, a, b, near]] of hills.entries()) {
    under(line, a, b, 60);
    const hr = rng(40 + hi);
    // the lit and the shaded side of every rise
    for (let x = 0; x < W; x += 3 * k) {
      const az = AZ(x), slope = (line(az + 0.4) - line(az - 0.4)) / 0.8, y = Y(line(az));
      const g = c.createLinearGradient(0, y, 0, y + 40 * k * near);
      const tint: RGB = slope > 0 ? [206, 208, 190] : [50, 64, 60], al = Math.min(0.3, Math.abs(slope) * 0.9);
      g.addColorStop(0, col(tint, al)); g.addColorStop(1, col(tint, 0));
      c.fillStyle = g; c.fillRect(x, y, 3 * k + 0.5, 40 * k * near);
    }
    // the woods: a cloth of tree tops, finer the further off, lit from the east
    c.save(); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 4) c.lineTo(x, Y(line(AZ(x)))); c.lineTo(W, H); c.closePath(); c.clip();
    c.globalAlpha = 0.34 + 0.12 * hi; c.fillStyle = canopy;
    for (const [a, b] of [[0, USPLIT * W], [USPLIT * W, W]]) { const sx = 0.34 * near * k * squeeze(a), sy = 0.2 * near * k; c.save(); c.scale(sx, sy); c.fillRect(a / sx, Y(1) / sy, (b - a) / sx, (Y(-9) - Y(1)) / sy); c.restore(); }
    c.restore();
    // crowns along the crest and through the woods below it
    for (let x = 0; x < W; x += (2 + hr() * 3) * k * squeeze(x)) {
      const az = AZ(x), y = Y(line(az)), s = (1.2 + hr() * 2.2) * k * near;
      c.fillStyle = col(mix(a, [44, 60, 50], 0.25 + hr() * 0.3), 0.55); c.beginPath(); c.ellipse(x, y + s * 0.35, s * squeeze(x), s * 0.8, 0, 0, 7); c.fill();
    }
    for (let i = 0; i < 900 * near; i++) {
      const x = hr() * W, az = AZ(x), y = Y(line(az)) + (3 + hr() * 46) * k, s = (1.5 + hr() * 4) * k * near;
      c.fillStyle = hr() > 0.35 ? col(mix(a, [44, 60, 50], 0.4), 0.22) : col(mix(a, [196, 200, 188], 0.45), 0.16);
      c.beginPath(); c.ellipse(x, y, s * 1.7 * squeeze(x), s * 0.55, 0, 0, 7); c.fill();
    }
    // fields and farmhouses on the two nearer ranges
    if (hi > 0) for (let i = 0; i < 34; i++) {
      const x = hr() * W, az = AZ(x), y = Y(line(az)) + (12 + hr() * 30) * k, w = (12 + hr() * 30) * k * near * squeeze(x);
      c.fillStyle = col(hr() > 0.5 ? [188, 180, 144] : [156, 164, 124], 0.55);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y - 1.5 * k); c.lineTo(x + w * 1.15, y + 3.5 * k); c.lineTo(x + w * 0.1, y + 5 * k); c.closePath(); c.fill();
      if (hr() > 0.4) {
        const hx = x + w * hr(), hw = (3 + hr() * 3) * k * near * squeeze(x), hh = (2 + hr() * 1.6) * k * near;
        c.fillStyle = col([228, 222, 208]); c.fillRect(hx, y - hh, hw, hh);
        c.fillStyle = col([172, 108, 86]); c.fillRect(hx - 0.6 * k, y - hh - 1.4 * k, hw + 1.2 * k, 1.6 * k);
        if (hr() > 0.4) { shine(l, hx + hw * 0.4, y - hh * 0.5, 2.6 * k * squeeze(hx), 2.6 * k, [255, 206, 140], 0.9); shine(f, hx + hw * 0.4, y, 16 * k * squeeze(hx), 6 * k, SODIUM, 0.3); }
      }
    }
    yield;
  }
  {
    // villages at the foot of the mountain, and the road between them
    const vr = rng(77);
    for (const [az0, n, spread] of [[126, 40, 4], [141, 60, 5], [156, 30, 3], [176, 46, 4], [203, 40, 5], [232, 36, 5], [92, 26, 9], [56, 22, 10]] as const) for (let i = 0; i < n; i++) {
      const az = az0 + (vr() + vr() - 1) * spread, x = X(az), y = Y(-0.95 - vr() * 1.2 - Math.abs(az - az0) * 0.03);
      // far enough off that each is a point, brighter or fainter, with a little of the air about it lit
      const warm: RGB = vr() > 0.25 ? [255, 176 + vr() * 40, 96 + vr() * 50] : [226, 234, 255], s = (1 + 1.7 * vr() * vr()) * k, q = squeeze(x);
      shine(l, x, y, s * 1.5 * q, s * 1.5, warm, 0.55 + vr() * 0.45, 0.45); shine(f, x, y + k, 9 * k * q, 4 * k, SODIUM, 0.22);
    }
    // morning haze lying in the valley
    const hz = c.createLinearGradient(0, Y(1.6), 0, Y(-7.5));
    hz.addColorStop(0, css(HAZE, 0)); hz.addColorStop(0.3, css(HAZE, 0.3)); hz.addColorStop(1, css(HAZE, 0));
    c.globalCompositeOperation = 'source-atop'; c.fillStyle = hz; c.fillRect(0, Y(1.6), W, Y(-7.5) - Y(1.6)); c.globalCompositeOperation = 'source-over';
  }

  // ---- the town, street behind street, down to the roofs under the window
  const tr = rng(101), some = <T,>(v: T[]) => v[Math.floor(tr() * v.length)], between = (a: number, b: number) => a + (b - a) * tr();
  const WALLS: RGB[] = [[222, 208, 184], [204, 186, 160], [232, 225, 210], [212, 180, 150], [188, 164, 140], [220, 198, 160], [236, 232, 222], [206, 194, 178], [184, 142, 118], [196, 190, 182], [214, 196, 172], [226, 214, 198]];
  const ROOFS: RGB[] = [[178, 108, 80], [162, 96, 72], [188, 124, 96], [170, 114, 90], [148, 92, 72]];
  const SHADE: RGB = [58, 66, 92], SUNNY: RGB = [255, 236, 204];
  const sheet2 = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const s = document.createElement('canvas'); s.width = w; s.height = h; draw(s.getContext('2d')!); return s; };
  const poly = (n: CanvasRenderingContext2D, pts: [number, number][], fill: string | CanvasGradient) => { n.fillStyle = fill; n.beginPath(); pts.forEach(([x, y], i) => (i ? n.lineTo(x, y) : n.moveTo(x, y))); n.closePath(); n.fill(); };

  // windows, painted once each and stamped from then on. By day: a reveal in shadow, a frame, the sky in the glass, and a blind let down as far as somebody left it
  const BLIND: RGB[] = [[206, 198, 182], [96, 116, 98], [170, 156, 138], [132, 84, 66], [226, 222, 212], [120, 132, 140]];
  const panes = Array.from({ length: 18 }, (_, i) => sheet2(28, 36, (g) => {
    g.fillStyle = 'rgb(38,42,50)'; g.fillRect(0, 0, 28, 36);
    const sky = g.createLinearGradient(0, 4, 8, 36), b = 0.6 + 0.5 * tr(); sky.addColorStop(0, css([112 * b, 128 * b, 144 * b])); sky.addColorStop(0.5, css([70 * b, 80 * b, 94 * b])); sky.addColorStop(1, css([48 * b, 52 * b, 60 * b]));
    g.fillStyle = sky; g.fillRect(3, 4, 23, 30);
    if (tr() < 0.55) { g.fillStyle = `rgba(232,226,214,${0.3 + 0.4 * tr()})`; const w = 4 + 5 * tr(); g.fillRect(3, 4, w, 30); g.fillRect(26 - w, 4, w, 30); }
    const down = i % 3 === 0 ? 1 : tr() < 0.6 ? tr() * 0.7 : 0;
    if (down) { const tone = BLIND[i % BLIND.length], h = 31 * down; g.fillStyle = css(tone); g.fillRect(2, 3, 25, h); g.fillStyle = 'rgba(30,30,40,.22)'; for (let y = 5; y < 3 + h; y += 3) g.fillRect(2, y, 25, 1); }
    g.fillStyle = 'rgb(214,210,202)'; if (down < 0.9) { g.fillRect(13, 4 + 31 * down, 2, 31 * (1 - down)); g.strokeStyle = 'rgb(200,196,188)'; g.lineWidth = 1.5; g.strokeRect(3, 4, 23, 30); }
    // the sun is to the left: the reveal throws its shadow in from the top and that side, and the sill catches the light
    g.fillStyle = 'rgba(20,22,36,.5)'; g.fillRect(0, 0, 28, 4); g.fillRect(0, 0, 3.5, 36); g.fillStyle = 'rgba(255,248,234,.85)'; g.fillRect(0, 34, 28, 2);
  }));
  // by night: a room lit from its ceiling, curtains, a lamp in a corner, or a television
  const rooms = Array.from({ length: 16 }, (_, i) => sheet2(28, 36, (g) => {
    const tele = i === 0, cool = i === 1 || i === 2, tone: RGB = tele ? [96, 140, 255] : cool ? [226, 234, 255] : [255, 172 + 46 * tr(), 88 + 66 * tr()], b = 0.42 + 0.58 * tr();
    g.fillStyle = '#000'; g.fillRect(0, 0, 28, 36);
    const light = g.createRadialGradient(between(8, 20), tele ? 28 : between(5, 14), 1, 14, 16, 30); light.addColorStop(0, css(mix(tone, [255, 252, 240], tele ? 0.1 : 0.5), b)); light.addColorStop(0.45, css(tone, b * 0.78)); light.addColorStop(1, css(mix(tone, [130, 56, 20], tele || cool ? 0 : 0.7), b * 0.5));
    g.fillStyle = light; g.fillRect(3, 4, 23, 30);
    if (tr() < 0.6) { g.fillStyle = 'rgba(66,26,8,.5)'; const w = 3 + 5 * tr(); g.fillRect(3, 4, w, 30); g.fillRect(26 - w, 4, w, 30); }
    if (tr() < 0.35) { g.fillStyle = 'rgba(20,10,6,.7)'; g.fillRect(5 + 12 * tr(), 24, 7, 10); }
    const down = tr() < 0.45 ? 0.2 + 0.55 * tr() : 0; if (down) { g.fillStyle = '#050403'; g.fillRect(2, 3, 25, 31 * down); }
    g.fillStyle = 'rgba(6,5,5,.9)'; g.fillRect(13, 4, 1.8, 30);
  }));
  // balconies, with an awning over some of them, as every street here has
  const AWNING: RGB[] = [[86, 122, 92], [204, 122, 66], [188, 164, 118], [92, 112, 142], [176, 78, 62]];
  const balconies = Array.from({ length: 10 }, (_, i) => sheet2(60, 44, (g) => {
    g.fillStyle = 'rgba(26,28,42,.46)'; g.fillRect(2, 0, 56, 30);                      // the hollow of it, in shadow
    g.fillStyle = 'rgb(52,58,68)'; g.fillRect(12, 6, 36, 24); g.fillStyle = 'rgba(150,166,182,.35)'; g.fillRect(12, 6, 17, 24); g.fillStyle = 'rgb(206,202,194)'; g.fillRect(29, 6, 2, 24);
    if (i % 2) { const a = AWNING[i % AWNING.length], drop = 10 + 8 * tr(); poly(g, [[5, 0], [55, 0], [59, drop], [1, drop]], css(a)); g.fillStyle = 'rgba(255,255,255,.2)'; for (let x = 4; x < 56; x += 9) g.fillRect(x, 0, 4, drop); g.fillStyle = 'rgba(20,20,34,.35)'; g.fillRect(1, drop, 58, 4); }
    if (i % 3 === 0) { g.fillStyle = 'rgba(70,76,84,.95)'; g.fillRect(0, 20, 60, 1.6); for (let x = 1; x < 60; x += 3.4) g.fillRect(x, 20, 1.1, 16); }
    else { const s = i % 3 === 1 ? 'rgb(222,214,200)' : 'rgb(176,150,128)'; g.fillStyle = s; g.fillRect(0, 21, 60, 15); g.fillStyle = 'rgba(255,250,238,.7)'; g.fillRect(0, 21, 60, 1.6); g.fillStyle = 'rgba(40,40,60,.16)'; g.fillRect(30, 21, 30, 15); }
    if (tr() < 0.6) for (let n = 0; n < 5; n++) { g.fillStyle = css([70 + 40 * tr(), 104 + 40 * tr(), 62]); g.beginPath(); g.arc(6 + 48 * tr(), 20 - 3 * tr(), 2 + 2 * tr(), 0, 7); g.fill(); }
    g.fillStyle = 'rgb(196,188,176)'; g.fillRect(0, 36, 60, 3); g.fillStyle = 'rgba(28,30,46,.42)'; g.fillRect(2, 39, 58, 5);
  }));
  // trees, each a few hundred dabs from the dark under the crown to the light on its sunny side: a round one, an umbrella pine, a cypress, a palm
  const GREEN: RGB[] = [[74, 92, 58], [62, 82, 52], [50, 70, 50], [84, 100, 60]];
  const trees = [0, 1, 2].map((far) => Array.from({ length: 8 }, (_, i) => sheet2(96, 128, (g) => {
    const kind = i % 4, base = GREEN[Math.floor(tr() * 4)], haze = far * 0.3, ink = (c0: RGB, a = 1) => css(mix(c0, HAZE, haze), a);
    g.fillStyle = ink([82, 66, 52]); if (kind !== 2) g.fillRect(46, kind === 1 ? 50 : 84, 4, 128);
    if (kind === 3) {
      for (let n = 0; n < 34; n++) { const a = -Math.PI * (n / 33) + 0.3 * (tr() - 0.5), l = 30 + 14 * tr(); g.strokeStyle = ink(mix(base, Math.cos(a) < 0 ? [170, 176, 112] : [30, 42, 40], 0.35 + 0.2 * tr())); g.lineWidth = 2.4; g.beginPath(); g.moveTo(48, 42); g.quadraticCurveTo(48 + Math.cos(a) * l * 0.7, 42 + Math.sin(a) * l * 0.8 - 6, 48 + Math.cos(a) * l, 44 + Math.sin(a) * l * 0.45 + 12); g.stroke(); }
      return;
    }
    const lobes = kind === 2 ? [[48, 66, 11, 60]] : kind === 1 ? [[34, 42, 24, 15], [62, 38, 26, 16], [48, 30, 26, 14]] : [[34, 70, 24, 24], [62, 66, 25, 26], [48, 44, 26, 26], [48, 82, 30, 20]];
    for (let step = 0; step < 4; step++) for (const [lx, ly, rx, ry] of lobes) for (let n = 0; n < 44; n++) {
      const a = tr() * 6.283, d = Math.sqrt(tr()), px = lx + Math.cos(a) * rx * d, py = ly + Math.sin(a) * ry * d, sun = 0.5 - 0.38 * Math.cos(a) * d * 0.9 - 0.5 * Math.sin(a) * d + 0.3 * (tr() - 0.5);
      if (step > 1 && sun < 0.32 + 0.16 * step) continue;
      const tone = step < 1 ? mix(base, [22, 32, 40], 0.55) : sun > 0.5 ? mix(base, [196, 192, 118], (sun - 0.5) * 0.75) : mix(base, [28, 38, 46], (0.5 - sun) * 1.1), r = (kind === 2 ? 3 : 5.2) - step * 0.9 + tr() * 1.6;
      g.fillStyle = ink(tone, step ? 0.86 : 1); g.beginPath(); g.ellipse(px, py, r, r * 0.72, tr() * 3, 0, 7); g.fill();
    }
  })));
  const crown = (x: number, y: number, s: number, fade: number, tone: RGB, kind = Math.floor(tr() * 8)) => {
    const q = squeeze(x), h = s * 2.5 * (kind % 4 === 2 ? 1.15 : 1), w = h * 0.75 * q;
    // its shadow lies to the west of it
    c.fillStyle = 'rgba(34,40,60,.26)'; c.beginPath(); c.ellipse(x + w * 0.3, y, w * 0.5, h * 0.06, 0, 0, 7); c.fill();
    c.drawImage(trees[fade > 0.42 ? 2 : fade > 0.16 ? 1 : 0][kind], x - w / 2, y - h, w, h);
    const [cy, rx, ry] = [[0.52, 0.42, 0.34], [0.28, 0.44, 0.16], [0.52, 0.11, 0.46], [0.38, 0.4, 0.12]][kind % 4];
    hide((n) => n.ellipse(x, y - h + h * cy, w * rx, h * ry, 0, 0, 7));
    shine(f, x, y - h + h * (cy + ry * 0.7), w * rx, h * ry * 0.8, tone, 0.3, 0.5);
  };

  // the grid of the streets turns a little from quarter to quarter, and avenues run straight out from under the window to the hills
  const grid = noise1(61), AVENUES = [{ az: 129, w: 1.1 }, { az: 154, w: 1.75 }, { az: 183, w: 1.15 }, { az: 214, w: 1.5 }, { az: 97, w: 1.4 }, { az: 52, w: 1.2 }];
  const ROWS = 28;
  let above = Y(-5.7), storeyAbove = 1.4 * k;
  for (let row = 0; row < ROWS; row++) {
    const d = row / (ROWS - 1), fade = Math.pow(1 - d, 1.15) * 0.7;
    const el = -5.9 - 12.8 * Math.pow(d, 1.5), base = Y(el), look = Math.sin(rad(-el));
    const storey = (1.7 + 31 * Math.pow(d, 1.75)) * k;
    const thin = row < 4 ? 0.55 - row * 0.1 : 0;       // the first streets straggle up the hill
    // each street has lamps of one kind, the old orange or the newer white
    const lampTone: RGB = tr() < 0.6 ? SODIUM : LED, busy = 0.6 + 0.4 * tr();
    // the street behind this row shines up between the roofs that are about to be drawn before it
    if (row) { const g = f.createLinearGradient(0, base - storey * 5, 0, base + storey); g.addColorStop(0, css(lampTone, 0)); g.addColorStop(0.7, css(lampTone, 0.3 * busy)); g.addColorStop(1, css(lampTone, 0.55 * busy)); f.globalCompositeOperation = 'lighter'; f.fillStyle = g; f.fillRect(0, base - storey * 5, W, storey * 6); f.globalCompositeOperation = 'source-over'; }
    // the avenues: the piece of each between the last row and this one, with its two lines of trees and lamps, and its traffic
    const gaps: [number, number][] = [];
    for (const [a, road] of AVENUES.entries()) {
      const x = X(road.az), q = squeeze(x), half = storey * road.w * q, halfAbove = storeyAbove * road.w * q, tar = mix([126, 126, 130], HAZE, fade), y0 = above, y1 = base + storey * 0.3;
      gaps.push([x - half, x + half]);
      if (row < 2) continue;
      hide((n) => { n.moveTo(x - halfAbove, y0); n.lineTo(x + halfAbove, y0); n.lineTo(x + half, y1); n.lineTo(x - half, y1); });
      poly(c, [[x - halfAbove, y0], [x + halfAbove, y0], [x + half, y1], [x - half, y1]], col(mix([196, 188, 176], HAZE, fade)));
      poly(c, [[x - halfAbove * 0.68, y0], [x + halfAbove * 0.68, y0], [x + half * 0.68, y1], [x - half * 0.68, y1]], col(tar));
      poly(c, [[x - halfAbove, y0], [x - halfAbove * 0.2, y0], [x - half * 0.2, y1], [x - half, y1]], 'rgba(36,44,70,.24)');
      poly(f, [[x - halfAbove, y0], [x + halfAbove, y0], [x + half, y1], [x - half, y1]], css(LED, 0.24));
      const span = y1 - y0;
      for (let n = 0; n < 3; n++) for (const s of [-1, 1]) if (tr() < 0.4 + 0.25 * grid(row * 0.6 + a * 9)) {
        const u = (n + tr() * 0.8) / 3, cy = y0 + span * u, st = storeyAbove + (storey - storeyAbove) * u, cx = x + s * st * road.w * (0.2 + 0.28 * tr()) * q, cw = st * 0.34 * q, ch = st * 0.27;
        c.fillStyle = col(mix(some<RGB>([[214, 214, 212], [66, 70, 78], [150, 152, 156], [186, 186, 184], [92, 94, 100], [132, 66, 58], [72, 88, 112]]), HAZE, fade)); c.fillRect(cx - cw / 2, cy - ch, cw, ch); c.fillStyle = 'rgba(24,30,44,.6)'; c.fillRect(cx - cw * 0.4, cy - ch * 0.86, cw * 0.8, ch * 0.34);
        // on the right they drive away from us, on the left they come
        const tone: RGB = s > 0 ? [255, 46, 30] : [255, 244, 220], r = Math.max(0.9 * k, st * 0.1);
        for (const e of [-0.3, 0.3]) shine(l, cx + e * cw, cy - ch * 0.4, r * q, r, tone, 0.95, 0.4);
        if (s < 0) shine(f, cx, cy + ch * 0.6, st * 0.5 * q, st * 0.4, tone, 0.4);
      }
      for (const s of [-1, 1]) {
        const tx = x + s * half * 0.84, r = Math.max(0.8 * k, storey * 0.07);
        crown(tx, y1 - storey * 0.1, storey * 0.62, fade, LED, a % 2 ? 0 : 3);
        const lx = x + s * half * 0.66, ly = y1 - storey * 1.35;
        shine(f, lx, y1, storey * 1.3 * q, storey * 0.8, LED, 0.5, 0.4); shine(l, lx, ly, r * 6 * q, r * 6, LED, 0.42, 0.16);
        l.fillStyle = 'rgb(255,246,228)'; l.beginPath(); l.ellipse(lx, ly, r * q, r * 0.8, 0, 0, 7); l.fill();
      }
    }
    let lastTop = base, lastEnd = -1e4;
    for (let x = -tr() * 60 * k; x < W;) {
      const q = squeeze(x), kind = tr(), gap = gaps.find(([a, b]) => x > a - storey * 2.6 * q && x < b);
      if (gap) { x = gap[1] + storey * 0.1 * q; lastTop = base; continue; }
      if (tr() < thin || kind < 0.1) { const s = storey * between(0.9, 1.9); crown(x + s * 0.6 * q, base + tr() * storey * 0.8, s, fade, lampTone); x += s * 1.25 * q; continue; }
      const y = base + (tr() - 0.5) * storey * 1.5, tone0 = some(WALLS), age = between(0.9, 1.03);
      const front: RGB = mix([tone0[0] * 0.86 * age, tone0[1] * 0.86 * age, tone0[2] * 0.89 * age], HAZE, fade);
      const flat = kind < 0.46, mill = kind > 0.955 && d > 0.12, church = kind > 0.94 && !mill && d > 0.12 && d < 0.6;
      const floors = flat ? 3 + Math.floor(tr() * 5) : church ? 4 : mill ? 2 : 2 + Math.floor(tr() * 3), bays = flat ? 3 + Math.floor(tr() * 4) : mill ? 5 + Math.floor(tr() * 4) : 2 + Math.floor(tr() * 3);
      let w = bays * storey * between(1.1, 1.4) * q; const h = floors * storey;
      const stop = gaps.find(([a]) => a > x && a < x + w * 1.25); if (stop) w = Math.max(storey * 1.3 * q, (stop[0] - x) * 0.96);
      // how far back it goes, as seen from up here, and which of its sides shows
      const deep = storey * between(2.6, 4.2), way = (grid(AZ(x) * 0.09) - 0.5) * 3.2, sx = Math.max(-0.42 * w, Math.min(0.42 * w, deep * way * 0.42 * q)), su = deep * look * 0.95, top = y - h;
      const sunny = sx < 0, side = sunny ? mix(mix(tone0, SUNNY, 0.42), HAZE, fade * 0.8) : mix(mix(tone0, SHADE, 0.46), HAZE, fade);
      const ex = sx < 0 ? x : x + w, foot = storey;
      // ---- its walls
      const g = c.createLinearGradient(0, top, 0, y + foot * 0.4); g.addColorStop(0, col(mix(front, [255, 248, 234], 0.12))); g.addColorStop(0.6, col(front)); g.addColorStop(1, col(mix(front, [50, 54, 72], 0.34 * (1 - fade))));
      const outline = (n: CanvasRenderingContext2D) => { n.moveTo(x, y + foot); n.lineTo(x, top); if (sx < 0) { n.moveTo(x, y + foot); n.lineTo(x + sx, y - su + foot); n.lineTo(x + sx, top - su); } else n.lineTo(x + sx, top - su); n.lineTo(x + w + sx, top - su); if (sx > 0) n.lineTo(x + w + sx, y - su + foot); else n.lineTo(x + w, top); n.lineTo(x + w, y + foot); n.closePath(); };
      hide(outline);
      if (Math.abs(sx) > 1) poly(c, [[ex, y + foot], [ex, top], [ex + sx, top - su], [ex + sx, y - su + foot]], col(side));
      c.fillStyle = g; c.fillRect(x, top, w, h + foot);
      // lit from the street by night, most at the foot, and not every wall alike
      const wash = (0.5 + 0.5 * tr()) * busy, up = f.createLinearGradient(0, y + storey * 0.4, 0, y - storey * Math.min(4.2, floors + 0.6));
      up.addColorStop(0, css(lampTone, wash)); up.addColorStop(0.35, css(lampTone, wash * 0.56)); up.addColorStop(1, css(lampTone, wash * 0.13));
      f.fillStyle = up; f.fillRect(x, top, w, h + foot);
      if (Math.abs(sx) > 1) { f.globalAlpha = 0.6; poly(f, [[ex, y + foot], [ex, top], [ex + sx, top - su], [ex + sx, y - su + foot]], up); f.globalAlpha = 1; }
      // the shadow of a taller neighbour to the east, thrown long by a low sun
      if (lastEnd > x - storey * 1.2 * q && lastTop < y - storey && storey > 2.4 * k) { const reach = Math.min(w * 0.85, (y - lastTop) * 0.5 * q), high = Math.max(top, lastTop + storey * 0.4); poly(c, [[x, y + foot], [x, high], [x + reach * 0.35, high], [x + reach, y + foot]], 'rgba(44,52,84,.24)'); }
      f.globalCompositeOperation = 'lighter'; f.fillStyle = css(lampTone, 0.05); f.beginPath(); outline(f); f.fill(); f.globalCompositeOperation = 'source-over';
      // ---- windows
      const home = tr() * 0.4, mw = w / bays, ww = Math.min(mw * 0.5, storey * 0.44 * q), wh = storey * 0.56;
      if (storey > 4.2 * k && !church) {
        const stacks = flat && tr() < 0.72 ? 1 + Math.floor(tr() * 2) : 0, model = Math.floor(tr() * 10), landing = flat && tr() < 0.35 ? Math.floor(tr() * bays) : -1, set = Math.floor(tr() * 18);
        for (let b = 0; b < bays; b++) {
          const out = stacks > 0 && b % (stacks + 1) === (stacks > 1 ? 1 : 0) && b !== landing;
          for (let n = 0; n < floors; n++) {
            const cx = x + (b + 0.5) * mw, wy = top + n * storey + storey * 0.24, lit = tr() < home;
            if (out) {
              const bw = Math.min(mw * 0.94, storey * 1.25 * q); c.drawImage(balconies[tr() < 0.7 ? model : Math.floor(tr() * 10)], cx - bw / 2, wy - storey * 0.04, bw, storey * 0.82);
              if (lit) { const lw = bw * 0.6, room = rooms[Math.floor(tr() * 16)]; l.drawImage(room, 0, 3, 28, 19, cx - lw / 2, wy + storey * 0.06, lw, storey * 0.31); shine(f, cx, wy + storey * 0.3, bw * 0.9, storey * 0.6, [255, 196, 124], 0.34, 0.4); }
              continue;
            }
            const pw = b === landing ? ww * 0.6 : ww;
            c.drawImage(panes[tr() < 0.5 ? set : Math.floor(tr() * 18)], cx - pw / 2, wy, pw, wh);
            if (b === landing) { l.globalAlpha = 0.3; l.fillStyle = 'rgb(206,214,176)'; l.fillRect(cx - pw * 0.4, wy, pw * 0.8, wh * 0.8); l.globalAlpha = 1; }
            else if (lit) { l.drawImage(rooms[Math.floor(tr() * 16)], cx - pw / 2, wy, pw, wh); shine(f, cx, wy + wh * 0.7, pw * 2.1, wh * 1.4, [255, 196, 124], 0.26, 0.4); }
          }
        }
        // the side that shows has a few of its own, drawn along it
        if (Math.abs(sx) > storey * 0.7 * q) for (const n0 of [c, l]) {
          n0.save(); n0.transform(1, -su / Math.abs(sx) * (sx < 0 ? -1 : 1), 0, 1, ex, top);
          for (let n = 0; n < floors; n++) for (const u of Math.abs(sx) > storey * 1.8 * q ? [0.3, 0.7] : [0.5]) { const id = (n * 7 + set + Math.round(u * 10)) % 18; if (n0 === c) n0.drawImage(panes[id], sx * u - ww * 0.32, n * storey + storey * 0.24, ww * 0.64, wh); else if (((id * 5) % 11) / 11 < home) n0.drawImage(rooms[id % 16], sx * u - ww * 0.32, n * storey + storey * 0.24, ww * 0.64, wh); }
          n0.restore();
        }
        // what weather does: streaks under the sills, a pipe, a line at each floor
        if (storey > 9 * k) { c.fillStyle = 'rgba(60,56,60,.07)'; for (let n = 0; n < 5; n++) c.fillRect(x + tr() * w, top + tr() * h * 0.5, between(1, 4) * k, h * between(0.2, 0.5)); if (tr() < 0.5) { c.fillStyle = 'rgba(70,70,78,.5)'; c.fillRect(x + w * some([0.02, 0.97]), top, 1.4 * k, h + foot); } if (flat) { c.fillStyle = 'rgba(255,255,255,.12)'; for (let n = 1; n < floors; n++) c.fillRect(x, top + n * storey, w, k); } }
      } else if (storey > 2.3 * k && !church) {
        // too far to tell one window from the next: a row of dark marks to each floor, and a light or two
        c.fillStyle = col(mix([70, 78, 92], HAZE, fade * 0.8), 0.72);
        for (let n = 0; n < floors; n++) for (let b = 0; b < bays; b++) { const cx = x + (b + 0.5) * mw, wy = top + n * storey + storey * 0.28; c.fillRect(cx - ww * 0.5, wy, ww, storey * 0.44); if (tr() < home * 0.6) { l.globalAlpha = 0.35 + 0.65 * tr(); l.fillStyle = `rgb(255,${190 + Math.round(tr() * 40)},${116 + Math.round(tr() * 60)})`; const s = Math.max(1.4 * k, storey * 0.36); l.fillRect(cx - s * 0.4 * q, wy, s * 0.8 * q, s); l.globalAlpha = 1; } }
      }
      // ---- its roof
      const tile = mix(some(ROOFS), HAZE, fade), line = Math.max(0.7, storey * 0.05);
      if (mill) {
        for (let n = 0; n < bays; n++) { const tx = x + (n * w) / bays, tw = w / bays; hide((m) => { m.moveTo(tx, top + 1); m.lineTo(tx + tw * 0.3, top - storey * 0.7); m.lineTo(tx + tw + sx, top - su); m.lineTo(tx + tw, top + 1); }); poly(c, [[tx, top], [tx + tw * 0.3, top - storey * 0.7], [tx + tw * 0.3 + sx, top - storey * 0.7 - su], [tx + tw + sx, top - su], [tx + tw, top]], col(mix([186, 184, 178], HAZE, fade))); poly(c, [[tx, top], [tx + tw * 0.3, top - storey * 0.7], [tx + tw * 0.3, top]], col(mix([82, 94, 106], HAZE, fade))); if (home > 0.32) poly(l, [[tx, top], [tx + tw * 0.3, top - storey * 0.7], [tx + tw * 0.3, top]], 'rgb(150,112,70)'); }
      } else if (flat) {
        const deck = mix(mix(some<RGB>([[176, 118, 94], [186, 178, 168], [168, 112, 90], [196, 186, 172]]), SUNNY, 0.16), HAZE, fade), at = (u: number, v: number): [number, number] => [x + w * u + sx * v, top - su * v];
        poly(c, [at(0, 0), at(1, 0), at(1, 1), at(0, 1)], col(deck));
        // a low sun leaves the foot of the eastern parapet in shadow
        poly(c, [at(0, 0), at(0.16, 0), at(0.16, 1), at(0, 1)], 'rgba(40,46,74,.3)');
        c.fillStyle = col(mix(front, [255, 250, 238], 0.34)); c.fillRect(x - line, top - storey * 0.2, w + line * 2, storey * 0.24);
        hide((n) => n.rect(x - line, top - storey * 0.2, w + line * 2, storey * 0.24));
        /** Something square standing on the roof: a stair head, a tank, a lift house. */
        const box = (u: number, v: number, bw: number, bh: number, tone: RGB) => {
          const [bx, by] = at(u, v), dx = sx * 0.22, dy = su * 0.22, t0 = by - bh, face = mix(tone, HAZE, fade);
          c.fillStyle = 'rgba(38,44,72,.28)'; c.beginPath(); c.moveTo(bx + bw, by); c.lineTo(bx + bw + bh * 1.1 * q, by - dy * 0.4); c.lineTo(bx + bw + bh * 1.1 * q, by - dy); c.lineTo(bx + bw, by - dy); c.fill();
          hide((n) => { n.moveTo(bx, by); n.lineTo(bx, t0); n.lineTo(bx + dx, t0 - dy); n.lineTo(bx + bw + dx, t0 - dy); n.lineTo(bx + bw, t0); n.lineTo(bx + bw, by); });
          c.fillStyle = col(mix(face, SHADE, 0.12)); c.fillRect(bx, t0, bw, bh); poly(c, [[bx, t0], [bx + dx, t0 - dy], [bx + bw + dx, t0 - dy], [bx + bw, t0]], col(mix(face, SUNNY, 0.4)));
          const sxe = dx < 0 ? bx : bx + bw; poly(c, [[sxe, by], [sxe, t0], [sxe + dx, t0 - dy], [sxe + dx, by - dy]], col(dx < 0 ? mix(face, SUNNY, 0.5) : mix(face, SHADE, 0.4)));
          return [bx, by] as const;
        };
        if (tr() < 0.75) { const bh = storey * 0.8, bw = storey * between(0.9, 1.7) * q, [bx, by] = box(between(0.1, 0.55), between(0.25, 0.5), bw, bh, mix(tone0, [230, 224, 212], 0.3)); if (storey > 5 * k) { c.fillStyle = col(mix([92, 82, 76], HAZE, fade)); c.fillRect(bx + bw * 0.55, by - bh * 0.74, bw * 0.24, bh * 0.74); } }
        if (storey > 4 * k) for (let n = 0; n < 3; n++) if (tr() < 0.55) box(tr() * 0.86, between(0.15, 0.7), storey * 0.3 * q, storey * between(0.2, 0.36), some<RGB>([[216, 214, 208], [150, 152, 154], [196, 122, 90]]));
        if (storey > 7 * k && tr() < 0.22) for (let n = 0; n < 4; n++) { const u = 0.5 + n * 0.1; poly(c, [at(u, 0.25), at(u + 0.08, 0.25), [at(u + 0.08, 0.6)[0], at(u, 0.6)[1] - storey * 0.12], [at(u, 0.6)[0], at(u, 0.6)[1] - storey * 0.12]], 'rgb(44,56,88)'); }
        if (storey > 8 * k && tr() < 0.4) { const [a0, b0] = at(0.2, 0.7), [a1] = at(0.62, 0.7), t0 = b0 - storey * 0.42; c.strokeStyle = 'rgba(90,90,98,.8)'; c.lineWidth = Math.max(0.6, 0.7 * k); c.beginPath(); c.moveTo(a0, b0); c.lineTo(a0, t0); c.lineTo(a1, t0); c.lineTo(a1, b0); c.stroke(); for (let n = 0; n < 6; n++) { c.fillStyle = css(some<RGB>([[238, 238, 234], [196, 90, 74], [96, 126, 164], [232, 214, 150]])); c.fillRect(a0 + ((a1 - a0) * (n + 0.2)) / 6, t0, ((a1 - a0) * 0.6) / 6, storey * between(0.18, 0.32)); } }
        if (storey > 4 * k && tr() < 0.6) { const [ax, ay] = at(tr() * 0.9, 0.5), t0 = storey * between(0.9, 1.5); c.strokeStyle = 'rgba(74,78,88,.8)'; c.lineWidth = Math.max(0.6, 0.8 * k); c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax, ay - t0); for (const u of [0.96, 0.84, 0.72]) { c.moveTo(ax - storey * 0.2 * q, ay - t0 * u); c.lineTo(ax + storey * 0.2 * q, ay - t0 * u); } c.stroke(); }
      } else {
        // tiles, on a pitch that runs along the street: we look down on the near slope, and see the gable of the side that shows
        const rh = church ? storey * 1.5 : storey * between(0.34, 0.6), eave = storey * 0.14 * q, rx = sx * 0.5, ry = su * 0.5 + rh, a: [number, number] = [x - eave, top + line], b: [number, number] = [x + w + eave, top + line], b1: [number, number] = [x + w + eave * 0.6 + rx, top - ry], a1: [number, number] = [x - eave * 0.6 + rx, top - ry];
        hide((n) => { n.moveTo(...a); n.lineTo(...a1); n.lineTo(...b1); n.lineTo(...b); if (Math.abs(sx) > 1) { n.moveTo(ex, top); n.lineTo(sx < 0 ? a1[0] : b1[0], top - ry); n.lineTo(ex + sx, top - su); } });
        if (Math.abs(sx) > 1) poly(c, [[ex, top + 1], [sx < 0 ? a1[0] + eave * 0.6 : b1[0] - eave * 0.6, top - ry], [ex + sx, top - su + 1]], col(side));
        const slope = c.createLinearGradient(x, 0, x + w, 0); slope.addColorStop(0, col(mix(tile, SUNNY, 0.26 * (1 - fade)))); slope.addColorStop(0.5, col(mix(tile, SUNNY, 0.08))); slope.addColorStop(1, col(mix(tile, SHADE, 0.12)));
        poly(c, [a, a1, b1, b], slope);
        if (storey > 6 * k) {
          // no two tiles have weathered alike
          for (let n = 0; n < 16; n++) { const v = tr(), u = tr(), px = a[0] + (b[0] - a[0]) * u + (a1[0] - a[0]) * v, py = a[1] + (a1[1] - a[1]) * v; c.fillStyle = tr() < 0.5 ? 'rgba(70,40,34,.14)' : 'rgba(255,214,170,.14)'; c.fillRect(px, py, w * 0.07, ry * 0.12); }
          c.strokeStyle = 'rgba(84,44,34,.2)'; c.lineWidth = Math.max(0.6, 0.7 * k); c.beginPath(); for (let u = 0.02; u < 1; u += (3.2 * k) / w) { c.moveTo(a[0] + (b[0] - a[0]) * u, a[1]); c.lineTo(a1[0] + (b1[0] - a1[0]) * u, a1[1]); } c.stroke();
        }
        c.fillStyle = 'rgba(52,34,40,.42)'; c.fillRect(a[0], top + line, w + eave * 2, storey * 0.12); c.fillStyle = col(mix(tile, SUNNY, 0.34)); c.fillRect(a1[0], a1[1] - line * 0.6, b1[0] - a1[0], line * 1.2);
        if (!church && storey > 3 * k && tr() < 0.6) { const u = between(0.2, 0.75), px = a1[0] + (b1[0] - a1[0]) * u, ph = storey * 0.5, pw = storey * 0.26 * q; c.fillStyle = col(mix(mix(tone0, [150, 120, 100], 0.4), HAZE, fade)); c.fillRect(px, a1[1] - ph * 0.6, pw, ph); c.fillStyle = col(mix(tile, SHADE, 0.3)); c.fillRect(px - pw * 0.12, a1[1] - ph * 0.68, pw * 1.24, ph * 0.14); }
        if (church) {
          const tw = storey * 2.2 * q, th = storey * 8.5, tx = x + w, stone = mix([196, 180, 154], HAZE, fade), t0 = y - th;
          hide((n) => { n.rect(tx, t0, tw, th + foot); n.moveTo(tx - storey * 0.15, t0 + 1); n.lineTo(tx + tw / 2, t0 - storey * 1.7); n.lineTo(tx + tw + storey * 0.15, t0 + 1); });
          c.fillStyle = col(stone); c.fillRect(tx, t0, tw, th + foot); c.fillStyle = col(mix(stone, SUNNY, 0.6)); c.fillRect(tx, t0, tw * 0.3, th + foot); c.fillStyle = col(mix([46, 50, 60], stone, 0.2)); for (const u of [0.38, 0.68]) c.fillRect(tx + tw * u, t0 + storey * 0.8, tw * 0.14, storey * 1.3);
          poly(c, [[tx - storey * 0.15, t0], [tx + tw / 2, t0 - storey * 1.7], [tx + tw + storey * 0.15, t0]], col(tile));
          // a church is lit up at night, from the foot of its tower
          const flood = f.createLinearGradient(0, y, 0, t0 - storey * 1.6); flood.addColorStop(0, 'rgba(255,196,120,1)'); flood.addColorStop(0.6, 'rgba(255,190,112,.75)'); flood.addColorStop(1, 'rgba(255,184,104,.3)');
          f.fillStyle = flood; f.fillRect(tx, t0, tw, th); w += tw;
        }
      }
      lastTop = top; lastEnd = x + w + Math.max(0, sx * 0.4);
      if (tr() < 0.34) { const s = storey * between(0.7, 1.5); crown(x + w + s * 0.45 * q, y + storey * 0.7, s, fade, lampTone); x += s * 0.8 * q; }
      x += w + Math.max(0, sx * 0.55) + storey * tr() * 0.5 * q;
    }
    // the lamps of the street at the foot of this row, evenly spaced as a town sets them, each with its light on the walls and the ground
    const post = storey * 1.35, step = Math.max(9 * k, storey * 5.2);
    for (let x = tr() * step; x < W; x += step * squeeze(x) * between(0.9, 1.1)) {
      if (tr() < 0.12) continue;
      const q = squeeze(x), y = base + storey * 0.3 - post, r = Math.max(0.9 * k, storey * 0.085);
      shine(f, x, y + post * 0.45, storey * 2.3 * q, storey * 1.7, lampTone, 0.6 * busy, 0.4);
      shine(l, x, y, r * 7 * q, r * 7, lampTone, 0.55, 0.16);
      l.fillStyle = css(mix(lampTone, [255, 250, 236], 0.72)); l.beginPath(); l.ellipse(x, y, r * q, r * 0.8, 0, 0, 7); l.fill();
    }
    // the air between one quarter and the next, thicker where it lies low
    if (row > 1 && row < 22 && row % 4 === 1) { const g = c.createLinearGradient(0, Y(-5.4), 0, base + storey); g.addColorStop(0, css(HAZE, 0.1)); g.addColorStop(0.7, css(HAZE, 0.13)); g.addColorStop(1, css(HAZE, 0)); c.fillStyle = g; c.fillRect(0, Y(-5.4), W, base + storey - Y(-5.4)); }
    above = base + storey * 0.3; storeyAbove = storey;
    yield;
  }
  // the shadows of a few high clouds, and the sun coming low from the east
  c.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 16; i++) { const x = tr() * W, y = Y(between(-15, -1)), rx = between(140, 420) * k * squeeze(x), ry = between(12, 46) * k; c.save(); c.translate(x, y); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1), warm = i % 3 === 0; g.addColorStop(0, warm ? 'rgba(255,226,170,.2)' : 'rgba(40,54,92,.22)'); g.addColorStop(1, warm ? 'rgba(255,226,170,0)' : 'rgba(40,54,92,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
  c.globalCompositeOperation = 'source-over';
  yield;

  // ---- the grain of a photograph, so that no patch of colour is quite flat
  {
    const mask = document.createElement('canvas'); mask.width = W; mask.height = H; mask.getContext('2d')!.drawImage(cv, 0, 0);
    const g = document.createElement('canvas'); g.width = g.height = 256;
    const gc = g.getContext('2d')!, gi = gc.createImageData(256, 256), gr = rng(303);
    for (let i = 0; i < 256 * 256; i++) { const v = 128 + (gr() + gr() - 1) * 70; gi.data[i * 4] = gi.data[i * 4 + 1] = gi.data[i * 4 + 2] = v; gi.data[i * 4 + 3] = 255; }
    gc.putImageData(gi, 0, 0);
    c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = 0.16; c.fillStyle = c.createPattern(g, 'repeat')!; c.fillRect(0, 0, W, H); c.restore();
    // overlay paints the clear sky too: take that back
    c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0); c.globalCompositeOperation = 'source-over';
  }

  // ---- let the ends melt into the distance
  c.globalCompositeOperation = 'destination-out';
  for (const [a, b] of [[0, 0.03], [1, 0.975]]) { const g = c.createLinearGradient(a * W, 0, b * W, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(Math.min(a, b) * W, 0, Math.abs(b - a) * W, H); }
  c.globalCompositeOperation = 'source-over';
  yield;

  // ---- the night put together: the light on the walls takes the colours of the walls, then come the lamps and windows themselves
  f.setTransform(1, 0, 0, 1, 0, 0); l.setTransform(1, 0, 0, 1, 0, 0);
  f.globalCompositeOperation = 'multiply'; f.imageSmoothingQuality = 'high'; f.drawImage(cv, 0, 0, fv.width, fv.height);
  f.globalCompositeOperation = 'lighter';
  yield;
  // the bloom of a bright light in the eye: the lights shrunk, which blurs them, and laid back over themselves
  for (const [by, a] of [[4, 0.34], [12, 0.3], [40, 0.42]]) {
    const s = document.createElement('canvas'); s.width = Math.ceil(lv.width / by); s.height = Math.ceil(lv.height / by);
    const g = s.getContext('2d')!; g.imageSmoothingQuality = 'high'; g.drawImage(lv, 0, 0, s.width, s.height);
    f.globalAlpha = a; f.drawImage(s, 0, 0, fv.width, fv.height); f.globalAlpha = 1;
    yield;
  }
  f.drawImage(lv, 0, 0);
  // the haze over the town, lit from under
  { const y = (el: number) => Y(el) / 2, g = f.createLinearGradient(0, y(-1), 0, y(-11)); g.addColorStop(0, 'rgba(120,84,62,0)'); g.addColorStop(0.42, 'rgba(120,84,62,.2)'); g.addColorStop(1, 'rgba(110,76,56,0)'); f.fillStyle = g; f.fillRect(0, y(-1), fv.width, y(-11) - y(-1)); }
  f.globalCompositeOperation = 'source-over';
  return { land: cv, lights: fv };
}

export interface Land { land: HTMLCanvasElement; lights: HTMLCanvasElement }

let painted: Promise<Land> | undefined;
/** Both pictures, painted once however many stages ask, in turns of a few milliseconds between frames. */
export function landscape(): Promise<Land> {
  painted ??= new Promise((resolve) => {
    const steps = paint(4096, 704);
    const turn = () => {
      const t = performance.now();
      for (;;) { const s = steps.next(); if (s.done) { resolve(s.value); return; } if (performance.now() - t > 9) break; }
      setTimeout(turn, 0);
    };
    setTimeout(turn, 0);
  });
  return painted;
}

export interface Vista {
  group: THREE.Group;
  /** Day (1) to night (0). */
  set: (L: number) => void;
  /** Kept when the land has been painted and handed to the graphics card. */
  ready: Promise<void>;
  /** Show the land at once, without the fade it gets when it arrives late. For still pictures. */
  settle: () => void;
}

/** The sky and the land beyond the walls. */
export function vista(): Vista {
  const group = new THREE.Group();
  const uL = { value: 1 }, uShow = { value: 0 };
  const tex = (cv: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const blank = document.createElement('canvas'); blank.width = blank.height = 2;
  const tLand = { value: tex(blank) as THREE.Texture }, tLights = { value: tex(blank) as THREE.Texture };
  let since = 0, still = false;
  const ready = landscape().then(({ land, lights }) => {
    tLand.value.dispose(); tLights.value.dispose();
    tLand.value = tex(land); tLights.value = tex(lights);
    since = performance.now();
  });

  // the land: a tall band standing in a part circle well beyond the walls
  const N = 120, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const yBot = EYE + RADIUS * Math.tan(rad(EL0)), yTop = EYE + RADIUS * Math.tan(rad(EL1));
  for (let i = 0; i <= N; i++) {
    const az = AZ0 + ((AZ1 - AZ0) * i) / N, u = az < SPLIT ? ((az - AZ0) / (SPLIT - AZ0)) * USPLIT : USPLIT + ((az - SPLIT) / (AZ1 - SPLIT)) * (1 - USPLIT);
    const x = -Math.sin(rad(az)) * RADIUS, z = Math.cos(rad(az)) * RADIUS;
    pos.push(x, yBot, z, x, yTop, z); uv.push(u, 0, u, 1);
    if (i < N) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const band = new THREE.BufferGeometry();
  band.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); band.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); band.setIndex(idx);
  const land = new THREE.Mesh(band, new THREE.ShaderMaterial({
    uniforms: { tLand, tLights, uL, uShow },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform sampler2D tLand, tLights; uniform float uL, uShow; varying vec2 vUv;
      void main() {
        // a camera set for the room leaves the far distance a touch soft, and a little overexposed
        vec4 d = texture2D(tLand, vUv, 0.7), lamp = texture2D(tLights, vUv);
        // by night nothing is lit but by the moon: the same land in a few blues, and the lights people leave on
        vec3 night = d.rgb * vec3(0.03, 0.046, 0.12) + vec3(0.0016, 0.0026, 0.0072) + lamp.rgb * lamp.a * 1.7;
        gl_FragColor = vec4(mix(night, d.rgb * 1.22, uL), d.a * uShow);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
  }));
  land.renderOrder = -19; land.frustumCulled = false;

  // the sky: one big ball, shaded by direction
  const sky = new THREE.Mesh(new THREE.SphereGeometry(260, 48, 24), new THREE.ShaderMaterial({
    uniforms: { uL, uSun: { value: SUN.clone() }, uDip: { value: rad(DIP) } },
    vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform float uL, uDip; uniform vec3 uSun; varying vec3 vDir;
      ${NOISE}
      float fbm(vec3 p) { return vnoise(p) * 0.55 + vnoise(p * 2.1 + 3.0) * 0.28 + vnoise(p * 4.3 + 9.0) * 0.17; }
      void main() {
        vec3 d = normalize(vDir);
        float el = asin(clamp(d.y, -1.0, 1.0)) + uDip, up = clamp(el / 1.3, 0.0, 1.0), s = max(dot(d, uSun), 0.0);
        // day: a pale sky, whiter towards the horizon, with high thin cloud and the sun as a blur in it
        vec3 day = mix(vec3(0.83, 0.85, 0.85), vec3(0.52, 0.65, 0.82), pow(up, 0.55));
        float cloud = fbm(vec3(d.xz / (abs(d.y) + 0.22) * 1.3, 2.0));
        day = mix(day, vec3(0.92, 0.92, 0.91), smoothstep(0.38, 0.75, cloud) * 0.6);
        day += vec3(1.0, 0.84, 0.62) * (pow(s, 5.0) * 0.3 + pow(s, 40.0) * 0.7 + pow(s, 700.0) * 5.0);
        day = mix(vec3(0.62, 0.65, 0.64), day, smoothstep(-0.03, 0.012, el));
        // night: deep blue, the glow of the town along the horizon, the moon where the sun was, and stars
        vec3 night = mix(vec3(0.05, 0.065, 0.11), vec3(0.008, 0.014, 0.034), pow(up, 0.45));
        night += vec3(0.2, 0.11, 0.05) * exp(-max(el, 0.0) * 13.0) * 0.4;
        night += vec3(0.75, 0.82, 1.0) * (pow(s, 3.0) * 0.03 + pow(s, 300.0) * 0.25 + smoothstep(0.99990, 0.99996, s) * 3.0);
        vec3 q = d * 230.0, qi = floor(q), qf = fract(q) - 0.5;
        night += vec3(0.8, 0.86, 1.0) * step(0.9972, h31(qi)) * smoothstep(0.24, 0.0, length(qf)) * (0.3 + 0.7 * h31(qi + 7.0)) * smoothstep(0.03, 0.25, el) * (1.0 - smoothstep(0.3, 0.6, cloud) * 0.6);
        night = mix(vec3(0.012, 0.014, 0.022), night, smoothstep(-0.03, 0.012, el));
        gl_FragColor = vec4(mix(night, day * 1.18, uL), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide, depthWrite: false,
  }));
  sky.renderOrder = -20; sky.frustumCulled = false;
  group.add(sky, land);
  return {
    group, ready,
    set: (L) => { uL.value = L; uShow.value = !since ? 0 : still ? 1 : Math.min(1, (performance.now() - since) / 700); },
    settle: () => { still = true; },
  };
}
