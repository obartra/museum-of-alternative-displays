import { G, THREE, boxOf, type Built, type Pane } from './kit';

/**
 * What a model is made of, drawn as one thing.
 *
 * Paint, plastic, metal, wood, paper and rubber used to be a material each, with code of its own to compile and a turn of
 * its own to be drawn. Here they are one. Each corner of a shape carries the colour and the stuff it is made of, so
 * everything of a model that stands still and is not a picture, a lamp or a glass is drawn at once (`knit`).
 *
 * The same stuff also knows how much of the room each spot of the model can see. `crafted` puts the model into a small
 * block of cells, once, when it is made: full where there is something, empty where there is air. From a spot on the
 * surface the shader looks a little way out into that block, along the surface's normal and along what it mirrors. Where
 * something stands in the way less light comes from the room, and it mirrors less of it. So a joint, a slot, the inside of
 * a hood and the foot of a post are dark, as they are in life. The top of the block under the model is darkened from the
 * same cells (`contact`). No lamp, no shadow map and no second pass is needed for any of it.
 */

/** How many cells a block has along its longest side, and how many cells of air are left round the model. */
const CELLS = 46, AIR = 3;
/** And how many cells further its shade on the ground reaches. */
const REACH = 9;

// ---------- the grain that every surface shares ----------

let grain: THREE.Data3DTexture | undefined;
/** A cube of smooth noise that repeats, four of them side by side in its colours. One for the whole museum. */
function noise(): THREE.Data3DTexture {
  if (grain) return grain;
  const n = 16, d = new Uint8Array(n * n * n * 4);
  let s = 7;
  for (let i = 0; i < d.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; d[i] = s >>> 24; }
  grain = new THREE.Data3DTexture(d, n, n, n);
  grain.format = THREE.RGBAFormat; grain.type = THREE.UnsignedByteType;
  grain.wrapS = grain.wrapT = grain.wrapR = THREE.RepeatWrapping;
  grain.magFilter = THREE.LinearFilter; grain.minFilter = THREE.LinearMipmapLinearFilter; grain.generateMipmaps = true;
  grain.needsUpdate = true;
  return grain;
}

// ---------- the one material ----------

const LOOK = /* glsl */ `
  precision highp sampler3D;
  uniform sampler3D tGrain, tCells; uniform vec3 uPer; uniform mat4 uInto; uniform float uTrace;
  varying vec3 vObj, vObjN; varying vec4 vCol, vStuff;
  // how much stands in the way of a cone that opens from here: 0 for open air, 1 for a wall
  float inTheWay(vec3 p, vec3 way, float d, float wide) {
    float got = 0.0;
    for (int i = 0; i < 3; i++) {
      float s = textureLod(tCells, (p + way * d) * uPer, log2(max(1.0, d * wide))).r;
      got += (1.0 - got) * s; d *= 2.1;
    }
    return got;
  }`;

export interface Craft extends THREE.MeshStandardMaterial { /** The cells of its model, here so that they are let go with it. */ cells: THREE.Data3DTexture | null; stuff: { tCells: { value: THREE.Data3DTexture }; uPer: { value: THREE.Vector3 }; uInto: { value: THREE.Matrix4 }; uTrace: { value: number } } }

let empty: THREE.Data3DTexture | undefined;
const nothing = (): THREE.Data3DTexture => { if (!empty) { empty = new THREE.Data3DTexture(new Uint8Array(1), 1, 1, 1); empty.format = THREE.RedFormat; empty.needsUpdate = true; } return empty; };

/** The material of all that is knitted. It takes its colours and its stuff from the corners of the shape. */
export function craft(): Craft {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 1 }) as unknown as Craft;
  const u = { tGrain: { value: noise() }, tCells: { value: nothing() as THREE.Data3DTexture }, uPer: { value: new THREE.Vector3(1, 1, 1) }, uInto: { value: new THREE.Matrix4() }, uTrace: { value: 0 } };
  m.cells = null; m.stuff = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aCol, aStuff; varying vec3 vObj, vObjN; varying vec4 vCol, vStuff;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vObj = position; vObjN = normal; vCol = aCol; vStuff = aStuff;
        #ifdef USE_INSTANCING
          vObj = (instanceMatrix * vec4(position, 1.0)).xyz; vObjN = mat3(instanceMatrix) * normal;
        #endif`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${LOOK}`)
      .replace('#include <color_fragment>', /* glsl */ `
        float kind = floor(vStuff.y * 255.0 + 0.5), isMetal = step(0.5, kind) * step(kind, 1.5), isWood = step(1.5, kind) * step(kind, 2.5), isPaint = step(kind, 0.5), worn = step(kind, 3.5);
        // which way the grain runs
        vec2 oct = vStuff.zw * 2.0 - 1.0; vec3 along = vec3(oct, 1.0 - abs(oct.x) - abs(oct.y)); float under = max(-along.z, 0.0);
        along.xy -= vec2(oct.x >= 0.0 ? under : -under, oct.y >= 0.0 ? under : -under); along = normalize(along);
        // broad unevenness, and a fine grain that is drawn out along the metal or the wood
        vec4 broad = texture(tGrain, vObj * 0.23);
        vec4 fine = texture(tGrain, (vObj - along * dot(vObj, along) * mix(0.88, 0.95, isWood) * max(isMetal, isWood)) * mix(1.9, 5.2, max(isMetal, isWood)));
        diffuseColor.rgb = diffuse * vCol.rgb;
        #include <color_fragment>
        // the rings of the wood: close lines that wander a little along the board
        vec3 across = vObj - along * dot(vObj, along) * 0.9;
        float ring = 0.5 + 0.5 * sin((dot(across, vec3(1.0, 1.31, 0.83)) * 11.0 + texture(tGrain, across * 0.11).r * 5.0) * 6.2831);
        diffuseColor.rgb *= mix(mix(1.0, 0.95 + 0.1 * broad.g, worn), 0.8 + 0.16 * broad.g + 0.09 * ring + 0.2 * (fine.r - 0.5), isWood);`)
      .replace('#include <roughnessmap_fragment>', /* glsl */ `
        float roughnessFactor = clamp(vCol.a * mix(1.0, 0.84 + 0.32 * broad.b, worn) + isMetal * 0.1 * (fine.r - 0.5) + isWood * 0.2 * (fine.b - 0.5), 0.04, 1.0);`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vStuff.x;')
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
        normal = normalize(normal + (isPaint * 0.035 + isMetal * 0.03 + isWood * 0.04) * (fine.rgb - 0.5));`)
      .replace('#include <aomap_fragment>', /* glsl */ `#include <aomap_fragment>
        {
          vec3 p = (uInto * vec4(vObj, 1.0)).xyz, n = normalize(mat3(uInto) * vObjN);
          float shut = 0.86 * inTheWay(p, n, 2.2, 0.75), open = 1.0 - shut;
          // what comes back from the walls of a hollow keeps a pale one lighter than a dark one
          vec3 lets = open / (1.0 - shut * 0.55 * min(diffuseColor.rgb, vec3(0.9)));
          reflectedLight.indirectDiffuse *= lets;
          reflectedLight.directDiffuse *= mix(vec3(1.0), lets, 0.45);
          reflectedLight.directSpecular *= 0.3 + 0.7 * open;
          reflectedLight.indirectSpecular *= open;
          totalEmissiveRadiance += diffuseColor.rgb * uTrace;
        }`);
  };
  m.customProgramCacheKey = () => 'craft';
  return m;
}

/** Whether a material is one of the plain solid ones of the kit, which can be drawn with all the others of them. */
export function plain(m: THREE.Material | THREE.Material[]): boolean {
  if (Array.isArray(m)) return false;
  const s = m as THREE.MeshStandardMaterial;
  if (!s.isMeshStandardMaterial || s.transparent || s.vertexColors || s.flatShading || s.bumpMap || s.side !== THREE.FrontSide || s.map || s.emissiveMap || s.normalMap || s.roughnessMap || s.alphaTest || s.emissive.getHex() || s.envMapIntensity !== 1) return false;
  if ((s as THREE.MeshPhysicalMaterial).isMeshPhysicalMaterial) return false;
  return s.defines?.FINISH !== undefined ? s.customProgramCacheKey() === 'finish' : s.onBeforeCompile === THREE.Material.prototype.onBeforeCompile;
}

export interface Part { geo: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial; at?: THREE.Matrix4 }

/** The numbers of an attribute as they lie in memory, or copied out where they lie among others. */
function flat(a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute): Float32Array {
  if (!(a as THREE.InterleavedBufferAttribute).isInterleavedBufferAttribute && a.array instanceof Float32Array && a.itemSize === 3) return a.array;
  const out = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { out[i * 3] = a.getX(i); out[i * 3 + 1] = a.getY(i); out[i * 3 + 2] = a.getZ(i); } return out;
}

const same = (P: ArrayLike<number>, a: number, b: number): boolean => P[a * 3] === P[b * 3] && P[a * 3 + 1] === P[b * 3 + 1] && P[a * 3 + 2] === P[b * 3 + 2];

/** Many parts as one shape and one thing to draw. The parts are left as they are. */
export function knit(parts: Part[]): THREE.Mesh<THREE.BufferGeometry, Craft> {
  let n = 0, k = 0;
  for (const { geo } of parts) { n += geo.attributes.position.count; k += geo.index ? geo.index.count : geo.attributes.position.count; }
  const pos = new Float32Array(n * 3), nor = new Int8Array(n * 4), col = new Uint16Array(n * 4), stuff = new Uint8Array(n * 4), four = new Uint32Array(stuff.buffer), idx = n > 65535 ? new Uint32Array(k) : new Uint16Array(k);
  const nm = new THREE.Matrix3(), I = new THREE.Matrix4();
  let v = 0, f = 0;
  for (const { geo, mat, at = I } of parts) {
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const P = flat(geo.attributes.position), N = flat(geo.attributes.normal), e = at.elements, c = P.length / 3, ix = geo.index?.array;
    // turned and mirrored as the places are; a part made longer in one direction needs the inverse for its normals
    const q = nm.getNormalMatrix(at).elements, q0 = q[0], q1 = q[1], q2 = q[2], q3 = q[3], q4 = q[4], q5 = q[5], q6 = q[6], q7 = q[7], q8 = q[8];
    const e0 = e[0], e1 = e[1], e2 = e[2], e4 = e[4], e5 = e[5], e6 = e[6], e8 = e[8], e9 = e[9], e10 = e[10], e12 = e[12], e13 = e[13], e14 = e[14];
    const flip = e0 * (e5 * e10 - e6 * e9) - e4 * (e1 * e10 - e2 * e9) + e8 * (e1 * e6 - e2 * e5) < 0;
    // nothing painted or moulded is blacker than this: soot gives back two parts in a hundred
    const least = (c: number) => Math.round((c + 0.019 * (1 - c) ** 8) * 65535), r = least(mat.color.r), g = least(mat.color.g), b = least(mat.color.b), rough = Math.round(mat.roughness * 65535);
    // metalness, kind (as in FINISHES in kit.ts, or 4 for what is polished and shows no grain) and, in two bytes, the way the grain runs, all in one number
    const d = mat.defines as Record<string, number> | undefined, way = (d?.GRAIN ?? 0) * 4, wx = e[way], wy = e[way + 1], wz = e[way + 2], sum = Math.abs(wx) + Math.abs(wy) + Math.abs(wz) || 1;
    let ox = wx / sum, oy = wy / sum; if (wz < 0) { const x = ox; ox = (1 - Math.abs(oy)) * (x < 0 ? -1 : 1); oy = (1 - Math.abs(x)) * (oy < 0 ? -1 : 1); }
    const sort = (Math.round(mat.metalness * 255) | ((d?.FINISH ?? 4) << 8) | (Math.round((ox + 1) * 127.5) << 16) | (Math.round((oy + 1) * 127.5) << 24)) >>> 0;
    for (let i = 0, a = v * 3, o = v * 4; i < c * 3; i += 3, a += 3, o += 4) {
      const x = P[i], y = P[i + 1], z = P[i + 2], nx = N[i], ny = N[i + 1], nz = N[i + 2];
      pos[a] = e0 * x + e4 * y + e8 * z + e12; pos[a + 1] = e1 * x + e5 * y + e9 * z + e13; pos[a + 2] = e2 * x + e6 * y + e10 * z + e14;
      const tx = q0 * nx + q3 * ny + q6 * nz, ty = q1 * nx + q4 * ny + q7 * nz, tz = q2 * nx + q5 * ny + q8 * nz, l = 127 / (Math.sqrt(tx * tx + ty * ty + tz * tz) || 1);
      nor[o] = tx * l; nor[o + 1] = ty * l; nor[o + 2] = tz * l;
      col[o] = r; col[o + 1] = g; col[o + 2] = b; col[o + 3] = rough;
      four[o >> 2] = sort;
    }
    const m = ix ? ix.length : c, s1 = flip ? 2 : 1, s2 = flip ? 1 : 2;
    for (let i = 0; i < m; i += 3) {
      const p = ix ? ix[i] : i, q = ix ? ix[i + 1] : i + 1, w = ix ? ix[i + 2] : i + 2;
      // where a turned shape comes together on its axis every other triangle has no width. Nobody sees it, and it is left out
      if (same(P, p, q) || same(P, q, w) || same(P, w, p)) continue;
      idx[f++] = v + p; idx[f++] = v + (s1 === 1 ? q : w); idx[f++] = v + (s2 === 2 ? w : q);
    }
    v += c;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
  out.setAttribute('aCol', new THREE.BufferAttribute(col, 4, true)); out.setAttribute('aStuff', new THREE.BufferAttribute(stuff, 4, true));
  // corners that are used once each need no list
  if (f < k || parts.some((q) => q.geo.index)) out.setIndex(new THREE.BufferAttribute(f < k ? idx.slice(0, f) : idx, 1));
  const mesh = new THREE.Mesh(out, craft());
  // before the pictures and lamps that lie a hair above it, which win where both are as near
  mesh.renderOrder = -0.5;
  return mesh;
}

// ---------- the block of cells ----------

/** What of a model stands in the way of light: solid, and not a lamp, a beam or a picture in the air. A crowd of things so fine that light gets in between them says so itself, with `userData.airy`. */
const solid = (o: THREE.Object3D): o is THREE.Mesh => {
  const m = o as THREE.Mesh, mat = [m.material].flat()[0] as THREE.Material | undefined;
  return !!m.isMesh && !!mat && !mat.transparent && mat.blending === THREE.NormalBlending && mat.colorWrite && !m.userData.noFit && !m.userData.airy;
};

/** Put a model into its cells. Every triangle is gone over in steps of a little less than one cell. */
function fill(root: THREE.Object3D, cells: number): { tex: THREE.Data3DTexture; from: THREE.Vector3; cell: number; dims: THREE.Vector3; low: number; box: THREE.Box3 } {
  root.updateMatrixWorld(true);
  const home = root.matrixWorld.clone().invert(), box = new THREE.Box3(), m4 = new THREE.Matrix4(), found: { geo: THREE.BufferGeometry; at: THREE.Matrix4 }[] = [], part = new THREE.Box3();
  const visit = (o: THREE.Object3D): void => {
    if (!o.visible || o.userData.noFit) return;
    if (solid(o)) {
      const crowd = o as unknown as THREE.InstancedMesh, base = m4.multiplyMatrices(home, o.matrixWorld).clone();
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      if (crowd.isInstancedMesh) {
        // a crowd of small things counts by the boxes round them
        const b = o.geometry.boundingBox!, s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()), geo = new THREE.BoxGeometry(s.x, s.y, s.z).translate(c.x, c.y, c.z);
        for (let i = 0; i < crowd.count; i++) { const at = new THREE.Matrix4(); crowd.getMatrixAt(i, at); found.push({ geo, at: at.premultiply(base) }); }
      } else found.push({ geo: o.geometry, at: base });
      for (const q of crowd.isInstancedMesh ? found.slice(-crowd.count) : found.slice(-1)) box.union(boxOf(q.geo, q.at, part));
    }
    for (const kid of (o as THREE.LOD).isLOD ? [(o as THREE.LOD).levels[0].object] : o.children) visit(kid);
  };
  visit(root);
  const size = box.getSize(new THREE.Vector3()), cell = Math.max(size.x, size.y, size.z) / cells;
  const X = Math.ceil(size.x / cell) + 2 * AIR, Y = Math.ceil(size.y / cell) + 2 * AIR, Z = Math.ceil(size.z / cell) + 2 * AIR;
  const from = box.min.clone().subScalar(AIR * cell), full = new Uint8Array(X * Y * Z), per = 1 / cell;
  // the ground it stands on is in the way as well
  full.fill(255); for (let z = 0; z < Z; z++) full.fill(0, (z * Y + AIR) * X, (z + 1) * Y * X);
  const t = new Float64Array(9);
  /** Faces that lie flat on what the model stands on, by the shape they belong to. Nobody can see them. */
  const under = new Map<THREE.BufferGeometry, Set<number>>(), sole = AIR + 0.02;
  for (const { geo, at } of found) {
    const P = flat(geo.attributes.position), ix = geo.index?.array, n = ix ? ix.length : P.length / 3;
    for (let i = 0; i < n; i += 3) {
      const e = at.elements;
      for (let j = 0; j < 3; j++) {
        const q = (ix ? ix[i + j] : i + j) * 3, x = P[q], y = P[q + 1], z = P[q + 2];
        t[j * 3] = (e[0] * x + e[4] * y + e[8] * z + e[12] - from.x) * per; t[j * 3 + 1] = (e[1] * x + e[5] * y + e[9] * z + e[13] - from.y) * per; t[j * 3 + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14] - from.z) * per;
      }
      if (t[1] < sole && t[4] < sole && t[7] < sole) { let set = under.get(geo); if (!set) under.set(geo, set = new Set()); set.add(i); }
      // rows along its longest side, and as many of them as it is high above that
      let o = 0, best = -1;
      for (let j = 0; j < 3; j++) { const p = j * 3, q = ((j + 1) % 3) * 3, l = (t[q] - t[p]) ** 2 + (t[q + 1] - t[p + 1]) ** 2 + (t[q + 2] - t[p + 2]) ** 2; if (l > best) { best = l; o = p; } }
      // most are smaller than a cell
      if (best < 0.6) { full[((t[o + 2] | 0) * Y + (t[o + 1] | 0)) * X + (t[o] | 0)] = 255; continue; }
      const p1 = (o + 3) % 9, p2 = (o + 6) % 9, ax = t[o], ay = t[o + 1], az = t[o + 2], bx = t[p1] - ax, by = t[p1 + 1] - ay, bz = t[p1 + 2] - az, cx = t[p2] - ax, cy = t[p2 + 1] - ay, cz = t[p2 + 2] - az;
      const long = Math.sqrt(best), n1 = by * cz - bz * cy, n2 = bz * cx - bx * cz, n3 = bx * cy - by * cx, high = Math.sqrt(n1 * n1 + n2 * n2 + n3 * n3) / long, nv = Math.ceil(high * 1.2) || 1;
      for (let k = 0; k <= nv; k++) {
        const w = k / nv, nu = Math.ceil(long * (1 - w) * 1.2) || 1;
        for (let j = 0; j <= nu; j++) { const u = (j / nu) * (1 - w); full[(((az + bz * u + cz * w) | 0) * Y + ((ay + by * u + cy * w) | 0)) * X + ((ax + bx * u + cx * w) | 0)] = 255; }
      }
    }
  }
  // only what stands still and has a shape of its own loses its soles
  for (const [geo, set] of under) {
    const ix = geo.index; if (!ix || !geo.attributes.aStuff || found.filter((q) => q.geo === geo).length !== 1) continue;
    const keep = new (ix.array.constructor as Uint16ArrayConstructor)(ix.count - set.size * 3); let k = 0;
    for (let i = 0; i < ix.count; i += 3) if (!set.has(i)) { keep[k++] = ix.array[i]; keep[k++] = ix.array[i + 1]; keep[k++] = ix.array[i + 2]; }
    geo.setIndex(new THREE.BufferAttribute(keep, 1));
  }
  // soften it once in each direction, so that a slanted wall does not come out as stairs
  const tmp = new Uint8Array(full.length);
  for (const step of [1, X, X * Y]) {
    tmp.set(full);
    for (let i = step; i < full.length - step; i++) full[i] = (tmp[i - step] + 2 * tmp[i] + tmp[i + step]) >> 2;
  }
  const tex = new THREE.Data3DTexture(full, X, Y, Z);
  tex.format = THREE.RedFormat; tex.type = THREE.UnsignedByteType; tex.unpackAlignment = 1;
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.needsUpdate = true;
  return { tex, from, cell, dims: new THREE.Vector3(X, Y, Z), low: box.min.y, box };
}

const PATCH = /* glsl */ `
  precision highp sampler3D;
  uniform sampler3D tCells; uniform vec3 uPer; uniform mat4 uInto; varying vec3 vObj; varying vec2 vTop;
  void main() {
    vec3 p = (uInto * vec4(vObj, 1.0)).xyz; float got = 0.0, d = 1.2;
    // beyond the cells it is as dark as at their edge, and less and less so
    vec2 most = 1.0 / uPer.xz - 1.5, in_ = clamp(p.xz, vec2(1.5), most), off = p.xz - in_; p.xz = in_ - normalize(off + 1e-5) * min(length(off), 1.0) * 1.5;
    for (int i = 0; i < 4; i++) { float s = textureLod(tCells, (p + vec3(0.0, d, 0.0)) * uPer, log2(max(1.0, d * 0.8))).r; got += (1.0 - got) * s; d *= 1.9; }
    float far = clamp(1.0 - length(off) / ${REACH}.0, 0.0, 1.0);
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.72 * got * far * far * step(max(abs(vTop.x), abs(vTop.y)), 1.046));
  }`;

/** The dark that a model lays on what it stands on, where it stands and close round it. */
function contact(tex: THREE.Data3DTexture, per: THREE.Vector3, into: THREE.Matrix4, box: THREE.Box3, cell: number): THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial> {
  const w = box.max.x - box.min.x + 2 * (AIR + REACH) * cell, d = box.max.z - box.min.z + 2 * (AIR + REACH) * cell;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate((box.min.x + box.max.x) / 2, box.min.y + 0.0012, (box.min.z + box.max.z) / 2), new THREE.ShaderMaterial({
    uniforms: { tCells: { value: tex }, uPer: { value: per }, uInto: { value: into }, uTop: { value: new THREE.Matrix4() } }, vertexShader: 'uniform mat4 uTop; varying vec3 vObj; varying vec2 vTop; void main() { vObj = position; vTop = (uTop * vec4(position, 1.0)).xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: PATCH,
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  }));
  m.name = 'Contact shade'; m.userData.noFit = m.userData.noShadow = true; m.renderOrder = -1;
  // it ends where the top of the block does. In the glass of a lens (lens.ts) there is no block, and no end
  m.onBeforeRender = () => {
    const top = m.material.uniforms.uTop.value as THREE.Matrix4;
    if (!m.layers.isEnabled(0)) { top.makeScale(0, 0, 0); return; }
    let on = false; top.copy(m.matrix); for (let o = m.parent; o && !on; o = o.parent) { top.premultiply(o.matrix); on = !!o.userData.seated; }
    if (!on) top.makeScale(0, 0, 0);
  };
  return m;
}

/** Makes of the one stuff all plain parts under `root` that are not of it yet, each where it is. */
export function dress(root: THREE.Object3D): void {
  const dressed = new Map<THREE.BufferGeometry, Map<THREE.Material, THREE.BufferGeometry>>();
  // what moves, and crowds of like things, stay by themselves, and are made of the same stuff all the same. Only a shape that
  // is bent anew as it moves has to keep its own, and says so with `userData.own`. After this the materials a builder made its
  // plain parts of are drawn no more: to change them as the model runs has no effect. See faintly() for the night
  root.traverse((q) => {
    const m = q as THREE.Mesh, mat = m.material as THREE.MeshStandardMaterial;
    if (!m.isMesh || q.userData.noFit || q.userData.own || !plain(m.material) || m.geometry.morphAttributes.position || m.geometry.attributes.color || m.customDepthMaterial) return;
    const had = m.geometry; let by = dressed.get(had); if (!by) dressed.set(had, by = new Map());
    let geo = by.get(mat);
    if (!geo) { const one = knit([{ geo: had, mat }]); geo = one.geometry; one.material.dispose(); by.set(mat, geo); }
    m.geometry = geo; const own = craft(); own.userData = { ...mat.userData }; m.material = own; if (m.renderOrder === 0) m.renderOrder = -0.5;
  });
  dressed.forEach((_, had) => had.dispose());
}

/** Work out for a finished model what of the room each spot of it sees, and darken what it stands on. The last thing its builder does. */
export function crafted(b: Built, o: { ground?: boolean; /** How fine its block is. Large plain boxes do with less. */ cells?: number } = {}): Built {
  const all: THREE.Mesh<THREE.BufferGeometry, Craft>[] = [];
  dress(b.root);
  b.root.traverse((q) => { const m = q as THREE.Mesh<THREE.BufferGeometry, Craft>; if (!m.isMesh) return; if (m.material.stuff) all.push(m);
    // a sheet of glass gives back a part of the light, and that part does not go through
    const g = m as unknown as THREE.Mesh; for (const mat of [g.material].flat() as Pane[]) if (mat.pane && !mat.pane.uKeeps.value) { mat.pane.uKeeps.value = 1; mat.envMapIntensity *= 0.33; }
  });
  if (!all.length) return b;
  const { tex, from, cell, dims, box } = fill(b.root, o.cells ?? CELLS), per = new THREE.Vector3(1 / dims.x, 1 / dims.y, 1 / dims.z);
  const into = new THREE.Matrix4().makeScale(1 / cell, 1 / cell, 1 / cell).multiply(new THREE.Matrix4().makeTranslation(-from.x, -from.y, -from.z)), home = b.root.matrixWorld.clone().invert();
  for (const m of all) {
    // a part that moves takes along what stood in its way when the model was made
    const u = m.material.stuff; m.material.cells = tex;
    u.tCells.value = tex; u.uPer.value = per; u.uInto.value.multiplyMatrices(into, home).multiply(m.matrixWorld);
  }
  if (o.ground !== false) b.root.add(contact(tex, per, into, box, cell));
  return b;
}

/** For a model that has to be told from the dark at night: lets all its plain stuff give back a trace of its colour, as if a little of the light of the hall were left. */
export function faintly(root: THREE.Object3D): (share: number) => void {
  let all: Craft[] | undefined;
  return (share) => {
    if (!all) { all = []; root.traverse((q) => { const m = (q as THREE.Mesh).material as Craft | undefined; if (m?.stuff) all!.push(m); }); }
    for (const m of all) m.stuff.uTrace.value = share;
  };
}

// ---------- gathering the parts of a model ----------

/**
 * Bakes the still, solid parts of a model together, so that a hundred small parts cost a handful of things to draw: all that
 * is plain stuff as one, and one more for each other kind of material. Glass, light, instanced parts and what is seen through
 * a window stay as they are. So does anything that moves: name it in `keep`, or mark it with `userData.moves`. What throws no
 * shadow is kept apart from what does, except where nothing does, as under a lens: say so with `shadows`.
 */
export function fuse(root: THREE.Object3D, keep: THREE.Object3D[] = [], shadows = true): void {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(), lots = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[]; from: THREE.Mesh[]; quiet: boolean }>();
  const stuff: { parts: Part[]; from: THREE.Mesh[] }[] = [{ parts: [], from: [] }, { parts: [], from: [] }];
  const walk = (o: THREE.Object3D): void => {
    if (keep.includes(o) || o.userData.moves || o.userData.noFit) return;
    const m = o as THREE.Mesh, mat = m.material as THREE.MeshStandardMaterial;
    const few = o as THREE.InstancedMesh;
    if (few.isInstancedMesh && o.userData.still && plain(mat)) {
      const s = stuff[o.userData.noShadow && shadows ? 1 : 0], base = inv.clone().multiply(few.matrixWorld);
      for (let i = 0; i < few.count; i++) { const at = new THREE.Matrix4(); few.getMatrixAt(i, at); s.parts.push({ geo: few.geometry, mat, at: at.premultiply(base) }); }
      s.from.push(few); return;
    }
    if (m.isMesh && !(o as THREE.InstancedMesh).isInstancedMesh && !Array.isArray(mat) && mat.isMeshStandardMaterial && !mat.transparent && !o.children.length && !o.renderOrder) {
      const at = inv.clone().multiply(m.matrixWorld), quiet = !!o.userData.noShadow;
      if (plain(mat)) { const s = stuff[quiet && shadows ? 1 : 0]; s.parts.push({ geo: m.geometry, mat, at }); s.from.push(m); return; }
      // two materials that were made alike are one kind. A lamp or a picture is only ever itself
      const alike = mat.defines?.FINISH !== undefined || (!mat.map && !mat.emissiveMap && mat.emissive.getHex() === 0);
      const key = (alike ? [mat.color.getHex(), mat.roughness, mat.metalness, mat.defines?.FINISH, mat.defines?.GRAIN, mat.side, mat.envMapIntensity].join() : mat.uuid) + (quiet ? 'q' : '');
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(g.attributes.position.count * 2, 2));
      g.applyMatrix4(at);
      // a mirrored part comes out inside out: turn every triangle over
      if (at.determinant() < 0) for (const a of Object.values(g.attributes)) {
        const v = a.array, n = a.itemSize;
        for (let i = 0; i < v.length; i += 3 * n) for (let k = 0; k < n; k++) { const t = v[i + n + k]; v[i + n + k] = v[i + 2 * n + k]; v[i + 2 * n + k] = t; }
      }
      let lot = lots.get(key);
      if (!lot) lots.set(key, lot = { mat, geos: [], from: [], quiet });
      lot.geos.push(g); lot.from.push(m);
    }
    for (const kid of [...o.children]) walk(kid);
  };
  walk(root);
  stuff.forEach(({ parts, from }, quiet) => {
    if (!parts.length) return;
    const all = knit(parts); all.userData.noShadow = !!quiet; root.add(all);
    for (const m of from) { m.removeFromParent(); m.geometry.dispose(); }
  });
  for (const lot of lots.values()) {
    if (lot.geos.length < 2) { for (const g of lot.geos) g.dispose(); continue; }
    const all = new THREE.Mesh(G.merge(lot.geos), lot.mat);
    for (const g of lot.geos) g.dispose();
    all.userData.noShadow = lot.quiet;
    root.add(all);
    for (const m of lot.from) { m.removeFromParent(); m.geometry.dispose(); }
  }
}
