// Turns the depth of the photographs in public/cutouts into light shapes, and packs them into public/cutouts/relief.bin.
// scripts/cutouts.mjs calls it for the pieces it has photographed: see src/three/walk/relief.ts for what is done with them.
import { MeshoptSimplifier as M } from 'meshoptimizer';
import { deflateRawSync, inflateRawSync } from 'node:zlib';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

/** How many triangles one side may have, and how far they may be from what was measured, as a share of the width of the card. */
const MOST = Number(process.env.TRIS ?? 700), OFF = 0.0022;

/** One side: `d` in metres behind the picture plane, row by row from the bottom, NaN for nothing. What comes back is u, v and depth of each corner, and the triangles. */
function shape(d, w, h, card) {
  const dot = card.w / w, n = w * h, at = new Int32Array(n).fill(-1);
  // the edge of a piece is drawn by its photograph, which is finer than any shape: the shape goes a little further
  let now = d; for (let k = 0; k < 3; k++) { const next = Float32Array.from(now); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!Number.isNaN(now[i])) continue; let near = Infinity; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const v = now[Y * w + X]; if (v < near) near = v; } if (near < Infinity) next[i] = near; } now = next; }
  const pos = [], uv = [], put = (x, y) => { const i = y * w + x; if (at[i] < 0) { at[i] = uv.length / 2; const u = (x + 0.5) / w, v = (y + 0.5) / h, k = (card.back + now[i]) / card.back; pos.push((u - 0.5) * card.w * k, (card.low + v * card.h) * k, now[i]); uv.push(u, v); } return at[i]; };
  const idx = [], jump = 9 * dot, flat = (...i) => { let lo = Infinity, hi = -Infinity; for (const k of i) { const v = now[k]; if (Number.isNaN(v)) return false; lo = Math.min(lo, v); hi = Math.max(hi, v); } return hi - lo < jump; };
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const a = y * w + x, b = a + 1, c = a + w, e = c + 1;
    if (flat(a, b, e)) idx.push(put(x, y), put(x + 1, y), put(x + 1, y + 1)); if (flat(a, e, c)) idx.push(put(x, y), put(x + 1, y + 1), put(x, y + 1));
  }
  if (!idx.length) return { v: [], t: [] };
  const P = new Float32Array(pos); let I = new Uint32Array(idx), e = OFF * card.w, best;
  for (let go = 0; go < 6; go++, e *= 1.7) { [best] = M.simplify(I, P, 3, MOST * 3, e, ['ErrorAbsolute', 'Prune']); if (best.length <= MOST * 3 * 1.15) break; }
  if (best.length > MOST * 3 * 1.15) [best] = M.simplifySloppy(best, P, 3, null, MOST * 3, 1);
  const map = new Map(), v = [], t = [];
  for (const i of best) { let k = map.get(i); if (k === undefined) { k = map.size; map.set(i, k); v.push([uv[i * 2], uv[i * 2 + 1], P[i * 3 + 2]]); } t.push(k); }
  return { v, t };
}

/**
 * All sides of one piece as one shape: first the two from round it, then the one from in front, which is drawn over them. Each corner has five numbers:
 * where it is in the photograph, how far behind the picture plane in millimetres, which side it belongs to, and whether it is seen in a glass (1), or lies far behind one (2).
 */
export async function relief({ depth, w, h, card, glass }) {
  await M.ready; M.useExperimentalFeatures = true;
  const mm = new Int16Array(new Uint8Array(Buffer.from(depth, 'base64')).buffer), n = w * h, V = [], T = [];
  for (const view of [1, 2, 0]) {
    const all = Float32Array.from({ length: n }, (_, i) => { const x = mm[view * n + i]; return x === -32768 ? NaN : x / 1000; });
    const kinds = [all.map((x) => (x > 5 ? NaN : x))];
    // through the glass one sees the thing, and round it what lies far behind: that is as flat as it looks, and is drawn first
    if (glass) kinds.unshift(all.map((x) => (x > 5 ? 0 : NaN)), all.map((x) => (x > 5 && x < 18 ? x - 10 : NaN)));
    kinds.forEach((d, k) => { const { v, t } = shape(d, w, h, card), from = V.length, in_ = glass ? [2, 1, 0][k] : 0; for (const [a, b, c] of v) V.push([Math.round(a * 4095), Math.round(b * 4095), Math.round(c * 1000), view, in_]); for (const i of t) T.push(from + i); });
  }
  return { V, T, glass };
}

/** The file: a line of JSON with what there is, and then for each piece its corners and its triangles, everything packed once. */
export function pack(file, shapes) {
  const old = existsSync(file) ? unpack(file) : {}, all = { ...old, ...shapes }, head = {}, bits = [];
  let at = 0; const add = (b) => { bits.push(b); at += b.length; };
  for (const id of Object.keys(all).sort()) {
    const { V, T, glass } = all[id], c = V.length, A = new Int16Array(c * 3), K = new Uint8Array(c + (c % 2));
    // the same numbers one under another, and each as the step from the one before: that packs into half as much
    for (let k = 0; k < 3; k++) for (let i = 0; i < c; i++) A[k * c + i] = V[i][k] - (i ? V[i - 1][k] : 0);
    V.forEach((v, i) => { K[i] = v[3] + v[4] * 4; });
    const S = Int16Array.from(T, (t, i) => t - (i ? T[i - 1] : 0));
    head[id] = { at, v: c, t: T.length, ...(glass && { glass: [...glass.at, ...glass.to, glass.r].map((x) => Math.round(x * 1e4) / 1e4) }) };
    add(Buffer.from(A.buffer)); add(Buffer.from(K.buffer)); add(Buffer.from(S.buffer));
  }
  const text = Buffer.from(JSON.stringify(head)), pad = (4 - ((text.length + 4) % 4)) % 4, size = Buffer.alloc(4); size.writeUInt32LE(text.length + pad);
  const out = deflateRawSync(Buffer.concat([size, text, Buffer.from(' '.repeat(pad)), ...bits]), { level: 9 }); writeFileSync(file, out); return out.length;
}
export function unpack(file) {
  const b = inflateRawSync(readFileSync(file)), n = b.readUInt32LE(0), head = JSON.parse(b.subarray(4, 4 + n)), out = {};
  for (const [id, { at, v, t, glass }] of Object.entries(head)) {
    let p = 4 + n + at; const i16 = (k) => { const a = Array.from({ length: k }, (_, i) => b.readInt16LE(p + i * 2)); p += k * 2; return a; };
    const A = i16(v * 3), K = [...b.subarray(p, p + v)]; p += v + (v % 2); const S = i16(t), V = K.map((k) => [0, 0, 0, k & 3, k >> 2]);
    for (let k = 0; k < 3; k++) for (let i = 0, s = 0; i < v; i++) V[i][k] = s += A[k * v + i];
    let s = 0; out[id] = { V, T: S.map((d) => (s = (s + d + 65536) & 65535)), ...(glass && { glass: { at: glass.slice(0, 3), to: glass.slice(3, 6), r: glass[6] } }) };
  }
  return out;
}
