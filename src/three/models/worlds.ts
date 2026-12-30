import { G, THREE, type V3 } from '../kit';
import { dots, now } from '../../sims/draw';

/**
 * What the screens of the CAVE show: four small worlds, one after the other, and the four pictures of each, drawn as the
 * computers of the first CAVE drew them. Every screen is a window. For each a picture is made of what the tracked eye
 * would see through it, with a view that is skewed until its edges are the edges of the screen (Cruz-Neira, Sandin and
 * DeFanti, SIGGRAPH 93). Laid side by side the four join into one scene for that eye, and for that eye alone.
 *
 * The worlds are new drawings of what was shown in 1992 and 1993, after the films of the laboratory:
 *   snowstorm  Dan Sandin's field of flow over red and white tiles, here Lorenz's, with its tracers and a green ribbon
 *   molecule   a protein of green sticks over a net of blue lines, into which a blue ball looks for a way
 *   fractal    the Fractal Explorer's blue splinters, which come together and fly apart
 *   blue room  the first demonstration: a violet pillar on blue tiles, out of which green splinters fly. Here they
 *              settle for a while and spell the time
 *
 * Everything is in metres, on the floor of the room: its middle is x = z = 0, its open side is towards +z.
 */

/** The four screens as windows: lower left, lower right and upper left corner as someone inside sees them. The floor's top edge is at the back. */
export interface Pane { a: V3; b: V3; c: V3 }

const HEAD = /* glsl */ `uniform float uT, uOn; uniform vec3 uEye;`;
const seeded = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

/** One straight piece of a stick or a thread. */
interface Rod { a: V3; b: V3; c: V3; r: number; s0?: number; s1?: number; da?: V3; db?: V3; run?: V3; flat?: boolean }
interface World { group: THREE.Group; long: number; glow: THREE.Color; tick?: (t: number, eye: THREE.Vector3) => void }

export class Worlds {
  /** The four pictures, two by two: for whoever stands among them, and smaller for the left and for the right eye of the one who is watched there from outside. */
  readonly seen: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  /** What colour the light of the world now on is, and how bright. */
  readonly glow = new THREE.Color(0.5, 0.5, 0.8);
  private sheet: THREE.WebGLRenderTarget;
  private corner = new THREE.Vector2();
  private part = new THREE.Box2(new THREE.Vector2(), new THREE.Vector2());
  private backdrop = new THREE.Color();
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera();
  private u = { uT: { value: 0 }, uOn: { value: 1 }, uEye: { value: new THREE.Vector3() } };
  private worlds: World[];
  private whole: number;
  private last = -1;

  constructor(private panes: Pane[], private y0: number, cell: number) {
    const flat = { colorSpace: THREE.NoColorSpace, magFilter: THREE.LinearFilter };
    const target = (n: number) => new THREE.WebGLRenderTarget(n * 2, n * 2, { ...flat, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 4 });
    this.seen = [target(cell), target(cell * 0.75), target(cell * 0.75)];
    // each picture is drawn on this sheet, with soft edges, and then copied to its place among the four
    this.sheet = new THREE.WebGLRenderTarget(cell, cell, { ...flat, samples: 4, minFilter: THREE.LinearFilter });
    this.cam.matrixAutoUpdate = false; this.scene.matrixWorldAutoUpdate = true;
    this.worlds = [this.snowstorm(), this.molecule(), this.fractal(), this.blueRoom()];
    this.whole = this.worlds.reduce((s, w) => s + w.long, 0);
    for (const w of this.worlds) this.scene.add(w.group);
  }

  dispose(): void {
    this.seen.forEach((t) => t.dispose()); this.sheet.dispose();
    this.scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (o as THREE.InstancedMesh).dispose?.(); (m.material as THREE.Material | undefined)?.dispose(); });
  }

  /** Set the worlds to this moment. */
  at(t: number, eye: THREE.Vector3): void {
    let s = ((t % this.whole) + this.whole) % this.whole, i = 0;
    while (s >= this.worlds[i].long) s -= this.worlds[i++].long;
    const w = this.worlds[i];
    if (i !== this.last) { this.worlds.forEach((q, k) => { q.group.visible = k === i; }); this.last = i; }
    const on = Math.min(1, s / 0.9, (w.long - s) / 0.9);
    this.u.uT.value = s; this.u.uOn.value = on * on * (3 - 2 * on); this.u.uEye.value.copy(eye);
    w.tick?.(s, eye);
    this.glow.copy(w.glow).multiplyScalar(0.15 + 0.85 * on);
  }

  /** Draw the pictures of the screens in `which` for one eye into one of the three sets. */
  draw(renderer: THREE.WebGLRenderer, camera: THREE.Camera, eye: THREE.Vector3, set: 0 | 1 | 2, which: number[]): void {
    if (!which.length) return;
    const t = this.seen[set], n = t.width / 2, was = { t: renderer.getRenderTarget(), xr: renderer.xr.enabled, auto: renderer.autoClear, s: renderer.shadowMap.needsUpdate, a: renderer.shadowMap.autoUpdate, clear: renderer.getClearAlpha() };
    renderer.getClearColor(this.backdrop);
    renderer.xr.enabled = false; renderer.shadowMap.needsUpdate = renderer.shadowMap.autoUpdate = false;
    this.u.uEye.value.copy(eye); renderer.initRenderTarget(t);
    this.sheet.viewport.set(0, 0, n, n); this.sheet.scissor.set(0, 0, n, n); this.part.max.set(n, n);
    which.forEach((i, k) => {
      this.window(this.panes[i], eye);
      renderer.setRenderTarget(this.sheet); renderer.autoClear = false; renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(this.scene, this.cam);
      // the smaller copies for looking at it from afar are made once all of them are there
      t.texture.generateMipmaps = k === which.length - 1;
      renderer.copyTextureToTexture(this.sheet.texture, t.texture, this.part, this.corner.set((i % 2) * n, (i >> 1) * n));
    });
    renderer.setRenderTarget(was.t); renderer.setClearColor(this.backdrop, was.clear); renderer.autoClear = was.auto;
    // in a headset each eye has its own part of the picture, which was forgotten on the way
    const part = (camera as THREE.PerspectiveCamera).viewport; if (part) renderer.state.viewport(part);
    renderer.xr.enabled = was.xr; renderer.shadowMap.needsUpdate = was.s; renderer.shadowMap.autoUpdate = was.a;
  }

  private v = Array.from({ length: 7 }, () => new THREE.Vector3());
  /** A view from the eye through a window, skewed so that the window fills the picture (Kooima's construction). */
  private window(p: Pane, eye: THREE.Vector3): void {
    const [a, b, c, r, up, n, d] = this.v, cam = this.cam, near = 0.02;
    a.set(...p.a); b.set(...p.b); c.set(...p.c);
    r.subVectors(b, a); const w = r.length(); r.divideScalar(w); up.subVectors(c, a); const h = up.length(); up.divideScalar(h); n.crossVectors(r, up);
    d.subVectors(a, eye); const deep = Math.max(0.05, -d.dot(n)), k = near / deep, l = d.dot(r) * k, lo = d.dot(up) * k;
    cam.projectionMatrix.makePerspective(l, l + w * k, lo + h * k, lo, near, 90); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.matrixWorld.makeBasis(r, up, n).setPosition(eye); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); cam.matrix.copy(cam.matrixWorld);
  }

  // ---------- what they are drawn with ----------

  private ink(vertex: string, fragment: string, more: Partial<THREE.ShaderMaterialParameters> = {}): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({ ...more, uniforms: { ...this.u, ...(more.uniforms ?? {}) }, toneMapped: false, vertexShader: HEAD + vertex, fragmentShader: HEAD + fragment });
  }
  /** The ground, as far as one can see. `paint` works out its colour at p, in metres; fw is how much of it one dot of the picture covers. */
  private ground(paint: string): THREE.Mesh {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(160, 160).rotateX(-Math.PI / 2).translate(0, this.y0, 0), this.ink(
      'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
      `varying vec3 vP;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      // how much of the dot lies inside squares as wide as \`part\` of their pitch
      float squares(vec2 q, float part, vec2 fw) { vec2 d = abs(fract(q) - 0.5), e = clamp((part * 0.5 - d) / max(fw, 1e-4) + 0.5, 0.0, 1.0); return mix(e.x * e.y, part * part, clamp(max(fw.x, fw.y) * 1.5 - 0.5, 0.0, 1.0)); }
      void main() { vec2 p = vP.xz; float far = length(vP - uEye); vec3 c; ${paint} gl_FragColor = vec4(c * uOn, 1.0); }`));
    m.frustumCulled = false; return m;
  }
  /**
   * Sticks and threads: each a strip that turns its face to the eye and is shaded like a round rod. A thread knows how far
   * down its line each corner lies, and `run` says in how many pieces it is shown, how fast they travel, and which part
   * of the way is filled. A flat one is a ribbon.
   */
  private rods(list: Rod[]): THREE.Mesh {
    const n = list.length, make = (k: number) => new Float32Array(n * 4 * k), pos = make(3), dir = make(3), col = make(3), par = make(4), run = make(3), idx: number[] = [];
    list.forEach((q, i) => {
      const d = [q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]];
      for (let k = 0; k < 4; k++) { const end = k > 1, v = i * 4 + k, o = v * 3; pos.set(end ? q.b : q.a, o); dir.set((end ? q.db : q.da) ?? d, o); col.set(q.c, o); run.set(q.run ?? [0, 0, 1], o); par.set([k % 2 ? 1 : -1, q.r, end ? q.s1 ?? 1 : q.s0 ?? 0, q.flat ? 1 : 0], v * 4); }
      const v = i * 4; idx.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    });
    const g = new THREE.BufferGeometry(); g.setIndex(idx);
    ([['position', pos, 3], ['way', dir, 3], ['tint', col, 3], ['par', par, 4], ['run', run, 3]] as const).forEach(([name, a, k]) => g.setAttribute(name, new THREE.BufferAttribute(a, k)));
    const m = new THREE.Mesh(g, this.ink(`attribute vec3 way, tint, run; attribute vec4 par; varying vec3 vC, vR; varying vec4 vS;
      void main() {
        vec3 p = (modelMatrix * vec4(position, 1.0)).xyz, d = mat3(modelMatrix) * way, to = uEye - p; float far = length(to);
        // never thinner than a dot or so of the picture
        float r = max(par.y, far * 0.0014);
        vec3 side = normalize(cross(d, to) + 1e-6);
        vC = tint * min(1.0, 0.45 + par.y / r * 0.55); vS = vec4(par.x, par.z, far, par.w); vR = run;
        gl_Position = projectionMatrix * viewMatrix * vec4(p + side * par.x * r, 1.0);
      }`, `varying vec3 vC, vR; varying vec4 vS;
      void main() {
        // a tracer is thick at its head and runs out behind it
        float wide = fwidth(vS.x), f = fract(vS.y * vR.x - uT * vR.y), k = vR.z > 0.99 ? 1.0 : (f - 1.0 + vR.z) / vR.z; if (k < 0.0) discard;
        float slim = vS.w > 0.5 ? 1.0 : 0.12 + 0.88 * k, x = vS.x / slim, a = clamp((1.0 - abs(x)) / max(wide / slim, 1e-3) + 0.5, 0.0, 1.0); if (a < 0.1) discard;
        float round_ = sqrt(max(0.0, 1.0 - x * x)); vec3 c = vC * (0.3 + 0.7 * round_) + vec3(0.25) * pow(round_, 14.0);
        if (vS.w > 0.5) c = mix(vC * 0.5, vC, smoothstep(0.98, 0.86, abs(vS.x))) * (0.72 + 0.28 * sin(vS.y * 800.0));
        gl_FragColor = vec4(c * uOn * exp(-max(vS.z - 3.0, 0.0) * 0.05), a);
      }`, { side: THREE.DoubleSide, alphaToCoverage: true }));
    m.frustumCulled = false; return m;
  }
  /** Solid things with flat faces, lit from one side and a little from the eye. */
  private solid(geo: THREE.BufferGeometry, colour: THREE.ColorRepresentation, move = '', attrs = '', smooth = false): THREE.Mesh {
    const m = new THREE.Mesh(geo, this.ink(`${attrs} attribute vec3 tint; varying vec3 vN, vP, vC; void main() { vec3 q = position, n = normal; vC = tint; ${move} vec4 p = modelMatrix * vec4(q, 1.0); vP = p.xyz; vN = mat3(modelMatrix) * n; gl_Position = projectionMatrix * viewMatrix * p; }`,
      `uniform vec3 uC; varying vec3 vN, vP, vC; void main() {
        vec3 n = ${smooth ? 'normalize(vN)' : 'normalize(cross(dFdx(vP), dFdy(vP)))'}, e = normalize(uEye - vP); if (dot(n, e) < 0.0) n = -n;
        float d = 0.22 + 0.55 * max(0.0, dot(n, normalize(vec3(-0.4, 0.85, 0.5)))) + 0.38 * max(0.0, dot(n, e));
        vec3 c = uC * vC * d + vec3(0.5) * pow(max(0.0, dot(reflect(-e, n), normalize(vec3(-0.4, 0.85, 0.5)))), 24.0);
        gl_FragColor = vec4(c * uOn, 1.0); }`, { side: THREE.DoubleSide, uniforms: { uC: { value: new THREE.Color(colour) } } }));
    if (!geo.attributes.tint) geo.setAttribute('tint', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3).fill(1), 3));
    m.frustumCulled = false; return m;
  }
  private readonly tiles = `
    vec2 q = p / 0.62, fw = fwidth(q); vec2 id = floor(q); float odd = mod(id.x + id.y, 2.0), on = squares(q, 0.6, fw), blur = clamp(max(fw.x, fw.y) * 1.2 - 0.25, 0.0, 1.0);
    vec3 pale = vec3(0.66, 0.73, 1.0) * (0.86 + 0.14 * hash(id)), red = vec3(0.82, 0.1, 0.12) * (0.8 + 0.2 * hash(id + 7.0));
    c = mix(mix(pale, red, odd), vec3(0.6, 0.38, 0.52), blur) * on * exp(-max(far - 2.0, 0.0) * 0.045);`;

  // ---------- the worlds ----------

  private snowstorm(): World {
    // Lorenz's equations, followed for a long while. The two wings stand up, over the tiles and in the middle of the room
    const walk = (x: number, y: number, z: number, n: number, dt: number): V3[] => {
      const out: V3[] = [];
      for (let i = -200; i < n; i++) { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - (8 / 3) * z; x += dx * dt; y += dy * dt; z += dz * dt; if (i >= 0) out.push([x * 0.062, this.y0 + 0.2 + z * 0.052, -1.5 + y * 0.036]); }
      return out;
    };
    const lie = (pts: V3[], i: number): V3 => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; };
    const thread = (pts: V3[], r: number, c: V3, run: V3, flat = false): Rod[] => pts.slice(1).map((b, i) => ({ run, flat, a: pts[i], b, c, r, s0: i / pts.length, s1: (i + 1) / pts.length, da: lie(pts, i), db: lie(pts, i + 1) }));
    return {
      long: 34, glow: new THREE.Color(0.62, 0.5, 0.72),
      group: G.group(this.ground(this.tiles),
        this.rods([
          ...thread(walk(1, 1, 20, 1300, 0.016), 0.0065, [0.9, 0.95, 1], [24, 0.5, 0.62]),
          ...thread(walk(-6, -4, 26, 1000, 0.018), 0.011, [0.62, 0.8, 1], [250, 1.5, 0.16]),
          ...thread(walk(3, 5, 24, 520, 0.0135), 0.055, [0.3, 0.86, 0.2], [1, 0.05, 0.45], true),
        ])),
    };
  }

  private molecule(): World {
    const rnd = seeded(7), list: Rod[] = [], GREEN: V3 = [0.16, 0.95, 0.28], BLUE: V3 = [0.25, 0.4, 1], RED: V3 = [1, 0.3, 0.3], PINK: V3 = [0.8, 0.45, 0.85];
    let p = new THREE.Vector3(0.2, 0.1, 0); const d = new THREE.Vector3(1, 0, 0), q = new THREE.Vector3(), L = 0.105;
    const jump = (v: THREE.Vector3, bend: number) => v.add(q.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(bend)).normalize();
    const stick = (a: THREE.Vector3, b: THREE.Vector3, c: V3) => list.push({ a: a.toArray() as V3, b: b.toArray() as V3, c, r: 0.0105 });
    for (let i = 0; i < 330; i++) {
      // a chain that wanders, and turns back where it leaves its ball
      jump(d, 1.5); if (p.length() > 0.85) d.addScaledVector(q.copy(p).normalize(), -0.9).normalize();
      const next = p.clone().addScaledVector(d, L), mid = p.clone().lerp(next, 0.5);
      if (i % 3 === 0) { stick(p, mid, GREEN); stick(mid, next, BLUE); } else stick(p, next, GREEN);
      if (i % 3 === 1) { let s = next.clone(); const e = d.clone(); for (let k = 0, n = 1 + Math.floor(rnd() * 3); k < n; k++) { jump(e, 2.4); const f = s.clone().addScaledVector(e, L * 0.85); stick(s, f, k === n - 1 ? [RED, PINK, BLUE, GREEN][Math.floor(rnd() * 4)] : GREEN); s = f; } }
      p = next;
    }
    const body = this.rods(list); body.position.set(0, this.y0 + 1.72, -1.0);
    const ball = this.solid(new THREE.SphereGeometry(0.085, 28, 20), 0x3a8cff, '', '', true);
    // the net bends up towards its sides, like cloth held at its edge
    const net = new THREE.Mesh(new THREE.PlaneGeometry(9, 9, 36, 36).rotateX(-Math.PI / 2), this.ink(
      'varying vec3 vP; varying vec2 vQ; void main() { vec3 q = position; vQ = q.xz; float e = max(abs(q.x), abs(q.z + 1.2)); q.y = ' + this.y0.toFixed(3) + ' + 0.9 * smoothstep(2.3, 4.6, e); vP = q; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0); }',
      'varying vec3 vP; varying vec2 vQ; void main() { vec2 g = abs(fract(vQ / 0.25 - 0.5) - 0.5) / max(fwidth(vQ / 0.25), vec2(1e-4)); float l = 1.0 - clamp(min(g.x, g.y) - 0.35, 0.0, 1.0); float far = length(vP - uEye); if (l < 0.02) discard; gl_FragColor = vec4(vec3(0.1, 0.13, 1.0) * uOn * exp(-max(far - 2.5, 0.0) * 0.1), l); }', { transparent: true, side: THREE.DoubleSide }));
    net.frustumCulled = false;
    return {
      long: 30, glow: new THREE.Color(0.16, 0.36, 0.62), group: G.group(net, body, ball),
      tick: (t) => {
        body.rotation.set(0.18 * Math.sin(t * 0.21), t * 0.17, 0); body.updateMatrixWorld();
        // the ball comes from far off, feels its way round and slips in
        const k = THREE.MathUtils.smoothstep(t, 2, 24), a = t * 0.7, r = 1.2 - 1.08 * k;
        ball.position.set(Math.cos(a) * r, this.y0 + 1.72 + 0.35 * Math.sin(t * 0.9) * (1 - k), -1.0 + Math.sin(a) * r * 0.55); ball.updateMatrixWorld();
      },
    };
  }

  private fractal(): World {
    // a pyramid out of four pyramids, five times over. Each splinter knows where it belongs and flies off along that line
    const rnd = seeded(21), C: V3[] = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], pos: number[] = [], home: number[] = [], spin: number[] = [], tint: number[] = [];
    const put = (x: number, y: number, z: number, s: number, deep: number) => {
      if (deep) { for (const c of C) put(x + (c[0] * s) / 2, y + (c[1] * s) / 2, z + (c[2] * s) / 2, s / 2, deep - 1); return; }
      const hot = rnd() < 0.07, l = 0.55 + 0.45 * rnd(), k = s * 1.02, w = rnd() * 6.28, col = hot ? [0.95, 0.22, 0.12] : [0.24 * l, 0.36 * l, l];
      for (const f of [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]]) for (const i of f) { pos.push(C[i][0] * k, C[i][1] * k, C[i][2] * k); home.push(x, y, z); spin.push(w); tint.push(...col); }
    };
    put(0, 0, 0, 1, 5);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3)); g.setAttribute('home', new THREE.Float32BufferAttribute(home, 3)); g.setAttribute('spin', new THREE.Float32BufferAttribute(spin, 1)); g.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 3));
    const body = this.solid(g, 0xffffff, `float go = uT * 0.36 + 0.9, o = 0.5 - 0.5 * cos(go); o = o * o * 1.5; float w = spin + uT * (0.4 + fract(spin * 7.0)) * step(0.01, o);
      float cw = cos(w * o), sw = sin(w * o); q = vec3(q.x * cw - q.z * sw, q.y, q.x * sw + q.z * cw) * (1.0 + 1.5 * o); q.xy = mat2(cw, sw, -sw, cw) * q.xy;
      q += home * (1.0 + o * (1.0 + 1.6 * fract(spin * 3.3))) + 0.12 * o * vec3(sin(uT + spin), cos(uT * 0.8 + spin * 2.0), sin(uT * 0.7 + spin * 3.0));`, 'attribute vec3 home; attribute float spin;');
    body.position.set(0, this.y0 + 1.55, -0.7); body.scale.setScalar(0.98);
    return { long: 26, glow: new THREE.Color(0.3, 0.34, 0.85), group: G.group(this.ground(`
      vec2 q = p / 0.5, fw = fwidth(q); vec2 id = floor(q); float on = squares(q, 0.93, fw), h = hash(id);
      c = mix(vec3(0.07, 0.08, 0.16), vec3(0.2, 0.23, 0.44), h * h) * mix(1.0, on, 0.8) * exp(-max(far - 1.5, 0.0) * 0.1);`), body), tick: (t) => { body.rotation.set(0.35 + 0.1 * Math.sin(t * 0.3), t * 0.22, 0.2); } };
  }

  private blueRoom(): World {
    const N = 88, floor = this.ground(`
      vec2 q = p / 0.7, fw = fwidth(q); vec2 id = floor(q); float on = squares(q, 0.9, fw), h = hash(id);
      vec3 tone = mix(vec3(0.13, 0.15, 0.8), vec3(0.3, 0.16, 0.85), step(0.86, h)) * (0.72 + 0.28 * fract(h * 17.0));
      c = tone * on; float up = exp(-far * 0.055); c = mix(vec3(0.08, 0.2, 0.62), c, up);`);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), this.ink('varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + uEye, 1.0); }',
      'varying vec3 vP; void main() { vec3 d = normalize(vP); float h = max(d.y, 0.0), s = max(0.0, dot(d, normalize(vec3(0.25, 0.1, -1.0)))); vec3 c = mix(vec3(0.08, 0.2, 0.62), vec3(0.012, 0.012, 0.1), smoothstep(0.0, 0.45, h)) + vec3(0.12, 0.26, 0.5) * pow(s, 14.0); gl_FragColor = vec4(c * uOn, 1.0); }', { side: THREE.BackSide, depthWrite: false }));
    sky.frustumCulled = false; sky.renderOrder = -1;
    const PX = 0.72, PZ = -0.72, PH = 1.12, post = new THREE.CylinderGeometry(0.125, 0.19, PH, 4, 1).rotateY(Math.PI / 4).translate(PX, this.y0 + PH / 2, PZ);
    // the splinters: bent triangles, each with a place, a turn and a size of its own
    const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.05, 0.012, -0.043, -0.03, -0.006, 0.043, -0.03, -0.006, 0, 0.05, 0.012, 0.043, -0.03, -0.006, 0, -0.012, 0.028], 3)); tri.computeVertexNormals();
    const inst = new THREE.InstancedMesh(tri, this.ink(`varying vec3 vN, vP, vC; void main() { vC = vec3(0.7 + 0.3 * fract(float(gl_InstanceID) * 0.37)); vec4 p = instanceMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,
      'varying vec3 vP, vC; void main() { vec3 n = normalize(cross(dFdx(vP), dFdy(vP))), e = normalize(uEye - vP); float d = 0.42 + 0.58 * abs(dot(n, e)); gl_FragColor = vec4(vec3(0.1, 0.92, 0.36) * vC * d * uOn, 1.0); }', { side: THREE.DoubleSide }), N);
    inst.frustumCulled = false;
    const rnd = seeded(5), own = Array.from({ length: N }, () => [rnd(), rnd(), rnd(), rnd(), rnd()]), spot = Array.from({ length: N }, () => new THREE.Vector3());
    let text = '', used = 0;
    const m = new THREE.Matrix4(), e = new THREE.Euler(), quat = new THREE.Quaternion(), still = new THREE.Quaternion(), at = new THREE.Vector3(), size = new THREE.Vector3(), fly = new THREE.Vector3(), W = 0.095;
    return {
      long: 40, glow: new THREE.Color(0.2, 0.26, 0.82), group: G.group(sky, floor, this.solid(post, 0x9a45e6), inst),
      tick: (t, eye) => {
        const hh = now().hhmm;
        if (hh !== text) { text = hh; const d = dots(hh); used = 0; for (let y = 0; y < 7; y++) for (let x = 0; x < d.w; x++) if (d.on(x, y) && used < N) spot[used++].set((x - (d.w - 1) / 2) * W, this.y0 + 1.86 - (y - 3) * W, -1); }
        own.forEach((o, i) => {
          // out of the pillar one after the other, round and about, into line, and off again
          const born = 0.6 + (i / N) * 7, age = t - born, up = THREE.MathUtils.smoothstep(age, 0, 1.6), a = age * (0.45 + 0.5 * o[0]) * (o[1] < 0.5 ? -1 : 1) + o[2] * 6.28, r = (0.35 + 1.15 * o[3]) * THREE.MathUtils.smoothstep(age, 0, 4);
          fly.set(PX * (1 - up * 0.8) + Math.cos(a) * r, this.y0 + PH + 0.1 + up * (0.35 + 0.75 * o[4]) + 0.16 * Math.sin(age * 1.9 + o[0] * 9), PZ + Math.sin(a) * r * 0.75);
          const late = i / N, set = i < used ? THREE.MathUtils.smootherstep(t, 12 + late * 2, 14.6 + late * 2) * (1 - THREE.MathUtils.smootherstep(t, 32 + late, 34 + late)) : 0;
          // those that are not needed for the figures keep well away from them
          if (i >= used) { const k = THREE.MathUtils.smoothstep(t, 11, 15) * (1 - THREE.MathUtils.smoothstep(t, 32, 35)); fly.y -= k * 0.75; fly.z -= k * 0.5; }
          // they shy away from the head of whoever stands among them
          const near = fly.distanceTo(eye); if (near < 0.55) fly.addScaledVector(at.subVectors(fly, eye).normalize(), 0.55 - near);
          at.lerpVectors(fly, spot[i], set); quat.setFromEuler(e.set(age * (1 + o[1] * 3), age * (1.4 + o[2] * 2), age)).slerp(still, set);
          inst.setMatrixAt(i, m.compose(at, quat, size.setScalar(age < 0 ? 0 : (0.85 + 0.5 * o[4]) * (1 - set) + set * 1.16)));
        });
        inst.instanceMatrix.needsUpdate = true;
      },
    };
  }
}
