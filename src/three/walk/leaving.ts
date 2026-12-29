import { THREE } from '../kit';

/** The view that a visitor leaves, kept as a picture, and drawn over the next one while that comes up under it. */
export class Leaving {
  private kept?: THREE.FramebufferTexture;
  private u = { t: { value: null as THREE.Texture | null }, k: { value: 0 }, by: { value: 0 } };
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    // moved aside, the picture has an end on one side: it thins out towards it
    fragmentShader: /* glsl */ `
      uniform sampler2D t; uniform float k, by; varying vec2 at;
      void main() {
        float x = at.x + by, end = by == 0.0 ? 1.0 : smoothstep(0.0, 0.08, min(x, 1.0 - x));
        gl_FragColor = vec4(texture2D(t, vec2(x, at.y)).rgb, k * end);
      }`,
  }));
  /** The shape of the window it was kept in. In a window of another shape it is not shown. */
  private shape = 0;
  private size = new THREE.Vector2();

  constructor() { this.sheet.frustumCulled = false; this.scene.add(this.sheet); }

  /** Keep what has just been drawn. The canvas holds it only until the page is next shown, so this comes right after the drawing. */
  keep(renderer: THREE.WebGLRenderer): void {
    const { x, y } = renderer.getDrawingBufferSize(this.size);
    if (this.kept?.image.width !== x || this.kept.image.height !== y) { this.kept?.dispose(); this.kept = new THREE.FramebufferTexture(x, y); }
    renderer.copyFramebufferToTexture(this.kept);
    this.u.t.value = this.kept; this.shape = x / y;
  }
  /** Draw it over the picture there is: how much of it there still is, 0 to 1, and how far it has moved to the left, in widths of the picture. */
  over(renderer: THREE.WebGLRenderer, k: number, by: number): void {
    const { x, y } = renderer.getDrawingBufferSize(this.size), clear = renderer.autoClear;
    if (k <= 0 || !this.kept || Math.abs(x / y / this.shape - 1) > 0.02) return;
    this.u.k.value = k; this.u.by.value = by;
    renderer.autoClear = false; renderer.render(this.scene, this.camera); renderer.autoClear = clear;
  }
  /** The graphics card has lost it. */
  drop(): void { this.kept?.dispose(); this.kept = undefined; this.u.t.value = null; }
  dispose(): void { this.drop(); this.sheet.geometry.dispose(); this.sheet.material.dispose(); }
}
