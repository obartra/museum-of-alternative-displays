import { G, M, THREE, footprint, pace, screen, type Built, type Env, type V3 } from './kit';
import type { PartName } from '../words';
import { dress, type Craft } from './craft';
import { lightPlates, partPlate, placed, plate } from './scale';

/**
 * The magnifying lens: a small thing at its real size on the block, and over it a lens on two posts in which it is seen
 * enlarged. There is one lens for all of them, whatever the number on its rim says.
 *
 * What is in the glass is a picture of its own. The enlarged model stands behind the glass where only the lens can see it
 * (a layer of its own), and is drawn from where the visitor's eye is, through the round of the glass, before the hall is.
 * The glass then bends that picture as a thick lens does: a little more towards its edge, and very much at the rim, where
 * it also goes out of focus and comes apart into colours. The mirror in the floor shows the same picture again.
 *
 * The ring and the posts were made in Meshy and are in public/parts: lens.bin holds their shapes and three pictures their
 * brass. Until they have come, or where they do not, plain turned ones of the same size stand there.
 */
const GLASS = { r: 0.7, y: 0.98, z: 0.06 };
/** The ring as it was made: how large it is drawn, so that its opening is the glass. And where the posts stand, and how tall. */
const RING = GLASS.r / 0.3585, POST = { x: 0.95, k: 1.045 };
/** What only the lens sees. */
const LAYER = 3;

// ---------- the brass ----------

interface Kit { ring: THREE.BufferGeometry; stand: THREE.BufferGeometry; here: THREE.BufferGeometry; maps: { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture }; ready: Promise<void> }
let kit: Kit | undefined;
/** A place on the picture of the brass that is plain, for the parts that were not made with it. */
const PLAIN: [number, number] = [0.72, 0.5];
const plain = (g: THREE.BufferGeometry): THREE.BufferGeometry => { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, ...PLAIN); return g.index ? g.toNonIndexed() : g; };
const track = (): THREE.BufferGeometry => plain(new THREE.RingGeometry(POST.x - 0.012, POST.x + 0.012, 96).rotateX(-Math.PI / 2).translate(0, 0.0015, 0));
/** Put another shape into one that is already in use. */
function become(g: THREE.BufferGeometry, by: THREE.BufferGeometry): void {
  g.dispose(); g.setIndex(by.index);
  for (const name of Object.keys(g.attributes)) g.deleteAttribute(name);
  for (const name of ['position', 'normal', 'uv']) g.setAttribute(name, by.attributes[name]);
  g.computeBoundingBox(); g.computeBoundingSphere();
}
/** The two parts out of their file: for each how many corners and how large, and then places, normals, places on the picture, and triangles. */
function unpack(buf: ArrayBuffer): THREE.BufferGeometry[] {
  const d = new DataView(buf), out: THREE.BufferGeometry[] = [];
  if (d.getUint32(0) !== 0x4c454e53) throw new Error('not the file of the lens');
  for (let at = 4; at < buf.byteLength;) {
    const n = d.getUint32(at, true), m = d.getUint32(at + 4, true), size = d.getFloat32(at + 8, true); at += 12;
    const p = new Int16Array(buf, at, n * 4); at += n * 8; const q = new Int8Array(buf, at, n * 4); at += n * 4; const t = new Uint16Array(buf, at, n * 2); at += n * 4;
    const f = new Uint16Array(buf, at, m); at += Math.ceil(m / 2) * 4;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { pos[i * 3 + k] = (p[i * 4 + k] / 32767) * size; nor[i * 3 + k] = q[i * 4 + k] / 127; } uv[i * 2] = t[i * 2] / 65535; uv[i * 2 + 1] = t[i * 2 + 1] / 65535; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    out.push(g.setIndex(new THREE.BufferAttribute(f, 1)));
  }
  return out;
}
/** Two posts, one turned round to face the other, on the ring in the top of the stand along which they go. */
const pair = (post: THREE.BufferGeometry): THREE.BufferGeometry => {
  const one = post.clone().scale(POST.k, POST.k, POST.k).translate(POST.x, 0, GLASS.z), two = post.clone().scale(POST.k, POST.k, POST.k).rotateY(Math.PI).translate(-POST.x, 0, GLASS.z);
  return G.merge([one, two, track()].map((g) => (g.index ? g.toNonIndexed() : g)));
};
function brass(): Kit {
  if (kit) return kit;
  const turned = (pts: [number, number][], n: number) => new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), n);
  const ring = plain(turned([[0.357, -0.03], [0.437, -0.03], [0.437, 0.03], [0.357, 0.01], [0.357, -0.03]], 64).rotateX(Math.PI / 2)), post = plain(turned([[0, 0], [0.05, 0], [0.05, 0.02], [0.018, 0.05], [0.018, 0.97], [0, 0.97]], 20));
  // until its picture has come, each is one dot of plain brass
  const dot = (c: string) => { const cv = document.createElement('canvas'); cv.width = cv.height = 1; const g = cv.getContext('2d')!; g.fillStyle = c; g.fillRect(0, 0, 1, 1); return cv; };
  // the relief is kept as two numbers a point, since the third follows from them: half the memory
  const pic = (name: string, plain: string, colour = false) => { const t: THREE.Texture = new THREE.Texture(dot(plain)); t.needsUpdate = true; t.anisotropy = 4; if (colour) t.colorSpace = THREE.SRGBColorSpace; else if (name === 'relief') t.format = THREE.RGFormat; return [t, new Promise<void>((done, no) => { const i = new Image(); i.onload = () => { t.dispose(); t.image = i; t.needsUpdate = true; done(); }; i.onerror = () => no(new Error(name)); i.src = `./parts/lens-${name}.webp`; })] as const; };
  const [map, a] = pic('colour', '#a8874e', true), [normalMap, b] = pic('relief', '#8080ff'), [roughnessMap, c] = pic('metal', '#0050ff');
  const k: Kit = { ring, stand: pair(post), here: plain(new THREE.RingGeometry(0.05, 0.056, 48).rotateX(-Math.PI / 2).translate(0, 0.0015, 0)), maps: { map, normalMap, roughnessMap }, ready: Promise.resolve() };
  k.ready = Promise.all([fetch('./parts/lens.bin').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); }), a, b, c])
    .then(([buf]) => { const [r, p] = unpack(buf); become(k.ring, r); become(k.stand, pair(p)); })
    .catch((e) => { console.warn('the lens keeps its plain ring:', e); });
  return (kit = k);
}
/** Resolves when the lens looks as it should, for whoever takes a picture of it. Fetches nothing where there is no lens. */
export const lensReady = (): Promise<void> => kit?.ready ?? Promise.resolve();

// ---------- the glass ----------

const BEND = /* glsl */ `
  uniform sampler2D tSeen; uniform float uL, uOn; varying vec2 vP;
  const float ROOM = 1.12;
  vec3 seen(vec2 d, float b) { return texture2D(tSeen, 0.5 + 0.5 * d / ROOM, b).rgb; }
  // a window mirrored in the curve of the glass: three panes with soft edges
  float window(vec2 p, vec2 at, vec2 half_, float turn, float soft) {
    vec2 q = p - at; q = vec2(q.x * cos(turn) + q.y * sin(turn), q.y * cos(turn) - q.x * sin(turn)); q.y += q.x * q.x * 0.55;
    vec2 e = smoothstep(half_ + soft, half_ - soft, abs(q)); float bar = smoothstep(0.0, soft * 1.4, abs(abs(q.x) - half_.x / 3.0) - 0.008);
    return e.x * e.y * bar;
  }
  void main() {
    float r = length(vP), rim = smoothstep(0.84, 1.0, r);
    // where in the picture this ray ends: nearer the middle than it would without the glass, the more so towards the edge
    float s = 1.03 - 0.2 * r * r - 0.5 * rim * rim;
    float apart = 0.007 * r * r + 0.06 * rim, blur = 2.0 * smoothstep(0.5, 0.95, r) + 2.2 * rim;
    vec2 d = vP * s;
    vec3 c = vec3(seen(d * (1.0 + apart), blur).r, seen(d, blur).g, seen(d * (1.0 - apart), blur).b);
    // the glass is thick, and at its edge one looks through more and more of it
    c *= 1.0 - 0.18 * r * r - 0.55 * smoothstep(0.9, 1.0, r);
    vec2 way = vP / max(r, 1e-3);
    float day = 0.12 + 0.88 * uL, lit = 0.5 + 0.5 * dot(way, normalize(vec2(-0.6, 0.8)));
    c += vec3(1.0, 0.98, 0.94) * day * 0.5 * lit * lit * smoothstep(0.93, 0.965, r) * smoothstep(1.0, 0.97, r);
    c += vec3(0.95, 0.98, 1.0) * day * (0.2 * window(vP, vec2(-0.45, 0.56), vec2(0.23, 0.17), 0.62, 0.03) + 0.07 * window(vP, vec2(0.5, -0.6), vec2(0.13, 0.09), 0.68, 0.035));
    gl_FragColor = vec4(c, 1.0);
  }`;
let dome: THREE.BufferGeometry | undefined, ground: THREE.CanvasTexture | undefined, ball: THREE.BufferGeometry | undefined;
/**
 * What lies behind the enlarged thing, too far out of focus to be anything: the pale hall with its bright windows, and the
 * dark top of the stand, on which there is a little of their light and the shade of the thing.
 */
function behind(): THREE.Mesh {
  if (!ground || !ball) {
    // drawn very small, and so blown up soft. The upper half is the ball, from its zenith to under the horizon, and the lower half the ground, from the middle outwards
    const c = document.createElement('canvas'); c.width = 48; c.height = 64; const g = c.getContext('2d')!;
    const wall = g.createLinearGradient(0, 0, 0, 32); wall.addColorStop(0, '#b9b7b1'); wall.addColorStop(0.42, '#dad8d2'); wall.addColorStop(0.5, '#a6a49e'); wall.addColorStop(0.56, '#6d6c69'); wall.addColorStop(1, '#3a3b3c'); g.fillStyle = wall; g.fillRect(0, 0, 48, 32);
    g.fillStyle = 'rgba(247,250,253,.9)'; for (const x of [3, 11, 30, 38]) g.fillRect(x, 7, 6, 8);
    const top = g.createLinearGradient(0, 32, 0, 64); top.addColorStop(0, '#101112'); top.addColorStop(0.16, '#26282a'); top.addColorStop(0.36, '#55585b'); top.addColorStop(0.65, '#85878a'); top.addColorStop(1, '#a6a49e'); g.fillStyle = top; g.fillRect(0, 32, 48, 32);
    ground = new THREE.CanvasTexture(c); ground.colorSpace = THREE.SRGBColorSpace; ground.generateMipmaps = false; ground.minFilter = THREE.LinearFilter; ground.wrapS = THREE.RepeatWrapping;
    const sky = new THREE.SphereGeometry(5, 48, 32).scale(-1, 1, 1), su = sky.attributes.uv; for (let i = 0; i < su.count; i++) su.setY(i, 0.51 + su.getY(i) * 0.48);
    const flat = new THREE.RingGeometry(0.001, 4.96, 48, 16).rotateX(-Math.PI / 2), fp = flat.attributes.position, fu = flat.attributes.uv;
    for (let i = 0; i < fu.count; i++) fu.setXY(i, 0.5, 0.49 - 0.48 * Math.min(1, Math.hypot(fp.getX(i), fp.getZ(i)) / 4.9) ** 0.6);
    ball = G.merge([sky, flat]);
  }
  const m = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ map: ground, depthWrite: false })); m.renderOrder = -1;
  return m;
}

export interface Under {
  /** Only this part of it has a size that somebody has published. The plaque on the stand names it, with how many times larger it is seen, and nothing beside the thing says 1:1. */
  part?: { name: PartName; times: number };
  /** How many metres one unit of the model really is. */
  unit: number;
  /** How many times larger than real it is seen. */
  times: number;
  /** The thing at its real size, in metres, standing at y = 0. */
  real: THREE.Object3D;
  /** The point of the model in the middle of the glass, and how far the model reaches from there to the sides and to the front, in its own units. */
  centre: V3;
  reach: [number, number];
  /** Places to look from that belong to the real thing, not to what is in the glass. Already in metres. */
  near?: string[];
}

/** How high the figures stand on the plaque that says how many times larger. It stands in front of the lens and goes round with it, so that it always looks at who reads it. */
const SAID = 0.13;

/**
 * The thing at its real size, and today's model of it seen in the lens. The glass goes round the thing to face whoever
 * looks, so the piece can be turned and looked into from every side. From the piece's own places, which are closer than
 * the glass, the glass is gone and the enlarged model stands there by itself.
 */
export function under(b: Built, o: Under): Built {
  // what lies on the block is of the same stuff as its model
  let made = false; b.root.traverse((q) => { made ||= !!((q as THREE.Mesh).material as Craft | undefined)?.stuff; }); if (made) dress(o.real);
  const g = GLASS, k = o.unit * o.times, root = G.group(o.real), parts = brass(), turning = G.group(), tilting = G.group();
  const metal = new THREE.MeshStandardMaterial({ ...parts.maps, metalnessMap: parts.maps.roughnessMap, metalness: 1, roughness: 1, envMapIntensity: 2.1, color: new THREE.Color(1.5, 1.32, 1.02) });
  const frame = new THREE.Mesh(parts.ring, metal), stand = new THREE.Mesh(parts.stand, metal);
  frame.scale.setScalar(RING); frame.userData.loose = stand.userData.loose = true;
  dome ??= (() => { const r = g.r * 1.012, R = 2.4 * r, pts: THREE.Vector2[] = []; for (let i = 12; i >= 0; i--) { const a = r * (i / 12); pts.push(new THREE.Vector2(a, Math.sqrt(R * R - a * a) - Math.sqrt(R * R - r * r))); } return new THREE.LatheGeometry(pts, 72).rotateX(Math.PI / 2); })();
  const u = { tSeen: { value: null as THREE.Texture | null }, uL: { value: 1 }, uOn: { value: 1 } };
  const glass = new THREE.Mesh(dome, new THREE.ShaderMaterial({ uniforms: u, toneMapped: false, fragmentShader: BEND, vertexShader: `varying vec2 vP; void main() { vP = position.xy / ${g.r.toFixed(3)}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }` }));
  glass.userData.noShadow = true;
  const named = o.part && partPlate(o.part.name, o.part.times, SAID, true), tag = o.part ? named?.mesh : plate(`×${o.times}`, SAID, true), own = o.part ? undefined : plate('1:1', 0.045, true);
  /** To the right, where it hides neither a thing in the middle nor one to the left. A long word is made smaller to keep it so. */
  const lay = () => { if (!tag) return; const w = named ? named.wide() : footprint(tag).getSize(new THREE.Vector3()).x, s = Math.min(1, 0.56 / w); tag.scale.set(named ? w * s : s, s, s); tag.position.set(0.66 - (w * s) / 2, 0, 0.74); };
  if (tag) { lay(); tag.userData.noShadow = true; turning.add(tag); }
  tilting.position.set(0, g.y, g.z); tilting.add(frame, glass);
  if (own) { own.position.set(0.23, 0, 0.16); turning.add(own); }
  turning.add(stand, tilting); root.add(turning);
  // what is so small that it could be a crumb on the stand gets a ring of brass round it
  const small = footprint(o.real).getSize(new THREE.Vector3());
  // and what is so large that the rim would hide it stands in front of the lens, to its left, where one sees all of it
  const beside = small.y > 0.07 || small.x > 0.13 ? G.group(o.real) : undefined;
  if (beside) { const x = -0.52, z = 0.62; beside.position.set(x, 0, z); turning.add(beside); own?.position.set(x + Math.hypot(small.x, small.z) / 2 + 0.09, 0, z + 0.08); }
  if (Math.max(small.x, small.z) < 0.06) { own?.position.set(0.14, 0, 0.05); turning.add(new THREE.Mesh(parts.here, metal)); }

  // the model as the glass shows it: lit by the lamps of the hall, and seen by nothing but the lens
  const low = footprint(b.root).min.y, image = G.group(b.root), back = behind();
  b.root.name = 'In the glass'; b.root.scale.setScalar(k); b.root.position.set(-o.centre[0] * k, -o.centre[1] * k, -o.centre[2] * k);
  back.position.y = -o.centre[1] * k - 0.002;
  image.position.y = g.y; image.userData.noFit = true; image.add(back); root.add(image);
  image.traverse((q) => { q.userData.noShadow = true; });
  root.updateMatrixWorld(true);
  // by itself it stands on the block. Its places to look from are those of the model as it stands there
  const stands = (o.centre[1] - low) * k;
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

  const eye = new THREE.Vector3(), axis = new THREE.Vector3(), ease = pace();
  let yaw = 0, tilt = 0, first = true, wasAside = false, wait = 0;
  const drawnFrom = new THREE.Vector3(Infinity);
  const update = (env: Env) => {
    ease.at(env.t);
    b.update?.(env); if (named) { named.update(); lay(); } for (const p of [tag, own]) if (p) lightPlates([p], env.lights); u.uL.value = env.lights;
    const aside = !!env.view && !o.near?.includes(env.view);
    if (aside !== wasAside) { wasAside = aside; lensed(!aside); turning.visible = o.real.visible = !aside; }
    if (aside) { image.position.set(0, stands, 0); image.quaternion.identity(); return; }
    // someone further off than the next block sees the glass from round its side, as it stands. For who is near it turns
    env.camera.getWorldPosition(eyeAt); root.worldToLocal(eye.copy(eyeAt)); eye.y -= g.y;
    const flat = Math.hypot(eye.x, eye.z), alone = (root.parent as THREE.Scene | null)?.isScene, near = alone || flat < 7;
    const wantYaw = near ? Math.atan2(eye.x, eye.z) : 0, wantTilt = near ? THREE.MathUtils.clamp(Math.atan2(eye.y, flat - g.z), -0.3, 1.2) : 0, s = first ? 1 : ease.k(0.16);
    let d = wantYaw - yaw; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI;
    yaw += d * s; tilt += (wantTilt - tilt) * s; first = false;
    turning.rotation.y = yaw; tilting.rotation.x = -tilt;
    // it does not turn with the lens: what one sees of it is what the lens shows
    if (beside) beside.rotation.y = -yaw;
    // the glass stands higher than the thing, and shows it as the eye sees the thing itself: from as far above
    image.quaternion.setFromAxisAngle(axis.set(Math.cos(yaw), 0, -Math.sin(yaw)), Math.atan2(eye.y + g.y, flat) - Math.atan2(eye.y, flat));
    // the image lies behind the glass whichever way round it is, on the line from the eye through its middle
    const deep = (Math.abs(Math.sin(yaw)) * o.reach[0] + Math.abs(Math.cos(yaw)) * o.reach[1]) * k + 0.04;
    image.position.set(Math.sin(yaw) * g.z, 0, Math.cos(yaw) * g.z); eye.sub(image.position).normalize();
    image.position.addScaledVector(eye, -deep); image.position.y += g.y;
    (back.material as THREE.MeshBasicMaterial).color.setRGB(0.028 + 0.972 * env.lights, 0.034 + 0.966 * env.lights, 0.05 + 0.95 * env.lights);
    // there may be several of them in a hall. The one in front of the visitor is drawn anew every time, the next ones every third, and those at the
    // other end, which nobody sees move, now and then and when the visitor has gone some way
    if (alone || flat < 3.8 || --wait < 0 || drawnFrom.distanceToSquared(eyeAt) > 0.25) { due = true; wait = near ? 2 : 12; drawnFrom.copy(eyeAt); image.updateMatrixWorld(true); }
  };
  for (const id of o.near ?? []) if (views && b.views) views[id] = b.views[id];
  return { ...b, root, metres: true, update, views, zoom: 1.02, aimLift: 0.33, narrow: 1.28 };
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
    if (moving.includes(q)) { const c = new THREE.Group(); goes.push([q, c]); real.add(c); into = c; }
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
