import { played, G, M, Swarm, pace, glows, halo, lamps, screen, spline, THREE, type Built, type P2, type V3 } from '../kit';
import { littlePanel, under, underItself } from '../lens';
import { plinthOf, LARGE, MIDDLE, TABLE } from '../plinths';
import { realSize, inHand } from '../scale';
import { fusedApart as fused, groundEdge, sheetOfGlass } from './h3';
import { feet, jewel, meshMat, meshTexture, screws, vents } from '../parts';
import { RoundedBoxGeometry } from '../swift';
import { SEG, SEG_LINES, bigTime, clockStrokes, dots, now } from '../../sims/draw';

const UP = new THREE.Vector3(0, 1, 0);

/** A colour to build a part in when the part is going to be welded: only the colour of its material is kept. */
const ink = (c: number) => new THREE.MeshBasicMaterial({ color: c });
const put = <T extends THREE.Object3D>(o: T, x: number, y: number, z: number): T => { o.position.set(x, y, z); return o; };
/** A bent wire through the points, with only as many sides as a thin lead needs. */
const cord = (pts: V3[], r: number, mat: THREE.Material, seg = 24, sides = 5) =>
  new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, 'catmullrom', 0.35), seg, r, sides), mat);
/** A steel grommet set in the top of the stand, for a lead of radius `r`. */
const grommet = (r: number, x: number, y: number, z: number, mat: THREE.Material = new THREE.MeshBasicMaterial({ color: 0xa4a9ad })) =>
  put(new THREE.Mesh(new THREE.LatheGeometry([[r * 2.7, 0], [r * 2.4, r * 0.8], [r * 1.25, r * 0.9], [r * 1.05, 0]].map(([q, v]) => new THREE.Vector2(q, v)), 12), mat), x, y, z);
/**
 * A lead that goes down into the stand, where the mains and the signal come from: every piece here is running, and none
 * has a plug lying about. The last of the points is the middle of the grommet, on the top of the stand.
 */
const sunk = (pts: V3[], r: number, mat: THREE.Material, seg = 18, sides = 5): THREE.Object3D[] => {
  const [x, y, z] = pts[pts.length - 1], from = pts[pts.length - 2][1];
  return [cord([...pts.slice(0, -1), [x, y + Math.min(r * 5, (from - y) * 0.6), z], [x, y, z]], r, mat, seg, sides), grommet(r, x, y, z)];
};
/** The outline of a plate with rounded corners, for cutting or extruding. */
function rounded(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r, q = Math.PI / 2;
  s.absarc(x, -y, r, -q, 0, false); s.absarc(x, y, r, 0, q, false); s.absarc(-x, y, r, q, 2 * q, false); s.absarc(-x, -y, r, 2 * q, 3 * q, false);
  return s;
}
/** A flat plate with rounded corners and square edges, facing +z. Far lighter than the kit's bevelled slab. */
const sheetOf = (w: number, h: number, r: number, t: number, mat: THREE.Material, corner = 4) =>
  new THREE.Mesh(new THREE.ExtrudeGeometry(rounded(w, h, r), { depth: t, bevelEnabled: false, curveSegments: corner }).translate(0, 0, -t / 2), mat);
/** Small domed screw heads standing along +y, made to be welded. */
function studs(at: V3[], r: number, mat: THREE.Material): THREE.Group {
  const geo = new THREE.SphereGeometry(r, 8, 3, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.55, 1);
  return G.group(...at.map((p) => put(new THREE.Mesh(geo, mat), p[0], p[1], p[2])));
}
/** A ring of round section about the y axis, lighter than the kit's: for grommets, bails and getters. */
const hoop = (r: number, tube: number, mat: THREE.Material, arc = Math.PI * 2) => new THREE.Mesh(new THREE.TorusGeometry(r, tube, 6, Math.max(8, Math.round(arc * 5)), arc).rotateX(Math.PI / 2), mat);

/**
 * One mesh from many parts. Each part keeps the colour of the material it was built with, carried on its vertices,
 * so a whole assembly of one finish costs a single draw call. The parts are welded where they stand.
 */
function weld(mat: THREE.MeshStandardMaterial, ...parts: THREE.Object3D[]): THREE.Mesh {
  const geos: THREE.BufferGeometry[] = [], m4 = new THREE.Matrix4();
  const take = (src: THREE.BufferGeometry, to: THREE.Matrix4, c: THREE.Color) => {
    const g = (src.index ? src.toNonIndexed() : src.clone()).applyMatrix4(to);
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    const col = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < col.length; i += 3) { col[i] = c.r; col[i + 1] = c.g; col[i + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geos.push(g);
  };
  for (const p of parts) {
    p.updateMatrixWorld(true);
    p.traverse((o) => {
      const m = o as THREE.InstancedMesh;
      if (!m.isMesh) return;
      const c = ((Array.isArray(m.material) ? m.material[0] : m.material) as THREE.MeshStandardMaterial).color;
      if (m.isInstancedMesh) for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, m4); take(m.geometry, m4.premultiply(m.matrixWorld), c); }
      else take(m.geometry, m.matrixWorld, c);
    });
  }
  mat.color.set(0xffffff); mat.vertexColors = true;
  const merged = G.merge(geos);
  for (const g of geos) g.dispose();
  return new THREE.Mesh(merged, mat);
}

/** Hexagon bolt heads on their washers, standing out along `face` (or against it, with `sign` -1). Made to be welded. */
function bolts(at: V3[], r: number, face: 'x' | 'y' | 'z' = 'y', sign = 1, c = 0xb9bcc0): THREE.Group {
  const out = G.group(), mat = ink(c);
  for (const p of at) {
    const head = new THREE.Mesh(new THREE.CylinderGeometry(r, r, r * 0.7, 6), mat); head.position.y = r * 0.5;
    const washer = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.5, r * 1.5, r * 0.16, 14), mat); washer.position.y = r * 0.08;
    const g = G.group(head, washer);
    if (face === 'x') g.rotation.z = (-sign * Math.PI) / 2; else if (face === 'z') g.rotation.x = (sign * Math.PI) / 2; else if (sign < 0) g.rotation.x = Math.PI;
    g.position.set(p[0], p[1], p[2]);
    out.add(g);
  }
  return out;
}

/** Enamelled copper wire wound turn beside turn, as a colour and a relief: `turns` of them across one unit of u. */
function winding(turns: number): THREE.MeshStandardMaterial {
  const s = screen(64, 4), c = s.ctx;
  for (let x = 0; x < 64; x++) { const v = Math.round(60 + 195 * Math.sin((((x % 16) + 0.5) / 16) * Math.PI)); c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(x, 0, 1, 4); }
  s.tex.wrapS = s.tex.wrapT = THREE.RepeatWrapping; s.tex.repeat.set(turns / 4, 1); s.tex.needsUpdate = true;
  return new THREE.MeshStandardMaterial({ color: 0xcf7d46, map: s.tex, bumpMap: s.tex, bumpScale: 0.7, metalness: 0.7, roughness: 0.36 });
}

/**
 * The mirror a getter leaves on the glass when it is fired: bright metal in the middle, thinning to brown at the edge.
 * It is the mark of a sealed vacuum. The shape given is the patch of glass it covers.
 */
function getterFlash(patch: THREE.BufferGeometry): THREE.Mesh {
  const s = screen(64, 64), c = s.ctx, g = c.createRadialGradient(32, 32, 4, 32, 32, 32);
  g.addColorStop(0, 'rgba(226,230,232,.96)'); g.addColorStop(0.55, 'rgba(196,198,196,.9)'); g.addColorStop(0.8, 'rgba(120,98,72,.55)'); g.addColorStop(1, 'rgba(90,66,40,0)');
  c.fillStyle = g; c.fillRect(0, 0, 64, 64); s.tex.needsUpdate = true;
  const m = new THREE.Mesh(patch,
    new THREE.MeshStandardMaterial({ map: s.tex, transparent: true, depthWrite: false, metalness: 1, roughness: 0.1, side: THREE.DoubleSide }));
  m.renderOrder = -1;
  return m;
}

/** Cathode ray tube: a bare picture tube on a cradle, wired up and running. One beam paints the whole face, line by line. */
export function crt(): Built {
  const root = G.group(), tube = G.group();
  // AX is the height of the tube's axis, ZT where its face stands. The tube is built face down along y, then laid over.
  const AX = 1.14, ZT = 1.55;
  tube.rotation.x = -Math.PI / 2; tube.position.set(0, AX, ZT);
  const lay = (kids: THREE.Object3D[]) => { const g = G.group(...kids); g.rotation.copy(tube.rotation); g.position.copy(tube.position); return g; };
  const at = (x: number, y: number, z: number): V3 => [x, AX + z, ZT - y];
  // Parts by finish, to be welded: those built in the tube's own space, and those built where they stand. The parts on
  // the neck are welded apart from the rest: a small mesh is left out of the floor's mirror when it is out of sight.
  const tGun: THREE.Object3D[] = [], tNeck: THREE.Object3D[] = [], tMetal: THREE.Object3D[] = [], tPaint: THREE.Object3D[] = [], tSoft: THREE.Object3D[] = [];
  const metal: THREE.Object3D[] = [], paint: THREE.Object3D[] = [], soft: THREE.Object3D[] = [];
  const nickel = ink(0xc6cace), steel = ink(0x9aa0a6), brass = ink(0xb08d4a), grey = ink(0x5d6668), china = ink(0xe6e3d8);
  const black = ink(0x17181a), bakelite = ink(0x1b140f), felt = ink(0x202020);

  // the glass: faceplate, funnel, neck
  const bulb: P2[] = [[0, 0], [0.45, 0.028], [0.8, 0.1], [0.96, 0.2], [1.0, 0.33], [0.97, 0.46], [0.8, 0.9], [0.52, 1.42], [0.27, 1.82], [0.16, 2.0, 1], [0.16, 2.86, 1], [0.14, 2.96], [0, 2.98]];
  const wall = spline(bulb, 4);
  const rAt = (y: number): number => {
    let i = 1; while (i < wall.length - 1 && wall[i][1] < y) i++;
    const [r0, y0] = wall[i - 1], [r1, y1] = wall[i];
    return r0 + (r1 - r0) * Math.min(1, Math.max(0, (y - y0) / (y1 - y0 || 1)));
  };
  // a skin that follows the wall from y0 to y1, `off` outside it
  const skin = (y0: number, y1: number, off: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const y = y0 + ((y1 - y0) * i) / n; return [rAt(y) + off, y]; });
  tube.add(G.lathe(wall, M.bulb(0x9fb1ae, 0.78), 80));
  // Inside, the wall is coated: aluminium over the back of the screen and the first of the funnel, graphite from there
  // to the gun. Through the bare glass behind the rim the aluminium shows as a mirror.
  const alu = new THREE.MeshStandardMaterial({ color: 0xc9cdd0, metalness: 1, roughness: 0.2, side: THREE.DoubleSide });
  const graphite = new THREE.MeshStandardMaterial({ color: 0x08090a, roughness: 0.12, metalness: 0, side: THREE.DoubleSide });
  tube.add(G.lathe([[0.94, 0.21], ...skin(0.27, 0.6, -0.026, 6)], alu, 64), G.lathe([...skin(0.6, 2.0, -0.026, 14), [0.142, 2.06], [0.15, 2.12], [0.15, 2.35]], graphite, 56));
  // Outside, a coat of graphite is painted on between the rim and the yoke, and left off round the anode button.
  const PHI = 0.96, AY = 1.14, C0 = 0.66, C1 = 1.67;
  const dag = screen(512, 128), dc = dag.ctx;
  dc.fillStyle = '#343637'; dc.fillRect(0, 0, 512, 128);
  // it went on with a brush while the bulb turned, and the strokes still show
  for (let i = 0; i < 90; i++) { dc.fillStyle = i % 2 ? 'rgba(255,255,255,.02)' : 'rgba(0,0,0,.05)'; dc.fillRect(0, (i * 53) % 128, 512, 1 + (i % 3)); }
  dc.globalCompositeOperation = 'destination-out'; dc.fillStyle = '#000';
  dc.beginPath(); dc.ellipse((PHI / (2 * Math.PI)) * 512, (1 - (AY - C0) / (C1 - C0)) * 128, 36, 33, 0, 0, 7); dc.fill();
  dc.globalCompositeOperation = 'source-over'; dag.tex.needsUpdate = true;
  tube.add(G.lathe(skin(C0, C1, 0.004, 20), new THREE.MeshStandardMaterial({ map: dag.tex, alphaTest: 0.5, roughness: 0.94, metalness: 0.1, side: THREE.DoubleSide }), 72));

  // The screen. By day an unlit screen is grey, not black: white powder behind tinted glass, and the picture is light
  // added to that grey. Drawn at twice the size it is laid out in, so that the lines of the raster hold up from close to.
  const face = screen(1024, 1024);
  const powder = M.lit(face, 1.5, 0.9); powder.color.set(0x4a4d4b); powder.roughness = 0.7;
  const phosphor = G.dish(0.94, 0.17, powder, [0, 0.21, 0]);
  phosphor.rotation.x = Math.PI / 2;
  tube.add(phosphor);

  // the rim band: a steel strap on a felt liner, drawn tight by one bolt, with an ear each side for the posts
  tMetal.push(G.lathe([[1.004, 0.27], [1.02, 0.285], [1.02, 0.4], [1.004, 0.415]], steel, 80));
  tSoft.push(G.lathe([[0.985, 0.245], [1.01, 0.25], [1.01, 0.435], [0.975, 0.44]], felt, 80));
  for (const s of [-1, 1]) tMetal.push(G.box(0.07, 0.13, 0.17, steel, [s * 1.045, 0.3425, 0], 0), G.box(0.024, 0.11, 0.11, steel, [s * 0.05, 0.3425, 1.065], 0));
  tMetal.push(G.rod([-0.1, 0.3425, 1.08], [0.1, 0.3425, 1.08], 0.014, nickel, 8), bolts([[-0.062, 0.3425, 1.08]], 0.03, 'x', -1), bolts([[0.062, 0.3425, 1.08]], 0.03, 'x'));

  // The anode button, where the high voltage goes in through the glass, under its rubber suction cap.
  const k = (rAt(AY + 0.02) - rAt(AY - 0.02)) / 0.04, kn = Math.hypot(1, k);
  const out = new THREE.Vector3(Math.sin(PHI) / kn, -k / kn, Math.cos(PHI) / kn);
  const cap = G.lathe(spline([[0.172, -0.035], [0.17, 0.004], [0.12, 0.022], [0.075, 0.05], [0.055, 0.085], [0.03, 0.098], [0, 0.1]], 3), ink(0x8a2a1c), 24);
  cap.position.set(Math.sin(PHI) * rAt(AY), AY, Math.cos(PHI) * rAt(AY)); cap.quaternion.setFromUnitVectors(UP, out);
  tSoft.push(cap);
  const tip = cap.position.clone().addScaledVector(out, 0.07);

  // a tinned braid lies along the coating and earths it to the rim band
  // and a sprung wire band holds its other end to the coating
  const EA = -0.75, on = (q: number, y: number): V3 => { const a = EA + 0.05 * Math.sin(y * 9); return [Math.sin(a) * q, y, Math.cos(a) * q]; };
  tMetal.push(cord([on(1.022, 0.4), on(rAt(0.5) + 0.02, 0.5), ...[0.7, 0.9, 1.1, 1.3, 1.5, 1.62].map((y) => on(rAt(y) + 0.012, y))], 0.014, nickel, 30, 5), put(hoop(rAt(1.6) + 0.013, 0.008, nickel), 0, 1.6, 0), bolts([[Math.sin(EA) * 1.024, 0.36, Math.cos(EA) * 1.024]], 0.02));
  // Deflection yoke. The saddle coils that sweep the lines lie against the glass, and their end turns swell out in front
  // and behind. Round their middle sits a ferrite ring wound with the coils that move the beam down the screen.
  const front = spline([[rAt(1.7) + 0.012, 1.7], [0.405, 1.7], [0.445, 1.73], [0.45, 1.785], [0.42, 1.835], [0.395, 1.855]], 4);
  const core = spline([[0.395, 1.855], [0.418, 1.87], [0.415, 1.905], [0.375, 2.0], [0.355, 2.04], [0.342, 2.05]], 4);
  const rear = spline([[0.342, 2.05], [0.352, 2.07], [0.346, 2.115], [0.31, 2.145], [0.24, 2.15]], 4);
  // a piece of a turned shape, from a0 to a1 round the axis. `along` is how many turns of wire lie along the profile:
  // given, the wire runs round the axis, as in an end turn. Left out, it runs along the profile, as on the ring.
  const arc = (pts: [number, number][], a0: number, a1: number, along?: number): THREE.BufferGeometry => {
    const geo = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), Math.round((a1 - a0) * 10), a0, a1 - a0), uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) { const u = uv.getX(i), v = uv.getY(i); if (along) uv.setXY(i, (v * along) / 220, u); else uv.setXY(i, (u * (a1 - a0)) / (2 * Math.PI), v); }
    return geo;
  };
  const Q = Math.PI / 2;
  tube.add(new THREE.Mesh(G.merge([arc(front, -1.48, 1.48, 22), arc(front, Math.PI - 1.48, Math.PI + 1.48, 22), arc(rear, -1.48, 1.48, 12), arc(rear, Math.PI - 1.48, Math.PI + 1.48, 12),
    arc(core, -1.2, 1.2), arc(core, Math.PI - 1.2, Math.PI + 1.2)]), winding(220)));
  // under the wire, the moulded body that carries it, ending in the collar that clamps the yoke to the neck
  tNeck.push(G.lathe([...front, ...core.slice(1), ...rear.slice(1)].filter((_, i) => i % 2 === 0).map(([r, y]) => [r - 0.012, y] as P2).concat([[0.222, 2.15], [0.222, 2.22], [0.166, 2.22]]), black, 40));
  // the two halves of the ring are held together by a spring clip on each side, and the tag strip sits by one of them
  for (const s of [-1, 1]) { const clip = G.box(0.02, 0.2, 0.07, steel, [s * 0.394, 1.95, 0], 0); clip.rotation.z = s * 0.4; tGun.push(clip); }
  // the tag strip stands on the clip of one side, tilted with the ring: [radius, y] of each of its four tags
  const board = G.box(0.02, 0.2, 0.12, ink(0x6b4426), [-0.428, 1.95, 0], 0); board.rotation.set(0, Math.PI, 0.4);
  tNeck.push(board);
  const tags = [-1.5, -0.5, 0.5, 1.5].map((i): [number, number] => [0.446 - i * 0.045 * 0.39, 1.95 + i * 0.045 * 0.92]);
  for (const [r, y] of tags) tGun.push(G.box(0.024, 0.02, 0.03, brass, [-r, y, 0], 0));
  // behind the yoke, two magnet rings with finger tabs, turned by hand to centre the picture
  [2.236, 2.258].forEach((y, i) => {
    const a = i ? -0.6 : 0.5, tab = G.box(0.04, 0.012, 0.07, ink(0xa4a8ac), [Math.sin(a) * 0.25, y + 0.006, Math.cos(a) * 0.25], 0); tab.rotation.y = a;
    tGun.push(G.lathe([[0.159, y], [0.226, y], [0.226, y + 0.012], [0.159, y + 0.012]], ink(0xa4a8ac), 28), tab);
  });

  // The gun, seen through the clear neck. From the base: the heater in its cathode, the control grid, the screen grid,
  // the focus cylinder and the anode, all strapped to three glass rods. Springs on the anode touch the coating of the wall.
  for (const [y, h, r] of [[2.3, 0.2, 0.086], [2.5, 0.12, 0.07], [2.44, 0.014, 0.09], [2.56, 0.014, 0.09], [2.625, 0.05, 0.086], [2.745, 0.11, 0.086]] as const) tGun.push(G.cyl(r, h, nickel, [0, y, 0], 20));
  for (const a of [0, 2.09, 4.19]) {
    const c = Math.cos(a), s = Math.sin(a), c2 = Math.cos(a + 1.05), s2 = Math.sin(a + 1.05);
    tPaint.push(G.rod([c * 0.118, 2.26, s * 0.118], [c * 0.118, 2.84, s * 0.118], 0.015, china, 8));
    for (const y of [2.36, 2.47, 2.53, 2.625, 2.72, 2.77]) { const strap = G.box(0.05, 0.012, 0.022, nickel, [c * 0.102, y, s * 0.102], 0); strap.rotation.y = -a; tGun.push(strap); }
    tGun.push(cord([[c2 * 0.086, 2.26, s2 * 0.086], [c2 * 0.124, 2.3, s2 * 0.124], [c2 * 0.146, 2.33, s2 * 0.146], [c2 * 0.112, 2.385, s2 * 0.112]], 0.006, nickel, 10, 4));
  }
  // the leads come up through the glass of the stem from the pins. Only seven of the twelve places on the base are used.
  const PINS = [0, 1, 2, 5, 9, 10, 11].map((n) => (n / 12) * Math.PI * 2);
  const ends: [number, number][] = [[0.086, 2.8], [0.016, 2.875], [0.03, 2.86], [0.086, 2.65], [0.09, 2.567], [0.086, 2.8], [0.016, 2.875]];
  PINS.forEach((a, i) => {
    const c = Math.cos(a), s = Math.sin(a), [r, y] = ends[i];
    tGun.push(G.rod([c * 0.1, 2.95, s * 0.1], [c * r, y, s * r], 0.006, nickel, 5), G.rod([c * 0.12, 3.05, s * 0.12], [c * 0.12, 3.09, s * 0.12], 0.013, nickel, 8));
  });
  // the getter, a ring of barium fired once the tube was sealed, and the mirror it left on the glass below
  tGun.push(put(hoop(0.03, 0.006, nickel).rotateX(Q), 0, 2.36, -0.116), G.rod([0, 2.34, -0.084], [0.03, 2.36, -0.116], 0.005, nickel, 5));
  tube.add(put(getterFlash(new THREE.CylinderGeometry(0.1585, 0.1585, 0.3, 24, 1, true, Math.PI - 1.1, 2.2)), 0, 2.4, 0));
  tPaint.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.012, 16), china), 0, 2.803, 0));
  // the cathode at the back of the gun, kept hot by its heater: the one part of the works that glows
  tube.add(G.cyl(0.026, 0.02, M.glow(0xff7a2a, 0.9), [0, 2.806, 0], 16), halo(0xff6a20, 0.16, [0, 2.83, 0], 0.4));
  // base and socket
  tNeck.push(G.cyl(0.19, 0.13, bakelite, [0, 3.005, 0], 24), put(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 8), bakelite), 0, 3.08, 0), G.cyl(0.17, 0.07, ink(0x5a341d), [0, 3.107, 0], 24));

  // The cradle: a plate, a post each side bolted to the ears of the rim band, and a bracket that takes the yoke.
  const PZ = ZT - 0.3425, BZ = ZT - 2.185;
  const plate = G.slab(2.3, 3.5, 0.09, 0.08, grey, [0, 0.04, 0], 0.012); plate.rotation.x = -Q;
  paint.push(plate);
  for (const s of [-1, 1]) {
    const web = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(-s * 0.19, 0), new THREE.Vector2(0, 0.4)]);
    paint.push(G.profile([[-0.27, 0.08], [0.27, 0.08], [0.13, 1.3], [-0.13, 1.3]], 0.06, grey, [s * 1.1, 0, PZ], 0.014), G.box(0.22, 0.04, 0.62, grey, [s * 0.975, 0.1, PZ], 0.008), G.extruded(web, 0.03, grey, [s * 1.07, 0.12, PZ], 0.004));
    metal.push(bolts([[s * 0.95, 0.12, PZ - 0.21], [s * 0.95, 0.12, PZ + 0.21]], 0.034), bolts([[s * 1.13, AX, PZ]], 0.05, 'x', s));
  }
  const yokeRest = new THREE.Shape();
  yokeRest.moveTo(-0.2, 0.08); yokeRest.lineTo(0.2, 0.08); yokeRest.lineTo(0.15, 0.7); yokeRest.lineTo(0.31, 0.98); yokeRest.lineTo(0.31, AX + 0.03); yokeRest.lineTo(0.232, AX + 0.03);
  yokeRest.absarc(0, AX, 0.232, 0, Math.PI, true); yokeRest.lineTo(-0.232, AX + 0.03); yokeRest.lineTo(-0.31, AX + 0.03); yokeRest.lineTo(-0.31, 0.98); yokeRest.lineTo(-0.15, 0.7);
  paint.push(G.extruded(yokeRest, 0.07, grey, [0, 0, BZ], 0.012), G.box(0.66, 0.04, 0.3, grey, [0, 0.1, BZ], 0.008));
  metal.push(bolts([[-0.26, 0.12, BZ], [0.26, 0.12, BZ]], 0.034), bolts([[-0.271, AX + 0.03, BZ], [0.271, AX + 0.03, BZ]], 0.024));
  // a wire bail over the yoke's collar holds it down in the bracket
  metal.push(put(hoop(0.238, 0.011, steel, Math.PI).rotateX(-Q), 0, AX, BZ));

  // Wiring. The high voltage comes up through a porcelain bushing to the anode cap. The yoke's four leads and the
  // leads of the socket go down through grommets in the plate.
  const HV: V3 = [0.93, 0.08, -0.2], start = at(tip.x, tip.y, tip.z);
  paint.push(put(G.lathe(spline([[0.1, 0], [0.1, 0.022, 1], [0.06, 0.03], [0.086, 0.07], [0.06, 0.11], [0.086, 0.15], [0.06, 0.19], [0.086, 0.23], [0.055, 0.27], [0.04, 0.32, 1], [0, 0.32]], 3), china, 20), ...HV));
  metal.push(G.cyl(0.018, 0.09, brass, [HV[0], 0.44, HV[2]], 8), bolts([[HV[0], 0.4, HV[2]]], 0.03, 'y', 1, 0xb08d4a));
  soft.push(cord([start, [start[0] + 0.2, start[1] + 0.03, start[2] - 0.1], [1.03, 1.42, 0.1], [1.07, 0.95, -0.08], [1.03, 0.6, -0.17], [HV[0] + 0.02, 0.455, HV[2]]], 0.02, ink(0xa3231a), 44, 6));
  // A flanged foot anchors the porcelain to the deck. The supply cable
  // terminates in a crimp under a second nut, above the porcelain.
  metal.push(G.cyl(0.131, 0.012, steel, [HV[0], 0.086, HV[2]], 40),
    G.cyl(0.034, 0.014, brass, [HV[0], 0.453, HV[2]], 24),
    G.cyl(0.028, 0.018, brass, [HV[0], 0.469, HV[2]], 6));
  for (const sign of [-1, 1]) metal.push(G.cyl(0.012, 0.009, steel, [HV[0] + sign * 0.114, 0.096, HV[2]], 6));
  const GY: V3 = [-0.74, 0.08, ZT - 1.93], GS: V3 = [0, 0.08, -1.58];
  tags.forEach(([r, y], i) => {
    const p = at(-r - 0.01, y, 0), o = (1.5 - i) * 0.022;
    soft.push(cord([p, [p[0] - 0.12, p[1] + 0.02, p[2]], [-0.76, 0.8, GY[2] + o], [GY[0] + o, 0.08, GY[2] + o]], 0.011, ink([0xb02a20, 0x2a57b0, 0xd9b21c, 0x2f8a3a][i]), 24, 4));
  });
  [0xd9b21c, 0x2f8a3a, 0xd8d8d0, 0x6a4024, 0x2a57b0, 0xb02a20].forEach((c, i) => {
    const a = (i - 2.5) * 0.42, o = (i - 2.5) * 0.016;
    soft.push(cord([[Math.sin(a) * 0.13, AX - Math.cos(a) * 0.13, ZT - 3.13], [Math.sin(a) * 0.14, AX - Math.cos(a) * 0.2, ZT - 3.22], [o * 2, 0.62, -1.69], [o, 0.08, GS[2]]], 0.011, ink(c), 24, 4));
  });
  // the supply leaves by a gland in the back edge of the plate and goes down into the stand
  soft.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.05, 10).rotateX(Q), ink(0x151515)), 0.7, 0.04, -1.77), ...sunk([[0.7, 0.04, -1.76], [0.7, 0.05, -1.85], [0.7, 0.03, -1.92], [0.7, -0.04, -1.94]], 0.02, ink(0x151515)));
  for (const p of [GY, GS]) soft.push(put(hoop(0.055, 0.02, ink(0x151515)), ...p));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) soft.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.04, 12), ink(0x151515)), sx * 1.03, -0.02, sz * 1.63));

  root.add(tube, weld(M.steel(), lay(tGun)), weld(M.steel(), lay(tMetal), ...metal), weld(M.enamel(0xffffff), lay(tPaint), ...paint),
    weld(M.plastic(0xffffff, 0.6), lay(tNeck)), weld(M.plastic(0xffffff, 0.6), lay(tSoft), ...soft));
  // the light the beam has just laid down, fading upwards: drawn once, and stretched across the raster on every frame
  const wake = document.createElement('canvas'); wake.width = 1; wake.height = 70;
  const wc = wake.getContext('2d')!, fade = wc.createLinearGradient(0, 0, 0, 70);
  fade.addColorStop(0, 'rgba(190,220,255,0)'); fade.addColorStop(1, 'rgba(190,220,255,.32)');
  wc.fillStyle = fade; wc.fillRect(0, 0, 1, 70);
  // what this pass of the beam is drawing, and what the last pass left below it
  let pass = -1, text = '', left = '';
  // Switched off, as sets of the time went dark: the coils lose their current before the beam does. Then it warms up again
  const off = played('off', 11), still = document.createElement('canvas'); still.width = still.height = 512;
  const sc = still.getContext('2d')!;
  const dying = (c: CanvasRenderingContext2D, p: number) => {
    if (p < 1) return;
    const ease = (a: number, b: number) => THREE.MathUtils.smoothstep(p, a, b), X = 34, Y = 90, W = 444, H = 332;
    if (p < 2.1) { sc.globalCompositeOperation = 'copy'; sc.drawImage(face.canvas, 0, 0, 512, 512); }
    c.fillStyle = '#020303'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#05080b'; c.beginPath(); c.roundRect(X, Y, W, H, 30); c.fill();
    if (p < 2.1) {
      const tall = Math.max(0.008, 1 - ease(1, 1.35)), wide = Math.max(0.012, 1 - ease(1.3, 1.75));
      c.save(); c.beginPath(); c.roundRect(X, Y, W, H, 30); c.clip();
      c.drawImage(still, X, Y, W, H, 256 - (W * wide) / 2, 256 - (H * tall) / 2, W * wide, H * tall);
      // the same light on less and less of the screen
      c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(205,228,255,${(0.85 * ease(1.02, 1.35)).toFixed(3)})`; c.fillRect(256 - (W * wide) / 2, 256 - Math.max(2, (H * tall) / 2), W * wide, Math.max(4, H * tall));
      c.restore();
    }
    const dot = ease(1.5, 1.8) * (1 - ease(2, 4.6));
    if (dot > 0.004) { const r = 9 + 24 * dot, g = c.createRadialGradient(256, 256, 0, 256, 256, r); g.addColorStop(0, `rgba(255,255,255,${dot.toFixed(3)})`); g.addColorStop(0.28, `rgba(214,232,255,${(dot * 0.9).toFixed(3)})`); g.addColorStop(1, 'rgba(150,190,255,0)'); c.fillStyle = g; c.fillRect(256 - r, 256 - r, 2 * r, 2 * r); }
  };
  // its size: a tube of twelve inches
  return realSize({
    root, inDark: 'glows', glow: 0xbfd8ff, view: [30, 12], surface: face.canvas,
    views: {
      off: { at: [0.7, 1.45, ZT + 3.9], to: [0, AX, ZT], play: 0.3 },
      raster: { at: [0.45, 1.25, ZT + 0.9], to: [0.1, AX, ZT - 0.02], play: 0.4 },
      // from behind and to one side, on the side the yoke's leads come down
      gun: { at: [-1.45, 1.62, ZT - 3.2], to: [0, AX, ZT - 2.42] },
      // from a seat in front, far enough back that the whole face fits a narrow frame, with the beam at its real rate
      speed: { at: [0, 1.2, ZT + 5.2], to: [0, AX, ZT] },
    },
    update: (env) => {
      const { t, view } = env, c = face.ctx, n = now(), p = off(env);
      c.setTransform(2, 0, 0, 2, 0, 0);
      c.fillStyle = '#020303'; c.fillRect(0, 0, 512, 512);
      const X = 34, Y = 90, W = 444, H = 332;
      c.save(); c.beginPath(); c.roundRect(X, Y, W, H, 30); c.clip();
      c.fillStyle = '#0a1016'; c.fillRect(X, Y, W, H);
      c.save(); c.translate(X, Y); const beam = t * 0.8 + 0.44, lineNow = 4 * Math.floor((beam % 1) * (H / 4)), nth = Math.floor(beam);
      if (nth !== pass) { left = nth === pass + 1 && text ? text : n.hhmmss; pass = nth; text = n.hhmmss; }
      // a figure changes only where the beam has crossed it
      for (const [say, y0, h] of view === 'speed' ? [[n.hhmmss, 0, H] as const] : [[text, 0, lineNow] as const, [left, lineNow, H - lineNow] as const]) {
        if (h <= 0) continue;
        c.save(); c.beginPath(); c.rect(0, y0, W, h); c.clip(); bigTime(c, W, H, say, '#e6f1ff', 800, 0.46, W - 28); c.restore();
      }
      c.restore();
      // A crosshatch and centre marks make the raster curvature and overscan visible.
      c.strokeStyle = '#273947'; c.lineWidth = 0.8;
      c.beginPath();
      for (let i = -7; i <= 7; i++) {
        const x = 256 + i * 27, y = 256 + Math.max(-5, Math.min(5, i)) * 27;
        c.moveTo(x, Y); c.lineTo(x, Y + H);
        c.moveTo(X, y); c.lineTo(X + W, y);
      }
      c.stroke();
      // the raster: dark gaps between lines, and a band the beam has just refreshed
      c.fillStyle = 'rgba(0,0,0,.34)';
      for (let y = Y; y < Y + H; y += 4) c.fillRect(X, y + 2, W, 2);
      // At the real rate of sixty fields a second the band passes too fast to follow: what the eye keeps is the
      // whole face at the brightness the band leaves behind, with the faintest shimmer of the fields.
      if (view === 'speed') { c.fillStyle = `rgba(190,220,255,${0.05 + 0.015 * Math.sin(t * 40)})`; c.fillRect(X, Y, W, H); }
      else {
        // In slow motion the spot retraces at the end of each scan line.
        const scan = ((t * 0.8 + 0.44) % 1) * (H / 4);
        const by = Y + 4 * Math.floor(scan);
        // Everything on the face was drawn by this beam and has been fading since it passed: what lies just above the
        // band is fresh, what lies just below it is about to be drawn again.
        for (const [y0, h, a0, a1] of [[Y, by - Y, 1 - (by - Y) / H, 1], [by, Y + H - by, 0, 1 - (by - Y) / H]]) {
          if (h < 1) continue;
          const old = c.createLinearGradient(0, y0, 0, y0 + h);
          for (let q = 0; q <= 6; q++) { const age = 1 - (a0 + ((a1 - a0) * q) / 6); old.addColorStop(q / 6, `rgba(4,6,8,${(0.3 * age ** 0.7).toFixed(3)})`); }
          c.fillStyle = old; c.fillRect(X, y0, W, h);
        }
        c.drawImage(wake, X, by - 70, W, 70);
        c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(X + (scan % 1) * W - 14, by, 14, 2);
      }
      // the tube is still cold when it comes back, and the picture is dim at first
      if (p > 6.4 && p < 8.8) { c.fillStyle = `rgba(4,6,8,${(1 - THREE.MathUtils.smoothstep(p, 6.6, 8.7)).toFixed(3)})`; c.fillRect(X, Y, W, H); }
      c.restore();
      if (p < 6.4) dying(c, p);
      face.tex.needsUpdate = true;
    },
  }, 0.316 / 2, TABLE);
}

/** A turned control knob with a skirt and a pointer line, shaft along +z, turned to `angle`. Light enough to weld by the dozen. */
function dial(r: number, x: number, y: number, z: number, angle: number, body: THREE.Material, mark: THREE.Material): THREE.Group {
  const k = G.lathe([[r * 1.25, 0], [r * 1.25, r * 0.12, 1], [r * 1.02, r * 0.3, 1], [r * 0.88, r * 1.1], [r * 0.8, r * 1.18, 1], [0, r * 1.18]], body, 18);
  k.rotation.x = Math.PI / 2;
  const g = G.group(k, G.box(r * 0.12, r * 0.62, r * 0.05, mark, [0, r * 0.52, r * 1.19], 0));
  g.rotation.z = angle; g.position.set(x, y, z);
  return g;
}

/** A toggle switch on a hexagon nut, its bat up or down, standing out along +z. Made to be welded. */
function lever(x: number, y: number, z: number, up: boolean, mat: THREE.Material): THREE.Group {
  const bat = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.013, 0.1, 8).translate(0, 0.065, 0), mat); bat.rotation.x = up ? -0.45 : 0.45;
  const g = G.group(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.02, 6).translate(0, 0.01, 0), mat), new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.03, 8).translate(0, 0.03, 0), mat), bat);
  g.rotation.x = Math.PI / 2; g.position.set(x, y, z);
  return g;
}

/** Vector display: a laboratory console whose beam draws lines directly, like a pen. A light pen lies on the shelf. */
export function vector(): Built {
  const root = G.group();
  const green = ink(0x6f857b), black = ink(0x1f2225), chrome = ink(0xd9dde0), rubber = ink(0x151515);
  const paint: THREE.Object3D[] = [], soft: THREE.Object3D[] = [], metal: THREE.Object3D[] = [];
  // A tube this wide is longer than it is wide, neck and socket included, and the cabinet is deep enough to hold it.
  const Q = Math.PI / 2, RZ = -1.405;
  // the cabinet: an enamelled cover over a black front panel held by four screws
  paint.push(G.rbox(2.2, 1.7, 1.905, 0.07, green, [0, 0.97, -0.4525]));
  soft.push(G.box(2.02, 1.52, 0.05, black, [0, 0.97, 0.49], 0.012));
  metal.push(bolts([[-0.989, 1.7, 0.515], [0.989, 1.7, 0.515], [-0.989, 0.34, 0.515], [0.989, 0.34, 0.515]], 0.0155, 'z'));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) soft.push(G.cyl(0.08, 0.12, rubber, [sx * 0.97, 0.06, sz > 0 ? 0.36 : -1.22], 14, 0.068));
    metal.push(bolts([-1.25, -0.47, 0.3].map((z): V3 => [sx * 1.1, 0.24, z]), 0.016, 'x', sx));
  }
  const cx = -0.31, cy = 1.0;
  const scope = screen(1024, 1024);
  scope.ctx.setTransform(2, 0, 0, 2, 0, 0);
  scope.ctx.fillStyle = '#010502'; scope.ctx.fillRect(0, 0, 512, 512);
  // A deep hood keeps room light off the phosphor, which by day is a pale powder and not black. A chromed ring and
  // four screws hold the hood to the panel.
  const hood = G.lathe([[0.668, 0], [0.668, 0.04], [0.662, 0.3], [0.65, 0.335], [0.634, 0.31], [0.615, 0.02]], ink(0x15171a), 64);
  hood.rotation.x = Q; hood.position.set(cx, cy, 0.51);
  soft.push(hood);
  const ring = G.lathe([[0.668, 0], [0.696, 0], [0.696, 0.012], [0.688, 0.022], [0.668, 0.022]], chrome, 64); ring.rotation.x = Q; ring.position.set(cx, cy, 0.515);
  metal.push(ring, bolts([0.785, 2.356, 3.927, 5.498].map((a): V3 => [cx + Math.cos(a) * 0.682, cy + Math.sin(a) * 0.682, 0.537]), 0.009, 'z'));
  const face = M.lit(scope, 1.5, 0.9); face.color.set(0x2a322c); face.roughness = 0.6;
  root.add(G.dish(0.617, 0.06, face, [cx, cy, 0.5145]));
  // Controls on a brushed plate: intensity, focus, X and Y position, then the switches. Their legends are engraved.
  const px = 0.72;
  metal.push(G.box(0.5, 1.36, 0.02, ink(0xb6babd), [px, 0.97, 0.52], 0.006), bolts([[px - 0.21, 1.6, 0.53], [px + 0.21, 1.6, 0.53], [px - 0.21, 0.34, 0.53], [px + 0.21, 0.34, 0.53]], 0.012, 'z'));
  const NAMES = ['INT', 'FOC', 'X', 'Y'];
  const plate = screen(256, 696), pc = plate.ctx;
  pc.clearRect(0, 0, 256, 696);
  pc.strokeStyle = pc.fillStyle = 'rgba(16,17,18,.9)'; pc.textAlign = 'center'; pc.textBaseline = 'middle'; pc.font = '600 26px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif';
  // the plate is 0.5 by 1.36: 512 dots to the unit, and its middle is at (px, 0.97)
  const U = (x: number) => 128 + (x - px) * 512, V = (v: number) => 348 - (v - 0.97) * 512;
  NAMES.forEach((name, i) => {
    const ky = 1.48 - i * 0.25;
    for (let k = 0; k <= 10; k++) { const a = Math.PI * (1.25 - k * 0.15), r0 = 0.105, r1 = k % 5 ? 0.118 : 0.128; pc.lineWidth = k % 5 ? 1.6 : 2.6; pc.beginPath(); pc.moveTo(U(px + Math.cos(a) * r0), V(ky + Math.sin(a) * r0)); pc.lineTo(U(px + Math.cos(a) * r1), V(ky + Math.sin(a) * r1)); pc.stroke(); }
    pc.fillText(name, U(px + 0.185), V(ky + 0.085));
    soft.push(dial(0.075, px, ky, 0.53, -(0.6 + i * 1.1), ink(0x16181a), ink(0xe9e6dc)));
  });
  for (let i = 0; i < 3; i++) { const tx = px - 0.14 + i * 0.14; pc.fillRect(U(tx) - 1.5, V(0.585) - 5, 3, 10); pc.beginPath(); pc.arc(U(tx), V(0.415), 3, 0, 7); pc.fill(); metal.push(lever(tx, 0.5, 0.53, i !== 1, chrome)); }
  plate.tex.needsUpdate = true;
  const legends = G.plane(0.5, 1.36, new THREE.MeshStandardMaterial({ map: plate.tex, transparent: true, roughness: 0.6 }), [px, 0.97, 0.5306]); legends.userData.noShadow = true;
  root.add(legends, jewel(0xff3b1e, 0.026, [px + 0.185, 0.62, 0.53]));
  const side = vents(0.9, 0.5, 9, [1.101, 1.3, -0.5]); side.rotation.y = Q;
  const side2 = vents(0.9, 0.5, 9, [-1.101, 1.3, -0.5]); side2.rotation.y = Q;
  root.add(side, side2);
  // The back: three coaxial sockets for the X, Y and brightness signals, a fuse, the rating plate, louvres, and the
  // mains lead, which goes down and away under the cabinet.
  const rear = screen(512, 392), rc = rear.ctx;
  rc.clearRect(0, 0, 512, 392);
  const RU = (x: number) => 256 - x * 232.7, RV = (v: number) => 196 - (v - 0.97) * 232.7;    // 2.2 by 1.7, seen from behind
  rc.fillStyle = 'rgba(10,11,12,.92)'; for (let i = 0; i < 9; i++) rc.fillRect(RU(0.55), RV(1.62 - i * 0.06), 1.1 * 232.7, 7);
  rc.fillStyle = '#c9ccc8'; rc.fillRect(RU(-0.25), RV(0.88), 0.6 * 232.7, 0.22 * 232.7);
  rc.fillStyle = rc.strokeStyle = 'rgba(20,21,22,.9)'; rc.lineWidth = 1.5; rc.strokeRect(RU(-0.25) + 4, RV(0.88) + 4, 0.6 * 232.7 - 8, 0.22 * 232.7 - 8);
  rc.textAlign = 'center'; rc.textBaseline = 'middle'; rc.font = '600 17px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif';
  rc.fillText('DISPLAY UNIT', RU(-0.55), RV(0.815)); rc.fillText('115 V  60 CPS', RU(-0.55), RV(0.73));
  rc.fillStyle = 'rgba(240,240,232,.9)'; rc.font = '600 20px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif';
  ['X', 'Y', 'Z'].forEach((name, i) => rc.fillText(name, RU(0.75 - i * 0.26), RV(0.93)));
  rc.fillText('FUSE', RU(0.75), RV(0.56));
  rear.tex.needsUpdate = true;
  const backFace = G.plane(2.2, 1.7, new THREE.MeshStandardMaterial({ map: rear.tex, transparent: true, roughness: 0.6 }), [0, 0.97, RZ - 0.0006]); backFace.rotation.y = Math.PI; backFace.userData.noShadow = true;
  root.add(backFace);
  // Three coaxial inputs. Keep the centre contacts insulated from the
  // shells. Each pair of bayonet lugs sits across the axis of the plug.
  for (let i = 0; i < 3; i++) {
    const x = 0.75 - i * 0.26;
    metal.push(G.cyl(0.05, 0.016, chrome, [x, 0.8, RZ - 0.007], 6).rotateX(Q),
      G.cyl(0.032, 0.06, chrome, [x, 0.8, RZ - 0.042], 28).rotateX(Q),
      G.rod([x - 0.04, 0.8, RZ - 0.058], [x + 0.04, 0.8, RZ - 0.058], 0.006, chrome));
    // the plug of the cable that brings the picture from the computer
    soft.push(G.cyl(0.042, 0.075, black, [x, 0.8, RZ - 0.1], 14).rotateX(Q), cord([[x, 0.8, RZ - 0.13], [x, 0.77, RZ - 0.2], [0.5 + i * -0.045, 0.5, RZ - 0.24], [0.46 - i * 0.04, 0.15, RZ - 0.26], [0.455 - i * 0.035, 0.08, RZ - 0.27], [0.455 - i * 0.035, 0, RZ - 0.27]], 0.017, rubber, 22, 5));
  }
  // the three go down into the stand together, to the computer
  soft.push(grommet(0.05, 0.42, 0, RZ - 0.27));
  soft.push(G.cyl(0.04, 0.04, black, [0.75, 0.44, RZ - 0.017], 10).rotateX(Q), G.cyl(0.05, 0.03, rubber, [-0.75, 0.42, RZ - 0.012], 12).rotateX(Q));
  soft.push(...sunk([[-0.75, 0.42, RZ], [-0.75, 0.4, RZ - 0.07], [-0.75, 0.16, RZ - 0.12], [-0.75, 0, RZ - 0.13]], 0.02, rubber, 20, 6));
  // writing shelf with a dark top
  paint.push(G.profile([[0.512, 0.05], [1.3, 0.05], [1.3, 0.13], [0.512, 0.278]], 2.2, green));
  soft.push(G.box(2.0, 0.02, 0.74, ink(0x2b3a34), [0, 0.222, 0.9], 0.004).rotateX(0.186));
  // the shelf is bolted to the case and stands on two feet of its own at the front
  for (const sx of [-1, 1]) soft.push(G.cyl(0.07, 0.052, rubber, [sx * 0.97, 0.026, 1.15], 8, 0.06));
  // a strip along the front edge keeps the pen from rolling off
  soft.push(G.box(2.0, 0.035, 0.022, ink(0x2b3a34), [0, 0.162, 1.26], 0));
  // The light pen lies on the shelf: an aluminium barrel with a lens at its tip, a knurled grip, and a cord from its
  // tail to a socket on the panel.
  const along = new THREE.Vector3(Math.cos(0.2), -0.185 * Math.sin(0.2), 0.983 * Math.sin(0.2)).normalize(), at = new THREE.Vector3(0.3, 0.254, 0.95);
  const pen = G.group(G.lathe([[0.012, -0.3], [0.024, -0.26], [0.03, -0.22, 1], [0.03, 0.2, 1], [0.022, 0.27], [0.02, 0.3, 1], [0.015, 0.3, 1], [0.015, 0.285, 1], [0, 0.285]], ink(0xb9bdc1), 14, true), G.cyl(0.0365, 0.13, ink(0x101112), [0, 0.06, 0], 14),
    // at its tip, a hole with a lens in it, where the light of the screen goes in
    G.cyl(0.0148, 0.006, ink(0x0a1512), [0, 0.289, 0], 12));
  pen.quaternion.setFromUnitVectors(UP, along); pen.position.copy(at);
  const tail = at.clone().addScaledVector(along, -0.3);
  metal.push(pen, G.cyl(0.05, 0.014, chrome, [-0.86, 0.4, 0.522], 6).rotateX(Q));
  soft.push(G.cyl(0.026, 0.07, rubber, [-0.86, 0.4, 0.55], 10).rotateX(Q), cord([[tail.x, tail.y, tail.z], [tail.x - 0.12, tail.y + 0.012, tail.z - 0.03], [-0.36, 0.285, 0.8], [-0.74, 0.33, 0.7], [-0.86, 0.39, 0.6], [-0.86, 0.4, 0.57]], 0.012, rubber, 30, 6));
  root.add(weld(M.enamel(0xffffff), ...paint), weld(M.plastic(0xffffff, 0.5), ...soft), weld(M.steel(1), ...metal));
  // its size is a likely one: the width of a cabinet
  return realSize({
    root, inDark: 'glows', glow: 0x58ff8a, view: [24, 10], zoom: 0.9, surface: scope.canvas,
    views: { pen: { at: [0.75, 0.68, 1.55], to: [0.3, 0.26, 0.95], fov: 34, play: 0.1 },
      
      trace: { at: [-0.05, 1.22, 1.5], to: [-0.3, 1.02, 0.55], play: 0.4 },
    },
    update: ({ t }) => {
      const c = scope.ctx, n = now();
      // phosphor persistence: old strokes fade instead of vanishing
      c.fillStyle = 'rgba(1,6,2,.13)'; c.fillRect(0, 0, 512, 512);
      c.save(); c.beginPath(); c.arc(256, 256, 250, 0, 7); c.clip();
      c.strokeStyle = '#7dffa2'; c.lineWidth = 3.4; c.lineCap = 'round'; c.shadowColor = '#3cff7a'; c.shadowBlur = 10;
      // Draw the disconnected vectors as one path so the glow is filtered only once.
      c.beginPath();
      for (const [x0, y0, x1, y1] of clockStrokes(n)) { c.moveTo(256 + x0 * 189, 232 - y0 * 189); c.lineTo(256 + x1 * 189, 232 - y1 * 189); }
      c.stroke();
      // a bouncing ball, after the first program most people saw on such a screen
      // Flight times shorten after impact. A constant acceleration gives parabolic arcs.
      const u = (t * 0.22) % 1, bx = 100 + u * 312;
      const landings = [0, 0.4, 0.68, 0.87, 1];
      const j = landings.findIndex(end => end > u);
      const by = 428 - 3600 * (u - landings[j - 1]) * (landings[j] - u);
      c.lineWidth = 1.8; c.beginPath(); c.moveTo(90, 434); c.lineTo(422, 434);
      for (const x of landings) { c.moveTo(100 + x * 312, 434); c.lineTo(100 + x * 312, 443); }
      c.stroke();
      c.fillStyle = '#c8ffd6'; c.beginPath(); c.arc(bx, by, 5, 0, 7); c.fill();
      c.restore();
      scope.tex.needsUpdate = true;
    },
  }, 0.318 / 2.2, TABLE, true);
}

/** A knurled wheel: a disc with a toothed edge, its axis along z. */
function knurled(r: number, w: number, teeth: number, mat: THREE.Material): THREE.Mesh {
  const s = new THREE.Shape();
  for (let i = 0; i < teeth * 2; i++) { const a = (i / teeth) * Math.PI, q = i % 2 ? r : r * 0.93; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(q, 0); }
  return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2), mat);
}

/** What is engraved on the keys of a terminal, back row first. A space stands for a key with no letter or figure. */
const KEYS = ['1234567890:-', ' QWERTYUIOP', ' ASDFGHJKL;', ' ZXCVBNM,./'];
type Words = Record<string, [string, number]>;
const keyX = (rows: number[], pitch: number, r: number, c: number) => (c - (rows[0] - 1) / 2) * pitch + (([0, 0.5, 0.75, 1.25, 0.5][r] ?? 0) - 0.5) * pitch * 0.9;

/**
 * The caps of a typewriter keyboard, made to be welded: staggered rows of tapered caps and a space bar, laid out as
 * the kit's keyboard is, back row first and the front edge at +z. Letter and figure keys are `cap`, the rest `other`.
 */
function keyCaps(rows: number[], pitch: number, space: number, cap: THREE.Material, other: THREE.Material): THREE.Group {
  const k = pitch * 0.84, h = pitch * 0.42, g = G.group();
  const geo = new RoundedBoxGeometry(k, h, k, 1, pitch * 0.09), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) if (pos.getY(i) > 0) { pos.setX(i, pos.getX(i) * 0.8); pos.setZ(i, pos.getZ(i) * 0.8 - pitch * 0.03); }
  rows.forEach((n, r) => { for (let c = 0; c < n; c++) g.add(put(new THREE.Mesh(geo, (KEYS[r]?.[c] ?? ' ') === ' ' ? other : cap), keyX(rows, pitch, r, c), h / 2 - r * pitch * 0.04, (r - (rows.length - 1) / 2) * pitch)); });
  if (space > 0) g.add(put(new THREE.Mesh(new RoundedBoxGeometry(space * pitch, h * 0.9, k, 1, pitch * 0.09), cap), 0, h * 0.4 - rows.length * pitch * 0.04, ((rows.length + 1) / 2) * pitch));
  return g;
}

/** The legends of those keys: one sheet of letters and figures lying on the tops of the caps. */
function keyLegends(rows: number[], pitch: number, words: Words = {}): THREE.Mesh {
  const W = (rows[0] + 1.5) * pitch, D = rows.length * pitch, s = screen(1024, Math.round((1024 * D) / W)), c = s.ctx, H = s.canvas.height;
  c.clearRect(0, 0, 1024, H);
  c.fillStyle = '#ece9df'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 ${Math.round((0.52 * pitch * 1024) / W)}px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif`;
  rows.forEach((n, r) => { for (let col = 0; col < n; col++) { const ch = KEYS[r]?.[col] ?? ' '; if (ch !== ' ') c.fillText(ch, (keyX(rows, pitch, r, col) / W + 0.5) * 1024, ((r + 0.5) / rows.length) * H); } });
  // the words on the keys that have one, in two lines if there is a space: [what it says, how far the key is moved along]
  c.font = `600 ${Math.round((0.27 * pitch * 1024) / W)}px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif`;
  for (const [key, [say, dx]] of Object.entries(words)) {
    const [r, col] = key.split(',').map(Number), parts = say.split(' ');
    parts.forEach((w, n) => c.fillText(w, ((keyX(rows, pitch, r, col) + dx * pitch) / W + 0.5) * 1024, ((r + 0.5 + (n - (parts.length - 1) / 2) * 0.27) / rows.length) * H));
  }
  s.tex.needsUpdate = true;
  const m = G.plane(W, D, new THREE.MeshStandardMaterial({ map: s.tex, transparent: true, roughness: 0.6 }), [0, pitch * 0.42 - ((rows.length - 1) / 2) * pitch * 0.04 + 0.0015, -pitch * 0.03]);
  // the rows step down towards the front, so the sheet leans with them
  m.rotation.x = -Math.PI / 2 + 0.04; m.userData.noShadow = true;
  return m;
}

/** Storage tube terminal: lines stay lit on the screen itself until the whole face is flashed clean. */
export function storageTube(): Built {
  const root = G.group();
  // Laid out to a Tektronix 4010 of 1972. Its manual gives 41.5 in high, 18.25 wide and 28.5 deep: 0.0602 to the inch.
  const cream = ink(0xd3ccb8), grey = ink(0x6d6865), slate = ink(0x4b4e51), black = ink(0x0b0c0d), steel = ink(0x8d9194), Q = Math.PI / 2;
  const paint: THREE.Object3D[] = [], soft: THREE.Object3D[] = [];
  const W = 1.1, IN = 1.02, INCH = 0.0602;
  // The stand: two square rails on glides, two bars across them, and the pedestal, which holds the power supply. Its
  // sides are cream, its front a slate panel with two rows of slots.
  for (const sx of [-1, 1]) {
    soft.push(G.box(0.06, 0.06, 1.37, steel, [sx * 0.49, 0.075, 0.035], 0.004));
    for (const z of [-0.61, 0.68]) soft.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.046, 12), black), sx * 0.49, 0.023, z));
    paint.push(G.box(0.04, 1.62, 0.62, cream, [sx * 0.4015, 0.91, -0.3], 0.008));
  }
  for (const z of [-0.52, -0.08]) soft.push(G.box(0.94, 0.05, 0.05, steel, [0, 0.075, z], 0.004));
  paint.push(G.box(0.765, 1.62, 0.58, slate, [0, 0.91, -0.3], 0.006));
  for (const [y, h] of [[1.44, 0.05], [0.86, 0.05], [0.79, 0.05]]) for (let i = 0; i < 18; i++) soft.push(G.box(0.012, h, 0.006, black, [(i - 8.5) * 0.034, y, -0.009], 0));
  // The head, from the side: the lip of the keyboard, the foot of the screen, the top, and the long slope to the back.
  // Two cream cheeks and a cream cover hold a grey moulding that is keyboard and screen surround in one.
  const LIP = 0.858, KY = 1.65, HZ = 0.35, HY = 1.83, TZ = 0.19, TOP = 2.5, RZ = -0.858;
  const side: [number, number][] = [[RZ, 1.74], [0.5, 1.54], [LIP, 1.55], [LIP, KY], [HZ, HY], [TZ, TOP], [TZ - 0.09, TOP], [RZ, 2.08]];
  for (const sx of [-1, 1]) {
    paint.push(G.profile(side, 0.04, cream, [sx * (W / 2 - 0.02), 0, 0], 0.012));
    // a dark slot runs along each cheek, under the slope of the cover
    const slot = G.box(0.008, 0.028, 0.72, black, [sx * (W / 2), 2.03, -0.33], 0); slot.rotation.x = -Math.atan2(0.42, 0.958); soft.push(slot);
  }
  paint.push(G.profile([[TZ - 0.012, TOP - 0.006], [TZ - 0.09, TOP - 0.006], [RZ + 0.006, 2.074], [RZ + 0.006, 1.75], [RZ + 0.05, 1.75], [RZ + 0.05, 2.04], [TZ - 0.09, TOP - 0.05], [TZ - 0.012, TOP - 0.05]], IN, cream, undefined, 0));
  paint.push(G.profile([[RZ + 0.04, 1.755], [0.49, 1.555], [LIP - 0.014, 1.565], [LIP - 0.014, KY - 0.012], [HZ - 0.018, HY - 0.014], [HZ - 0.115, HY], [TZ - 0.115, TOP - 0.05], [TZ - 0.14, TOP - 0.05], [RZ + 0.04, 2.05]], IN, grey, undefined, 0.004));
  // The front of the head leans back by fourteen degrees. A flat margin, then a funnel that slopes in to the glass, of
  // which 8 1/4 by 6 3/8 inches can be seen.
  const s = screen(512, 384), lean = Math.atan2(HZ - TZ, TOP - HY), front = G.group();
  const outer = rounded(0.86, 0.56, 0.05).getPoints(5), inner = rounded(8.25 * INCH, 6.375 * INCH, 0.04).getPoints(5);
  const margin = rounded(IN, 0.66, 0.012); margin.holes.push(new THREE.Path(outer));
  const pos: number[] = [], n = outer.length;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = outer[i], B = outer[j], C = inner[j], D = inner[i]; pos.push(A.x, A.y, 0, B.x, B.y, 0, C.x, C.y, -0.05, A.x, A.y, 0, C.x, C.y, -0.05, D.x, D.y, -0.05); }
  const funnel = new THREE.BufferGeometry(); funnel.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); funnel.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); funnel.computeVertexNormals();
  const surround = [put(G.extruded(margin, 0.05, grey, [0, 0, -0.025], 0.004), 0, 0, -0.025), new THREE.Mesh(funnel, grey), G.box(0.15, 0.042, 0.008, ink(0xc3c4bd), [0.35, -0.298, 0.002], 0),
    ...[-1, 1].flatMap((sx) => [-1, 1].map((sy) => G.cyl(0.011, 0.008, black, [sx * 0.47, sy * 0.285, 0.002], 10).rotateX(Q)))];
  front.add(weld(M.plastic(0xffffff, 0.6), ...surround), G.bulge(8.25 * INCH + 0.016, 6.375 * INCH + 0.013, 0.024, M.lit(s, 1.15, 0.9), [0, 0, -0.062]));
  front.position.set(0, (HY + TOP) / 2, (HZ + TZ) / 2 - 0.012); front.rotation.x = -lean;
  root.add(front);
  // The back of the pedestal: slots, the rating plate, the socket for the line to the computer, and the mains lead.
  const rear = screen(280, 512), rc = rear.ctx;
  rc.clearRect(0, 0, 280, 512);
  rc.fillStyle = 'rgba(12,13,14,.9)'; for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) rc.fillRect(41 + i * 11, 40 + r * 30, 4, 20);
  rc.fillStyle = '#c9ccc8'; rc.fillRect(70, 170, 140, 58);
  rc.fillStyle = 'rgba(20,21,22,.9)'; rc.textAlign = 'center'; rc.textBaseline = 'middle'; rc.font = '600 18px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif';
  rc.fillText('DISPLAY TERMINAL', 140, 188); rc.fillText('115 V  60 HZ', 140, 210);
  rear.tex.needsUpdate = true;
  const backFace = G.plane(0.76, 1.39, new THREE.MeshStandardMaterial({ map: rear.tex, transparent: true, roughness: 0.6 }), [0, 0.9, -0.5906]); backFace.rotation.y = Math.PI; backFace.userData.noShadow = true;
  root.add(backFace);
  // Two staggered rows of contacts in a flared shell that keys the plug: the wider side has the extra pin.
  const tin = ink(0xa2a6aa), SY = 0.52;
  const socket = (w: number, h: number) => { const o = new THREE.Shape(); o.moveTo(-w, h); o.lineTo(w, h); o.lineTo(w - 0.008, -h); o.lineTo(0.008 - w, -h); o.closePath(); return o; };
  const rim = socket(0.07, 0.022); rim.holes.push(socket(0.065, 0.018));
  soft.push(G.box(0.2, 0.06, 0.012, slate, [-0.16, SY, -0.594], 0), G.extruded(rim, 0.022, tin, [-0.16, SY, -0.608], 0), G.extruded(socket(0.066, 0.019), 0.012, black, [-0.16, SY, -0.603], 0));
  // two fasteners low on the cover of the head
  for (const sx of [-1, 1]) soft.push(G.cyl(0.022, 0.012, black, [sx * 0.4, 1.83, RZ + 0.002], 12).rotateX(Q));
  for (let row = 0; row < 2; row++) for (let i = 0; i < 13 - row; i++) soft.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.008, 6).rotateX(Q), ink(0xd8ad60)), -0.16 + (i - 6 + row / 2) * 0.0093, SY + 0.007 - row * 0.014, -0.612));
  for (const x of [-0.245, -0.075]) soft.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.016, 6).rotateX(Q), tin), x, SY, -0.606));
  // the line to the computer, in a hooded plug on that socket, and the mains lead: both go down into the stand
  soft.push(G.box(0.16, 0.05, 0.05, black, [-0.16, SY, -0.638], 0), ...sunk([[-0.16, SY - 0.01, -0.66], [-0.16, SY - 0.05, -0.7], [-0.16, 0.15, -0.72], [-0.16, 0, -0.725]], 0.011, steel));
  soft.push(G.cyl(0.028, 0.04, black, [0.2, 0.4, -0.604], 10).rotateX(Q));
  soft.push(...sunk([[0.2, 0.4, -0.61], [0.2, 0.36, -0.68], [0.2, 0.15, -0.72], [0.2, 0, -0.725]], 0.012, black));
  // The deck of the keyboard, which slopes down to the lip. The keys stand in a well, seven inches of them at three
  // quarters of an inch, with the lamps and rocker switches in a row behind.
  const tilt = Math.atan2(HY - KY, LIP - HZ), ROWS = [14, 14, 14, 12], KP = 0.0455;
  const plain = ink(0x827c79), khaki = ink(0x8d8566), caps = keyCaps(ROWS, KP, 7, plain, plain);
  const legends = keyLegends(ROWS, KP, { '0,13': ['PAGE', 0], '1,0': ['ALT MODE', 0], '1,12': ['LINE FEED', 0], '1,13': ['RETURN', 0.2], '2,0': ['CTRL', 0], '2,11': ['RUB OUT', 0], '2,12': ['RESET', 0], '2,13': ['BREAK', 0], '3,0': ['SHIFT', -0.42], '3,11': ['SHIFT', 0.42] });
  // the wide keys: return at the end of the second row, shift at both ends of the last. Q, Y, U, a few figures and
  // the line feed are khaki.
  for (const [n, side, wide] of [[27, 0.2, 1.42], [42, -0.42, 1.8], [53, 0.42, 1.8]]) { const cap = caps.children[n] as THREE.Mesh; cap.scale.x = wide; cap.position.x += side * KP; }
  for (const n of [6, 7, 9, 10, 15, 20, 21, 26]) (caps.children[n] as THREE.Mesh).material = khaki;
  caps.position.set(-0.09, 0.002, 0.02); legends.position.x = -0.09; legends.position.y += 0.002; legends.position.z += 0.02;
  // the well is cut close round the keys, row by row
  const onDeck: THREE.Object3D[] = [...ROWS.map((n, r) => {
    const x0 = keyX(ROWS, KP, r, 0) - KP * (r === 3 ? 1.24 : 0.55) - 0.09, x1 = keyX(ROWS, KP, r, n - 1) + KP * (r === 3 ? 1.24 : r === 1 ? 0.86 : 0.55) - 0.09;
    return G.box(x1 - x0, 0.004, KP + 0.002, black, [(x0 + x1) / 2, 0, (r - 1.5) * KP + 0.02], 0);
  }), G.box(0.335, 0.004, 0.05, black, [-0.09, 0, 0.132], 0), caps];
  // Two thumbwheels steer the crosshair, sunk in the deck at right angles: one rolls it up and down, the other across.
  const white = ink(0xe6e4da);
  onDeck.push(G.box(0.028, 0.004, 0.066, black, [0.43, 0, -0.05], 0), G.box(0.066, 0.004, 0.028, black, [0.41, 0, 0.09], 0),
    put(knurled(0.034, 0.018, 34, white), 0.43, -0.012, -0.05).rotateY(Q), put(knurled(0.034, 0.018, 34, white), 0.41, -0.012, 0.09));
  for (const x of [-0.3, -0.19, -0.155]) onDeck.push(put(new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 5, 0, Math.PI * 2, 0, Q), ink(0x8e1c17)), x, 0, -0.15));
  for (const [i, x] of [-0.25, -0.09, 0.01, 0.11].entries()) { const rocker = G.box(0.045, 0.016, 0.02, ink(0xb3ab8c), [x, 0.006, -0.15], 0.002); rocker.rotation.z = i % 2 ? -0.2 : 0.2; onDeck.push(G.box(0.052, 0.005, 0.027, black, [x, 0, -0.15], 0), rocker); }
  const deck = G.group(weld(M.plastic(0xffffff, 0.5), ...onDeck), legends);
  deck.rotation.x = tilt; deck.position.set(0, (HY + KY) / 2 - 0.012, (LIP + HZ) / 2 - 0.014);
  root.add(deck, weld(M.enamel(0xffffff), ...paint), weld(M.plastic(0xffffff, 0.6), ...soft));
  const BG = '#0b3f31', FG = '#b2ffd9';
  // The crosshair is not stored. Once the plot is finished it is drawn over a copy of it, wherever the wheels have it.
  const kept = document.createElement('canvas'); kept.width = 512; kept.height = 384;
  let cycle = -1, done = 0, saved = false;
  // the terminal of 1972 is 1.05 m high
  return realSize({
    root, inDark: 'glows', glow: 0x4dff86, view: [26, 9], surface: s.canvas,
    views: { wheels: { at: [0.72, 2.12, 1.18], to: [0.38, 1.74, 0.62], fov: 32, play: 0.1 }, },
    update: ({ t }) => {
      const c = s.ctx, T = 14, k = Math.floor(t / T), u = (t % T);
      if (k !== cycle) { cycle = k; done = 0; saved = false; }
      if (u < 0.5) { // the erase flash
        const f = 1 - u / 0.5;
        c.fillStyle = `rgb(${11 + 150 * f},${63 + 192 * f},${49 + 150 * f})`; c.fillRect(0, 0, 512, 384);
      } else {
        if (done === 0) { c.fillStyle = BG; c.fillRect(0, 0, 512, 384); }
        c.strokeStyle = FG; c.fillStyle = FG; c.lineWidth = 2; c.shadowColor = FG; c.shadowBlur = 4;
        const want = Math.min(400, Math.floor((u - 0.5) * 70));
        if (done === 400) {
          c.shadowBlur = 0;
          if (!saved) { kept.getContext('2d')!.drawImage(s.canvas, 0, 0); saved = true; }
          c.drawImage(kept, 0, 0);
          const hx = 300 + 110 * Math.sin((u - 6.2) * 0.6), hy = 150 + 50 * Math.sin((u - 6.2) * 0.43);
          c.globalAlpha = 0.6; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, hy); c.lineTo(512, hy); c.moveTo(hx, 0); c.lineTo(hx, 384); c.stroke(); c.globalAlpha = 1;
          s.tex.needsUpdate = true;
          return;
        }
        if (done === want) return;
        for (; done < want; done++) {
          if (done === 0) {
            // The axes and reference level are written once, like the stored trace.
            c.beginPath(); c.moveTo(40, 30); c.lineTo(40, 300); c.lineTo(480, 300);
            for (let y = 70; y <= 270; y += 50) { c.moveTo(35, y); c.lineTo(45, y); }
            for (let x = 48; x < 480; x += 12) { c.moveTo(x, 170); c.lineTo(x + 3, 170); }
            c.stroke(); c.font = '16px monospace';
            c.fillText('+1', 14, 76); c.fillText('0', 22, 176); c.fillText('-1', 14, 276);
          }
          const x0 = 40 + done * 1.1, x1 = x0 + 1.1;
          const f = (x: number) => 170 - 100 * Math.sin((x - 40) / 44) * Math.exp(-(x - 40) / 520);
          c.beginPath(); c.moveTo(x0, f(x0)); c.lineTo(x1, f(x1)); c.stroke();
          if (done % 40 === 0) { c.beginPath(); c.moveTo(x0, 296); c.lineTo(x0, 304); c.stroke(); }
          if (done === 399) { c.font = '26px "PT Mono", monospace'; c.fillText(`T = ${now().hhmmss}`, 56, 350); }
        }
        c.shadowBlur = 0;
      }
      s.tex.needsUpdate = true;
    },
  }, 0.0254 / INCH, plinthOf('storage-tube'));
}

const NIXIE: Record<number, [number, number][]> = {
  1: [[0.34, 1.3], [0.56, 1.6], [0.56, 0.8], [0.56, 0]],
  2: [[0.1, 1.2], [0.24, 1.5], [0.5, 1.6], [0.76, 1.5], [0.9, 1.22], [0.8, 0.9], [0.45, 0.45], [0.1, 0], [0.5, 0], [0.92, 0]],
  3: [[0.12, 1.6], [0.88, 1.6], [0.46, 1.0], [0.72, 0.94], [0.9, 0.68], [0.9, 0.36], [0.7, 0.1], [0.45, 0], [0.22, 0.08], [0.1, 0.28]],
  4: [[0.72, 0], [0.72, 0.8], [0.72, 1.6], [0.4, 1.05], [0.1, 0.5], [0.5, 0.5], [0.95, 0.5]],
  5: [[0.86, 1.6], [0.22, 1.6], [0.16, 0.94], [0.44, 1.04], [0.7, 1.0], [0.9, 0.74], [0.9, 0.36], [0.7, 0.1], [0.45, 0], [0.22, 0.08], [0.1, 0.28]],
  6: [[0.76, 1.6], [0.42, 1.2], [0.17, 0.72], [0.12, 0.4], [0.25, 0.12], [0.5, 0], [0.75, 0.12], [0.88, 0.4], [0.8, 0.74], [0.55, 0.92], [0.3, 0.84], [0.16, 0.6]],
  7: [[0.1, 1.6], [0.5, 1.6], [0.9, 1.6], [0.66, 0.8], [0.4, 0]],
};
NIXIE[9] = NIXIE[6].map(([x, y]) => [1 - x, 1.6 - y]);
const ring = (cx: number, cy: number, rx: number, ry: number, n = 14): [number, number][] => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * Math.PI * 2) * rx, cy + Math.sin((i / n) * Math.PI * 2) * ry]);

/** The pen strokes of a numeral in a box 1 wide and 1.6 high. Shared with anything that writes digits by hand. */
export function strokesOf(d: number): [number, number][][] {
  if (d === 0) { const r = ring(0.5, 0.8, 0.4, 0.8, 16); return [[...r, r[0]]]; }
  if (d === 8) { const a = ring(0.5, 1.22, 0.33, 0.38), b = ring(0.5, 0.42, 0.42, 0.42); return [[...a, a[0]], [...b, b[0]]]; }
  return [NIXIE[d]];
}

/** The line a numeral follows inside a tube: one curve, or two for an 8. */
function numeralCurves(d: number): THREE.CatmullRomCurve3[] {
  const curve = (pts: [number, number][], closed: boolean) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3((p[0] - 0.5) * 0.42, 0.2 + p[1] * 0.5, 0)), closed, 'catmullrom', 0.35);
  if (d === 0) return [curve(ring(0.5, 0.8, 0.4, 0.8, 16), true)];
  if (d === 8) return [curve(ring(0.5, 1.22, 0.33, 0.38), true), curve(ring(0.5, 0.42, 0.42, 0.42), true)];
  return [curve(NIXIE[d], false)];
}

/**
 * A numeral etched from sheet metal, standing in the plane `z`: a flat strip `w` wide along its line, with a leg down
 * to `foot`. The cut edge remains visible when viewed along the stack.
 */
function sheetNumeral(d: number, z: number, w: number, foot: number): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [];
  const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, e: THREE.Vector3) => {
    const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize();
    for (const p of [a, b, c, a, c, e]) { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); }
  };
  const low = new THREE.Vector3(0, 9, 0);
  for (const c of numeralCurves(d)) {
    const n = c.points.length * 7;
    let was: THREE.Vector3[] = [];
    for (let i = 0; i <= n; i++) {
      const p = c.getPointAt(i / n), t = c.getTangentAt(i / n);
      if (p.y < low.y) low.copy(p);
      const cur = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([side, face]) =>
        new THREE.Vector3(p.x - side * t.y * w / 2, p.y + side * t.x * w / 2, z + face * 0.002));
      if (i) for (let j = 0; j < 4; j++) {
        const k = (j + 1) % 4;
        quad(was[j], cur[j], cur[k], was[k]);
      }
      if (!c.closed && !i) quad(cur[0], cur[1], cur[2], cur[3]);
      if (!c.closed && i === n) quad(cur[3], cur[2], cur[1], cur[0]);
      was = cur;
    }
  }
  const stem = new THREE.BoxGeometry(2 * w / 3, low.y - foot, 0.003).translate(low.x, (low.y + foot) / 2, z).toNonIndexed();
  pos.push(...stem.attributes.position.array);
  nor.push(...stem.attributes.normal.array);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  return geo;
}

/**
 * A small glass valve envelope: straight wall, heavy bottom, domed top, and the pip where it was sealed off the pump.
 * Both surfaces of the wall are drawn, one inside the other, and that is what shows that the glass has thickness.
 */
function envelopeGeo(r: number, h: number, seg = 52): THREE.BufferGeometry {
  const q = r - 0.024;
  // Keep the long barrel straight. Splining across its full height bows the wall and
  // magnifies the window reflection across the numeral. Return down the inside.
  const shoulder = spline([[r, h * 0.8], [r * 0.94, h * 0.9], [r * 0.7, h * 0.975], [r * 0.34, h * 0.998], [0, h]], 3);
  const inside = spline([[q, h * 0.8], [q * 0.93, h * 0.89], [q * 0.68, h * 0.957], [q * 0.3, h * 0.98], [0, h * 0.984]], 3);
  const profile = [[0, 0], [r * 0.93, 0], [r, 0.03], [r, 0.06], ...shoulder, ...inside.reverse(), [q, 0.085], [q * 0.9, 0.05], [0, 0.05]];
  return new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), seg);
}

/** Nixie tubes: ten shaped cathodes stacked in neon behind a mesh anode. The one that is energised glows. */
export function nixie(): Built {
  const root = G.group();
  const on = M.glow(0xff7a24, 2.4), aura = M.add(null, 0xff4a08, 0.24);
  const sheet = new THREE.MeshStandardMaterial({ color: 0x94999b, metalness: 0.5, roughness: 0.55, side: THREE.DoubleSide });
  const gauze = meshMat(meshTexture(28, 22), 0.8), glass = M.bulb(0x9fb1ae, 0.72, 0x3a1200);
  glass.specularIntensity = 0.38;
  const mica = new THREE.MeshStandardMaterial({ color: 0xa89a7c, roughness: 0.5, transparent: true, opacity: 0.55 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.7, metalness: 0.3, side: THREE.DoubleSide });
  const nickel = ink(0xb4b8bc), brass = ink(0xb08d4a);
  // From the front of the tube to the back. This is the usual order: it lets the numerals in front hide the lit one least.
  const ORDER = [6, 7, 5, 8, 4, 3, 9, 2, 0, 1], zOf = (d: number) => (4.5 - ORDER.indexOf(d)) * 0.03;
  // All six tubes are alike inside, so every shape is made once and shared.
  const stack = G.merge(ORDER.flatMap((d) => {
    // each figure is held at its head as well, by a tab up to the disc above
    const high = numeralCurves(d).flatMap((c) => c.getSpacedPoints(24)).reduce((a, p) => (p.y > a.y + 0.004 || (p.y > a.y - 0.004 && Math.abs(p.x) < Math.abs(a.x)) ? p : a));
    return [sheetNumeral(d, zOf(d), 0.009, 0.115), new THREE.BoxGeometry(0.013, 1.12 - high.y, 0.003).translate(high.x, (1.12 + high.y) / 2, zOf(d)).toNonIndexed()];
  }));
  const glowing = (d: number, r: number, segScale = 5, radial = 10) => {
    const parts = numeralCurves(d).map((c) => new THREE.TubeGeometry(c, Math.max(10, c.points.length * segScale), r, radial, c.closed).translate(0, 0, zOf(d)));
    // the glow closes round the ends of an open figure
    for (const c of numeralCurves(d)) if (!c.closed) for (const q of [0, 1]) { const e = c.getPointAt(q); parts.push(new THREE.SphereGeometry(r, radial, 6).translate(e.x, e.y, zOf(d)) as unknown as THREE.TubeGeometry); }
    const out = G.merge(parts);
    for (const p of parts) p.dispose();
    return out;
  };
  const core = ORDER.map((_, d) => glowing(d, 0.012, 5, 10)), sheath = ORDER.map((_, d) => glowing(d, 0.027, 5, 10));
  const coreLo = ORDER.map((_, d) => glowing(d, 0.012, 3, 6)), sheathLo = ORDER.map((_, d) => glowing(d, 0.027, 3, 6));
  const shell = envelopeGeo(0.29, 1.3, 32);
  const cage = new THREE.CylinderGeometry(0.25, 0.25, 0.98, 20, 1, true).translate(0, 0.62, 0);
  const back = new THREE.CylinderGeometry(0.243, 0.243, 0.96, 18, 1, true, Math.PI * 0.62, Math.PI * 0.76).translate(0, 0.62, 0);
  const micasParts = [0.12, 1.12].map((y) => new THREE.CylinderGeometry(0.258, 0.258, 0.01, 18).translate(0, y, 0));
  const micas = G.merge(micasParts);
  for (const p of micasParts) p.dispose();
  const xs = [-1.78, -1.12, -0.33, 0.33, 1.12, 1.78];
  const metal: THREE.Object3D[] = [], sockets: THREE.Object3D[] = [];
  // Side posts carry the anode past the mica discs. Ceramic collars keep the metalwork apart.
  const ceramic = ink(0xd8cfb7);
  // Batch static per-tube assemblies across all six tubes to cut draw calls.
  const allNumerals = new Swarm(stack, sheet, xs.length), allBacks = new Swarm(back, dark, xs.length);
  const allCages = new Swarm(cage, gauze, xs.length), allMicas = new Swarm(micas, mica, xs.length);
  const allShells = new Swarm(shell, glass, xs.length);
  allNumerals.mesh.userData.noShadow = true;
  xs.forEach((x, i) => { allNumerals.put(i, x, 0.36, 0); allBacks.put(i, x, 0.36, 0); allCages.put(i, x, 0.36, 0); allMicas.put(i, x, 0.36, 0); allShells.put(i, x, 0.36, 0); });
  for (const sw of [allNumerals, allBacks, allCages, allMicas, allShells]) { sw.done(); root.add(sw.mesh); }
  const tubes = xs.map((x) => {
    const g = G.group(); g.position.set(x, 0.36, 0);
    // the glow is a sheath of excited neon a little way off the metal, so the lit numeral looks fatter than its strip
    const hot = ORDER.map((_, d) => {
      const lit = new THREE.Mesh(core[d], on); lit.userData.noShadow = true;
      const litLo = new THREE.Mesh(coreLo[d], on); litLo.userData.noShadow = true;
      const hi = G.group(lit, new THREE.Mesh(sheath[d], aura));
      const lo = G.group(litLo, new THREE.Mesh(sheathLo[d], aura));
      const h = new THREE.LOD();
      h.addLevel(hi, 0); h.addLevel(lo, 2.6);
      h.visible = false;
      g.add(h);
      return h;
    });
    g.add(halo(0xff5a10, 1.3, [0, 0.62, 0.05], 0.5));
    root.add(g);
    // the frame of the anode: a hoop round each end of the gauze and a strip down each edge of the screen
    for (const y of [0.14, 1.1]) metal.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.253, 0.253, 0.024, 36, 1, true), nickel), x, 0.36 + y, 0));
    for (const s of [-1, 1]) metal.push(G.box(0.03, 0.98, 0.012, nickel, [x + s * 0.23, 0.98, -0.092], 0));
    for (const sign of [-1, 1]) {
      const px = x + sign * 0.229;
      metal.push(G.rod([px, 0.39, -0.065], [px, 1.53, -0.065], 0.009, nickel, 8));
      for (const y of [0.46, 1.50]) {
        sockets.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.032, 12), ceramic), px, y, -0.065));
        metal.push(studs([[px, y + 0.016, -0.065]], 0.014, nickel));
      }
    }
    // a lead for every numeral and one for the anode, up through the glass of the base
    for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2; metal.push(G.rod([x + Math.cos(a) * 0.17, 0.37, Math.sin(a) * 0.17], [x + Math.cos(a) * 0.17, 0.485, Math.sin(a) * 0.17], 0.006, nickel, 5)); }
    // the socket: a bakelite ring in a brass ferrule
    sockets.push(G.cyl(0.33, 0.1, ink(0x15130f), [x, 0.33, 0], 32, 0.31));
    metal.push(G.cyl(0.328, 0.03, brass, [x, 0.324, 0], 32));
    return { hot, lit: -1 };
  });
  // A small neon lamp for each dot of the colons, on a brass stalk: two wires in a bulb, and the glow sits on them.
  const lampGlass: THREE.BufferGeometry[] = [], lampGlow: THREE.BufferGeometry[] = [];
  const bulbShape = spline([[0, -0.07], [0.05, -0.07, 1], [0.055, 0.02], [0.03, 0.07], [0, 0.08]], 4).map(([r, y]) => new THREE.Vector2(r, y));
  for (const x of [-0.725, 0.725]) for (const y of [0.74, 1.04]) {
    lampGlass.push(new THREE.LatheGeometry(bulbShape, 20).translate(x, y, 0));
    lampGlow.push(new THREE.SphereGeometry(0.024, 12, 8).scale(1, 1.5, 1).translate(x, y, 0));
    root.add(halo(0xff5a10, 0.22, [x, y, 0], 0.6));
    for (const s of [-1, 1]) metal.push(G.rod([x + s * 0.014, y - 0.07, 0], [x + s * 0.014, y + 0.02, 0], 0.005, nickel, 5));
    metal.push(G.rod([x, y - 0.08, -0.08], [x, y - 0.08, 0], 0.008, brass, 6), G.cyl(0.05, 0.012, brass, [x, y - 0.074, 0], 16));
    if (y > 1) metal.push(G.rod([x, 0.3, -0.08], [x, y - 0.07, -0.08], 0.012, brass, 8));
    // the second wire, in a black sleeve down the back of the stalk
    sockets.push(cord([[x + 0.014, y - 0.075, -0.01], [x + 0.02, y - 0.1, -0.05], [x + 0.016 * (y > 1 ? 1 : -1), y - 0.16, -0.094], [x + 0.016 * (y > 1 ? 1 : -1), 0.3, -0.094]], 0.006, ink(0x15130f), 14, 4));
  }
  const pips = new THREE.Mesh(G.merge(lampGlow), M.glow(0xff6a1a, 2.4)); pips.userData.noShadow = true;
  root.add(pips, new THREE.Mesh(G.merge(lampGlass), M.bulb(0x9fb1ae, 0.7, 0x3a1200)));
  // the base: a block of dark wood under a brass plate
  metal.push(G.box(4.3, 0.014, 0.82, brass, [0, 0.302, 0], 0.004), screws([[-2.08, 0.31, 0.34], [2.08, 0.31, 0.34], [-2.08, 0.31, -0.34], [2.08, 0.31, -0.34]], 0.026, 'y', brass));
  sockets.push(feet(4.5, 1.0, 0.07, 0.04, -0.04));
  // the lead: in through a grommet at the back of the base, and from there down into the stand
  sockets.push(put(hoop(0.036, 0.014, ink(0x151515)).rotateX(Math.PI / 2), 1.7, 0.12, -0.5), ...sunk([[1.7, 0.12, -0.47], [1.7, 0.115, -0.58], [1.7, 0.07, -0.65], [1.7, -0.04, -0.67]], 0.03, ink(0x151515), 18, 6));
  root.add(G.rbox(4.5, 0.3, 1.0, 0.05, M.wood(0x4b2f1b), [0, 0.15, 0]), weld(M.brass(), ...metal), weld(M.plastic(0xffffff, 0.4), ...sockets));
  // An IN-18 is 29.5 mm across, and our glass is 0.58 of our units
  return inHand({
    root, inDark: 'glows', glow: 0xff6a1a, view: [20, 9], zoom: 1.12,
    // the tube that counts seconds, from far enough round that the stack shows as a stack, and far enough back that a
    // square frame holds the whole numeral between its two micas
    views: { stack: { at: [3.2, 1.15, 0.9], to: [1.78, 0.99, 0], fov: 28, play: 0.6 } },
    update: () => {
      const d = now().digits;
      tubes.forEach((tb, i) => {
        if (tb.lit === d[i]) return;
        if (tb.lit >= 0) tb.hot[tb.lit].visible = false;
        tb.hot[d[i]].visible = true; tb.lit = d[i];
      });
    },
  }, 0.0295 / 0.58);
}

/** Vacuum fluorescent display: hot filaments in front, mesh grids, phosphor segments behind, all in a flat glass box. */
export function vfd(): Built {
  const root = G.group();
  const s = screen(768, 256);
  const y = 0.82, PW = 2.58, PH = 0.76, Q = Math.PI / 2;
  const metal: THREE.Object3D[] = [], body: THREE.Object3D[] = [];
  const tin = ink(0xc2c5c8), steel = ink(0x9aa0a6), dark = ink(0x23262a);
  // where the clock puts its six digits and two colons, in the units of the lit plane
  const dw = Math.min(768 / (3 * 2.55 + 0.4), 256 * 0.36), K = PW / 768;
  const digits: number[] = [], colons: number[] = [];
  for (let g = 0, px = (768 - (6 * dw * 1.18 + 2 * dw * 0.55)) / 2 + dw * 0.09; g < 3; g++) {
    for (let i = 0; i < 2; i++) { digits.push((px + dw / 2 - 384) * K); px += dw * 1.18; }
    if (g < 2) { colons.push((px + dw * 0.14 - 384) * K); px += dw * 0.55; }
  }

  // Cut ends leave a dark insulating gap at each junction. Use the very same masks for
  // the phosphor in daylight and the light it gives off, including the two isolated dots.
  const print = (ctx: CanvasRenderingContext2D, pattern: number[], dotsOn: boolean, colour: string) => {
    ctx.fillStyle = colour;
    const w = dw * 0.16, reach = (dw - w) / 2, rise = (dw * 1.85 - w) / 2;
    for (const [i, x] of digits.entries()) {
      for (const k of SEG[pattern[i]]) {
        const [x0, y0, x1, y1] = SEG_LINES[k], vertical = x0 === x1;
        const a = (vertical ? rise / 2 : reach) - 1.6, b = w / 2;
        ctx.save();
        ctx.translate(384 + x / K + (x0 + x1 - 1) * reach, 128 + (1 - (y0 + y1) / 2) * rise);
        if (vertical) ctx.rotate(Q);
        ctx.beginPath(); ctx.moveTo(-a, 0); ctx.lineTo(-a + b, -b); ctx.lineTo(a - b, -b);
        ctx.lineTo(a, 0); ctx.lineTo(a - b, b); ctx.lineTo(-a + b, b); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }
    if (dotsOn) for (const x of colons) for (const sg of [-1, 1]) {
      ctx.beginPath(); ctx.arc(384 + x / K, 128 + sg * dw * 0.33, w / 2, 0, 2 * Math.PI); ctx.fill();
    }
  };

  // The envelope: a glass tray sealed face down on a glass plate with a line of frit. The inside of the tray is drawn
  // as well as the outside, which is what gives the glass its thickness.
  const glass = M.glass(0xc9d1cf, 0.03, 0.6);
  root.add(put(new THREE.Mesh(G.merge([G.rbox(3.04, 0.98, 0.26, 0.04, tin).geometry, new THREE.BoxGeometry(2.94, 0.88, 0.205).translate(0, 0, -0.0075)]), glass), 0, y, 0));
  const frit = ink(0x9aa19c);
  for (const sg of [-1, 1]) body.push(G.box(3.044, 0.02, 0.016, frit, [0, y + sg * 0.482, -0.088], 0), G.box(0.02, 0.95, 0.016, frit, [sg * 1.512, y, -0.088], 0));
  // the tip where the tube was sealed off the pump
  const tip = G.lathe(spline([[0, 0], [0.04, 0, 1], [0.04, 0.05], [0.018, 0.09], [0, 0.1]], 3), glass, 12); tip.rotation.z = Q; tip.position.set(-1.52, y, 0);
  root.add(tip);

  // The anodes. By day the phosphor of every segment shows, pale against the black of the plate, with the printed
  // tracks that lead each one down to the bottom edge. The lit segments are light added to that.
  const day = screen(768, 256), dc = day.ctx;
  dc.fillStyle = '#050606'; dc.fillRect(0, 0, 768, 256);
  dc.strokeStyle = '#232825'; dc.lineWidth = 1.5;
  for (const x of digits) for (let i = 0; i < 8; i++) { const px = x / K + 384 + (i - 3.5) * 9; dc.beginPath(); dc.moveTo(px, 216); dc.lineTo(px + (i - 3.5) * 2, 256); dc.stroke(); }
  print(dc, digits.map(() => 8), true, '#606d62');
  day.tex.needsUpdate = true;
  const lit = M.lit(s, 1.7, 0.2); lit.color.set(0xffffff); lit.map = day.tex;
  const phosphor = G.plane(PW, PH, lit, [0, y, -0.088]); phosphor.userData.noShadow = true;
  root.add(phosphor);
  body.push(G.box(2.9, 0.84, 0.02, ink(0x0b0c0d), [0, y, -0.1], 0));

  // One etched mesh grid over each digit, in its own frame on two feet, and a narrow one over each colon.
  const cells: THREE.BufferGeometry[] = [];
  const gridAt = (x: number, w: number, h: number) => {
    const geo = new THREE.PlaneGeometry(w, h).translate(x, 0, 0), pos = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / PW + 0.5, pos.getY(i) / PH + 0.5);
    cells.push(geo);
    for (const sg of [-1, 1]) {
      metal.push(G.box(w + 0.008, 0.008, 0.006, steel, [x, y + (sg * h) / 2, -0.062], 0), G.box(0.008, h, 0.006, steel, [x + (sg * w) / 2, y, -0.062], 0));
      metal.push(G.box(0.014, 0.012, 0.03, steel, [x + sg * (w / 2 - 0.03), y - h / 2 - 0.006, -0.076], 0)); if (sg > 0) metal.push(G.box(0.05, 0.012, 0.03, steel, [x, y + h / 2 + 0.006, -0.076], 0));
    }
  };
  for (const x of digits) gridAt(x, 0.345, 0.60);
  for (const x of colons) gridAt(x, 0.1, 0.42);
  root.add(put(new THREE.Mesh(G.merge(cells), meshMat(meshTexture(90, 28, false), 0.42)), 0, y, -0.062));

  // Filaments: hair-thin wires stretched across the front between two pressed supports, one of which carries the
  // feather springs that keep them taut. They run too cool for their glow to be seen by day.
  const fil = new THREE.MeshStandardMaterial({ color: 0x8d8a84, roughness: 0.6, emissive: 0xff4a1c, emissiveIntensity: 0.05 });
  const wires: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 4; i++) {
    const fy = y - 0.27 + i * 0.18;
    wires.push(new THREE.CylinderGeometry(0.0019, 0.0019, 2.625, 5).rotateZ(Q).translate(-0.026, fy, 0.05));
    const spring = G.box(0.075, 0.008, 0.022, steel, [1.322, fy + 0.012, 0.05], 0); spring.rotation.z = 0.33;
    // A return fold and eyelet secure each tension leaf to the bus.
    metal.push(G.box(0.017, 0.042, 0.016, steel, [1.354, fy + 0.021, 0.05], 0),
      G.cyl(0.011, 0.007, steel, [1.354, fy + 0.024, 0.06], 16).rotateX(Q),
      G.cyl(0.0045, 0.004, ink(0x37363a), [1.354, fy + 0.024, 0.064], 10).rotateX(Q));
    metal.push(G.box(0.04, 0.014, 0.014, steel, [-1.338, fy, 0.05], 0), spring);
  }
  for (const sx of [-1, 1]) for (const sy of [-1, 0, 1]) metal.push(sy ? G.box(0.024, 0.05, 0.142, steel, [sx * 1.356, y + sy * 0.345, -0.023], 0) : G.box(0.024, 0.74, 0.012, steel, [sx * 1.356, y, 0.044], 0));
  const hot = new THREE.Mesh(G.merge(wires), fil); hot.userData.noShadow = true;
  root.add(hot);
  // The getter sits beside the screen at one end. Fired once the tube was sealed, it left its mirror on the glass.
  metal.push(put(hoop(0.03, 0.007, tin).rotateX(Q), 1.412, y + 0.2, -0.045), G.box(0.012, 0.012, 0.056, tin, [1.412, y + 0.17, -0.072], 0));
  root.add(put(getterFlash(new THREE.CircleGeometry(1, 20).scale(0.045, 0.17, 1)), 1.412, y + 0.2, 0.093));
  // Lead frame: flat tinned strips. Every anode and grid comes out through the frit along the bottom edge and turns
  // back into the board.
  for (let i = 0; i < 30; i++) { const x = -1.26 + i * 0.087; metal.push(G.box(0.03, 0.17, 0.008, tin, [x, y - 0.555, -0.085], 0), G.box(0.03, 0.008, 0.1, tin, [x, y - 0.641, -0.135], 0)); }

  // the two supports of the filaments have leads of their own, one at each end of the row
  for (const sx of [-1, 1]) metal.push(G.box(0.016, 0.16, 0.006, steel, [sx * 1.356, y - 0.41, -0.088], 0), G.box(0.03, 0.17, 0.008, tin, [sx * 1.356, y - 0.555, -0.085], 0), G.box(0.03, 0.008, 0.1, tin, [sx * 1.356, y - 0.641, -0.135], 0));

  // The board behind. Its two faces are drawn: lands and tracks, the outline of each part, a joint for every lead.
  const face = (back: boolean) => {
    const b = screen(640, 272), c = b.ctx, X = (x: number) => (back ? 1.6 - x : x + 1.6) * 200, Y = (v: number) => (1.46 - v) * 200;
    c.fillStyle = '#1b4d33'; c.fillRect(0, 0, 640, 272);
    c.strokeStyle = '#27674a'; c.lineWidth = 2.2; c.lineJoin = 'round';
    for (let i = 0; i < 30; i++) { if (back && i === 29) continue; const x = -1.26 + i * 0.087, t = 0.2 + (i - 14.5) * 0.0285; c.beginPath(); c.moveTo(X(x), Y(0.18)); c.lineTo(X(x), Y(0.27 + 0.011 * Math.abs(i - 14.5))); c.lineTo(X(t), Y(0.56)); c.lineTo(X(t), Y(0.6)); c.stroke(); }
    for (let i = 0; i < 30; i++) { c.fillStyle = back ? '#d9dbd7' : '#b9bdb8'; c.beginPath(); c.arc(X(-1.26 + i * 0.087), Y(0.18), back ? 4.6 : 3.8, 0, 7); c.fill(); if (!back) { c.fillStyle = '#101211'; c.beginPath(); c.arc(X(-1.26 + i * 0.087), Y(0.18), 1.4, 0, 7); c.fill(); } }
    for (const lx of [-1.356, 1.356]) { c.fillStyle = back ? '#d9dbd7' : '#b9bdb8'; c.beginPath(); c.arc(X(lx), Y(0.18), 4.6, 0, 7); c.fill(); }
    for (const hx of [-1.545, 1.545]) for (const hy of [1.405]) { c.fillStyle = '#b79d57'; c.beginPath(); c.arc(X(hx), Y(hy), 9, 0, 7); c.fill(); c.fillStyle = '#0c0d0d'; c.beginPath(); c.arc(X(hx), Y(hy), 4.5, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(236,238,230,.85)'; c.fillStyle = 'rgba(236,238,230,.85)'; c.lineWidth = 1.4; c.font = '13px "PT Mono", monospace'; c.textBaseline = 'middle';
    const mark = (x: number, v: number, w: number, h: number, name: string) => { c.strokeRect(X(x) - w * 100, Y(v) - h * 100, w * 200, h * 200); c.fillText(name, X(x) - w * 100 + 3, Y(v) - h * 100 - 9); };
    if (!back) { mark(0, y, 3.1, 1.04, ''); c.fillText('DS1', X(-1.35), Y(1.34) - 9); }
    else {
      // the supply comes in at the plug, goes by the capacitors and the resistors, and reaches the chip
      c.strokeStyle = '#2f7a56'; c.lineWidth = 5; c.beginPath();
      for (const pts of [[[-1.2, 0.44], [-1.2, 1.1], [-0.95, 1.1]], [[-1.1, 0.44], [-1.1, 0.9], [-0.62, 0.9], [-0.62, 1.1]], [[-0.62, 0.9], [-0.45, 0.9], [-0.45, 0.85], [-0.22, 0.85]], [[-0.85, 0.44], [-0.85, 0.67], [-0.22, 0.67]], [[0.62, 0.85], [0.62, 0.9], [0.9, 0.9], [0.9, 1.2]],
        // the current for the filaments, to the lead at either end of the row
        [[-1.24, 0.44], [-1.356, 0.44], [-1.356, 0.18]], [[-1.24, 0.38], [-1.45, 0.38], [-1.45, 1.41], [1.45, 1.41], [1.45, 0.3], [1.356, 0.18]], [[1.2, 0.9], [1.2, 1.2]], [[1.2, 0.9], [1.3, 0.9], [1.3, 0.27], [1.263, 0.18]]]) pts.forEach(([x, v], n) => (n ? c.lineTo(X(x), Y(v)) : c.moveTo(X(x), Y(v))));
      c.stroke(); c.strokeStyle = 'rgba(236,238,230,.85)'; c.lineWidth = 1.4;
      mark(0.2, 0.72, 0.94, 0.28, 'U1'); mark(-1.0, 0.42, 0.56, 0.16, 'J1');
      for (let i = 0; i < 4; i++) mark(1.05, 1.2 - i * 0.1, 0.2, 0.06, i ? '' : 'R1');
      for (const cx of [-0.95, -0.62]) { c.beginPath(); c.arc(X(cx), Y(1.1), 17, 0, 7); c.stroke(); }
      c.fillText('C1', X(-0.95) - 38, Y(1.1) - 22);
      for (let i = 0; i < 40; i++) { c.fillStyle = '#d9dbd7'; c.beginPath(); c.arc(X(0.2 + ((i % 20) - 9.5) * 0.0445), Y(0.72 + (i < 20 ? 0.13 : -0.13)), 2.6, 0, 7); c.fill(); }
    }
    b.tex.needsUpdate = true;
    const p = G.plane(3.2, 1.36, new THREE.MeshStandardMaterial({ map: b.tex, roughness: 0.5, metalness: 0.15 }), [0, y - 0.04, -0.2 + (back ? -0.0232 : 0.0232)]);
    if (back) p.rotation.y = Math.PI;
    p.userData.noShadow = true;
    return p;
  };
  root.add(face(false), face(true));
  body.push(G.box(3.2, 1.36, 0.045, ink(0x1d5236), [0, y - 0.04, -0.2], 0));
  // on the back of the board: the driver chip, two capacitors, a row of resistors, and the plug the cable leaves by
  body.push(G.box(0.9, 0.24, 0.06, ink(0x141516), [0.2, 0.72, -0.2525], 0), G.box(0.5, 0.12, 0.1, ink(0xd8d4c8), [-1.0, 0.42, -0.2725], 0), G.box(0.42, 0.28, 0.012, ink(0x8a8d90), [-1.0, 0.25, -0.31], 0));
  // the ribbon goes on over the back of the stand and along the ground
  body.push(G.box(0.42, 0.012, 0.15, ink(0x8a8d90), [-1.0, 0.108, -0.379], 0), G.box(0.42, 0.132, 0.012, ink(0x8a8d90), [-1.0, 0.044, -0.45], 0), G.box(0.42, 0.012, 0.34, ink(0x8a8d90), [-1.0, -0.018, -0.62], 0), G.box(0.5, 0.12, 0.2, ink(0x16181a), [-1.0, 0.03, -0.87], 0),
    // a small supply unit at the end of it feeds the board, from a lead that comes up out of the stand
    ...sunk([[-0.76, 0.05, -0.87], [-0.64, 0.055, -0.87], [-0.55, 0.035, -0.87], [-0.52, -0.03, -0.87]], 0.024, ink(0x16181a), 5, 4));
  // two pads of foam between the glass and the board take the weight off the leads
  for (const sg of [-1, 1]) body.push(G.box(0.3, 0.56, 0.05, ink(0x1b1c1d), [sg * 0.95, y, -0.1535], 0));
  for (const sg of [-1, 1]) metal.push(G.box(0.86, 0.012, 0.04, tin, [0.2, 0.72 + sg * 0.13, -0.243], 0));
  for (const cx of [-0.95, -0.62]) body.push(G.cyl(0.075, 0.17, ink(0x262c52), [cx, 1.1, -0.3075], 12).rotateX(Q));
  // each resistor stands on its own two wires, bent down to a joint on the track at either end
  for (let i = 0; i < 4; i++) for (const q of [-1, 1]) metal.push(G.box(0.09, 0.009, 0.009, tin, [1.05 + q * 0.105, 1.2 - i * 0.1, -0.2445], 0), G.box(0.009, 0.009, 0.024, tin, [1.05 + q * 0.15, 1.2 - i * 0.1, -0.235], 0), G.box(0.026, 0.026, 0.008, tin, [1.05 + q * 0.15, 1.2 - i * 0.1, -0.2265], 0));
  for (let i = 0; i < 4; i++) body.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.13, 6).rotateZ(Q), ink(0xb39a6e)), 1.05, 1.2 - i * 0.1, -0.2445));

  // the stand: a bar with a slotted bracket at each end of the board
  metal.push(G.box(3.2, 0.1, 0.6, dark, [0, 0.05, -0.12], 0.02));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) metal.push(G.box(0.14, 0.22, 0.03, dark, [sx * 1.46, 0.21, -0.2 + sz * 0.0385], 0), put(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.052, 0.03, 10), ink(0x101010)), sx * 1.45, -0.015, -0.12 + sz * 0.22));
    metal.push(bolts([[sx * 1.46, 0.22, -0.1465]], 0.022, 'z'));
  }
  root.add(weld(M.steel(), ...metal), weld(M.plastic(0xffffff, 0.55), ...body));
  let shown = '';
  // a display module of this kind is 103 mm wide
  return underItself({
    root, inDark: 'glows', glow: 0x58ffd8, view: [18, 8], zoom: 1.08, surface: s.canvas,
    views: { grid: { at: [-1.75, 1, 0.75], to: [-0.95, 0.78, 0], play: 0.3 } },
    update: ({ lights }) => {
      fil.emissiveIntensity = 0.02 + 0.05 * (1 - lights);
      const time = now();
      if (time.hhmmss === shown) return;
      shown = time.hhmmss;
      s.ctx.fillStyle = '#040807'; s.ctx.fillRect(0, 0, 768, 256);
      s.ctx.shadowColor = '#43ffd2'; s.ctx.shadowBlur = 10;
      print(s.ctx, time.digits, time.s % 2 === 0, '#7dffe6');
      s.ctx.shadowBlur = 0;
      s.tex.needsUpdate = true;
    },
  }, { unit: 0.103 / 3.22, times: 10, centre: [0, 0.71, -0.3], clear: true });
}

/** A coil of wire lying along x: `turns` turns of radius `r` over the length `len`. */
class Coil extends THREE.Curve<THREE.Vector3> {
  constructor(private len: number, private r: number, private turns: number) { super(); }
  getPoint(t: number, target = new THREE.Vector3()): THREE.Vector3 {
    const a = t * this.turns * Math.PI * 2;
    return target.set((t - 0.5) * this.len, Math.cos(a) * this.r, Math.sin(a) * this.r);
  }
}

/** Numitron: seven lamp filaments in a small valve envelope, laid out as a seven segment figure. */
export function numitron(): Built {
  const root = G.group();
  const on = M.glow(0xffb45a, 3), off = new THREE.MeshStandardMaterial({ color: 0x5a5d61, metalness: 0.6, roughness: 0.5 });
  const haze = M.add(null, 0xff9236, 0.5); haze.vertexColors = true;
  const glass = M.bulb(0xb9bfc0, 0.6, 0x140a00), shell = new THREE.LatheGeometry(([[0, 0], [0.2, 0], [0.262, 0.018], [0.288, 0.06], [0.29, 0.12], [0.29, 0.872], [0.284, 0.886], [0.07, 0.9], [0.056, 0.915], [0.054, 0.99], [0.036, 1.025], [0.03, 1.08], [0.014, 1.12], [0, 1.126],
    [0, 0.885], [0.262, 0.866], [0.268, 0.855], [0.268, 0.16], [0.25, 0.125], [0, 0.11]] as [number, number][]).map(([x, y]) => new THREE.Vector2(x, y)), 44);
  glass.specularIntensity = 0.38;
  const nickel = ink(0xb9bdc1), steel = ink(0x9aa0a6), china = ink(0xe3dfd4);
  // One filament: a fine coil of tungsten wire. All twenty-eight are this one shape, lying along x or stood on end.
  // RCA's DR2000: a figure 15 mm high in an envelope 20.5 mm across and 41 mm high to the
  // tip where it was sealed. The top is flat, and the black plate behind the figure is nearly as wide as the glass.
  const LEN = 0.16, Q = Math.PI / 2, CELL = 0.107, MID = 0.49;
  const coil = new THREE.TubeGeometry(new Coil(LEN, 0.0055, 14), 84, 0.0021, 3);
  // Two narrow glow envelopes keep the fine filament readable. The third carries its soft warm light
  // back onto the support plate, rather than making the wire look thicker.
  const glare = G.merge([[0.003, 1], [0.006, 0.3], [0.055, 0.3]].map(([r, k], layer) => {
    const geo = new THREE.CapsuleGeometry(r, LEN - 0.012, 2, 12).rotateZ(Q).toNonIndexed();
    const color = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < geo.attributes.position.count; i++) {
      const light = k * (layer === 2 ? Math.max(0, geo.attributes.normal.getZ(i)) ** 2 : 1);
      color.fill(light, i * 3, i * 3 + 3);
    }
    // The outer shell becomes the soft light falling on the black plate, behind the fine wire.
    if (layer === 2) geo.scale(1, 1, 0.05).translate(0, 0, -0.088);
    geo.setAttribute('color', new THREE.BufferAttribute(color, 3));
    return geo;
  }));
  const metal: THREE.Object3D[] = [], dull: THREE.Object3D[] = [], paint: THREE.Object3D[] = [];
  const Y0 = 0.42;
  // Only three draws for all the coils and their bloom. Repartition the fixed
  // placements into hot and cold sets once a minute, even across a day change.
  const poses: THREE.Matrix4[] = [];
  const cold = new THREE.InstancedMesh(coil, off, 28), hot = new THREE.InstancedMesh(coil, on, 28);
  const bloom = new THREE.InstancedMesh(glare, haze, 28);
  for (const m of [cold, hot, bloom]) { m.userData.noShadow = true; m.count = 0; root.add(m); }
  for (const x of [-1.14, -0.42, 0.42, 1.14]) {
    // Seven switched leads, one they all share and one spare, up into the lower edge of the support plate.
    const pinAt = (i: number): V3 => {
      const a = ((i + 1) / 10) * Math.PI * 2 + Q;
      return [x + Math.cos(a) * 0.15, Y0 + 0.158, -0.078 + 0.012 * Math.sin(a)];
    };
    for (const k of 'abcdefg') {
      const [x0, y0, x1, y1] = SEG_LINES[k];
      const vertical = x0 === x1;
      const cx = x + (x0 + x1 - 1) * CELL, cy = Y0 + MID + (y0 + y1 - 2) * CELL;
      poses.push(new THREE.Matrix4().makeRotationZ(vertical ? Q : 0).setPosition(cx, cy, 0.04));
      // Both ends of the helix finish one coil radius off axis. Take each to its own
      // staked terminal, with an insulating eyelet where it passes through the plate.
      for (const sign of [-1, 1]) {
        const px = cx + (vertical ? -0.0055 : sign * LEN / 2);
        const py = cy + (vertical ? sign * LEN / 2 : 0.0055);
        metal.push(G.rod([px, py, -0.085], [px, py, 0.046], 0.005, nickel, 8));
        paint.push(G.rod([px, py, -0.056], [px, py, -0.044], 0.012, china, 8));
      }
    }
    // the plate is a black sandwich: the conductors to the filaments lie inside it, and its back is plain
    dull.push(put(sheetOf(0.49, 0.67, 0.06, 0.045, ink(0x1f2123)), x, Y0 + 0.485, -0.0785), ...[[0, 0], [0.045, -0.02], [0.01, -0.06], [0.05, -0.075]].map(([u, v]) => G.rod([x - 0.2 + u * 0.8, Y0 + 0.27 + v, -0.0565], [x - 0.2 + u * 0.8, Y0 + 0.27 + v, -0.0555], 0.006, ink(0x050505), 8)));
    // clips at the edges of the plate spring against the glass and keep it upright
    for (const sx of [-1, 1]) for (const cy of [0.27, 0.7]) metal.push(G.box(0.016, 0.16, 0.012, ink(0x24272a), [x + sx * 0.2515, Y0 + cy, -0.066], 0));
    for (let i = 0; i < 9; i++) {
      const a = ((i + 1) / 10) * Math.PI * 2 + Q, px = Math.cos(a) * 0.16;
      const foot: V3 = [x + px, Y0 - 0.012, Math.sin(a) * 0.16 - 0.02], neck: V3 = [x + px, Y0 + 0.105, Math.sin(a) * 0.16 - 0.02];
      metal.push(G.rod(foot, neck, 0.006, nickel, 6), G.rod(neck, pinAt(i), 0.006, nickel, 6));
      // where a lead passes through the thick glass of the base it is sealed in red
      paint.push(G.rod([x + px, Y0 + 0.012, Math.sin(a) * 0.16 - 0.02], [x + px, Y0 + 0.1, Math.sin(a) * 0.16 - 0.02], 0.0085, ink(0x8f3a22), 6));
    }
    root.add(put(new THREE.Mesh(shell, glass), x, Y0, 0));
    // the socket: a ceramic ring on a steel saddle held down by two screws
    paint.push(G.cyl(0.33, 0.09, china, [x, Y0 - 0.045, 0], 24, 0.31));
    const saddle = put(sheetOf(0.52, 0.88, 0.2, 0.012, steel, 6), x, 0.365, 0); saddle.rotation.x = -Q;
    metal.push(saddle, studs([[x, 0.371, 0.375], [x, 0.371, -0.375]], 0.022, nickel));
  }
  // the thick foot of each envelope, clear glass with the red seals inside it
  root.add(new THREE.Mesh(G.merge([-1.14, -0.42, 0.42, 1.14].map((x) => new THREE.LatheGeometry([[0, 0.112], [0.2, 0.112], [0.245, 0.098], [0.262, 0.07], [0.262, 0.03], [0.24, 0.012]].map(([q, y]) => new THREE.Vector2(q, y)), 28).translate(x, Y0, 0))), M.glass(0xc3d0cd, 0.22, 0.7)));
  // A pair of pilot lamps for the colon, on a stalk that runs up behind them.
  const lampGlass: THREE.BufferGeometry[] = [], lampGlow: THREE.BufferGeometry[] = [];
  const bulbShape = spline([[0, -0.06], [0.036, -0.06, 1], [0.042, 0.01], [0.026, 0.055], [0, 0.066]], 4).map(([r, y]) => new THREE.Vector2(r, y));
  for (const y of [0.78, 1.04]) {
    lampGlass.push(new THREE.LatheGeometry(bulbShape, 18).translate(0, y, 0.04));
    lampGlow.push(new THREE.SphereGeometry(0.016, 10, 8).translate(0, y, 0.04));
    root.add(halo(0xff9a3a, 0.2, [0, y, 0.05], 0.6));
    for (const sx of [-1, 1]) metal.push(G.rod([sx * 0.012, y - 0.064, 0.04], [sx * 0.012, y, 0.04], 0.0035, nickel, 5));
    metal.push(G.cyl(0.04, 0.014, nickel, [0, y - 0.066, 0.04], 14), G.rod([0, y - 0.07, -0.05], [0, y - 0.07, 0.04], 0.007, steel, 6));
  }
  const lit = new THREE.Mesh(G.merge(lampGlow), M.glow(0xffb45a, 2.4)); lit.userData.noShadow = true;
  root.add(lit, new THREE.Mesh(G.merge(lampGlass), M.bulb(0x9fb1ae, 0.7, 0x2a1500)));
  // each lamp has two wires: one up the stalk, the other in a black sleeve beside it, both through a bushing in the lid
  dull.push(cord([[0.012, 0.97, 0.03], [0.02, 0.95, -0.03], [0.016, 0.9, -0.066], [0.016, 0.36, -0.066]], 0.006, ink(0x151515), 14, 4), cord([[0.012, 0.71, 0.03], [-0.014, 0.69, -0.03], [-0.016, 0.64, -0.066], [-0.016, 0.36, -0.066]], 0.006, ink(0x151515), 14, 4), G.cyl(0.04, 0.02, ink(0x151515), [0, 0.367, -0.056], 12));
  metal.push(G.rod([0, 0.36, -0.05], [0, 0.97, -0.05], 0.009, steel, 8), screws([[-1.42, 0.3, 0.476], [1.42, 0.3, 0.476], [-1.42, 0.07, 0.476], [1.42, 0.07, 0.476]], 0.02, 'z', nickel));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) dull.push(put(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.052, 0.04, 12), ink(0x151515)), sx * 1.45, -0.02, sz * 0.38));
  dull.push(put(hoop(0.032, 0.012, ink(0x151515)).rotateX(Q), 1.2, 0.12, -0.476), ...sunk([[1.2, 0.12, -0.45], [1.2, 0.115, -0.56], [1.2, 0.07, -0.63], [1.2, -0.04, -0.65]], 0.03, ink(0x151515), 18, 6));
  root.add(G.rbox(3.1, 0.36, 0.95, 0.04, M.steel(), [0, 0.18, 0]), vents(1.2, 0.16, 5, [0, 0.19, 0.476]));
  root.add(weld(M.steel(), ...metal), weld(M.plastic(0xffffff, 0.85), ...dull), weld(M.ceramic(), ...paint));
  let shown = '';
  // the glass of a DR2010 is 20.5 mm across
  return underItself({
    root, inDark: 'glows', glow: 0xffc98a, view: [20, 9], zoom: 1.1,
    // far enough back that a square frame holds the whole figure
    views: { filaments: { at: [1.82, 1.17, 1.08], to: [1.14, 0.97, 0.02] } },
    update: () => {
      const time = now();
      if (time.hhmm === shown) return;
      shown = time.hhmm;
      cold.count = hot.count = bloom.count = 0;
      poses.forEach((pose, i) => {
        if (SEG[time.digits[Math.floor(i / 7)]].includes('abcdefg'[i % 7])) {
          hot.setMatrixAt(hot.count++, pose);
          bloom.setMatrixAt(bloom.count++, pose);
        } else cold.setMatrixAt(cold.count++, pose);
      });
      for (const m of [cold, hot, bloom]) {
        m.instanceMatrix.needsUpdate = true;
        m.computeBoundingBox(); m.computeBoundingSphere();
      }
    },
  }, { unit: 0.0205 / 0.58, times: 10, centre: [0, 0.72, 0], clear: true });
}

/** Plasma panel: the flat orange terminal screen of the early 1970s. Every dot is a tiny neon discharge. */
export function plasma(): Built {
  const root = G.group();
  const putty = ink(0xcbc4af), dark = ink(0x1d1f22), black = ink(0x0b0c0d), Q = Math.PI / 2;
  const paint: THREE.Object3D[] = [], soft: THREE.Object3D[] = [];
  const s = screen(1024, 1024);
  s.ctx.setTransform(2, 0, 0, 2, 0, 0);
  // the cabinet is deep only to hold the electronics: the panel itself is a sandwich of two glass plates
  paint.push(G.rbox(2.1, 2.0, 1.4, 0.08, putty, [0, 1.2, -0.45]));
  soft.push(G.box(1.5, 0.2, 1.1, dark, [0, 0.1, -0.45], 0.03), G.bezel(1.86, 1.8, 1.42, 1.42, 0.02, 0.06, dark, [0, 1.22, 0.252], 0.05, 0.012));
  // under the screen, a strip with the power lamp and four switches
  soft.push(G.box(0.6, 0.055, 0.012, dark, [0.55, 0.272, 0.252], 0), G.cyl(0.012, 0.012, ink(0x8e1c17), [0.31, 0.272, 0.26], 10).rotateX(Q), ...[0.42, 0.53, 0.64, 0.75].map((x) => G.box(0.055, 0.03, 0.018, ink(0x777a7d), [x, 0.272, 0.26], 0).rotateX(0.2)));
  const panel = G.plane(1.46, 1.46, M.lit(s, 1.4, 0.9), [0, 1.22, 0.256]); panel.userData.noShadow = true;
  root.add(panel);
  // The touch frame: a plain rim round the screen, and in its inner edge sixteen infrared lamps along the top and down one side, and
  // the sixteen cells that watch each row of them along the bottom and down the other side.
  soft.push(G.bezel(1.66, 1.66, 1.42, 1.42, 0.02, 0.07, ink(0x141517), [0, 1.22, 0.31], 0.05, 0.01));
  // Each optical pair looks across the panel.
  // The upper and left banks transmit. Their opposites receive at the same height.
  for (let i = 0; i < 16; i++) for (const sign of [-1, 1]) {
    const o = (i - 7.5) * 0.086;
    for (const vertical of [true, false]) {
      const dx = vertical ? 0 : -sign, dy = vertical ? sign : 0;
      const x = vertical ? o : -dx * 0.758, y = 1.22 - (vertical ? dy * 0.758 : o);
      const cap = ink(sign < 0 ? 0x8a3021 : 0x454956);
      soft.push(G.box(0.047, 0.047, 0.044, black, [x, y, 0.315], 0),
        G.rod([x + dx * 0.021, y + dy * 0.021, 0.318], [x + dx * 0.054, y + dy * 0.054, 0.318], 0.012, cap, 10));
    }
  }
  let lastTick = '';
  for (let i = 0; i < 9; i++) {
    for (const sx of [-1, 1]) soft.push(G.box(0.012, 0.023, 0.9, black, [sx * 1.051, 1.6 + (i - 4) * 0.0556, -0.5], 0));
    if (i < 8) soft.push(G.box(1.1, 0.012, 0.024, black, [0, 2.201, -0.55 - i * 0.055], 0));
  }
  // the back: a fan grille, the rating plate, the socket for the line to the computer, and the mains lead
  const rear = screen(512, 488), rc = rear.ctx;
  rc.clearRect(0, 0, 512, 488);
  const RU = (x: number) => 256 - x * 243.8, RV = (v: number) => 244 - (v - 1.2) * 243.8;      // 2.1 by 2.0, seen from behind
  rc.fillStyle = 'rgba(12,13,14,.9)';
  for (let ring = 0; ring < 7; ring++) for (let k = 0; k < Math.max(1, ring * 6); k++) { const a = (k / Math.max(1, ring * 6)) * Math.PI * 2; rc.beginPath(); rc.arc(RU(0.5 + Math.cos(a) * ring * 0.055), RV(1.55 + Math.sin(a) * ring * 0.055), 4.2, 0, 7); rc.fill(); }
  rc.fillStyle = '#c9ccc8'; rc.fillRect(RU(-0.2), RV(1.9), 0.6 * 243.8, 0.22 * 243.8);
  rc.fillStyle = rc.strokeStyle = 'rgba(20,21,22,.9)'; rc.lineWidth = 1.5; rc.strokeRect(RU(-0.2) + 4, RV(1.9) + 4, 0.6 * 243.8 - 8, 0.22 * 243.8 - 8);
  rc.textAlign = 'center'; rc.textBaseline = 'middle'; rc.font = '600 18px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif';
  rc.fillText('PLASMA TERMINAL', RU(-0.5), RV(1.83)); rc.fillText('115 V  60 HZ', RU(-0.5), RV(1.745));
  for (const u of [38, 474]) for (const v of [38, 450]) { rc.fillStyle = '#8f9390'; rc.beginPath(); rc.arc(u, v, 5, 0, 7); rc.fill(); }
  rear.tex.needsUpdate = true;
  const backFace = G.plane(2.1, 2.0, new THREE.MeshStandardMaterial({ map: rear.tex, transparent: true, roughness: 0.6 }), [0, 1.2, -1.1506]); backFace.rotation.y = Math.PI; backFace.userData.noShadow = true;
  root.add(backFace);
  soft.push(G.box(0.34, 0.1, 0.02, dark, [-0.5, 0.75, -1.152], 0), G.cyl(0.046, 0.03, black, [0.6, 0.55, -1.16], 14).rotateX(Q));
  soft.push(...sunk([[0.6, 0.55, -1.14], [0.6, 0.5, -1.17], [0.6, 0.2, -1.2], [0.6, 0, -1.205]], 0.02, black, 22));
  // the line to the computer that runs the lessons, plugged in at the back, goes down into the stand as well
  soft.push(G.box(0.3, 0.07, 0.07, black, [-0.5, 0.75, -1.19], 0.01), ...sunk([[-0.5, 0.74, -1.22], [-0.5, 0.68, -1.27], [-0.5, 0.2, -1.275], [-0.5, 0, -1.275]], 0.016, ink(0x3a3d40), 22),
    // and the mains switch, over the lead
    G.box(0.1, 0.07, 0.012, black, [0.6, 0.75, -1.153], 0), G.box(0.05, 0.036, 0.02, ink(0x777a7d), [0.6, 0.75, -1.158], 0).rotateX(0.15));
  // keyboard on its own lead: letter keys dark, the keys that steer a lesson lighter
  const ROWS = [15, 15, 14, 13], lie = (o: THREE.Object3D) => { const g = G.group(o); g.translateY(0.142).rotateX(0.178).translateZ(-0.02); const at = G.group(g); at.position.set(0, 0, 0.88); return at; };
  paint.push(G.profile([[-0.44, 0], [0.44, 0], [0.44, 0.06], [-0.44, 0.218]], 2.25, putty, [0, 0, 0.88]));
  soft.push(lie(G.group(keyCaps(ROWS, 0.122, 7, ink(0x2c2e31), ink(0x777a7d)), G.box(2.07, 0.01, 0.69, ink(0x15171a), [0, -0.002, 0.061], 0))));
  root.add(lie(keyLegends(ROWS, 0.122, { '0,12': ['ERASE', 0], '0,13': ['COPY', 0], '0,14': ['TERM', 0], '1,0': ['TAB', 0], '1,11': ['EDIT', 0], '1,12': ['HELP', 0], '1,13': ['LAB', 0], '1,14': ['STOP', 0], '2,0': ['ANS', 0], '2,11': ['DATA', 0], '2,12': ['NEXT', 0], '2,13': ['BACK', 0], '3,0': ['SHIFT', 0], '3,11': ['SHIFT', 0] })));
  soft.push(cord([[0.7, 0.1, 0.46], [0.95, 0.03, 0.2], [0.8, 0.03, -0.1], [0.5, 0.1, -0.2]], 0.02, black, 24, 6), G.cyl(0.035, 0.06, black, [0.7, 0.1, 0.45], 10).rotateX(Q));
  root.add(weld(M.enamel(0xffffff), ...paint), weld(M.plastic(0xffffff, 0.55), ...soft));
  // The panel is one grid of cells and nothing else. Ninety-six of its rows and columns are drawn here, so that a cell can
  // be seen, and every mark is made of whole cells: the time, a frame, and a curve that is plotted and then wiped.
  const CELLS = 96, CP = 512 / CELLS, bed = document.createElement('canvas'); bed.width = bed.height = 1024;
  const bc = bed.getContext('2d')!; bc.scale(2, 2); bc.fillStyle = '#070301'; bc.fillRect(0, 0, 512, 512); bc.fillStyle = '#150903';
  for (let y = 0; y < CELLS; y++) for (let x = 0; x < CELLS; x++) { bc.beginPath(); bc.arc((x + 0.5) * CP, (y + 0.5) * CP, CP * 0.34, 0, 7); bc.fill(); }
  // its size is a likely one: from key to key
  return realSize({
    root, inDark: 'glows', glow: 0xff7a22, view: [24, 10], surface: s.canvas,
    views: {
      dots: { at: [-0.85, 1.5, 1], to: [-0.45, 1.38, 0.26], play: 0.4 },
    },
    update: ({ t }) => {
      const c = s.ctx;
      const time = now(), tick = time.hhmmss + Math.floor(t * 4);
      if (tick === lastTick) return;
      lastTick = tick;
      c.drawImage(bed, 0, 0, 512, 512);
      const cell = (x: number, y: number) => { c.beginPath(); c.arc((x + 0.5) * CP, (y + 0.5) * CP, CP * 0.4, 0, 7); c.fill(); };
      c.fillStyle = '#ff7a1e'; c.shadowColor = '#ff6a14'; c.shadowBlur = 5;
      const d = dots(time.hhmmss), x0 = Math.round((CELLS - d.w * 2) / 2);
      for (let y = 0; y < 14; y++) for (let x = 0; x < d.w * 2; x++) if (d.on(x >> 1, y >> 1)) cell(x0 + x, 12 + y);
      for (let x = 6; x < 90; x++) cell(x, 84);
      for (let y = 38; y < 84; y++) cell(6, y);
      for (let x = 16; x < 90; x += 10) cell(x, 86);
      for (let y = 44; y < 84; y += 10) cell(4, y);
      const upto = Math.floor(((t % 14) / 12) * 82);
      for (let x = 0; x < Math.min(82, upto); x++) cell(7 + x, Math.round(62 - 20 * Math.sin(x / 8) * Math.exp(-x / 60)));
      c.shadowBlur = 0;
      s.tex.needsUpdate = true;
    },
  }, 0.019 / 0.122, TABLE, true);
}

/** Field emission display, a corner of one enlarged a few thousand times: a cold cathode tip under every dot of phosphor. */
export function fed(): Built {
  const root = G.group();
  const COLS = 13, ROWS = 7, P = 0.15, W = COLS * P, D = ROWS * P, N = COLS * ROWS;
  // Show one representative source under each phosphor stripe. All three beams
  // carry electrons, not coloured light. It is the coating above that supplies RGB.
  const pitch = P / 3;
  const stripeX = (c: number) => (c - (COLS * 3 - 1) / 2) * pitch;
  const rowZ = (r: number) => (r - (ROWS - 1) / 2) * P;
  const rows: THREE.BufferGeometry[] = [];
  for (let r = 0; r < ROWS; r++) rows.push(new THREE.BoxGeometry(W + 0.1, 0.006, P * 0.72).translate(-0.05, 0.075, rowZ(r)));
  root.add(new THREE.Mesh(G.merge(rows), M.copper()));

  // One continuous strip of gate foil per column. Cut its holes just once,
  // then repeat the strip, the cold cathode and the wall of its well.
  // They run out past the insulator at the open front, where each has its contact.
  const half = pitch * 0.43, strip = new THREE.Shape();
  strip.moveTo(-half, -D / 2 - 0.075); strip.lineTo(half, -D / 2 - 0.075);
  strip.lineTo(half, D / 2); strip.lineTo(-half, D / 2);
  for (let r = 0; r < ROWS; r++) {
    const hole = new THREE.Path();
    hole.absarc(0, rowZ(r), 0.017, 0, Math.PI * 2, true);
    strip.holes.push(hole);
  }
  // A closed foil gives the cut ends, undersides and aperture walls the
  // same thickness. Extrude towards +y from the top of the dielectric.
  const foil = new THREE.ExtrudeGeometry(strip, { depth: 0.004, bevelEnabled: false, curveSegments: 12 }).rotateX(-Math.PI / 2);
  const gate = new Swarm(foil, new THREE.MeshStandardMaterial({ color: 0x80939f, metalness: 0.65, roughness: 0.38 }), COLS * 3);
  const tips = new Swarm(new THREE.ConeGeometry(0.014, 0.11, 18), M.dark(), N * 3);
  const insulator = M.glass(0xd8cba6, 0.06, 0.26);
  insulator.specularIntensity = 0.1;
  insulator.forceSinglePass = true;
  const wells = new Swarm(new THREE.CylinderGeometry(0.019, 0.019, 0.116, 24, 1, true), insulator, N * 3);
  // a beam is drawn as three lines, which spread from the tip to the length of the dot it lights
  const FAN = 3, pos = new Float32Array(N * 3 * 6 * FAN), col = new Float32Array(pos.length);
  for (let c = 0; c < COLS * 3; c++) {
    const x = stripeX(c);
    gate.put(c, x, 0.194, 0);
    for (let r = 0; r < ROWS; r++) {
      const i = r * COLS * 3 + c, z = rowZ(r);
      tips.put(i, x, 0.133, z);
      wells.put(i, x, 0.136, z);
      for (let q = 0; q < FAN; q++) pos.set([x, 0.188, z, x, 0.94, z + (q - 1) * 0.036], (i * FAN + q) * 6);
    }
  }
  for (const group of [gate, tips, wells]) {
    group.done(); group.mesh.frustumCulled = true; root.add(group.mesh);
  }
  // Expose each row connection at the cut end. An insulating margin
  // separates the gate fingers from the copper row contacts below.
  const contacts = new Swarm(new THREE.BoxGeometry(0.075, 0.005, 0.083), M.brass(), ROWS + COLS * 3);
  for (let r = 0; r < ROWS; r++) contacts.put(r, -W / 2 - 0.055, 0.08, rowZ(r));
  for (let c = 0; c < COLS * 3; c++) contacts.put(ROWS + c, stripeX(c), 0.2005, D / 2 + 0.056, 0, 0, 0, (half * 1.9) / 0.075, 1, 0.36);
  contacts.done(); root.add(contacts.mesh);
  // A clear cut edge of the insulator exposes the wells and row conductors.
  root.add(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.116, 4, 1, true).rotateY(Math.PI / 4)
    .scale(W / Math.SQRT2, 1, D / Math.SQRT2).translate(0, 0.136, 0), insulator));
  // The face plate. By day its phosphor shows as pale stripes in a black surround, three to a dot. Lit, they glow.
  const ph = screen(832, 448);
  ph.ctx.setTransform(2, 0, 0, 2, 0, 0);
  const day = screen(832, 448), dc = day.ctx, HUES = ['#ff4a3a', '#4dff6a', '#4a7bff'];
  dc.setTransform(2, 0, 0, 2, 0, 0);
  dc.fillStyle = '#060608'; dc.fillRect(0, 0, 416, 224);
  const stripe = (x: number, k: number) => x * 32 + (k + 0.5) * 32 / 3 - 4;
  for (let i = 0; i < N; i++) ['#8f7d78', '#7f8f7b', '#7a8294'].forEach((tint, k) => { dc.fillStyle = tint; dc.fillRect(stripe(i % COLS, k), 5 + Math.floor(i / COLS) * 32, 8, 22); });
  day.tex.needsUpdate = true;
  const phMat = M.lit(ph, 1.7, 0); phMat.side = THREE.DoubleSide; phMat.color.set(0xffffff); phMat.map = day.tex;
  const phosphor = G.plane(W, D, phMat, [0, 0.94, 0]); phosphor.rotation.x = -Math.PI / 2; phosphor.userData.noShadow = true;
  const glass = M.glass(0xb9c9c6, 0.06), edge = groundEdge();
  const face = sheetOfGlass(W + 0.24, D + 0.24, 0.09, glass, edge, [0, 0.985, 0]); face.rotation.x = -Math.PI / 2;
  root.add(phosphor, weld(M.plastic(0xffffff, 0.45), G.box(W + 0.24, 0.06, D + 0.24, ink(0x101214), [0, 0.03, 0], 0.01), G.box(W, 0.012, D, ink(0x3a2f1c), [0, 0.066, 0], 0)));
  // A corner of a panel: two sides are the sealed wall round its edge, the other two are where it was cut. Between the
  // plates, thin walls stand in the black between the rows of dots and hold off the air outside.
  const wall = sheetOfGlass(D + 0.2, 0.88, 0.04, glass, edge, [W / 2 + 0.09, 0.5, 0]); wall.rotation.y = Math.PI / 2;
  const ribs = [sheetOfGlass(W + 0.2, 0.88, 0.04, glass, edge, [0, 0.5, -D / 2 - 0.09]), wall,
    ...[1.5, 4.5].map((q) => sheetOfGlass(W, 0.739, 0.012, glass, edge, [0, 0.5685, rowZ(q)]))];
  // under the end of every gate strip a step of the insulator carries it to its contact pad, and one more lead, at the
  // corner of the face plate, brings the high voltage to the phosphor
  root.add(weld(M.plastic(0xffffff, 0.5), G.box(W, 0.13, 0.08, ink(0x8f8367), [0, 0.129, D / 2 + 0.041], 0),
    G.box(0.05, 0.006, 0.16, ink(0xb08d4a), [-W / 2 - 0.02, 0.937, D / 2 + 0.02], 0), cord([[-W / 2 - 0.03, 0.93, D / 2 + 0.085], [-W / 2 - 0.09, 0.8, D / 2 + 0.085], [-W / 2 - 0.085, 0.3, D / 2 + 0.085], [-W / 2 - 0.08, 0.07, D / 2 + 0.085]], 0.012, ink(0x8a2a1c), 20, 5),
    // its terminal, well away from the rest, and the lines that carry every row and every gate strip on across the base
    G.box(0.07, 0.008, 0.05, ink(0xb08d4a), [-W / 2 - 0.083, 0.063, D / 2 + 0.085], 0),
    ...Array.from({ length: ROWS }, (_, q) => G.box(0.03, 0.022, 0.06, ink(0xb08d4a), [-W / 2 - 0.1045, 0.07, rowZ(q)], 0)),
    ...Array.from({ length: COLS * 3 }, (_, q) => G.box(0.02, 0.136, 0.004, ink(0xb08d4a), [stripeX(q), 0.13, D / 2 + 0.0825], 0)),
    ...Array.from({ length: COLS * 3 }, (_, q) => G.box(0.02, 0.004, 0.036, ink(0xb08d4a), [stripeX(q), 0.062, D / 2 + 0.1], 0))));
  root.add(fused(face, ...ribs));
  // electron beams from tip to phosphor
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); bg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const beams = new THREE.LineSegments(bg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  root.add(beams);
  let stamp = -1;
  // the tips stand closer together than anyone could see. What one sees of the thing is a small flat screen
  return under({
    root, inDark: 'glows', glow: 0x9db8ff, view: [28, 20],
    // from the open side, low enough to see the tips in their wells at the cut edge, and up to the phosphor
    views: { phosphor: { at: [0.35, 1.95, 0.95], to: [0, 0.94, 0], fov: 36, play: 0.1 }, tips: { at: [1.8, 0.56, 0.55], to: [0.42, 0.3, 0], play: 0.35 } },
    update: ({ lights }) => {
      (beams.material as THREE.LineBasicMaterial).opacity = 1 - 0.55 * lights;
      const n = now();
      if (n.s === stamp) return; stamp = n.s;
      const d = dots(n.hhmmss.slice(6));
      const c = ph.ctx; c.fillStyle = '#05060a'; c.fillRect(0, 0, 416, 224);
      for (let i = 0; i < N; i++) {
        const x = i % COLS, y = Math.floor(i / COLS), lit = d.on(x - 1, y);
        for (let k = 0; k < 3; k++) {
          c.fillStyle = lit ? HUES[k] : '#11131a'; c.fillRect(stripe(x, k), 5 + y * 32, 8, 22);
          const v = lit ? 0.1 : 0;
          for (let q = 0; q < FAN; q++) { const o = ((i * 3 + k) * FAN + q) * 6; col[o] = col[o + 3] = v * 0.5; col[o + 1] = col[o + 4] = v * 0.6; col[o + 2] = col[o + 5] = v; }
        }
      }
      ph.tex.needsUpdate = true; bg.attributes.color.needsUpdate = true;
    },
  }, { part: { name: 'pixel', times: 250 }, unit: 0.52, times: 1, real: littlePanel(0.11, 0.082, 'grey'), centre: [0, 0.52, 0] });
}

/** Eggcrate: a matrix of ordinary lamps, each in its own cell of a baffle so its light does not spill. */
export function eggcrate(): Built {
  const root = G.group();
  const P = 0.15, CW = 5 * P, CH = 7 * P, Q = Math.PI / 2;
  const cx = [-1.5, -0.62, 0.62, 1.5];
  const N = 4 * 35 + 2;
  const at: V3[] = [];
  cx.forEach((x0) => { for (let i = 0; i < 35; i++) at.push([x0 + ((i % 5) - 2) * P, (3 - Math.floor(i / 5)) * P, 0]); });
  at.push([0, P, 0], [0, -P, 0]);
  // One lamp, screwed into its holder at the back of a cell: a clear glass globe, and inside it the filament on two
  // wires that rise from a glass stem. Reuse one set of parts in all 142 sockets.
  const makeGlobe = (seg: number) => new THREE.LatheGeometry([[0.027, -0.052], [0.034, -0.04], [0.045, -0.024], [0.05, -0.004], [0.048, 0.014], [0.037, 0.034], [0.02, 0.046], [0, 0.05]].map(([r, y]) => new THREE.Vector2(r, y)), seg).rotateX(Q);
  const brass = ink(0x886138), wire = ink(0xbab3a7), stem = ink(0x777a7c);
  const makeWorks = (s0: number, s1: number, s2: number, s3: number, s4: number) => weld(M.plastic(0xffffff, 0.43),
    new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.031, 0.015, s0).rotateX(Q).translate(0, 0, -0.032), brass),
    new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.024, 0.005, s1).rotateX(Q).translate(0, 0, -0.023), ink(0x302a26)),
    new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.011, 0.026, s2).rotateX(Q).translate(0, 0, -0.016), stem),
    G.rod([-0.004, 0, -0.012], [-0.019, 0.006, 0.016], 0.0026, wire, s3),
    G.rod([0.004, 0, -0.012], [0.019, 0.006, 0.016], 0.0026, wire, s3),
    cord([[-0.019, 0.006, 0.016], [-0.01, -0.008, 0.016], [0, 0.005, 0.016], [0.01, -0.008, 0.016], [0.019, 0.006, 0.016]], 0.0017, wire, s4, 4),
  );
  const globe = makeGlobe(24), globeLo = makeGlobe(10);
  const works = makeWorks(16, 14, 10, 5, 12), worksLo = makeWorks(8, 6, 5, 4, 8);
  const sockets = new Swarm(works.geometry, works.material, N), bulbs = new Swarm(globe, M.bulb(0x9fb1ae, 0.7), N);
  const socketsLo = new THREE.InstancedMesh(worksLo.geometry, works.material, N);
  const bulbsLo = new THREE.InstancedMesh(globeLo, bulbs.mesh.material, N);
  for (const [part, lo] of [[sockets, socketsLo], [bulbs, bulbsLo]] as const) {
    at.forEach(([x, y], i) => part.put(i, x, y, 0));
    part.done();
    lo.instanceMatrix = part.mesh.instanceMatrix;
    lo.instanceColor = part.mesh.instanceColor;
    lo.boundingBox = part.mesh.boundingBox?.clone() ?? null;
    lo.boundingSphere = part.mesh.boundingSphere?.clone() ?? null;
    part.mesh.frustumCulled = lo.frustumCulled = true;
    part.mesh.userData.noShadow = lo.userData.noShadow = true;
    const lod = new THREE.LOD();
    lod.addLevel(part.mesh, 0); lod.addLevel(lo, 2.4);
    root.add(lod);
  }
  // Two nested shells, the inner one round the filament, give the hot centre a whiter light. The glass shows round them.
  const lightParts = [new THREE.SphereGeometry(0.036, 24, 14), new THREE.SphereGeometry(0.018, 16, 10).scale(1.3, 0.8, 0.8)];
  const light = lamps(G.merge(lightParts), N);
  for (const p of lightParts) p.dispose();
  const lightLoParts = [new THREE.SphereGeometry(0.036, 10, 7), new THREE.SphereGeometry(0.018, 8, 5).scale(1.3, 0.8, 0.8)];
  const lightLo = new THREE.InstancedMesh(G.merge(lightLoParts), light.mesh.material, N);
  for (const p of lightLoParts) p.dispose();
  const bloom = glows(N, 0.21);
  at.forEach(([x, y], i) => { light.put(i, x, y, 0.004); bloom.pos.set([x, y, 0.03], i * 3); });
  light.done(); bloom.flush(true);
  lightLo.instanceMatrix = light.mesh.instanceMatrix;
  lightLo.instanceColor = light.mesh.instanceColor;
  lightLo.boundingBox = light.mesh.boundingBox?.clone() ?? null;
  lightLo.boundingSphere = light.mesh.boundingSphere?.clone() ?? null;
  light.mesh.frustumCulled = lightLo.frustumCulled = true;
  lightLo.userData.noShadow = true;
  const lightLod = new THREE.LOD();
  lightLod.addLevel(light.mesh, 0); lightLod.addLevel(lightLo, 2.4);
  bloom.points.geometry.computeBoundingBox();
  root.add(lightLod, bloom.points);
  // The baffle. Its walls are thin at the front edge and thick at the back, so that each lamp sits at the bottom of
  // a cup, as an egg does in its tray. Everything round the lamps is black, so that a lamp that is off shows dark.
  const black = ink(0x0b0c0d), tin = ink(0x23262a), steel = ink(0x9aa0a6);
  const wall = (len: number, upright: boolean, x: number, y: number) => {
    const geo = new THREE.BoxGeometry(upright ? 0.012 : len, upright ? len : 0.012, 0.13), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getZ(i) < 0) { if (upright) p.setX(i, p.getX(i) * 3.6); else p.setY(i, p.getY(i) * 3.6); }
    geo.computeVertexNormals();
    return put(new THREE.Mesh(geo, black), x, y, 0.02);
  };
  const dull: THREE.Object3D[] = [], box: THREE.Object3D[] = [], bright: THREE.Object3D[] = [];
  // one character, or the colon: its cells, the plate the lamp holders are fixed in, and the sheet-metal case round them
  const unit = (x0: number, cols: number, rows: number, hood: boolean) => {
    const w = cols * P, h = rows * P;
    for (let i = 0; i <= cols; i++) dull.push(wall(h, true, x0 + (i - cols / 2) * P, 0));
    for (let j = 0; j <= rows; j++) dull.push(wall(w, false, x0, (j - rows / 2) * P));
    dull.push(G.box(w + 0.01, h + 0.01, 0.02, ink(0x121212), [x0, 0, -0.045], 0));
    for (const sg of [-1, 1]) {
      box.push(G.box(w + 0.12, 0.054, 0.145, tin, [x0, sg * (h / 2 + 0.033), 0.0225], 0.006), G.box(0.054, h + 0.012, 0.145, tin, [x0 + sg * (w / 2 + 0.033), 0, 0.0225], 0.006));
      bright.push(bolts([[x0 + sg * (w / 2 + 0.033), h / 2 + 0.033, 0.095], [x0 + sg * (w / 2 + 0.033), -h / 2 - 0.033, 0.095]], 0.011, 'z'));
    }
    // a visor against the studio lights
    if (hood) box.push(G.box(w + 0.16, 0.02, 0.26, tin, [x0, h / 2 + 0.069, 0.03], 0.004));
  };
  cx.forEach((x0) => {
    unit(x0, 5, 7, true);
    box.push(G.box(CW + 0.12, CH + 0.12, 0.3, tin, [x0, 0, -0.2], 0.012));
    // the case is slotted behind, to let the heat of thirty-five lamps out
    for (let i = 0; i < 6; i++) dull.push(G.box(0.5, 0.016, 0.006, black, [x0, 0.3 - i * 0.055, -0.351], 0));
    bright.push(G.rod([x0, -CH / 2 + 0.04, -0.35], [x0, -CH / 2 + 0.04, -0.39], 0.03, steel, 10));
  });
  unit(0, 1, 3, false);
  box.push(G.box(0.34, CH + 0.12, 0.3, tin, [0, 0, -0.2], 0.012));
  // Tee fittings grip the cable trunk at each branch. Turn the top
  // edge of each exhaust slot out to form a rain lip.
  for (const x of cx) {
    bright.push(G.rod([x - 0.047, -CH / 2 + 0.04, -0.39], [x + 0.047, -CH / 2 + 0.04, -0.39], 0.034, steel, 16));
    for (let i = 0; i < 6; i++) box.push(G.box(0.514, 0.006, 0.034, tin,
      [x, 0.31 - i * 0.055, -0.364], 0).rotateX(-0.34));
  }
  // one conduit along the back carries the wiring from case to case
  bright.push(G.rod([-1.5, -CH / 2 + 0.04, -0.39], [1.5, -CH / 2 + 0.04, -0.39], 0.026, steel, 10));
  // a box on the back of each case, where the conduit gives off its wires, and brackets that bolt the cases to the rail
  for (const x of [...cx, 0]) {
    bright.push(G.box(0.15, 0.12, 0.05, steel, [x, -CH / 2 + 0.04, -0.375], 0), G.cyl(0.018, 0.008, black, [x, -CH / 2 + 0.04, -0.424], 8).rotateX(Q));
    for (const sg of [-1, 1]) { const o = x ? 0.25 : 0.11; bright.push(G.box(0.05, 0.09, 0.012, steel, [x + sg * o, -CH / 2 - 0.02, -0.356], 0), G.box(0.05, 0.012, 0.07, steel, [x + sg * o, -CH / 2 - 0.056, -0.385], 0), G.cyl(0.013, 0.01, black, [x + sg * o, -CH / 2 - 0.047, -0.39], 6), G.cyl(0.011, 0.01, black, [x + sg * o, -CH / 2 + 0.005, -0.365], 6).rotateX(Q)); }
  }
  // and on, down the back of one post to its foot, where the supply comes in
  bright.push(G.rod([1.5, -CH / 2 + 0.04, -0.39], [1.9, -CH / 2 + 0.04, -0.39], 0.026, steel, 10), new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 8).translate(1.9, -CH / 2 + 0.04, -0.39), steel),
    G.rod([1.9, -CH / 2 + 0.04, -0.39], [1.9, -CH / 2 - 0.65, -0.39], 0.026, steel, 10), G.cyl(0.038, 0.03, steel, [1.9, -CH / 2 - 0.63, -0.39], 6), G.cyl(0.03, 0.04, black, [1.9, -CH / 2 - 0.612, -0.425], 10).rotateX(Q));
  dull.push(...sunk([[1.9, -CH / 2 - 0.612, -0.44], [1.9, -CH / 2 - 0.607, -0.5], [1.9, -CH / 2 - 0.63, -0.55], [1.9, -CH / 2 - 0.68, -0.56]], 0.02, black));
  for (const y of [-CH / 2 - 0.3, -CH / 2 - 0.5]) bright.push(G.box(0.07, 0.03, 0.18, steel, [1.9, y, -0.31], 0));
  // the stand: a rail on two posts
  bright.push(G.box(4.3, 0.1, 0.62, steel, [0, -CH / 2 - 0.11, -0.17], 0.012));
  for (const x of [-1.9, 1.9]) bright.push(G.cyl(0.04, 0.5, steel, [x, -CH / 2 - 0.4, -0.2], 14), G.cyl(0.24, 0.04, steel, [x, -CH / 2 - 0.66, -0.2], 24), G.cyl(0.075, 0.03, steel, [x, -CH / 2 - 0.175, -0.2], 14),
    // each post is flanged at the top and at the foot, and the foot is bolted down
    G.cyl(0.085, 0.03, steel, [x, -CH / 2 - 0.626, -0.2], 14), ...[0, 1, 2, 3].map((k) => G.cyl(0.024, 0.022, ink(0xd9dde0), [x + Math.cos(k * Q + Q / 2) * 0.17, -CH / 2 - 0.632, -0.2 + Math.sin(k * Q + Q / 2) * 0.17], 6)));
  root.add(weld(M.plastic(0xffffff, 0.75), ...dull), weld(M.dark(), ...box), weld(M.steel(), ...bright));
  const level = new Float32Array(N);
  let first = true;
  // the pattern of each character, worked out again only when the minute changes
  let shown = '', shapes = [dots(' '), dots(' '), dots(' '), dots(' ')];
  // a nought on such a board was left open in the middle
  const open = (ch: string, x: number, y: number) => ch === '0' && x > 0 && x < 4 && y > 0 && y < 6;
  const pc = pace();
  // its size is a likely one: from lamp to lamp
  return realSize({
    root, inDark: 'glows', glow: 0xffc070, view: [18, 6], zoom: 1.08,
    views: {
      lamps: { at: [1, 0.25, 0.75], to: [0.62, 0.1, 0] },
    },
    update: (env) => { pc.at(env.t);
      const n = now();
      if (n.hhmm !== shown) { shown = n.hhmm; shapes = [...n.hhmm.replace(':', '')].map((ch) => dots(ch)); }
      let changed = false;
      const heat = pc.k(0.16), cool = pc.k(0.09);
      for (let i = 0; i < N; i++) {
        const lit = i >= 140 ? n.s % 2 === 0 : shapes[Math.floor(i / 35)].on(i % 5, Math.floor((i % 35) / 5)) && !open(n.hhmm.replace(':', '')[Math.floor(i / 35)], i % 5, Math.floor((i % 35) / 5));
        // filaments take a moment to heat and cool, which is the eggcrate's whole look
        const target = lit ? 1 : 0;
        if (!first && level[i] === target) continue;
        changed = true;
        level[i] = first || Math.abs(target - level[i]) < 0.001 ? target : level[i] + (target - level[i]) * (lit ? heat : cool);
        const v = level[i], o = i * 3;
        light.tint(i, v * 0.94, v * 0.5, v * 0.18);
        bloom.col[o] = v * 0.9; bloom.col[o + 1] = v * 0.6; bloom.col[o + 2] = v * 0.26;
      }
      first = false;
      if (!changed) return;
      if (light.mesh.instanceColor) light.mesh.instanceColor.needsUpdate = true;
      bloom.flush();
    },
  }, 0.0603 / 0.15, LARGE, true);
}

/**
 * Colour-wheel television. A black-and-white tube shows the red, green and blue parts of a picture in turn, and a
 * wheel of filters turning in front of it colours each one. The model runs slowly first, so that the three
 * separate pictures can be seen, and then at speed, where they merge.
 */
export function colourWheel(): Built {
  const root = G.group();
  const s = screen(384, 384), tube = M.lit(s, 1.5, 0.5);
  const steel = ink(0x9aa0a6), bakelite = ink(0x1a130d), beech = ink(0xa98458), jet = ink(0x1b1c1e), flex = ink(0x3a2a1a), brass = ink(0xb08d4a);
  // The receiving unit of US patent 2,296,019, figures 2, 4 and 5: a wheel of three filters on the shaft of a motor, and
  // a bare picture tube beside the shaft, looking out through the left-hand side of the wheel.
  // AXX and AXLE: where the shaft runs. R: the size of the wheel. FACE: the front of the tube. SX: the middle of the
  // screen, as far from the shaft as in figure 2. SR: half the width of the screen.
  const AXX = 0.2, AXLE = 0.68, R = 0.62, FACE = 0.3, SX = AXX - 0.62 * R, SR = 0.176, W = 384, Q = Math.PI / 2;
  // small hexagon heads, without washers
  const heads = (at: V3[], size: number, axis: 'x' | 'y' | 'z', c = 0xb9bcc0) => at.map((p) => { const h = new THREE.Mesh(new THREE.CylinderGeometry(size, size, size, 6), ink(c)); if (axis === 'x') h.rotation.z = Q; else if (axis === 'z') h.rotation.x = Q; h.position.set(p[0], p[1], p[2]); return h; });
  const wood: THREE.Object3D[] = [], metal: THREE.Object3D[] = [], soft: THREE.Object3D[] = [];
  // `along` lays a part that was turned about y down on the shaft, or on the axis of the tube, with its foot at z
  const TOP = 0.48, along = (m: THREE.Object3D, z: number, x = AXX) => { m.rotation.x = -Q; m.position.set(x, AXLE, z); return m; };
  // The tube, in the proportions of figure 4: a face, a funnel painted with graphite, and a neck with the gun inside.
  const glass = along(G.lathe([[0, -0.012], [0.09, -0.008], [0.16, 0.004], [0.184, 0.026], [0.182, 0.06], [0.06, 0.53, 1], [0.055, 0.56, 1], [0.055, 0.8, 1], [0.045, 0.82], [0, 0.822]], M.bulb(0x9fb1ae, 0.7), 30), FACE, SX);
  const face = new THREE.CircleGeometry(SR, 40), fp = face.attributes.position;
  for (let i = 0; i < fp.count; i++) fp.setZ(i, 0.013 * (1 - (fp.getX(i) ** 2 + fp.getY(i) ** 2) / SR ** 2));
  root.add(glass, put(new THREE.Mesh(face, tube), SX, AXLE, FACE - 0.018));
  const graphite = ink(0x26282a);
  graphite.side = THREE.DoubleSide;
  // the white coating of the screen, seen through the glass at the sides, closes the front of the funnel
  soft.push(along(G.lathe([[0, 0.021, 1], [SR, 0.021, 1], [0.1795, 0.03], [0.179, 0.066, 1]], ink(0xc4c8c2), 22), FACE, SX));
  soft.push(along(G.lathe([[0.1838, 0.064, 1], [0.0645, 0.52, 1]], graphite, 30), FACE, SX), along(G.lathe([[0.06, 0.8, 1], [0.06, 0.865, 1], [0, 0.865]], bakelite, 16), FACE, SX));
  metal.push(along(G.lathe([[0.022, 0.55], [0.034, 0.56, 1], [0.034, 0.64, 1], [0.0545, 0.642, 1], [0.0545, 0.647, 1], [0.02, 0.648, 1], [0.02, 0.67, 1], [0.034, 0.675, 1], [0.034, 0.74, 1], [0.012, 0.745, 1], [0.012, 0.81]], ink(0xc6cace), 12), FACE, SX));
  // It lies in two cradles, under a strap each, on the board that carries its receiver.
  wood.push(G.box(0.42, 0.04, 0.98, beech, [SX, 0.02, -0.2], 0));
  const cradle = (w: number, open: number, rest: number, z: number) => {
    const sh = new THREE.Shape(), a = Math.asin(Math.min(1, (w / 2 - 0.02) / rest));
    sh.moveTo(-w / 2, 0.04); sh.lineTo(w / 2, 0.04); sh.lineTo(w / 2, AXLE - rest * Math.cos(a)); sh.absarc(0, AXLE, rest, a - Q, -Q - a, true); sh.lineTo(-w / 2, AXLE - rest * Math.cos(a)); sh.closePath();
    const gap = new THREE.Path(); gap.moveTo(-open / 2, 0.09); gap.lineTo(-open / 2, AXLE - rest - 0.06); gap.lineTo(open / 2, AXLE - rest - 0.06); gap.lineTo(open / 2, 0.09); gap.closePath(); sh.holes.push(gap);
    wood.push(put(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false, curveSegments: 14 }), beech), SX, 0, z));
    const strap = new THREE.Mesh(new THREE.TorusGeometry(rest + 0.002, 0.004, 4, 24, Math.PI + 2 * (Q - a)), brass); strap.rotation.z = a - Q; strap.position.set(SX, AXLE, z + 0.015); strap.scale.z = 3;
    metal.push(strap);
  };
  cradle(0.3, 0.2, 0.182, 0.2); cradle(0.15, 0.07, 0.056, -0.42);
  // the receiver itself, a steel chassis with its valves on top, its transformer, and its two knobs at the side
  metal.push(G.box(0.32, 0.12, 0.5, ink(0x7b8286), [SX, 0.1, -0.12], 0));
  soft.push(G.box(0.11, 0.12, 0.12, jet, [SX - 0.07, 0.22, -0.29], 0));
  for (const [x, z, h] of [[0.08, -0.3, 0.17], [0.09, -0.17, 0.12], [-0.07, -0.14, 0.12], [-0.08, 0.0, 0.12], [0.08, 0.01, 0.12]]) soft.push(put(G.lathe([[0.03, 0], [0.03, 0.022, 1], [0.026, 0.024, 1], [0.026, h - 0.008, 1], [0.021, h, 1], [0, h]], ink(h > 0.15 ? 0x8f989c : 0x4a5054), 9), SX + x, 0.16, z));
  for (const z of [0.05, -0.08]) {
    const dial = G.lathe([[0.034, 0], [0.034, 0.008], [0.026, 0.014], [0.024, 0.038], [0, 0.04]], bakelite, 14);
    dial.rotation.z = Q; dial.position.set(SX - 0.159, 0.1, z); soft.push(dial, G.box(0.004, 0.02, 0.005, ink(0xd8d0bc), [SX - 0.199, 0.111, z], 0));
  }
  // The loom from the chassis to the foot of the tube, and the two terminals that share the plates which move the beam
  // down the screen. The receiver has its own mains lead, down into the stand.
  soft.push(cord([[SX + 0.115, 0.13, -0.36], [SX + 0.115, 0.17, -0.44], [SX + 0.1, 0.42, -0.6], [SX + 0.02, AXLE - 0.03, -0.62], [SX, AXLE, -0.56]], 0.013, flex, 11, 4));
  const PX = SX + 0.06, PY = 0.1;
  soft.push(G.box(0.12, 0.045, 0.02, bakelite, [PX, PY, -0.38], 0));
  metal.push(...heads([[PX - 0.03, PY, -0.392], [PX + 0.03, PY, -0.392]], 0.01, 'z', 0xb08d4a));
  soft.push(put(hoop(0.014, 0.006, jet).rotateX(Q), SX - 0.1, 0.1, -0.371), ...sunk([[SX - 0.1, 0.1, -0.36], [SX - 0.1, 0.085, -0.45], [SX - 0.11, 0.052, -0.58], [SX - 0.115, 0.06, -0.69], [SX - 0.12, 0.045, -0.73], [SX - 0.12, 0, -0.75]], 0.0095, flex, 14, 4));

  // THE ADAPTER. Everything on the shaft stands on one long base, here a board on two trestles that bring the shaft to
  // the height of the screen.
  wood.push(G.box(0.25, 0.04, 1.12, beech, [AXX, TOP - 0.02, -0.34], 0), G.box(0.06, 0.04, 0.93, beech, [AXX, 0.14, -0.34], 0));
  for (const z of [0.14, -0.82]) wood.push(G.box(0.22, 0.4, 0.03, beech, [AXX, 0.24, z], 0), G.box(0.25, 0.04, 0.07, beech, [AXX, 0.02, z], 0));
  // The driving motor is screwed to the base and runs a little faster than it should.
  soft.push(along(G.lathe([[0, -0.01], [0.035, -0.01, 1], [0.105, 0, 1], [0.13, 0.03, 1], [0.13, 0.23, 1], [0.105, 0.26, 1], [0.035, 0.27], [0, 0.27]], jet, 22), 0.18), G.box(0.15, 0.09, 0.16, jet, [AXX, TOP + 0.045, 0.05], 0), G.box(0.22, 0.014, 0.2, jet, [AXX, TOP + 0.007, 0.05], 0));
  metal.push(...heads([-1, 1].flatMap((x) => [-0.02, 0.12].map((z): V3 => [AXX + x * 0.092, TOP + 0.014, z])), 0.01, 'y'));
  soft.push(G.box(0.012, 0.04, 0.08, ink(0xcfc6b0), [AXX + 0.08, TOP + 0.04, 0.05], 0));
  metal.push(...heads([[AXX + 0.088, TOP + 0.04, 0.03], [AXX + 0.088, TOP + 0.04, 0.07]], 0.008, 'x', 0xb08d4a));
  // Its shaft carries the wheel in front and the rotor of a second motor behind. The shell of that one is not screwed
  // down. Two springs hold it, so that it can keep the wheel in step with the picture without a jolt.
  metal.push(G.rod([AXX, AXLE, 0.18], [AXX, AXLE, FACE + 0.1], 0.014, steel, 10), G.rod([AXX, AXLE, -0.16], [AXX, AXLE, -0.07], 0.014, steel, 10));
  metal.push(along(G.lathe([[0, -0.002], [0.11, 0, 1], [0.128, 0.012, 1], [0.128, 0.138, 1], [0.115, 0.15, 1], [0, 0.15]], ink(0x6f757b), 24), -0.15));
  for (const q of [-1, 1]) {
    const y = AXLE + q * 0.095, turns: V3[] = Array.from({ length: 45 }, (_, i): V3 => [AXX + 0.016 * Math.cos(i * 1.257), y + 0.016 * Math.sin(i * 1.257), -0.305 - (i / 44) * 0.108]);
    metal.push(cord(turns, 0.0055, ink(0xc3c8cc), 46, 3), G.rod([AXX, y, -0.296], [AXX, y, -0.42], 0.004, steel, 4));
  }
  metal.push(G.box(0.06, 0.25, 0.012, steel, [AXX, AXLE, -0.424], 0));
  // The springs pull on a plate at the end of a second shaft. Its current comes in through two rings with a brush on each.
  metal.push(G.rod([AXX, AXLE, -0.42], [AXX, AXLE, -0.97], 0.012, steel, 8));
  soft.push(along(G.cyl(0.03, 0.18, bakelite, [0, 0, 0], 14), -0.535));
  for (const [n, z] of [-0.49, -0.58].entries()) {
    metal.push(along(G.cyl(0.042, 0.045, brass, [0, 0, 0], 18), z));
    const brush = G.box(0.012, 0.205, 0.022, ink(0xc7a867), [AXX + 0.059, TOP + 0.1, z], 0); brush.rotation.z = 0.12;
    metal.push(brush, G.box(0.05, 0.012, 0.034, ink(0xc7a867), [AXX + 0.083, TOP + 0.006, z], 0), ...heads([[AXX + 0.092, TOP + 0.012, z]], 0.008, 'y'));
    soft.push(cord(n ? [[AXX + 0.05, AXLE - 0.045, -0.295], [AXX + 0.058, AXLE - 0.05, -0.42], [AXX + 0.05, AXLE - 0.05, -0.53], [AXX + 0.02, AXLE - 0.035, -0.58]] : [[AXX + 0.05, AXLE + 0.045, -0.295], [AXX + 0.05, AXLE + 0.045, -0.42], [AXX + 0.02, AXLE + 0.036, -0.48]], 0.006, flex, 8, 4));
  }
  // The knob at the back turns that shell a little, to bring each filter in front of the screen at the right moment. A
  // finger of spring steel drops into the grooves of a fixed disc and holds the knob where it was left.
  metal.push(along(G.cyl(0.1, 0.012, steel, [0, 0, 0], 24), -0.7), G.box(0.03, 0.12, 0.012, steel, [AXX, TOP + 0.06, -0.7], 0), G.box(0.07, 0.01, 0.05, steel, [AXX, TOP + 0.005, -0.71], 0));
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, rib = G.box(0.056, 0.007, 0.007, ink(0xc3c8cc), [AXX + 0.069 * Math.cos(a), AXLE + 0.069 * Math.sin(a), -0.709], 0); rib.rotation.z = a; metal.push(rib); }
  metal.push(along(G.cyl(0.024, 0.03, steel, [0, 0, 0], 12), -0.765), cord([[AXX, AXLE + 0.02, -0.765], [AXX, AXLE + 0.06, -0.755], [AXX, AXLE + 0.085, -0.714]], 0.006, ink(0xc3c8cc), 6, 4));
  metal.push(G.box(0.13, 0.31, 0.012, steel, [AXX, 0.595, -0.906], 0), ...heads([[AXX - 0.045, TOP - 0.02, -0.912], [AXX, TOP - 0.02, -0.912], [AXX + 0.045, TOP - 0.02, -0.912]], 0.009, 'z'));
  soft.push(along(G.lathe([[0.035, 0], [0.038, 0.012, 1], [0.024, 0.05, 1], [0, 0.052]], bakelite, 12), -0.911));
  // a variable resistance in one lead of the driving motor sets its speed
  const RX = AXX + 0.125;
  metal.push(G.box(0.01, 0.13, 0.12, steel, [RX + 0.005, TOP - 0.05, -0.2], 0), ...heads([[RX + 0.01, TOP - 0.018, -0.245], [RX + 0.01, TOP - 0.018, -0.155]], 0.007, 'x'));
  const dial = G.lathe([[0.05, 0], [0.05, 0.035, 1], [0.012, 0.037, 1], [0.012, 0.05, 1], [0.03, 0.052], [0.022, 0.082, 1], [0, 0.082]], bakelite, 18); dial.rotation.z = -Q; dial.position.set(RX + 0.01, TOP - 0.075, -0.2); soft.push(dial);
  // The amplifier takes the pulses that move the beam from one picture to the next, and drives the second motor with them.
  const EX = 0.6, EZ = -0.5, EB = EZ - 0.15;
  metal.push(G.box(0.22, 0.15, 0.3, ink(0x62686c), [EX, 0.095, EZ], 0));
  for (const x of [-1, 1]) for (const z of [-1, 1]) soft.push(G.cyl(0.014, 0.02, jet, [EX + x * 0.085, 0.01, EZ + z * 0.125], 8));
  soft.push(G.box(0.1, 0.11, 0.09, jet, [EX, 0.225, EZ], 0));
  for (const [z, h] of [[-0.09, 0.12], [0.095, 0.09]]) soft.push(put(G.lathe([[0.034, 0], [0.034, 0.02, 1], [0.028, 0.022, 1], [0.028, h * 0.55], [0.017, h * 0.68], [0.017, h - 0.004, 1], [0, h]], ink(0x2c3033), 10), EX, 0.17, EZ + z));
  const posts: V3[] = [[EX - 0.08, 0.13, EB], [EX - 0.08, 0.07, EB], [EX + 0.08, 0.13, EB], [EX + 0.08, 0.07, EB]];
  metal.push(...heads(posts, 0.01, 'z', 0xb08d4a), ...heads([[EX, 0.1, EB]], 0.011, 'z'), G.rod([EX, 0.1, EB - 0.005], [EX, 0.118, EB - 0.035], 0.005, steel, 6));
  // The leads. The driving motor to its resistance and to the wall, the brushes to the amplifier, and the amplifier to
  // the receiver and to the wall. One lead, down into the stand, serves the whole adapter.
  const lead = (pts: V3[], r = 0.0065, n = 10) => soft.push(cord(pts, r, flex, n, 3));
  const JX = 0.44, JZ = -0.86;
  lead([[AXX + 0.09, TOP + 0.04, 0.03], [AXX + 0.118, TOP + 0.025, 0.02], [RX + 0.012, TOP - 0.01, -0.02], [RX + 0.02, TOP - 0.07, -0.1], [RX + 0.025, TOP - 0.075, -0.155]]);
  lead([[AXX + 0.09, TOP + 0.04, 0.07], [AXX + 0.12, TOP + 0.025, 0.08], [RX + 0.016, TOP - 0.02, 0.08], [RX + 0.012, 0.2, 0.05], [RX + 0.04, 0.0075, -0.05], [JX, 0.0075, -0.6], [JX, 0.012, JZ + 0.03]], 0.0065, 16);
  lead([[RX + 0.025, TOP - 0.12, -0.21], [RX + 0.02, 0.25, -0.24], [RX + 0.05, 0.0075, -0.32], [JX - 0.02, 0.0075, -0.62], [JX - 0.015, 0.012, JZ + 0.03]], 0.0065, 15);
  for (const n of [0, 1]) lead([[AXX + 0.105, TOP + 0.006, n ? -0.58 : -0.49], [RX + 0.012, TOP - 0.005, n ? -0.6 : -0.53], [RX + 0.03, 0.3, -0.66], [0.44, 0.17 - n * 0.05, -0.72], [EX - 0.08, 0.13 - n * 0.06, EB - 0.012]], 0.0065, 13);
  for (const n of [0, 1]) lead([[EX + 0.08, 0.13 - n * 0.06, EB - 0.012], [EX + 0.09, 0.05, EB - 0.06], [EX + 0.02, 0.0075, -0.76 - n * 0.02], [0.3, 0.0075, -0.735 - n * 0.02], [0.07, 0.0085, -0.72 - n * 0.02], [0.02, 0.052, -0.67 - n * 0.02], [PX + 0.05, 0.05, -0.56], [PX + (n ? -0.03 : 0.03), PY, -0.396]], 0.0065, 16);
  lead([[EX + 0.02, 0.05, EB + 0.01], [EX, 0.02, EB - 0.05], [0.52, 0.0085, -0.83], [JX + 0.03, 0.012, JZ]], 0.0085);
  soft.push(G.box(0.07, 0.03, 0.06, bakelite, [JX, 0.015, JZ], 0));
  soft.push(...sunk([[JX, 0.024, JZ - 0.02], [JX, 0.04, JZ - 0.06], [JX, 0.034, JZ - 0.09], [JX, 0, JZ - 0.105]], 0.0095, flex, 8, 4));

  // The wheel: three openings in a wooden disc, with a broad hub, three narrow arms and a ring, and a filter cemented
  // over each. Seen from the front it turns to the left, so the filters come down past the screen: red, green, blue.
  const COLOURS = [new THREE.Color(1, 0.05, 0.03), new THREE.Color(0.04, 0.8, 0.08), new THREE.Color(0.05, 0.11, 1)], MIXED = new THREE.Color(0.46, 0.45, 0.48);
  const THIRD = (Math.PI * 2) / 3, HUB = 0.31 * R, RING = 0.93 * R;
  const wheel = G.group(), frame: THREE.Object3D[] = [];
  const filters = COLOURS.map((c, i) => {
    // a filter takes light away: what is behind it is multiplied by its colour, so a white tube looks red through red
    const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, blending: THREE.MultiplyBlending, premultipliedAlpha: true, side: THREE.DoubleSide, depthWrite: false });
    wheel.add(new THREE.Mesh(new THREE.RingGeometry(HUB - 0.006, RING + 0.006, 28, 1, (1 - i) * THIRD, THIRD), m));
    return m;
  });
  for (let i = 0; i < 3; i++) {
    const a = i * THIRD, bar = G.box(RING - HUB + 0.012, 0.04, 0.02, beech, [((RING + HUB) / 2) * Math.cos(a), ((RING + HUB) / 2) * Math.sin(a), 0], 0); bar.rotation.z = a;
    frame.push(bar);
  }
  const ring = G.lathe([[RING, -0.01], [R, -0.01, 1], [R, 0.01, 1], [RING, 0.01, 1], [RING, -0.01]], beech, 52); ring.rotation.x = Q;
  const hub = G.cyl(HUB, 0.02, beech, [0, 0, 0], 40); hub.rotation.x = Q;
  const washer = G.cyl(0.045, 0.034, steel, [0, 0, 0], 18); washer.rotation.x = Q;
  // a nut on either face clamps the hub to the shaft
  const nuts = [-1, 1].map((q) => { const nut = G.cyl(0.028, 0.02, steel, [0, 0, q * 0.026], 6); nut.rotation.x = Q; return nut; });
  frame.push(ring, hub, washer, ...nuts);
  // At speed neither the grain of the wood, nor the arms, nor the corners of the nut can be made out.
  const boss = G.cyl(0.027, 0.07, steel, [0, 0, 0], 10); boss.rotation.x = Q;
  const still = weld(M.wood(0xffffff), ...frame), rushing = weld(M.plastic(0xffffff, 0.6), ring.clone(), hub.clone(), washer.clone(), boss);
  const blur = new THREE.MeshStandardMaterial({ color: 0xa9a2b4, transparent: true, opacity: 0.1, roughness: 0.2, side: THREE.DoubleSide, depthWrite: false });
  const veil = new THREE.Mesh(new THREE.RingGeometry(HUB - 0.006, RING + 0.006, 28), blur);
  wheel.add(veil, still, rushing);
  wheel.position.set(AXX, AXLE, FACE + 0.07);
  root.add(wheel, weld(M.wood(0xffffff), ...wood), weld(M.steel(), ...metal), weld(M.plastic(0xffffff, 0.4), ...soft));
  // the picture: colour bars above the time. One field of it is that colour's share, shown in white light
  const BARS: [number, number, number][] = [[1, 1, 1], [1, 1, 0], [0, 1, 1], [0, 1, 0], [1, 0, 1], [1, 0, 0], [0, 0, 1]];
  const INK: [number, number, number] = [1, 0.62, 0.12];
  // the three fields and the finished picture, each drawn once a minute
  const sheets = [0, 1, 2, 3].map(() => { const c = document.createElement('canvas'); c.width = c.height = W; return c; });
  const paint = (field: number, text: string) => {
    const ctx = sheets[field].getContext('2d')!;
    const tone = (c: [number, number, number]) => {
      if (field === 3) return `rgb(${c.map((x) => Math.round(255 * x)).join(',')})`;
      const g = Math.round(255 * c[field]);
      return `rgb(${g},${g},${g})`;
    };
    ctx.fillStyle = '#050505'; ctx.fillRect(0, 0, W, W);
    BARS.forEach((c, i) => { ctx.fillStyle = tone(c); ctx.fillRect(Math.round((i * W) / 7), 0, Math.ceil(W / 7), W * 0.46); });
    ctx.save(); ctx.translate(W * 0.07, W * 0.47); bigTime(ctx, W * 0.86, W * 0.32, text, tone(INK), 800, 0.8); ctx.restore();
  };
  // Slowed down, an arm takes a while to cross the screen. The picture changes along the arm, so that every part of a
  // field is seen through its own filter and through no other.
  const AX = W / 2 + ((AXX - SX) / (2 * SR)) * W, AY = W / 2, FAR = 2600;
  const compose = (turned: number) => {
    const c = s.ctx;
    for (let i = 0; i < 3; i++) {
      const a0 = -((1 - i) * THIRD + turned), a1 = a0 - THIRD;
      c.save(); c.beginPath(); c.moveTo(AX, AY); c.lineTo(AX + FAR * Math.cos(a0), AY + FAR * Math.sin(a0)); c.lineTo(AX + FAR * Math.cos(a1), AY + FAR * Math.sin(a1)); c.closePath(); c.clip();
      c.drawImage(sheets[i], 0, 0); c.restore();
    }
    s.tex.needsUpdate = true;
  };
  let angle = 0, before = 0, shown = -1, label = '';
  // its size is a likely one: a tube of seven inches behind the wheel
  return realSize({
    views: {
      set: { at: [0.05, 0.85, 2.75], to: [0.16, 0.68, 0], fov: 34, play: 0.2 },
      // the whole wheel, so that its three filters can be counted
      wheel: { at: [AXX - 0.1, AXLE, 3.08], to: [AXX - 0.02, AXLE, FACE], fov: 32, play: 0.1 },
    },
    root, inDark: 'glows', glow: 0xcfd6ff, view: [36, 14], surface: s.canvas,
    update: ({ t, view }) => {
      // eight seconds slowly, then eight at speed; a view can hold either
      const fast = view === 'set' ? true : view === 'wheel' ? false : t % 16 >= 8;
      angle += (fast ? 11 : 0.85) * Math.min(0.1, Math.max(0, t - before)); before = t;
      wheel.rotation.z = angle;
      const text = now().hhmm;
      if (text !== label) { for (const f of [0, 1, 2, 3]) paint(f, text); label = text; shown = -1; }
      if (!fast) { compose(angle); shown = 0; }
      else if (shown !== 3) { s.ctx.drawImage(sheets[3], 0, 0); s.tex.needsUpdate = true; shown = 3; }
      filters.forEach((m, i) => m.color.copy(fast ? MIXED : COLOURS[i]));
      // at speed the arms are lost in a faint veil
      still.visible = !fast; rushing.visible = veil.visible = fast;
    },
  }, 0.178 / 0.352, MIDDLE, true);
}

/**
 * Neon sign. Glass tubes bent to shape, an electrode sealed into each end, a little neon inside, lit by a
 * transformer. A sign can only switch whole tubes on and off, so this one shows the time with seven tubes to each
 * figure, as an animated sign would, inside a border of blue tube of the kind the first signs in Los Angeles had.
 */
export function neonSign(): Built {
  const root = G.group();
  const Y = 1.02, ZT = 0.075, R = 0.017, NEON = 0xff3006, SEGS = 29, BLUE = 0x3f5cff;
  const paint = M.enamel(0x15171a), steel = M.steel(1), black = M.black(), rubber = M.rubber(), slate = M.enamel(0x3a4148), made = G.group();
  // the sign board, a shallow box painted black so that an unlit tube disappears against it, on two posts
  root.add(G.rbox(2.36, 1.2, 0.07, 0.02, paint, [0, Y, 0]), G.box(2.42, 1.26, 0.03, M.dark(), [0, Y, -0.05], 0.008));
  for (const sx of [-1, 1]) {
    // the posts run well up the back and are bolted through
    root.add(G.box(0.07, 1.4, 0.07, steel, [sx * 0.85, 0.73, -0.099]), G.rbox(0.3, 0.03, 0.42, 0.01, M.dark(), [sx * 0.85, 0.015, -0.05]));
    // each stands in a welded shoe, and the foot has four bolts
    made.add(G.box(0.1, 0.05, 0.1, slate, [sx * 0.85, 0.05, -0.099], 0));
    for (const bx of [-0.11, 0.11]) for (const bz of [-0.21, 0.11]) made.add(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 6).translate(sx * 0.85 + bx, 0.035, bz), steel));
    for (const y of [0.56, 1.3]) made.add(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 6).rotateX(Math.PI / 2).translate(sx * 0.85, y, -0.139), steel));
  }
  root.add(screws([[-1.12, Y + 0.54, 0.037], [1.12, Y + 0.54, 0.037], [-1.12, Y - 0.54, 0.037], [1.12, Y - 0.54, 0.037]], 0.01));
  // behind: the transformer that makes the high voltage, its lead to the wall, and the cable up to the board
  made.add(G.rbox(0.36, 0.24, 0.22, 0.02, slate, [0.4, 0.15, -0.32]));
  made.add(vents(0.24, 0.12, 5, [0.4, 0.17, -0.205]));
  for (const q of [-1, 1]) made.add(G.box(0.06, 0.008, 0.1, steel, [0.4 + q * 0.2, 0.034, -0.32], 0), new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.01, 6).translate(0.4 + q * 0.21, 0.042, -0.32), steel));
  root.add(jewel(0xff3020, 0.01, [0.26, 0.24, -0.205]));
  // the mains comes up out of the stand
  made.add(G.wire([[0.57, 0.1, -0.32], [0.64, 0.105, -0.33], [0.69, 0.08, -0.35], [0.7, 0.04, -0.355], [0.7, 0, -0.355]], 0.01, rubber, false, 5), grommet(0.01, 0.7, 0, -0.355, steel));
  // On the back, a box with the switching drum. Every tube has a contact of its own in it, and the high voltage comes
  // in from below through two glass bushings.
  made.add(G.box(0.62, 0.3, 0.12, slate, [0.3, 0.8, -0.124], 0), G.box(0.5, 0.2, 0.008, steel, [0.3, 0.8, -0.187], 0), G.box(0.7, 0.05, 0.006, steel, [0.3, 0.8, -0.0685], 0));
  for (const x of [-0.035, 0.635]) made.add(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.01, 6).rotateX(Math.PI / 2).translate(x, 0.8, -0.075), black));
  for (const x of [0.4, 0.5]) made.add(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.05, 10).translate(x, 0.63, -0.124), black));
  made.add(G.wire([[0.4, 0.28, -0.32], [0.4, 0.42, -0.26], [0.4, 0.55, -0.14], [0.4, 0.62, -0.124]], 0.011, rubber, false, 5));
  // the discharge needs a way back: a second high-voltage lead, from the other end of the winding
  made.add(G.wire([[0.5, 0.28, -0.32], [0.5, 0.42, -0.26], [0.5, 0.55, -0.14], [0.5, 0.62, -0.124]], 0.011, rubber, false, 5));
  // The cables enter the transformer through stepped strain reliefs.
  const glands = [new THREE.CylinderGeometry(0.031, 0.031, 0.016, 6).translate(0.5, 0.275, -0.32), new THREE.CylinderGeometry(0.016, 0.023, 0.044, 8).translate(0.5, 0.301, -0.32),
    new THREE.CylinderGeometry(0.031, 0.031, 0.016, 6).translate(0.4, 0.275, -0.32),
    new THREE.CylinderGeometry(0.016, 0.023, 0.044, 16).translate(0.4, 0.301, -0.32),
    new THREE.CylinderGeometry(0.022, 0.022, 0.012, 6).rotateZ(-Math.PI / 2).translate(0.585, 0.1, -0.32)];
  for (let i = 0; i < 4; i++) glands.push(new THREE.CylinderGeometry(0.017 - i * 0.001, 0.017 - i * 0.001, 0.006, 16)
    .rotateZ(-Math.PI / 2).translate(0.594 + i * 0.008, 0.097 - i * 0.0015, -0.324 - i * 0.003));
  root.add(new THREE.Mesh(G.merge(glands), black));
  // a tube is glass when it is off; lit, the gas inside it glows along its whole length
  const glassOff = (tint: number) => new THREE.MeshStandardMaterial({ color: 0x9a9590, emissive: tint, emissiveIntensity: 0, roughness: 0.18, metalness: 0, transparent: true, opacity: 0.4 });
  const offC = new THREE.Color(0x9a9590), dim = new THREE.Color(0x000000);
  /** Light a tube: its glass gives way to the colour of the gas glowing inside it. */
  const lightUp = (m: THREE.Mesh, v: number, gain = 3) => { const mat = m.material as THREE.MeshStandardMaterial; mat.color.lerpColors(offC, dim, v); mat.emissiveIntensity = v * gain; mat.opacity = 0.4 + 0.6 * v; };
  /** One tube geometry along a path in the plane of the board, with its two ends bent back through the board to their electrodes. */
  const tubeGeo = (pts: [number, number][], closed = false): THREE.BufferGeometry => {
    const path: V3[] = [];
    const [a, b] = [pts[0], pts[pts.length - 1]];
    if (!closed) path.push([a[0], a[1], 0.03], [a[0], a[1], ZT * 0.7]);
    for (const [x, y] of pts) path.push([x, y, ZT]);
    if (!closed) path.push([b[0], b[1], ZT * 0.7], [b[0], b[1], 0.03]);
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path.map((q) => new THREE.Vector3(...q)), closed, 'catmullrom', 0.35), Math.max(24, path.length * 5), R, 10, closed), black);
    if (!closed) for (const [x, y] of [a, b]) made.add(put(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.027, 0.027, 10), black), x, y, 0.047).rotateX(Math.PI / 2));
    return m.geometry;
  };
  const tube = (pts: [number, number][], tint: number, closed = false): THREE.Mesh => {
    const m = new THREE.Mesh(tubeGeo(pts, closed), glassOff(tint));
    m.userData.noShadow = true;
    root.add(m);
    return m;
  };
  /** Points along a straight run, so that the curve through them stays straight. */
  const run = (x0: number, y0: number, x1: number, y1: number): [number, number][] => Array.from({ length: 5 }, (_, i) => [x0 + ((x1 - x0) * i) / 4, y0 + ((y1 - y0) * i) / 4]);
  // the figures: seven tubes each, and two short tubes for the colon
  const DW = 0.3, DH = 0.62, xs = [-0.78, -0.37, 0.37, 0.78];
  const segs: { digit: number; k: string; mid: V3 }[] = [];
  const segGeos: THREE.BufferGeometry[] = [];
  xs.forEach((x0, digit) => {
    for (const k of 'abcdefg') {
      const [ax, ay, bx, by] = SEG_LINES[k];
      const X = (u: number) => x0 - DW / 2 + u * DW, Yy = (v: number) => Y - DH / 2 + (v / 2) * DH;
      const geo = tubeGeo(run(X(ax), Yy(ay), X(bx), Yy(by)));
      const idx = segs.length;
      geo.setAttribute('aSeg', new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count).fill(idx), 1));
      segGeos.push(geo);
      segs.push({ digit, k, mid: [(X(ax) + X(bx)) / 2, (Yy(ay) + Yy(by)) / 2, ZT] });
    }
  });
  // the last of them is the colon, which stays lit
  const segLevels = new Float32Array(SEGS); segLevels[SEGS - 1] = 1;
  const segMat = new THREE.MeshStandardMaterial({ color: 0x9a9590, emissive: NEON, emissiveIntensity: 1, roughness: 0.14, metalness: 0.05, transparent: true, opacity: 0.55 });
  segMat.onBeforeCompile = (shader) => {
    shader.uniforms.uLevel = { value: segLevels };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSeg;\nuniform float uLevel[29];\nvarying float vLevel;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLevel = uLevel[int(aSeg + 0.5)];');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vLevel;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= (1.0 - vLevel);\ndiffuseColor.a = 0.4 + 0.6 * vLevel;')
      .replace('#include <emissivemap_fragment>', // the gas is brightest and most orange along the middle of the tube, and red towards its edge
        '#include <emissivemap_fragment>\nfloat deep = pow(abs(dot(normalize(normal), normalize(vViewPosition))), 2.5);\ntotalEmissiveRadiance = mix(vec3(0.95, 0.025, 0.004), vec3(2.6, 0.62, 0.1), deep) * vLevel;');
  };
  for (const y of [Y + 0.12, Y - 0.12]) {
    const geo = tubeGeo([[-0.035, y], [-0.012, y], [0.012, y], [0.035, y]]);
    geo.setAttribute('aSeg', new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count).fill(SEGS - 1), 1)); segGeos.push(geo);
  }
  const segMesh = new THREE.Mesh(G.merge(segGeos), segMat);
  for (const g of segGeos) g.dispose();
  segMesh.userData.noShadow = true;
  root.add(segMesh);
  // the border, in blue: mercury in the tube gives it its colour
  const bw = 1.06, bh = 0.5, br: [number, number][] = [];
  for (const [cx, cy, a0] of [[bw, bh, 0], [-bw, bh, 1], [-bw, -bh, 2], [bw, -bh, 3]] as const) for (let i = 0; i <= 4; i++) { const a = ((a0 + i / 4) * Math.PI) / 2; br.push([cx - Math.sign(cx) * 0.06 + Math.cos(a) * 0.06, Y + cy - Math.sign(cy) * 0.06 + Math.sin(a) * 0.06]); }
  // The perimeter is a discharge tube too. Both returns enter the board at the bottom.
  const border = tube([[0.04, Y - bh], [0.35, Y - bh], [0.7, Y - bh], [0.95, Y - bh], ...br.slice(15), ...run(bw, Y - 0.38, bw, Y + 0.38), ...br.slice(0, 5),
    ...run(0.95, Y + bh, -0.95, Y + bh), ...br.slice(5, 10), ...run(-bw, Y + 0.38, -bw, Y - 0.38), ...br.slice(10, 15), [-0.95, Y - bh], [-0.7, Y - bh], [-0.35, Y - bh], [-0.04, Y - bh]], BLUE);
  lightUp(border, 1, 1.9);
  root.add(fused(made));
  // little glass posts hold each tube off the board: each ends in a cup just under the tube, and a wire ties the tube down
  const posts: V3[] = segs.map((s) => [s.mid[0], s.mid[1], 0.055] as V3);
  for (const sx of [-1, 1]) { for (const x of [0.3, 0.8]) for (const sy of [-1, 1]) posts.push([sx * x, Y + sy * bh, 0.055]); posts.push([sx * bw, Y + 0.25, 0.055], [sx * bw, Y - 0.25, 0.055]); }
  for (const q of [0.12, -0.12]) posts.push([0, Y + q, 0.055]);
  const mounts = new Swarm(G.merge([new THREE.CylinderGeometry(0.008, 0.013, 0.019, 8).rotateX(Math.PI / 2).translate(0, 0, 0.0435), new THREE.CylinderGeometry(0.015, 0.008, 0.007, 8).rotateX(Math.PI / 2).translate(0, 0, 0.0555),
    new THREE.TorusGeometry(R + 0.002, 0.0022, 4, 12).rotateY(Math.PI / 2).translate(0, 0, ZT)]), M.steel(0), posts.length);
  posts.forEach(([x, y], i) => mounts.put(i, x, y, 0, 0, 0, (i < segs.length ? 'adg'.includes(segs[i].k) : (i - segs.length) % 6 < 4) ? 0 : Math.PI / 2));
  mounts.done(); root.add(mounts.mesh);
  // light: a soft glow round every lit tube, and light thrown on the board around it
  const PER = 5, BN = 72, N = segs.length * PER + 2 + BN;
  const halo = glows(N, 0.15);
  segs.forEach((q, i) => { const upright = !'adg'.includes(q.k); for (let k = 0; k < PER; k++) { const o = (k / (PER - 1) - 0.5) * 0.85 * (upright ? DH / 2 : DW); halo.pos.set([q.mid[0] + (upright ? 0 : o), q.mid[1] + (upright ? o : 0), ZT], (i * PER + k) * 3); } });
  [Y + 0.12, Y - 0.12].forEach((y, i) => halo.pos.set([0, y, ZT], (segs.length * PER + i) * 3));
  const round = 4 * (bw + bh);
  for (let i = 0; i < BN; i++) { let d = (i / BN) * round; const p: V3 = d < 2 * bw ? [-bw + d, Y + bh, ZT] : (d -= 2 * bw) < 2 * bh ? [bw, Y + bh - d, ZT] : (d -= 2 * bh) < 2 * bw ? [bw - d, Y - bh, ZT] : [-bw, Y - bh + d - 2 * bw, ZT]; halo.pos.set(p, (segs.length * PER + 2 + i) * 3); }
  halo.flush(true);
  root.add(halo.points);
  const level = new Float32Array(segs.length + 2);
  const neonC = new THREE.Color(NEON), blueC = new THREE.Color(BLUE);
  let shown = '', since = 0, order: number[] = [];
  // Switched off and on again. A tube does not simply light: the gas strikes, loses it, and strikes again before it settles
  const on = played('strike', 12); let edge = 1;
  const struck = (p: number, at: number, i: number): number => {
    if (p < 0.7) return 1;
    const age = p - at; if (age < 0) return 0;
    if (age > 1.1) return 1;
    const beat = Math.sin(i * 91.7 + Math.floor(age * 17) * 47.3) * 43758.5453, hit = beat - Math.floor(beat);
    return hit < 0.25 + age * 0.55 ? 0.35 + 0.5 * hit + 0.2 * age : 0.03;
  };
  // its size is a likely one: the width of the board
  return realSize({
    root, inDark: 'glows', glow: NEON, view: [10, 4],
    views: {
      strike: { at: [0.75, 1.2, 4.3], to: [0, 1.0, 0], fov: 33, play: 0.25 },
      tube: { at: [0.62, 1.32, 0.55], to: [0.45, 1.13, 0.06], fov: 34, play: 0.12 },
    },
    update: (env) => {
      const n = now(), p = on(env), blue = p < 0 ? 1 : struck(p, 1.8, 40), colon = p < 0 ? 1 : struck(p, 2.9, 41);
      // when the minute changes the tubes go out and come back one at a time, as a sign's switching drum turned them
      if (n.hhmm !== shown) { since = shown ? env.t : -10; shown = n.hhmm; order = segs.map((_, i) => i).sort((a, b) => segs[a].mid[0] - segs[b].mid[0]); }
      const digits = [...n.hhmm.replace(':', '')].map(Number);
      segs.forEach((s, i) => {
        const want = SEG[digits[s.digit]].includes(s.k) && env.t - since > 0.6 + order.indexOf(i) * 0.03;
        level[i] = want ? 1 : Math.max(0, level[i] - 0.25);
        // one of them is an old tube and takes the longest
        const v = level[i] * (0.96 + 0.04 * Math.sin(env.t * 90 + i)) * (p < 0 ? 1 : struck(p, i === 9 ? 5.4 : 2.9 + s.digit * 0.42 + (i % 7) * 0.07, i));
        segLevels[i] = v;
        for (let k = 0; k < PER; k++) halo.col.set([neonC.r * v * 0.34, neonC.g * v * 0.34, neonC.b * v * 0.34], (i * PER + k) * 3);
      });
      segLevels[SEGS - 1] = colon; if (blue !== edge) { edge = blue; lightUp(border, blue, 1.9); }
      for (let i = 0; i < 2; i++) halo.col.set([neonC.r * 0.45 * colon, neonC.g * 0.45 * colon, neonC.b * 0.45 * colon], (segs.length * PER + i) * 3);
      for (let i = 0; i < BN; i++) halo.col.set([blueC.r * 0.2 * blue, blueC.g * 0.2 * blue, blueC.b * 0.2 * blue], (segs.length * PER + 2 + i) * 3);
      halo.flush();
    },
  }, 0.813 / 2.36, MIDDLE, true);
}

/**
 * Moving-letter news sign, the Times Square zipper: a band of lamps round the corner of a building. Inside, a holder
 * of metal letters rides along a track under a row of brushes, one brush to each lamp of a column. Where metal
 * touches a brush the lamp outside lights, so the lit pattern travels with the letters. The building is opened at
 * the back to show the track.
 */
export function newsZipper(): Built {
  const root = G.group(), house = G.group();
  // In metres. The band on the Times Tower was five feet high and twelve lamps, so that they stood 127 mm apart. This is the end of it at one
  // corner: 24 columns of 368 feet, and 8 round the corner
  const ROWS = 12, P = 1.524 / 12, colsA = 24, colsB = 8, COLS = colsA + colsB, WA = colsA * P, WB = colsB * P, D = 0.12, LOW = 0.34, BY = LOW + 0.13 + (ROWS / 2) * P, CX = WA / 2 - D;
  const stone = M.plastic(0xc9c2b2, 0.85), trim = M.plastic(0xb3ab98, 0.8), dark = M.dark(), black = M.black(), iron = M.steel(1);
  // cut out of the building with the stone it was set in: a ledge under it, a cornice over it, and a strip of the wall
  const top = BY + (ROWS / 2) * P, foot = BY - (ROWS / 2) * P;
  for (const [y, h] of [[foot - 0.09, 0.14], [top + 0.09, 0.14]]) house.add(G.box(WA + 0.02, h, D, stone, [CX + D - WA / 2 - 0.01, y, -D / 2], 0.004), G.box(D, h, WB - D, stone, [CX + D / 2, y, -D - (WB - D) / 2], 0.004));
  for (const y of [foot - 0.045, top + 0.045]) house.add(G.box(WA + 0.12, 0.06, 0.09, trim, [CX + D - WA / 2 + 0.05, y, 0.045], 0.006), G.box(0.09, 0.06, WB, trim, [CX + D + 0.045, y, -WB / 2], 0.006));
  // A dark lamp bed wraps the corner. Without it the transparent lamps add
  // their light to brightly lit masonry and the moving letters wash out.
  house.add(G.box(WA, ROWS * P, 0.01, black, [CX + D - WA / 2 + 0.005, BY, 0.005], 0), G.box(0.01, ROWS * P, WB, black, [CX + D + 0.005, BY, -WB / 2], 0));
  // sheet iron behind it, on a frame of angle iron that stands on the plinth
  house.add(G.box(WA - D, ROWS * P, 0.01, dark, [CX - (WA - D) / 2, BY, -0.03], 0), G.box(0.01, ROWS * P, WB - 0.03, dark, [CX + D - 0.03, BY, -(WB + 0.03) / 2], 0));
  for (const x of [CX + D - WA + 0.03, CX - WA / 2, CX + 0.02]) house.add(G.box(0.05, top + 0.1, 0.05, iron, [x, (top + 0.1) / 2, -D - 0.03], 0), G.box(0.12, 0.012, 0.12, iron, [x, 0.006, -D - 0.03], 0));
  house.add(G.box(0.05, top + 0.1, 0.05, iron, [CX + D / 2, (top + 0.1) / 2, -WB + 0.03], 0), G.box(0.12, 0.012, 0.12, iron, [CX + D / 2, 0.006, -WB + 0.03], 0));
  for (const y of [0.12, foot - 0.02, top + 0.02]) house.add(G.box(WA - 0.06, 0.04, 0.04, iron, [CX + D - WA / 2, y, -D - 0.03], 0), G.box(0.04, 0.04, WB - 0.1, iron, [CX + D / 2, y, -WB / 2 - 0.02], 0));
  root.add(fused(house));
  // where each lamp goes, column by column round the corner, and the lamps themselves in their sockets
  const at: V3[] = [];
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
    const y = BY + (ROWS / 2 - 0.5 - r) * P;
    at.push(c < colsA ? [CX + D - (colsA - c - 0.5) * P, y, 0.075] : [CX + 0.075 + D, y, -(c - colsA + 0.5) * P]);
  }
  const N = at.length;
  const sockets = new Swarm(new THREE.CylinderGeometry(0.021, 0.024, 0.05, 10), black, N);
  // an ordinary bulb, 60 mm across
  const light = lamps(new THREE.SphereGeometry(0.03, 14, 10), N);
  at.forEach(([x, y, z], i) => {
    const side = i < colsA * ROWS;
    if (side) sockets.mesh.setMatrixAt(i, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(x, y, z - 0.045));
    else sockets.mesh.setMatrixAt(i, new THREE.Matrix4().makeRotationZ(-Math.PI / 2).setPosition(x - 0.045, y, z));
    light.put(i, x, y, z);
  });
  sockets.done(); light.done();
  sockets.mesh.userData.noShadow = true;
  root.add(sockets.mesh, light.mesh);
  const bloom = glows(N, 0.15);
  at.forEach((p, i) => bloom.pos.set(p, i * 3));
  bloom.flush(true);
  root.add(bloom.points);
  // inside, behind the long face: the track, a row of brushes over it, and the holder of metal letters riding along
  const FA = 2, FX = CX - 0.35, TY = 0.62, TZ = -0.62, BX0 = FX - FA / 2, BCOLS = COLS, pitch = 0.025, HALF = (BCOLS * pitch) / 2;
  const brushX = (c: number) => BX0 + (c - BCOLS / 2 + 0.5) * pitch;
  root.add(G.box(FA - 0.1, 0.05, 0.3, dark, [FX - FA / 2, TY - 0.06, TZ], 0.006));
  for (const sz of [-1, 1]) root.add(G.box(FA - 0.1, 0.031, 0.02, M.steel(0), [FX - FA / 2, TY - 0.0195, TZ + sz * 0.124], 0));
  // two frames carry the bed: a leg each side, a foot across and a rail between
  const leg = M.steel(1), stand: THREE.BufferGeometry[] = [];
  for (const x of [FX - FA + 0.2, FX - 0.2]) { for (const q of [-1, 1]) stand.push(new THREE.BoxGeometry(0.04, TY - 0.08, 0.04).translate(x, (TY - 0.08) / 2, TZ + q * 0.12)); stand.push(new THREE.BoxGeometry(0.05, 0.03, 0.42).translate(x, 0.015, TZ)); }
  stand.push(new THREE.BoxGeometry(FA - 0.44, 0.03, 0.03).translate(FX - FA / 2, 0.18, TZ + 0.12));
  // The strip runs over a roller at each end and back under the bed. A motor on the foot rail turns one of them by a belt.
  for (const x of [FX - FA + 0.07, FX - 0.07]) stand.push(new THREE.CylinderGeometry(0.055, 0.055, 0.27, 18).rotateX(Math.PI / 2).translate(x, TY - 0.052, TZ), new THREE.CylinderGeometry(0.012, 0.012, 0.34, 8).rotateX(Math.PI / 2).translate(x, TY - 0.052, TZ),
    ...[-1, 1].map((q) => new THREE.BoxGeometry(0.16, 0.03, 0.012).translate(x + (x > FX - 1 ? -0.05 : 0.05), TY - 0.052, TZ + q * 0.158)));
  root.add(new THREE.Mesh(G.merge(stand), leg), new THREE.Mesh(G.merge([new THREE.BoxGeometry(FA - 0.14, 0.006, 0.24).translate(FX - FA / 2, TY - 0.11, TZ), new THREE.CylinderGeometry(0.07, 0.07, 0.2, 16).rotateX(Math.PI / 2).translate(FX - 0.36, 0.265, TZ + 0.06), new THREE.BoxGeometry(0.16, 0.03, 0.2).translate(FX - 0.36, 0.195, TZ + 0.06),
    new THREE.CylinderGeometry(0.04, 0.04, 0.02, 14).rotateX(Math.PI / 2).translate(FX - 0.36, 0.265, TZ + 0.17), new THREE.CylinderGeometry(0.04, 0.04, 0.02, 14).rotateX(Math.PI / 2).translate(FX - 0.07, TY - 0.052, TZ + 0.17),
    ...[-1, 1].map((q) => new THREE.BoxGeometry(0.42, 0.008, 0.016).translate(0, q * 0.04, 0).rotateZ(Math.atan2(0.303, 0.29)).translate(FX - 0.215, 0.4165, TZ + 0.17))]), black));
  // the brush block: one brush to each lamp of the band, and the cables up to it
  root.add(G.box(BCOLS * pitch + 0.03, 0.06, 0.3, M.enamel(0x2f3a42), [BX0, TY + 0.24, TZ], 0.008));
  // The brush comb straddles the moving carrier on two end brackets.
  const bridge = [-1, 1].flatMap(sign => [
    new THREE.BoxGeometry(0.024, 0.315, 0.018).translate(BX0 + sign * (HALF + 0.03), TY + 0.08, TZ - 0.148),
    new THREE.BoxGeometry(0.024, 0.02, 0.082).translate(BX0 + sign * (HALF + 0.03), TY - 0.06, TZ - 0.128),
  ]);
  // the grommets in the stand that the leads of the lamps and of the motor come up through
  const rings = [[FX - 1.84, -0.22], [FX - 0.565, TZ - 0.035]].map(([x, z]) => grommet(0.012, 0, 0, 0).geometry.translate(x, 0, z));
  root.add(new THREE.Mesh(G.merge([...bridge, ...rings]), M.steel(1)));
  const brushes = new Swarm(G.merge([
    new THREE.BoxGeometry(0.006, 0.174, 0.006).translate(0, 0.023, 0),
    new THREE.BoxGeometry(0.013, 0.008, 0.009).translate(0, -0.068, 0),
  ]), M.copper(), BCOLS * ROWS);
  for (let c = 0; c < BCOLS; c++) for (let r = 0; r < ROWS; r++) brushes.put(c * ROWS + r, brushX(c), TY + 0.1, TZ + (r - ROWS / 2 + 0.5) * 0.02);
  brushes.done(); brushes.mesh.userData.noShadow = true;
  root.add(brushes.mesh, new THREE.Mesh(G.merge([
    // four thick bundles, one wire to a lamp, from the block to the boxes behind the lamp bed, and the supply from the street
    ...[-0.3, -0.1, 0.1, 0.3].flatMap((o) => [G.wire([[BX0 + o, TY + 0.26, TZ], [BX0 + o, TY + 0.4, TZ + 0.02], [BX0 + o * 2.2, TY + 0.62, -0.4], [BX0 + o * 3.4, BY + 0.02, -0.2]], 0.024, black, false, 5).geometry, new THREE.BoxGeometry(0.5, 0.3, 0.1).translate(BX0 + o * 3.4, BY + 0.1, -0.12).toNonIndexed()]),
    new THREE.BoxGeometry(0.08, 0.3, 0.5).translate(CX + D - 0.09, BY + 0.1, -WB / 2 - 0.1).toNonIndexed(), G.wire([[BX0 + 1.02, BY + 0.1, -0.16], [CX - 0.05, BY + 0.1, -0.2], [CX + D - 0.12, BY + 0.1, -0.35]], 0.024, black, false, 5).geometry,
    // current for the lamps: from the street to a switch box on the wall, on to the lamps, and by a second lead to the metal under the letters
    new THREE.BoxGeometry(0.2, 0.26, 0.09).translate(FX - 1.78, 0.62, -0.165).toNonIndexed(),
    G.wire([[FX - 1.78, 0.74, -0.17], [FX - 1.78, 0.9, -0.17], [FX - 1.74, 1.05, -0.17], [FX - 1.62, BY - 0.12, -0.16]], 0.014, black, false, 4).geometry,
    G.wire([[FX - 1.7, 0.5, -0.17], [FX - 1.7, 0.42, -0.2], [FX - 1.7, 0.42, TZ + 0.1], [FX - 1.7, TY - 0.08, TZ + 0.1]], 0.012, black, false, 4).geometry,
    G.wire([[FX - 1.84, 0.5, -0.17], [FX - 1.84, 0.2, -0.18], [FX - 1.84, 0.08, -0.22], [FX - 1.84, 0, -0.22]], 0.012, black, false, 4).geometry,
    G.wire([[FX - 0.44, 0.27, TZ + 0.05], [FX - 0.5, 0.2, TZ + 0.02], [FX - 0.56, 0.08, TZ - 0.03], [FX - 0.565, 0, TZ - 0.035]], 0.011, black, false, 5).geometry,
  ]), M.rubber()));
  // the letters: little raised blocks of metal on a Bakelite strip, one block where a lamp is to light
  // Allow one extra column at each end as the carrier crosses a pitch.
  const firstColumn = Math.floor((FX - FA + 0.08 - brushX(0)) / pitch);
  const last = Math.ceil((FX - 0.08 - brushX(0)) / pitch) + 1;
  const MAXL = (last - firstColumn + 1) * ROWS;
  // it is an endless belt, and goes round the roller at either end
  const strip = new THREE.Mesh(G.merge([new THREE.BoxGeometry(FA - 0.14, 0.012, 0.26).translate(FX - FA / 2, TY + 0.002, TZ), ...[-1, 1].map((q) => new THREE.CylinderGeometry(0.0595, 0.0595, 0.26, 12, 1, true, q > 0 ? 0 : Math.PI, Math.PI).rotateX(-Math.PI / 2).translate(FX - FA / 2 + q * (FA / 2 - 0.07), TY - 0.052, TZ))]), M.plastic(0x3b2418, 0.4));
  root.add(strip);
  const metal = new Swarm(new THREE.BoxGeometry(0.022, 0.02, 0.016), M.steel(0), MAXL);
  metal.mesh.userData.noShadow = true;
  root.add(metal.mesh);

  // The message: the time and a mark between, in letters seven lamps wide and twelve high, as the sign had them. Each
  // figure is a row of strokes, given as boxes of lamps: from column and row, to column and row.
  const T = [1, 0, 5, 1], M2 = [1, 5, 5, 6], B2 = [1, 10, 5, 11], UL = [0, 1, 1, 5], UR = [5, 1, 6, 5], LL = [0, 6, 1, 10], LR = [5, 6, 6, 10];
  const FIGURES: Record<string, number[][]> = {
    '0': [T, UL, UR, LL, LR, B2], '1': [[3, 0, 4, 11], [2, 1, 2, 2], [1, 10, 6, 11]], '2': [T, UR, M2, LL, [0, 10, 6, 11]], '3': [T, UR, [2, 5, 5, 6], LR, B2], '4': [[0, 0, 1, 6], [0, 6, 6, 7], [4, 3, 5, 11]],
    '5': [[0, 0, 6, 1], UL, M2, LR, B2], '6': [T, UL, M2, LL, LR, B2], '7': [[0, 0, 6, 1], [5, 1, 6, 4], [4, 4, 5, 7], [3, 7, 4, 11]], '8': [T, UL, UR, M2, LL, LR, B2], '9': [T, UL, UR, M2, LR, B2],
    ':': [[0, 3, 1, 4], [0, 8, 1, 9]], '•': [[1, 4, 4, 7], [2, 3, 3, 8], [0, 5, 5, 6]],
  };
  const WIDE: Record<string, number> = { ':': 2, '•': 6, ' ': 4 };
  let message: boolean[][] = [], shown = '';
  const compose = (text: string) => {
    message = [];
    for (const ch of text) {
      const w = WIDE[ch] ?? 7, boxes = FIGURES[ch] ?? [];
      for (let x = 0; x < w; x++) message.push(Array.from({ length: ROWS }, (_, y) => boxes.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1)));
      for (let x = 0; x < 2; x++) message.push(Array.from({ length: ROWS }, () => false));
    }
  };
  let lastColumn = -1;
  const SPEED = 9;
  return realSize({
    root, inDark: 'glows', glow: 0xffc26a, view: [-24, 6],
    views: {
      brushes: { at: [BX0 + 0.5, 1.0, -1.75], to: [BX0, TY + 0.1, TZ], fov: 34, play: 0.15 },
    },
    update: (env) => {
      const n = now();
      if (n.hhmm !== shown) { lastColumn = -1; shown = n.hhmm; compose(`${n.hhmm}  •  `); }
      // it starts a little way in, so that the still picture of the piece shows the whole time
      const L = message.length, off = (env.t + 5.2) * SPEED;
      // the words come round the corner and run along the long face, so that they read from left to right
      // The strip moves continuously but the lamps switch only at the next brush.
      if (Math.floor(off) !== lastColumn) {
        lastColumn = Math.floor(off);
        for (let c = 0; c < COLS; c++) {
          const col = message[(lastColumn + c) % L];
          for (let r = 0; r < ROWS; r++) {
            const v = col[r] ? 1 : 0.035, i = c * ROWS + r;
            light.tint(i, v, v * 0.78, v * 0.45);
            bloom.col[3 * i] = v * 0.9; bloom.col[3 * i + 1] = v * 0.62; bloom.col[3 * i + 2] = v * 0.28;
          }
        }
        if (light.mesh.instanceColor) light.mesh.instanceColor.needsUpdate = true;
        bloom.flush();
      }
      // on the track the letters ride towards the brushes at the same pace
      let k = 0;
      // Centre the type under each shoe halfway through its lamp interval.
      // At the transition the shoe spans the narrow gap to the next letter.
      const frac = off - lastColumn;
      for (let j = firstColumn; j <= last; j++) {
        const col = message[((lastColumn + j) % L + L) % L];
        const x = brushX(j) + (0.5 - frac) * pitch;
        if (x < FX - FA + 0.08 || x > FX - 0.08) continue;
        for (let r = 0; r < ROWS; r++) if (col[r]) metal.put(k++, x, TY + 0.018, TZ + (r - ROWS / 2 + 0.5) * 0.02);
      }
      metal.mesh.count = k;
      metal.done();
    },
  }, 1, plinthOf('news-zipper'));
}
