import { now } from '../../sims/draw';
import { THREE } from '../kit';
import { COLS, DRUM, ROWS, type Clock, board, places, turned } from '../../clock/lay';
import { isTimed } from '../../clock/edition';
import { figures } from './figures';
import { places as blocks } from './plan';

/**
 * The time on the photographs of the clocks.
 *
 * Most pieces show the time, and only those nearest the visitor are models. So a clock is photographed without its hours and minutes, and
 * what each of the ten figures changes in the picture lies in a strip below it, in the same file. Which figure goes where is
 * worked out here once a minute, and the shader of the cards lays them on. Nothing is drawn or fetched for it.
 * Where they go is worked out in src/clock/lay.ts.
 */
/** The size of a photograph of one side, in dots, and how many times smaller it is in the sheet of small ones. */
export const W = 512, H = 384, SMALL = 4;
/** How many figures one clock can have. */
export const MOST = 12;

/** What is laid where: `to` in the picture of one side, `from` in the strip, both as shares of it. The number of figures that count. */
export function lay(c: Clock, view: number, text: string, to: THREE.Vector4[], from: THREE.Vector4[]): number {
  const all = places(c, view, text);
  all.forEach(({ cell, x, y, w, h }, n) => {
    // the picture and the strip both count from the bottom
    to[n].set(x / W, 1 - (y + h) / H, w / W, h / H);
    from[n].set(cell[0] / (2 * W), 1 - (cell[1] + cell[3]) / c.rows, cell[2] / (2 * W), cell[3] / c.rows);
  });
  return all.length;
}
/** From where to where the two hands go, in the picture of one side, and how wide they are. Whether there are any. */
export function point(c: Clock, view: number, text: string, hand: THREE.Vector4[], wide: THREE.Vector2): boolean {
  const both = turned(c, view, text);
  both.forEach(({ from, to }, i) => hand[i].set(from[0], H - from[1], to[0], H - to[1]));
  if (both.length) wide.set(both[0].wide, both[1].wide);
  return !!both.length;
}
/** Which sign stands on each flap of the board, for the shader: a picture with one dot for each. */
export function signs(text: string, into?: THREE.DataTexture): THREE.DataTexture {
  const t = into ?? new THREE.DataTexture(new Uint8Array(COLS * ROWS * 4), COLS, ROWS), to = t.image.data as Uint8Array;
  board(text).forEach((s, i) => { to[i * 4] = s; });
  t.needsUpdate = true;
  return t;
}
/** Where the board is in the picture of one side, from shares of the picture to columns and rows, and where the first of its signs lies in the strip. Whether there is one. */
export function boarded(c: Clock, view: number, grid: THREE.Matrix3, sign: THREE.Vector4): boolean {
  const side = c.sides[view];
  if (!side?.grid || !side.sign) return false;
  const [x, y, w, h] = side.sign, [a, b, e, d, f, g, p, q, r] = side.grid;
  // the picture counts from the bottom here
  grid.set(a * W, -b * H, e + b * H, d * W, -f * H, g + f * H, p * W, -q * H, r + q * H);
  sign.set(x / (2 * W), 1 - y / c.rows, w / (2 * W), -h / c.rows);
  return true;
}
export const clockOf = (id: string): Clock | undefined => (isTimed('cutouts', id) ? figures[id] : undefined);
export const timeNow = (): string => now().hhmmss;

/** Whether the sheet of small pictures has a column of figures beside them. */
export const BESIDE = isTimed('cutouts', 'far') ? 1 : 0;
/** Where the strips lie in the sheet of small pictures: one under another in a column of their own beside the pictures, in the order of the collection. So the sheet stays within the 4096 dots that every graphics card can take. */
export const strips = new Map<string, number>();
{ let y = 0; for (const { id } of blocks) if (figures[id]?.rows) { strips.set(id, y); y += figures[id].rows / SMALL; } }

/**
 * For the shader of the cards: one side of a clock with its time on it. `s` is where the strips are, `side` 0 for the side that is seen, and 1 for the one it passes into.
 * A change is kept drawn out, so that packing the file does not blur it, and may not be averaged like that. So where the picture is drawn smaller than
 * it is, it is put together at some places within each dot of the screen, and what comes of that is averaged.
 */
export const FIGURES = /* glsl */ `
  uniform int uFigures, uFigures2, uHands, uHands2; uniform float uCover; uniform vec4 uTo[${MOST}], uFrom[${MOST}], uTo2[${MOST}], uFrom2[${MOST}];
  uniform sampler2D tSigns; uniform mat3 uGrid, uGrid2; uniform vec4 uSign, uSign2;
  uniform vec4 uHand[2], uHand2[2]; uniform vec2 uWide, uWide2; uniform vec3 uInk[4]; uniform vec4 uPaint[4];
  const vec2 DOTS = vec2(${W}.0, ${H}.0);
  vec4 change(sampler2D t, vec4 strip, vec4 to, vec4 from, vec2 uv, vec2 gx, vec2 gy) {
    vec2 q = (uv - to.xy) / to.zw;
    if (q.x <= 0.0 || q.y <= 0.0 || q.x >= 1.0 || q.y >= 1.0) return vec4(0.0);
    vec2 k = from.zw * strip.zw / to.zw, at = strip.xy + (from.xy + q * from.zw) * strip.zw, dx = gx * k, dy = gy * k;
    vec4 c = vec4(textureGrad(t, at, dx, dy).rgb, uCover > 0.0 ? textureGrad(t, at + vec2(0.5 * strip.z, 0.0), dx, dy).g : 0.2140411);
    vec3 e = sRGBTransferOETF(vec4(c.rgb, 1.0)).rgb * 2.0 - 1.0; float h = sRGBTransferOETF(vec4(c.a)).r * 2.0 - 1.0;
    return vec4(e * abs(e), uCover > 0.0 ? h * abs(h) : 0.0);
  }
  // the board of the split-flap: which of its ${DRUM.length} signs stands on a flap is told by a picture of ${COLS} by ${ROWS} dots
  vec3 onGrid(mat3 grid, vec2 uv) { vec3 p = grid * vec3(uv, 1.0); return vec3(p.xy / p.z, step(0.0, p.z)); }
  vec4 signs(sampler2D t, vec4 strip, mat3 grid, vec4 sign, vec2 uv, vec2 gx, vec2 gy) {
    vec2 p = onGrid(grid, uv).xy;
    if (sign.z == 0.0 || p.x <= 0.0 || p.y <= 0.0 || p.x >= ${COLS}.0 || p.y >= ${ROWS}.0) return vec4(0.0);
    vec2 k = sign.zw * strip.zw, dx = (onGrid(grid, uv + gx).xy - p) * k, dy = (onGrid(grid, uv + gy).xy - p) * k;
    float s = floor(texelFetch(tSigns, ivec2(p), 0).r * 255.0 + 0.5);
    vec3 e = sRGBTransferOETF(vec4(textureGrad(t, strip.xy + sign.xy * strip.zw + (vec2(s, 0.0) + fract(p)) * k, dx, dy).rgb, 1.0)).rgb * 2.0 - 1.0;
    return vec4(s == 0.0 ? vec3(0.0) : e * abs(e), 0.0);
  }
  vec4 hand(vec4 s, float wide, vec3 ink, vec2 uv, vec2 gy) {
    vec2 p = uv * DOTS - s.xy, d = s.zw - s.xy;
    float soft = max(1.0, length(gy * DOTS)), far = length(p - d * clamp(dot(p, d) / dot(d, d), 0.0, 1.0));
    return vec4(ink * clamp((wide * 0.5 - far) / soft + 0.5, 0.0, 1.0) * min(1.0, wide / soft), 0.0);
  }
  vec4 timed(sampler2D t, vec4 c, vec4 s, int side, int ink) {
    vec2 gx = dFdx(vUv), gy = dFdy(vUv); int n = clamp(int(ceil(max(length(gx * DOTS), length(gy * DOTS)) * 0.7)), 1, 3), many = side == 0 ? uFigures : uFigures2; bool hands = (side == 0 ? uHands : uHands2) > 0;
    // most of the picture is no figure
    bool any = hands || (side == 0 ? uSign.z : uSign2.z) > 0.0;
    for (int i = 0; i < many; i++) { vec4 to = side == 0 ? uTo[i] : uTo2[i]; vec2 q = abs((vUv - to.xy) / to.zw - 0.5); any = any || max(q.x, q.y) < 0.55; }
    if (!any) { vec2 a = c.xy + vUv * c.zw, u = gx * c.zw, v = gy * c.zw; return vec4(textureGrad(t, a, u, v).rgb, textureGrad(t, a + vec2(c.z, 0.0), u, v).g); }
    vec4 sum = vec4(0.0); vec2 dx = gx / float(n), dy = gy / float(n);
    for (int j = 0; j < n * n; j++) {
      vec2 uv = vUv + dx * (float(j % n) - 0.5 * float(n - 1)) + dy * (float(j / n) - 0.5 * float(n - 1)), a = c.xy + uv * c.zw;
      vec4 px = vec4(textureGrad(t, a, dx * c.zw, dy * c.zw).rgb, textureGrad(t, a + vec2(c.z, 0.0), dx * c.zw, dy * c.zw).g), add = vec4(0.0);
      for (int i = 0; i < many; i++) add += side == 0 ? change(t, s, uTo[i], uFrom[i], uv, dx, dy) : change(t, s, uTo2[i], uFrom2[i], uv, dx, dy);
      add += side == 0 ? signs(t, s, uGrid, uSign, uv, dx, dy) : signs(t, s, uGrid2, uSign2, uv, dx, dy);
      if (hands) for (int i = 0; i < 2; i++) add += side == 0 ? hand(uHand[i], uWide[i], uInk[ink + i], uv, dy) : hand(uHand2[i], uWide2[i], uInk[ink + i], uv, dy);
      vec4 paint = uPaint[ink + side]; vec3 was = sRGBTransferOETF(vec4(px.rgb, 1.0)).rgb;
      if (add != vec4(0.0)) px = vec4(sRGBTransferEOTF(vec4(clamp(was + add.rgb * mix(vec3(1.0), paint.rgb - was, paint.a), 0.0, 1.0), 1.0)).rgb, sRGBTransferEOTF(vec4(clamp(sRGBTransferOETF(vec4(px.a)).r + add.a, 0.0, 1.0))).r);
      sum += px;
    }
    return sum / float(n * n);
  }
`;
