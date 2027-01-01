import { THREE, type V3 } from './kit';
import { bits } from './swift';

/**
 * The light in the rooms that pieces have to themselves (walk/plan.ts, ROOMS).
 *
 * What gives light in such a room is large and near: a wall that is a screen, a cloth with a flame behind it, a stage. So
 * its light is soft, it falls off across a room, and whatever stands in the way throws a shadow without an edge. Lamps
 * that the graphics card works out for every point in every picture could not do that, and would cost every other piece of
 * the hall something too.
 *
 * Here it is worked out once, when the room is made, for every corner of every surface: how much of each of up to four
 * sources reaches it (`bake`). What a source gives out may change from one picture to the next, in brightness and colour.
 * The four shares are then only multiplied by it and added up, which costs next to nothing.
 */

/** A flat thing that shines: a corner, and its two sides. It shines to the side that u x v points to. `both` is the share that goes out at its back. */
export interface Sheet { of: number; a: V3; u: V3; v: V3; gain?: number; both?: number }
/** A small thing that shines all round. */
export interface Spark { of: number; at: V3; gain?: number }
/** What stands in the way of the light: from and to along x, y and z. */
export type Block = [number, number, number, number, number, number];
export interface Bake { from: (Sheet | Spark)[]; blocks?: Block[]; /** How many points of a sheet are looked at along each of its sides. */ fine?: number; /** How much of the light the walls send back. */ back?: number; /** The surface of the whole room, for the light that has been round it. */ area?: number }

/** Work out the four shares for each corner of a geometry, which has its normals and lies in the measures of the room. They are kept as the attribute \`lit\`. */
export function bake(geo: THREE.BufferGeometry, b: Bake): THREE.BufferGeometry {
  const P = geo.attributes.position, N = geo.attributes.normal, n = P.count, out = new Float32Array(n * 4), fine = b.fine ?? 3, blocks = b.blocks ?? [];
  // the sources as points: where, which way, how much, whose
  const pts: number[] = [], total = [0, 0, 0, 0];
  for (const s of b.from) {
    if ('at' in s) { pts.push(...s.at, 0, 0, 0, s.gain ?? 1, s.of, 1); total[s.of] += (s.gain ?? 1) * 4 * Math.PI; continue; }
    const nx = s.u[1] * s.v[2] - s.u[2] * s.v[1], ny = s.u[2] * s.v[0] - s.u[0] * s.v[2], nz = s.u[0] * s.v[1] - s.u[1] * s.v[0], area = Math.hypot(nx, ny, nz), g = s.gain ?? 1;
    total[s.of] += area * g * Math.PI * (1 + (s.both ?? 0));
    for (let i = 0; i < fine; i++) for (let j = 0; j < fine; j++) {
      const p = (i + 0.5) / fine, q = (j + 0.5) / fine;
      pts.push(s.a[0] + s.u[0] * p + s.v[0] * q, s.a[1] + s.u[1] * p + s.v[1] * q, s.a[2] + s.u[2] * p + s.v[2] * q, nx / area, ny / area, nz / area, (g * area) / (fine * fine), s.of, s.both ?? 0);
    }
  }
  // light that has been round the room comes from everywhere: as much on every surface
  const round = total.map((t) => (t * (b.back ?? 0.12)) / (b.area ?? 150));
  // the triangles of a shape meet in the same corners: each of those is worked out once
  let size = 64; while (size < n * 2) size *= 2;
  const first = new Int32Array(size).fill(-1), six = new Float32Array(6), mark = new Int32Array(six.buffer), all = new Float32Array(n * 6), last = new Int32Array(all.buffer);
  const some = (from: number, to: number): void => { for (let i = from; i < to; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i);
    six[0] = x; six[1] = y; six[2] = z; six[3] = nx; six[4] = ny; six[5] = nz; all.set(six, i * 6);
    let h = 7; for (let k = 0; k < 6; k++) { h = Math.imul(h ^ mark[k], 0x9e3779b1); h ^= h >>> 15; }
    let had = -1;
    for (h &= size - 1; (had = first[h]) >= 0; h = (h + 1) & (size - 1)) { const q = had * 6; if (last[q] === mark[0] && last[q + 1] === mark[1] && last[q + 2] === mark[2] && last[q + 3] === mark[3] && last[q + 4] === mark[4] && last[q + 5] === mark[5]) break; }
    if (had >= 0) { out.copyWithin(i * 4, had * 4, had * 4 + 4); continue; }
    first[h] = i;
    // a hair off the surface, so that nothing lies in its own shadow
    const ox = x + nx * 0.02, oy = y + ny * 0.02, oz = z + nz * 0.02;
    for (let k = 0; k < pts.length; k += 9) {
      const dx = pts[k] - ox, dy = pts[k + 1] - oy, dz = pts[k + 2] - oz, d2 = Math.max(0.06, dx * dx + dy * dy + dz * dz), d = Math.sqrt(d2);
      const here = (dx * nx + dy * ny + dz * nz) / d; if (here <= 0) continue;
      let there = 1;
      if (pts[k + 3] || pts[k + 4] || pts[k + 5]) { const c = -(dx * pts[k + 3] + dy * pts[k + 4] + dz * pts[k + 5]) / d; there = c > 0 ? c : -c * pts[k + 8]; if (there <= 0) continue; }
      let free = true;
      for (const q of blocks) {
        let lo = 0.001, hi = 0.985;
        for (let a = 0; a < 3 && lo < hi; a++) {
          const o = a === 0 ? ox : a === 1 ? oy : oz, w = a === 0 ? dx : a === 1 ? dy : dz;
          if (Math.abs(w) < 1e-6) { if (o < q[a * 2] || o > q[a * 2 + 1]) hi = -1; continue; }
          const t0 = (q[a * 2] - o) / w, t1 = (q[a * 2 + 1] - o) / w;
          lo = Math.max(lo, Math.min(t0, t1)); hi = Math.min(hi, Math.max(t0, t1));
        }
        if (lo < hi) { free = false; break; }
      }
      if (free) out[i * 4 + pts[k + 7]] += (here * there * pts[k + 6]) / d2;
    }
    for (let c = 0; c < 4; c++) out[i * 4 + c] += round[c];
  } };
  bits(n, 300, some);
  geo.setAttribute('lit', new THREE.BufferAttribute(out, 4));
  return geo;
}

/**
 * What the sources give out now. \`light(i)\` is a line of GLSL that says how bright and of what colour source i is: usually
 * one of the four colours of \`uLight\`, but a room whose sources are pictures can look at the pictures themselves.
 */
export interface Lights { uniforms: Record<string, { value: unknown }>; head: string; light: (i: number) => string }
export const plainLights = (): Lights & { now: THREE.Color[] } => { const now = Array.from({ length: 4 }, () => new THREE.Color(0, 0, 0)); return { now, uniforms: { uLight: { value: now } }, head: 'uniform vec3 uLight[4];', light: (i) => `uLight[${i}]` }; };
const sum = (l: Lights, w: string) => [0, 1, 2, 3].map((i) => `${w}.${'xyzw'[i]} * ${l.light(i)}`).join(' + ');

/**
 * Let a model that stands in a room be lit by the room and not by the lamps of the hall. Its still parts are baked.
 * Those in \`moving\` are lit as if each source were one soft lamp at its middle, given in \`mids\`, times \`strong\`. \`hall\` is how much of the light of
 * the hall there is, 1 on a block and 0 in the room.
 */
export function roomLit(root: THREE.Object3D, l: Lights, b: Bake, moving: THREE.Object3D[], mids: V3[], strong = 1): { hall: { value: number }; own: { value: number }; place: () => void } {
  const hall = { value: 1 }, own = { value: 1 }, toRoom = { value: new THREE.Matrix4() }, mid = { value: mids.map((m) => new THREE.Vector3(...m)) }, ways = new Map<THREE.Material, { plain: () => THREE.MeshStandardMaterial; still?: THREE.MeshStandardMaterial; near?: THREE.MeshStandardMaterial }>();
  const u = { uHall: hall, uOwn: own, uToRoom: toRoom, uMid: mid, uStrong: { value: strong } };
  // a material can be on something still and on something that moves. The two are lit in different ways, so the second gets a copy of it
  const way = (mat: THREE.MeshStandardMaterial, still: boolean): THREE.MeshStandardMaterial => {
    const how = still ? 'still' : 'near';
    let w = ways.get(mat);
    if (!w) { const { onBeforeCompile, customProgramCacheKey } = mat; w = { plain: () => { const c = mat.clone(); c.defines = { ...mat.defines }; c.onBeforeCompile = onBeforeCompile; c.customProgramCacheKey = customProgramCacheKey; return c; } }; ways.set(mat, w); w[how] = mat; lightUp(mat, l, still, u); mat.userData.ownLight = true; }
    if (!w[how]) { const c = w.plain(); lightUp(c, l, still, u); c.userData.ownLight = true; ways.set(c, w); w[how] = c; }
    return w[how];
  };
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(), at = new THREE.Matrix4(), turn = new THREE.Matrix3();
  const walk = (o: THREE.Object3D, moves: boolean): void => {
    moves ||= moving.includes(o);
    const m = o as THREE.Mesh, mats = (Array.isArray(m.material) ? m.material : [m.material]) as THREE.MeshStandardMaterial[];
    const those = m.isMesh && !m.userData.ownLight ? mats.filter((q) => q?.isMeshStandardMaterial && !q.emissiveMap && (!q.emissive.getHex() || q.color.getHex())) : [];
    if (those.length) {
      const still = !moves && !(m as unknown as THREE.InstancedMesh).isInstancedMesh;
      if (still) {
        at.multiplyMatrices(inv, m.matrixWorld);
        // corners where the room has them, normals and all, and back again: most of it lies there already
        const plain = at.equals(new THREE.Matrix4());
        if (plain) bake(m.geometry, { ...b, fine: 1 });
        else { const g = new THREE.BufferGeometry(); turn.getNormalMatrix(at); g.setAttribute('position', m.geometry.attributes.position.clone().applyMatrix4(at)); g.setAttribute('normal', m.geometry.attributes.normal.clone().applyNormalMatrix(turn)); bake(g, { ...b, fine: 1 }); m.geometry.setAttribute('lit', g.attributes.lit); }
      }
      const lit = mats.map((q) => (those.includes(q) ? way(q, still) : q));
      m.material = Array.isArray(m.material) ? lit : lit[0];
    }
    for (const c of o.children) walk(c, moves);
  };
  walk(root, false);
  return { hall, own, place: () => { toRoom.value.copy(root.matrixWorld).invert(); } };
}

function lightUp(m: THREE.MeshStandardMaterial, l: Lights, still: boolean, u: Record<string, { value: unknown }>): void {
  const before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (sh, r) => {
    before.call(m, sh, r); Object.assign(sh.uniforms, l.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${still ? `attribute vec4 lit; ${l.head} varying vec3 vOwn;` : 'uniform mat4 uToRoom; varying vec3 vRoom;'}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n${still ? `vOwn = ${sum(l, 'lit')};` : 'vec4 inRoom = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\ninRoom = instanceMatrix * inRoom;\n#endif\nvRoom = (uToRoom * modelMatrix * inRoom).xyz;'}`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uHall, uOwn; ${still ? 'varying vec3 vOwn;' : `varying vec3 vRoom; uniform mat4 uToRoom; uniform vec3 uMid[4]; uniform float uStrong; ${l.head}`}`)
      // in the room the lamps of the hall are not reckoned with at all
      .replace('#include <lights_fragment_begin>', 'if (uHall > 0.0) {\n#include <lights_fragment_begin>').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n}')
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        reflectedLight.directDiffuse *= uHall; reflectedLight.indirectDiffuse *= uHall; reflectedLight.directSpecular *= uHall; reflectedLight.indirectSpecular *= uHall;
        ${still ? 'totalEmissiveRadiance += diffuseColor.rgb * vOwn * uOwn * 0.32;' : `{
          vec3 nr = normalize(mat3(uToRoom) * inverseTransformDirection(normal, viewMatrix)), er = normalize(mat3(uToRoom) * inverseTransformDirection(normalize(vViewPosition), viewMatrix)), got = vec3(0.0), gloss = vec3(0.0);
          ${[0, 1, 2, 3].map((i) => `{ vec3 d = uMid[${i}] - vRoom; float f = dot(d, d); d /= sqrt(f); vec3 c = ${l.light(i)} / (0.6 + f); got += c * max(0.0, dot(nr, d) * 0.9 + 0.1) + c * 0.03; gloss += c * pow(max(0.0, dot(reflect(-er, nr), d)), 12.0); }`).join('\n          ')}
          totalEmissiveRadiance += (diffuseColor.rgb * got * 0.5 * uStrong + gloss * 0.35 * uStrong * (1.0 - roughnessFactor)) * uOwn;
        }`}`);
  };
  // every room has lights of its own, written in lines of its own
  const mine = `${key} ${still ? 'baked' : 'near'} ${l.head} ${[0, 1, 2, 3].map(l.light).join()}`;
  m.customProgramCacheKey = () => mine;
}
