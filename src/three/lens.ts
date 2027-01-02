import { G, M, THREE, footprint, screen, type Built, type Env, type V3 } from './kit';
import type { PartName } from '../words';
import { craft, dress, fuse, type Craft } from './craft';
import { LENS } from './plinths';
import { framed, layInSight, lightPlates, partPlate, placed, plate } from './scale';

/**
 * The magnifying lens: a small thing at its real size, and a glass in which it is seen enlarged. There is one stand for
 * all of them, whatever the number on it says.
 *
 * The thing lies in the middle of the black top of the block, with the plate that says 1:1 at its side. Over it and a
 * little in front of it leans a deep steel hoop with the glass, held by two posts of square tube. It is tipped well back, as a reading lens
 * is for who looks down through it. The plinth is lower than the others, so that the visitor's eye is
 * 0.74 m above its top, some three metres away, and looks a little down on both. The ring hangs
 * as high on its rods as it takes to see the thing under its lower rim. So both are seen at once: how small it is, and how
 * it is made. The lens stands still and is made to be met from the front, where the visitor comes to stand.
 *
 * Whoever steps up goes through the glass (`approach`): it comes towards them and past them, the posts go down, and the
 * enlarged thing stands on the block by itself, to be turned and seen from all sides. Stepping back is the same the other
 * way round.
 *
 * What is in the glass is a picture of its own. The model is enlarged and stands on the same black, over the thing and in
 * line with the middle of the glass, where only the lens can see it (a layer of its own). It is drawn from where the
 * visitor's eye is, through the round of the glass, before the hall is. So it is as many times larger than the thing as the
 * number says, seen from as far away. The glass then bends that picture strongly, as a ball of glass does (BULGE), and
 * towards the rim it also goes out of focus and comes apart into colours. Past the thing
 * one sees what is far behind it, as a lens shows that: without any edges, light where the hall is light. The mirror in the
 * floor shows the same picture again.
 */
const GLASS = { r: 0.64, /** How far in front of the thing its middle is. */ z: 0.4, /** How far it is tipped back from upright. */ tip: (37 * Math.PI) / 180 };
/** Half the depth of the ring. */
const DEEP = 0.05;
/** Where the rods stand, to the side, and how high they are. */
const POST = { x: 0.755, high: 1.12 };
/** For how many seconds the glass comes towards whoever goes through it. Until then it is there to be looked at, with the small thing under it. */
const PASS = 0.95;
/** What only the lens sees. */
const LAYER = 3;

// ---------- the steel ----------

let shapes: { stand: THREE.BufferGeometry; ring: THREE.BufferGeometry; field: THREE.BufferGeometry; /** The same with a black card standing on it, for what is made of nothing but light. */ card: THREE.BufferGeometry } | undefined;
/** The black of the top of the block (room.ts). */
const black = () => new THREE.MeshStandardMaterial({ color: 0x2a2e32, roughness: 0.4, metalness: 0.55 });
/** What stands, what hangs on it, and the top of the block as the glass shows it: each one shape (craft.ts), made once for all the lenses there are. */
function made(): NonNullable<typeof shapes> {
  if (shapes) return shapes;
  // plain steel as it comes from the yard: a hoop of flat bar, two posts of square tube with holes to set the height, flat feet, hexagon bolts
  const T = Math.PI / 2, bare = (axis: number) => { const m = M.steel(axis); m.color.set(0x74797d); m.roughness = 0.58; m.metalness = 0.7; return m; }, along = bare(1), across = bare(0), hole = M.black(), dark = black(), r = GLASS.r;
  const one = (...parts: THREE.Object3D[]): THREE.BufferGeometry => { const g = G.group(...parts); fuse(g, [], false); const m = g.children.find((q) => ((q as THREE.Mesh).material as Craft | undefined)?.stuff) as THREE.Mesh<THREE.BufferGeometry, Craft>; m.material.dispose(); return m.geometry; };
  /** The head of a bolt, or with more sides a disc, lying on a face that looks to `to`. */
  const bolt = (rad: number, h: number, mat: THREE.Material, p: V3, to: 'x' | 'y' | 'z' = 'y', n = 6) => { const g = new THREE.CylinderGeometry(rad, rad, h, n).toNonIndexed(); if (n < 8) g.computeVertexNormals(); if (to === 'x') g.rotateZ(T); if (to === 'z') g.rotateX(T); const m = new THREE.Mesh(g, mat); m.position.set(...p); return m; };
  const stand: THREE.Object3D[] = [], ring: THREE.Object3D[] = [], TUBE = 0.045, IN = r - 0.006, OUT = r + 0.014;
  // the hoop: a flat bar bent round the glass, with sharp edges
  const hoop = [new THREE.CylinderGeometry(OUT, OUT, DEEP * 2, 72, 1, true), new THREE.RingGeometry(IN, OUT, 72, 1).rotateX(-T).translate(0, DEEP, 0), new THREE.RingGeometry(IN, OUT, 72, 1).rotateX(T).translate(0, -DEEP, 0)];
  const inside = new THREE.CylinderGeometry(IN, IN, DEEP * 2, 72, 1, true); inside.scale(-1, 1, 1); { const n = inside.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), 0, -n.getZ(i)); } hoop.push(inside);
  for (const g of hoop) ring.push(new THREE.Mesh(g.rotateX(T - GLASS.tip), across));
  for (const k of [-1, 1]) {
    const x = k * POST.x, foot = 0.15, under = k * (POST.x + TUBE / 2 - foot / 2); // the foot reaches inwards only: the block ends just outside the post
    stand.push(G.box(TUBE, POST.high, TUBE, along, [x, POST.high / 2, GLASS.z], 0.002), G.box(foot, 0.012, 0.15, across, [under, 0.006, GLASS.z], 0.001));
    for (const a of [0.07, 0.125]) for (const c of [-1, 1]) stand.push(bolt(0.0105, 0.009, across, [k * (POST.x + TUBE / 2 - a), 0.0165, GLASS.z + c * 0.05]));
    for (let y = 0.09; y < POST.high - 0.02; y += 0.06) stand.push(bolt(0.0075, 0.0012, hole, [x, y, GLASS.z + TUBE / 2 + 0.0004], 'z', 14));
    // a flat bar from the hoop to the post, bolted through both, and the washer and the bolt on the face of the post
    const from = OUT - 0.004, to = POST.x + TUBE / 2, z = TUBE / 2 + 0.005;
    ring.push(G.box(to - from, 0.07, 0.009, across, [k * (from + to) / 2, 0, z], 0.001), bolt(0.02, 0.003, along, [x, 0, z + 0.006], 'z', 20), bolt(0.014, 0.011, across, [x, 0, z + 0.013], 'z'),
      G.box(0.012, 0.07, 0.06, across, [k * (OUT + 0.005), 0, 0.004], 0.001));
  }
  // the black top as the glass shows it, with its far edge not too far behind the thing, and dark where the thing stands on it
  const top = (...more: THREE.Object3D[]) => {
    const geo = one(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.7, 24, 18).rotateX(-T).translate(0, 0, 0.35), dark), ...more), at = geo.attributes.position, col = geo.attributes.aCol;
    for (let i = 0; i < at.count; i++) { const shade = Math.exp(-(((Math.hypot(at.getX(i), at.getZ(i)) + at.getY(i)) / 0.36) ** 2)); for (const c of [0, 1, 2]) col.setComponent(i, c, col.getComponent(i, c) * (1 - 0.85 * shade)); col.setW(i, col.getW(i) + (1 - col.getW(i)) * shade); }
    return geo;
  };
  return (shapes = { stand: one(...stand), ring: one(...ring), field: top(), card: top(G.box(1.14, 0.86, 0.014, M.black(), [0, 0.43, -0.5], 0.004), ...[-1, 1].map((k) => G.box(0.05, 0.02, 0.2, M.black(), [k * 0.42, 0.01, -0.5], 0.003))) });
}
/** Resolves when the lens looks as it should, for whoever takes a picture of it. There is nothing to fetch. */
export const lensReady = (): Promise<void> => Promise.resolve();

// ---------- the glass ----------

/** What there is far behind a lens, for the glass itself and for the pictures of it (walk/stands.ts): as the screen shows it. `uL` is the daylight, `uRoom` whether it stands in the single room. */
export const BEYOND = /* glsl */ `
  // how much of a window there is at a place on the wall: panes a metre wide between dark bars. The hall has one every
  // 4.4 m, the single room has one in its east wall (plan.ts, room.ts)
  float window(vec2 q, float soft) {
    float along = uRoom > 0.5 ? q.x - 1.95 : mod(q.x, 4.4) - 2.2, half_ = uRoom > 0.5 ? 2.1 : 1.5;
    float bar = abs(fract((along + half_) + 0.5) - 0.5);
    return smoothstep(half_ + soft, half_ - soft, abs(along)) * smoothstep(-0.61 - soft, -0.61 + soft, q.y) * smoothstep(3.25 + soft, 3.25 - soft, q.y) * smoothstep(0.02, 0.02 + soft, bar + 0.4 * soft);
  }
  // what lies far behind the thing, seen along d: walls, floor and windows without any edges, since the lens is set for what is near
  vec3 beyond(vec3 at, vec3 d) {
    float wall = uRoom > 0.5 ? (d.z > 0.0 ? 8.5 : -1.5) : (d.z > 0.0 ? 6.3 : -6.3), far = min((wall - at.z) / (abs(d.z) < 0.05 ? 0.05 * sign(d.z + 1e-4) : d.z), 14.0);
    vec3 p = at + d * far;
    vec3 c = mix(vec3(0.075, 0.1, 0.155), vec3(0.79, 0.8, 0.79), uL) * mix(0.62, 1.0, smoothstep(-1.5, 0.1, p.y)) * mix(1.0, 0.86, smoothstep(3.0, 5.5, p.y));
    if (uRoom < 0.5 && d.z < 0.0) c = mix(c * 0.86, mix(vec3(0.15, 0.17, 0.27), vec3(0.93, 0.96, 0.98), uL), window(p.xy, 0.75));
    return c;
  }`;
/**
 * How strongly the glass bends its picture. What is seen at `r` from the middle, 1 being the rim, is what a flat pane would
 * show at r (a + b r²): the middle swells towards the visitor, straight lines bow outwards and everything is pressed
 * together at the rim, as in a ball of glass. It is meant to be too much to read a thing by: whoever wants to see it as it
 * is goes through the glass, to its other views. Past 1.12 there is no picture (ROOM).
 */
const BULGE = [0.68, 0.38] as const;
export const bulge = (r: number): number => BULGE[0] + BULGE[1] * r * r;
const BEND = /* glsl */ `
  uniform sampler2D tSeen; uniform float uL, uRoom; varying vec2 vP, vOff; varying vec3 vAt, vOut, vSide;
  const float ROOM = 1.12;
  vec4 seen(vec2 d, float b) { return texture2D(tSeen, 0.5 + 0.5 * d / ROOM, b); }
  ${BEYOND}
  // what is solid hides what is behind it, and so does light, as far as it is bright: otherwise a pale wall would drown it
  float hides(vec4 p) { return clamp(max(p.a, 1.15 * max(p.r, max(p.g, p.b))), 0.0, 1.0); }
  void main() {
    float r = length(vP), rim = smoothstep(0.88, 1.0, r);
    // where in the picture this ray ends (BULGE)
    float s = ${BULGE[0].toFixed(3)} + ${BULGE[1].toFixed(3)} * r * r;
    float apart = 0.02 * r * r + 0.03 * rim, blur = 1.2 * smoothstep(0.7, 1.0, r) + 2.0 * rim;
    vec2 d = vP * s;
    vec4 a = seen(d * (1.0 + apart) + vOff, blur), b = seen(d + vOff, blur), e = seen(d * (1.0 - apart) + vOff, blur);
    vec3 n = normalize(vOut), way = normalize(vAt - cameraPosition), back = reflect(way, n);
    vec3 c = vec3(a.r, b.g, e.b) + beyond(vAt, normalize(way - 0.3 * vSide)) * (1.0 - vec3(hides(a), hides(b), hides(e)));
    // clear at the middle. At its edge one looks through more and more of it, and glass is a little green
    c *= 1.0 - vec3(0.1, 0.05, 0.08) * r * r; c *= 1.0 - vec3(0.5, 0.42, 0.47) * smoothstep(0.93, 1.0, r);
    float day = 0.06 + 0.94 * uL, turned = 1.0 - abs(dot(way, n)), gives = 0.04 + 0.96 * turned * turned * turned * turned * turned;
    // the edge of so thick a glass is pale green, with fine bright and dark lines round it, brightest on the side away from the light
    vec2 to = vP / max(r, 1e-3); float lit = 0.5 + 0.5 * dot(to, normalize(vec2(-0.5, 0.85)));
    float body = smoothstep(0.952, 0.962, r); c = mix(c, vec3(0.2, 0.3, 0.25) * day * (0.55 + 0.75 * lit) * (0.8 + 0.35 * sin(r * 520.0)) + 0.35 * c, 0.75 * body);
    c += vec3(0.86, 1.0, 0.94) * day * 0.4 * lit * lit * smoothstep(0.012, 0.0, abs(r - 0.957));
    // what the front of the glass mirrors: the windows where they are, for whoever has them behind, and pale walls
    vec2 q = uRoom > 0.5 ? vec2(vAt.z + back.z * (-5.4 - vAt.x) / min(back.x, -1e-3), vAt.y + back.y * (-5.4 - vAt.x) / min(back.x, -1e-3)) : vec2(vAt.x + back.x * (-6.3 - vAt.z) / min(back.z, -1e-3), vAt.y + back.y * (-6.3 - vAt.z) / min(back.z, -1e-3));
    float there = uRoom > 0.5 ? smoothstep(-0.02, -0.12, back.x) : smoothstep(-0.02, -0.12, back.z);
    c += day * gives * (vec3(0.32) + vec3(2.0, 2.1, 2.2) * there * window(q, 0.3) * smoothstep(0.5, 0.85, r));
    gl_FragColor = vec4(c, 1.0);
  }`;
let dome: THREE.BufferGeometry | undefined;

export interface Under {
  /** Only this part of it has a size that somebody has published. The plaque on the stand names it, with how many times larger it is seen, and nothing beside the thing says 1:1. */
  part?: { name: PartName; times: number };
  /** It is a figure of light in the air, and pale in front of a pale wall: a black card stands behind it, as in a laboratory. */
  card?: boolean;
  /** How many metres one unit of the model really is. */
  unit: number;
  /** How many times larger than real it is seen. */
  times: number;
  /** The thing at its real size, in metres, standing at y = 0. */
  real: THREE.Object3D;
  /** The point of the model in the middle of the glass, in its own units. */
  centre: V3;
  /** Places to look from that belong to the real thing, not to what is in the glass. Already in metres. */
  near?: string[];
}

/** How high the figures stand on the plaque that says how many times larger. It stands in front of the lens and goes round with it, so that it always looks at who reads it. */
const SAID = 0.11;

/**
 * The thing at its real size, and today's model of it seen in the lens. The glass goes round the thing to face whoever
 * looks, so the piece can be turned and looked into from every side. From the piece's own places, which are closer than
 * the glass, the glass is gone and the enlarged model stands there by itself.
 */
export function under(b: Built, o: Under): Built {
  // what lies on the block is of the same stuff as its model
  let same = false; b.root.traverse((q) => { same ||= !!((q as THREE.Mesh).material as Craft | undefined)?.stuff; }); if (same) dress(o.real);
  const g = GLASS, k = o.unit * o.times, root = G.group(o.real), parts = made(), turning = G.group(), hangs = G.group();
  const cast = (geo: THREE.BufferGeometry) => { const m = new THREE.Mesh(geo, craft()); m.renderOrder = -0.5; m.userData.loose = true; return m; };
  const frame = cast(parts.ring), stand = cast(parts.stand);
  // the face of the glass that is towards the visitor. The other is never seen
  dome ??= (() => { const r = g.r * 1.004, R = 2.4 * r, pts: THREE.Vector2[] = []; for (let i = 7; i >= 0; i--) { const a = r * (i / 7); pts.push(new THREE.Vector2(a, Math.sqrt(R * R - a * a) - Math.sqrt(R * R - r * r))); } return new THREE.LatheGeometry(pts, 60).rotateX(Math.PI / 2); })();
  const u = { tSeen: { value: null as THREE.Texture | null }, uL: { value: 1 }, uRoom: { value: 0 } };
  const glass = new THREE.Mesh(dome, new THREE.ShaderMaterial({ uniforms: u, toneMapped: false, fragmentShader: BEND, vertexShader: `varying vec2 vP, vOff; varying vec3 vAt, vOut, vSide; void main() { vSide = mat3(modelMatrix) * vec3(position.xy, 0.0) / ${g.r.toFixed(3)}; vP = position.xy / ${g.r.toFixed(3)};
    // the glass bulges out of the plane that its picture is drawn for: where the line of sight through this point meets that plane
    vec3 e = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz); vOff = (e.xy - position.xy) * (-position.z / max(e.z - position.z, 0.05)) / ${g.r.toFixed(3)};
    vec4 at = modelMatrix * vec4(position, 1.0); vAt = at.xyz; vOut = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * at; }` }));
  glass.userData.noShadow = true;
  const named = o.part && partPlate(o.part.name, o.part.times, SAID, true), tag = o.part ? named?.mesh : plate(`×${o.times}`, SAID, true), own = o.part ? undefined : plate('1:1', 0.08, true);
  /** To the right, in front of the rod. A long word is made smaller to keep it on the top of the block. */
  const bare = tag && !named ? footprint(tag).getSize(new THREE.Vector3()).x : 0;
  const lay = () => {
    if (!tag) return;
    const w = named ? named.wide() : bare, s = Math.min(1, 0.46 / w);
    tag.scale.set(named ? w * s : s, s, s); tag.position.set(0.6 - (w * s) / 2, 0, 0.68);
    // for whoever has gone through the glass it lies where that one can read it, and it goes there meanwhile
    if (!met) return;
    if (met.w !== w) {
      // a long word beside a wide model: one stands a little further back
      const near = itself.zoom; for (const back of [1, 0.92, 0.85, 0.78]) { met.zoom = near * back; if (layInSight(tag, met.box, met, LENS)) break; }
      if (met.w < 0) itself.zoom = met.zoom!;
      met = { ...met, w, x: tag.position.x, z: tag.position.z, k: tag.scale.y / s }; tag.scale.set(named ? w * s : s, s, s); tag.position.set(0.6 - (w * s) / 2, 0, 0.68);
    }
    tag.scale.multiplyScalar(1 + (met.k - 1) * gone); tag.position.x += (met.x - tag.position.x) * gone; tag.position.z += (met.z - tag.position.z) * gone;
  };
  let met: (Pick<Built, 'view' | 'zoom' | 'aimLift' | 'narrow'> & { box: THREE.Box3; w: number; x: number; z: number; k: number }) | undefined, gone = 0;
  if (tag) { lay(); tag.userData.noShadow = true; turning.add(tag); }
  // the ring hangs on the rods, over the thing and in front of it
  glass.rotation.x = -g.tip; hangs.add(frame, glass); hangs.position.z = g.z;
  // the plate that says 1:1 at the side of the thing, where it does not get in the way of it from any side
  const lies = footprint(o.real), tall = Math.min(0.3, lies.max.y), wide = Math.max(...[lies.min.x, lies.max.x].flatMap((x) => [lies.min.z, lies.max.z].map((z) => Math.hypot(x, z))));
  // what lies flat would be hidden by the lower rim from where one stands: it lies further to the front
  const fore = tall < 0.02 ? 0.22 : 0; o.real.position.z += fore;
  if (own) { own.position.set(-Math.min(0.55, wide + 0.09), 0.001, 0.04 + fore); turning.add(own); }
  turning.add(stand, hangs); root.add(turning);

  // the model as the glass shows it: lit by the lamps of the hall, and seen by nothing but the lens
  const low = footprint(b.root).min.y, image = G.group(b.root), back = cast(o.card ? parts.card : parts.field), stands = (o.centre[1] - low) * k;
  b.root.name = 'In the glass'; b.root.scale.setScalar(k); b.root.position.set(-o.centre[0] * k, -o.centre[1] * k, -o.centre[2] * k);
  back.position.y = -stands - 0.001;
  // the shade under it is as wide as it is
  { const f = footprint(b.root).getSize(new THREE.Vector3()), w = THREE.MathUtils.clamp(Math.max(f.x, f.z) / 0.8, 0.8, 1.25); back.scale.set(w, 1, w); }
  image.userData.noFit = true; image.add(back); root.add(image);
  image.traverse((q) => { q.userData.noShadow = true; });
  // light that is added to what is behind it leaves no trace of its own in the picture of what is solid
  b.root.traverse((q) => { for (const m of [(q as THREE.Mesh).material ?? []].flat() as THREE.Material[]) if (m.blending === THREE.AdditiveBlending) Object.assign(m, { blending: THREE.CustomBlending, blendSrc: m.premultipliedAlpha ? THREE.OneFactor : THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }); });
  // by itself it stands on the block. Its places to look from are those of the model as it stands there
  image.position.y = stands; root.updateMatrixWorld(true);
  const views = placed(b.views, b.root), alone = footprint(b.root);
  image.position.y = 0.6; root.updateMatrixWorld(true);
  /** Show the model in the lens alone, or by itself without it. */
  const lensed = (on: boolean) => { image.visible = !on; back.visible = on; image.traverse((q) => { if (!(q as THREE.Light).isLight) q.layers.set(on ? LAYER : 0); }); };
  lensed(true);

  // ---- drawing what is in the glass ----
  let target: THREE.WebGLRenderTarget | undefined, due = true, beat = 0;
  const cam = new THREE.PerspectiveCamera(); cam.matrixAutoUpdate = false; cam.layers.set(LAYER);
  const eyeAt = new THREE.Vector3(), mid = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3();
  let lampsOf: THREE.Scene | undefined; const clear = new THREE.Color();
  glass.onBeforeRender = (renderer, scene, camera) => {
    // with the red and cyan glasses on, each eye looks through the glass from where it is, and sees the depth in it
    const apart = !!camera.userData.apart;
    if ((!due && !apart) || cam.userData.busy) return;
    due = false; if (apart) eyeAt.setFromMatrixPosition(camera.matrixWorld);
    if (!target) {
      // toned as the screen is, so that the code compiled for the screen serves here as well: the floor's mirror does the same (room.ts)
      const float = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'), size = matchMedia('(pointer: coarse)').matches ? 640 : 1280;
      target = new THREE.WebGLRenderTarget(size, size, { type: float ? THREE.HalfFloatType : THREE.UnsignedByteType, colorSpace: THREE.SRGBColorSpace, stencilBuffer: true, samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
      (target as unknown as { isXRRenderTarget: boolean }).isXRRenderTarget = true;
      u.tSeen.value = target.texture;
      glass.material.addEventListener('dispose', () => { target?.dispose(); target = undefined; });
    }
    // an eye where the visitor's is, that looks through the round of the glass and nowhere else
    glass.matrixWorld.extractBasis(X, Y, Z); const scale = X.length(); X.normalize(); Y.normalize(); Z.normalize();
    mid.setFromMatrixPosition(glass.matrixWorld); eyeAt.sub(mid);
    const deep = eyeAt.dot(Z); let ax = eyeAt.dot(X), ay = eyeAt.dot(Y);
    if (deep < 0.05) { eyeAt.add(mid); return; }
    eyeAt.add(mid);
    const near = Math.min(0.1, deep * 0.5), half = g.r * scale * 1.12, n = near / deep;
    cam.projectionMatrix.makePerspective((-half - ax) * n, (half - ax) * n, (half - ay) * n, (-half - ay) * n, near, 40); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.matrixWorld.makeBasis(X, Y, Z).setPosition(eyeAt); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    // the lamps have to be told that they shine here too. They come and go with the pieces, so they are looked for now and then
    if (lampsOf !== scene || beat++ % 5 === 0) scene.traverse((q) => { if ((q as THREE.Light).isLight) q.layers.enable(LAYER); });
    const was = { target: renderer.getRenderTarget(), xr: renderer.xr.enabled, shade: renderer.shadowMap.needsUpdate, auto: renderer.shadowMap.autoUpdate, back: scene.background, clear: renderer.getClearColor(clear).getHex(), alpha: renderer.getClearAlpha(), matrix: scene.matrixWorldAutoUpdate };
    cam.userData.busy = true; image.visible = true;
    renderer.xr.enabled = false; renderer.shadowMap.needsUpdate = renderer.shadowMap.autoUpdate = false; scene.background = null; scene.matrixWorldAutoUpdate = false;
    renderer.setClearColor(0, 0); renderer.setRenderTarget(target); renderer.clear(); renderer.render(scene, cam);
    renderer.setRenderTarget(was.target); renderer.setClearColor(was.clear, was.alpha);
    lampsOf = scene;
    // each eye of a headset has its own half of the picture, which is given back to it
    const part = (camera as THREE.PerspectiveCamera).viewport; if (part) renderer.state.viewport(part);
    renderer.xr.enabled = was.xr; renderer.shadowMap.needsUpdate = was.shade; renderer.shadowMap.autoUpdate = was.auto; scene.background = was.back; scene.matrixWorldAutoUpdate = was.matrix;
    image.visible = false; cam.userData.busy = false;
  };

  const eye = new THREE.Vector3(), way = new THREE.Vector3(), was = new THREE.Vector3(Infinity), NONE = new THREE.Quaternion();
  // As high as it takes to see the thing under the lowest part of the ring, for an eye where a visitor in the hall has it. What is
  // enlarged stands behind the middle of the glass for that eye, as far away as the thing itself. It leans a little towards it, as if
  // seen from higher up, so that one sees what it stands on
  const drop = g.r * Math.cos(g.tip) + DEEP * Math.sin(g.tip) + 0.016, ahead = g.z + g.r * Math.sin(g.tip), STANDS = new THREE.Vector3(0, 0.74, 3.2);
  const hung = new THREE.Vector3(0, THREE.MathUtils.clamp(tall + 0.035 + ahead * 0.2 + drop, 0.58, POST.high - 0.07), g.z);
  const seenAt = hung.clone().sub(STANDS).normalize().multiplyScalar(g.z).add(hung), leans = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.27), alone_ = new THREE.Vector3(0, stands, 0);
  hangs.position.copy(hung); image.position.copy(seenAt); image.quaternion.copy(leans);
  /** How far through the glass the visitor is, and whether they are on the way in. */
  let through = 0, going = false, held = 0, then = 0, told = 0, wait = 0;
  const update = (env: Env) => {
    b.update?.(env); if (named) { named.update(); lay(); } for (const p of [tag, own]) if (p) lightPlates([p], env.lights); u.uL.value = env.lights;
    // some places are close to the thing itself: there the lens is out of the way
    const aside = !!env.view && !o.near?.includes(env.view), close = !!env.view && !aside;
    // by the time of the piece, or by the clock on the wall while that stands still
    const now = performance.now(), dt = Math.max(0, Math.min(0.1, env.t - then), Math.min(0.1, (now - told) / 1000)); then = env.t; told = now;
    if (going && held > 0) held -= dt;
    else through = THREE.MathUtils.clamp(through + (going ? dt / PASS : -dt / 0.8), 0, 1);
    if (aside) through = 1; else if (close) through = 0;
    const e = THREE.MathUtils.smoothstep(through, 0, 1), past = e > 0.94;
    if (gone !== e) { gone = e; lay(); }
    if (past !== image.visible) lensed(!past);
    env.camera.getWorldPosition(eyeAt); root.worldToLocal(eye.copy(eyeAt));
    hangs.position.lerpVectors(hung, eye, e); stand.position.y = -POST.high * 1.1 * Math.min(1, e * 1.7);
    hangs.visible = stand.visible = !past && !close; o.real.visible = e < 0.3; if (own) own.visible = e < 0.3 && !close; if (tag) tag.visible = !close;
    image.position.lerpVectors(seenAt, alone_, e); image.quaternion.slerpQuaternions(leans, NONE, e);
    if (past || close) return;
    const single = !!(root.parent as THREE.Scene | null)?.isScene, flat = Math.hypot(eye.x, eye.z); u.uRoom.value = single ? 1 : 0;
    // The picture is drawn anew when the eye has moved, by less for one who is near, and for what moves in it every third time in front
    // of the visitor and now and then at the next blocks. From behind, and from the far end of the hall, nobody sees it move
    const moved = way.copy(eye).sub(was).length(), ahead_ = eye.z > 0.6;
    if (single || e > 0 || (ahead_ && (moved > flat * 0.012 || (--wait < 0 && flat < 9)))) { due = true; wait = flat < 5.2 && Math.abs(eye.x) < 2 ? 2 : 14; was.copy(eye); image.updateMatrixWorld(true); }
  };
  for (const id of o.near ?? []) if (views && b.views) { const s = b.views[id], on = (p: V3): V3 => [p[0], p[1], p[2] + fore]; views[id] = { ...s, at: s.room ? s.at : on(s.at), to: on(s.to) }; }
  // in front of it one sees the whole lens. Whoever has gone through the glass sees the enlarged one, and may come nearer and turn it
  const size = footprint(b.root).getSize(new THREE.Vector3()), whole = { view: [0, 7] as [number, number], zoom: 1.12, aimLift: 0.13, narrow: 1.28, nearest: undefined as number | undefined };
  const itself = { view: b.view, narrow: undefined, nearest: 0.3, ...framed(Math.max(size.x, size.z * 0.8), size.y, 0, 2.6) };
  const out: Built = { ...b, root, metres: true, update, views, ...whole };
  out.approach = (on, secs = 0.85) => { if (on && !going) { held = secs - PASS - 0.05; if (!secs) through = 1; } if (on && !met) { met = { ...itself, box: alone, w: -1, x: 0, z: 0, k: 1 }; lay(); } going = on; Object.assign(out, on ? itself : whole); };
  return out;
}

/**
 * A small thing whose model in the glass serves for the thing itself as well, a second time at its real size. There nobody
 * sees more of it than its shape and its colours. So all that stands still is one shape, with the colours in its corners: one
 * for what is lit, one for what shines and one for glass. Pictures and crowds of like things are shared with the model.
 * What is in `moving` moves as it does in the glass.
 */
export function underItself(b: Built, o: Omit<Under, 'real'> & { /** What the model shows larger than its machine would make it: this part, made so many times smaller round a point. */ less?: { of: THREE.Object3D; at: V3; by: number }; /** Its glass is a part of what it is, and is drawn in the thing as well. */ clear?: boolean }, moving: THREE.Object3D[] = []): Built {
  type Kind = 'lit' | 'shines' | 'glass';
  const lots: Record<Kind, THREE.BufferGeometry[]> = { lit: [], shines: [], glass: [] }, real = new THREE.Group(), goes: [THREE.Object3D, THREE.Object3D][] = [], many: [THREE.InstancedMesh, THREE.InstancedMesh][] = [];
  b.root.updateMatrixWorld(true);
  const inv = b.root.matrixWorld.clone().invert(), at = new THREE.Matrix4(), tint = new THREE.Color();
  /** A shape without anything but places, normals and colours. */
  const bare = (g0: THREE.BufferGeometry, c: THREE.Color, own: boolean): THREE.BufferGeometry => {
    const g = g0.index ? g0.toNonIndexed() : g0.clone(), n = g.attributes.position.count, was = own ? g.attributes.color : undefined, col = new Float32Array(n * 3);
    if (!g.attributes.normal) g.computeVertexNormals();
    for (let i = 0; i < n; i++) { col[i * 3] = c.r * (was ? was.getX(i) : 1); col[i * 3 + 1] = c.g * (was ? was.getY(i) : 1); col[i * 3 + 2] = c.b * (was ? was.getZ(i) : 1); }
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
    return g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  };
  const walk = (q: THREE.Object3D, into?: THREE.Object3D): void => {
    // one lamp is enough, and a halo is only there for what is large enough to be looked into
    if ((q as THREE.Light).isLight || (q as THREE.Sprite).isSprite || q.userData.noFit && !moving.includes(q) || !q.visible) return;
    if (o.less && q === o.less.of) { const g = new THREE.Group(), { at: c, by } = o.less; g.scale.setScalar(by); g.position.set(c[0] * (1 - by), c[1] * (1 - by), c[2] * (1 - by)); (into ?? real).add(g); into = g; }
    // points of light are shared as they are: they know how large they are drawn
    if ((q as THREE.Points).isPoints) { const p = q as THREE.Points, d = new THREE.Points(p.geometry, p.material); d.frustumCulled = p.frustumCulled; d.onBeforeRender = p.onBeforeRender; d.userData.noFit = d.userData.noShadow = true; if (moving.includes(q)) goes.push([q, d]); if (!into) { d.applyMatrix4(at.multiplyMatrices(inv, q.matrixWorld)); real.add(d); } else into.add(d); return; }
    if (moving.includes(q)) { const c = new THREE.Group(); c.position.copy(q.position); c.quaternion.copy(q.quaternion); c.scale.copy(q.scale); goes.push([q, c]); real.add(c); into = c; }
    const m = q as THREE.Mesh, mat = [m.material].flat()[0] as THREE.MeshStandardMaterial | undefined, crowd = q as THREE.InstancedMesh;
    if (m.isMesh && mat) {
      const clear = mat.transparent, picture = [m.material].flat().some((w) => (w as THREE.MeshStandardMaterial).map || (w as THREE.MeshStandardMaterial).emissiveMap), known = mat.isMeshStandardMaterial || (mat as unknown as THREE.MeshBasicMaterial).isMeshBasicMaterial;
      if (crowd.isInstancedMesh) {
        // light that is added to what is behind it counts as light, not as glass
        if (!clear || mat.blending === THREE.AdditiveBlending) {
          // a hundred things of the size of a pin's head need no more shape than a box
          const g = crowd.geometry; g.computeBoundingBox(); const size = g.boundingBox!.getSize(new THREE.Vector3()), mid = g.boundingBox!.getCenter(new THREE.Vector3());
          let shape = g;
          if ((g.index?.count ?? g.attributes.position.count) > 60) {
            shape = new THREE.BoxGeometry(size.x, size.y, size.z).translate(mid.x, mid.y, mid.z);
            for (const [name, a] of Object.entries(g.attributes)) if (!shape.attributes[name]) { const v = new Float32Array(24 * a.itemSize); for (let i = 0; i < v.length; i++) v[i] = a.getComponent(0, i % a.itemSize); shape.setAttribute(name, new THREE.BufferAttribute(v, a.itemSize)); }
          }
          const d = new THREE.InstancedMesh(shape, crowd.material, 1); d.instanceMatrix = crowd.instanceMatrix; d.instanceColor = crowd.instanceColor; d.frustumCulled = false; d.userData.noShadow = true;
          if (!into) { d.applyMatrix4(at.multiplyMatrices(inv, q.matrixWorld)); real.add(d); } else into.add(d);
          many.push([crowd, d]);
        }
      } else if ((picture || (mat as Craft).stuff) && !clear) {
        // a picture, and all that is drawn as one thing already (craft.ts), is the same shape here as in the glass
        const d = new THREE.Mesh(m.geometry, m.material); d.userData.noShadow = true;
        if (!into) { d.applyMatrix4(at.multiplyMatrices(inv, q.matrixWorld)); real.add(d); } else into.add(d);
      } else if (known && (!clear || (o.clear && !picture)) && mat.visible !== false) {
        const kind: Kind = clear ? 'glass' : mat.isMeshStandardMaterial && !mat.emissive.getHex() ? 'lit' : 'shines';
        tint.copy(mat.isMeshStandardMaterial && mat.emissive.getHex() ? mat.emissive : mat.color);
        const g = bare(m.geometry, tint, !!mat.vertexColors);
        if (!into) lots[kind].push(g.applyMatrix4(at.multiplyMatrices(inv, q.matrixWorld)));
        else into.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 })));
      }
    }
    for (const k of (q as THREE.LOD).isLOD ? [(q as THREE.LOD).levels[0].object] : q.children) walk(k, into);
  };
  walk(b.root);
  const stuff: Record<Kind, () => THREE.Material> = {
    lit: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.15 }), shines: () => new THREE.MeshBasicMaterial({ vertexColors: true }),
    glass: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.1, transparent: true, opacity: 0.22, depthWrite: false }),
  };
  for (const kind of ['lit', 'shines', 'glass'] as const) if (lots[kind].length) {
    const one = new THREE.Mesh(G.merge(lots[kind]), stuff[kind]()); lots[kind].forEach((g) => g.dispose());
    if (kind !== 'lit') one.userData.noShadow = true;
    real.add(one);
  }
  const box = footprint(real);
  real.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
  const small = G.group(G.group(real)); small.children[0].scale.setScalar(o.unit);
  const update = b.update;
  return under({ ...b, update: (env) => {
    update?.(env);
    for (const [q, d] of goes) { d.position.copy(q.position); d.quaternion.copy(q.quaternion); d.scale.copy(q.scale); }
    for (const [q, d] of many) { d.count = q.count; d.visible = q.visible || !!(q.parent as THREE.LOD | null)?.isLOD; d.instanceColor = q.instanceColor; }
  } }, { ...o, real: small });
}

/** A small flat screen at its real size, for a model that shows one spot of such a screen: what one would hold in the hand. */
export function littlePanel(w: number, h: number, look: 'grey' | 'rainbow' | 'cells'): THREE.Object3D {
  const s = screen(128, 96), c = s.ctx;
  if (look === 'cells') for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) { c.fillStyle = ['#3f6a45', '#b5543c', '#4a69a8', '#22271f'][(x * 7 + y * 5 + x * y) % 4]; c.fillRect(x * 16, y * 16, 16, 16); }
  else {
    const g = c.createLinearGradient(0, 0, 128, 0);
    (look === 'grey' ? ['#cfe6dd', '#7fb5a4', '#e8f5ef'] : ['#ff2b5a', '#ffb020', '#38d060', '#2f8cff', '#b040ff']).forEach((q, i, all) => g.addColorStop(i / (all.length - 1), q));
    c.fillStyle = g; c.fillRect(0, 0, 128, 96);
    if (look === 'grey') { c.fillStyle = '#2c5a50'; c.beginPath(); c.moveTo(0, 96); c.lineTo(38, 40); c.lineTo(62, 70); c.lineTo(92, 28); c.lineTo(128, 80); c.lineTo(128, 96); c.fill(); }
  }
  s.tex.needsUpdate = true;
  const t = Math.min(0.006, h * 0.08), rim = h * 0.06, lean = G.group(G.box(w + 2 * rim, h + 2 * rim, t, M.dark(), [0, h / 2 + rim, 0], 0), G.plane(w, h, look === 'cells' ? M.printed(s, 0.4) : M.lit(s, 0.9), [0, h / 2 + rim, t / 2 + 0.0003]));
  lean.rotation.x = -0.16; lean.position.y = 0.002;
  return G.group(lean, G.box(w * 0.5, h * 0.05, h * 0.4, M.dark(), [0, h * 0.025, -h * 0.08], 0));
}
