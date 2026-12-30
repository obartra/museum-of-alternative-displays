import { G, M, NOISE, beam, halo, screen, THREE, type Built, type V3 } from '../kit';
import { lens, screws } from '../parts';
import { roomLit, type Bake, type Block, type Lights } from '../roomlight';
import { walkIn } from '../scale';
import { LAND, landscape, type Land } from '../vista';
import { chamber } from '../walk/chamber';
import { ROOMS } from '../walk/plan';
import { outdoors } from '../outdoors';
import { overTown } from './drones';
import { setPiece } from './fire';
import { fused } from './h3';

/** 0 below 0, 1 above 1, and an eased step between. */
const ease = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

/**
 * The land outside the windows, once it has arrived. It is asked for as soon as this file is loaded in a
 * browser, so that a still picture taken the moment the room is ready already has it.
 */
let land: Land | undefined;
if (typeof document !== 'undefined') void landscape().then((l) => { land = l; }, () => { /* the picture is then of the sky alone */ });
/** The bearing straight out of the windows of the hall: the middle of the massif. The hole looks that way. */
const AXIS = 156;
/** The hall stands above the town, so the land hangs a little below the level of the eye: this much, as a tangent. */
const DIP = 0.08;

const R = ROOMS['camera-obscura'], LEFT = R.left, RIGHT = R.right, BACK = R.back, FRONT = R.front, HIGH = R.high;
/** Where the hole is, in the wall towards the hall. */
const HX = -1.2, HY = 2.15;
/** How far the picture reaches to each side of straight ahead, as a tangent. Whatever is outside it is dark. */
const WIDE = 0.86;

/**
 * What falls through the hole, for any point of the chamber. Light travels in straight lines, so a point is lit by what
 * lies on the other side of the hole on the line from it through the hole: turned over, and left for right. How bright it
 * is there goes with how large the hole looks from the point, how far it is off, and how the surface is turned to it.
 */
const HOLE = /* glsl */ `
  uniform sampler2D tPic, tLamps; uniform float uL, uReal, uGain, uNight, uBlur; uniform vec3 uHole;
  vec3 seen(vec2 at, float lod) {
    vec3 c = textureLod(tPic, at, lod).rgb;
    // what was drawn of the hall is kept as the eye sees it, with the sky pressed down to little more than a wall. It is bent back to
    // light: what lies outside the windows is many times as bright as what stands in the hall, and that is what a dark chamber shows. By night that is the lamps of the town and whatever burns
    if (uReal > 0.5) { float y = dot(c, vec3(0.3, 0.55, 0.15)), cool = smoothstep(-0.02, 0.05, c.b - c.r); float warm = smoothstep(0.1, 0.36, c.r - c.b) * (1.0 - 0.8 * smoothstep(0.4, 0.75, y)); c = max(mix(vec3(y), c, 1.35), 0.0); return pow(c, vec3(2.2)) * mix(0.5 + 1.5 * warm, 0.42 + 2.3 * smoothstep(0.35, 0.95, y) * (0.35 + 0.65 * cool), uL); }
    // by night the land outside is a few blues and the lamps people leave on, with the blues too faint to pass a hole
    return mix((c * vec3(0.004, 0.006, 0.016) + textureLod(tLamps, at, max(0.0, lod - 1.0)).rgb * 1.2) * uNight, c * uGain, uL);
  }
  vec3 through(vec3 p, vec3 n, float lod) {
    vec3 d = p - uHole; float deep = -d.z; if (deep < 0.02) return vec3(0.0);
    vec2 t = vec2(d.x, -d.y) / deep, at = 0.5 + 0.5 * t / ${WIDE.toFixed(3)}, e = smoothstep(vec2(0.0), vec2(0.08), at) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - at);
    float r = length(d); return seen(at, lod) * e.x * e.y * (deep / r) * max(0.0, dot(n, -d / r)) * ${((FRONT - BACK) ** 2).toFixed(3)} / (r * r);
  }`;

/**
 * Camera obscura: a dark chamber with a hole in one wall. The view on the other side of that wall lands on the wall
 * opposite, upside down. In the hall one walks into it, and the picture is that of the hall itself, with its windows and the
 * land behind them, drawn from where the hole is. On a block it is a model with thin paper for that wall, and the hole looks
 * at the land.
 */
export function cameraObscura(): Built {
  const root = G.group(), few = matchMedia('(pointer: coarse)').matches;
  const oak = M.wood(0x8a633c, 0), oakUp = M.wood(0x8a633c, 1), dark = M.wood(0x4a3320, 0), soot = M.black(), brass = M.brass();

  // on the inside of the hole: a brass disc on a pivot, with a small hole at one end and a spectacle lens over a wider opening at the other
  const inlay = M.paper(0xf3e5c0);
  const turret = G.group(fused(
    G.cut(0.42, 0.46, 0.03, [[0, 0.11, 0.047]], 0.008, M.dark(), [0, -0.02, 0.004], 0.002),
    screws([[-0.18, -0.22, 0.008], [0.18, -0.22, 0.008], [-0.18, 0.18, 0.008], [0.18, 0.18, 0.008]], 0.012, 'z', brass),
    G.box(0.012, 0.025, 0.004, inlay, [0, 0.178, 0.021], 0),
  ));
  turret.position.set(HX, HY - 0.09, FRONT - 0.004); turret.rotation.y = Math.PI;
  const day_ = new THREE.MeshBasicMaterial({ color: 0x000000 });
  const spot = (r: number, y: number) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), day_); m.position.set(0, y, 0.014); m.rotation.y = Math.PI; return m; };
  const shade = new THREE.MeshBasicMaterial({ color: 0x020202 });
  const discStatic = G.group(
    G.cut(0.32, 0.32, 0.16, [[0, 0.09, 0.007], [0, -0.09, 0.037]], 0.012, brass, [0, 0, 0.014], 0.003),
    // a blackened recess round the small hole, and the lens in its ring over the wide one
    new THREE.Mesh(new THREE.RingGeometry(0.007, 0.022, 24), M.plastic(0x0c0c0d, 0.8)).translateY(0.09).translateZ(0.0206), lens(0.04, [0, -0.09, 0.02], 0.3, brass),
    G.cyl(0.024, 0.012, M.steel(), [0, 0, 0.026], 20).rotateX(Math.PI / 2), G.box(0.034, 0.005, 0.004, M.dark(), [0, 0, 0.032], 0),
    G.cyl(0.013, 0.034, brass, [0.125, 0, 0.037], 16).rotateX(Math.PI / 2),
    // the dark of the chamber, as each opening shows it to the outside
    new THREE.Mesh(new THREE.CircleGeometry(0.0072, 16), shade).translateY(0.09).translateZ(0.0144), new THREE.Mesh(new THREE.CircleGeometry(0.0372, 28), shade).translateY(-0.09).translateZ(0.0144),
  );
  // Two opposing witness marks show when each opening is centred.
  for (const sign of [-1, 1]) discStatic.add(G.box(0.008, 0.021, 0.002, soot, [0, sign * 0.144, 0.021], 0));
  discStatic.add(new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.003, 6, 24).translate(0, 0.09, 0.022), brass));
  // the face of the disc that looks into the chamber is blackened, like everything else in there
  const inner = new THREE.Shape().absarc(0, 0, 0.155, 0, Math.PI * 2);
  for (const [y, r] of [[0.09, 0.0075], [-0.09, 0.037]]) inner.holes.push(new THREE.Path().absarc(0, y, r, 0, Math.PI * 2, true));
  discStatic.add(new THREE.Mesh(new THREE.ShapeGeometry(inner, 32), soot).rotateY(Math.PI).translateZ(-0.0078));
  // The retaining bezel turns with the lens. Two opposed holes take a pin spanner.
  const bezel = G.lathe([[0.043, 0], [0.047, 0], [0.047, 0.01], [0.042, 0.012], [0.04, 0.012], [0.04, 0], [0.043, 0]], brass, 40)
    .rotateX(Math.PI / 2);
  bezel.position.set(0, -0.09, 0.019);
  discStatic.add(bezel);
  for (const sign of [-1, 1]) discStatic.add(G.cyl(0.0016, 0.002, soot, [sign * 0.043, -0.09, 0.0302], 8).rotateX(Math.PI / 2));
  const disc = G.group(
    fused(discStatic),
    // the daylight in each opening, as it is seen from inside the chamber
    spot(0.007, 0.09), spot(0.037, -0.09),
  );
  turret.add(disc);
  root.add(turret);


  // ---------- the picture ----------
  const N = 1024, pic = screen(N, N), lamps = screen(N / 2, N / 2);
  let painted = false;
  const paint = () => {
    const c = pic.ctx, l = lamps.ctx;
    // the sky: white at the level, bluer above. Below the land it is the ground at the foot of the building
    const sky = c.createLinearGradient(0, 0, 0, N / 2); sky.addColorStop(0, '#b9cde6'); sky.addColorStop(1, '#ebeded');
    c.fillStyle = sky; c.fillRect(0, 0, N, N / 2); c.fillStyle = '#6d6a58'; c.fillRect(0, N / 2, N, N / 2);
    l.fillStyle = '#000'; l.fillRect(0, 0, N / 2, N / 2);
    if (land) {
      // one upright strip at a time: its bearing, and how much the land is stretched off the axis
      const S = 256, col = (x: number) => { const az = AXIS + Math.atan(x * WIDE) * (180 / Math.PI); return LAND.left + ((az - LAND.split) / (LAND.to - LAND.split)) * (1 - LAND.left); };
      for (const [g, from, k] of [[c, land.land, 1], [l, land.lights, 0.5]] as const) {
        const tall = from.height * (1 - LAND.under); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
        for (let i = 0; i < S; i++) {
          const x0 = (i / S) * 2 - 1, x1 = ((i + 1) / S) * 2 - 1, far = Math.hypot(((x0 + x1) / 2) * WIDE, 1), sx = col(x0) * from.width, sw = col(x1) * from.width - sx, row = (v: number) => (0.5 - (0.5 * far * (v - DIP)) / WIDE) * N * k;
          g.drawImage(from, sx, 0, sw, tall, (i / S) * N * k, row(LAND.top), (N / S) * k + 0.6, row(LAND.foot) - row(LAND.top));
        }
      }
      painted = true;
    }
    pic.tex.needsUpdate = lamps.tex.needsUpdate = true;
  };
  for (const t of [pic.tex, lamps.tex]) { t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; }
  paint();
  // of the hall: drawn as the screen is, tone and all, so that nothing in it has to be made ready a second time
  const SIZE = few ? 512 : 1024, view = new THREE.WebGLRenderTarget(SIZE, SIZE, { type: THREE.HalfFloatType, colorSpace: THREE.SRGBColorSpace, stencilBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  (view as unknown as { isXRRenderTarget: boolean }).isXRRenderTarget = true;
  const u = { tPic: { value: pic.tex as THREE.Texture }, tLamps: { value: lamps.tex }, uL: { value: 1 }, uReal: { value: 0 }, uGain: { value: 0.62 }, uNight: { value: 0.04 }, uBlur: { value: 2.3 }, uHole: { value: new THREE.Vector3(HX, HY, FRONT) }, uOpen: { value: 1 }, uDoor: { value: new THREE.Color(0, 0, 0) }, uT: { value: 0 } };

  // the wall opposite the hole, from side to side: plaster in the hall, thin paper on a block, where the picture shows through it
  const W = RIGHT - LEFT, sheet = new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `${HOLE} uniform float uOpen; varying vec3 vP; ${NOISE}
      void main() {
        // never sharper than the opening allows, and never finer than the eye can tell from where it is
        float dot_ = ${(SIZE / 2 / WIDE).toFixed(1)} / ${(FRONT - BACK).toFixed(3)}, lod = max(uBlur, log2(max(1.0, max(length(dFdx(vP)), length(dFdy(vP))) * dot_)));
        vec3 c = through(vP, vec3(0.0, 0.0, 1.0), lod) * uOpen;
        // lens or hole, the edge of the field is a little softer and bluer than its middle
        c *= 0.97 + 0.06 * vnoise(vP * 9.0); c += c * 0.05 * (vnoise(vP * 160.0) - 0.5);
        // light goes round: some of what lands here comes back from the rest of the chamber
        c += seen(vec2(0.5), 7.0) * uOpen * 0.006;
        if (!gl_FrontFacing && uReal < 0.5) c = c * 0.86 + vec3(0.1, 0.097, 0.09) * (0.04 + 0.96 * uL);
        gl_FragColor = vec4(c * 0.86, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  sheet.addEventListener('dispose', () => { view.dispose(); pic.tex.dispose(); lamps.tex.dispose(); });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(W, HIGH).translate(0, HIGH / 2, BACK + 0.03), sheet); paper.userData.noShadow = true; root.add(paper);

  // ---------- the light on its way ----------
  // the dust in the bundle: every mote takes its colour from the one ray it hangs in
  const MOTES = few ? 260 : 900, seedAt = new Float32Array(MOTES * 3), seed = new Float32Array(MOTES);
  for (let i = 0; i < MOTES; i++) { const h = (k: number) => { const v = Math.sin(i * 91.7 + k * 47.3) * 43758.5453; return v - Math.floor(v); }; seedAt.set([h(1), h(2), h(3)], i * 3); seed[i] = h(4); }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(seedAt, 3)); dustGeo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const dust = new THREE.Points(dustGeo, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `${HOLE} uniform float uOpen, uT; attribute float seed; varying vec3 vC;
      void main() {
        vec3 q = fract(position + vec3(sin(uT * 0.05 + seed * 6.3) * 0.05, uT * 0.004 * (seed - 0.6), cos(uT * 0.04 + seed * 9.0) * 0.04));
        vec3 end = vec3(mix(${LEFT.toFixed(2)}, ${RIGHT.toFixed(2)}, q.x), mix(0.6, ${HIGH.toFixed(2)}, q.y), ${BACK.toFixed(2)}); float k = pow(q.z, 0.6) * 0.97 + 0.01;
        vec3 p = mix(uHole, end, k), d = end - uHole; vec2 at = 0.5 + 0.5 * vec2(d.x, -d.y) / -d.z / ${WIDE.toFixed(3)};
        vC = seen(at, 4.0) * uOpen * min(6.0, 0.12 / (k * k)) * (0.14 + 0.2 * sin(uT * (0.7 + seed) + seed * 40.0));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); gl_PointSize = clamp(5.5 / gl_Position.w * length(modelMatrix[0].xyz), 1.0, 4.0);
      }`,
    fragmentShader: 'varying vec3 vC; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC * (1.0 - r * r), 1.0);\n #include <colorspace_fragment>\n }' }));
  dust.frustumCulled = false; dust.userData.noFit = true; root.add(dust);
  // on a block, seen from outside, two lines that cross in the hole: one from the sky and one from the town
  const lines = G.group(); root.add(lines);
  const rays = [[0.9, 0xbcd6ff], [2.75, 0xffc48a]].map(([y, colour]) => { const ray = beam(colour, 0), slope = (y - HY) / (FRONT - BACK); ray.aim([HX, HY - slope * 1.4, FRONT + 1.4], [HX * 0.2, y, BACK + 0.04]); ray.line.userData.noFit = true; lines.add(ray.line); return ray.line.material as THREE.LineBasicMaterial; });
  const flare = halo(0xeaf2ff, 0.3, [HX, HY, FRONT - 0.05], 0); root.add(flare);

  // ---------- what stands in it ----------
  // a table to draw at, its board tilted, with a sheet and a pencil, a stool and a bench along the wall
  const desk = G.group(), T: V3 = [1.27, 0, -0.95];
  desk.add(G.box(0.86, 0.025, 0.6, oak, [T[0], 0.86, T[2]], 0.004).rotateX(0.28), G.box(0.52, 0.002, 0.4, M.paper(), [T[0] - 0.05, 0.876, T[2]], 0).rotateX(0.28), G.box(0.86, 0.02, 0.02, dark, [T[0], 0.79, T[2] + 0.29], 0), G.rod([T[0] + 0.2, 0.86, T[2] + 0.1], [T[0] + 0.32, 0.875, T[2] - 0.02], 0.004, M.plastic(0xc9a23a), 6));
  for (const x of [-0.38, 0.38]) for (const z of [-0.24, 0.24]) desk.add(G.box(0.045, 0.82 - z * 0.25, 0.045, oakUp, [T[0] + x, (0.82 - z * 0.25) / 2, T[2] + z], 0));
  desk.add(G.box(0.76, 0.05, 0.03, dark, [T[0], 0.16, T[2] - 0.24], 0), G.box(0.42, 0.04, 1.9, oak, [LEFT + 0.24, 0.44, -0.4], 0.004), ...[-1.2, 0.4].map((z) => G.box(0.36, 0.42, 0.05, dark, [LEFT + 0.24, 0.21, z], 0)));
  root.add(fused(desk));
  // two black curtains in the doorway, one a little over the other's edge but for a hand's breadth
  const cloth = M.cloth(0x1d1b20), hang = (x0: number, x1: number, z: number) => { const g = new THREE.PlaneGeometry(x1 - x0, R.gateHigh - 0.03, 26, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.035 * Math.sin(p.getX(i) * 34) * (0.6 + 0.4 * (0.5 - p.getY(i) / R.gateHigh))); g.computeVertexNormals(); return new THREE.Mesh(g.translate((x0 + x1) / 2, R.gateHigh / 2 + 0.005, z), cloth); };
  const curtains = fused(hang(-0.65, -0.13, FRONT + 0.1), hang(0.11, 0.65, FRONT + 0.16), G.rod([-0.65, R.gateHigh - 0.03, FRONT + 0.13], [0.65, R.gateHigh - 0.03, FRONT + 0.13], 0.012, brass, 8)); root.add(curtains);
  // on a block the chamber has a frame of timber, since its walls are only there from inside
  const cage = G.group(), post = (a: V3, b: V3) => { const c = a.map((v, i) => (v + b[i]) / 2) as V3; cage.add(G.box(Math.abs(b[0] - a[0]) + 0.07, Math.abs(b[1] - a[1]) + 0.07, Math.abs(b[2] - a[2]) + 0.07, Math.abs(b[1] - a[1]) > 1 ? oakUp : oak, c, 0)); };
  for (const x of [LEFT, RIGHT]) { for (const z of [BACK, FRONT]) post([x, 0, z], [x, HIGH, z]); for (const y of [0, HIGH]) post([x, y, BACK], [x, y, FRONT]); }
  for (const z of [BACK, FRONT]) for (const y of [0, HIGH]) post([LEFT, y, z], [RIGHT, y, z]);
  const outside = fused(cage); root.add(outside);

  // ---------- the light in it ----------
  // the wall with the picture lights the rest: its left, its middle and its right, each with the colour of what is there. The fourth is the daylight at the curtain
  const lights: Lights = { uniforms: u, head: `${HOLE} uniform float uOpen; uniform vec3 uDoor;`, light: (i) => (i === 3 ? 'uDoor' : `seen(vec2(${[0.3, 0.55, 0.8][i]}, ${0.45}), 7.2) * uOpen`) };
  const third = W / 3, blocks: Block[] = [[0.84, 1.7, 0.78, 0.94, -1.25, -0.65], [LEFT, LEFT + 0.45, 0.4, 0.46, -1.35, 0.55], [-0.65, -0.13, 0, R.gateHigh, FRONT + 0.09, FRONT + 0.11], [0.11, 0.65, 0, R.gateHigh, FRONT + 0.15, FRONT + 0.17]];
  const light: Bake = { blocks, back: 0.05, fine: 5, from: [...[0, 1, 2].map((of) => ({ of, a: [LEFT + of * third, 0.9, BACK + 0.05] as V3, u: [third, 0, 0] as V3, v: [0, 2.1, 0] as V3, gain: 6 })), { of: 3, a: [R.gate / 2, 0.02, FRONT + 0.42], u: [-R.gate, 0, 0], v: [0, R.gateHigh - 0.04, 0] }] };
  const lit = roomLit(root, lights, light, [turret], [[LEFT + third / 2, 1.8, BACK], [0, 1.8, BACK], [RIGHT - third / 2, 1.8, BACK], [0, 1.2, FRONT + 0.4]], 16);
  // the picture does not end at the edges of the wall: it goes on over the floor, the roof and the sides, as dark as those are
  const hall = chamber(R, { walls: 'boards', wall: 0x5b5148, floor: 0x6b5641, ceiling: 0x47403a, laid: 'boards', more: 'if (vAt.z > -2.6) c += through(vAt, normalize(vN), max(uBlur, 2.5)) * vTint * uOpen;' }, lights, light);
  root.add(hall);

  const eye = new THREE.Vector3(), out = new THREE.PerspectiveCamera(2 * Math.atan(WIDE) * (180 / Math.PI), 1, 0.1, 1200), at = new THREE.Vector3(), to = new THREE.Vector3();
  let housed = false, wide = 1, beat = 0, drawn = -1, day = 1, inside = false, used = 0, last = 0;
  // after dark two shows are up over the town, each in a window that the hole looks out of: the picture in fire straight opposite, and the drones in the next one
  const fire = setPiece(), drones = overTown(), shows = [fire.group, drones.points].map((what, i) => outdoors(root, what, () => {
    const from = root.localToWorld(new THREE.Vector3(HX, HY, FRONT)), dir = root.localToWorld(new THREE.Vector3([-2.2, -6.6][i], HY, FRONT + 13)).sub(from);
    return { from, dir: Math.atan2(dir.x, -dir.z), far: [340, 760][i], sunk: [32, -2][i], high: 0 };
  }));
  const up = (on: boolean) => { fire.group.visible = drones.points.visible = on; };
  up(false);
  root.rotation.y = Math.PI;
  return walkIn({
    root, inDark: 'town', view: [34, 21],
    views: { inside: { at: [0.35, 1.6, 1.7], to: [0.05, 1.75, BACK], fov: 66, play: 0.12 }, hole: { at: [HX + 0.42, HY + 0.05, FRONT - 0.85], to: [HX, HY - 0.06, FRONT], fov: 40, play: 0.2 } },
    house: (on) => {
      housed = on; root.rotation.y = on ? 0 : Math.PI; hall.children[0].visible = !on; outside.visible = lines.visible = !on; curtains.visible = on;
      u.uReal.value = on ? 1 : 0; u.tPic.value = on ? view.texture : pic.tex; drawn = -1;
    },
    // what is in front of the hole is drawn from there, now and then: little of it moves
    before: (renderer, scene) => {
      if (!housed) return;
      // from the hall one sees a strip of it between the curtains: there it is enough that there is a picture, and that it is of the right time of day
      const turning = Math.abs(day - drawn) > 0.004;
      if (drawn >= 0 && ((!inside && !turning) || ++beat % (!inside ? 20 : turning ? 3 : few ? 40 : 12))) return;
      drawn = day; root.updateWorldMatrix(true, false);
      out.position.copy(root.localToWorld(at.set(HX, HY, FRONT + 0.45))); out.lookAt(root.localToWorld(to.set(HX, HY, FRONT + 5))); out.updateMatrixWorld();
      // the chamber itself is not in its picture, but the shows outside are
      const was = { t: renderer.getRenderTarget(), xr: renderer.xr.enabled, a: renderer.shadowMap.autoUpdate, v: root.children.map((c) => c.visible) }, over = root.children.map((c) => c === fire.group.parent || c === drones.points.parent);
      root.children.forEach((c, i) => { c.visible = over[i]; }); renderer.xr.enabled = false; renderer.shadowMap.autoUpdate = false;
      renderer.setRenderTarget(view); renderer.clear(); renderer.render(scene, out);
      renderer.setRenderTarget(was.t); renderer.xr.enabled = was.xr; renderer.shadowMap.autoUpdate = was.a; root.children.forEach((c, i) => { c.visible = was.v[i]; });
    },
    update: ({ t, lights: L, day: D, camera, view: from }) => {
      if (!painted && land) paint();
      day = housed ? D ?? 1 : L;
      up(housed && day < 0.98);
      if (fire.group.visible) { for (const s of shows) s.show(camera, 90); const dark = (1 - day) * ease((t - 4) / 2); fire.update(t, dark); drones.update(t, dark); }
      // the disc rests with the small hole over the opening, turns the lens into its place, rests there, and turns back
      // At night the lens turns into place and stays: through the small hole the lamps of the town are too faint to see
      const w = t % 18, turn = ease((w - 9) / 1.4) - ease((w - 16.6) / 1.4), night = ease(1 - day), k = Math.max(turn, night);
      disc.rotation.z = k * Math.PI;
      // the small hole leaves the opening early in the turn, and the lens comes over it late: between the two the chamber is shut.
      // The eye makes up for much of the difference between the two openings by day. By night it can not
      const hole = (1 - ease((turn - 0.1) / 0.06)) * (1 - night), glass = Math.max(ease((turn - 0.72) / 0.28), night), e = day * day * (3 - 2 * day);
      u.uL.value = e; u.uGain.value = 0.62 * hole + 1.02 * glass; u.uNight.value = 0.04 * hole + glass; u.uBlur.value = glass > 0 ? 2.6 * (1 - glass) * (1 - glass) + 0.35 : 2.6;
      root.updateWorldMatrix(true, false); root.worldToLocal(eye.copy(camera.position));
      inside = eye.x > LEFT && eye.x < RIGHT && eye.z > BACK && eye.z < FRONT + 0.1 && eye.y > 0 && eye.y < HIGH;
      // the eye needs a while in the dark before the picture stands out: the pupil opens, over some seconds
      const dt = Math.min(0.1, Math.max(0, t - last)); last = t; used = inside ? used + (1 - used) * (1 - Math.exp(-dt / 1.8)) : Math.max(0, used - dt * 2);
      const eyes = housed ? 0.22 + 0.78 * used : 1;
      u.uOpen.value = housed ? (0.55 * hole + 1.0 * glass) * eyes * (1.5 + 1.2 * (1 - day)) : hole + glass;
      wide = hole + glass; u.uT.value = t % 5000;
      // between the curtains a strip of the light of the hall
      u.uDoor.value.setRGB(0.95, 0.98, 1).multiplyScalar(housed ? (0.05 + 1.5 * day) * (1.1 - 0.4 * used) : 0);
      day_.color.setRGB(2.6 * e, 2.7 * e, 2.9 * e);
      const within = housed || from === 'inside' || from === 'hole';
      lit.place(); lit.hall.value = within ? 0 : 1; lit.own.value = 1; root.userData.within = within && !housed;
      if (!housed) { outside.visible = lines.visible = !within; }
      for (const ray of rays) ray.opacity = 0.75 * e * wide;
      // the opening itself, as a point of daylight in the dark wall: larger and brighter with the lens in it
      flare.material.opacity = (0.08 + 0.92 * e) * (0.4 * hole + 0.8 * glass); flare.scale.setScalar((0.16 + 0.2 * glass) * (housed || within ? 1.6 : 1));
    },
  }, 3, [1.02, 0.6], [-0.92, 0.9]);
}
