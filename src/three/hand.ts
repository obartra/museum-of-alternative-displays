import { THREE, type V3 } from './kit';

/**
 * A right arm with a hand, in a sleeve, as its owner sees it reach out. In metres: the fingers point along +z, the back of the hand is up,
 * and 0 is in the hand, just behind the knuckles. It comes down the line only when somebody asks for it.
 *
 * The shape is that of the body that MakeHuman starts from, and so are its bones and how much each of them moves the skin (CC0): `public/hand/arm.bin`.
 * The skin was painted on two views of it, from straight above and straight below, with an image model (`skin.webp`), and lies on it from
 * those two sides again. `pose` moves it, as a hand moves: see `Hold`.
 */
const SIZE = 0.2;
/** Its bones, each with the one it hangs on, and where it begins and ends, in millimetres. The thumb is finger 1. */
const BONES: [name: string, on: number, from: V3, to: V3][] = [
  ['lowerarm01', -1, [22.3, -12.7, -336.3], [11.2, -6.4, -208.3]],
  ['lowerarm02', 0, [11.2, -6.4, -208.3], [0.0, -0.0, -80.4]],
  ['wrist', 1, [0.0, -0.0, -80.4], [3.3, -2.3, -46.9]],
  ['finger1-1', 2, [25.5, -3.8, -41.6], [46.2, -25.4, -29.7]],
  ['finger1-2', 3, [46.2, -25.4, -29.7], [66.0, -44.2, -3.4]],
  ['finger1-3', 4, [66.0, -44.2, -3.4], [74.0, -60.0, 19.9]],
  ['metacarpal1', 2, [3.3, -2.3, -46.9], [27.3, -4.7, 27.6]],
  ['finger2-1', 6, [27.3, -4.7, 27.6], [31.2, -11.9, 53.4]],
  ['finger2-2', 7, [31.2, -11.9, 53.4], [33.5, -23.3, 74.6]],
  ['finger2-3', 8, [33.5, -23.3, 74.6], [36.0, -39.7, 97.5]],
  ['metacarpal2', 2, [3.3, -2.3, -46.9], [-0.0, -0.0, 26.8]],
  ['finger3-1', 10, [-0.0, -0.0, 26.8], [-4.5, -11.8, 59.6]],
  ['finger3-2', 11, [-4.5, -11.8, 59.6], [-6.5, -24.3, 85.7]],
  ['finger3-3', 12, [-6.5, -24.3, 85.7], [-9.1, -39.5, 109.4]],
  ['metacarpal3', 2, [-18.9, -4.0, -41.8], [-20.5, 0.2, 20.9]],
  ['finger4-1', 14, [-20.5, 0.2, 20.9], [-29.5, -9.0, 49.0]],
  ['finger4-2', 15, [-29.5, -9.0, 49.0], [-35.3, -20.0, 71.8]],
  ['finger4-3', 16, [-35.3, -20.0, 71.8], [-42.7, -34.4, 94.5]],
  ['metacarpal4', 2, [-18.9, -4.0, -41.8], [-39.6, -4.7, 10.9]],
  ['finger5-1', 18, [-39.6, -4.7, 10.9], [-48.5, -13.4, 29.4]],
  ['finger5-2', 19, [-48.5, -13.4, 29.4], [-53.8, -21.8, 42.3]],
  ['finger5-3', 20, [-53.8, -21.8, 42.3], [-61.0, -32.4, 58.7]],
];

/** How the hand is held. All in radians, and 0 is the hand lying flat and easy, as it was made. */
export interface Hold {
  /** The wrist: bent back, towards the thumb, and the forearm turned until the palm is up. */
  back?: number; aside?: number; turn?: number;
  /** How far each finger is closed, from the thumb to the little one: about 1.2 is a fist, and a little less than 0 is stretched. */
  close?: number[];
  /** The fingers spread, or kept together where it is less than 0. */
  spread?: number;
}

interface Arm { group: THREE.Group; pose: (h: Hold) => void }

async function shape(): Promise<THREE.BufferGeometry> {
  const got = await fetch('./hand/arm.bin');
  if (!got.ok) throw new Error(`the hand did not come: ${got.status}`);
  const buf = await got.arrayBuffer(), [n, m] = new Uint32Array(buf, 0, 2), at = new Int16Array(buf, 8, n * 3), pos = new Float32Array(n * 3);
  for (let i = 0; i < pos.length; i++) pos[i] = (at[i] / 32767) * SIZE;
  let next = 8 + Math.ceil((n * 6) / 4) * 4;
  const four = <T,>(make: (from: number) => T): T => { const a = make(next); next += n * 4; return a; };
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(four((o) => new Int8Array(buf, o, n * 4)), 4), 3, 0, true));
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(four((o) => new Uint8Array(buf, o, n * 4)), 4));
  geo.setAttribute('skinWeight', new THREE.BufferAttribute(four((o) => new Uint8Array(buf, o, n * 4)), 4, true));
  geo.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, next, m), 1));
  return geo;
}
/**
 * A forearm turns along its whole length, because one of its two bones rolls over the other. Blended between two joints the skin would pinch there
 * like the paper of a sweet, so the turn is not in the skeleton: each ring of the arm is turned whole, the further the nearer it is to the hand.
 */
const ROLL = /* glsl */ `
  uniform float uTurn; uniform vec3 uAxis, uPivot;
  vec3 rolled(vec3 v) { float a = uTurn * smoothstep(-0.34, -0.07, position.z), c = cos(a); return v * c + cross(uAxis, v) * sin(a) + uAxis * dot(uAxis, v) * (1.0 - c); }`;
function skin(map: THREE.Texture, turn: { [name: string]: THREE.IUniform }): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.62 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, turn, { uSkin: { value: map } });
    // where each point was while the hand lay flat to be painted
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vFlat; varying float vUp;${ROLL}`)
      .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\nobjectNormal = rolled(objectNormal);').replace('#include <skinning_vertex>', '#include <skinning_vertex>\ntransformed = uPivot + rolled(transformed - uPivot);').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFlat = position; vUp = normal.y;');
    // 4300 points of the painting to the metre: on its left the back of the hand, on its right the palm
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uSkin; varying vec3 vFlat; varying float vUp;').replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
      float low = 1.0 - (510.0 - vFlat.z * 4300.0) / 1400.0;
      vec3 back = texture2D(uSkin, vec2((430.0 - vFlat.x * 4300.0) / 1600.0, low)).rgb, palm = texture2D(uSkin, vec2((1170.0 + vFlat.x * 4300.0) / 1600.0, low)).rgb;
      diffuseColor.rgb *= mix(palm, back, smoothstep(-0.4, 0.3, vUp));`);
  };
  mat.customProgramCacheKey = () => 'skin';
  return mat;
}

/** The arm, empty at first and there as soon as it has come. `long` is how far the sleeve goes on behind the wrist. */
export function rightArm(long = 1): Arm {
  const group = new THREE.Group(), mm = (p: V3) => new THREE.Vector3(...p).multiplyScalar(0.001);
  // at rest every bone is turned as the whole arm is, so a bend is told in the measures of the hand
  const bones = BONES.map(() => new THREE.Bone()), heads = BONES.map(([, , a]) => mm(a)), ways = BONES.map(([, , a, b]) => mm(b).sub(mm(a)).normalize());
  BONES.forEach(([, on], i) => { bones[i].position.copy(heads[i]); if (on >= 0) { bones[i].position.sub(heads[on]); bones[on].add(bones[i]); } });
  const bone = (name: string) => bones[BONES.findIndex((b) => b[0] === name)], way = (name: string) => ways[BONES.findIndex((b) => b[0] === name)];
  // a finger closes about the line that its own joints lie across
  const fingers = [1, 2, 3, 4, 5].map((k) => ({ joints: [1, 2, 3].map((j) => bone(`finger${k}-${j}`)), axis: way(`finger${k}-1`).clone().cross(way(`finger${k}-2`)).add(way(`finger${k}-2`).clone().cross(way(`finger${k}-3`))).normalize() }));
  const wrist = bone('wrist'), rolls = { uTurn: { value: 0 }, uAxis: { value: way('lowerarm02') }, uPivot: { value: heads[BONES.findIndex((b) => b[0] === 'wrist')] } }, X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
  // the joints of a finger do not close alike, and the thumb least at its root
  const SHARE = [[0.35, 0.75, 0.9], [1, 1.15, 0.7], [1.05, 1.15, 0.7], [1.08, 1.15, 0.7], [1.1, 1.1, 0.7]], FAN = [0.35, 0.5, 0.05, -0.4, -0.9];
  const pose = ({ back = 0, aside = 0, turn = 0, close = [], spread = 0 }: Hold) => {
    rolls.uTurn.value = turn;
    wrist.quaternion.setFromAxisAngle(X, -back).multiply(q.setFromAxisAngle(Y, aside));
    fingers.forEach((f, k) => f.joints.forEach((b, j) => { b.quaternion.setFromAxisAngle(f.axis, (close[k] ?? 0) * SHARE[k][j]); if (!j) b.quaternion.premultiply(q.setFromAxisAngle(Y, spread * FAN[k])); }));
  };
  void Promise.all([shape(), new THREE.TextureLoader().loadAsync('./hand/skin.webp')]).then(([geo, map]) => {
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const flesh = new THREE.SkinnedMesh(geo, skin(map, rolls)), still = bones.map((b) => b.quaternion.clone());
    flesh.frustumCulled = false; flesh.add(bones[0]);
    // bound as it was made, and then back to how it is held by now
    pose({}); flesh.updateMatrixWorld(true); flesh.bind(new THREE.Skeleton(bones, heads.map((h) => new THREE.Matrix4().makeTranslation(-h.x, -h.y, -h.z))), new THREE.Matrix4());
    bones.forEach((b, i) => b.quaternion.copy(still[i]));
    const pts = [new THREE.Vector2(0.031, 0.006), new THREE.Vector2(0.0345, 0), new THREE.Vector2(0.0365, 0.003)];
    // the cuff of a knitted sleeve, and the sleeve, which gets wider towards the shoulder
    for (let i = 0; i <= 30; i++) { const z = 0.005 + (i / 30) ** 1.4 * long; pts.push(new THREE.Vector2(0.0365 + 0.026 * Math.min(1, z / 0.5) + (z > 0.045 ? 0.0035 : 0) + 0.0013 * Math.sin(z * 75) * Math.exp(-z * 5), z)); }
    const cloth = new THREE.Mesh(new THREE.LatheGeometry(pts, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2b3946, roughness: 0.95, side: THREE.DoubleSide }));
    cloth.position.set(0.006, -0.005, -0.145); cloth.rotation.set(-0.05, -0.05, 0);
    group.add(flesh, cloth);
    group.traverse((o) => { o.userData.noShadow = true; o.layers.mask = group.layers.mask; });
  }, (err) => console.warn('the arm did not come', err));
  return { group, pose };
}
