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
 * picture does not serve for this one. What lies behind the visitor is drawn as well, and so is what is put away for the moment, unless it brings large pictures.
 *
 * `within` runs each drawing. A model that is not in the scene yet can be put in it there, and taken out again.
 */
export async function rehearse(renderer: THREE.WebGLRenderer, scene: THREE.Scene, root: THREE.Object3D = scene, within: (draw: () => void) => void = (draw) => draw()): Promise<void> {
  // in a headset every drawing is the headset's
  if (renderer.xr.isPresenting) return;
  const gl = renderer.properties, todo: Drawn[] = [], met = new Set<string>();
  /** What a graphics card tells surfaces apart by: the code, and how it is laid over what is there. */
  const kind = (x: THREE.Material) => [(gl.get(x) as { currentProgram?: { id: number } }).currentProgram?.id ?? x.uuid, x.blending, x.transparent, x.side, x.colorWrite, x.premultipliedAlpha].join();
  /** The pictures of a surface that have not been handed over yet, wherever it keeps them. */
  const pictures = (x: THREE.Material) => [...Object.values(x), ...Object.values((x as THREE.ShaderMaterial).uniforms ?? {}).map((u) => u?.value)]
    .filter((v): v is THREE.Texture => !!v && (v as THREE.Texture).isTexture === true && (gl.get(v) as { __webglTexture?: unknown }).__webglTexture === undefined);
  root.traverse((o) => {
    const m = o as Drawn;
    if (!((m as THREE.Mesh).isMesh || (m as THREE.Points).isPoints || (m as THREE.Line).isLine) || !m.geometry?.attributes.position) return;
    // what is put away may never be shown: it is made ready where that is cheap, and not where it would fill the card with pictures
    let shown = true; for (let p: THREE.Object3D | null = m; p; p = p.parent) shown &&= p.visible;
    if (!shown && (Array.isArray(m.material) ? m.material : [m.material]).some((x) => pictures(x).some((t) => (t.image as { width?: number } | undefined)?.width as number > 256))) return;
    // one of each kind will do, and each picture once. A room has some eighty surfaces, and a third as many kinds
    const news = (Array.isArray(m.material) ? m.material : [m.material]).filter((x) => !known.has(x)).flatMap((x) => [kind(x), ...pictures(x).map((t) => t.source.uuid)]).filter((k) => !met.has(k));
    if (!news.length) return;
    news.forEach((k) => met.add(k)); todo.push(m);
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
  // More to a frame while the frames come as quickly as this screen ever shows them, fewer after one that was held up. What is
  // quick is measured and not assumed: a phone that spares its battery shows thirty a second. And never so few that it takes
  // more than a dozen frames, which would cost a visitor on such a phone more than it saves
  const least = Math.ceil(todo.length / 12);
  for (let i = 0, some = Math.max(2, least), last = performance.now(), pace = 34; i < todo.length && !renderer.xr.isPresenting; ) {
    draw(todo.slice(i, i + some)); i += some;
    await next();
    const now = performance.now(), gap = now - last; last = now;
    pace = Math.max(6, Math.min(pace, gap));
    some = Math.max(least, gap > pace + 34 ? some >> 1 : gap < pace * 1.6 ? Math.min(16, some * 2) : some);
  }
}
