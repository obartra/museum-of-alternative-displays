import { THREE } from './kit';

/**
 * A right hand on its forearm, in a sleeve, as its owner sees it reach out. In metres: the fingers point along +z, the back of the hand is
 * up, and 0 is in the hand, just behind the knuckles. It comes down the line only when somebody asks for it.
 *
 * The shape is that of the body that MakeHuman starts from (public/hand/arm.bin, CC0). The skin was painted on two views of it, from
 * straight above and straight below, with an image model (public/hand/skin.webp), and lies on it from those two sides again.
 */
const SIZE = 0.2;
async function shape(): Promise<THREE.BufferGeometry> {
  const got = await fetch('./hand/arm.bin');
  if (!got.ok) throw new Error(`the hand did not come: ${got.status}`);
  const buf = await got.arrayBuffer(), [n, m] = new Uint32Array(buf, 0, 2), at = new Int16Array(buf, 8, n * 3), each = Math.ceil((n * 6) / 4) * 4, nor = 8 + each * 2;
  const pos = new Float32Array(n * 3); for (let i = 0; i < pos.length; i++) pos[i] = (at[i] / 32767) * SIZE;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  // where each point was while the hand lay flat to be painted: to the side, along it, and how far it looked up
  geo.setAttribute('aFlat', new THREE.BufferAttribute(new Int16Array(buf, 8 + each, n * 3), 3, true));
  geo.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Int8Array(buf, nor, n * 4), 4), 3, 0, true));
  geo.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, nor + n * 4, m), 1));
  return geo;
}
function skin(map: THREE.Texture): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.62 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uSkin = { value: map };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aFlat; varying vec3 vFlat;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFlat = aFlat;');
    // 4300 points of the painting to the metre, 860 to the measure of the file: on its left the back of the hand, on its right the palm
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uSkin; varying vec3 vFlat;').replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
      float low = 1.0 - (510.0 - vFlat.y * 860.0) / 1400.0;
      vec3 back = texture2D(uSkin, vec2((430.0 - vFlat.x * 860.0) / 1600.0, low)).rgb, palm = texture2D(uSkin, vec2((1170.0 + vFlat.x * 860.0) / 1600.0, low)).rgb;
      diffuseColor.rgb *= mix(palm, back, smoothstep(-0.4, 0.3, vFlat.z));`);
  };
  mat.customProgramCacheKey = () => 'skin';
  return mat;
}

/** The arm, empty at first and there as soon as it has come. `long` is how far the sleeve goes on behind the wrist. */
export function rightArm(long = 1): THREE.Group {
  const out = new THREE.Group();
  void Promise.all([shape(), new THREE.TextureLoader().loadAsync('./hand/skin.webp')]).then(([geo, map]) => {
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const pts = [new THREE.Vector2(0.031, 0.006), new THREE.Vector2(0.0345, 0), new THREE.Vector2(0.0365, 0.003)];
    // the cuff of a knitted sleeve, and the sleeve, which gets wider towards the shoulder
    for (let i = 0; i <= 30; i++) { const z = 0.005 + (i / 30) ** 1.4 * long; pts.push(new THREE.Vector2(0.0365 + 0.026 * Math.min(1, z / 0.5) + (z > 0.045 ? 0.0035 : 0) + 0.0013 * Math.sin(z * 75) * Math.exp(-z * 5), z)); }
    const cloth = new THREE.Mesh(new THREE.LatheGeometry(pts, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2b3946, roughness: 0.95, side: THREE.DoubleSide }));
    cloth.position.set(0.006, -0.005, -0.145); cloth.rotation.set(-0.05, -0.05, 0);
    out.add(new THREE.Mesh(geo, skin(map)), cloth);
    out.traverse((q) => { q.userData.noShadow = true; q.layers.mask = out.layers.mask; });
  }, (err) => console.warn('the arm did not come', err));
  return out;
}
