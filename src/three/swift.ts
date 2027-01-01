import * as THREE from 'three';

/**
 * What a model is made of, worked out faster, and the same to the last digit.
 *
 * A model is made in one go, and the visitor walks on meanwhile: on a phone that is a picture or two that comes late. Much of that time went
 * into two things of three.js. To copy a shape it first makes a new one of the same kind, a tube or a rounded box of its own measures, and throws
 * that away. And it works out every rounded box from nothing, though they differ in their measures only.
 */
const plain = THREE.BufferGeometry.prototype, was = plain.clone;
plain.clone = function (this: THREE.BufferGeometry & { parameters?: object }): THREE.BufferGeometry {
  if ((this as unknown as { isInstancedBufferGeometry?: boolean }).isInstancedBufferGeometry) return was.call(this);
  const g = new THREE.BufferGeometry().copy(this) as typeof this;
  (g as { type: string }).type = this.type; if (this.parameters) g.parameters = { ...this.parameters };
  return g;
};

// a corner is moved as the matrix says, straight in the list it stands in
const turn = THREE.BufferAttribute.prototype, turned = turn.applyMatrix4, normals = turn.applyNormalMatrix;
const simple = (a: THREE.BufferAttribute): boolean => a.itemSize === 3 && !a.normalized && a.array instanceof Float32Array;
turn.applyMatrix4 = function (this: THREE.BufferAttribute, m: THREE.Matrix4) {
  if (!simple(this)) return turned.call(this, m);
  const p = this.array, e = m.elements;
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2], w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
    p[i] = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w; p[i + 1] = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w; p[i + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
  }
  return this;
};
turn.applyNormalMatrix = function (this: THREE.BufferAttribute, m: THREE.Matrix3) {
  if (!simple(this)) return normals.call(this, m);
  const p = this.array, e = m.elements;
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2], a = e[0] * x + e[3] * y + e[6] * z, b = e[1] * x + e[4] * y + e[7] * z, c = e[2] * x + e[5] * y + e[8] * z, l = 1 / (Math.sqrt(a * a + b * b + c * c) || 1);
    p[i] = a * l; p[i + 1] = b * l; p[i + 2] = c * l;
  }
  return this;
};

/** What all rounded boxes with so many steps to a corner have in common: for each corner which way it lies and faces, and how far along its arc it is, on both axes of the picture. */
interface Cast { side: Int8Array; way: Float64Array; arc: Float64Array; up: Int8Array; groups: THREE.BufferGeometry['groups'] }
const casts = new Map<number, Cast>();
// the axes that a picture on each of the six sides goes along, and the other one
const ALONG = [[2, 1, 1, 2], [2, 1, 1, 2], [0, 2, 2, 0], [0, 2, 2, 0], [0, 1, 1, 0], [0, 1, 1, 0]];
function cast(segments: number): Cast {
  let c = casts.get(segments); if (c) return c;
  const total = segments * 2 + 1, unit = new THREE.BoxGeometry(1, 1, 1, total, total, total), flat = unit.toNonIndexed(), P = flat.attributes.position.array, n = P.length / 3, half = 0.5 / total;
  c = { side: new Int8Array(n * 3), way: new Float64Array(n * 3), arc: new Float64Array(n * 2), up: new Int8Array(n * 2), groups: unit.groups };
  const v = new THREE.Vector3(), q = new THREE.Vector3(), face = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    v.fromArray(P, i * 3);
    for (let k = 0; k < 3; k++) { c.side[i * 3 + k] = Math.sign(P[i * 3 + k]); v.setComponent(k, v.getComponent(k) - Math.sign(v.getComponent(k)) * half); }
    v.normalize().toArray(c.way, i * 3);
    const s = Math.floor((i * 6) / n), a = ALONG[s]; face.set(0, 0, 0).setComponent(s >> 1, s % 2 ? -1 : 1);
    for (let k = 0; k < 2; k++) {
      q.copy(v).setComponent(a[k * 2 + 1], 0).normalize();
      c.arc[i * 2 + k] = 1.0 - q.angleTo(face) / (Math.PI / 4); c.up[i * 2 + k] = Math.sign(q.getComponent(a[k * 2])) === 1 ? 1 : 0;
    }
  }
  unit.dispose(); flat.dispose(); casts.set(segments, c);
  return c;
}
// where the picture on a side runs the other way
const BACK = [[0, 1], [1, 1], [1, 0], [1, 1], [1, 1], [0, 1]];

/** The box with rounded corners and edges of three.js. */
export class RoundedBoxGeometry extends THREE.BufferGeometry {
  parameters: { width: number; height: number; depth: number; segments: number; radius: number };
  constructor(width = 1, height = 1, depth = 1, segments = 2, radius = 0.1) {
    super();
    radius = Math.min(width / 2, height / 2, depth / 2, radius);
    (this as { type: string }).type = 'RoundedBoxGeometry'; this.parameters = { width, height, depth, segments, radius };
    const c = cast(segments), n = c.side.length / 3, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), size = [width, height, depth], box = size.map((x) => x / 2 - radius);
    for (let i = 0; i < n * 3; i++) { const k = i % 3; pos[i] = box[k] * c.side[i] + c.way[i] * radius; nor[i] = c.way[i]; }
    const round = (2 * Math.PI * radius) / 4;
    for (let s = 0; s < 6; s++) for (let k = 0; k < 2; k++) {
      const centre = Math.max(size[ALONG[s][k * 2]] - 2 * radius, 0), share = (0.5 * round) / (round + centre), len = centre / (round + centre), back = BACK[s][k];
      for (let i = (s * n) / 6; i < ((s + 1) * n) / 6; i++) { const r = c.arc[i * 2 + k], at = c.up[i * 2 + k] ? r * share : len + share + share * (1.0 - r); uv[i * 2 + k] = back ? 1.0 - at : at; }
    }
    this.setAttribute('position', new THREE.BufferAttribute(pos, 3)); this.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); this.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    for (const g of c.groups) this.addGroup(g.start, g.count, g.materialIndex);
  }
}

/**
 * While a piece is made in front of a visitor who walks on, what takes long to work out is put aside, and done in bits between the
 * pictures. `aside` makes something in that way, and says what is left to do: all of it before the thing is drawn for the first time.
 */
let put: (() => void)[] | undefined;
export function aside<T>(make: () => T): { made: T; left: (() => void)[] } { const before = put, left: (() => void)[] = (put = []); try { return { made: make(), left }; } finally { put = before; } }
/** Do something for `n` things, `step` at a time: at once, or later and in bits while a piece is made `aside`. */
export function bits(n: number, step: number, some: (from: number, to: number) => void): void {
  if (!put) return some(0, n);
  for (let i = 0; i < n; i += step) { const to = Math.min(n, i + step); put.push(() => some(i, to)); }
}
