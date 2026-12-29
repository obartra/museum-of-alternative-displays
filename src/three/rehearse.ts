import { THREE } from './kit';

/** The layer on which only the camera of a rehearsal looks. Nothing else in the museum uses layers. */
const APART = 31;

let hidden: { target: THREE.WebGLRenderTarget; camera: THREE.PerspectiveCamera } | undefined;
/** Surfaces that have been drawn once, and so are ready in every way. */
const known = new WeakSet<THREE.Material>();

type Drawn = THREE.Mesh | THREE.Points | THREE.Line;
const next = () => new Promise<void>((done) => { const t = setTimeout(done, 120); requestAnimationFrame(() => { clearTimeout(t); done(); }); });

/**
 * Draw each surface of a scene once, a few to a frame, where nobody sees it. Compiling its code beforehand is not enough:
 * a graphics card finishes that work, and is handed the pictures and shapes, only when a surface is first drawn. When all
 * of them are drawn first in the same frame, the page stands still until the last one is done.
 *
 * It is done on a picture of a few points, of the same kind as the screen's, since what is made ready for another kind of
 * picture does not serve for this one. What is put away for the moment, or lies behind the visitor, is drawn as well.
 *
 * `within` runs each drawing. A model that is not in the scene yet can be put in it there, and taken out again.
 */
export async function rehearse(renderer: THREE.WebGLRenderer, scene: THREE.Scene, root: THREE.Object3D = scene, within: (draw: () => void) => void = (draw) => draw()): Promise<void> {
  // in a headset every drawing is the headset's
  if (renderer.xr.isPresenting) return;
  const todo: Drawn[] = [], met = new Set<THREE.Material>();
  root.traverse((o) => {
    const m = o as Drawn;
    if (!((m as THREE.Mesh).isMesh || (m as THREE.Points).isPoints || (m as THREE.Line).isLine) || !m.geometry?.attributes.position) return;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    if (mats.every((x) => known.has(x) || met.has(x))) return;
    mats.forEach((x) => met.add(x)); todo.push(m);
  });
  if (!todo.length) return;
  if (!hidden) {
    const target = new THREE.WebGLRenderTarget(8, 8, { internalFormat: 'RGBA8', colorSpace: THREE.SRGBColorSpace, samples: renderer.getContext().getContextAttributes()?.antialias ? 4 : 0, stencilBuffer: true });
    // the same code is then used as for the screen: see the mirror in room.ts
    (target as unknown as { isXRRenderTarget: boolean }).isXRRenderTarget = true;
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 900); camera.layers.set(APART);
    hidden = { target, camera };
  }
  const { target, camera } = hidden;
  const draw = (some: Drawn[]) => within(() => {
    const was: [THREE.Object3D, boolean][] = [], culled = some.map((m) => m.frustumCulled);
    for (const m of some) {
      m.layers.enable(APART); m.frustumCulled = false;
      for (let o: THREE.Object3D | null = m; o; o = o.parent) if (!o.visible) { was.push([o, false]); o.visible = true; }
    }
    // a lamp counts wherever it stands, and how many there are is part of the code of every surface. One that is put away stays so
    scene.traverse((o) => { if ((o as THREE.Light).isLight) o.layers.enable(APART); });
    // shadows that are due are for the next real picture to draw: here only a few things would throw any
    const before = renderer.getRenderTarget(), due = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = false;
    try { renderer.setRenderTarget(target); renderer.render(scene, camera); } finally {
      renderer.setRenderTarget(before); renderer.shadowMap.needsUpdate = due;
      was.forEach(([o, v]) => { o.visible = v; });
      some.forEach((m, i) => { m.layers.disable(APART); m.frustumCulled = culled[i]; });
    }
    for (const m of some) for (const x of Array.isArray(m.material) ? m.material : [m.material]) known.add(x);
  });
  // more to a frame while the frames come quickly, as they do where the browser has kept this work from an earlier visit
  for (let i = 0, some = 2, last = performance.now(); i < todo.length && !renderer.xr.isPresenting; ) {
    draw(todo.slice(i, i + some)); i += some;
    await next();
    const now = performance.now(), gap = now - last; last = now;
    some = gap > 40 ? Math.max(1, some >> 1) : gap < 24 ? Math.min(16, some * 2) : some;
  }
}
