import { THREE } from './kit';
import { Pool } from './pool';
import { shared } from './shared';
import type { Stage } from './stage';
import type { Gallery } from './walk/gallery';

/**
 * The one 3D engine of the site: one canvas, one renderer, and the models that have been made. The walk through the
 * halls and the page of a single piece take turns with it. So what one of them has compiled, and any model it has
 * made, is there for the other: a piece opened from the hall is already running, and so is the hall on the way back.
 *
 * The canvas is put into whichever page is open. Whoever draws next calls `use` first, and the other lets go of it.
 */
export class Engine {
  readonly canvas = document.createElement('canvas');
  readonly renderer: THREE.WebGLRenderer;
  readonly pool: Pool;
  stage?: Stage;
  gallery?: Gallery;

  constructor() {
    this.canvas.tabIndex = 0;
    this.renderer = render(this.canvas);
    // A phone may take the graphics card away from a page and give it back. three.js then hands over again what it was given,
    // but not what was drawn on the card itself, and it does so before this is heard
    this.canvas.addEventListener('webglcontextrestored', () => this.gallery?.restored());
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    this.pool = new Pool(matchMedia('(pointer: coarse)').matches ? 2 : memory <= 4 ? 3 : 6);
  }

  /** Take the canvas, dressed for its new page and not yet to be seen. */
  use(who: Stage | Gallery, dress: string): void {
    if (who !== this.stage) this.stage?.rest();
    if (who !== this.gallery) this.gallery?.rest();
    this.canvas.className = dress;
  }

  /** Have the canvas fill this box, as finely as the screen shows, or as a phone can carry. */
  size(box: HTMLElement, lite: boolean, thrift = 1): { W: number; H: number } {
    const W = Math.max(1, box.clientWidth), H = Math.max(1, box.clientHeight), ratio = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2) * thrift, now = this.renderer.getSize(new THREE.Vector2());
    if (now.x !== W || now.y !== H || this.renderer.getPixelRatio() !== ratio) { this.renderer.setPixelRatio(ratio); this.renderer.setSize(W, H, false); }
    return { W, H };
  }

  /** Whether this piece is made already, wherever it stands. */
  has(id: string): boolean { return this.pool.has(id) || !!this.gallery?.stands.holds(id); }
}

/** A renderer as every picture of the museum is drawn with. */
export function render(canvas: HTMLCanvasElement, keep = false): THREE.WebGLRenderer {
  // the stencil buffer is what lets a reflection show only inside its pane, and a scene only through its lens
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, preserveDrawingBuffer: keep, powerPreference: 'high-performance' });
  r.toneMapping = THREE.NeutralToneMapping;
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;
  r.shadowMap.autoUpdate = false;
  // asking the graphics card after every surface whether its code was in order makes the page wait for the answer. That is asked while the site is being written
  r.debug.checkShaderErrors = import.meta.env.DEV;
  // three.js asks for these when the card is already at work, and the page would wait for that
  r.extensions.has('WEBGL_multisampled_render_to_texture'); r.capabilities.getMaxAnisotropy();
  return r;
}

/** The engine of the site, started the first time anyone asks. Fails where 3D cannot start. */
export const engine = (): Engine => shared.engine ??= new Engine();
