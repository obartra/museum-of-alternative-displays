import { G, M, NOISE, Swarm, halo, screen, THREE, type Built } from '../kit';
import { crafted } from '../craft';
import { plinthOf } from '../plinths';
import { realSize } from '../scale';
import { lens } from '../parts';
import { now } from '../../sims/draw';
import { fused } from './h3';

/** The lantern of hall 4. Its two older neighbours, the dark chamber and the shadow play, have rooms and files of their own: obscura.ts and shadows.ts. */

/** A night scene painted on glass, as lantern slides were: a round picture in a black mask, with a church clock that shows the time. */
function paintSlide(c: CanvasRenderingContext2D, W: number, h: number, m: number, which: number): void {
  // thin washes of colour on glass, so the paint is clear where it is light and dense where it is dark. The same picture by evening and by moonlight
  const chance = (i: number) => { const v = Math.sin(i * 91.7 + which * 13.1) * 43758.5453; return v - Math.floor(v); };
  const wash = (x0: number, y0: number, x1: number, y1: number, ...stops: string[]) => { const g = c.createLinearGradient(W * x0, W * y0, W * x1, W * y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
  const shape = (pts: [number, number][], fill: string | CanvasGradient) => { c.fillStyle = fill; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(W * x, W * y) : c.moveTo(W * x, W * y))); c.closePath(); c.fill(); };
  c.fillStyle = '#000'; c.fillRect(0, 0, W, W);
  c.save(); c.beginPath(); c.arc(W / 2, W / 2, W * 0.46, 0, Math.PI * 2); c.clip();
  c.fillStyle = which ? wash(0, 0.04, 0, 0.8, '#0f1a44', '#223a72', '#4a6c9c', '#8aa4bc') : wash(0, 0.04, 0, 0.8, '#2c2350', '#6b3a62', '#bd5f56', '#f0a562');
  c.fillRect(0, 0, W, W);
  // the moon, or a low sun, and the sky lit about it
  const mx = W * (which ? 0.74 : 0.26), my = W * (which ? 0.25 : 0.36), glow = c.createRadialGradient(mx, my, 0, mx, my, W * 0.34);
  glow.addColorStop(0, which ? 'rgba(230,236,226,.75)' : 'rgba(255,226,150,.85)'); glow.addColorStop(0.2, which ? 'rgba(190,210,226,.3)' : 'rgba(255,190,110,.4)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = glow; c.fillRect(0, 0, W, W);
  c.fillStyle = which ? '#f6f1d8' : '#ffe6a4'; c.beginPath(); c.arc(mx, my, W * 0.045, 0, 7); c.fill();
  // long clouds, each a few strokes of a soft brush
  for (let i = 0; i < 26; i++) {
    const x = chance(i), y = 0.14 + 0.42 * chance(i + 40), l = 0.06 + 0.13 * chance(i + 80);
    c.fillStyle = which ? `rgba(${i % 3 ? '16,26,62' : '176,196,214'},${0.1 + 0.12 * chance(i + 9)})` : `rgba(${i % 3 ? '92,40,74' : '255,206,150'},${0.12 + 0.16 * chance(i + 9)})`;
    c.beginPath(); c.ellipse(W * x, W * y, W * l, W * (0.006 + 0.011 * chance(i + 20)), -0.04, 0, 7); c.fill();
  }
  // hills, then far roofs in the haze, then the near ones
  const hill = (y: number, a: number, f: number, fill: string) => shape([[0, 1], ...Array.from({ length: 41 }, (_, i): [number, number] => [i / 40, y - a * Math.sin(i * f + which) - a * 0.5 * Math.sin(i * f * 2.3 + 1)]), [1, 1]], fill);
  hill(0.64, 0.03, 0.17, which ? '#36527e' : '#8c4860'); hill(0.69, 0.02, 0.23, which ? '#28406a' : '#6c3650');
  const lamp = (x: number, y: number, w: number, tall: number) => { const g = c.createRadialGradient(W * x, W * y, 0, W * x, W * y, W * w * 3); g.addColorStop(0, 'rgba(255,196,96,.5)'); g.addColorStop(1, 'rgba(255,170,70,0)'); c.fillStyle = g; c.fillRect(W * (x - w * 3), W * (y - w * 3), W * w * 6, W * w * 6); c.fillStyle = '#ffdc8e'; c.fillRect(W * (x - w / 2), W * (y - tall / 2), W * w, W * tall); c.fillStyle = 'rgba(60,30,14,.8)'; c.fillRect(W * (x - w * 0.07), W * (y - tall / 2), W * w * 0.14, W * tall); };
  for (const [row, base, size, walls, tiles] of [[0, 0.76, 0.06, which ? '#22365c' : '#5e3046', which ? '#1b2c4e' : '#4c2438'], [1, 0.9, 0.105, which ? '#18243c' : '#3c2028', which ? '#111a2e' : '#2a141a']] as const) {
    for (let i = 0, x = -0.03; x < 1.02; i++) {
      const n = i + row * 50, w = size * (0.9 + 0.7 * chance(n)), y = base - size * (0.7 + 0.7 * chance(n + 7)), peak = size * (0.4 + 0.5 * chance(n + 3));
      shape([[x, 1], [x, y], [x + w, y], [x + w, 1]], walls); shape([[x - size * 0.08, y], [x + w * 0.22, y - peak], [x + w * 0.78, y - peak], [x + w + size * 0.08, y]], tiles);
      // the side toward the light catches it along the roof
      c.strokeStyle = which ? 'rgba(170,196,220,.4)' : 'rgba(255,176,112,.5)'; c.lineWidth = W * 0.0035; c.beginPath(); c.moveTo(W * (x + w * 0.22), W * (y - peak)); c.lineTo(W * (x + w * 0.78), W * (y - peak)); c.stroke();
      if (chance(n + 11) > 0.4) shape([[x + w * 0.62, y - peak * 0.5], [x + w * 0.62, y - peak * 1.6], [x + w * 0.72, y - peak * 1.6], [x + w * 0.72, y - peak * 0.5]], tiles);
      if (Math.abs(x + w / 2 - 0.5) > 0.12) for (const u of [0.3, 0.7]) if (chance(n * 3 + u * 10) > 0.42) lamp(x + w * u, y + size * 0.36, size * 0.15, size * 0.24);
      x += w * 1.04;
    }
  }
  // the tower: two faces, one toward the light, a string course, a belfry with its arches, and a slated spire
  const lit = which ? '#4a5f80' : '#8a4c44', shade = which ? '#1a2742' : '#3a1d26', L = which ? 1 : 0, face = (x0: number, x1: number, y0: number, y1: number, on: boolean) => shape([[x0, y1], [x0, y0], [x1, y0], [x1, y1]], on ? lit : shade);
  face(0.425, 0.5, 0.3, 1, !L); face(0.5, 0.575, 0.3, 1, !!L);
  c.fillStyle = wash(0, 0.55, 0, 0.92, 'rgba(20,10,14,0)', 'rgba(14,8,12,.75)'); c.fillRect(W * 0.425, W * 0.3, W * 0.15, W * 0.7);
  for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(${i % 2 ? '255,220,190' : '10,6,12'},.09)`; c.fillRect(W * (0.43 + 0.12 * chance(i + 200)), W * (0.31 + 0.4 * chance(i + 260)), W * 0.02, W * 0.007); }
  for (const y of [0.3, 0.505]) shape([[0.412, y + 0.012], [0.412, y - 0.006], [0.588, y - 0.006], [0.588, y + 0.012]], which ? '#7088a4' : '#c07a5c');
  shape([[0.415, 0.295], [0.5, 0.09], [0.5, 0.295]], L ? '#101a30' : '#6c3440'); shape([[0.5, 0.295], [0.5, 0.09], [0.585, 0.295]], L ? '#3a5072' : '#26131e');
  c.strokeStyle = which ? '#a8bccc' : '#ffc48a'; c.lineWidth = W * 0.004; c.beginPath(); c.moveTo(W * 0.5, W * 0.095); c.lineTo(W * 0.5, W * 0.06); c.moveTo(W * 0.488, W * 0.074); c.lineTo(W * 0.512, W * 0.074); c.stroke();
  for (const x of [0.462, 0.538]) { c.fillStyle = '#150c12'; c.beginPath(); c.arc(W * x, W * 0.55, W * 0.016, Math.PI, 0); c.lineTo(W * (x + 0.016), W * 0.605); c.lineTo(W * (x - 0.016), W * 0.605); c.fill(); }
  lamp(0.462, 0.68, 0.017, 0.032); lamp(0.538, 0.74, 0.017, 0.032);
  // the clock face, lit from behind, and its hands at the time of day
  const cx = W / 2, cy = W * 0.4, r = W * 0.062, halo2 = c.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 2.1);
  halo2.addColorStop(0, 'rgba(255,220,140,.5)'); halo2.addColorStop(1, 'rgba(255,190,100,0)'); c.fillStyle = halo2; c.fillRect(cx - r * 2.2, cy - r * 2.2, r * 4.4, r * 4.4);
  c.fillStyle = '#fff0c4'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.strokeStyle = '#3a2214'; c.lineWidth = W * 0.007; c.stroke();
  c.lineCap = 'round'; c.lineWidth = W * 0.004;
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; c.beginPath(); c.moveTo(cx + Math.sin(a) * r * 0.76, cy - Math.cos(a) * r * 0.76); c.lineTo(cx + Math.sin(a) * r * 0.88, cy - Math.cos(a) * r * 0.88); c.stroke(); }
  c.lineWidth = W * 0.008;
  const hand = (a: number, l: number) => { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(a) * l, cy - Math.cos(a) * l); c.stroke(); };
  hand((((h % 12) + m / 60) / 12) * Math.PI * 2, r * 0.48); hand((m / 60) * Math.PI * 2, r * 0.72);
  // a condenser lights the middle of a slide more than its rim
  const rim = c.createRadialGradient(W / 2, W / 2, W * 0.24, W / 2, W / 2, W * 0.465); rim.addColorStop(0, 'rgba(0,0,0,0)'); rim.addColorStop(0.75, 'rgba(0,0,0,.16)'); rim.addColorStop(1, 'rgba(0,0,0,.62)');
  c.fillStyle = rim; c.fillRect(0, 0, W, W);
  c.restore();
}

/**
 * Magic lantern: a tin lantern with a chimney, a lamp inside before a curved mirror, a painted glass slide in the
 * holder and a brass lens, throwing the picture on a sheet at the back of the plinth. Each minute the slide holder
 * is pushed across and the next slide shows the new time. The picture is faint by day and strong in the dark.
 */
export function magicLantern(): Built {
  const root = G.group();
  const LZ = 0.62, LY = 0.5, tin = M.enamel(0x1d1916), brass = M.brass(), black = M.black(), wood = M.wood(0x6b4a2e);
  // a small table for the lantern, at the front, so that the visitor stands behind it as an audience did
  const fixed = G.group(G.rbox(0.7, 0.04, 0.5, 0.01, wood, [0, 0.3, LZ]));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) fixed.add(G.box(0.035, 0.28, 0.035, M.wood(0x6b4a2e, 1), [sx * 0.3, 0.14, LZ + sz * 0.2]));
  // the lantern: a tin box on short legs, a chimney with a cap, a door at the side with a red window
  // japanned sheet: black varnish with a shine, folded at the corners, a rolled edge above and below, and a door at the back
  fixed.add(G.box(0.29, 0.29, 0.29, tin, [0, LY, LZ], 0.006));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) fixed.add(G.rod([sx * 0.145, LY - 0.14, LZ + sz * 0.145], [sx * 0.145, LY + 0.14, LZ + sz * 0.145], 0.0065, tin, 8));
  for (const sy of [-1, 1]) for (const s of [-1, 1]) fixed.add(G.rod([-0.15, LY + sy * 0.143, LZ + s * 0.149], [0.15, LY + sy * 0.143, LZ + s * 0.149], 0.009, tin, 8), G.rod([s * 0.149, LY + sy * 0.143, LZ - 0.15], [s * 0.149, LY + sy * 0.143, LZ + 0.15], 0.009, tin, 8));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) fixed.add(G.cyl(0.012, 0.05, tin, [sx * 0.12, 0.345, LZ + sz * 0.12], 10));
  fixed.add(G.lathe([[0.05, 0], [0.05, 0.2], [0.044, 0.2], [0.044, 0]], tin, 24).translateY(LY + 0.15).translateZ(LZ + 0.03), G.cyl(0.085, 0.03, tin, [0, LY + 0.39, LZ + 0.03], 24, 0.03));
  const stays = new Swarm(new THREE.BoxGeometry(0.007, 0.041, 0.009), tin, 4);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    stays.put(i, 0.047 * Math.cos(a), LY + 0.36, LZ + 0.03 + 0.047 * Math.sin(a), 0, -a, 0);
  }
  stays.done(); fixed.add(stays.mesh);
  for (const y of [LY + 0.2, LY + 0.3]) fixed.add(G.torus(0.052, 0.006, brass, [0, y, LZ + 0.03]).rotateX(Math.PI / 2));
  fixed.add(G.box(0.006, 0.2, 0.2, tin, [0.152, LY, LZ], 0), G.cyl(0.04, 0.01, brass, [0.158, LY, LZ], 20).rotateZ(Math.PI / 2));
  const ember = M.glow(0xff7a2a, 1.4);
  root.add(G.cyl(0.03, 0.004, ember, [0.163, LY, LZ], 20).rotateZ(Math.PI / 2));
  fixed.add(G.box(0.01, 0.03, 0.012, brass, [0.16, LY + 0.06, LZ + 0.08], 0));
  // in front: the slide stage, the brass lens tube with a focusing knob, and the lens
  const SZ = LZ - 0.17;
  fixed.add(G.box(0.26, 0.26, 0.03, tin, [0, LY, SZ], 0.004));
  const tubeZ = SZ - 0.15;
  fixed.add(G.cyl(0.07, 0.24, brass, [0, LY, tubeZ], 24).rotateX(Math.PI / 2), G.cyl(0.078, 0.03, brass, [0, LY, tubeZ - 0.12], 24).rotateX(Math.PI / 2), G.cyl(0.02, 0.04, black, [0.09, LY, tubeZ + 0.04], 12).rotateZ(Math.PI / 2));
  root.add(lens(0.065, [0, LY, tubeZ - 0.13], 0.3, brass));
  // Rack along the barrel and a pinion on the focusing spindle.
  const rack = new Swarm(new THREE.BoxGeometry(0.025, 0.009, 0.005), brass, 16);
  for (let i = 0; i < 16; i++) rack.put(i, 0.064, LY - 0.023, tubeZ - 0.068 + i * 0.009);
  rack.done(); fixed.add(rack.mesh, new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 16)
    .rotateZ(Math.PI / 2).translate(0.075, LY, tubeZ + 0.04), brass));
  // the slide holder: a long wooden frame with two round pictures, pushed across through the stage
  const slideW = 512, slides = [screen(slideW, slideW, 0.97), screen(slideW, slideW, 0.97)];
  const holder = G.group(G.box(0.62, 0.17, 0.016, wood, [0, 0, 0], 0.004));
  slides.forEach((s, i) => {
    const pane = G.plane(0.13, 0.13, new THREE.MeshBasicMaterial({ map: s.tex, transparent: true, opacity: 0.95 }), [i ? 0.16 : -0.16, 0, 0.009]);
    pane.rotation.z = Math.PI; // painted upside down, as a slide must be
    holder.add(pane, G.torus(0.068, 0.006, brass, [i ? 0.16 : -0.16, 0, 0.009]));
  });
  holder.position.set(0, LY, SZ + 0.024);
  holder.userData.moves = true;
  root.add(holder);
  // the sheet at the back of the plinth, on a frame of two poles and a bar
  const SY = 1.2, SH = 1.15, SW = 1.5, SBZ = -0.9;
  fixed.add(G.plane(SW, SH, M.cloth(0xf1ede2), [0, SY, SBZ]));
  for (const sx of [-1, 1]) fixed.add(G.cyl(0.018, SY + SH / 2 + 0.05, wood, [sx * (SW / 2 + 0.03), (SY + SH / 2 + 0.05) / 2, SBZ], 12), G.cyl(0.12, 0.03, wood, [sx * (SW / 2 + 0.03), 0.015, SBZ], 20));
  fixed.add(G.cyl(0.015, SW + 0.12, wood, [0, SY + SH / 2 + 0.02, SBZ], 12).rotateZ(Math.PI / 2));
  root.add(fused(fixed));
  // the picture on the sheet: light added to the cloth, enlarged and the right way up
  const shown = new THREE.MeshBasicMaterial({ map: slides[0].tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xfff0d8 });
  const pic = G.plane(1.05, 1.05, shown, [0, SY, SBZ + 0.004]);
  root.add(pic);
  // the light on its way, seen only where dust drifts through it in a dark room. It leaves the lens narrow and widens until it fills the
  // round of the picture, and at every point it has the colours of the part of the picture that it is about to paint
  const from = new THREE.Vector3(0, LY, tubeZ - 0.145), R0 = 0.05, R1 = 1.05 * 0.46, END = SBZ + 0.006, LONG = from.z - END;
  const throwGeo = new THREE.CylinderGeometry(1, 1, 1, 40, 1).rotateX(Math.PI / 2), tp = throwGeo.attributes.position;
  for (let i = 0; i < tp.count; i++) {
    const k = 0.5 - tp.getZ(i), r = (R0 + (R1 - R0) * k) * 1.02;
    tp.setXYZ(i, tp.getX(i) * r, LY + (SY - LY) * k + tp.getY(i) * r, from.z - LONG * k);
  }
  const beamMat = new THREE.ShaderMaterial({
    uniforms: { tSlide: { value: slides[0].tex as THREE.Texture }, uGain: { value: 0 }, uTime: { value: 0 }, uFrom: { value: from }, uTo: { value: new THREE.Vector3(0, SY, END) }, uR: { value: new THREE.Vector2(R0, R1) } },
    vertexShader: 'varying vec3 vP, vEye; void main() { vP = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform sampler2D tSlide; uniform float uGain, uTime; uniform vec3 uFrom, uTo; uniform vec2 uR; varying vec3 vP, vEye;
      ${NOISE}
      void main() {
        // where the line of sight enters the beam and leaves it
        vec3 d = normalize(vP - vEye); float len = uFrom.z - uTo.z, k0 = (uFrom.z - vEye.z) / len, dk = -d.z / len;
        vec2 slope = uTo.xy - uFrom.xy, o = vEye.xy - uFrom.xy - slope * k0, u = d.xy - slope * dk;
        float r0 = uR.x + (uR.y - uR.x) * k0, w = (uR.y - uR.x) * dk, a = dot(u, u) - w * w, b = dot(o, u) - r0 * w, c = dot(o, o) - r0 * r0, q = b * b - a * c;
        if (q <= 0.0) discard;
        float far = length(vP - vEye), near = a > 0.0 ? max(0.0, (-b - sqrt(q)) / a) : 0.0;
        // not before the lens, and not behind the sheet
        if (dk > 0.0) near = max(near, -k0 / dk); else if (dk < 0.0) near = max(near, (1.0 - k0) / dk);
        if (near >= far) discard;
        float run = (far - near) / 14.0, at = near + run * h31(vec3(gl_FragCoord.xy, 1.0)); vec3 sum = vec3(0.0);
        for (int i = 0; i < 14; i++) {
          vec3 p = vEye + d * at; float k = clamp((uFrom.z - p.z) / len, 0.0, 1.0), r = mix(uR.x, uR.y, k); vec2 s = (p.xy - mix(uFrom.xy, uTo.xy, k)) / r;
          // the same light spread wider is thinner, and its edge is soft
          float edge = 1.0 - smoothstep(0.8, 1.0, length(s)), dust = 0.55 + 0.9 * vnoise(p * vec3(5.0, 7.0, 5.0) + vec3(0.0, -uTime * 0.12, uTime * 0.07));
          vec3 tone = textureLod(tSlide, 0.5 + 0.46 * s, 3.5).rgb + vec3(0.1, 0.07, 0.035);
          sum += tone * edge * dust * 0.035 / (r * r + 0.012); at += run;
        }
        gl_FragColor = vec4(sum * run * uGain, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide,
  });
  const light = new THREE.Mesh(throwGeo, beamMat); light.userData.noFit = light.userData.noShadow = true; light.renderOrder = 4;
  root.add(light, halo(0xffc888, 0.2, [0, LY, tubeZ - 0.15], 0.6));
  let minute = -1, at = 0, swapAt = -10;
  // it was built to its own size: a lamp house 0.30 m wide
  return realSize(crafted({
    root, inDark: 'glows', glow: 0xffd9a0, view: [16, 8],
    views: {
      audience: { at: [0.25, 1.15, 2.6], to: [0, 1.0, -0.6], fov: 38, play: 0.12 },
      slide: { at: [0.5, 0.66, SZ + 0.05], to: [0.05, 0.5, SZ + 0.02], fov: 36, play: 0.12 },
    },
    update: (env) => {
      const n = now();
      // a new slide each minute: the next picture is painted, and the holder is pushed across to bring it in
      if (n.m !== minute) {
        const first = minute < 0;
        minute = n.m; at = first ? at : 1 - at;
        paintSlide(slides[at].ctx, slideW, n.h, n.m, at); slides[at].tex.needsUpdate = true;
        if (first) { paintSlide(slides[1 - at].ctx, slideW, n.h, n.m, 1 - at); slides[1 - at].tex.needsUpdate = true; }
        swapAt = first ? -10 : env.t;
      }
      const k = Math.min(1, Math.max(0, (env.t - swapAt) / 1.2)), e = k * k * (3 - 2 * k);
      holder.position.x = at ? -0.16 * e + 0.16 * (1 - e) : 0.16 * e - 0.16 * (1 - e);
      shown.map = slides[at].tex;
      // between slides the sheet goes dark for a moment, as it does when a slide is changed by hand
      const gap = Math.min(1, Math.abs(e - 0.5) * 2);
      const dark = 1 - env.lights;
      shown.opacity = gap * (0.25 + 0.75 * dark);
      beamMat.uniforms.tSlide.value = slides[at].tex; beamMat.uniforms.uTime.value = env.t; beamMat.uniforms.uGain.value = gap * dark; light.visible = dark > 0.02;
      (ember as THREE.MeshStandardMaterial).emissiveIntensity = 1.2 + 0.3 * Math.sin(env.t * 9) * Math.sin(env.t * 3.1);
    },
  }), 1, plinthOf('switchable-glass'));
}
