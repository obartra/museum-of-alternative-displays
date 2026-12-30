import { G, M, Swarm, glows, screen, THREE, type Built, type Env, type Spot, type V3 } from '../kit';
import { coloured, lightPlates, painted, plate, type Paint } from '../scale';
import { DOT, at as above, seat } from '../seat';
import { dots, now } from '../../sims/draw';

/**
 * The drone light show of hall 1. What it is made of stands on the block at its real size: one aircraft. The show itself is
 * as large as a district, so it is where a show is, over the town outside the windows, at its real size and by night.
 * Beside the aircraft stands the same show as a model, one to two hundred, with its field, its crew and its public.
 *
 * Everything is worked out in metres of the real show. The model and the show outside are the same lights, drawn twice.
 * The sizes are Intel's: 300 aircraft in a space of 150 by 140 m, between 30 and 120 m up, each 384 mm across.
 */
const N = 300, SCALE = 200;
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

/** One aircraft, in metres: a shell of foam with its four propellers inside rings, and the lamp under it. 384 by 384 by 93 mm. */
function aircraft(): THREE.Group {
  const FOAM = 0xe9ebec, BLACK = 0x1a1c1f, GREY = 0x6a6f75, A = 0.106, R = 0.086, four: [number, number][] = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const parts: [THREE.BufferGeometry, Paint][] = [];
  const lathe = (pts: [number, number][], seg = 40) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  for (const [a, b] of four) {
    const x = a * A, z = b * A;
    // the ring round a propeller, its hub with the motor, and the three struts that hold the hub
    parts.push([lathe([[R - 0.006, 0.03], [R, 0.026], [R, 0.062], [R - 0.004, 0.066], [R - 0.008, 0.062], [R - 0.006, 0.03]]).translate(x, 0, z), FOAM]);
    parts.push([new THREE.CylinderGeometry(0.012, 0.014, 0.022, 18).translate(x, 0.045, z), GREY], [new THREE.CylinderGeometry(0.006, 0.006, 0.01, 10).translate(x, 0.06, z), BLACK]);
    for (let k = 0; k < 3; k++) { const t = (k / 3) * Math.PI * 2 + Math.atan2(b, a); parts.push([new THREE.BoxGeometry(R - 0.012, 0.004, 0.005).translate((R + 0.008) / 2, 0.034, 0).rotateY(t).translate(x, 0, z), BLACK]); }
    // two blades, each with its pitch
    for (const s of [0, 1]) parts.push([new THREE.BoxGeometry(0.066, 0.0012, 0.013).rotateX(0.24).translate(0.039, 0, 0).rotateY(s * Math.PI + a * 0.7 + b * 0.4).translate(x, 0.0625, z), BLACK]);
    // the foot under the outer edge of the ring
    parts.push([new THREE.CylinderGeometry(0.004, 0.003, 0.032, 8).translate(x * 1.5, 0.016, z * 1.5), BLACK]);
  }
  parts.push([new THREE.SphereGeometry(1, 28, 16).scale(0.044, 0.026, 0.066).translate(0, 0.055, 0), FOAM], [new THREE.CylinderGeometry(0.012, 0.012, 0.006, 20).translate(0, 0.083, -0.02), BLACK], [new THREE.CylinderGeometry(0.003, 0.003, 0.012, 8).translate(0, 0.087, -0.02), BLACK]);
  parts.push([new THREE.BoxGeometry(0.19, 0.008, 0.016).rotateY(Math.PI / 4).translate(0, 0.045, 0), FOAM], [new THREE.BoxGeometry(0.19, 0.008, 0.016).rotateY(-Math.PI / 4).translate(0, 0.045, 0), FOAM]);
  const body = new THREE.Mesh(coloured(...parts), painted(0.6, 0));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.026, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).translate(0, 0.041, 0), M.glow(0x9ec4ff, 1.6)); lamp.userData.noShadow = true;
  return G.group(body, lamp);
}

/** The ground of the model, in metres of the show: a park at the edge of a town, the take-off grid behind a fence, the crew's tent and the public. */
const FIELD = { w: 196, d: 116 };
const padAt = (i: number): V3 => [((i % 30) - 14.5) * 1.5, 0.1, -20 + Math.floor(i / 30) * 1.5];
function ground(): THREE.Group {
  const rnd = (i: number, s: number) => Math.abs(Math.sin(i * s) * 43758.5453) % 1, { w, d } = FIELD;
  const turf = screen(1024, 606), g = turf.ctx, px = (x: number) => (x / w + 0.5) * 1024, pz = (z: number) => (z / d + 0.5) * 606;
  g.fillStyle = '#4a5f3a'; g.fillRect(0, 0, 1024, 606);
  g.fillStyle = 'rgba(120,150,84,.2)'; for (let s = 0; s < 1024; s += 42) g.fillRect(s, 0, 21, 606);
  for (let i = 0; i < 900; i++) { const r = rnd(i, 3.7); g.fillStyle = r < 0.5 ? 'rgba(24,36,18,.12)' : 'rgba(150,170,104,.1)'; g.beginPath(); g.ellipse(rnd(i, 12.9898) * 1024, rnd(i, 78.233) * 606, 3 + r * 10, 2 + r * 6, r * 6, 0, 7); g.fill(); }
  // a street along the front and one up the side, with kerbs and a line
  g.fillStyle = '#8d8c86'; g.fillRect(0, pz(47), 1024, pz(56) - pz(47)); g.fillStyle = '#55575a'; g.fillRect(0, pz(48.6), 1024, pz(54.6) - pz(48.6));
  g.fillStyle = '#d8d6cc'; for (let x = 0; x < 1024; x += 26) g.fillRect(x, pz(51.6) - 0.8, 13, 1.6);
  // the grid: one mark for each aircraft, in a fence of 47 by 19 m
  g.strokeStyle = '#d9d5c4'; g.lineWidth = 1.6; g.strokeRect(px(-23.5), pz(-22), px(23.5) - px(-23.5), pz(-3) - pz(-22));
  g.fillStyle = '#e6e3d6'; for (let i = 0; i < N; i++) { const [x, , z] = padAt(i); g.fillRect(px(x) - 1.3, pz(z) - 1.3, 2.6, 2.6); }
  turf.tex.needsUpdate = true;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(0, 0.02, 0), new THREE.MeshStandardMaterial({ map: turf.tex, roughness: 1 }));
  const parts: [THREE.BufferGeometry, Paint][] = [[new THREE.BoxGeometry(w + 3, 4, d + 3).translate(0, -2.02, 0), 0x1b1d20]];
  const house = (x: number, z: number, a: number, b: number, h: number, wall: Paint, turn = 0) => {
    // three metres to a storey, a dark window every three metres, and a roof of tiles
    const roof = new THREE.CylinderGeometry(0, Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).scale(a + 1, 2.4, b + 1).translate(0, h + 1.2, 0);
    const put = (geo: THREE.BufferGeometry, c: Paint) => parts.push([geo.rotateY(turn).translate(x, 0, z), c]);
    put(new THREE.BoxGeometry(a, h, b).translate(0, h / 2, 0), wall); put(roof, 0xb0603e);
    for (let f = 0; f < Math.round(h / 3); f++) for (let i = 0; i < Math.floor(a / 3); i++) put(new THREE.BoxGeometry(1.1, 1.5, b + 0.1).translate((i - (Math.floor(a / 3) - 1) / 2) * 3, f * 3 + 1.7, 0), 0x3a4148);
  };
  house(-84, -46, 15, 10, 12, 0xe0cfae); house(-66, -48, 12, 10, 9, 0xd7b58e); house(-51, -47, 12, 11, 15, 0xe9dfc9); house(50, -48, 15, 10, 9, 0xe5d3b2); house(68, -47, 12, 11, 12, 0xd7b58e); house(85, -46, 15, 10, 15, 0xe9dfc9);
  for (let i = 0; i < 26; i++) {
    // trees of eight to eleven metres along the back and the sides
    const back = i < 12, x = back ? -34 + i * 6.2 : (i % 2 ? -1 : 1) * (80 + rnd(i, 5.1) * 12), z = back ? -51 + rnd(i, 9.3) * 4 : -30 + ((i - 12) >> 1) * 10, h = 8 + rnd(i, 3.3) * 3;
    parts.push([new THREE.CylinderGeometry(0.2, 0.3, h * 0.4, 5).translate(x, h * 0.2, z), 0x6b5138], [new THREE.IcosahedronGeometry(1, 1).scale(h * 0.27, h * 0.36, h * 0.27).translate(x, h * 0.66, z), i % 3 ? 0x54733f : 0x688249]);
  }
  // the crew: a white tent of six by four metres, two vans, and the base station on its tripod
  parts.push([new THREE.CylinderGeometry(0, Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).scale(6.6, 1.6, 4.6).translate(-32, 3.3, -8), 0xf3f1ea]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) parts.push([new THREE.CylinderGeometry(0.07, 0.07, 2.5, 5).translate(-32 + sx * 2.9, 1.25, -8 + sz * 1.9), 0x9aa0a5]);
  parts.push([new THREE.BoxGeometry(3, 0.8, 1).translate(-32, 0.4, -8.6), 0xd9dbd8]);
  for (const [x, z, c] of [[-41, -12, 0xf3f1ea], [-41, -7, 0x33517a]] as [number, number, Paint][]) parts.push([new THREE.BoxGeometry(5.4, 1.9, 2).translate(x, 1.45, z), c], [new THREE.BoxGeometry(4.6, 0.6, 1.8).translate(x, 0.35, z), 0x1c1f23]);
  for (const [x, z, c] of [[-60, 50.2, 0x9b9fa3], [-18, 53.2, 0x8c1f1f], [37, 50.2, 0xf3f1ea], [66, 53.2, 0x33517a]] as [number, number, Paint][]) parts.push([new THREE.BoxGeometry(4.2, 0.8, 1.75).translate(x, 0.75, z), c], [new THREE.BoxGeometry(2.2, 0.65, 1.6).translate(x - 0.1, 1.4, z), 0x1c1f23]);
  return G.group(face, new THREE.Mesh(coloured(...parts), painted(0.85, 0)));
}
/** The public behind its rope, the crew, a few on the pavement: 1.70 m tall, plain as pins, since on the block they are 8.5 mm. */
function public_(): THREE.InstancedMesh {
  const rnd = (i: number, s: number) => Math.abs(Math.sin(i * s) * 43758.5453) % 1, HOW = 210;
  const pin = G.merge([new THREE.LatheGeometry([[0.12, 0], [0.16, 0.7], [0.23, 1.28], [0.08, 1.42]].map(([r, y]) => new THREE.Vector2(r, y)), 6), new THREE.SphereGeometry(0.14, 6, 5).translate(0, 1.56, 0)]);
  const all = new Swarm(pin, M.plastic(0xffffff, 0.9), HOW), coats = [0xd8d2c4, 0x2f3b4c, 0xa63a2c, 0x4b5a45, 0xc79a3e, 0x6d7f93, 0x20242a];
  for (let i = 0; i < HOW; i++) {
    const crew = i < 8, walk = i > 196, x = crew ? -32 + (rnd(i, 7.1) - 0.5) * 9 : walk ? (rnd(i, 7.1) - 0.5) * 180 : (rnd(i, 12.9898) - 0.5) * 92, z = crew ? -8 + (rnd(i, 5.3) - 0.5) * 8 : walk ? 47.8 : 30 + rnd(i, 78.233) ** 1.4 * 13;
    all.put(i, x, 0.02, z, 0, rnd(i, 3.1) * 6, 0, 1, 0.93 + rnd(i, 9.9) * 0.12, 1);
    const c = new THREE.Color(coats[Math.floor(rnd(i, 1.7) * coats.length)]); all.tint(i, c.r, c.g, c.b);
  }
  all.done();
  return all.mesh;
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

/** Drone light show: one aircraft as large as it is, the show in miniature, and at night the show itself over the town. */
export function droneShow(): Built {
  const root = G.group(), one = aircraft(), small = G.group(ground(), public_()), lights = glows(N, 3.4);
  one.position.set(-0.6, 0, 0.3); one.rotation.y = 0.35;
  small.scale.setScalar(1 / SCALE); small.position.set(0.32, 0.02, -0.3);
  const tag1 = plate('1:1', 0.07, true), tag2 = plate(`1:${SCALE}`, 0.07, true);
  tag1.position.set(-0.6, 0, 0.88); tag2.position.set(0.84, 0, 0.2);
  // by day a light is seen as a small ball in its own colour, by night as light
  const balls = new Swarm(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true }), N);
  balls.mesh.userData.noShadow = true;
  for (let i = 0; i < N; i++) balls.tint(i, 1, 1, 1);
  small.add(balls.mesh, lights.points);
  // the show itself. It is not a part of what stands on the block, and is put where it belongs whatever the block does
  const sky = new THREE.Points(lights.points.geometry, lights.points.material), over = G.group(sky);
  sky.frustumCulled = false; sky.onBeforeRender = lights.points.onBeforeRender; over.matrixAutoUpdate = false; over.userData.noFit = true; over.visible = false;
  root.add(one, small, tag1, tag2, over);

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
      balls.put(i, x, y, cur[j + 2]);
      lights.pos[j] = x; lights.pos[j + 1] = y; lights.pos[j + 2] = cur[j + 2];
      next.setHSL(at.hue, at.sat, at.lum); if (u >= 1) was[i].copy(next);
      col.copy(was[i]).lerp(next, k);
      lights.col[j] = col.r * dark; lights.col[j + 1] = col.g * dark; lights.col[j + 2] = col.b * dark;
      // by day the same colours, deeper
      col.setHSL(at.hue, 0.9, 0.36); balls.tint(i, col.r, col.g, col.b);
    }
    balls.mesh.instanceMatrix.needsUpdate = true; balls.mesh.instanceColor!.needsUpdate = true; lights.flush(true);
  };
  // the show is already under way when the visitor arrives, with the time in the air
  stamp = now().hhmm; spell(stamp);
  for (let i = 0; i < N; i++) cur.set(place(false, i, 0).p, i * 3);
  from.set(cur); fly(0);
  balls.done();

  const m4 = new THREE.Matrix4(), turn = new THREE.Matrix4(), at = new THREE.Vector3(), eye = new THREE.Vector3(), ahead = new THREE.Vector3(), where = new THREE.Vector3();
  /** Whether something so large, there, can be in the picture. The hall tells a model where the eye is and which way it looks, and not how wide its lens is. */
  const seen = (p: THREE.Vector3, r: number): boolean => { const d = p.distanceTo(eye); return d < r || where.copy(p).sub(eye).angleTo(ahead) < 0.8 + Math.asin(r / d); };
  // at the glass: half a metre from it, where one looks out between two bars and the show is all there is to see
  const STAND: V3 = [-4.95, 0.65, 1.8], GAZE: V3 = [-7.25, 0.68, -0.13];
  let stand = STAND, gaze = GAZE;
  // asked for before the first moment has been drawn, as a link to it does, it still has to be the right window
  const night: Spot = { room: true, get at() { settle(); return stand; }, get to() { settle(); return gaze; }, fov: 36, sway: { rate: 0.25, reach: 0.01 } };
  /**
   * Put the show over the town. In the room of one piece it is in the window seen past the block. In the hall the block
   * stands by the windows, and the show is in the one to its left, over the aircraft and clear of the model. Both have their windows to the south, -z.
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
      root.worldToLocal(eye.set(base.x - 2.08, 0.65, -5.75)); stand = [eye.x, 0.65, eye.z];
      root.worldToLocal(eye.set(base.x - 2.08 + 3 * Math.sin(dir), 0.68, -5.75 - 3 * Math.cos(dir))); gaze = eye.toArray() as V3;
    }
  };
  const show = new THREE.Vector3();
  let home: THREE.Object3D | null = null;
  // from among the crowd: the same lights once more, over La Seu, 760 dots from side to side
  const own = (lights.points.material as THREE.ShaderMaterial).clone(), aloft = new THREE.Points(lights.points.geometry, own), k = (760 * DOT) / 148, [ox, oy, oz] = above(1165, 350), sit = seat({ glow: [0.10, 0.26, 0.46], show: [[aloft, 0]] });
  own.uniforms = (lights.points.material as THREE.ShaderMaterial).uniforms; aloft.onBeforeRender = lights.points.onBeforeRender; aloft.scale.setScalar(k); aloft.position.set(ox, oy - MID * k, oz); root.add(sit.group);
  /** Hung again whenever the block turns up in another room. */
  const settle = () => { if (root.parent !== home) { home = root.parent; hang(); } };
  return {
    root, inDark: 'better', glow: 0x8fb4ff, view: [40, 6], metres: true, zoom: 1.12, aimLift: 0.12, nearest: 0.2, narrow: 1.1,
    views: {
      night: sit.spot(() => night.at, () => night.to),
      // on the grass of the model, where its public stands
      field: { at: [0.32, 0.034, -0.02], to: [0.32, 0.26, -0.3], fov: 70 },
      // the aircraft as large as it is
      close: { at: [-0.34, 0.24, 0.86], to: [-0.6, 0.045, 0.3] },
    },
    update: (env: Env) => {
      settle();
      const cam = env.camera as THREE.PerspectiveCamera;
      dark = 1 - env.lights; lightPlates([tag1, tag2], env.lights);
      // the show is up at night, for whoever is near this block and looks its way
      eye.setFromMatrixPosition(cam.matrixWorld); at.setFromMatrixPosition(root.matrixWorld);
      cam.getWorldDirection(ahead);
      const near = !!(home as THREE.Scene | null)?.isScene || Math.hypot(eye.x - at.x, eye.z - at.z) < 9;
      over.visible = dark > 0.02 && near && seen(show, 80);
      lights.points.visible = dark > 0.02; (balls.mesh.material as THREE.MeshBasicMaterial).opacity = env.lights; balls.mesh.visible = env.lights > 0.02;
      // nobody sees either of them: the aircraft wait where they are
      if (!sit.update(env.t, env.view === 'night' && dark > 0.1) && !over.visible && !seen(at, 1.6)) return;
      fly(env.t);
    },
  };
}
