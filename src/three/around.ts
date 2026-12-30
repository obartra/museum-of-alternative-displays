import { compiled } from './card';
import { THREE } from './kit';

type Drawing = { scene: THREE.Object3D; camera: THREE.Camera; target: THREE.WebGLRenderTarget | null };
/** Stands in for the renderer, draws nothing, and writes down what it was asked to draw. */
function listener(real: THREE.WebGLRenderer, heard: Drawing[]): THREE.WebGLRenderer {
  let target: THREE.WebGLRenderTarget | null = null;
  return {
    autoClear: true, autoClearColor: true, autoClearDepth: true, autoClearStencil: true, coordinateSystem: real.coordinateSystem, state: real.state, xr: { enabled: false },
    getClearColor: (c: THREE.Color) => real.getClearColor(c), getRenderTarget: () => target, getActiveCubeFace: () => 0, getActiveMipmapLevel: () => 0,
    setRenderTarget: (t: THREE.WebGLRenderTarget | null) => { target = t; }, clear: () => undefined,
    render: (scene: THREE.Object3D, camera: THREE.Camera) => {
      const mesh = scene as THREE.Mesh;
      // the same box is drawn with one surface after another: what it is made of now is what counts
      if (!heard.some((h) => (mesh.isMesh ? (h.scene as THREE.Mesh).material === mesh.material : h.scene === scene))) heard.push({ scene: mesh.isMesh ? Object.create(mesh, { material: { value: mesh.material } }) as THREE.Mesh : scene, camera, target });
    },
  } as unknown as THREE.WebGLRenderer;
}

/**
 * What shiny things see around them, worked out from a scene. three.js builds the code for that and waits for it at once, one piece after
 * the other, while the page stands still. So it is first gone through without drawing. That gives an empty picture of the right kind,
 * by which every other surface can be prepared, and the code this needs is then built beside the page together with theirs.
 */
export class Around {
  private maker: THREE.PMREMGenerator;
  private heard: Drawing[] = [];
  private map: THREE.WebGLCubeRenderTarget | THREE.WebGLRenderTarget;
  private done = false;
  constructor(private renderer: THREE.WebGLRenderer, private scene: THREE.Scene, private blur: number) {
    this.maker = new THREE.PMREMGenerator(listener(renderer, this.heard));
    this.map = this.maker.fromScene(scene, blur);
  }
  get texture(): THREE.Texture { return this.map.texture; }
  /** Resolves when it can be drawn without a stop. */
  async ready(): Promise<void> {
    const was = this.renderer.getRenderTarget();
    const all = this.heard.map(({ scene, camera, target }) => { this.renderer.setRenderTarget(target); return compiled(this.renderer, scene, camera, scene as THREE.Scene); });
    this.renderer.setRenderTarget(was);
    await Promise.all(all);
  }
  /** Draw it, if that has not been done. True if it now is another picture than before. */
  draw(): boolean {
    if (this.done) return false;
    this.done = true;
    const empty = this.map;
    (this.maker as unknown as { _renderer: THREE.WebGLRenderer })._renderer = this.renderer;
    this.map = this.maker.fromScene(this.scene, this.blur); empty.dispose();
    return true;
  }
  /** The graphics card has lost it. */
  again(): void { this.maker = new THREE.PMREMGenerator(this.renderer); this.done = false; }
  dispose(): void { this.map.dispose(); this.maker.dispose(); }
}
