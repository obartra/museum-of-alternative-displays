import { compiled } from './card';
import { THREE } from './kit';

/** As three.js turns a surface about for the shadow map: what is lit from the front throws its shadow from its back. */
const TURNED = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide };
const made = new Map<string, THREE.MeshDepthMaterial>();
let plain: THREE.WebGLRenderTarget | undefined;

/**
 * Have the code built that draws these things into the shadow map. three.js only finds out that it needs it in the middle of the first
 * picture with a shadow, and then the page stands still until each is built. Asked for here, all are built at once and beside the page.
 */
export async function compileShadows(renderer: THREE.WebGLRenderer, root: THREE.Object3D, camera: THREE.Camera, scene: THREE.Scene): Promise<void> {
  const some: THREE.Mesh[] = [];
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || !m.castShadow || m.customDepthMaterial) return;
    for (const x of (Array.isArray(m.material) ? m.material : [m.material]) as THREE.MeshStandardMaterial[]) {
      const inst = m as THREE.InstancedMesh, cut = x.alphaTest > 0, map = x.map ?? null, alphaMap = x.alphaMap ?? null;
      const key = [!!inst.isInstancedMesh, !!inst.instanceColor, m.receiveShadow, x.side, x.shadowSide, cut, map?.channel, alphaMap?.channel, x.wireframe, Object.keys(m.geometry.attributes).sort()].join();
      if (made.has(key)) continue;
      const depth = new THREE.MeshDepthMaterial({ map, alphaMap, alphaTest: x.alphaTest, side: x.shadowSide ?? TURNED[x.side], wireframe: x.wireframe });
      made.set(key, depth);
      // the thing itself in everything but what it is made of
      some.push(Object.create(m, { material: { value: depth } }) as THREE.Mesh);
    }
  });
  if (!some.length) return;
  plain ??= new THREE.WebGLRenderTarget(1, 1);
  const before = renderer.getRenderTarget(), list = { traverse: (f: (o: THREE.Object3D) => void) => some.forEach(f), traverseVisible: () => undefined } as unknown as THREE.Object3D;
  renderer.setRenderTarget(plain);
  const built = compiled(renderer, list, camera, scene);
  renderer.setRenderTarget(before);
  await built;
}
