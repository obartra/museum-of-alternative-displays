import { deep } from '../plinths';
import { THREE } from '../kit';
import { TOP } from '../room';
import { FLOOR, type Place } from './plan';

/** How far apart the two eyes are at most, in metres: as far as people's are, since the hall is measured in metres. */
const APART = 0.065;
/**
 * How far apart, in widths of the picture, the two pictures of a thing may be: at the end of the world, and at the nearest edge of the block. On a
 * phone, which is small and held close, 3% are 2 mm, and on a screen on a desk 2% are up to 1 cm: well under what makes the eyes work.
 */
const DOUBLED = { phone: { far: 0.03, near: 0.03 }, desk: { far: 0.02, near: 0.02 } };

/**
 * Depth for red and cyan paper glasses. The picture is drawn twice, from a left and a right eye a little apart, and the two are laid over
 * each other so that each lens passes only its own. The page fetches this and hands it to the hall when the visitor asks for it, and the
 * hall lets go of it when they have had enough: without the glasses none of it is there (docs/interface.md, "The 3D glasses").
 *
 * The weights are Eric Dubois's least-squares set for red and cyan filters, which keeps more colour and less ghosting than giving
 * the left eye the red and the right eye the rest.
 */
export class Glasses {
  /** The eye that is being drawn, down to the samples at each point as the screen is: then the code compiled for the screen serves here as well, as for the floor's mirror (room.ts). */
  private seen: THREE.WebGLRenderTarget;
  /** What the left eye saw, while the right one is being drawn. */
  private left = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  private eye = new THREE.PerspectiveCamera();
  private u: Record<'tLeft' | 'tRight', { value: THREE.Texture }>;
  private keep: THREE.ShaderMaterial; private mix: THREE.ShaderMaterial;
  private sheet: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private page = new THREE.Scene(); private flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private size = new THREE.Vector2(); private side = new THREE.Vector3(); private scale = new THREE.Vector3();
  /** How far away the screen itself is in the picture, in metres, and when it was last looked at. */
  private focus = 0; private half = 0; private last = 0;
  private block = new THREE.Box3(); private ray = new THREE.Ray(); private hit = new THREE.Vector3();

  constructor(private renderer: THREE.WebGLRenderer, private phone: boolean) {
    this.seen = new THREE.WebGLRenderTarget(4, 4, { internalFormat: 'RGBA8', colorSpace: THREE.SRGBColorSpace, samples: renderer.getContext().getContextAttributes()?.antialias ? 4 : 0, stencilBuffer: true });
    (this.seen as unknown as { isXRRenderTarget: boolean }).isXRRenderTarget = true;
    this.u = { tLeft: { value: this.left.texture }, tRight: { value: this.seen.texture } };
    const made = (fragmentShader: string) => new THREE.ShaderMaterial({
      uniforms: this.u, fragmentShader: `uniform sampler2D tLeft, tRight; varying vec2 at; void main() { ${fragmentShader} }`, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    });
    this.keep = made('gl_FragColor = vec4(texture2D(tRight, at).rgb, 1.0);');
    this.mix = made(/* glsl */ `
      vec3 l = texture2D(tLeft, at).rgb, r = texture2D(tRight, at).rgb;
      mat3 forLeft = mat3(0.456100, -0.0400822, -0.0152161, 0.500484, -0.0378246, -0.0205971, 0.176381, -0.0157589, -0.00546856);
      mat3 forRight = mat3(-0.0434706, 0.378476, -0.0721527, -0.0879388, 0.73364, -0.112961, -0.00155529, -0.0184503, 1.2264);
      gl_FragColor = vec4(clamp(forLeft * l + forRight * r, 0.0, 1.0), 1.0);`);
    this.sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mix);
    this.sheet.frustumCulled = false; this.page.add(this.sheet);
    this.eye.userData.apart = true;
  }

  /** Two pictures for one: fewer points in each, on a phone and on a screen with very fine ones. */
  get share(): number { return this.phone ? 0.75 : Math.min(1, 1.5 / (window.devicePixelRatio || 1)); }

  /**
   * Draw what `cam` sees, once from each eye. What is `far` away lands on the screen itself, with what is nearer in front of the glass and the
   * room behind it. Where that changes at once, as when somebody walks past one object to the next, it follows `softly`. `before` is the object the
   * visitor is at: the block under it reaches furthest out of the screen. Answers whether all is as it is to stay.
   */
  look(scene: THREE.Scene, cam: THREE.PerspectiveCamera, far: number, softly: boolean, before: Place | undefined, draw: (eye: THREE.PerspectiveCamera) => void): boolean {
    const r = this.renderer, e = this.eye, now = performance.now(), gap = now - this.last, { x, y } = r.getDrawingBufferSize(this.size);
    this.last = now;
    this.focus = softly && gap < 400 ? this.focus + (far - this.focus) * (1 - Math.exp(-gap / 200)) : far;
    this.seen.setSize(x, y); this.left.setSize(x, y);
    cam.updateMatrixWorld();
    const wide = 2 / cam.projectionMatrix.elements[0], most = this.phone ? DOUBLED.phone : DOUBLED.desk, near = before && !before.room ? this.nearest(cam, before) : Infinity;
    const want = Math.min(APART, this.focus * wide * most.far, near < this.focus ? (wide * most.near) / (1 / near - 1 / this.focus) : Infinity) / 2;
    const half = (this.half = gap < 400 && this.half ? this.half + (want - this.half) * (1 - Math.exp(-gap / 200)) : want);
    e.fov = cam.fov; e.aspect = cam.aspect; e.zoom = cam.zoom; e.near = cam.near; e.far = cam.far;
    const auto = scene.matrixWorldAutoUpdate;
    for (const to of [-1, 1]) {
      cam.matrixWorld.decompose(e.position, e.quaternion, this.scale);
      e.position.addScaledVector(this.side.set(1, 0, 0).applyQuaternion(e.quaternion), to * half); e.updateMatrixWorld();
      // both look straight ahead, each through a window that is moved aside, so that the two windows are one where the focus is
      e.projectionMatrix.copy(cam.projectionMatrix); e.projectionMatrix.elements[8] -= (to * half * cam.projectionMatrix.elements[0]) / this.focus;
      e.projectionMatrixInverse.copy(e.projectionMatrix).invert();
      r.setRenderTarget(this.seen); draw(e);
      // nothing has moved between the one eye and the other
      scene.matrixWorldAutoUpdate = false;
      this.sheet.material = to < 0 ? this.keep : this.mix;
      r.setRenderTarget(to < 0 ? this.left : null); r.render(this.page, this.flat);
    }
    scene.matrixWorldAutoUpdate = auto;
    return Math.abs(far / this.focus - 1) < 0.005 && Math.abs(want / half - 1) < 0.01;
  }

  /** How far from the eye the block of an object is where it is nearest in the picture. */
  private nearest(cam: THREE.PerspectiveCamera, p: Place): number {
    const half = p.plinth.w / 2, far = deep(p.plinth) / 2; this.block.min.set(p.x - half, FLOOR, p.z - far); this.block.max.set(p.x + half, TOP + p.rise, p.z + far);
    let least = Infinity; const { origin, direction } = this.ray;
    origin.setFromMatrixPosition(cam.matrixWorld); this.side.setFromMatrixColumn(cam.matrixWorld, 2);
    for (const x of [-1, -0.5, 0, 0.5, 1]) for (const y of [-1, 0]) {
      direction.set(x, y, 0.5).unproject(cam).sub(origin).normalize();
      if (this.ray.intersectBox(this.block, this.hit)) least = Math.min(least, -this.hit.sub(origin).dot(this.side));
    }
    return least;
  }

  dispose(): void { this.seen.dispose(); this.left.dispose(); this.sheet.geometry.dispose(); this.keep.dispose(); this.mix.dispose(); }
}
