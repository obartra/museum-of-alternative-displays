import { G, M, THREE, footprint, pace, screen, type Built, type Env, type V3 } from './kit';
import type { PartName } from '../words';
import { craft, dress, fuse, type Craft } from './craft';
import { lightPlates, partPlate, placed, plate } from './scale';

/**
 * The magnifying lens: a small thing at its real size, and a glass in which it is seen enlarged. There is one stand for
 * all of them, whatever the number on it says.
 *
 * The visitor's eye is only 0.43 m above the top of the block and 3.3 to 4.9 m away. From there a flat top is seen almost
 * edge on, and no glass that stands on it can lie on the line from the eye to a thing that lies on it. So the thing lies on
 * a black table of its own, which leans towards the visitor between two brass posts. On the knobs of the same posts hang
 * two arms with the ring. They swing about the thing, so whatever height the eye is at, the glass is square to the line of
 * sight and the thing is behind the middle of it.
 *
 * What is in the glass is a picture of its own. The model is enlarged about the point where the thing lies, on the same
 * black, where only the lens can see it (a layer of its own), and is drawn from where the visitor's eye is, through the
 * round of the glass, before the hall is. So it is as many times larger than the thing as the number says, seen from the
 * same place. The glass then bends that picture as a thick lens does: hardly at the middle, more towards the edge, and very
 * much at the rim, where it also goes out of focus and comes apart into colours. The mirror in the floor shows the same
 * picture again.
 *
 * The ring is slim and plain, as on the magnifiers of a laboratory: a wide frame with ornaments makes a mirror of it.
 */
const GLASS = { r: 0.56, /** How high the thing lies, and how far in front of it the glass hangs. */ y: 0.78, far: 0.88 };
/** How far from the middle the posts stand. */
const POST = 0.8;
/** The black desk: its radius, and how far its top leans. */
const DESK = { r: 0.64, lean: (22 * Math.PI) / 180 };
/** What only the lens sees. */
const LAYER = 3;

// ---------- the brass ----------

let shapes: { stand: THREE.BufferGeometry; ring: THREE.BufferGeometry; field: THREE.BufferGeometry } | undefined;
/** The black of the table, which is that of the top of the block (room.ts). */
const black = () => new THREE.MeshStandardMaterial({ color: 0x2a2e32, roughness: 0.4, metalness: 0.55 });
/** What stands, what swings, and the table as the glass shows it: each one shape (craft.ts), made once for all the lenses there are. */
function made(): NonNullable<typeof shapes> {
  if (shapes) return shapes;
  const T = Math.PI / 2, bright = M.brass(), along = M.brass(1), across = M.brass(0), y = GLASS.y, dark = black();
  const one = (...parts: THREE.Object3D[]): THREE.BufferGeometry => { const g = G.group(...parts); fuse(g, [], false); const m = g.children.find((q) => ((q as THREE.Mesh).material as Craft | undefined)?.stuff) as THREE.Mesh<THREE.BufferGeometry, Craft>; m.material.dispose(); return m.geometry; };
  const pin = (rad: number, h: number, mat: THREE.Material, p: V3, n: number) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, n), mat); m.position.set(...p); return m; };
  const stand: THREE.Object3D[] = [new THREE.Mesh(new THREE.RingGeometry(POST - 0.006, POST + 0.006, 64).rotateX(-T).translate(0, 0.0015, 0), bright)];
  for (const k of [-1, 1]) {
    // a turned post on a wide foot, and at its top a block with the axle through it and a milled head outside
    stand.push(G.lathe([[0, 0], [0.085, 0], [0.085, 0.01], [0.078, 0.016], [0.05, 0.021], [0.032, 0.034], [0.026, 0.05], [0.03, 0.056], [0.03, 0.066], [0.019, 0.074], [0.0165, 0.09], [0.0145, y - 0.075], [0.022, y - 0.068], [0.022, y - 0.058], [0.0145, y - 0.052], [0.0145, y - 0.03]], along, 16).translateX(k * POST),
      G.box(0.05, 0.066, 0.05, bright, [k * POST, y, 0], 0.006), pin(0.03, 0.022, across, [k * (POST + 0.044), y, 0], 28).rotateZ(T), pin(0.012, 0.03, across, [k * (POST + 0.03), y, 0], 14).rotateZ(T));
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; stand.push(G.box(0.02, 0.005, 0.004, across, [k * (POST + 0.044), y + 0.03 * Math.cos(a), 0.03 * Math.sin(a)], 0)); }
  }
  // the desk between them: a black drum cut off at a slant, on a brass foot, with a brass band round the edge of its top
  const slant = (g: THREE.BufferGeometry, over: number) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > over) p.setY(i, p.getY(i) - p.getZ(i) * Math.tan(DESK.lean)); return g; };
  const drum = slant(new THREE.CylinderGeometry(DESK.r, DESK.r, y - 0.022, 50, 1, true).translate(0, y / 2 + 0.011, 0), y - 0.01), top = slant(new THREE.CircleGeometry(DESK.r, 50).rotateX(-T).translate(0, y, 0), 0); top.computeVertexNormals();
  const band = new THREE.LatheGeometry([[DESK.r - 0.012, 0.0005], [DESK.r - 0.012, 0.002], [DESK.r + 0.006, 0.002], [DESK.r + 0.006, -0.014], [DESK.r, -0.014]].map(([a, b]) => new THREE.Vector2(a, y + b)).reverse(), 50);
  stand.push(new THREE.Mesh(drum, dark), new THREE.Mesh(top, dark), new THREE.Mesh(slant(band, 0), bright), G.lathe([[DESK.r - 0.02, 0.022], [DESK.r + 0.012, 0.022], [DESK.r + 0.012, 0.004], [DESK.r - 0.02, 0.004]], bright, 50));
  // the ring: a slim band with a rolled edge on both sides, that holds the glass between them. Two pins, and the arms that carry it
  const r = GLASS.r, rim = G.lathe([[r - 0.005, -0.026], [r + 0.001, -0.031], [r + 0.009, -0.031], [r + 0.014, -0.025], [r + 0.01, -0.018], [r + 0.01, 0.018], [r + 0.014, 0.025], [r + 0.009, 0.031], [r + 0.001, 0.031], [r - 0.005, 0.026], [r - 0.002, 0.01], [r - 0.002, -0.01], [r - 0.005, -0.026]], bright, 64).rotateX(T);
  rim.position.z = GLASS.far;
  const ring: THREE.Object3D[] = [rim];
  for (const k of [-1, 1]) {
    const from: V3 = [k * (POST - 0.032), 0, 0], to: V3 = [k * (r + 0.05), 0, GLASS.far], way = new THREE.Vector3(...to).sub(new THREE.Vector3(...from)), arm = G.box(0.015, 0.034, way.length() + 0.03, M.brass(2), undefined, 0.004);
    arm.position.set((from[0] + to[0]) / 2, 0, (from[2] + to[2]) / 2); arm.rotation.y = Math.atan2(way.x, way.z);
    ring.push(arm, G.box(0.026, 0.056, 0.075, bright, [k * (POST - 0.034), 0, 0.012], 0.006), pin(0.013, 0.012, across, [k * (POST - 0.052), 0, 0.03], 16).rotateZ(T), pin(0.012, 0.05, across, [k * (r + 0.03), 0, GLASS.far], 14).rotateZ(T), G.box(0.024, 0.052, 0.044, bright, [k * (r + 0.05), 0, GLASS.far - 0.004], 0.005), pin(0.024, 0.014, across, [k * (r + 0.071), 0, GLASS.far], 24).rotateZ(T));
  }
  return (shapes = { stand: one(...stand), ring: one(...ring), field: one(new THREE.Mesh(new THREE.CircleGeometry(14, 40).rotateX(-T), dark)) });
}
/** Resolves when the lens looks as it should, for whoever takes a picture of it. There is nothing to fetch. */
export const lensReady = (): Promise<void> => Promise.resolve();

// ---------- the glass ----------

const BEND = /* glsl */ `
  uniform sampler2D tSeen; uniform float uL, uRoom, uOn; varying vec2 vP; varying vec3 vAt, vOut;
  const float ROOM = 1.12;
  vec3 seen(vec2 d, float b) { return texture2D(tSeen, 0.5 + 0.5 * d / ROOM, b).rgb; }
  // how much of a window there is at a place on the wall: panes a metre wide between dark bars. The hall has one every
  // 4.4 m, the single room has one in its east wall (plan.ts, room.ts)
  float window(vec2 q, float soft) {
    float along = uRoom > 0.5 ? q.x - 1.95 : mod(q.x, 4.4) - 2.2, half_ = uRoom > 0.5 ? 2.1 : 1.5;
    float bar = abs(fract((along + half_) + 0.5) - 0.5);
    return smoothstep(half_ + soft, half_ - soft, abs(along)) * smoothstep(-0.61 - soft, -0.61 + soft, q.y) * smoothstep(3.25 + soft, 3.25 - soft, q.y) * smoothstep(0.02, 0.02 + soft, bar + 0.4 * soft);
  }
  void main() {
    float r = length(vP), rim = smoothstep(0.88, 1.0, r);
    // where in the picture this ray ends: at the middle just where it is, and nearer the middle towards the edge
    float s = 1.0 - 0.07 * r * r - 0.42 * rim * rim;
    float apart = 0.003 * r * r + 0.045 * rim, blur = 1.2 * smoothstep(0.7, 1.0, r) + 2.0 * rim;
    vec2 d = vP * s;
    vec3 c = vec3(seen(d * (1.0 + apart), blur).r, seen(d, blur).g, seen(d * (1.0 - apart), blur).b);
    // clear at the middle. At its edge one looks through more and more of it, and glass is a little green
    c *= 1.0 - vec3(0.1, 0.05, 0.08) * r * r; c *= 1.0 - vec3(0.5, 0.42, 0.47) * smoothstep(0.93, 1.0, r);
    vec3 n = normalize(vOut), way = normalize(vAt - cameraPosition), back = reflect(way, n);
    float day = 0.06 + 0.94 * uL, turned = 1.0 - abs(dot(way, n)), gives = 0.04 + 0.96 * turned * turned * turned * turned * turned;
    // the edge of so thick a glass is pale green, with fine bright and dark lines round it, brightest on the side away from the light
    vec2 to = vP / max(r, 1e-3); float lit = 0.5 + 0.5 * dot(to, normalize(vec2(-0.5, 0.85)));
    float body = smoothstep(0.952, 0.962, r); c = mix(c, vec3(0.2, 0.3, 0.25) * day * (0.55 + 0.75 * lit) * (0.8 + 0.35 * sin(r * 520.0)) + 0.35 * c, 0.75 * body);
    c += vec3(0.86, 1.0, 0.94) * day * 0.4 * lit * lit * smoothstep(0.012, 0.0, abs(r - 0.957));
    // what the front of the glass mirrors: the windows where they are, for whoever has them behind, and pale walls
    vec2 q = uRoom > 0.5 ? vec2(vAt.z + back.z * (-5.4 - vAt.x) / min(back.x, -1e-3), vAt.y + back.y * (-5.4 - vAt.x) / min(back.x, -1e-3)) : vec2(vAt.x + back.x * (-6.3 - vAt.z) / min(back.z, -1e-3), vAt.y + back.y * (-6.3 - vAt.z) / min(back.z, -1e-3));
    float there = uRoom > 0.5 ? smoothstep(-0.02, -0.12, back.x) : smoothstep(-0.02, -0.12, back.z);
    c += day * gives * (vec3(0.32) + vec3(2.0, 2.1, 2.2) * there * window(q, 0.3) * smoothstep(0.5, 0.85, r));
    // swung up, it is a clear pane with nothing behind it to show: only its edge and what it mirrors are seen
    float shine = smoothstep(0.1, 0.0, abs(length(vP - vec2(0.1, -0.16)) - 0.9)) * lit * lit * step(r, 0.95);
    vec3 pane = (vec3(0.62, 0.76, 0.7) + 0.6 * shine) * day;
    gl_FragColor = vec4(mix(mix(pane, c, body), c, uOn), mix(min(0.13 + 0.5 * shine + 0.6 * body, 0.9), 1.0, uOn));
  }`;
let dome: THREE.BufferGeometry | undefined;

export interface Under {
  /** Only this part of it has a size that somebody has published. The plaque on the stand names it, with how many times larger it is seen, and nothing beside the thing says 1:1. */
  part?: { name: PartName; times: number };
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

/** How far the arms are swung up when nobody looks, and the lowest they go: there the ring is a finger above the top of the block. */
const UP = 0.95, LOW = -Math.asin((GLASS.y - GLASS.r - 0.05) / GLASS.far);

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
  const g = GLASS, k = o.unit * o.times, root = G.group(), parts = made(), turning = G.group(), tilting = G.group(), leaning = G.group(), lies = G.group(o.real);
  const cast = (geo: THREE.BufferGeometry) => { const m = new THREE.Mesh(geo, craft()); m.renderOrder = -0.5; m.userData.loose = true; return m; };
  const frame = cast(parts.ring), stand = cast(parts.stand);
  // the face of the glass that is towards the visitor. The other is never seen
  dome ??= (() => { const r = g.r * 1.012, R = 2.4 * r, pts: THREE.Vector2[] = []; for (let i = 7; i >= 0; i--) { const a = r * (i / 7); pts.push(new THREE.Vector2(a, Math.sqrt(R * R - a * a) - Math.sqrt(R * R - r * r))); } return new THREE.LatheGeometry(pts, 60).rotateX(Math.PI / 2); })();
  const u = { tSeen: { value: null as THREE.Texture | null }, uL: { value: 1 }, uRoom: { value: 0 }, uOn: { value: 1 } };
  const glass = new THREE.Mesh(dome, new THREE.ShaderMaterial({ uniforms: u, toneMapped: false, transparent: true, fragmentShader: BEND, vertexShader: `varying vec2 vP; varying vec3 vAt, vOut; void main() { vP = position.xy / ${g.r.toFixed(3)}; vec4 at = modelMatrix * vec4(position, 1.0); vAt = at.xyz; vOut = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * at; }` }));
  glass.userData.noShadow = true;
  const named = o.part && partPlate(o.part.name, o.part.times, SAID, true), tag = o.part ? named?.mesh : plate(`×${o.times}`, SAID, true), own = o.part ? undefined : plate('1:1', 0.045, true);
  /** In front of the ring, to the right, where the ring has left the top of the block. A long word is made smaller to keep it there. */
  const lay = () => { if (!tag) return; const w = named ? named.wide() : footprint(tag).getSize(new THREE.Vector3()).x, s = Math.min(1, 0.46 / w); tag.scale.set(named ? w * s : s, s, s); tag.position.set(0.5 - (w * s) / 2, 0, 0.87); };
  if (tag) { lay(); tag.userData.noShadow = true; turning.add(tag); }
  // the arms swing about the thing, and the ring hangs at their end
  tilting.position.set(0, g.y, 0); glass.position.z = g.far; tilting.add(frame, glass);
  // the thing lies on the table where the axle passes under it, with the plate that says so at its side
  leaning.position.set(0, g.y, 0); leaning.rotation.x = DESK.lean;
  leaning.add(lies);
  if (own) { const b_ = footprint(o.real); own.position.set(-Math.min(0.5, Math.max(...[b_.min.x, b_.max.x].flatMap((x) => [b_.min.z, b_.max.z].map((z) => Math.hypot(x, z)))) + 0.075), 0.001, 0.03); leaning.add(own); }
  turning.add(stand, tilting, leaning); root.add(turning);

  // the model as the glass shows it: lit by the lamps of the hall, and seen by nothing but the lens
  const low = footprint(b.root).min.y, image = G.group(b.root), back = cast(parts.field), stands = (o.centre[1] - low) * k;
  b.root.name = 'In the glass'; b.root.scale.setScalar(k); b.root.position.set(-o.centre[0] * k, -o.centre[1] * k, -o.centre[2] * k);
  back.position.y = -stands - 0.001;
  image.userData.noFit = true; image.add(back); root.add(image);
  image.traverse((q) => { q.userData.noShadow = true; });
  // by itself it stands on the block. Its places to look from are those of the model as it stands there
  image.position.y = stands; root.updateMatrixWorld(true);
  const views = placed(b.views, b.root);
  image.position.y = g.y; root.updateMatrixWorld(true);
  /** Show the model in the lens alone, or by itself without it. */
  const lensed = (on: boolean) => { image.visible = !on; back.visible = on; image.traverse((q) => { if (!(q as THREE.Light).isLight) q.layers.set(on ? LAYER : 0); }); };
  lensed(true);

  // ---- drawing what is in the glass ----
  let target: THREE.WebGLRenderTarget | undefined, due = true, beat = 0;
  const cam = new THREE.PerspectiveCamera(); cam.matrixAutoUpdate = false; cam.layers.set(LAYER);
  const eyeAt = new THREE.Vector3(), mid = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3();
  let lampsOf: THREE.Scene | undefined;
  glass.onBeforeRender = (renderer, scene, camera) => {
    // with the red and cyan glasses on, each eye looks through the glass from where it is, and sees the depth in it
    const apart = !!camera.userData.apart;
    if ((!due && !apart) || cam.userData.busy) return;
    due = false; if (apart) eyeAt.setFromMatrixPosition(camera.matrixWorld);
    if (!target) {
      // toned as the screen is, so that the code compiled for the screen serves here as well: the floor's mirror does the same (room.ts)
      const float = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'), size = matchMedia('(pointer: coarse)').matches ? 512 : 1024;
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
    const was = { target: renderer.getRenderTarget(), xr: renderer.xr.enabled, shade: renderer.shadowMap.needsUpdate, auto: renderer.shadowMap.autoUpdate, back: scene.background, matrix: scene.matrixWorldAutoUpdate };
    cam.userData.busy = true; image.visible = true;
    renderer.xr.enabled = false; renderer.shadowMap.needsUpdate = renderer.shadowMap.autoUpdate = false; scene.background = null; scene.matrixWorldAutoUpdate = false;
    renderer.setRenderTarget(target); renderer.clear(); renderer.render(scene, cam);
    renderer.setRenderTarget(was.target);
    lampsOf = scene;
    // each eye of a headset has its own half of the picture, which is given back to it
    const part = (camera as THREE.PerspectiveCamera).viewport; if (part) renderer.state.viewport(part);
    renderer.xr.enabled = was.xr; renderer.shadowMap.needsUpdate = was.shade; renderer.shadowMap.autoUpdate = was.auto; scene.background = was.back; scene.matrixWorldAutoUpdate = was.matrix;
    image.visible = false; cam.userData.busy = false;
  };

  const eye = new THREE.Vector3(), axis = new THREE.Vector3(), q0 = new THREE.Quaternion(), lean = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), DESK.lean), ease = pace();
  let yaw = 0, tilt = 0, first = true, met0 = false, wasAside = false, wait = 0;
  const drawnFrom = new THREE.Vector3(Infinity);
  const update = (env: Env) => {
    ease.at(env.t);
    b.update?.(env); if (named) { named.update(); lay(); } for (const p of [tag, own]) if (p) lightPlates([p], env.lights); u.uL.value = env.lights;
    const aside = !!env.view && !o.near?.includes(env.view);
    // some places are close to the thing itself: there the desk stands still and the ring is out of the way
    const close = !!env.view && !aside;
    if (aside !== wasAside) { wasAside = aside; lensed(!aside); turning.visible = !aside; }
    if (aside) { image.position.set(0, stands, 0); image.quaternion.identity(); return; }
    // someone further off than the next block sees the glass from round its side, as it stands. For who is near it comes round,
    // and it takes its time: whoever walks about the piece sees the thing itself beside the glass
    env.camera.getWorldPosition(eyeAt); root.worldToLocal(eye.copy(eyeAt)); eye.y -= g.y;
    const flat = Math.hypot(eye.x, eye.z), alone = !!(root.parent as THREE.Scene | null)?.isScene, near = alone || flat < 7.8;
    const wantYaw = near && !close ? Math.atan2(eye.x, eye.z) : 0, s = first ? 1 : ease.k(0.16);
    // whoever only passes finds the ring swung up out of the way, and sees how small the thing is. For who stands before it, or has
    // stepped up to it, it comes down. An eye above the thing is that of someone who has stepped up
    env.camera.getWorldDirection(axis); const ahead = Math.hypot(axis.x, axis.z) || 1; root.getWorldPosition(mid);
    const met = !close && (alone || (near && ((mid.x - eyeAt.x) * axis.x + (mid.z - eyeAt.z) * axis.z) / (ahead * Math.hypot(mid.x - eyeAt.x, mid.z - eyeAt.z)) > 0.93 && (met0 || eye.y > 0.05 || (flat < 5.3 && Math.abs(Math.atan2(eye.x, eye.z)) < 0.4)))), wantTilt = met ? THREE.MathUtils.clamp(Math.atan2(eye.y, flat), LOW, 1.36) : UP;
    met0 = met;
    let d = wantYaw - yaw; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI;
    yaw += d * (first || close ? 1 : met ? s : ease.k(0.07)); tilt += (wantTilt - tilt) * (first || close ? 1 : met && Math.abs(wantTilt - tilt) < 0.35 ? s : ease.k(0.07)); first = false;
    // how squarely one looks through it
    u.uOn.value = 1 - THREE.MathUtils.smoothstep(tilt - Math.atan2(eye.y, flat), 0.2, 0.5);
    turning.rotation.y = yaw; tilting.rotation.x = -tilt; u.uRoom.value = alone ? 1 : 0;
    // the table turns with the glass, and the thing on it does not: what one sees of it is what the lens shows
    lies.rotation.y = -yaw;
    // enlarged about its own middle, on the same slope
    image.quaternion.setFromAxisAngle(axis.set(0, 1, 0), yaw).multiply(lean).multiply(q0.setFromAxisAngle(axis, -yaw));
    image.position.set(0, g.y, 0);
    // there may be several of them in a hall. The one in front of the visitor is drawn anew every time, the next ones every third, and those at the
    // other end, which nobody sees move, now and then and when the visitor has gone some way
    if (!u.uOn.value) return;
    if (alone || flat < 3.8 || --wait < 0 || drawnFrom.distanceToSquared(eyeAt) > 0.25) { due = true; wait = near ? 2 : 12; drawnFrom.copy(eyeAt); image.updateMatrixWorld(true); }
  };
  for (const id of o.near ?? []) if (views && b.views) { const v = b.views[id], on = (p: V3): V3 => new THREE.Vector3(...p).applyQuaternion(lean).add(new THREE.Vector3(0, g.y, 0)).toArray(); views[id] = { ...v, at: on(v.at), to: on(v.to) }; }
  return { ...b, root, metres: true, update, views, zoom: 1.2, aimLift: 0.26, narrow: 1.28 };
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
