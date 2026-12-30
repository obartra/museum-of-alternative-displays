import { atOnce, caughtUp, ready } from './card';
import { THREE } from './kit';

/** The layer on which only the camera of a rehearsal looks. Nothing else in the museum uses layers. */
const APART = 31;

let hidden: { target: THREE.WebGLRenderTarget; deep: THREE.WebGLRenderTarget; bare: THREE.WebGLRenderTarget; camera: THREE.PerspectiveCamera } | undefined;
/** Surfaces that have been drawn once, and so are ready in every way. And those that have been on a plain picture as well. */
const known = new WeakSet<THREE.Material>(), plainly = new WeakSet<THREE.Material>();

type Drawn = THREE.Mesh | THREE.Points | THREE.Line;

/**
 * Draw each surface of a scene once, a few at a time, where nobody sees it. Compiling its code beforehand is not enough:
 * a graphics card finishes that work, and is handed the pictures and shapes, only when a surface is first drawn. When all
 * of them are drawn first in the same frame, the page stands still until the last one is done.
 *
 * It is done on a picture of a few points, of the same kind as the screen's, since what is made ready for another kind of
 * picture does not serve for this one. What lies behind the visitor is drawn as well, and so is what is put away for the moment, unless it brings large pictures.
 *
 * `within` runs each drawing. A model that is not in the scene yet can be put in it there, and taken out again. `over` says when
 * nobody has a use for it any more: what has been put away must not be handed to the graphics card again. `plain` is for what a model is about to
 * draw on a picture without smooth edges, as the camera obscura does with the whole hall: for the card that is another kind of picture.
 */
export async function rehearse(renderer: THREE.WebGLRenderer, scene: THREE.Scene, root: THREE.Object3D = scene, within: (draw: () => void) => void = (draw) => draw(), over: () => boolean = () => false, plain = false): Promise<void> {
  const done = plain ? plainly : known;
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
    const news = (Array.isArray(m.material) ? m.material : [m.material]).filter((x) => !done.has(x)).flatMap((x) => [kind(x), ...pictures(x).map((t) => t.source.uuid)]).filter((k) => !met.has(k));
    if (!news.length) return;
    news.forEach((k) => met.add(k)); todo.push(m);
  });
  if (!todo.length) return;
  if (!hidden) {
    const like = (type: THREE.TextureDataType, internalFormat: THREE.PixelFormatGPU | null, samples: number) => {
      const t = new THREE.WebGLRenderTarget(8, 8, { type, internalFormat, colorSpace: THREE.SRGBColorSpace, samples, stencilBuffer: true });
      // the same code is then used as for the screen: see the mirror in room.ts
      (t as unknown as { isXRRenderTarget: boolean }).isXRRenderTarget = true;
      return t;
    };
    const target = like(THREE.UnsignedByteType, 'RGBA8', renderer.getContext().getContextAttributes()?.antialias ? 4 : 0);
    // and what only a lens sees is drawn on a picture of another kind (lens.ts)
    const float = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'), deep = like(float ? THREE.HalfFloatType : THREE.UnsignedByteType, null, 4), bare = like(float ? THREE.HalfFloatType : THREE.UnsignedByteType, null, 0);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 900); camera.layers.set(APART);
    hidden = { target, deep, bare, camera };
  }
  const { target, deep, bare, camera } = hidden, inside = (m: Drawn) => !m.layers.isEnabled(0);
  const draw = (some: Drawn[]) => within(() => {
    const on = plain ? bare : inside(some[0]) ? deep : target;
    const was: [THREE.Object3D, boolean][] = [], culled = some.map((m) => m.frustumCulled);
    for (const m of some) {
      m.layers.enable(APART); m.frustumCulled = false;
      for (let o: THREE.Object3D | null = m; o; o = o.parent) if (!o.visible) { was.push([o, false]); o.visible = true; }
    }
    // a lamp counts wherever it stands, and how many there are is part of the code of every surface. One that is put away stays so
    scene.traverse((o) => { if ((o as THREE.Light).isLight) o.layers.enable(APART); });
    // shadows that are due are for the next real picture to draw: here only a few things would throw any
    const before = renderer.getRenderTarget(), due = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = false;
    try { renderer.setRenderTarget(on); renderer.render(scene, camera); } finally {
      renderer.setRenderTarget(before); renderer.shadowMap.needsUpdate = due;
      was.forEach(([o, v]) => { o.visible = v; });
      some.forEach((m, i) => { m.layers.disable(APART); m.frustumCulled = culled[i]; });
    }
    for (const m of some) for (const x of Array.isArray(m.material) ? m.material : [m.material]) done.add(x);
  });
  // More at a time while the card is about as quick with them as with nothing, fewer after some that took it long, so that the hall
  // goes on being drawn in between. How long nothing takes depends on what else is being drawn, and is measured. And never so few that
  // it takes more than eight turns, which would cost a visitor on a slow phone more than it saves
  const least = Math.ceil(todo.length / 8);
  let idle = performance.now(); await caughtUp(renderer); idle = performance.now() - idle;
  // and each as soon as its code is there: the next one is built meanwhile
  // What draws a picture of its own when it is drawn, as a lens does, comes last: all that is in that picture is ready then
  const last = (m: Drawn) => (m.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender ? 2 : inside(m) ? 1 : 0);
  let rest = todo.sort((a, b) => last(a) - last(b)), some = Math.max(3, least);
  for (const late = performance.now() + 10000; rest.length && !renderer.xr.isPresenting && !over(); ) {
    const can = performance.now() < late ? rest.filter((m) => ready(renderer, m)) : rest;
    // of one sort at a time, and the last sort only when nothing else is left
    const now = can.filter((m) => last(m) === last(can[0]) && (last(m) < 2 || can.length === rest.length)).slice(0, Math.min(some, atOnce()));
    if (!now.length) { await new Promise((r) => setTimeout(r, 6)); continue; }
    const t = performance.now();
    draw(now); rest = rest.filter((m) => !now.includes(m));
    await caughtUp(renderer, 1500, now.length);
    const took = performance.now() - t; idle = Math.min(idle, took);
    some = Math.max(least, took > idle + 40 ? some >> 1 : took < idle + 20 ? Math.min(16, some * 2) : some);
  }
}
