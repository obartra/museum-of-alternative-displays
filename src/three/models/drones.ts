import { G, M, Swarm, glows, screen, THREE, type Built, type Env, type Spot, type V3 } from '../kit';
import { coloured, lightPlates, painted, plate, type Paint } from '../scale';
import { DOT, at as above, seat } from '../seat';
import { dots, now } from '../../sims/draw';

/**
 * The drone light show of hall 1. On the plinth stand aircraft at their real size, as the crew sets them out before a show: a corner of the
 * take-off grid, each on its numbered mark. The show itself is as large as a district, so it is where a show is, over the town outside the
 * windows, at its real size and by night.
 *
 * Everything is in metres. The sizes are Intel's: 300 aircraft in a space of 150 by 140 m, between 30 and 120 m up, each 384 mm across.
 * The marks are 1.5 m apart: Intel asks for 25 by 45 m of ground for 500 aircraft, which leaves each a square of that size.
 */
const N = 300;
/** One unit of the figures as they were drawn first, in metres of the show: with it the widest of them is 148 m across. */
const K = 54, MID = 75;
/** How far the show is from the museum. Nobody may stand under one: Intel asks for 130 m clear on every side of it. */
const FAR = 660;
/** How far the ground under the show is below the floor of the museum. The picture of the land hangs lower than the land lies, so this is chosen by eye: the lights then stand over the roofs. */
const SUNK = 62;

/** Figures in dots with a plain nought. */
function figures(text: string): ReturnType<typeof dots> {
  const d = dots(text), stroke = new Set<number>();
  let x0 = 0;
  for (const ch of text) { if (ch === '0') for (const [x, y] of [[3, 2], [2, 3], [1, 4]]) stroke.add((x0 + x) * 10 + y); x0 += dots(ch).w + 1; }
  return { ...d, on: (x, y) => d.on(x, y) && !stroke.has(x * 10 + y) };
}

const A = 0.106, R = 0.086;
/** One aircraft, in metres: a shell of foam with its four propellers inside rings, and the lamp under it. 384 by 384 by 93 mm. One that is to fly has its propellers by themselves. */
function aircraft(still = true): THREE.Group {
  const FOAM = 0xe9ebec, BLACK = 0x1a1c1f, GREY = 0x6a6f75, four: [number, number][] = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const parts: [THREE.BufferGeometry, Paint][] = [];
  const lathe = (pts: [number, number][], seg = 40) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  for (const [a, b] of four) {
    const x = a * A, z = b * A;
    // the ring round a propeller, its hub with the motor, and the three struts that hold the hub
    parts.push([lathe([[R - 0.006, 0.03], [R, 0.026], [R, 0.062], [R - 0.004, 0.066], [R - 0.008, 0.062], [R - 0.006, 0.03]]).translate(x, 0, z), FOAM]);
    parts.push([new THREE.CylinderGeometry(0.012, 0.014, 0.022, 18).translate(x, 0.045, z), GREY], [new THREE.CylinderGeometry(0.006, 0.006, 0.01, 10).translate(x, 0.06, z), BLACK]);
    for (let k = 0; k < 3; k++) { const t = (k / 3) * Math.PI * 2 + Math.atan2(b, a); parts.push([new THREE.BoxGeometry(R - 0.012, 0.004, 0.005).translate((R + 0.008) / 2, 0.034, 0).rotateY(t).translate(x, 0, z), BLACK]); }
    // two blades, each with its pitch
    if (still) for (const s of [0, 1]) parts.push([new THREE.BoxGeometry(0.066, 0.0012, 0.013).rotateX(0.24).translate(0.039, 0, 0).rotateY(s * Math.PI + a * 0.7 + b * 0.4).translate(x, 0.0625, z), BLACK]);
    // the foot under the outer edge of the ring
    parts.push([new THREE.CylinderGeometry(0.004, 0.003, 0.032, 8).translate(x * 1.5, 0.016, z * 1.5), BLACK]);
  }
  parts.push([new THREE.SphereGeometry(1, 28, 16).scale(0.044, 0.026, 0.066).translate(0, 0.055, 0), FOAM], [new THREE.CylinderGeometry(0.012, 0.012, 0.006, 20).translate(0, 0.083, -0.02), BLACK], [new THREE.CylinderGeometry(0.003, 0.003, 0.012, 8).translate(0, 0.087, -0.02), BLACK]);
  parts.push([new THREE.BoxGeometry(0.19, 0.008, 0.016).rotateY(Math.PI / 4).translate(0, 0.045, 0), FOAM], [new THREE.BoxGeometry(0.19, 0.008, 0.016).rotateY(-Math.PI / 4).translate(0, 0.045, 0), FOAM]);
  const body = new THREE.Mesh(coloured(...parts), painted(0.6, 0));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.026, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).translate(0, 0.041, 0), M.glow(0x9ec4ff, 1.6)); lamp.userData.noShadow = true;
  return G.group(body, lamp);
}

/**
 * The one that is sent up: its lamp comes on, the propellers turn faster and faster, and it rises, flies a small round over its own mark
 * and comes down on it again. `go` is asked each frame whether the visitor is looking, and it always lands before it rests.
 */
const ROUND_T = 17.5, TALL = 0.72;
function flyer(): { group: THREE.Group; go: (t: number, on: boolean, dark: number) => boolean } {
  const craft = aircraft(false), body = G.group(craft), blades: THREE.Object3D[] = [], haze = new THREE.MeshBasicMaterial({ color: 0x23262a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const black = M.black();
  for (const a of [1, -1]) for (const b of [1, -1]) {
    const hub = G.group(); hub.position.set(a * A, 0.0625, b * A); hub.userData.way = a * b;
    for (const s of [0, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.0012, 0.013).rotateX(0.24).translate(0.039, 0, 0).rotateY(s * Math.PI + a * 0.7 + b * 0.4), black); hub.add(m); }
    const disc = new THREE.Mesh(new THREE.RingGeometry(0.012, R - 0.012, 40).rotateX(-Math.PI / 2), haze); disc.position.copy(hub.position); disc.userData.noShadow = true;
    blades.push(hub); body.add(hub, disc);
  }
  const lamp = (craft.children[1] as THREE.Mesh).material as THREE.MeshStandardMaterial | THREE.MeshBasicMaterial, own = new THREE.MeshBasicMaterial({ color: 0x3a4250 });
  void lamp; (craft.children[1] as THREE.Mesh).material = own;
  // the glow under it, and the light it throws on its mark: wider and weaker the higher it is
  const halo = glows(1, 0.3), pool = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color() } },
    vertexShader: 'varying vec2 q; void main(){ q = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 c; varying vec2 q; void main(){ float d = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(c * d * d, 1.0); }',
  }));
  pool.position.y = 0.0085; pool.userData.noShadow = halo.points.userData.noShadow = true; pool.renderOrder = 2;
  const group = G.group(body, pool, halo.points); group.userData.noFit = true;
  const col = new THREE.Color(), s01 = THREE.MathUtils.smoothstep;
  let began = -1, angle = 0, last = 0, asked = false;
  return {
    group,
    go: (t, on, dark) => {
      const dt = Math.min(0.1, Math.max(0, t - last)); last = t;
      if (on && !asked) { if (began < 0) began = t; } asked = on;
      if (began >= 0 && t - began > ROUND_T) began = on ? t : -1;
      const p = began < 0 ? -1 : t - began, lit = p < 0 ? 0 : s01(p, 0.3, 0.9) * (1 - s01(p, 14.6, 15.4)), spin = p < 0 ? 0 : s01(p, 1, 2.6) * (1 - s01(p, 13.4, 15));
      const high = p < 0 ? 0 : s01(p, 2.5, 5) * (1 - s01(p, 10.2, 13.2)), away = p < 0 ? 0 : s01(p, 5, 6.6) * (1 - s01(p, 8.8, 10.4)), a = (p - 5) * 1.25;
      // it leans the way it goes, and never hangs perfectly still
      const x = Math.sin(a) * 0.3 * away + Math.sin(t * 2.3) * 0.008 * high, z = (1 - Math.cos(a)) * 0.16 * away + Math.sin(t * 1.7) * 0.008 * high, y = high * TALL + Math.sin(t * 2.9) * 0.01 * high;
      body.position.set(x, 0.006 + y, z); body.rotation.set(Math.sin(a) * 0.12 * away + Math.sin(t * 3.1) * 0.012 * high, 0, -Math.cos(a) * 0.2 * away + Math.sin(t * 2.6) * 0.012 * high);
      angle += dt * (spin * 46); for (const h of blades) { h.rotation.y = angle * (h.userData.way as number); h.visible = spin < 0.72; }
      haze.opacity = 0.34 * s01(spin, 0.35, 0.9);
      // blue as it waits, and through the colours of a show while it flies
      col.setHSL((0.6 + 0.9 * s01(p, 5, 10)) % 1, 0.9, 0.62); own.color.setHex(0x3a4250).lerp(col, lit);
      halo.pos.set([x, 0.02 + y, z], 0); { const k = lit * (0.55 + 0.45 * dark); halo.col.set([col.r * k, col.g * k, col.b * k], 0); } halo.flush(true);
      const wide = 0.24 + y * 0.75; pool.position.x = x; pool.position.z = z; pool.scale.set(wide, 1, wide);
      ((pool.material as THREE.ShaderMaterial).uniforms.c.value as THREE.Color).copy(col).multiplyScalar(lit * (0.35 + 0.5 * dark) / (1 + y * 2.2));
      return p >= 0;
    },
  };
}

/** A corner of the take-off grid: three marks across and two deep, on a rubber mat. */
const ACROSS = 3, DEEP = 2, APART = 1.5, BACK = -0.33, MAT = { w: 3.48, d: 1.98 };
function marks(): THREE.Mesh {
  const W = 960, H = 546, s = screen(W, H), g = s.ctx, k = W / MAT.w;
  g.fillStyle = '#26282a'; g.fillRect(0, 0, W, H);
  // rubber that has been rolled out on grass and tarmac: scuffed, a little dusty where people walk between the rows
  const rnd = (i: number, q: number) => Math.abs(Math.sin((i + 1) * q) * 43758.5453) % 1;
  for (let i = 0; i < 420; i++) { g.fillStyle = i % 3 ? 'rgba(150,146,134,.035)' : 'rgba(0,0,0,.07)'; g.beginPath(); g.ellipse(rnd(i, 12.9898) * W, rnd(i, 78.233) * H, 7 + rnd(i, 3.7) * 48, 3 + rnd(i, 9.1) * 15, rnd(i, 5.3) * 6, 0, 7); g.fill(); }
  for (let j = 0; j < DEEP; j++) for (let i = 0; i < ACROSS; i++) {
    const x = (MAT.w / 2 + (i - (ACROSS - 1) / 2) * APART) * k, y = (MAT.d / 2 + (j - (DEEP - 1) / 2) * APART) * k, q = 0.27 * k;
    g.strokeStyle = 'rgba(232,230,220,.92)'; g.lineWidth = 0.02 * k; g.strokeRect(x - q, y - q, 2 * q, 2 * q);
    // which way is front, and whose place it is: a show has rows of thirty
    g.fillStyle = 'rgba(232,230,220,.92)'; g.beginPath(); g.moveTo(x - 0.035 * k, y + q + 0.018 * k); g.lineTo(x + 0.035 * k, y + q + 0.018 * k); g.lineTo(x, y + q + 0.06 * k); g.fill();
    g.font = `700 ${0.125 * k}px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif`; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillText(String((DEEP - 1 - j) * 30 + i + 1), x + q + 0.03 * k, y + q);
  }
  s.tex.needsUpdate = true;
  const mat = new THREE.Mesh(new THREE.BoxGeometry(MAT.w, 0.006, MAT.d).translate(0, 0.003, 0), new THREE.MeshStandardMaterial({ map: s.tex, roughness: 0.93 }));
  // the picture lies on its top. Round the edge there is plain rubber
  const uv = mat.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) if (i < 8 || i > 11) uv.setXY(i, 0.002, 0.002);
  return mat;
}

interface Place { p: V3; hue: number; sat: number; lum: number }
/** Where every aircraft is in a figure: `spell` the time first, then ask for each `place`. */
function figure(): { spell: (text: string) => void; place: (globe: boolean, i: number, held: number) => Place } {
  // The ring is an ellipse. Its angles are worked out so that every aircraft is as far from the next all the way round,
  // and they fly in two rows, one just outside the other, to leave room between them.
  const RX = 1.34 * K, RY = 0.47 * K, way = [0];
  for (let i = 1; i <= 360; i++) { const p = ((i - 0.5) / 360) * Math.PI * 2; way.push(way[i - 1] + Math.hypot(RX * Math.sin(p), RY * Math.cos(p))); }
  const evenly = (part: number): number => {
    const want = (((part % 1) + 1) % 1) * way[360];
    let a = 0, b = 360; while (b - a > 1) { const m = (a + b) >> 1; if (way[m] <= want) a = m; else b = m; }
    return ((a + (want - way[a]) / (way[b] - way[a])) / 360) * Math.PI * 2;
  };
  let word: V3[] = [];
  const spell = (text: string) => {
    const d = figures(text); word = [];
    // two aircraft to every dot of the figure, so the strokes read as lines of light. The nearest two are 2.1 m apart
    for (let y = 0; y < 7; y++) for (let x = 0; x < d.w; x++) if (d.on(x, y)) for (const o of [-0.25, 0.25]) word.push([(x - (d.w - 1) / 2) * 0.069 * K, MID + (0.235 - (y + o) * 0.077) * K, 0]);
    word.length = Math.min(word.length, N - 60);
  };
  /** One place in a figure, `held` seconds after it was complete. Nothing moves faster than the 3 m/s that Intel allows its aircraft in a show. */
  const place = (globe: boolean, i: number, held: number): Place => {
    if (globe) {
      const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y) * 0.66 * K, a = i * 2.39996 + held * 0.08;
      return { p: [Math.cos(a) * r, MID + y * 0.66 * K, Math.sin(a) * r], hue: 0.67 + 0.15 * y, sat: 1, lum: 0.56 };
    }
    if (i < word.length) return { p: word[i], hue: 0.1, sat: 0.55, lum: 0.7 };
    const n = i - word.length, a = evenly(n / (N - word.length) + held * 0.008), wide = 1 + (i % 2 ? 0.024 : -0.024);
    return { p: [Math.cos(a) * RX * wide, MID + Math.sin(a) * (RY + (i % 2 ? 0.033 : -0.033) * K), 0], hue: 0.55 + 0.08 * Math.sin(a * 3), sat: 1, lum: 0.56 };
  };
  return { spell, place };
}

/** The show by itself, with the time in the air, for a window that looks out on it. In metres, with the ground under it at 0. */
export function overTown(): { points: THREE.Points; update: (t: number, dark: number) => void } {
  const { spell, place } = figure(), lights = glows(N, 3.4), col = new THREE.Color(); let stamp = '';
  return {
    points: lights.points,
    update: (t, dark) => {
      const text = now().hhmm, moved = text !== stamp; if (moved) { stamp = text; spell(text); }
      for (let i = 0; i < N; i++) { const at = place(false, i, t % 125); lights.pos.set(at.p, i * 3); col.setHSL(at.hue, at.sat, at.lum).multiplyScalar(dark); lights.col.set([col.r, col.g, col.b], i * 3); }
      lights.flush(true);
    },
  };
}

/** Drone light show: aircraft as large as they are, waiting on their marks, and at night the show itself over the town. */
export function droneShow(): Built {
  const root = G.group(), one = aircraft(), lights = glows(N, 3.4), many = ACROSS * DEEP;
  // all of them are one shape, drawn several times. Whoever set them out had a mark for each and no ruler
  const fleet = one.children.map((q) => {
    const m = q as THREE.Mesh, all = new Swarm(m.geometry, m.material as THREE.Material, many);
    for (let i = 0; i < many; i++) all.put(i, ((i % ACROSS) - (ACROSS - 1) / 2) * APART + Math.sin(i * 5.1) * 0.012, 0.006, (Math.floor(i / ACROSS) - (DEEP - 1) / 2) * APART + Math.sin(i * 3.3 + 1) * 0.012, 0, Math.sin(i * 7.7) * 0.06, 0);
    all.done(); all.mesh.userData.noShadow = m.userData.noShadow; return all.mesh;
  });
  const tag = plate('1:1', 0.055, true); tag.position.set(-1.66, 0, 1.2);
  // the show itself. It is not a part of what stands on the plinth, and is put where it belongs whatever that does
  const sky = lights.points, over = G.group(sky);
  sky.frustumCulled = false; over.matrixAutoUpdate = false; over.userData.noFit = true; over.visible = false;
  // a little back from the edge, so that the name of the piece hides none of them
  const field = G.group(marks(), ...fleet); field.position.z = BACK;
  // after dark the lamps under them light the mat
  const lit = glows(many, 0.34);
  for (let i = 0; i < many; i++) lit.pos.set([((i % ACROSS) - (ACROSS - 1) / 2) * APART, 0.022, (Math.floor(i / ACROSS) - (DEEP - 1) / 2) * APART], i * 3);
  field.add(lit.points);
  // the one in the middle of the front row can be sent up. Its own shape stands in for that of the fleet meanwhile
  const UP = ACROSS + (ACROSS - 1) / 2, sent = flyer(); sent.group.position.set(0, 0, APART / 2); sent.group.visible = false; field.add(sent.group);
  let flying = false;
  const launch = (t: number, on: boolean) => {
    const was = flying; flying = sent.go(t, on, dark);
    if (was === flying) return;
    sent.group.visible = flying;
    for (const m of fleet) { m.getMatrixAt(UP, m4); if (flying) { m.userData.kept = m4.clone(); m.setMatrixAt(UP, m4.clone().scale(at.set(0, 0, 0))); } else m.setMatrixAt(UP, m.userData.kept as THREE.Matrix4); m.instanceMatrix.needsUpdate = true; }
  };
  root.add(field, tag, over);

  const { spell, place } = figure();
  // Who goes where. Two aircraft whose ways would cross change places, until no two do: then all can fly straight and at the same time
  // and none comes near another on the way
  const cur = new Float32Array(N * 3), from = new Float32Array(N * 3), slot = Uint16Array.from({ length: N }, (_, i) => i), was = Array.from({ length: N }, () => new THREE.Color());
  const share = (globe: boolean) => {
    const to = Array.from({ length: N }, (_, i) => place(globe, i, 0).p);
    for (let again = true, go = 0; again && go < 60; go++) {
      again = false;
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = to[slot[i]], b = to[slot[j]];
        if ((from[i * 3] - from[j * 3]) * (a[0] - b[0]) + (from[i * 3 + 1] - from[j * 3 + 1]) * (a[1] - b[1]) + (from[i * 3 + 2] - from[j * 3 + 2]) * (a[2] - b[2]) < -1e-6) { const s = slot[i]; slot[i] = slot[j]; slot[j] = s; again = true; }
      }
    }
  };
  // half a minute of the time, a flight, half a minute of the globe, a flight back
  const FLIGHT = 28, HELD = 30, ROUND = 2 * (FLIGHT + HELD);
  // the lamps come up as the daylight goes
  let dark = 0, stamp = '', isGlobe = false, left = -FLIGHT;
  const col = new THREE.Color(), next = new THREE.Color();
  const fly = (t: number) => {
    const text = now().hhmm, wantsGlobe = (t % ROUND) >= HELD && (t % ROUND) < 2 * HELD + FLIGHT;
    // a new figure is begun only when the last is complete
    if (t - left >= FLIGHT && (wantsGlobe !== isGlobe || (!isGlobe && text !== stamp))) {
      from.set(cur); isGlobe = wantsGlobe; left = t; stamp = text; spell(text); share(isGlobe);
    }
    const u = Math.min(1, (t - left) / FLIGHT), k = u * u * (3 - 2 * u), held = Math.max(0, t - left - FLIGHT);
    for (let i = 0; i < N; i++) {
      const j = i * 3, at = place(isGlobe, slot[i], held);
      for (let c = 0; c < 3; c++) cur[j + c] = from[j + c] + (at.p[c] - from[j + c]) * k;
      // no aircraft holds perfectly still
      const x = cur[j] + Math.sin(t * 1.7 + i * 1.3) * 0.05, y = cur[j + 1] + Math.sin(t * 2.1 + i) * 0.05;
      lights.pos[j] = x; lights.pos[j + 1] = y; lights.pos[j + 2] = cur[j + 2];
      next.setHSL(at.hue, at.sat, at.lum); if (u >= 1) was[i].copy(next);
      col.copy(was[i]).lerp(next, k);
      lights.col[j] = col.r * dark; lights.col[j + 1] = col.g * dark; lights.col[j + 2] = col.b * dark;
    }
    lights.flush(true);
  };
  // the show is already under way when the visitor arrives, with the time in the air
  stamp = now().hhmm; spell(stamp);
  for (let i = 0; i < N; i++) cur.set(place(false, i, 0).p, i * 3);
  from.set(cur); fly(0);

  const show = new THREE.Vector3(), m4 = new THREE.Matrix4(), turn = new THREE.Matrix4(), at = new THREE.Vector3(), eye = new THREE.Vector3(), ahead = new THREE.Vector3(), where = new THREE.Vector3();
  /** Whether something so large, there, can be in the picture. The hall tells a model where the eye is and which way it looks, and not how wide its lens is. */
  const seen = (p: THREE.Vector3, r: number): boolean => { const d = p.distanceTo(eye); return d < r || where.copy(p).sub(eye).angleTo(ahead) < 0.8 + Math.asin(r / d); };
  // at the glass: half a metre from it, where one looks out between two bars and the show is all there is to see
  const STAND: V3 = [-4.95, 0.65, 1.8], GAZE: V3 = [-7.25, 0.68, -0.13];
  let stand = STAND, gaze = GAZE;
  // asked for before the first moment has been drawn, as a link to it does, it still has to be the right window
  const night: Spot = { room: true, get at() { settle(); return stand; }, get to() { settle(); return gaze; }, fov: 36, sway: { rate: 0.25, reach: 0.01 } };
  /**
   * Put the show over the town. In the room of one piece it is in the window seen past the block. In the hall the block
   * stands by the windows, and the show is in the one to its left. Both have their windows to the south, -z.
   */
  const hang = () => {
    root.updateWorldMatrix(true, false); at.setFromMatrixPosition(root.matrixWorld);
    const alone = !!(root.parent as THREE.Scene | null)?.isScene, dir = alone ? -0.873 : -0.22, base = at.clone();
    if (!alone) base.z = 0;
    at.set(base.x + Math.sin(dir) * FAR, -SUNK, base.z - Math.cos(dir) * FAR);
    over.matrix.copy(m4.copy(root.matrixWorld).invert()).multiply(turn.makeRotationY(-dir).setPosition(at)); over.matrixWorldNeedsUpdate = true;
    show.copy(at).setY(MID - SUNK);
    // the same model goes from the hall to the room of one piece and back
    stand = STAND; gaze = GAZE;
    if (!alone) {
      // the same two points in the measures of the block: at the window beside it
      root.worldToLocal(eye.set(base.x - 2.08, 0.65, -5.75)); stand = eye.toArray() as V3;
      root.worldToLocal(eye.set(base.x - 2.08 + 3 * Math.sin(dir), 0.68, -5.75 - 3 * Math.cos(dir))); gaze = eye.toArray() as V3;
    }
  };
  let home: THREE.Object3D | null = null;
  // from among the crowd: the same lights once more, over La Seu, 760 dots from side to side
  const own = (lights.points.material as THREE.ShaderMaterial).clone(), aloft = new THREE.Points(lights.points.geometry, own), k = (760 * DOT) / 148, [ox, oy, oz] = above(1165, 350), sit = seat({ glow: [0.10, 0.26, 0.46], show: [[aloft, 0]] });
  own.uniforms = (lights.points.material as THREE.ShaderMaterial).uniforms; aloft.onBeforeRender = lights.points.onBeforeRender; aloft.scale.setScalar(k); aloft.position.set(ox, oy - MID * k, oz); root.add(sit.group);
  /** Hung again whenever the block turns up in another room. */
  const settle = () => { if (root.parent !== home) { home = root.parent; hang(); } };
  return {
    root, inDark: 'better', glow: 0x8fb4ff, view: [28, 16], metres: true, zoom: 0.72, aimLift: -0.05, nearest: 0.2, narrow: 1.1,
    views: {
      night: sit.spot(() => night.at, () => night.to),
      // the one that is sent up, with room over it
      launch: { at: [-1.05, 1.28, 2.75 + BACK], to: [0.04, 0.36, 0.7 + BACK], fov: 36 },
      // one of them, as large as it is
      close: { at: [0.3, 0.27, 1.32 + BACK], to: [0, 0.05, 0.75 + BACK] },
    },
    update: (env: Env) => {
      settle();
      const cam = env.camera as THREE.PerspectiveCamera;
      dark = 1 - env.lights; lightPlates([tag], env.lights);
      launch(env.t, env.view === 'launch');
      for (let i = 0; i < many; i++) lit.col.set(flying && i === UP ? [0, 0, 0] : [0.34 * dark, 0.55 * dark, dark], i * 3);
      lit.flush();
      // the show is up at night, for whoever is near this block and looks its way
      eye.setFromMatrixPosition(cam.matrixWorld); at.setFromMatrixPosition(root.matrixWorld);
      cam.getWorldDirection(ahead);
      const near = !!(home as THREE.Scene | null)?.isScene || Math.hypot(eye.x - at.x, eye.z - at.z) < 9;
      over.visible = dark > 0.02 && near && seen(show, 80);
      // nobody sees either of the two shows: they wait as they are
      if (!sit.update(env.t, env.view === 'night' && dark > 0.1) && !over.visible) return;
      fly(env.t);
    },
  };
}
