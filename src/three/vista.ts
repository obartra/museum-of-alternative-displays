import type { Sky } from '../daylight';
import { NOISE, THREE } from './kit';
import { landPictures, type LandPicture } from './land';
import { Again } from './line';
import { surfaceOf } from './picture';
import { CARS, EVERY, PERIOD, WAYS } from './window/traffic';

/**
 * What the windows look out on: Manresa from above the roofs, with Montserrat behind it. The town and the mountain are
 * the ones of https://obartra.github.io/catalonia-3d/, seen once from this spot and kept as three pictures:
 *   day    the land under a morning sun, clear where the sky is
 *   night  what the lamps and the windows light, on black
 *   maps   four grey strips, top to bottom: how much of the day is morning sun, how much light an evening sun adds,
 *          how near things are, and what is glass (light, each window in a grey of its own) or leaves (dark)
 * That is enough to light the town again for any hour, to put air between near and far, to let near things slide across
 * far ones as the eye moves, and to drive cars behind the trees. It is one band and one ball, whatever is in the picture.
 */

const rad = (d: number) => (d * Math.PI) / 180;
/**
 * How the land lies in its pictures. Directions are compass bearings of the room: north is +z, east is -x, so that the
 * mountain stands to the south, behind the stand. The first tenth of the width is the quarter nobody looks at.
 */
export const LAND = {
  from: 20, split: 75, to: 262, left: 0.1,
  /** Heights are spaced by their tangent. The lowest seventh of the picture is the ground at the foot of the building, seen only from close to the glass. */
  top: Math.tan(rad(12)), foot: Math.tan(rad(-20)), under: 0.15, deep: Math.tan(rad(-35)),
};
/** The stage is looked at from a little above, so the land is hung low: the mountain then stands in the window and not above it. */
export const DIP = 5.2;
/** The town turned against the room, so that its south-south-west is what the windows behind the stand frame. */
const TURN = rad(33);
const RADIUS = 90, EYE_Y = 1.7;

/** The way to a light, from anywhere: they are far enough for that. */
export const toward = (at: { az: number; el: number }, out = new THREE.Vector3()): THREE.Vector3 =>
  out.set(-Math.sin(rad(at.az)) * Math.cos(rad(at.el)), Math.sin(rad(at.el)), Math.cos(rad(at.az)) * Math.cos(rad(at.el)));

/** The four strips of the maps laid over each other, one to a channel: morning sun, evening sun, nearness, and glass or leaves. */
export interface Maps { data: Uint8Array; width: number; height: number }
export interface Land { land: HTMLImageElement; lights: HTMLImageElement; maps: Maps; /** The first two as files. */ files: [LandPicture, LandPicture] }

/** One look-up then finds all four, where the strips would take one each. Done a few rows at a time, so that no frame waits on it. */
async function overlay(i: HTMLImageElement): Promise<Maps> {
  const width = i.naturalWidth, height = i.naturalHeight / 4, data = new Uint8Array(width * height * 4), ROWS = 46;
  const c = document.createElement('canvas'); c.width = width; c.height = ROWS;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  for (let y = 0; y < height; y += ROWS) {
    const rows = Math.min(ROWS, height - y);
    for (let n = 0; n < 4; n++) {
      g.drawImage(i, 0, n * height + y, width, rows, 0, 0, width, rows);
      const from = g.getImageData(0, 0, width, rows).data;
      // a picture handed over as plain numbers starts at the bottom
      for (let r = 0; r < rows; r++) for (let x = 0, a = r * width * 4, b = (height - 1 - y - r) * width * 4 + n; x < width; x++, a += 4, b += 4) data[b] = from[a];
    }
    await new Promise((done) => setTimeout(done, 0));
  }
  return { data, width, height };
}

let fetched: Promise<Land> | undefined;
/** The three pictures, fetched and unpacked once however many stages ask. */
export function landscape(): Promise<Land> {
  fetched ??= landPictures().then(async ([land, lights, maps]) => ({ land: land.image, lights: lights.image, maps: await overlay(maps.image), files: [land, lights] as [LandPicture, LandPicture] })).catch((e) => { fetched = undefined; throw e; });
  return fetched;
}

export interface Vista {
  group: THREE.Group;
  /** The hour, and the seconds gone by since the last picture. */
  set: (sky: Sky, dt?: number) => void;
  /** Where the eye is, in metres from where the view was taken. What is near moves against what is far. */
  walk: (x: number, y: number, z: number) => void;
  /** Kept when the land has arrived and been handed to the graphics card. */
  ready: Promise<void>;
  /** Show the land at once, without the fade it gets when it arrives late. For still pictures. */
  settle: () => void;
}

/** The colour of the air at a height above the level, towards or away from the light. The sky and the haze over the land share it. */
const AIR = /* glsl */ `
  uniform float uDay, uWarm;
  vec3 air(float el, float s) {
    float up = clamp(el / 1.3, 0.0, 1.0), a = 0.5 + 0.5 * s;
    vec3 day = mix(vec3(0.80, 0.85, 0.88), vec3(0.36, 0.54, 0.80), pow(up, 0.5)) * 1.18;
    // deep blue, with the glow of the town along the horizon
    vec3 night = mix(vec3(0.05, 0.065, 0.11), vec3(0.008, 0.014, 0.034), pow(up, 0.45)) + vec3(0.08, 0.044, 0.02) * exp(-max(el, 0.0) * 13.0);
    // a low sun: gold round it, rose along the rest of the horizon, violet above
    vec3 low = mix(vec3(0.60, 0.29, 0.34), vec3(1.55, 0.60, 0.18), a * a * a), high = mix(vec3(0.13, 0.16, 0.34), vec3(0.42, 0.30, 0.46), a);
    vec3 red = mix(low, high, smoothstep(0.0, 0.42, el)) * (0.22 + 0.95 * uDay);
    return mix(mix(night, day, uDay), red, uWarm);
  }`;
/** The same away from a dusk, when it does not matter which way one looks: worked out once for a height, and not for every point. */
function plainAir(el: number, day: number, out: THREE.Vector3): void {
  const up = Math.min(1, el / 1.3), a = Math.sqrt(up), b = up ** 0.45, g = Math.exp(-el * 13);
  const by = [[0.8, 0.36], [0.85, 0.54], [0.88, 0.8]].map(([x, y]) => (x + (y - x) * a) * 1.18), dark = [[0.05, 0.008, 0.08], [0.065, 0.014, 0.044], [0.11, 0.034, 0.02]].map(([x, y, t]) => x + (y - x) * b + t * g);
  out.fromArray(by.map((v, i) => dark[i] + (v - dark[i]) * day));
}

/** From a bearing (as a flat direction) and a height (as a tangent) to the place in the pictures. */
const PLACE = /* glsl */ `
  float up(float t) {
    return t < ${LAND.foot.toFixed(5)} ? (t - ${LAND.deep.toFixed(5)}) / ${(LAND.foot - LAND.deep).toFixed(5)} * ${LAND.under}
      : ${LAND.under} + (t - ${LAND.foot.toFixed(5)}) / ${(LAND.top - LAND.foot).toFixed(5)} * ${1 - LAND.under};
  }
  vec2 place(vec2 n, float t) {
    float az = degrees(atan(-n.x, n.y)); az += az < 0.0 ? 360.0 : 0.0;
    float u = az < ${LAND.split.toFixed(1)} ? (az - ${LAND.from.toFixed(1)}) / ${(LAND.split - LAND.from).toFixed(1)} * ${LAND.left}
      : ${LAND.left} + (az - ${LAND.split.toFixed(1)}) / ${(LAND.to - LAND.split).toFixed(1)} * ${1 - LAND.left};
    return vec2(u, up(t));
  }`;

/** High cloud, as a small tile of uneven grey that repeats without a seam. */
let veil: THREE.DataTexture | undefined;
function clouds(): THREE.DataTexture {
  if (veil) return veil;
  const S = 256, CELLS = 16, data = new Uint8Array(S * S), r = Array.from({ length: 4096 }, (_, i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); });
  const noise = (x: number, y: number, n: number, salt: number) => {
    const X = Math.floor(x), Y = Math.floor(y), f = x - X, g = y - Y, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), at = (i: number, j: number) => r[(((X + i) % n) + ((Y + j) % n) * n + salt) & 4095];
    return (at(0, 0) * (1 - a) + at(1, 0) * a) * (1 - b) + (at(0, 1) * (1 - a) + at(1, 1) * a) * b;
  };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = (x / S) * CELLS, v = (y / S) * CELLS, c = noise(u, v, CELLS, 0) * 0.55 + noise(u * 2, v * 2, CELLS * 2, 977) * 0.28 + noise(u * 4, v * 4, CELLS * 4, 0) * 0.17;
    data[y * S + x] = 255 * (0.5 + (c - 0.5) * 0.82);
  }
  veil = new THREE.DataTexture(data, S, S, THREE.RedFormat); veil.wrapS = veil.wrapT = THREE.RepeatWrapping;
  veil.magFilter = THREE.LinearFilter; veil.minFilter = THREE.LinearMipmapLinearFilter; veil.generateMipmaps = true; veil.needsUpdate = true;
  return veil;
}

/** The sky and the land beyond the walls. */
export function vista(): Vista {
  const group = new THREE.Group();
  const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const v3 = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) });
  const blank = new THREE.DataTexture(new Uint8Array(4), 1, 1); blank.needsUpdate = true;
  const u = {
    tLand: { value: blank as THREE.Texture }, tLights: { value: blank as THREE.Texture }, tMaps: { value: blank as THREE.Texture },
    uDay: { value: 1 }, uWarm: { value: 0 }, uLamps: { value: 0 }, uShow: { value: 0 }, uTime: { value: 0 }, uDip: { value: rad(DIP) },
    uSun: v3(), uMoon: v3(), uSunUp: { value: 1 }, uEye: v3(), uLow: { value: 0 }, uFine: { value: true },
    uAmb: v3(), uEast: v3(), uWest: v3(), uSunFlat: { value: new THREE.Vector2(0, 1) }, uFar: v3(), uPane: v3(), tClouds: { value: clouds() },
  };
  let since = 0, still = false;
  const again = new Again();
  const arrive = (): Promise<void> => landscape().then(async ({ files, maps }) => {
    const [far, lit] = await Promise.all(files.map(surfaceOf)); far.anisotropy = 2; lit.anisotropy = 1;
    const m = new THREE.DataTexture(maps.data, maps.width, maps.height); m.magFilter = THREE.LinearFilter; m.minFilter = THREE.LinearMipmapLinearFilter; m.generateMipmaps = true; m.needsUpdate = true;
    u.tLand.value = far; u.tLights.value = lit; u.tMaps.value = m;
    since = performance.now();
  }).catch(() => { /* no land then: the sky is there all the same, and it is asked for again after a while */ again.failed(); });
  const ready = arrive();

  // the land: a tall band standing in a part circle well beyond the walls. It only says where to draw; the shader finds what is there
  const N = 48, pos: number[] = [], idx: number[] = [], foot = EYE_Y - RADIUS * Math.tan(rad(38)), top = EYE_Y + RADIUS * Math.tan(rad(13));
  for (let i = 0; i <= N; i++) {
    const az = LAND.from - 4 + ((LAND.to - LAND.from + 8) * i) / N, x = -Math.sin(rad(az)) * RADIUS, z = Math.cos(rad(az)) * RADIUS;
    pos.push(x, foot, z, x, top, z);
    if (i < N) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const band = new THREE.BufferGeometry();
  band.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); band.setIndex(idx);
  /** The way from the eye, in the directions of the room, whichever way the group is turned and however large it is. */
  const LOOK = 'varying vec3 vDir; void main() { vDir = position - (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  const land = new THREE.Mesh(band, new THREE.ShaderMaterial({
    uniforms: u, vertexShader: LOOK,
    fragmentShader: /* glsl */ `
      uniform sampler2D tLand, tLights, tMaps; uniform float uLamps, uShow, uTime, uDip, uSunUp, uLow; uniform vec3 uEye, uAmb, uEast, uWest, uFar, uPane; uniform vec2 uSunFlat; varying vec3 vDir;
      uniform bool uFine;
      float h31(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      /** Slow uneven swells, 0 to 1: enough for cloud shadows and mist, and far cheaper than noise. */
      float swell(vec2 p) { return 0.5 + 0.25 * (sin(p.x * 1.7 + 1.9 * sin(p.y * 0.9 + 1.0)) + sin(p.y * 2.3 + p.x * 0.6 + 1.6 * sin(p.x * 1.3 - 2.0))); }
      ${AIR}
      ${PLACE}
      void main() {
        // the height above the level as a tangent, with the land hung as low as it is
        float h = max(length(vDir.xz), 1e-4), a = vDir.y / h, t = (a + ${Math.tan(rad(DIP)).toFixed(5)}) / (1.0 - a * ${Math.tan(rad(DIP)).toFixed(5)}); vec2 n = vDir.xz / h;
        vec2 uv = place(n, t), dx = dFdx(uv), dy = dFdy(uv);
        if (abs(dx.x) + abs(dy.x) > 0.2) { dx = vec2(0.0); dy = vec2(0.0); }
        vec2 mx = dx * 0.7, my = dy * 0.7;
        vec4 m = textureGrad(tMaps, uv, mx, my);
        // what is that way as seen from where the eye now is: out to the depth of the picture there, and once more if that finds something else.
        // the floor mirrors the land too blurred for any of that to show, and for the leaves and the mist
        if (uFine) {
          float from = uv.x, per = from < ${LAND.left} ? ${((LAND.left * 180) / Math.PI / (LAND.split - LAND.from)).toFixed(5)} : ${(((1 - LAND.left) * 180) / Math.PI / (LAND.to - LAND.split)).toFixed(5)};
          // how far the eye has gone along that way and across it. Bearings grow from the south towards the west
          float along = dot(uEye.xz, n), across = uEye.z * -n.x + uEye.x * -n.y;
          for (int i = 0; i < 2; i++) {
            float w = max(m.b * m.b, 0.0009) * 0.05556, was = m.b, k = 1.0 / (1.0 + along * w);
            uv = vec2(from + across * w * k * per, up((t + uEye.y * w) * k));
            m = textureGrad(tMaps, uv, mx, my);
            if (abs(m.b - was) < 0.012) break;
          }
        }
        float far = 18.0 / max(m.b * m.b, 0.0009), s = dot(n, uSunFlat), what = m.a, leaf = smoothstep(0.38, 0.12, what), glass = smoothstep(0.56, 0.62, what);
        // the leaves are never quite still
        uv.y = max(uv.y, 0.004); vec2 at = uv;
        if (uFine && leaf > 0.0) at += vec2(0.00022, 0.0005) * leaf * (sin(uTime * 1.7 + uv.x * 190.0 + uv.y * 23.0) + 0.6 * sin(uTime * 2.9 + uv.x * 420.0));
        // a camera set for the room leaves the far distance a touch soft
        vec4 c = textureGrad(tLand, at, dx * 1.25, dy * 1.25);
        float east = m.r, west = m.g * 0.86;
        // the shadows of a few clouds going over
        vec2 ground = (uEye.xz + n * min(far, 1400.0)) * 0.0045;
        float shade = 1.0 - 0.45 * smoothstep(0.55, 0.85, swell(ground * 1.6 + vec2(uTime * 0.02, 0.0)));
        // the picture taken apart, into what the sky lights and what the sun does, and put together again for the hour
        vec3 open = c.rgb * (1.0 - east), morning = c.rgb * east, evening = open * west / (1.0 - west);
        vec3 col = open * uAmb + (morning * uEast + evening * uWest) * shade;
        // glass: a share of the sky by day, and the low sun full in the face at either end of it
        if (glass > 0.0) col += glass * (uWarm > 0.0 ? air(0.35, s) * (uDay + uWarm) : uPane * uDay) * 0.1;
        if (uLow > 0.0) col += glass * (west * uWest + east * uEast * uLow) * vec3(1.0, 0.62, 0.3) * uLow * 2.4;
        // the lamps come on along the streets, then the windows one by one. Through the night one goes out here and another comes on there
        if (uLamps > 0.0) {
        vec3 lamp = textureGrad(tLights, uv, dx, dy).rgb;
        float kind = clamp(floor((what - 0.64) / 0.045), 0.0, 7.0), who = fract(kind * 0.375 + 0.06), gone = floor(uTime / 23.0 + who * 9.0), awake = step(0.12, h31(vec3(kind, gone, 3.0)));
        float on = mix(smoothstep(0.02, 0.16, uLamps - 0.12 * swell(ground * 5.0)), smoothstep(0.0, 0.04, uLamps * 1.04 - 0.16 - 0.8 * who) * awake, glass);
        // a dark window is as dim as the wall round it, not a hole in it
        float bright = max(lamp.r, max(lamp.g, lamp.b));
        col += mix(lamp * min(1.0, 0.07 / max(bright, 0.001)) * glass, lamp, on) * 1.7;
        }
        // air: a little by day, more towards a low sun, and a thin mist over the low ground that drifts
        float mist = 0.0;
        if (uFine) mist = smoothstep(-0.02, -0.10, t) * smoothstep(-0.31, -0.12, t) * smoothstep(60.0, 260.0, far) * (0.35 + 0.65 * swell(vec2(uv.x * 34.0 - uTime * 0.03, t * 20.0 + uTime * 0.02)));
        float haze = min(0.42, far / (far + 5200.0) * 1.12) * (0.78 - 0.18 * uWarm) + mist * (0.09 + 0.07 * uWarm + 0.10 * (1.0 - uDay));
        // against a low sun the land goes dark, and the air over it holds more violet than gold
        col = mix(col, uWarm > 0.0 ? mix(air(0.03, s), vec3(0.42, 0.24, 0.30) * (0.12 + 0.8 * uDay), uWarm * 0.62) : uFar, haze);
        float ends = smoothstep(0.0, 0.03, uv.x) * smoothstep(1.0, 0.975, uv.x) * step(uv.y, 0.999);
        gl_FragColor = vec4(col, c.a * ends * uShow);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
  }));
  land.renderOrder = -19; land.frustumCulled = false;
  // the mirror of the floor gets the plain land
  land.onBeforeRender = (_renderer, _scene, camera) => { const m = land.material as THREE.ShaderMaterial, fine = !camera.userData.mirror; if (u.uFine.value !== fine) { u.uFine.value = fine; m.uniformsNeedUpdate = true; } };

  // the sky: one big ball, shaded by direction
  const sky = new THREE.Mesh(new THREE.SphereGeometry(260, 48, 24), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform float uDip, uTime, uSunUp, uLow; uniform vec3 uSun, uMoon; uniform sampler2D tClouds; varying vec3 vDir;
      ${NOISE}
      ${AIR}
      void main() {
        vec3 d = normalize(vDir);
        float el = asin(clamp(d.y, -1.0, 1.0)) + uDip, s = max(dot(d, uSun), 0.0), m = max(dot(d, uMoon), 0.0);
        vec3 col = air(max(el, 0.0), dot(d, uSun));
        // the land covers what is under the level: only its ends show this, as ground, a shade darker than the air over it
        if (el < -0.03) col *= vec3(0.62, 0.65, 0.66);
        else {
        // high thin cloud, white by day, lit from under by a low sun, and all but gone at night
        float cloud = texture2D(tClouds, (d.xz / (abs(d.y) + 0.22) * 1.3 + uTime * 0.0016) / 16.0).r, veil = smoothstep(0.38, 0.75, cloud);
        vec3 lit = mix(vec3(1.02, 1.02, 1.01), mix(vec3(0.62, 0.34, 0.44), vec3(1.9, 0.72, 0.28), pow(s, 3.0)) * (0.2 + 0.9 * uDay), uWarm);
        col = mix(col, lit, veil * 0.6 * max(uDay, uWarm * 0.8));
        // the sun, redder and larger the lower it stands
        vec3 fire = mix(vec3(1.0, 0.84, 0.62), vec3(1.5, 0.50, 0.14), uLow);
        col += fire * (pow(s, 5.0) * 0.22 + pow(s, 40.0) * 0.6 + pow(s, 700.0) * 3.0) * (0.25 + 0.75 * uSunUp) * max(uDay, uWarm * 0.7);
        col += fire * smoothstep(0.99967, 0.99978, s) * 7.0 * max(uDay, uWarm);
        // the moon with its seas, and the stars once it is dark
        if (uDay < 1.0) {
        float dark = (1.0 - uDay) * (1.0 - 0.7 * uWarm), disc = smoothstep(0.99972, 0.99979, m);
        vec3 pale = mix(vec3(0.75, 0.82, 1.0), vec3(1.0, 0.76, 0.5), uWarm);
        col += pale * (pow(m, 6.0) * 0.035 + pow(m, 120.0) * 0.12 + pow(m, 1400.0) * 0.25) * dark;
        col = mix(col, pale * (1.9 - 1.1 * (disc > 0.0 ? smoothstep(0.42, 0.62, vnoise(d * 95.0 + 4.0)) : 0.0)), disc * smoothstep(0.05, 0.5, 1.0 - uDay));
        vec3 q = d * 230.0, qi = floor(q), qf = fract(q) - 0.5; float star = h31(qi);
        col += vec3(0.8, 0.86, 1.0) * step(0.9972, star) * smoothstep(0.24, 0.0, length(qf)) * (0.3 + 0.7 * h31(qi + 7.0)) * (0.8 + 0.2 * sin(uTime * 2.3 + star * 9000.0)) * smoothstep(0.03, 0.25, el) * (1.0 - veil * 0.6) * dark * dark * (1.0 - disc);
        }
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    // drawn after the room, as the land is, so that only what is seen through the windows is worked out
    side: THREE.BackSide, transparent: true, depthWrite: false,
  }));
  sky.renderOrder = -20; sky.frustumCulled = false;
  const cars = traffic(u);
  group.add(sky, land, cars.mesh);

  const c = new THREE.Color();
  const put = (to: { value: THREE.Vector3 }, r: number, g: number, b: number, k = 1) => to.value.set(r * k, g * k, b * k);
  return {
    group, ready,
    set: (now, dt = 0) => {
      if (again.now) void arrive();
      const { day, warm, sun, moon } = now;
      if (!calm) u.uTime.value += Math.min(dt, 0.1);
      u.uDay.value = day; u.uWarm.value = warm; u.uLamps.value = now.lamps; u.uSunUp.value = sun.up;
      toward(sun, u.uSun.value); toward(moon, u.uMoon.value); u.uSunFlat.value.set(u.uSun.value.x, u.uSun.value.z).normalize();
      plainAir(0.03, day, u.uFar.value); plainAir(0.35, day, u.uPane.value);
      const low = 1 - Math.min(1, Math.max(0, (sun.el - 1) / 11)); u.uLow.value = low * Math.min(1, warm * 2);
      // the sky's own light, and the sun's from either side of the town as it goes over from the east to the west
      const over = Math.min(1, Math.max(0, (sun.az - 84) / 50)), mild = 1.36 * day;
      put(u.uAmb, 0.012 + mild * (1 - 0.34 * warm) + 0.1 * warm, 0.019 + mild * (1 - 0.42 * warm) + 0.085 * warm, 0.05 + mild * (1 - 0.2 * warm) + 0.17 * warm);
      const k = sun.up * Math.max(day, warm * 0.6); c.setRGB(1, 1, 1).lerp(new THREE.Color(1.5, 0.66, 0.26), u.uLow.value);
      put(u.uEast, c.r, c.g, c.b, 1.5 * k * (1 - over)); put(u.uWest, c.r, c.g, c.b, 1.1 * k * over);
      // the moon stands over the mountain: it silvers the roofs, which is what the morning sun lights most
      const silver = moon.up * (1 - day) * (1 - warm * 0.6); u.uEast.value.x += 0.022 * silver; u.uEast.value.y += 0.036 * silver; u.uEast.value.z += 0.085 * silver;
      u.uShow.value = !since ? 0 : still ? 1 : Math.min(1, (performance.now() - since) / 700);
      cars.drive(u.uTime.value);
    },
    walk: (x, y, z) => { const e = u.uEye.value.set(x, y, z); e.multiplyScalar(1 / (1 + e.length() / 4)); },
    settle: () => { still = true; },
  };
}

// ---------- the cars ----------

/** Body colours as Spain registers them: white first, then greys, black, a blue and a red. */
const PAINT = [0xf1f1ee, 0xf1f1ee, 0x9b9fa3, 0x5b6066, 0x17191b, 0xf1f1ee, 0x33517a, 0x9b9fa3, 0x8c1f1f, 0x17191b];

/** All the cars in one mesh. Each corner is put where the eye would see it, so that a car passes behind what is nearer than it is. */
function traffic(u: Record<string, THREE.IUniform>): { mesh: THREE.Mesh; drive: (t: number) => void } {
  // a car: hull, cabin, lamps, and two patches on the road for its shadow and its beam. x is ahead, y up
  const pos: number[] = [], nor: number[] = [], part: number[] = [], idx: number[] = [];
  const quad = (p: number[][], n: number[], what: number) => { const b = pos.length / 3; for (const q of p) { pos.push(...q); nor.push(...n); part.push(what); } idx.push(b, b + 1, b + 2, b, b + 2, b + 3); };
  /** A box whose top may be shorter than its foot. */
  const box = (x0: number, x1: number, y0: number, y1: number, w: number, f: number, b: number, side: number, lid: number, inset = 0) => {
    const a = x0 + b, c = x1 - f, v = w - inset;
    quad([[x0, y0, -w], [x1, y0, -w], [c, y1, -v], [a, y1, -v]], [0, 0.2, -1], side); quad([[x0, y0, w], [x1, y0, w], [c, y1, v], [a, y1, v]], [0, 0.2, 1], side);
    quad([[x1, y0, -w], [x1, y0, w], [c, y1, v], [c, y1, -v]], [0.8, 0.5, 0], side); quad([[x0, y0, -w], [x0, y0, w], [a, y1, v], [a, y1, -v]], [-0.8, 0.5, 0], side);
    quad([[a, y1, -v], [c, y1, -v], [c, y1, v], [a, y1, v]], [0, 1, 0], lid);
  };
  quad([[-2.5, 0.02, -1.15], [2.5, 0.02, -1.15], [2.5, 0.02, 1.15], [-2.5, 0.02, 1.15]], [0, 1, 0], 5);
  quad([[2.2, 0.03, -1], [15, 0.03, -3.4], [15, 0.03, 3.4], [2.2, 0.03, 1]], [0, 1, 0], 6);
  box(-2.1, 2.1, 0.12, 0.34, 0.86, 0, 0, 2, 2); box(-2.12, 2.12, 0.3, 0.86, 0.9, 0.14, 0.06, 0, 0, 0.05); box(-1.75, 1.05, 0.86, 1.42, 0.83, 0.72, 0.42, 1, 0, 0.16);
  for (const s of [-0.62, 0.62]) { quad([[2.13, 0.52, s - 0.2], [2.13, 0.52, s + 0.2], [2.1, 0.7, s + 0.2], [2.1, 0.7, s - 0.2]], [1, 0, 0], 3); quad([[-2.13, 0.56, s - 0.2], [-2.13, 0.56, s + 0.2], [-2.12, 0.74, s + 0.2], [-2.12, 0.74, s - 0.2]], [-1, 0, 0], 4); }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(part, 1)); g.setIndex(idx);
  // each way takes longer than the period, so the same start gives a few cars, a period apart
  const all = CARS.flatMap(([way, start], i) => Array.from({ length: Math.ceil(((WAYS[way].length / 3) * EVERY) / PERIOD) }, (_, n) => ({ way: WAYS[way], start: start + n * PERIOD, round: Math.ceil(((WAYS[way].length / 3) * EVERY) / PERIOD) * PERIOD, paint: PAINT[(i * 3 + n * 7) % PAINT.length] })));
  const at = new THREE.InstancedBufferAttribute(new Float32Array(all.length * 4), 4), paint = new THREE.InstancedBufferAttribute(new Float32Array(all.length * 3), 3), tilt = new THREE.InstancedBufferAttribute(new Float32Array(all.length), 1);
  all.forEach((a, i) => { const c = new THREE.Color(a.paint); paint.setXYZ(i, c.r, c.g, c.b); });
  at.setUsage(THREE.DynamicDrawUsage); tilt.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('at', at); g.setAttribute('paint', paint); g.setAttribute('tilt', tilt); g.instanceCount = all.length;

  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute float part, tilt; attribute vec4 at; attribute vec3 paint;
      uniform vec3 uEye; uniform float uDip; varying vec3 vN, vPaint, vP, vL; varying float vPart;
      void main() {
        float s = sin(at.w), c = cos(at.w);
        vec3 p = at.xyz + vec3(position.x * c + position.z * s, position.y + position.x * tilt, -position.x * s + position.z * c);
        vN = vec3(normal.x * c + normal.z * s, normal.y, -normal.x * s + normal.z * c); vPart = part; vPaint = paint; vP = p; vL = position;
        // hung as low as the land is, and drawn close by, where the walls and the frames of the windows can still hide it
        vec3 q = p - uEye; float h = max(length(q.xz), 1.0), el = atan(q.y, h) - uDip;
        vec3 eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(eye + vec3(q.x / h * cos(el), sin(el), q.z / h * cos(el)) * 80.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D tMaps, tLights; uniform float uLamps, uShow, uSunUp; uniform vec3 uAmb, uEast, uWest, uSun; varying vec3 vN, vPaint, vP, vL; varying float vPart;
      ${AIR}
      ${PLACE}
      void main() {
        float far = length(vP.xz); vec2 uv = place(vP.xz / far, vP.y / far);
        // behind a tree, a wall or a parked van
        float near = textureLod(tMaps, uv, 0.0).b;
        if (near > sqrt(18.0 / far) * 1.035 + 0.004) discard;
        vec3 n = normalize(vN), sun = uEast + uWest * 1.6; float a = uShow * smoothstep(620.0, 420.0, far) * smoothstep(0.03, 0.06, uv.x) * smoothstep(0.985, 0.96, uv.x);
        vec3 light = uAmb * (0.34 + 0.3 * n.y) + sun * max(dot(n, uSun), 0.0) * 0.55 + textureLod(tLights, uv, 3.0).rgb * uLamps * (1.1 + 1.1 * n.y);
        vec3 col = vPaint * light;
        if (vPart > 5.5) { float k = (1.0 - smoothstep(2.2, 15.0, vL.x)) * (1.0 - abs(vL.z) / 3.4); col = vec3(1.5, 1.3, 1.0); a *= k * k * 0.55 * uLamps; }
        else if (vPart > 4.5) { vec2 e = abs(vL.xz) / vec2(2.5, 1.15); col = vec3(0.0); a *= 0.6 * smoothstep(1.0, 0.7, e.x) * smoothstep(1.0, 0.6, e.y); }
        else if (vPart > 3.5) col = vec3(0.5, 0.02, 0.01) * (0.25 + 5.0 * uLamps);
        else if (vPart > 2.5) col = mix(vec3(0.7) * light, vec3(7.0, 6.2, 4.8), uLamps);
        else if (vPart > 1.5) col = vec3(0.02) * light;
        else if (vPart > 0.5) col = vec3(0.03) * light + air(0.5, 0.0) * 0.16 * (0.3 + n.y);
        col = mix(col, air(0.03, 0.0), min(0.4, 1.0 - exp(-far / 3600.0)));
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  mesh.renderOrder = -18; mesh.frustumCulled = false;

  const S = Math.sin(TURN), C = Math.cos(TURN);
  const p = [0, 0, 0], q = [0, 0, 0];
  /** A place on a way, on the curve through its points. */
  const on = (way: readonly number[], t: number, out: number[]) => {
    const last = way.length / 3 - 1, f = Math.min(last - 0.001, Math.max(0, t / EVERY)), i = Math.floor(f), k = f - i;
    for (let j = 0; j < 3; j++) {
      const w = (n: number) => way[Math.min(last, Math.max(0, n)) * 3 + j], a = w(i - 1), b = w(i), c = w(i + 1), d = w(i + 2);
      out[j] = 0.05 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k);
    }
  };
  return {
    mesh,
    drive: (t) => {
      all.forEach((a, i) => {
        const w = (((t - a.start) % a.round) + a.round) % a.round, end = (a.way.length / 3 - 1) * EVERY;
        if (w > end) { at.setXYZW(i, 0, -1e4, 1e4, 0); return; }
        on(a.way, w, p); on(a.way, Math.min(end, w + 0.25), q);
        if (w + 0.25 > end) { q[0] = p[0]; q[1] = p[1]; q[2] = p[2]; on(a.way, w - 0.25, p); }
        // east and north of the town, turned into the directions of the room
        const x = -(p[0] * C - p[1] * S), z = p[1] * C + p[0] * S, dx = -((q[0] - p[0]) * C - (q[1] - p[1]) * S), dz = (q[1] - p[1]) * C + (q[0] - p[0]) * S;
        at.setXYZW(i, x, p[2], z, Math.atan2(-dz, dx)); tilt.setX(i, Math.max(-0.12, Math.min(0.12, (q[2] - p[2]) / Math.max(0.3, Math.hypot(dx, dz)))));
      });
      at.needsUpdate = tilt.needsUpdate = true;
    },
  };
}
