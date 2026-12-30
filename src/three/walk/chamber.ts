import { NOISE, THREE } from '../kit';
import { bake, type Bake, type Lights } from '../roomlight';
import { WALL, type Chamber, type RoomPlan } from './plan';

/** What a room is made of: colours as the share of light they send back, and which of the four kinds of wall there is. */
export interface Finish { walls: 'cloth' | 'boards' | 'plaster'; wall: number; floor: number; ceiling: number; /** How the floor is laid. */ laid: 'carpet' | 'boards' | 'mats'; /** What else falls on a surface: GLSL that adds to `c`, the colour at the point `vAt`. `k` is 3 and more for the floor, `vN` is the way it faces and `vTint` what it sends back. */ more?: string }

/**
 * The inside of a room that one piece has to itself. In the measures of the piece, which is open towards +z: there is the
 * wall with the doorway in it. The floor is y = 0. Its light is that of the piece (roomlight.ts): baked once, with the
 * shadows of what stands in it, and one drawing call. It belongs to the piece, and comes and goes with it.
 */
export function chamber(r: RoomPlan, look: Finish, lights: Lights, light: Bake): THREE.Mesh {
  const pos: number[] = [], nor: number[] = [], tint: number[] = [], kind: number[] = [], soft: number[] = [], idx: number[] = [], paint = new THREE.Color();
  const at = new THREE.Vector3(), n = new THREE.Vector3();
  /** A stretch of wall from corner `a` along `u` and `v`, looking towards u x v, cut into squares so that light and shadow can change across it. */
  const wall = (a: [number, number, number], u: [number, number, number], v: [number, number, number], colour: number, sort: number, cloth = false) => {
    const U = new THREE.Vector3(...u), V = new THREE.Vector3(...v), nu = Math.max(1, Math.ceil(U.length() / (cloth ? 0.1 : 0.3))), nv = Math.max(1, Math.ceil(V.length() / (cloth ? 0.7 : 0.3))), first = pos.length / 3;
    n.crossVectors(U, V).normalize(); paint.set(colour); const along = U.clone().normalize();
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      at.set(...a).addScaledVector(U, i / nu).addScaledVector(V, j / nv);
      // black cloth hangs in folds all round, to keep the light out
      const s = (i / nu) * U.length(), fold = cloth ? Math.sin(s * 15) + 0.5 * Math.sin(s * 23.7 + 1.3) : 0, slope = cloth ? 0.45 * Math.cos(s * 15) + 0.35 * Math.cos(s * 23.7 + 1.3) : 0;
      if (cloth) at.addScaledVector(n, 0.06 + 0.03 * fold);
      pos.push(at.x, at.y, at.z); at.copy(n).addScaledVector(along, -slope).normalize(); nor.push(at.x, at.y, at.z);
      // corners gather a little shadow, and so do the hollows of the folds
      const edge = Math.min(i, nu - i) * (U.length() / nu), rise = Math.min(j, nv - j) * (V.length() / nv);
      soft.push((0.6 + 0.4 * Math.min(1, Math.min(edge, rise) / 0.6)) * (cloth ? 0.72 + 0.34 * fold : 1)); tint.push(paint.r, paint.g, paint.b); kind.push(sort);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = first + j * (nu + 1) + i; idx.push(p, p + 1, p + nu + 2, p, p + nu + 2, p + nu + 1); }
  };
  const { left: l, right: q, back: b, front: f, high: h } = r, w = q - l, d = f - b, g = r.gate / 2, cloth = look.walls === 'cloth', K = cloth ? 0 : look.walls === 'boards' ? 1 : 2;
  const side = (a: [number, number, number], u: [number, number, number], tall = h, up = 0) => wall([a[0], a[1] + up, a[2]], u, [0, tall, 0], look.wall, K, cloth);
  wall([l, 0.004, f], [w, 0, 0], [0, 0, -d], look.floor, look.laid === 'carpet' ? 3 : look.laid === 'boards' ? 4 : 5);
  wall([l, h, b], [w, 0, 0], [0, 0, d], look.ceiling, 2);
  side([l, 0, b], [w, 0, 0]); side([l, 0, f], [0, 0, -d]); side([q, 0, b], [0, 0, d]);
  side([q, 0, f], [g - q, 0, 0]); side([-g, 0, f], [l + g, 0, 0]); side([g, 0, f], [-2 * g, 0, 0], h - r.gateHigh, r.gateHigh);
  const geo = new THREE.BufferGeometry();
  for (const [name, a, k] of [['position', pos, 3], ['normal', nor, 3], ['tint', tint, 3], ['kind', kind, 1], ['soft', soft, 1]] as const) geo.setAttribute(name, new THREE.Float32BufferAttribute(a, k));
  geo.setIndex(idx); bake(geo, { area: 2 * (w * d + w * h + d * h), ...light });
  const mat = new THREE.ShaderMaterial({
    uniforms: lights.uniforms,
    vertexShader: `${lights.head} attribute vec4 lit; attribute vec3 tint; attribute float kind, soft; varying vec3 vLit, vAt, vN, vTint; varying float vKind;
      void main() { vAt = position; vN = normal; vTint = tint * soft; vKind = kind; vLit = tint * soft * (${[0, 1, 2, 3].map((i) => `lit.${'xyzw'[i]} * ${lights.light(i)}`).join(' + ')}) * 0.32; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `${lights.head} varying vec3 vLit, vAt, vN, vTint; varying float vKind; ${NOISE}
      void main() {
        vec3 c = vLit; float k = floor(vKind + 0.5), near = 1.0 - smoothstep(0.004, 0.03, length(fwidth(vAt)));
        if (k > 0.5 && k < 1.5) { float x = (vAt.x + vAt.z) / 0.19, e = abs(fract(x) - 0.5) * 2.0; c *= (0.86 + 0.2 * h31(vec3(floor(x), 1.0, 2.0))) * mix(1.0, 1.0 - 0.6 * smoothstep(0.95, 0.99, e), near) * (0.92 + 0.16 * vnoise(vec3(x * 6.0, vAt.y * 1.4, x))); }
        else if (k < 2.5) c *= 0.95 + 0.1 * vnoise(vAt * 7.0);
        else if (k < 3.5) c *= 0.8 + 0.4 * mix(0.5, vnoise(vAt * 190.0), near);
        else if (k < 4.5) { float x = vAt.x / 0.16, row = floor(x), e = abs(fract(x) - 0.5) * 2.0, y = vAt.z / 1.9 + h31(vec3(row, 3.0, 1.0)), f = abs(fract(y) - 0.5) * 2.0; c *= (0.78 + 0.4 * h31(vec3(row, floor(y), 5.0))) * mix(1.0, 1.0 - 0.7 * max(smoothstep(0.96, 0.99, e), smoothstep(0.994, 0.998, f)), near) * (0.86 + 0.28 * vnoise(vec3(vAt.x * 60.0, row, vAt.z * 3.0))); }
        else { vec2 m = vAt.xz / 0.03; float over = mod(floor(m.x) + floor(m.y), 2.0); c *= mix(1.0, 0.82 + 0.3 * mix(fract(m.x), fract(m.y), over), near) * (0.9 + 0.2 * vnoise(vec3(vAt.xz * 2.2, 1.0))); float e = min(abs(fract(vAt.x / 1.1) - 0.5), 1.0) * 2.0; c *= mix(1.0, 0.55, smoothstep(0.975, 0.985, e) * near); }
        ${look.more ? `{ ${look.more} }` : ''}
        gl_FragColor = vec4(c + vec3(0.0011, 0.0011, 0.0014), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(geo, mat); m.userData.noShadow = true; m.userData.noFit = true;
  // where there is no hall outside, as on the page of the piece, the way in is shut with black cloth
  const plug = new THREE.Mesh(new THREE.PlaneGeometry(2 * g, r.gateHigh).rotateY(Math.PI).translate(0, r.gateHigh / 2, f), new THREE.MeshBasicMaterial({ color: 0x030304 })); plug.userData.noShadow = plug.userData.noFit = true; m.add(plug);
  return m;
}

/** What is behind a doorway of the hall until its piece is there, and all round it afterwards: the dark. A hand larger than the room. */
export function shell(r: RoomPlan): THREE.Mesh {
  const w = r.right - r.left + 0.06, d = r.front - r.back + 0.03, g = new THREE.BoxGeometry(w, r.high + 0.06, d).translate((r.left + r.right) / 2, r.high / 2, (r.front + r.back - 0.03) / 2);
  // open where the wall of the hall is
  const ix = Array.from(g.index!.array); ix.splice(4 * 6, 6); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x020203, side: THREE.BackSide })); m.userData.noShadow = true;
  return m;
}

/** The passage through the wall of the hall: its two sides, its lintel and its threshold, dark like the room. `z` runs through the wall, from the hall at 0 to the room. */
export function passage(c: Chamber): THREE.BufferGeometry[] {
  const T = 0.07, g = c.gate / 2, out: THREE.BufferGeometry[] = [], box = (w: number, h: number, d: number, x: number, y: number, z: number) => out.push(new THREE.BoxGeometry(w, h, d).translate(x, y, z));
  const deep = WALL + 0.05, mid = deep / 2 - 0.05;
  for (const s of [-1, 1]) box(T, c.gateHigh + T, deep, s * (g + T / 2), (c.gateHigh + T) / 2, mid);
  box(c.gate, T, deep, 0, c.gateHigh + T / 2, mid);
  box(c.gate, 0.012, WALL + 0.02, 0, 0.002, WALL / 2);
  return out;
}
