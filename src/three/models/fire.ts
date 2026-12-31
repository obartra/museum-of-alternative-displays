import { NOISE, THREE, type V3 } from '../kit';
import { now } from '../../sims/draw';

/**
 * The picture in fire: how it is drawn, when it burns, and the same picture as large as the Crystal Palace saw it, out of doors.
 * The model of it on the block is in h6.ts.
 */

/** The figures as strips of cane bent to shape, in a box one wide and one high. A corner starts a new strip. */
const FIGURES: Record<string, () => [number, number][][]> = (() => {
  const rad = Math.PI / 180;
  /** Part of an oval, from one angle to another in degrees, anticlockwise from the right. */
  const arc = (cx: number, cy: number, rx: number, ry: number, from: number, to: number): [number, number][] =>
    Array.from({ length: 41 }, (_, i) => { const a = (from + ((to - from) * i) / 40) * rad; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  const six = () => [arc(0.8, 0.33, 0.76, 0.65, 84, 180), arc(0.5, 0.31, 0.46, 0.31, 180, 540)];
  return {
    0: () => [arc(0.5, 0.5, 0.46, 0.5, 90, 450)],
    1: () => [[[0.16, 0.76], [0.54, 1]], [[0.54, 1], [0.54, 0]], [[0.2, 0], [0.88, 0]]],
    2: () => [[...arc(0.5, 0.7, 0.43, 0.3, 168, -30), [0.04, 0]], [[0.04, 0], [0.97, 0]]],
    3: () => [arc(0.47, 0.75, 0.4, 0.25, 155, -90), arc(0.47, 0.25, 0.47, 0.25, 90, -155)],
    4: () => [[[0.74, 0], [0.74, 1]], [[0.74, 1], [0.02, 0.28]], [[0.02, 0.28], [1, 0.28]]],
    5: () => [[[0.9, 1], [0.2, 1]], [[0.2, 1], [0.13, 0.55]], arc(0.47, 0.32, 0.47, 0.32, 134, -152)],
    6: six,
    7: () => [[[0.03, 1], [0.97, 1]], [[0.97, 1], [0.34, 0]]],
    8: () => [arc(0.5, 0.765, 0.37, 0.235, -90, 270), arc(0.5, 0.265, 0.46, 0.265, 90, 450)],
    9: () => six().map((s) => s.map(([x, y]): [number, number] => [1 - x, 1 - y])),
  };
})();

/** The frame, ten feet by five, in the measures of the model: a foot, how wide and how high it is, and the height of its middle. */
export const FOOT = 0.224, W = 10 * FOOT, H = 5 * FOOT, Y = 1.12;
/** The figures: how wide, how high, and where each begins. */
export const DW = 0.37, DH = 0.74, LEFTS = [-0.9, -0.44, 0.085, 0.545];
/** The border, with its corners cut in. */
export const BX = W / 2 - 0.075, BY = H / 2 - 0.075;
const CUT = 0.13;
/** In seconds: before the match is lit, for the fire to run across, for a lance to burn, and from one picture to the next. */
export const WAIT = 3, SWEEP = 2.4, BURN = 27, CYCLE = 44;
/** What the figures and the border burn in. */
export const HUES: V3[] = [[1.0, 0.56, 0.1], [0.98, 0.1, 0.07]];

export type Path = { pts: [number, number][]; closed: boolean; kind: 0 | 1 };
export const chance = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
export const reach = (p: [number, number][]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
/** Even steps along a strip, both ends included. */
export const steps = (p: [number, number][], n: number) => {
  const all = reach(p), out: [number, number][] = [];
  for (let i = 0, k = 0, done = 0; i <= n; i++) {
    const want = Math.min(all, (all * i) / n);
    while (k < p.length - 2 && done + Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]) < want) { done += Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]); k++; }
    const d = Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]) || 1, u = Math.min(1, (want - done) / d);
    out.push([p[k][0] + (p[k + 1][0] - p[k][0]) * u, p[k][1] + (p[k + 1][1] - p[k][1]) * u]);
  }
  return out;
};
const edge = (): Path => {
  const pts: [number, number][] = [];
  for (const [cx, cy, a0] of [[BX, BY, 270], [-BX, BY, 360], [-BX, -BY, 90], [BX, -BY, 180]]) {
    for (let i = 0; i <= 12; i++) { const a = ((a0 - (90 * i) / 12) * Math.PI) / 180; pts.push([cx + CUT * Math.cos(a), Y + cy + CUT * Math.sin(a)]); }
  }
  return { pts: [...pts, pts[0]], closed: true, kind: 1 };
};
/** What is drawn on the frame: the time, and a border. */
export const picture = (hhmm: string): Path[] => {
  const paths: Path[] = [edge()];
  [...hhmm.replace(':', '')].forEach((d, i) => { for (const s of FIGURES[d]?.() ?? []) paths.push({ pts: s.map(([x, y]): [number, number] => [LEFTS[i] + x * DW, Y - DH / 2 + y * DH]), closed: s.length > 20 && Math.hypot(s[0][0] - s[s.length - 1][0], s[0][1] - s[s.length - 1][1]) < 1e-3, kind: 0 }); });
  return paths;
};

/** The set pieces at the Crystal Palace grew to 200 feet: 61 m, so much larger than the model. */
const LARGE = 61 / W;
/** How many lances it is drawn with, how many shells go up behind it, and the stars in each. */
const LANCES = 1100, SHELLS = 5, STARS = 90;

/**
 * The picture in fire at 200 feet, with a few shells above it, as it is seen from the windows after dark. In metres, with the ground
 * under the middle of the frame at 0, 0, 0. All of it is points of light, and nearly all of the work is done by the card.
 */
/** `alone`: only the picture, without shells and smoke. */
export function setPiece(alone = false): { group: THREE.Group; update: (t: number, dark: number) => void } {
  const N = LANCES + (alone ? 0 : SHELLS * STARS), geo = new THREE.BufferGeometry(), pos = new Float32Array(N * 3), hue = new Float32Array(N * 3), seed = new Float32Array(N * 2);
  const P = new THREE.BufferAttribute(pos, 3), C = new THREE.BufferAttribute(hue, 3);
  geo.setAttribute('position', P); geo.setAttribute('aHue', C); geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 2));
  // a shell bursts into a ball of stars: where each flies to, and which shell it is of
  const SHOTS: V3[] = [[1, 0.72, 0.35], [0.45, 0.75, 1], [1, 0.3, 0.2], [0.55, 1, 0.5], [1, 0.85, 0.7]];
  for (let k = 0, i = LANCES; !alone && k < SHELLS; k++) for (let j = 0; j < STARS; j++, i++) {
    const y = 1 - (2 * (j + 0.5)) / STARS, r = Math.sqrt(1 - y * y), a = j * 2.39996, w = 0.9 + 0.2 * chance(i, 1);
    pos.set([Math.cos(a) * r * w, y * w, Math.sin(a) * r * w], i * 3); hue.set(SHOTS[k], i * 3); seed.set([chance(i, 2), k + 1], i * 2);
  }
  for (let i = 0; i < LANCES; i++) seed.set([chance(i, 2), 0], i * 2);
  const u = { uT: { value: 0 }, uPh: { value: 0 }, uDark: { value: 0 }, uHalf: { value: 300 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aHue; attribute vec2 aSeed; uniform float uT, uPh, uDark, uHalf; varying vec3 vCol;
      float h(float x) { return fract(sin(x * 91.7) * 43758.5453); }
      void main() {
        vec3 p = position; float lit, wide;
        if (aSeed.y < 0.5) {
          float at = ${WAIT.toFixed(2)} + (p.x / ${(W * LARGE).toFixed(2)} + 0.5) * ${SWEEP.toFixed(2)}, till = at + ${(BURN - 2).toFixed(2)} + 4.0 * aSeed.x;
          lit = clamp((uPh - at) * 4.0, 0.0, 1.0) * clamp((till - uPh) / 1.2, 0.0, 1.0) * (0.5 + 0.14 * sin(uT * 17.0 + aSeed.x * 60.0)); wide = 1.5;
        } else {
          // one shell after another, each from its own place, and never two alike
          float every = 11.0, shift = uT + aSeed.y * every / ${SHELLS.toFixed(1)}, go = floor(shift / every), t = shift - go * every, c = h(go + aSeed.y * 7.3), up = 2.4, s = max(0.0, t - up);
          vec3 burst = vec3((c - 0.5) * 90.0, 82.0 + 22.0 * h(go * 1.7 + aSeed.y), -30.0);
          float climb = clamp(t / up, 0.0, 1.0), open = 1.0 - exp(-1.9 * s);
          p = t < up ? vec3(burst.x, burst.y * (1.0 - (1.0 - climb) * (1.0 - climb)), burst.z) - vec3(0.0, aSeed.x * 3.0, 0.0) : burst + p * 34.0 * open - vec3(0.0, 1.9 * s * s, 0.0);
          lit = t < up ? (aSeed.x < 0.12 ? 0.35 : 0.0) : (1.0 - smoothstep(1.4 + aSeed.x, 3.2 + aSeed.x, s)) * (0.75 + 0.25 * sin(uT * 23.0 + aSeed.x * 90.0)) * (1.0 + 2.0 * exp(-5.0 * s)); wide = 1.9;
        }
        vCol = aHue * lit * uDark;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = lit * uDark < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
        gl_PointSize = max(1.6, wide * length(modelMatrix[0].xyz) * projectionMatrix[1][1] * uHalf / -mv.z);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vCol;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0, k = smoothstep(0.6, 0.1, d) * 1.2 + pow(max(0.0, 1.0 - d), 2.0) * 0.5;
        gl_FragColor = vec4(vCol * k, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const points = new THREE.Points(geo, mat), size = new THREE.Vector2(); points.frustumCulled = false;
  points.onBeforeRender = (renderer) => { u.uHalf.value = (renderer.getRenderTarget()?.height ?? renderer.getDrawingBufferSize(size).y) / 2; };
  // the smoke has only the light of the fire
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(150, 100).translate(0, 44, -2), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `uniform float uT, uPh, uDark; varying vec2 vAt; ${NOISE}
      void main() {
        float on = smoothstep(${WAIT.toFixed(1)}, ${(WAIT + SWEEP + 2).toFixed(1)}, uPh) * (1.0 - smoothstep(${(WAIT + BURN).toFixed(1)}, ${(WAIT + BURN + 6).toFixed(1)}, uPh)) * uDark;
        if (on < 0.004) discard;
        float h = vAt.y - 22.0, x = vAt.x - 0.012 * max(0.0, h) * max(0.0, h);
        float body = exp(-pow(abs(x) / 38.0, 4.0)) * (h > 0.0 ? exp(-h / 26.0) : exp(-h * h / 190.0)) * exp(-pow(abs(vAt.x) / 56.0, 6.0)) * (1.0 - smoothstep(62.0, 93.0, vAt.y));
        float n = vnoise(vec3(vAt.x * 0.07, vAt.y * 0.055 - uT * 0.16, uT * 0.05)) * 0.6 + vnoise(vec3(vAt.x * 0.17, vAt.y * 0.13 - uT * 0.3, 4.0)) * 0.4;
        gl_FragColor = vec4(vec3(0.34, 0.115, 0.04) * body * (0.12 + 1.0 * n * n) * on, 1.0);
        #include <colorspace_fragment>
      }` }));
  glow.frustumCulled = false; glow.renderOrder = -1;
  const group = new THREE.Group(); group.name = 'Fire outside'; if (!alone) group.add(glow); group.add(points); group.traverse((o) => { o.userData.noFit = o.userData.noShadow = true; });

  /** Pin the lances of a new picture, all at the same distance from the next. */
  const pin = (hhmm: string) => {
    const paths = picture(hhmm), all = paths.reduce((s, p) => s + reach(p.pts), 0); let i = 0;
    const put = (x: number, y: number, kind: number) => { if (i >= LANCES) return; pos.set([x * LARGE, (y - Y + H / 2 + 0.3) * LARGE, 0], i * 3); hue.set(HUES[kind], i * 3); i++; };
    for (const y of [Y + 0.13, Y - 0.13]) for (const [a, b] of [[0, 0], [0.012, 0], [-0.012, 0], [0, 0.012], [0, -0.012]]) put(a, y + b, 0);
    for (const p of paths) for (const [x, y] of steps(p.pts, Math.max(1, Math.floor((reach(p.pts) / all) * (LANCES - 40))))) put(x, y, p.kind);
    // what is left over lies on the last one, out of sight
    for (; i < LANCES; i++) { pos.set([0, -999, 0], i * 3); }
    P.needsUpdate = C.needsUpdate = true;
  };
  let cycle = -1;
  return {
    group,
    // lit at the same moment as the model of it on the block
    update: (time, dark) => {
      const t = time + 7, c = Math.floor(t / CYCLE);
      if (c !== cycle) { cycle = c; pin(now().hhmm); }
      u.uT.value = time % 5000; u.uPh.value = t - c * CYCLE; u.uDark.value = dark;
    },
  };
}
