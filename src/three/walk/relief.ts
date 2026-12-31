import { get } from '../line';
import { THREE } from '../kit';
import { reliefFile } from './early';
import { EYE, FLOOR, type Place } from './plan';

/**
 * The shapes that stand for the pieces a visitor is not near. Each side of a piece is photographed from nine metres, and measured from the
 * same place: how far away is what each dot of the photograph shows. From that comes a light shape for each side, of some hundred triangles,
 * with the photograph on it (scripts/relief.mjs). The three sides lie in one another, and what one of them could not see another one fills in.
 * So a piece has its true shape from wherever it is seen, and the model that takes its place stands exactly where the shape was.
 *
 * All of them come in one file, packed. Each corner says where it is in the photograph and how far behind the picture plane, from which the shader
 * works out where it is in the hall, which side it belongs to, and whether it is seen in a glass (1) or lies far behind one (2).
 */
export interface Relief {
  /** All triangles of the front, then those of the sides that fill in what the front left out, and those of the sides once more, to be laid over both. */
  geometry: THREE.BufferGeometry; /** How many there are without the last lot. */ under: number;
  /** The glass it is seen in, if it is: its middle, from the middle of the block on the floor plan and in true height, the way it looks, and how large it is. */
  glass?: { at: THREE.Vector3; to: THREE.Vector3; r: number };
  /** Nothing but three flat cards, for as long as the file has not come. */
  plain?: boolean;
}

function shaped(v: Float32Array, kind: Float32Array, sides: number[], front: number[], fills = sides.length): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(), n = kind.length, at = new Float32Array(n * 6), what = new Float32Array(n * 2), all = [...front, ...sides.slice(0, fills), ...sides.map((i) => i + n)];
  at.set(v); at.set(v, n * 3); what.set(kind); what.set(kind.map((k) => k + 16), n);
  g.setAttribute('position', new THREE.BufferAttribute(at, 3)); g.setAttribute('aKind', new THREE.BufferAttribute(what, 1)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(all), 1));
  return g;
}
/** Three flat cards. */
export function plain(): Relief {
  const v = new Float32Array(36), k = new Float32Array(12), q = (n: number) => [n, n + 1, n + 2, n, n + 2, n + 3];
  [1, 2, 0].forEach((view, i) => { v.set([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], i * 12); k.fill(view, i * 4, i * 4 + 4); });
  return { geometry: shaped(v, k, [...q(0), ...q(4)], q(8)), under: 18, plain: true };
}

export async function reliefs(): Promise<Map<string, Relief>> {
  const r = await get(reliefFile); if (!r.ok || !r.body) throw new Error(reliefFile);
  const b = await new Response(r.body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer(), n = new DataView(b).getUint32(0, true), out = new Map<string, Relief>();
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))) as Record<string, { at: number; v: number; t: number; f: number; glass?: number[] }>;
  for (const [id, { at, v: c, t, f, glass }] of Object.entries(head)) {
    const from = 4 + n + at, A = new Int16Array(b, from, c * 3), K = new Uint8Array(b, from + c * 6, c), S = new Int16Array(b, from + c * 6 + c + (c % 2), t);
    // every number is the step from the one before (`pack`)
    const v = new Float32Array(c * 3), kind = Float32Array.from(K), sides: number[] = [], front: number[] = [];
    for (let k = 0; k < 3; k++) for (let i = 0, s = 0; i < c; i++) { s += A[k * c + i]; v[i * 3 + k] = k < 2 ? s / 4095 : s / 1000; }
    for (let i = 0, s = 0; i < t; i += 3) { const three = [0, 1, 2].map((j) => (s = (s + S[i + j]) & 65535)); ((K[three[0]] & 3) === 0 ? front : sides).push(...three); }
    out.set(id, { geometry: shaped(v, kind, sides, front, f), under: f + front.length, ...(glass && { glass: { at: new THREE.Vector3(...glass.slice(0, 3)), to: new THREE.Vector3(...glass.slice(3, 6)), r: glass[6] } }) });
  }
  return out;
}

/** The eye that took one side: where it was, which way was right of it, and which way it looked. */
export function eyeOf(p: Place, turn: number, back: number, at: THREE.Vector3, right: THREE.Vector3, ahead: THREE.Vector3): void {
  const x = -Math.sin(turn) * p.side, z = -Math.cos(turn) * p.side;
  at.set(p.x + x * back, FLOOR + EYE, p.z + z * back); ahead.set(-x, 0, -z); right.set(z, 0, -x);
}

/**
 * Where a corner is in the hall. `uAt` and what goes with it is the eye of the front [0] and of the side that is nearer to the visitor [1], `uSide` which of the two sides that is.
 * `uMix` says how far the visitor has come round from the front to that side: with it the side comes up over the front, and all along each fills in from just behind what the other could not see. While a model
 * comes up in its place, all of it is `uNear` nearer, on the same line of sight, and so covers it exactly.
 */
export const RELIEF = /* glsl */ `
  attribute float aKind; uniform vec4 uCard, uGlass; uniform vec3 uAt[2], uRight[2], uAhead[2], uGlassTo; uniform float uSide, uMix, uNear, uPlain;
  varying vec2 vUv; varying float vSide, vFar, vOver; varying vec3 vPane;
  void main() {
    vOver = step(16.0, aKind); float what = aKind - 16.0 * vOver, view = mod(what, 4.0), kind = floor(what / 4.0); int s = view < 0.5 ? 0 : 1;
    vUv = position.xy; vSide = float(s); vFar = 0.0; vPane = vec3(0.0);
    if ((s == 1 && abs(view - uSide) > 0.5) || (uPlain > 0.5 && s == 1 && vOver < 0.5)) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
    float k = (uCard.w + position.z) / uCard.w;
    vec3 p = uAt[s] + uAhead[s] * (uCard.w + position.z) + uRight[s] * (position.x - 0.5) * uCard.x * k + vec3(0.0, (uCard.z + position.y * uCard.y) * k, 0.0);
    float push = (s == 0 ? 0.05 : vOver > 0.5 ? 0.0 : 0.1) - uNear;
    if (kind > 0.5) {
      // what is seen in a glass is seen nowhere else, and is as near as the glass is
      vec3 way = p - uAt[s]; if (kind > 1.5) p = uAt[s] + way * (dot(uGlass.xyz - uAt[s], uGlassTo) / dot(way, uGlassTo));
      way = p - cameraPosition; float t = dot(uGlass.xyz - cameraPosition, uGlassTo) / dot(way, uGlassTo);
      push += kind > 1.5 ? 0.03 : 0.004 + 0.006 * clamp((1.0 - t) * length(way), 0.0, 3.0); p = cameraPosition + way * t; vPane = (p - uGlass.xyz) / uGlass.w; vFar = kind - 1.0;
    }
    p += normalize(p - cameraPosition) * push; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }`;
