import { THREE, type Spot, type V3 } from './kit';

/**
 * A seat in the evening, among people, on a terrace across the river from La Seu in Manresa. What is as large as the sky is
 * watched from here: the drones, and the fireworks.
 *
 * The town is a photograph by Jorge Franganillo (CC BY 2.0, public/places), an hour later than he took it. It hangs in two sheets, the
 * mountains and what is before them, and the show is between the two, so that it goes by behind the tower. The people were made in
 * Blender from Microsoft Rocketbox characters, in three depths, each with the light that is always on it and the light of a show.
 * The sky, the show and the light it throws on all of that are drawn as they happen.
 *
 * Everything lies round the eye as it is seen from there: `at(x, y)` of the photograph is a direction, whatever the distance. It is
 * drawn over all else, and only while somebody sits here. The pictures are fetched when somebody first does.
 */
/** The photograph and the crowd were laid out 1920 dots wide with a lens this long, and the horizon at this row. */
const W = 1920, LENS = 2640, HORIZON = 684;
/** How much larger all of it is seen than it was from where he stood. */
const NEAR = 1.35;
/** The photograph is 1152 rows high and begins at 360. The people are cut from row 960 to 1400. */
const TOWN = [360, 1512], CROWD = [960, 1400];
/** It goes on past both its edges, turned over, by this share of its width: a wide window sees more than the photograph has. */
const MORE = 0.3;
/** Metres. The show is as far off as La Seu. */
const FAR = 500;
export const at = (x: number, y: number, far = FAR): V3 => [((x - W / 2) / LENS) * NEAR * far, ((HORIZON - y) / LENS) * NEAR * far, -far];
/** Metres at that distance for a dot of the layout. */
export const DOT = (NEAR * FAR) / LENS;

const SLOTS = 5;
type Shot = { hue: V3; tip: V3; size: number };
const SHOTS: Shot[] = [
  { hue: [1, 0.42, 0.07], tip: [1, 0.66, 0.24], size: 200 }, { hue: [0.06, 0.24, 1], tip: [0.3, 0.55, 1], size: 172 }, { hue: [1, 0.05, 0.04], tip: [1, 0.16, 0.1], size: 135 },
  { hue: [0.05, 1, 0.2], tip: [0.3, 1, 0.38], size: 110 }, { hue: [0.62, 0.12, 1], tip: [0.8, 0.45, 1], size: 150 }, { hue: [1, 0.8, 0.55], tip: [1, 0.95, 0.85], size: 185 },
];
/** In seconds: up, and until the last star is out; and from one shell to the next in the same place. */
const UP = 1.7, OUT = 3.4, EVERY = 7.5;
const chance = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

export interface Seat {
  group: THREE.Group;
  /** Where it is entered from, for the views of the piece: sit down there, facing that way. */
  spot: (eye: () => V3, gaze: () => V3) => Spot;
  /** Whether somebody sits here. Says whether there is anything to be seen yet. */
  update: (t: number, on: boolean) => boolean;
}
/** Whether the picture has the whole window, and is as wide as that. Beside the words it is nearly square. */
const wide = (): boolean => { const box = document.querySelector('.view')?.getBoundingClientRect(); return !!box && box.width > box.height * 1.45; };
/** `shells` for fireworks; otherwise `glow`, the colour of the light that whatever else is up there throws. `show` is hung among the layers: 0 in the sky, 1 before the town. */
export function seat({ shells = false, glow, show = [] }: { shells?: boolean; glow?: V3; show?: [THREE.Object3D, 0 | 1][] }): Seat {
  const group = new THREE.Group(), few = matchMedia('(pointer: coarse)').matches,
    // a telephone has the dots for the whole photograph; the half of it is for one that saves
    spare = few && !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData; group.visible = false;
  const flashes = Array.from({ length: SLOTS }, () => new THREE.Vector4(0, 0, 1, 0)), hues = Array.from({ length: SLOTS }, () => new THREE.Vector3()), tips = Array.from({ length: SLOTS }, () => new THREE.Vector3()), falls = Array.from({ length: SLOTS }, () => new THREE.Vector3());
  // where each burst is in the layout, how large, and its age in seconds; its light, as it is now
  const lit = Array.from({ length: SLOTS }, () => new THREE.Vector3());
  const u = { uT: { value: 0 }, uIn: { value: 0 }, uHalf: { value: 300 }, uShot: { value: flashes }, uHue: { value: hues }, uTip: { value: tips }, uFrom: { value: falls }, uLit: { value: lit }, tTown: { value: null as THREE.Texture | null }, tMask: { value: null as THREE.Texture | null }, tCrowd: { value: null as THREE.Texture | null } };
  const sheet = (rows: number[], far: number, more: number, order: number, fragment: string, own: Record<string, { value: unknown }> = {}) => {
    const [x0, y1] = at(-more * W, rows[0], far), [x1, y0] = at((1 + more) * W, rows[1], far), geo = new THREE.PlaneGeometry(x1 - x0, y1 - y0).translate((x0 + x1) / 2, (y0 + y1) / 2, -far), uv = geo.attributes.uv;
    // in dots of the layout
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * (1 + 2 * more) - more) * W, rows[1] + uv.getY(i) * (rows[0] - rows[1]));
    const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { ...u, ...own }, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `uniform float uT, uIn; uniform vec4 uShot[${SLOTS}]; uniform vec3 uLit[${SLOTS}]; uniform sampler2D tTown, tMask, tCrowd; varying vec2 vAt;
        float fold(float x) { x = abs(x); return x > ${W}.0 ? ${2 * W}.0 - x : x; }
        ${fragment}
        #include <colorspace_fragment>
      }` }));
    m.renderOrder = order; m.frustumCulled = false; group.add(m);
    return m;
  };
  // ---- the last of the dusk, and the stars
  sheet([-1400, 900], FAR, 0.9, 50, /* glsl */ `
    float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main() {
      float el = clamp((${HORIZON}.0 - vAt.y) / ${LENS}.0, 0.0, 1.0), k = pow(clamp(el / 0.26, 0.0, 1.0), 0.55);
      vec3 c = mix(vec3(0.090, 0.075, 0.115), vec3(0.0075, 0.0135, 0.030), k) + exp(-pow((vAt.x + 200.0) / 900.0, 2.0)) * exp(-el / 0.035) * vec3(0.30, 0.10, 0.05);
      vec2 g = vAt / 34.0, i = floor(g); float r = h21(i), b = pow(h21(i + 7.0), 11.0) * 1.5 + 0.035;
      if (r > 0.74) { vec2 o = 0.2 + 0.6 * vec2(h21(i + 3.0), h21(i + 5.0)); float d = length(g - i - o) * 34.0, dot_ = fwidth(vAt.x), wide = max(0.9, dot_ * 0.75); c += b * min(1.0, 1.2 / wide) * exp(-d * d / (wide * wide)) * clamp(el * 6.0, 0.0, 1.0) * (0.8 + 0.2 * sin(uT * (1.0 + 3.0 * r) + r * 90.0)); }
      ${shells ? `// the smoke of the shells takes their colour
      for (int i = 0; i < ${SLOTS}; i++) { vec2 d = (vAt - uShot[i].xy) / (uShot[i].z * 1.25); c += uLit[i] * exp(-dot(d, d) * 1.5) * 0.028; }` : ''}
      gl_FragColor = vec4(c, uIn);`);
  // ---- the town, in two sheets. Every surface gives back the light of the show as far as the photograph lets one tell what is there
  const town = (near: boolean) => /* glsl */ `
    void main() {
      vec2 uv = vec2(fold(vAt.x) / ${W}.0, 1.0 - (vAt.y - ${TOWN[0]}.0) / ${TOWN[1] - TOWN[0]}.0);
      float a = texture2D(tMask, uv).r; a = ${near ? 'clamp(a * 2.0 - 1.0, 0.0, 1.0)' : 'clamp(a * 2.0, 0.0, 1.0)'}; if (a < 0.004) discard;
      vec3 c = texture2D(tTown, uv).rgb; const vec3 L = vec3(0.21, 0.72, 0.07);
      float y = dot(c, L), shape = clamp(y / (dot(textureLod(tTown, uv, ${spare ? '4.4' : '5.0'}).rgb, L) + 0.006), 0.0, 2.6) * (1.0 - 0.72 * clamp((c.r - c.b) * 3.0, 0.0, 1.0)); vec3 add = vec3(0.0), haze = vec3(0.0);
      for (int i = 0; i < ${SLOTS}; i++) { vec2 d = (vAt - uShot[i].xy) / vec2(900.0, 760.0); float f = 1.0 / (0.35 + 1.7 * dot(d, d)); add += uLit[i] * f; }
      float close = clamp((vAt.y - 640.0) / 210.0, 0.0, 1.0);
      // past the edge of the photograph it is turned over, and goes dark
      c *= 1.0 - 0.75 * smoothstep(0.0, 260.0, max(-vAt.x, vAt.x - ${W}.0));
      c += add * (shape * 0.075 * mix(0.18, 1.0, close) + 0.010 * (1.0 - close));
      gl_FragColor = vec4(c, a * uIn);`;
  sheet(TOWN, FAR * 1.3, MORE, 51, town(false)); sheet(TOWN, FAR, MORE, 54, town(true));
  // ---- the people. One picture has the three depths one under another, each as its colour, the light of a show on it, and its outline
  [[13, 0, 55], [8.2, 1, 56], [5.4, 2, 57]].forEach(([far, n, order]) => sheet(CROWD, far, MORE, order, /* glsl */ `
    vec3 part(float k, vec2 p) { float s = 1.0 / 9.0; return texture2D(tCrowd, vec2(p.x, 1.0 - (${n * 3}.0 + k + clamp(p.y, 0.006, 0.994)) * s)).rgb; }
    void main() {
      vec2 p = vec2(0.0, (vAt.y - ${CROWD[0]}.0) / ${CROWD[1] - CROWD[0]}.0);
      // nobody sits quite still: heads more than shoulders
      float x = vAt.x + (sin(uT * 0.53 + floor(vAt.x / 96.0) * 2.4) * 0.8 + sin(uT * 0.21 + vAt.x * 0.021 + ${n * 2}.0) * 1.6) * (1.0 - p.y); p.x = fold(x) / ${W}.0;
      float a = part(2.0, p).g; if (a < 0.004) discard;
      vec3 light = vec3(0.0); for (int i = 0; i < ${SLOTS}; i++) { vec2 d = (vAt - uShot[i].xy) / vec2(1300.0, 1300.0); light += uLit[i] / (0.5 + 1.2 * dot(d, d)); }
      gl_FragColor = vec4(part(0.0, p) * 0.8 + part(1.0, p).g * light * 0.55, a * uIn);`));
  // ---- the shells: stars that fly out, are held back by the air, and fall, each with the sparks it leaves behind
  if (shells) {
    const STARS = few ? 130 : 210, TRAIL = few ? 7 : 11, N = SLOTS * STARS * TRAIL, pos = new Float32Array(N * 3), who = new Float32Array(N * 4);
    for (let s = 0, i = 0; s < SLOTS; s++) for (let j = 0; j < STARS; j++) {
      const y = 1 - (2 * (j + 0.5)) / STARS, r = Math.sqrt(1 - y * y), a = j * 2.39996, w = 0.9 + 0.16 * chance(j, s);
      for (let k = 0; k < TRAIL; k++, i++) { pos.set([Math.cos(a) * r * w, y * w, Math.sin(a) * r * w], i * 3); who.set([s, k / (TRAIL - 1), chance(j, s + 9), j / STARS], i * 4); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('aWho', new THREE.BufferAttribute(who, 4));
    const points = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `attribute vec4 aWho; uniform float uT, uIn, uHalf; uniform vec4 uShot[${SLOTS}]; uniform vec3 uHue[${SLOTS}], uTip[${SLOTS}], uFrom[${SLOTS}]; varying vec3 vC;
        void main() {
          int s = int(aWho.x + 0.5); vec4 shot = uShot[s]; float back = 1.0 - aWho.y, age = shot.w, lit, wide; vec2 p;
          if (age < 0.0) {
            // on its way up it leaves a thread of gold
            float t = 1.0 + age / ${UP.toFixed(2)} - back * 0.16 - aWho.w * 0.34, e = 1.0 - (1.0 - t) * (1.0 - t); p = mix(uFrom[s].xy, shot.xy, vec2(mix(t, e, 0.75), e)) + vec2(sin(aWho.z * 40.0), cos(aWho.z * 70.0)) * (back + aWho.w) * 3.0;
            lit = t < 0.0 || aWho.w > 0.35 ? 0.0 : (1.0 - back * 0.6) * (1.0 - aWho.w * 2.6) * 0.42 * (1.0 - 0.7 * smoothstep(0.75, 1.0, t)) * smoothstep(0.0, 0.12, t); wide = 2.6; vC = vec3(1.0, 0.60, 0.22) * lit;
          } else {
            float t = max(0.0, age - back * (0.20 + 0.52 * min(1.0, age * 0.6))), e = 1.0 - exp(-2.3 * t); p = shot.xy + vec2(position.x, -position.y) * shot.z * e + vec2(0.0, shot.z * (0.10 * t * t));
            float end = 1.0 - smoothstep(${(OUT - 1.7).toFixed(2)} + 1.1 * aWho.z, ${(OUT - 0.75).toFixed(2)} + 0.7 * aWho.z, age), twinkle = 0.72 + 0.28 * sin(uT * 31.0 + aWho.z * 90.0);
            lit = pow(aWho.y, 1.4) * 1.25 * end * (0.68 + 0.32 * position.z) * mix(1.0, twinkle, smoothstep(1.2, 2.2, age)) * (1.0 + 2.2 * exp(-7.0 * age)); wide = mix(2.4, 5.4, step(0.99, aWho.y));
            vC = mix(uHue[s], uTip[s], aWho.y) * lit * (aWho.y > 0.99 ? 1.7 : 0.75);
          }
          vC *= uIn; vec4 mv = modelViewMatrix * vec4((p.x - ${W / 2}.0) * ${DOT.toFixed(5)}, (${HORIZON}.0 - p.y) * ${DOT.toFixed(5)}, -${FAR}.0, 1.0);
          gl_Position = lit < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv; gl_PointSize = max(1.5, wide * ${DOT.toFixed(5)} * projectionMatrix[1][1] * uHalf / -mv.z);
        }`,
      fragmentShader: 'varying vec3 vC; void main() { float d = length(gl_PointCoord - 0.5) * 2.0, k = smoothstep(0.75, 0.1, d) + pow(max(0.0, 1.0 - d), 2.0) * 0.6; gl_FragColor = vec4(vC * k, 1.0);\n #include <colorspace_fragment>\n }' }));
    const size = new THREE.Vector2(); points.frustumCulled = false; points.renderOrder = 53;
    points.onBeforeRender = (renderer) => { u.uHalf.value = (renderer.getRenderTarget()?.height ?? renderer.getDrawingBufferSize(size).y) / 2; };
    // the glow round a burst, which the eye makes
    sheet([-300, 1000], FAR, MORE, 52, /* glsl */ `
      void main() { vec3 c = vec3(0.0); for (int i = 0; i < ${SLOTS}; i++) { float d = length(vAt - uShot[i].xy) / uShot[i].z; c += uLit[i] * (exp(-d * d * 1.3) * 0.075 + exp(-d * 1.6) * 0.022); } gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)) * 0.4 * uIn);`);
    group.add(points);
  }
  for (const [o, before] of show) { o.traverse((q) => { q.renderOrder = before ? 54.5 : 53; q.frustumCulled = false; for (const m of [(q as THREE.Mesh).material].flat()) if (m) { m.depthTest = false; m.transparent = true; } }); group.add(o); }
  group.traverse((o) => { o.userData.noFit = o.userData.noShadow = true; });

  let asked = false, here = 0, last = 0;
  const fetch_ = () => {
    asked = true; const load = new THREE.TextureLoader(), get = (name: string, colour: boolean, mips = false) => load.loadAsync(`./places/${name}${(name === 'crowd' ? few : spare) ? '-small' : ''}.webp`).then((t) => { t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.generateMipmaps = mips; t.minFilter = mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.anisotropy = mips ? 4 : 1; return t; });
    void Promise.all([get('seu', true, true), get('seu-depth', false), get('crowd', true)]).then(([a, b, c]) => { u.tTown.value = a; u.tMask.value = b; u.tCrowd.value = c; }, () => { asked = false; });
  };
  const place = (eye: V3, gaze: V3) => { group.position.set(...eye); group.rotation.set(0, Math.atan2(-(gaze[0] - eye[0]), -(gaze[2] - eye[2])), 0); group.updateMatrix(); };
  const fire = (t: number) => {
    for (let s = 0; s < SLOTS; s++) {
      const now = t + (s * EVERY) / SLOTS + 40, turn = Math.floor(now / EVERY), age = now - turn * EVERY - UP, n = turn * SLOTS + s, k = SHOTS[Math.floor(chance(n, 1) * SHOTS.length)], size = k.size * (0.85 + 0.3 * chance(n, 2));
      flashes[s].set(480 + ((s * 2 + turn) % SLOTS) * 215 + 130 * (chance(n, 3) - 0.5), Math.max(size + 235, 330 + 190 * chance(n, 4)), size, age); falls[s].set(flashes[s].x + 220 * (chance(n, 5) - 0.5), 720, 0); hues[s].set(...k.hue); tips[s].set(...k.tip);
      const on = age < 0 ? 0 : (1 - Math.exp(-age * 14)) * Math.exp(-age * 0.95) * Math.max(0, 1 - age / OUT) * (size / 170) ** 2 * 1.9; lit[s].set(...k.hue).multiplyScalar(0.6).addScaledVector(tips[s], 0.4).multiplyScalar(on);
    }
  };
  if (glow) { flashes[0].set(1165, 345, 300, 0); }
  return {
    group,
    spot: (eye, gaze) => {
      const to = new THREE.Vector3();
      return { room: true, get at() { return eye(); }, get to() { place(eye(), gaze()); const low = matchMedia('(min-aspect-ratio: 3/2)').matches && wide(); return to.set(...at(matchMedia('(max-aspect-ratio: 1/1)').matches ? 1190 : low ? 800 : 1040, low ? 970 : 800, 3)).applyMatrix4(group.matrix).toArray() as V3; }, fov: 33.6, across: 48.5, play: 0.06, sway: { rate: 0.21, reach: 0.02 } };
    },
    update: (t, on) => {
      if (on && !asked) fetch_();
      const dt = Math.min(0.1, Math.max(0, t - last)); last = t;
      // it opens once all of it is there, and shuts at once
      here = Math.min(1, Math.max(0, here + (on && u.tCrowd.value ? dt / 1.1 : -dt / 0.3)));
      group.visible = here > 0.002; if (!group.visible) return false;
      u.uT.value = t % 5000; u.uIn.value = here * here * (3 - 2 * here);
      if (shells) fire(t); else if (glow) lit[0].set(...glow).multiplyScalar(0.96 + 0.04 * Math.sin(t * 1.3));
      return true;
    },
  };
}
