import type { Sky } from '../daylight';
import { THREE } from './kit';

/**
 * How much of the sky each part of a room can see. One light for the whole sky falls the same on every wall, which is what
 * makes a drawn room look flat: in a real one the wall by the window is bright, and the far corner and the ceiling are not.
 *
 * It is worked out once, when the room is built, at the points of a coarse grid: from which way the light of the windows
 * comes there, and how much of it. That fits a very small block of a picture, which the walls, the floor and the ceiling
 * then look up. It costs one look-up for each point drawn, whatever the number of windows, and holds for every hour.
 */

/** A window, as a rectangle: its middle, half its width as a vector along the wall, half its height, and the way it faces, into the room. */
export interface Opening { at: THREE.Vector3; half: THREE.Vector3; tall: number; faces: THREE.Vector3 }
export interface Skylight { texture: THREE.Data3DTexture; min: THREE.Vector3; size: THREE.Vector3 }

/** `sees` says whether a window can be seen from a point at all, where walls stand between them. It is asked once for each place along the room, with the point on the floor there. */
export function skylight(box: THREE.Box3, cells: [number, number, number], openings: Opening[], sees: (p: THREE.Vector3, o: Opening) => boolean = () => true): Skylight {
  const [nx, ny, nz] = cells, data = new Uint16Array(nx * ny * nz * 4), min = box.min.clone(), size = box.getSize(new THREE.Vector3());
  const p = new THREE.Vector3(), d = new THREE.Vector3(), A = 5, B = 4, half = THREE.DataUtils.toHalfFloat;
  // the pieces each window is cut into, written out as plain numbers: they are gone through a million times
  const cut = openings.map((o) => {
    const at: number[] = [];
    for (let a = 0; a < A; a++) for (let b = 0; b < B; b++) { d.copy(o.at).addScaledVector(o.half, ((a + 0.5) / A) * 2 - 1); d.y += (((b + 0.5) / B) * 2 - 1) * o.tall; at.push(d.x, d.y, d.z); }
    return { at: Float64Array.from(at), area: (4 * o.half.length() * o.tall) / (A * B), fx: o.faces.x, fy: o.faces.y, fz: o.faces.z };
  });
  for (let n = 0; n < nx; n++) {
    p.set(min.x + ((n + 0.5) / nx) * size.x, min.y, min.z);
    const seen = cut.filter((_, i) => sees(p, openings[i]));
    for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) {
      const y = min.y + ((j + 0.5) / ny) * size.y, z = min.z + ((k + 0.5) / nz) * size.z;
      let all = 0, sx = 0, sy = 0, sz = 0;
      for (const { at, area, fx, fy, fz } of seen) for (let i = 0; i < at.length; i += 3) {
        const dx = at[i] - p.x, dy = at[i + 1] - y, dz = at[i + 2] - z;
        const l2 = dx * dx + dy * dy + dz * dz + 0.12, l = Math.sqrt(l2), w = (area * Math.max(0, -(dx * fx + dy * fy + dz * fz) / l)) / l2, by = w / l;   // the piece of window, as large as it looks from here
        all += w; sx += dx * by; sy += dy * by; sz += dz * by;
      }
      const i = (n + nx * (j + ny * k)) * 4;
      data[i] = half(sx); data[i + 1] = half(sy); data[i + 2] = half(sz); data[i + 3] = half(all);
    }
  }
  const texture = new THREE.Data3DTexture(data, nx, ny, nz);
  texture.format = THREE.RGBAFormat; texture.type = THREE.HalfFloatType; texture.minFilter = texture.magFilter = THREE.LinearFilter; texture.needsUpdate = true;
  return { texture, min, size };
}

/** Let a surface take the light of the sky by how much of it that surface sees. `even` is the share every part gets, thrown on by the walls. `bays` is how far apart the bays of a long hall are, for its plaster: no two of them are quite alike. */
export function underSky<T extends THREE.MeshStandardMaterial | THREE.MeshLambertMaterial>(mat: T, sky: Skylight, even = 0.68, gain = 0.56, bays = 0): T {
  const before = mat.onBeforeCompile, key = mat.customProgramCacheKey;
  const u = { tSkylight: { value: sky.texture }, uSkyMin: { value: sky.min }, uSkySize: { value: sky.size }, uSkyMix: { value: new THREE.Vector2(even, gain) } };
  mat.onBeforeCompile = (sh, renderer) => {
    before.call(mat, sh, renderer);
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSkyAt, vSkyN;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSkyAt = (modelMatrix * vec4(transformed, 1.0)).xyz; vSkyN = mat3(modelMatrix) * objectNormal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nprecision highp sampler3D;\nuniform sampler3D tSkylight; uniform vec3 uSkyMin, uSkySize; uniform vec2 uSkyMix; varying vec3 vSkyAt, vSkyN;')
      .replace('#include <aomap_fragment>', /* glsl */ `#include <aomap_fragment>
        vec3 skyN = normalize(vSkyN) * (gl_FrontFacing ? 1.0 : -1.0);
        vec4 seen = texture(tSkylight, (vSkyAt + skyN * 0.22 - uSkyMin) / uSkySize);
        // light from one side falls on what faces it, and a little round the edge
        float skyShare = uSkyMix.x + uSkyMix.y * max(0.0, dot(seen.xyz, skyN) * 0.8 + seen.w * 0.2);
        // no wall is painted quite evenly: broad patches a shade lighter and darker
        vec3 q = vSkyAt;
        ${bays ? `// Nor two bays alike. Plaster goes on in strokes as long as an arm and a roller leaves lanes, there is a joint at every pier, and
        // where something hung before is a patch of another white. s runs along the wall and h up it
        vec3 on = abs(skyN); float wall = 1.0 - step(0.7, on.y), s = on.x > 0.7 ? q.z : q.x, h = wall > 0.5 ? q.y : q.z;
        float bay = floor(s / BAY + 0.5), odd = fract(sin(bay * 12.9898 + on.x * 4.1 + wall) * 437.5853), lane = fract(sin(floor(s / 0.86 + odd) * 78.233) * 437.5853);
        vec2 w = vec2(s, h) * 2.3 + 0.9 * sin(vec2(h, s) * 1.9 + odd * 6.0);
        float strokes = sin(w.x + 2.1 * sin(w.y * 0.8)) * sin(w.y * 1.4 + 1.6 * sin(w.x * 1.1 + bay));
        vec2 fix = abs(vec2(s - (bay + (odd - 0.5) * 0.62) * BAY, h - 0.35 - odd * 1.5)) - vec2(0.19 + 0.2 * odd, 0.13);
        float marks = 1.0 + 0.03 * (odd - 0.5) + 0.016 * (lane - 0.5) + 0.014 * strokes;
        marks += wall * step(0.45, odd) * (1.0 - smoothstep(-0.03, 0.05, max(fix.x, fix.y))) * (0.022 - 0.05 * step(0.78, odd));
        // as high as a hand and a shoe come it is a little greyer, here more and there less
        marks -= wall * smoothstep(-0.1, -0.9, q.y) * (0.03 + 0.035 * strokes * lane);
        marks -= 0.075 * (1.0 - smoothstep(0.0015, 0.003 + fwidth(s), abs(s - bay * BAY))) * wall;
        skyShare *= marks; reflectedLight.directDiffuse *= marks;`.replaceAll('BAY', bays.toFixed(2)) : ''}
        skyShare *= 1.0 + 0.03 * sin(q.x * 0.83 + 1.7 * sin(q.y * 0.61 + q.z * 0.37)) * sin(q.y * 1.13 + q.z * 0.71 + 1.3 * sin(q.x * 0.47));
        reflectedLight.indirectDiffuse *= skyShare;`)
      // a wall in the dark has only a few tones to go from one end to the other: a grain finer than the eye sees hides the steps
      .replace('#include <dithering_fragment>', 'gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 160.0;');
  };
  mat.customProgramCacheKey = () => `${key.call(mat)}|sky${bays}`;
  return mat;
}

/** Heights of the windows above the floor, as a share of the room: a dark band under them and one over. */
const LOW = 0.34, HIGH = 4.2;

/**
 * The glass of the windows. It shows a little of the room, as glass does, more the flatter you look along it, and most at
 * night, when the room is the brighter side. Nothing is drawn twice for that: the shader follows the reflected look to the
 * wall of a plain box as large as the room, and works out what is there, wall, floor, or another window.
 */
export function glassy(box: THREE.Box3, windows?: { /** From where to where along z, in the wall at the low end of x. */ x: [number, number]; /** Along x, in the wall at the low end of z. */ z: [number, number] }): THREE.ShaderMaterial & { hour: (now: Sky) => void } {
  const u = {
    uMin: { value: box.min.clone() }, uMax: { value: box.max.clone() }, uWall: { value: new THREE.Vector3() }, uOut: { value: new THREE.Vector3() },
    uX: { value: new THREE.Vector2(...(windows?.x ?? [1, 0])) }, uZ: { value: new THREE.Vector2(...(windows?.z ?? [1, 0])) },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 vAt, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
      uniform vec3 uMin, uMax, uWall, uOut; uniform vec2 uX, uZ; varying vec3 vAt, vN;
      float within(vec2 r, float v) { return smoothstep(r.x - 0.06, r.x + 0.06, v) * smoothstep(r.y + 0.06, r.y - 0.06, v); }
      void main() {
        vec3 n = normalize(vN), look = normalize(vAt - cameraPosition); if (dot(look, n) > 0.0) n = -n;
        float face = 1.0 - abs(dot(look, n)), some = 0.045 + 0.955 * pow(face, 5.0);
        vec3 d = reflect(look, n), t3 = max((uMin - vAt) / d, (uMax - vAt) / d); t3 = mix(t3, vec3(1e3), lessThan(t3, vec3(0.05)));
        float t = min(t3.x, min(t3.y, t3.z)); vec3 p = vAt + d * t;
        float up = (p.y - uMin.y) / (uMax.y - uMin.y);
        vec3 c = uWall * mix(0.62, 1.0, smoothstep(0.0, 0.5, up) * smoothstep(1.25, 0.6, up));
        if (t == t3.y) c = p.y < uMin.y + 0.1 ? uWall * 0.42 : uWall * 0.8;
        float open = within(vec2(${LOW}, ${HIGH}), p.y - uMin.y) * (t == t3.x && d.x < 0.0 ? within(uX, p.z) : t == t3.z && d.z < 0.0 ? within(uZ, p.x) : 0.0);
        c = mix(c, uOut, open);
        gl_FragColor = vec4(c, clamp(some * 1.5, 0.0, 0.85));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  return Object.assign(mat, {
    hour: ({ day, warm }: Sky) => {
      u.uWall.value.set(0.012 + 0.5 * day + 0.16 * warm, 0.018 + 0.5 * day + 0.08 * warm, 0.036 + 0.5 * day + 0.05 * warm);
      u.uOut.value.set(0.05 + 0.95 * day + 0.5 * warm, 0.07 + 0.98 * day + 0.1 * warm, 0.14 + 0.98 * day - 0.2 * warm * day);
    },
  });
}
