import { G, M, NOISE, Swarm, halo, screen, THREE, type Built, type V3 } from '../kit';
import { words } from '../../words';
import { plainLights, roomLit, type Bake, type Block } from '../roomlight';
import { walkIn } from '../scale';
import { chamber } from '../walk/chamber';
import { ROOMS } from '../walk/plan';
import { fused } from './h3';
import { fuse } from '../craft';

/** 0 below 0, 1 above 1, and an eased step between. */
const ease = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
/** A plain turned rod, for what is looked at from an arm's length. */
const stub = (r: number, h: number, mat: THREE.Material, p: V3, seg = 12, rTop = r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, r, h, seg), mat); m.position.set(...p); return m; };

type Ctx = CanvasRenderingContext2D;
/** Cut holes through what has been drawn: the piercing through which the lamp draws bright lines inside a shadow. */
const pierce = (c: Ctx, cut: () => void) => { c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.strokeStyle = '#000'; cut(); c.restore(); };
/** Paint on the hide and nowhere else. */
const onHide = (c: Ctx, paint: () => void) => { c.save(); c.globalCompositeOperation = 'source-atop'; paint(); c.restore(); };
const dot = (c: Ctx, x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
/** A pointed oval, as a punch leaves it: at (x, y), `l` long and `w` wide, lying along angle `a`. */
const slit = (c: Ctx, x: number, y: number, l: number, w: number, a: number) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-l / 2, 0); c.quadraticCurveTo(0, -w, l / 2, 0); c.quadraticCurveTo(0, w, -l / 2, 0); c.fill(); c.restore(); };

/** A tree, 400 by 736: trunk, three boughs and a crown of leaves. Its foot is at the middle of the lower edge. */
function drawTree(c: Ctx): void {
  c.fillStyle = c.strokeStyle = '#573720'; c.lineCap = 'round';
  c.beginPath(); c.moveTo(183, 736); c.bezierCurveTo(189, 610, 176, 520, 189, 410); c.lineTo(213, 410); c.bezierCurveTo(205, 520, 217, 610, 219, 736); c.closePath(); c.fill();
  c.lineWidth = 15; for (const [x, y] of [[112, 300], [200, 236], [290, 308]]) { c.beginPath(); c.moveTo(200, 430); c.quadraticCurveTo(200, 356, x, y); c.stroke(); }
  const lobes = [[200, 150, 92], [112, 215, 78], [290, 222, 80], [150, 300, 70], [252, 305, 72], [200, 250, 88], [72, 298, 46], [330, 304, 46]];
  c.fillStyle = '#2c5a34'; for (const [x, y, r] of lobes) dot(c, x, y, r);
  onHide(c, () => {
    c.strokeStyle = '#173c22'; c.lineWidth = 5; for (const [x, y, r] of lobes) { c.beginPath(); c.arc(x, y, r - 4, 0, 7); c.stroke(); }
    c.fillStyle = '#d6a428'; for (const [x, y, r] of lobes) for (let k = 0; k < 9; k++) dot(c, x + Math.cos(k * 0.7 + x) * r * 0.78, y + Math.sin(k * 0.7 + x) * r * 0.78, 4);
    c.fillStyle = '#a3261d'; for (const [x, y] of [[150, 170], [246, 176], [200, 300], [104, 250], [300, 262]]) dot(c, x, y, 9);
    c.strokeStyle = '#d6a428'; c.lineWidth = 3; c.beginPath(); c.moveTo(200, 720); c.lineTo(200, 430); c.stroke();
  });
  pierce(c, () => { for (const [x, y, r] of lobes) for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2 + y; slit(c, x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, r * 0.34, r * 0.1, a); } for (const [x, y] of lobes) dot(c, x, y, 7); });
}

/** A deer without its head, 400 by 352, looking left. It is held by a rod under the belly, at (212, 214). */
function drawDeer(c: Ctx): void {
  c.fillStyle = c.strokeStyle = '#8f4f26'; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.ellipse(212, 150, 108, 50, -0.04, 0, 7); c.fill(); dot(c, 128, 138, 46); dot(c, 296, 142, 56); dot(c, 108, 104, 30);
  c.lineWidth = 15; for (const [x0, x1, x2] of [[136, 128, 120], [164, 170, 178], [286, 304, 292], [314, 334, 326]]) { c.beginPath(); c.moveTo(x0, 176); c.lineTo(x1, 262); c.lineTo(x2, 322); c.stroke(); }
  c.fillStyle = '#2a1a10'; for (const x of [120, 178, 292, 326]) { c.beginPath(); c.ellipse(x - 3, 326, 12, 7, 0, 0, 7); c.fill(); }
  c.fillStyle = '#8f4f26'; c.beginPath(); c.moveTo(338, 118); c.quadraticCurveTo(372, 92, 362, 62); c.quadraticCurveTo(344, 84, 322, 104); c.closePath(); c.fill();
  onHide(c, () => {
    c.fillStyle = '#c98b46'; c.beginPath(); c.ellipse(214, 186, 96, 22, 0, 0, 7); c.fill();
    c.strokeStyle = '#3a1f10'; c.lineWidth = 4; c.beginPath(); c.ellipse(212, 150, 100, 43, -0.04, 0, 7); c.stroke();
    c.fillStyle = '#e2b53c'; for (let k = 0; k < 9; k++) dot(c, 150 + k * 17, 132 + Math.sin(k * 0.9) * 9, 5);
    c.strokeStyle = '#e2b53c'; c.lineWidth = 4; c.beginPath(); c.arc(296, 142, 34, 0, 7); c.stroke();
  });
  pierce(c, () => { for (let k = 0; k < 10; k++) dot(c, 132 + k * 17, 112 + Math.sin(k * 0.5) * 5, 3.6); for (let k = 0; k < 8; k++) slit(c, 296 + Math.cos(k * 0.785) * 20, 142 + Math.sin(k * 0.785) * 20, 17, 5, k * 0.785); dot(c, 296, 142, 5); for (let k = 0; k < 4; k++) slit(c, 160 + k * 24, 160, 22, 5, 1.1); });
}

/** Its head, neck and antlers, 240 by 288. The neck is pinned to the shoulder at (188, 248) and the head is worked by a rod at the jaw. */
function drawHead(c: Ctx): void {
  c.fillStyle = c.strokeStyle = '#8f4f26'; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(214, 250); c.quadraticCurveTo(170, 150, 118, 96); c.lineTo(84, 130); c.quadraticCurveTo(132, 190, 150, 268); c.closePath(); c.fill(); dot(c, 186, 250, 30);
  c.beginPath(); c.ellipse(86, 104, 46, 28, -0.35, 0, 7); c.fill(); c.beginPath(); c.ellipse(48, 124, 24, 15, -0.2, 0, 7); c.fill();
  c.beginPath(); c.moveTo(112, 84); c.quadraticCurveTo(150, 60, 156, 96); c.quadraticCurveTo(134, 100, 112, 84); c.fill();
  c.strokeStyle = '#3a2414'; c.lineWidth = 9;
  for (const [dx, lean] of [[0, 1], [-26, -0.5]]) {
    c.beginPath(); c.moveTo(104 + dx, 80); c.quadraticCurveTo(110 + dx + lean * 12, 44, 126 + dx + lean * 30, 22); c.stroke();
    c.lineWidth = 7; for (const [u, l] of [[0.35, 26], [0.7, 20]]) { const x = 104 + dx + lean * 24 * u + 6 * u, y = 80 - 58 * u; c.beginPath(); c.moveTo(x, y); c.lineTo(x - l * 0.8, y - l * 0.7); c.stroke(); }
    c.lineWidth = 9;
  }
  onHide(c, () => { c.strokeStyle = '#e2b53c'; c.lineWidth = 4; c.beginPath(); c.moveTo(196, 236); c.quadraticCurveTo(160, 156, 112, 110); c.stroke(); c.fillStyle = '#2a1a10'; dot(c, 30, 124, 6); });
  pierce(c, () => { slit(c, 84, 98, 20, 7, -0.3); dot(c, 84, 98, 3); for (let k = 0; k < 4; k++) dot(c, 136 + k * 14, 150 + k * 22, 3.6); slit(c, 46, 132, 22, 3, -0.15); });
}

/** A bird without its wing, 288 by 160, flying to the right. Its rod is at (150, 88). */
function drawBird(c: Ctx): void {
  c.fillStyle = '#7d2a22';
  for (const [x, y] of [[22, 52], [14, 90], [26, 126]]) { c.beginPath(); c.moveTo(104, 76); c.quadraticCurveTo(60, y - 12, x, y); c.quadraticCurveTo(64, y + 14, 106, 98); c.closePath(); c.fill(); }
  c.fillStyle = '#1f4f6b'; c.beginPath(); c.ellipse(150, 88, 60, 29, -0.06, 0, 7); c.fill(); dot(c, 212, 70, 23);
  c.fillStyle = '#d6a428'; c.beginPath(); c.moveTo(230, 60); c.lineTo(266, 74); c.lineTo(230, 84); c.closePath(); c.fill();
  onHide(c, () => { c.strokeStyle = '#d6a428'; c.lineWidth = 4; c.beginPath(); c.ellipse(150, 88, 52, 22, -0.06, 0, 7); c.stroke(); c.fillStyle = '#e9d7a0'; c.beginPath(); c.ellipse(152, 104, 44, 9, -0.06, 0, 7); c.fill(); });
  pierce(c, () => { dot(c, 216, 66, 4.5); for (let k = 0; k < 5; k++) slit(c, 118 + k * 17, 84, 15, 5, -0.9); for (const y of [56, 90, 122]) slit(c, 58, y + (y - 90) * 0.1, 44, 4, (y - 90) * 0.012); });
}

/** Its wing, 160 by 160, hinged at the root, (80, 140), and worked by a rod half way up. */
function drawWing(c: Ctx): void {
  c.fillStyle = '#1f4f6b'; c.beginPath(); c.moveTo(62, 140); c.quadraticCurveTo(20, 96, 24, 34); c.quadraticCurveTo(52, 44, 60, 22); c.quadraticCurveTo(82, 40, 96, 20); c.quadraticCurveTo(110, 44, 134, 36); c.quadraticCurveTo(140, 100, 98, 140); c.closePath(); c.fill();
  onHide(c, () => { c.fillStyle = '#7d2a22'; c.beginPath(); c.ellipse(80, 122, 26, 14, 0, 0, 7); c.fill(); c.strokeStyle = '#d6a428'; c.lineWidth = 3; for (const x of [40, 62, 96, 118]) { c.beginPath(); c.moveTo(80, 126); c.lineTo(x, 50); c.stroke(); } });
  pierce(c, () => { for (const [x, a] of [[51, 1.36], [79, 1.57], [107, 1.78]]) slit(c, x, 70, 52, 5, a); dot(c, 80, 122, 4); });
}

// ---------- the second act: black card, cut the way Lotte Reiniger cut her figures ----------
// Her figures were black cardboard and thin lead, every limb cut separately and joined with wire hinges, laid on
// glass and lit from below (BFI, Sight and Sound 1936). These are new figures in that manner, made to fit the same
// joints as the first act's: none of them is taken from a film of hers.
const CARD = '#121010';
/** A curl that winds in to its centre: the ends of her branches, horns, tails and borders. */
const curl = (c: Ctx, x: number, y: number, r: number, turns: number, start: number, dir = 1) => {
  c.beginPath();
  for (let k = 0; k <= 48; k++) { const u = k / 48, a = start + dir * u * turns * Math.PI * 2, rr = r * (1 - 0.85 * u); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; if (k) c.lineTo(px, py); else c.moveTo(px, py); }
  c.stroke();
};
/** A leaf as her scissors leave it: a teardrop on a stalk. */
const leaf = (c: Ctx, x: number, y: number, l: number, a: number) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.3, -l * 0.32, l * 0.85, -l * 0.18, l, 0); c.bezierCurveTo(l * 0.85, l * 0.18, l * 0.3, l * 0.32, 0, 0); c.fill(); c.restore(); };

/** The tree, as a lace of curling boughs, 400 by 736. */
function laceTree(c: Ctx): void {
  c.fillStyle = c.strokeStyle = CARD; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(178, 736); c.bezierCurveTo(196, 640, 160, 560, 186, 440); c.lineTo(214, 440); c.bezierCurveTo(196, 560, 232, 640, 224, 736); c.closePath(); c.fill();
  const boughs: [number, number, number, number, number][] = [[200, 452, 70, 250, -1], [200, 452, 330, 240, 1], [200, 440, 120, 120, -1], [200, 440, 290, 110, 1], [200, 430, 205, 70, 1], [196, 520, 40, 400, -1], [204, 520, 360, 392, 1]];
  for (const [x0, y0, x1, y1, d] of boughs) {
    c.lineWidth = 11; c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(x0 + (x1 - x0) * 0.2, y0 - 90, x1 - d * 60, y1 + 60, x1, y1); c.stroke();
    c.lineWidth = 7; curl(c, x1 + d * 18, y1 - 4, 22, 1.25, d > 0 ? Math.PI : 0, d);
    for (let k = 0; k < 9; k++) { const u = 0.3 + k * 0.08, bx = x0 + (x1 - x0) * u, by = y0 + (y1 - y0) * u - 70 * Math.sin(Math.PI * u); leaf(c, bx, by, 30, -Math.PI / 2 + d * (0.5 + 0.25 * Math.sin(k * 1.7)) + (k % 2 ? 0.9 : -0.9)); }
  }
  c.lineWidth = 6; for (const [x, y, r, d] of [[120, 60, 26, 1], [280, 54, 26, -1], [200, 26, 20, 1], [56, 170, 22, -1], [344, 160, 22, 1]]) curl(c, x, y, r, 1.1, 0, d);
  c.lineWidth = 9; c.beginPath(); c.moveTo(150, 736); c.quadraticCurveTo(110, 700, 60, 720); c.moveTo(250, 736); c.quadraticCurveTo(300, 704, 350, 724); c.stroke();
  pierce(c, () => { for (let k = 0; k < 7; k++) slit(c, 200 + Math.sin(k) * 4, 690 - k * 34, 18, 5, Math.PI / 2); });
}

/** The deer's body on fine legs, 400 by 352, its rod at (212, 214). */
function laceDeer(c: Ctx): void {
  c.fillStyle = c.strokeStyle = CARD; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(100, 120); c.bezierCurveTo(150, 92, 270, 96, 318, 118); c.bezierCurveTo(352, 134, 346, 186, 308, 190); c.bezierCurveTo(250, 196, 170, 196, 120, 186); c.bezierCurveTo(84, 176, 78, 134, 100, 120); c.fill();
  c.lineWidth = 9; for (const [x0, k, x2] of [[128, -1, 112], [158, 1, 170], [292, -1, 280], [318, 1, 334]]) { c.beginPath(); c.moveTo(x0, 178); c.quadraticCurveTo(x0 + k * 10, 250, x2, 290); c.lineTo(x2 + k * 2, 330); c.stroke(); c.beginPath(); c.moveTo(x2 - 7, 336); c.lineTo(x2 + 9, 336); c.lineTo(x2 + 2, 322); c.closePath(); c.fill(); }
  c.lineWidth = 6; curl(c, 352, 108, 18, 1.2, Math.PI, -1);
  pierce(c, () => { for (let k = 0; k < 11; k++) dot(c, 132 + k * 17, 130 + Math.sin(k * 0.6) * 6, 4); for (let k = 0; k < 6; k++) slit(c, 160 + k * 26, 164, 20, 5, 0.4); c.lineWidth = 3; curl(c, 300, 150, 18, 1.4, 0, 1); });
}

/** The neck, head and branching curled antlers, 240 by 288, pinned at (188, 248). */
function laceHead(c: Ctx): void {
  c.fillStyle = c.strokeStyle = CARD; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(212, 252); c.quadraticCurveTo(168, 160, 116, 104); c.lineTo(92, 128); c.quadraticCurveTo(136, 196, 152, 270); c.closePath(); c.fill(); dot(c, 186, 250, 28);
  c.beginPath(); c.moveTo(120, 92); c.bezierCurveTo(100, 84, 60, 104, 30, 126); c.quadraticCurveTo(52, 138, 92, 130); c.quadraticCurveTo(118, 122, 124, 106); c.fill();
  c.beginPath(); c.moveTo(118, 88); c.quadraticCurveTo(150, 66, 160, 94); c.quadraticCurveTo(138, 98, 118, 88); c.fill();
  for (const [dx, lean] of [[0, 1], [-24, -0.6]]) {
    c.lineWidth = 7; c.beginPath(); c.moveTo(108 + dx, 84); c.bezierCurveTo(108 + dx, 50, 120 + dx + lean * 30, 34, 132 + dx + lean * 44, 14); c.stroke();
    c.lineWidth = 5; for (const u of [0.3, 0.6]) { const x = 110 + dx + lean * 30 * u, y = 82 - 60 * u; curl(c, x - 14, y - 12, 12, 1.1, 0, -1); }
    curl(c, 132 + dx + lean * 44 + 8, 16, 10, 1, Math.PI, 1);
  }
  pierce(c, () => { dot(c, 80, 106, 5); c.lineWidth = 2.5; c.beginPath(); c.arc(80, 106, 9, -2.4, 0.6); c.stroke(); for (let k = 0; k < 5; k++) dot(c, 142 + k * 11, 150 + k * 22, 3.4); });
}

/** A bird with three curling tail plumes, 288 by 160, its rod at (150, 88). */
function laceBird(c: Ctx): void {
  c.fillStyle = c.strokeStyle = CARD; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = 6; for (const [y, d] of [[48, -1], [90, 1], [130, 1]]) { c.beginPath(); c.moveTo(106, 86); c.bezierCurveTo(70, y - 20, 50, y + 10, 26, y); c.stroke(); curl(c, 26 + 4, y - d * 12, 12, 1.2, d > 0 ? -Math.PI / 2 : Math.PI / 2, d); }
  c.beginPath(); c.moveTo(96, 92); c.bezierCurveTo(118, 58, 186, 54, 210, 74); c.bezierCurveTo(222, 86, 210, 112, 176, 114); c.bezierCurveTo(140, 116, 108, 108, 96, 92); c.fill(); dot(c, 214, 66, 20);
  c.beginPath(); c.moveTo(230, 58); c.quadraticCurveTo(254, 62, 272, 76); c.quadraticCurveTo(250, 74, 230, 74); c.closePath(); c.fill();
  c.lineWidth = 3; c.beginPath(); c.moveTo(208, 48); c.quadraticCurveTo(214, 26, 230, 22); c.stroke(); curl(c, 236, 26, 7, 1, Math.PI, 1);
  pierce(c, () => { dot(c, 218, 62, 4); for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(124 + k * 14, 92, 6, 0, Math.PI); c.fill(); } });
}

/** The wing, scalloped and slit like feathers, 160 by 160, hinged at (80, 140). */
function laceWing(c: Ctx): void {
  c.fillStyle = CARD;
  c.beginPath(); c.moveTo(64, 142); c.quadraticCurveTo(22, 100, 20, 30);
  for (let k = 0; k < 5; k++) { const x0 = 20 + k * 24; c.quadraticCurveTo(x0 + 12, 12 + (k % 2) * 6, x0 + 24, 30 - k * 0.5); }
  c.quadraticCurveTo(142, 100, 96, 142); c.closePath(); c.fill();
  pierce(c, () => { for (const [x, a] of [[44, 1.3], [62, 1.45], [80, 1.57], [98, 1.69], [116, 1.84]]) slit(c, x, 70, 50, 4, a); dot(c, 80, 124, 4); });
}

/** The title card the second act opens on, as the films of the 1920s did: a border of curls, words of remembrance, her name and her years. */
function titleCard(c: Ctx, w: number, h: number): void {
  c.clearRect(0, 0, w, h); c.fillStyle = c.strokeStyle = '#000'; c.lineCap = 'round';
  // the frame: everything outside a rounded window is card, and curls grow in from its corners
  c.beginPath(); c.rect(0, 0, w, h); c.roundRect(70, 50, w - 140, h - 100, 60); c.fill('evenodd');
  c.lineWidth = 7; for (const [x, y, d] of [[110, 92, 1], [w - 110, 92, -1], [110, h - 92, -1], [w - 110, h - 92, 1]]) { curl(c, x, y, 34, 1.3, 0, d); curl(c, x + d * 70, y, 18, 1.1, Math.PI, -d); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  // in memory, not a credit: the words say so, and the years are her life, not a date for this piece
  const face = '"Sofia Sans Variable", "Sofia Sans", Georgia, serif';
  c.font = `400 50px ${face}`; c.fillText(words.homage ?? 'In memory of', w / 2, h / 2 - 104);
  c.font = `700 96px ${face}`; c.fillText('Lotte Reiniger', w / 2, h / 2 - 22);
  c.font = `400 54px ${face}`; c.fillText('1899\u20131981', w / 2, h / 2 + 70);
  c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2 - 230, h / 2 + 22); c.lineTo(w / 2 - 70, h / 2 + 22); c.moveTo(w / 2 + 70, h / 2 + 22); c.lineTo(w / 2 + 230, h / 2 + 22); c.stroke();
  curl(c, w / 2 - 248, h / 2 + 10, 12, 1, 0, -1); curl(c, w / 2 + 248, h / 2 + 10, 12, 1, Math.PI, 1);
}

/** The platform the play stands on: how high, and how far it goes to each side, to the back and to the front. */
const PH = 0.3, PX = 2.05, PB = -1.75, PF = 0.3;

/**
 * Shadow play: a cloth in a frame, an oil lamp behind it, and flat figures on rods between the two. The cloth works
 * its shadows out from where the flame and the figures are, so they grow, soften and tremble as real ones do.
 *
 * In the hall it has a room, at the size of the real thing: a cloth as wide as those of Java often are, the puppeteer cross-legged
 * under the lamp, the figures that wait stuck in the banana trunk at both sides, the chest they came out of and a gong. The
 * one flame lights all of it (roomlight.ts). docs/references/shadow-play.md
 */
export function shadowPlay(): Built {
  const root = G.group();
  const few = matchMedia('(pointer: coarse)').matches;
  // everything of the play stands on the platform
  const stand = G.group(); stand.position.y = PH; root.add(stand);
  const SW = 3.3, SH = 1.36, SY = 0.98, HEM = 0.07, CH = SH - 2 * HEM;   // the cloth: wide, high, the height of its middle, and the lit part between its hems
  const L = 0.66, FY = 1.22, DECK = 0.3, FLAME = 0.026, TALL = 0.075;    // the flame: how far behind the cloth, how high, how wide it is and how tall. The top of the trunk the rods are stuck in
  const teak = M.wood(0x6d4a2b, 1), rail = M.wood(0x6d4a2b, 0), sill = M.wood(0x6d4a2b, 2), horn = M.plastic(0x2a2018, 0.45), bronze = M.plastic(0xa87b3c, 0.28);

  // the platform, planked, and a mat on it for the puppeteer
  root.add(G.box(2 * PX, PH - 0.05, PF - PB, M.wood(0x3f2a18, 0), [0, (PH - 0.05) / 2, (PF + PB) / 2], 0));
  for (let i = 0; i < 14; i++) root.add(G.box((2 * PX + 0.06) / 14 - 0.006, 0.05, PF - PB + 0.06, sill, [-PX - 0.03 + (i + 0.5) * (2 * PX + 0.06) / 14, PH - 0.025, (PF + PB) / 2], 0));
  const rug = G.box(1.5, 0.012, 1.0, M.cloth(0x9a7f4e), [0, PH + 0.006, -0.95], 0); rug.userData.noShadow = true; root.add(rug);
  // the frame: two posts on feet, two rails, and the arm the lamp hangs from, strapped to the top rail
  const frame = G.group(), HIGH = SY + SH / 2;
  for (const sx of [-1, 1]) frame.add(G.box(0.07, HIGH + 0.16, 0.07, teak, [sx * (SW / 2 + 0.05), (HIGH + 0.16) / 2, 0], 0.006), G.box(0.09, 0.06, 0.8, sill, [sx * (SW / 2 + 0.05), 0.03, -0.12], 0.006), stub(0.05, 0.05, teak, [sx * (SW / 2 + 0.05), HIGH + 0.18, 0], 10), G.sph(0.05, teak, [sx * (SW / 2 + 0.05), HIGH + 0.23, 0], 12));
  frame.add(G.box(SW + 0.3, 0.06, 0.06, rail, [0, HIGH + 0.03, 0], 0.006), G.box(SW + 0.06, 0.05, 0.05, rail, [0, SY - SH / 2 - 0.025, 0], 0));
  frame.add(G.box(0.05, 0.05, 0.86, sill, [0, HIGH + 0.085, -0.36], 0), G.box(0.066, 0.058, 0.03, horn, [0, HIGH + 0.06, 0.0], 0));
  // Loops lace both hems to the rails without crossing the picture.
  const ties = new Swarm(new THREE.TorusGeometry(0.036, 0.003, 3, 8).scale(1, 1.35, 1).rotateY(Math.PI / 2), M.cloth(0xdbbd8a), 48);
  for (let k = 0; k < 48; k++) ties.put(k, ((k % 24) - 11.5) * SW / 24, SY + (k < 24 ? -1 : 1) * (SH / 2 + 0.004), 0);
  ties.done(); ties.mesh.userData.noShadow = true; frame.add(ties.mesh);
  // two trunks of a banana plant, one on the other. The figures' rods are stuck in them, those that wait and those that play
  const trunk = M.plastic(0x7d8a4a, 0.7), pith = M.plastic(0xd8d3ae, 0.8);
  for (const [r, y, z] of [[0.095, 0.095, -0.19], [0.1, DECK - 0.1, -0.085]] as V3[]) { frame.add(stub(r, SW + 0.02, trunk, [0, y, z], 18, r * 0.94).rotateZ(Math.PI / 2)); for (const sx of [-1, 1]) frame.add(stub(r * 0.9, 0.012, pith, [sx * (SW / 2 + 0.014), y, z], 18).rotateZ(Math.PI / 2)); }
  frame.add(G.rod([-0.52, DECK - 0.06, -0.035], [-0.52, 0.8, -0.035], 0.005, horn, 6));
  stand.add(fused(frame));

  // the figures: one hide for all of them, cut, pierced and painted, and beside it the plain strip that stands for a rod
  const SIDE = 1024, DENS = 900, N = 9, art = screen(SIDE, SIDE);
  art.ctx.clearRect(0, 0, SIDE, SIDE); art.ctx.fillStyle = '#2a2018'; art.ctx.fillRect(917, 896, 22, 64);
  const uAt = Array.from({ length: N }, () => new THREE.Vector4()), uBox = Array.from({ length: N }, () => new THREE.Vector4()), uCell = Array.from({ length: N }, () => new THREE.Vector4());
  const hide = new THREE.MeshStandardMaterial({ map: art.tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55 });
  const made: THREE.Mesh[] = [], boxes: number[][] = [];
  const keep = (mesh: THREE.Mesh, box: number[], cell: number[]) => { if (mesh.material === horn) mesh.userData.noShadow = true; const i = made.push(mesh) - 1; boxes.push(box); uCell[i].set(cell[0] / SIDE, 1 - (cell[1] + cell[3]) / SIDE, cell[2] / SIDE, cell[3] / SIDE); stand.add(mesh); return i; };
  /** A flat figure or one jointed part of one: its corner of the hide, where in that corner it is held, and what is drawn there. */
  const figure = (x: number, y: number, w: number, h: number, px: number, py: number, draw: (c: Ctx) => void) => {
    art.ctx.save(); art.ctx.translate(x, y); draw(art.ctx); art.ctx.restore();
    const mw = w / DENS, mh = h / DENS, geo = new THREE.PlaneGeometry(mw, mh).translate((0.5 - px / w) * mw, (py / h - 0.5) * mh, 0), uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (x + uv.getX(i) * w) / SIDE, 1 - (y + (1 - uv.getY(i)) * h) / SIDE);
    return keep(new THREE.Mesh(geo, hide), [-px / DENS, -(h - py) / DENS, mw, mh], [x, y, w, h]);
  };
  /** A rod that hangs from where it is fixed. Its shadow is worked out over three times its width, which is how a thin rod fades as it leaves the cloth. */
  const stick = (len: number) => keep(new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, len, 6).translate(0, -len / 2, 0), horn), [-0.012, -len, 0.024, len], [896, 896, 64, 64]);
  const TREE = figure(0, 0, 400, 736, 200, 736, drawTree), DEER = figure(400, 0, 400, 352, 212, 214, drawDeer), HEAD = figure(400, 352, 240, 288, 188, 248, drawHead);
  const BIRD = figure(640, 352, 288, 160, 150, 88, drawBird), WING = figure(640, 512, 160, 160, 80, 140, drawWing);
  const DEER_ROD = stick(0.42), HEAD_ROD = stick(0.44), BIRD_ROD = stick(0.52), WING_ROD = stick(0.6);
  art.tex.needsUpdate = true;
  // the second act's card figures, each in the same corner of a second sheet, so that they take the first act's joints
  const card = screen(SIDE, SIDE), cut = card.ctx;
  cut.clearRect(0, 0, SIDE, SIDE); cut.fillStyle = '#2a2018'; cut.fillRect(917, 896, 22, 64);
  for (const [x, y, draw] of [[0, 0, laceTree], [400, 0, laceDeer], [400, 352, laceHead], [640, 352, laceBird], [640, 512, laceWing]] as [number, number, (c: Ctx) => void][]) { cut.save(); cut.translate(x, y); draw(cut); cut.restore(); }
  card.tex.needsUpdate = true;
  const title = screen(1024, 560); titleCard(title.ctx, 1024, 560); title.tex.needsUpdate = true;
  let drawn = false;
  /** Put a part where it belongs, on the stand and in the reckoning of the shadows: where it is held, how it is turned, how far it is from the cloth, and whether it is seen from its other side. */
  const put = (i: number, x: number, y: number, angle: number, gap: number, turn = 1) => {
    const m = made[i], b = boxes[i], f = Math.sign(turn || 1) * Math.max(0.05, Math.abs(turn));
    m.position.set(x, y, -gap); m.rotation.z = angle; m.scale.x = f;
    uAt[i].set(x, y - SY, angle, gap); uBox[i].set(b[0] * f, b[1], b[2] * f, b[3]);
  };
  // the tree and the body of the deer are set down once and stay. So does the rod up the back of the tree, which keeps the hide flat
  put(TREE, -0.52, DECK, 0, 0.03); put(DEER, 0.3, 0.632, 0, 0.05); put(DEER_ROD, 0.3, 0.632, 0, 0.055);

  // the figures that wait their turn, at both sides, each stuck in the trunk half over the next, small ones inside and large ones outside
  const wait = screen(1024, 1024), wc = wait.ctx; wc.clearRect(0, 0, 1024, 1024);
  const row: [(c: Ctx) => void, number, number, number][] = [[drawDeer, 400, 352, 0.75], [drawBird, 288, 160, 1.1], [laceTree, 400, 736, 0.62], [drawTree, 400, 736, 0.74], [laceTree, 400, 736, 0.86], [drawTree, 400, 736, 1], [laceTree, 400, 736, 1.14], [drawTree, 400, 736, 1.3]];
  row.forEach(([draw, w, h, k], i) => { const x = 90 + i * 112; wc.save(); wc.translate(x, 1024 - (h < 400 ? 250 - i * 60 : 0)); wc.scale(k, k); wc.rotate(-0.05 + 0.02 * i); wc.translate(-w / 2, -h); draw(wc); wc.restore(); if (h < 400) { wc.fillStyle = '#2a2018'; wc.fillRect(x - 5, 700, 9, 324); } });
  wait.tex.needsUpdate = true;
  const WX = 0.86, WW = SW / 2 - 0.02 - WX, WH = 1.2, WG = 0.04, waits = new THREE.MeshStandardMaterial({ map: wait.tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55 });
  const parked = new THREE.Mesh(G.merge([-1, 1].map((sx) => { const g = new THREE.PlaneGeometry(WW, WH, 8, 8), uv = g.attributes.uv; if (sx < 0) for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); return g.translate(sx * (WX + WW / 2), DECK - 0.03 + WH / 2, -WG); })), waits); stand.add(parked);

  // the cloth: unbleached cotton between two red hems. What the lamp throws on it is added to what the room does
  const GLOW = new THREE.Color(1, 0.56, 0.23), u = { tHide: { value: art.tex }, tWait: { value: wait.tex }, uAt: { value: uAt }, uBox: { value: uBox }, uCell: { value: uCell }, uLamp: { value: new THREE.Vector3(0, FY - SY, L) }, uGlow: { value: GLOW.clone() }, tCard: { value: title.tex }, uCard: { value: 0 }, uIris: { value: 2 }, uSize: { value: new THREE.Vector2(1.7, 0.93) }, uHall: { value: 1 } };
  const cotton = new THREE.MeshStandardMaterial({ color: 0xc9bea8, roughness: 1, side: THREE.DoubleSide }), POINTS = few ? 2 : 4;
  cotton.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position.xy;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', /* glsl */ `#include <common>
      uniform sampler2D tHide, tWait, tCard; uniform vec4 uAt[${N}], uBox[${N}], uCell[${N}]; uniform vec3 uLamp, uGlow; uniform float uCard, uIris, uHall; uniform vec2 uSize; varying vec2 vAt; ${NOISE}`)
      .replace('#include <lights_fragment_begin>', 'if (uHall > 0.0) {\n#include <lights_fragment_begin>').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n}')
      .replace('#include <aomap_fragment>', /* glsl */ `#include <aomap_fragment>
        reflectedLight.directDiffuse *= uHall; reflectedLight.indirectDiffuse *= uHall; reflectedLight.directSpecular *= uHall; reflectedLight.indirectSpecular *= uHall;`)
      .replace('#include <emissivemap_fragment>', /* glsl */ `#include <emissivemap_fragment>
      {
        // how much of the cloth one dot of the screen covers: no shadow is drawn finer than that
        float grain = max(length(dFdx(vAt)), length(dFdy(vAt))), sum = 0.0;
        // a flame is not a point but a thing as wide as a finger and three times as tall. It is looked at in ${POINTS} places, one above the
        // other, and each of them is as wide as the flame. So an edge that lies across is softer than one that stands, and more so the further off the figure is
        for (int s = 0; s < ${POINTS}; s++) {
          vec3 f = uLamp + vec3(0.0, ${TALL.toFixed(4)} * ((float(s) + 0.5) / ${POINTS}.0 - 0.42), 0.0); float wide = ${FLAME.toFixed(4)} * (s == ${POINTS - 1} ? 0.5 : 1.0), lit = 1.0;
          for (int i = 0; i < ${N}; i++) {
            // the straight line from there to this point of the cloth, and where it crosses the plane the part is held in
            float gap = uAt[i].w, ca = cos(uAt[i].z), sa = sin(uAt[i].z);
            vec2 p = f.xy + (vAt - f.xy) * (f.z - gap) / f.z - uAt[i].xy;
            vec2 q = (vec2(ca * p.x + sa * p.y, ca * p.y - sa * p.x) - uBox[i].xy) / uBox[i].zw;
            if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) {
              float dots = uCell[i].z * ${SIDE}.0 / abs(uBox[i].z);
              lit *= 1.0 - textureLod(tHide, uCell[i].xy + q * uCell[i].zw, log2(max(1.0, max(wide * gap / f.z, grain * (f.z - gap) / f.z) * dots))).a;
            }
          }
          // and the row that waits
          vec2 w = f.xy + (vAt - f.xy) * ${((L - WG) / L).toFixed(4)}; w = vec2((abs(w.x) - ${WX.toFixed(4)}) / ${WW.toFixed(4)}, (w.y - ${(DECK - 0.03 - SY).toFixed(4)}) / ${WH.toFixed(4)});
          if (w.x > 0.0 && w.x < 1.0 && w.y > 0.0 && w.y < 1.0) lit *= 1.0 - textureLod(tWait, w, log2(max(1.0, max(wide * ${(WG / L).toFixed(4)}, grain) * ${(1024 / WH).toFixed(1)}))).a;
          sum += lit;
        }
        // hide is not quite black, and what little gets through it or round it is not either
        float lit = 0.012 + 0.988 * sum / ${POINTS}.0;
        // the title card between the acts, and the iris that opens and closes on each, as in a film of the 1920s
        if (uCard > 0.0) { vec2 c = vAt / uSize + 0.5; lit = mix(lit, c.x > 0.0 && c.x < 1.0 && c.y > 0.0 && c.y < 1.0 ? 1.0 - texture2D(tCard, c).a : 0.0, uCard); }
        lit *= 1.0 - smoothstep(uIris - 0.04, uIris, length(vAt) / 0.85);
        // the light falls off with the distance from the flame and with the slant it arrives at. Where the flame itself is behind the weave, it shows
        vec2 from = vAt - uLamp.xy; float r2 = dot(from, from), far = r2 + uLamp.z * uLamp.z, k = pow(uLamp.z * uLamp.z / far, 1.5);
        // the cloth hangs in slight waves from its loops, and has threads, seen from near by
        float hang = 1.0 + 0.1 * (vnoise(vec3(vAt.x * 7.0, vAt.y * 0.9, 1.0)) - 0.5) + 0.05 * (vnoise(vec3(vAt * 38.0, 4.0)) - 0.5);
        vec2 th = vAt * 1500.0; hang *= mix(1.0, 0.86 + 0.14 * sin(th.x) * sin(th.y), 1.0 - smoothstep(0.0003, 0.0011, grain));
        // from the lamp's side one sees what the cloth sends back, which is more and paler. From in front, what comes through
        vec3 thro = uGlow * k + uGlow * vec3(1.2, 1.05, 0.8) * exp(-r2 / 0.012) * 0.9 + vec3(1.0, 0.75, 0.45) * exp(-r2 / 0.0012) * 1.5, back = uGlow * vec3(1.1, 1.3, 1.6) * k * 1.25;
        totalEmissiveRadiance += (gl_FrontFacing ? thro : back) * lit * hang;
      }`);
  };
  cotton.customProgramCacheKey = () => 'shadow-play';
  // the sheets that are not on show at the time go with the cloth
  cotton.addEventListener('dispose', () => { for (const s of [art, card, title, wait]) s.tex.dispose(); });
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(SW, CH), cotton).translateY(SY); cloth.userData.ownLight = true; stand.add(cloth);
  for (const sy of [-1, 1]) stand.add(G.plane(SW, HEM, M.cloth(0x7a211c), [0, SY + sy * (SH - HEM) / 2, 0]));

  // the lamp: a bronze dish of oil on three chains, with its wick in a spout towards the cloth
  const lamp = G.group(), dish = G.group(
    G.lathe([[0, -0.085], [0.05, -0.083], [0.085, -0.066], [0.094, -0.045], [0.086, -0.036, 1], [0.078, -0.044], [0, -0.05]], bronze, 24, true).translateZ(-0.075),
    stub(0.03, 0.012, bronze, [0, -0.09, -0.075], 14), stub(0.0045, 0.03, M.black(), [0, -0.034, 0.004], 6),
    ...[0, 1, 2].map((k) => { const a = k * 2 * Math.PI / 3 - Math.PI / 2; return G.rod([Math.cos(a) * 0.088, -0.04, -0.075 + Math.sin(a) * 0.088], [0, 0.3, -0.075], 0.0024, bronze, 4); }), G.rod([0, 0.3, -0.075], [0, HIGH + 0.06 - FY, -0.075], 0.003, bronze, 4),
  );
  lamp.add(fused(dish));
  // the flame: blue at its foot, dark round the wick, white and yellow above, and drawn out to a point that wavers. It turns to whoever looks
  const uF = { uT: { value: 0 }, uLean: { value: 0 }, uTall: { value: 1 }, uHue: { value: new THREE.Vector3() } };
  const fire = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.17).translate(0, 0.045, 0), new THREE.ShaderMaterial({ uniforms: uF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
    vertexShader: 'varying vec2 vP; void main() { vP = position.xy; vec4 o = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); float k = length(modelMatrix[1].xyz); vec3 up = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), side = normalize(cross(up, -o.xyz)); gl_Position = projectionMatrix * vec4(o.xyz + (side * -position.x + up * position.y) * k, 1.0); }',
    fragmentShader: `uniform float uT, uLean, uTall; uniform vec3 uHue; varying vec2 vP; ${NOISE}
      void main() {
        float y = (vP.y + 0.012) / (0.088 * uTall), x = (vP.x - uLean * y * y * 0.02 - (vnoise(vec3(0.0, y * 2.0 - uT * 5.0, 1.0)) - 0.5) * 0.013 * y) / 0.0135;
        float w = y < 0.0 ? 0.0 : pow(clamp(y * 3.2, 0.0, 1.0), 0.6) * pow(max(0.0, 1.0 - y), 0.75) * 1.25, e = 1.0 - smoothstep(w * 0.55, w + 0.12, abs(x));
        vec3 c = mix(vec3(1.0, 0.38, 0.06), vec3(1.0, 0.86, 0.55), smoothstep(0.1, 0.8, e * (1.0 - 0.45 * y))) * 2.6;
        c *= mix(0.25, 1.0, smoothstep(0.02, 0.32, y)); c += vec3(0.05, 0.16, 0.9) * (1.0 - smoothstep(0.04, 0.24, y)) * 0.8;
        gl_FragColor = vec4(mix(c, vec3(dot(c, vec3(0.4))) * uHue, step(0.01, uHue.z)) * e * step(0.0, y), 1.0);
        #include <colorspace_fragment>
      }` }));
  fire.frustumCulled = false; fire.renderOrder = 3; fire.position.y = -0.028;
  const aura = halo(0xffa050, 0.62, [0, 0, 0], 0.4); fire.userData.noShadow = aura.userData.noShadow = true;
  lamp.add(fire, aura); lamp.position.set(0, FY, -L); stand.add(lamp);

  // ---------- the puppeteer, and what is round him ----------
  // a lay figure, cross-legged under the lamp. His hands go where the rods are that he works
  const hair = M.cloth(0x17100f), skin = M.wood(0xc79a68, 1), HIP: V3 = [0, 0.14, -0.86], UP = 0.33, FORE = 0.33;
  const blob = (r: number, p: V3, s: V3 = [1, 1, 1]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), skin); m.position.set(...p); m.scale.set(...s); return m; };
  const legs = G.group(...[-1, 1].flatMap((s) => [G.rod([s * 0.1, 0.13, -0.86], [s * 0.36, 0.13, -0.62], 0.07, skin, 12), blob(0.068, [s * 0.36, 0.13, -0.62]), G.rod([s * 0.36, 0.12, -0.62], [-s * 0.02, 0.06, -0.5 - 0.05 * s], 0.05, skin, 12), blob(0.05, [-s * 0.05, 0.055, -0.5 - 0.05 * s], [1.6, 0.8, 0.9])]), blob(0.16, HIP, [1.1, 0.75, 0.8]));
  stand.add(fused(legs));
  const torso = fused(blob(0.1, [0, 0.13, 0]), blob(0.17, [0, 0.36, 0.01], [1.02, 1.15, 0.68]), stub(0.045, 0.1, skin, [0, 0.58, 0.01], 12), blob(0.1, [0, 0.7, 0.02], [0.92, 1.2, 1.05]), blob(0.056, [-0.2, 0.48, 0.01]), blob(0.056, [0.2, 0.48, 0.01]),
    // the folded cap of a Javanese puppeteer, with its knot behind
    new THREE.Mesh(new THREE.SphereGeometry(0.106, 14, 8, 0, Math.PI * 2, 0, 1.45).scale(0.95, 1.1, 1.06).translate(0, 0.725, 0.015), hair), new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6).translate(0, 0.72, -0.1), hair));
  const trunkman = G.group(torso); trunkman.position.set(...HIP); stand.add(trunkman);
  const arm = () => { const upper = fused(G.rod([0, 0, 0], [0, UP, 0], 0.042, skin, 10), blob(0.042, [0, UP, 0])), fore = fused(G.rod([0, 0, 0], [0, FORE - 0.04, 0], 0.034, skin, 10), blob(0.046, [0, FORE - 0.01, 0], [0.75, 1.3, 1])); const g = G.group(upper, fore); g.traverse((o) => { o.userData.noShadow = true; }); stand.add(g); return { upper, fore }; };
  const arms = [arm(), arm()], sh = new THREE.Vector3(), hand = new THREE.Vector3(), way = new THREE.Vector3(), knee = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  /** Two bones from the shoulder to the hand, with the elbow down and outwards. */
  const reach = (k: 0 | 1, x: number, y: number, z: number) => {
    const s = k ? 1 : -1; sh.set(s * 0.2, 0.48, 0.01).applyMatrix4(trunkman.matrix); way.set(x, y, z).sub(sh); const d = Math.min(way.length(), UP + FORE - 0.004); way.normalize(); hand.copy(sh).addScaledVector(way, d);
    const c = (UP * UP + d * d - FORE * FORE) / (2 * d), h = Math.sqrt(Math.max(0, UP * UP - c * c)); knee.set(s * 0.7, -1, -0.1).addScaledVector(way, -knee.dot(way)).normalize(); knee.multiplyScalar(h).addScaledVector(way, c).add(sh);
    const { upper, fore } = arms[k]; upper.position.copy(sh); upper.quaternion.setFromUnitVectors(Y, way.copy(knee).sub(sh).normalize()); fore.position.copy(knee); fore.quaternion.setFromUnitVectors(Y, way.copy(hand).sub(knee).normalize());
  };
  // the chest the figures travel in, open, at his left hand, and behind him a gong on its stand and a row of kettles
  const box = M.wood(0x7a3f22, 0), dark = M.wood(0x3a2216, 0), chest = G.group(G.box(0.95, 0.4, 0.5, box, [0, 0.2, 0], 0.01), G.box(0.89, 0.02, 0.44, dark, [0, 0.395, 0], 0), G.box(0.98, 0.05, 0.53, dark, [0, 0.025, 0], 0), ...[-0.3, 0.3].map((x) => G.box(0.05, 0.41, 0.51, dark, [x, 0.2, 0], 0)), G.box(0.95, 0.5, 0.03, box, [0, 0.62, -0.32], 0.006).rotateX(-0.22));
  chest.position.set(-1.35, 0, -0.95); chest.rotation.y = 0.5; stand.add(fused(chest));
  const beaten = bronze.clone(); beaten.side = THREE.DoubleSide;
  const ring = (R: number, thick: number) => G.lathe([[0, 0.1 * R], [0.1 * R, 0.09 * R], [0.17 * R, 0.02 * R], [0.2 * R, 0], [0.72 * R, 0], [0.92 * R, -0.03 * R], [R, -0.12 * R], [0.97 * R, -thick], [0.9 * R, -thick]], beaten, 28, true);
  const gong = ring(0.36, 0.16); gong.rotation.x = Math.PI / 2; gong.position.set(1.32, 0.62, -1.38); gong.rotation.z = 0;
  const gongs = G.group(gong), rack = G.group();
  for (const s of [-1, 1]) rack.add(G.box(0.05, 1.12, 0.05, teak, [1.32 + s * 0.46, 0.56, -1.43], 0), G.box(0.07, 0.05, 0.4, sill, [1.32 + s * 0.46, 0.025, -1.43], 0), G.rod([1.32 + s * 0.2, 1.1, -1.43], [1.32 + s * 0.2, 0.92, -1.43], 0.006, horn, 4));
  rack.add(G.box(1.08, 0.06, 0.06, rail, [1.32, 1.13, -1.43], 0), G.box(1.3, 0.05, 0.26, rail, [-0.1, 0.18, -1.5], 0), ...[-0.65, 0.45].map((x) => G.box(0.05, 0.17, 0.24, teak, [x, 0.085, -1.5], 0)));
  for (let i = 0; i < 5; i++) { const pot = ring(0.105, 0.11); pot.position.set(-0.58 + i * 0.245, 0.31, -1.5); gongs.add(pot); }
  stand.add(fused(rack)); const brass = fused(gongs); brass.userData.noShadow = true; stand.add(brass);
  // for the audience, two low benches
  const benches = G.group(); for (const z of [1.55, 2.45]) { benches.add(G.box(1.9, 0.05, 0.3, rail, [0, 0.37, z], 0.008)); for (const x of [-0.75, 0.75]) benches.add(G.box(0.06, 0.35, 0.26, teak, [x, 0.175, z], 0)); }
  const seats = fused(benches); root.add(seats);

  // Sixty-four seconds: the first act, the iris closes, her title card, and a second act in black card, its light
  // tinted blue as the night scenes of tinted prints were. Then the iris closes and the first act comes back.
  const ACT2 = new THREE.Color(0.42, 0.72, 1), iris = (t: number) => { const k = Math.min(1, Math.abs(t)); return k * 1.2 + k ** 6 * 1.4; };
  const act = (t: number) => {
    const at = t % 64, second = at >= 32 && at < 63;
    if (second !== drawn) {
      drawn = second;
      const sheet = second ? card.tex : art.tex;
      u.tHide.value = sheet; hide.map = sheet;
    }
    // the iris: shut at 31, 33, 38 and 63, wide open in between
    const shut = [30.5, 32, 37.5, 63].reduce((m, c) => Math.min(m, Math.abs(at - c - 0.5) / 0.5), 9);
    u.uIris.value = iris(shut);
    u.uCard.value = at >= 32 && at < 38 ? 1 : 0;
    return second;
  };

  /** One moment of the play, and of the flame that lights it. */
  const play = (t: number, day: number) => {
    const second = act(t);
    // the flame leans, stretches and gutters. The light on the cloth goes with it, and so does every shadow, the far ones most
    const a = Math.sin(t * 13.1) * 0.5 + Math.sin(t * 7.3 + 1.3) * 0.3 + Math.sin(t * 23.7 + 0.7) * 0.2, b = Math.sin(t * 2.7 + 2.1) * 0.55 + Math.sin(t * 7.9) * 0.3 + Math.sin(t * 17.3) * 0.15, gutter = Math.max(0, Math.sin(t * 0.61) * Math.sin(t * 0.37 + 1) - 0.72) * 1.6, power = (1 + 0.08 * a) * (1 - gutter);
    uF.uHue.value.set(second ? 0.6 : 0, second ? 0.85 : 0, second ? 1.1 : 0); uF.uT.value = t % 1000; uF.uLean.value = b; uF.uTall.value = (1 + 0.16 * a) * (1 - 0.7 * gutter);
    u.uLamp.value.set(0.007 * b, FY - SY + 0.004 * a - 0.02 * gutter, L); u.uGlow.value.copy(second ? ACT2 : GLOW).multiplyScalar(power);
    aura.material.opacity = 0.34 * power;
    // the light in the room: the flame itself, and the cloth, which shines as far as the iris is open
    const open = Math.min(1, u.uIris.value * 0.9); shining.now[0].copy(second ? COLD : WARM).multiplyScalar(5.2 * power); shining.now[1].copy(second ? ACT2 : GLOW).multiplyScalar(0.8 * power * open * (u.uCard.value ? 0.4 : 1)); shining.now[3].setRGB(0.95, 0.98, 1).multiplyScalar(0.02 + 0.75 * day);
    // twenty seconds: the bird passes close to the cloth from left to right, turns, and comes back out by the lamp
    const w = ((t / 20 + 0.55) % 1) * Math.PI * 2, x = 0.02 - 0.52 * Math.cos(w), y = 1.05 + 0.03 * Math.sin(2 * w), gap = 0.22 - 0.145 * Math.sin(w);
    const turn = Math.max(-1, Math.min(1, Math.sin(w) * 9)), beat = 0.55 * Math.sin(t * 7.5) * turn, wx = x - 0.011 * turn, wy = y + 0.02;
    const tx = wx - 0.089 * Math.sin(beat), ty = wy + 0.089 * Math.cos(beat);
    put(BIRD, x, y, 0.06 * Math.sin(t * 3.1), gap, turn); put(BIRD_ROD, x, y, 0, gap + 0.005);
    put(WING, wx, wy, beat, gap - 0.003, turn); put(WING_ROD, tx, ty, Math.atan2(x + 0.02 * turn - tx, ty - (y - 0.5)), gap + 0.007);
    // the deer grazes, and lifts its head while the great shadow of the bird goes over
    const part = w / (Math.PI * 2), up = ease((part - 0.5) / 0.07) - ease((part - 0.93) / 0.07), nod = 1.75 * (1 - up) + 0.05 * Math.sin(t * 1.7);
    const hx = 0.3 - 0.116, hy = 0.632 + 0.122, jx = hx - 0.131 * Math.cos(nod) - 0.133 * Math.sin(nod), jy = hy - 0.131 * Math.sin(nod) + 0.133 * Math.cos(nod);
    const tilt = Math.atan2(-0.06 - jx, jy - 0.36); put(HEAD, hx, hy, nod, 0.046); put(HEAD_ROD, jx, jy, tilt, 0.058);
    // he sways after the bird, and holds its rod at its lower end with one hand and the deer's with the other
    trunkman.rotation.set(0.42 + 0.05 * Math.sin(t * 0.9), 0.35 * x, -0.16 * x); trunkman.updateMatrix(); reach(1, x, y - 0.5, -gap - 0.01); reach(0, jx + Math.sin(tilt) * 0.4, jy - Math.cos(tilt) * 0.4, -0.07);
  };
  // the light: the flame, which shines all round, and the cloth, which shines at the audience. The third is the doorway, by day
  const shining = plainLights(), COLD = new THREE.Color(0.5, 0.74, 1), WARM = new THREE.Color(1, 0.63, 0.32);
  play(2.6, 1);
  const P = ROOMS['shadow-play'], blocks: Block[] = [
    [-SW / 2, SW / 2, PH + SY - SH / 2, PH + HIGH, -0.006, 0.006], [-SW / 2, SW / 2, PH, PH + DECK, -0.26, 0.0], [-PX, PX, 0, PH - 0.02, PB, PF],
    [-0.13, 0.13, PH + 0.3, PH + 0.8, -0.86, -0.66], [-1.8, -0.95, PH, PH + 0.4, -1.2, -0.7], [0.98, 1.66, PH + 0.28, PH + 0.96, -1.44, -1.36],
    [-0.95, 0.95, 0.33, 0.4, 1.4, 1.7], [-0.95, 0.95, 0.33, 0.4, 2.3, 2.6],
  ];
  const light: Bake = { blocks, back: 0.16, fine: 4, from: [{ of: 0, at: [0, PH + FY + 0.01, -L], gain: 1 }, { of: 1, a: [-0.85, PH + SY - 0.45, 0.02], u: [1.7, 0, 0], v: [0, 1, 0], gain: 1 }, { of: 3, a: [P.gate / 2, 0.05, P.front], u: [-P.gate, 0, 0], v: [0, P.gateHigh - 0.05, 0] }] };
  // what stands still and is of one stuff is drawn in one go
  fuse(root, [trunkman, arms[0].upper.parent!, arms[1].upper.parent!, brass, ...made, lamp, seats, cloth, parked]);
  const lit = roomLit(root, shining, light, [trunkman, arms[0].upper.parent!, arms[1].upper.parent!, brass, ...made, lamp], [[0, PH + FY, -L], [0, PH + SY, 0.3], [0, -50, 0], [0, 1.3, P.front]]);
  u.uHall = lit.hall;
  const hall = chamber(P, { walls: 'boards', wall: 0x7a5a40, floor: 0xa08a5e, ceiling: 0x4a3626, laid: 'mats' }, shining, light); hall.visible = false; root.add(hall);
  let housed = false;

  return walkIn({
    root, inDark: 'better', glow: 0xffb469, view: [-26, 9],
    views: { audience: { at: [0.1, PH + 0.95, 3.05], to: [0, PH + SY - 0.04, 0], fov: 44, play: 0.2 }, behind: { at: [0.95, PH + 1.35, -2.25], to: [-0.05, PH + 0.78, -0.1], fov: 56, play: 0.3 } },
    house: (on) => { housed = on; hall.visible = on; hall.children[0].visible = !on; seats.visible = on; },
    update: ({ t, lights, day, view }) => {
      const within = housed || view === 'audience' || view === 'behind'; hall.visible = seats.visible = within; root.userData.within = within && !housed;
      lit.place(); lit.hall.value = within ? 0 : 1; lit.own.value = within ? 1 : 0.35 + 0.65 * (1 - lights); play(t, housed ? day ?? 0 : 0);
    },
  }, 3, [0.8, 0.46], [-0.72, 0.62]);
}
