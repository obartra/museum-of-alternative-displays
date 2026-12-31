// With Vite running, capture the catalogue in a mobile viewport. Point SITE at the
// other checkout and change OUT to repeat with the same cameras on a second revision.
// --angles fits six views, --details uses the catalogue of close-ups and
// --counts records model-only opening views at 390 × 844 CSS pixels.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const base = process.env.SITE ?? 'http://localhost:5173/';
const out = process.env.OUT ?? '.shots/models';
const selected = process.env.IDS?.split(',');
const phase = process.env.REVIEW_PHASE === undefined ? null : Number(process.env.REVIEW_PHASE);
const reviewLights = process.env.REVIEW_LIGHTS ?? null;
const reviewHome = process.env.REVIEW_HOME === '1';
const reviewMinuteChange = process.env.REVIEW_MINUTE_CHANGE === '1';
const matrixArg = process.argv.find(arg => arg.startsWith('--matrix='));
const matrixMode = matrixArg?.slice('--matrix='.length);
if (matrixArg && !['quick', 'full'].includes(matrixMode)) throw Error('Expected --matrix=quick or --matrix=full');
if (matrixArg && (phase !== null || reviewLights !== null || reviewHome || reviewMinuteChange || ['--check','--angles','--details','--counts'].some(arg => process.argv.includes(arg)))) throw Error('Matrix mode cannot be combined with individual capture options');
if (reviewMinuteChange && (phase === null || phase < 12 || phase >= 24 || selected?.length !== 1 || selected[0] !== 'ferrofluid-display')) throw Error('REVIEW_MINUTE_CHANGE requires only ferrofluid-display and REVIEW_PHASE in [12,24)');
if (phase !== null && (!Number.isFinite(phase) || phase < 0)) throw Error('Invalid REVIEW_PHASE');
if (reviewLights !== null && !['day','night'].includes(reviewLights)) throw Error('Invalid REVIEW_LIGHTS');
// Named view or [eye x, y, z, target x, y, z, field of view] in model coordinates.
// The five filament and tube studies use a longer warmup for the glow to settle.
const shots = {
  'photochromic-paint': { hall: 5, view: 'paint' },
  'grating-light-valve': { hall: 4, view: 'ribbons' },
  'aerial-imaging-plate': { hall: 6, view: 'mirrors' },
  'ferrofluid-display': { hall: 1, view: 'drops' },
  'split-flap': { hall: 1, view: [1.2, 1.35, -0.7, 1.25, 0.34, -0.23, 40] },
  'flip-disc': { hall: 1, view: [1.8, 0.8, 1.4, 1.05, 0.25, 0, 44] },
  'water-curtain': { hall: 1, view: [0.55, 1, 1.2, 0, 0.14, 0, 44] },
  'mechanical-television': { hall: 1, view: [-0.5, 0.85, 0.78, -0.82, 0.18, 0.2, 32] },
  'kinetic-mirror': { hall: 1, view: [0.1, 0.12, 0.46, 0, 0, 0, 29] },
  'shape-display': { hall: 1, view: [1.3, 1.1, 1.25, 0.51, 0, 0.49, 43] },
  'braille-display': { hall: 1, view: [0.4, 1.65, 1.5, 0.1, 0.1, 0.26, 66] },
  'drone-show': { hall: 1, view: [0.65, 1.3, 1.7, 0, 0, 0.95, 60] },
  'cathode-ray-tube': { hall: 2, view: [0.34, 1.23, 4.13, 0, 1.14, 1.55, 39] },
  'colour-wheel-television': { hall: 2, view: [0.46, 1.03, 1.36, 0, 0.74, 0.36, 41] },
  'vector-display': { hall: 2, view: [-0.15, 1.2, 2.6, -0.3, 0.98, 0.52, 36] },
  'storage-tube': { hall: 2, view: [0, 2.25, 2.45, 0, 2, 0.65, 39] },
  'nixie-tube': { hall: 2, view: [2.24, 1.16, 1.6, 1.78, 0.99, 0, 39], warmup: true },
  'vacuum-fluorescent': { hall: 2, view: [-1.82, 1.08, 0.88, -1, 0.84, 0, 36], warmup: true },
  'numitron': { hall: 2, view: [1.56, 1.14, 1.15, 1.14, 0.97, 0.02, 35], warmup: true },
  'plasma-panel': { hall: 2, view: [-0.94, 1.84, 1.21, -0.54, 1.75, 0.3, 36] },
  'field-emission': { hall: 2, view: [1.32, 0.62, 0.88, 0.63, 0.18, 0.26, 32], warmup: true },
  'neon-sign': { hall: 2, view: [0.25, 0.74, 0.88, 0, 0.61, 0.06, 40] },
  'news-zipper': { hall: 2, view: 'square' },
  'eggcrate': { hall: 2, view: [0.89, 0.22, 0.64, 0.62, 0.1, 0, 36], warmup: true },
  'led-display': { hall: 3, view: 'lamps' },
  'oled': { hall: 3, view: 'seat' },
  'microled': { hall: 3, view: [0.86, 1.48, 0.6, 0.74, 1.4, -0.05, 40] },
  'quantum-dot': { hall: 3, view: [1.33, 0.9, 1.25, 0.8, 0.51, 0.25, 44] },
  'thin-film-el': { hall: 3, view: [0.76, 0.71, 1.43, 0.36, 0.44, 0.23, 44] },
  'transparent-display': { hall: 3, view: [0, 0.85, 2.9, 0, 1.1, 0.1, 36] },
  'flexible-display': { hall: 3, view: [1.54, 1.31, 1.06, 0.6, 1.04, -0.1, 57] },
  'camera-obscura': { hall: 4, view: [-0.21, 0.68, -1.51, 0, 0.51, -0.89, 44] },
  'shadow-play': { hall: 4, view: [0.58, 1.52, 0.96, 0.41, 1.26, 0, 36] },
  'magic-lantern': { hall: 4, view: [0.46, 0.62, -0.04, 0, 0.49, 0.31, 36] },
  'liquid-crystal': { hall: 4, view: [0.25, 1.82, -0.62, 0.1, 1.48, -0.06, 40] },
  'hidden-lcd': { hall: 4, view: 'close' },
  'switchable-glass': { hall: 4, view: 'close' },
  'micromirror': { hall: 4, view: [1.05, 1.42, 0.56, 0.76, 1.08, 0.05, 42] },
  'lcos': { hall: 4, view: [0.25, 0.46, 0.68, -0.08, 0.16, 0.2, 39] },
  'eidophor': { hall: 4, view: [0.68, 1.38, 1.24, 0, 1.2, 0, 33] },
  'scanned-laser': { hall: 4, view: [-1.25, 1.03, 1.45, -0.79, 0.4, 0.25, 39] },
  'scanning-fiber': { hall: 4, view: [-0.11, 1.07, 1.19, -0.35, 0.6, 0.21, 44] },
  'projection-mapping': { hall: 4, view: [0.48, 1.29, 1.18, 0.1, 1, 1.82, 30] },
  'gyricon': { hall: 5, view: [1.49, 1.13, 1.12, 0.88, 0.64, 0, 43] },
  'electrophoretic-ink': { hall: 5, view: [0.2, 1.54, 2.75, 0, 1.1, 0, 46] },
  'cholesteric-lcd': { hall: 5, view: [1.33, 1.07, 0.87, 0.92, 0.68, 0, 42] },
  'electrowetting': { hall: 5, view: 'cells' },
  'interferometric-modulator': { hall: 5, view: 'gaps' },
  'electrochromic': { hall: 5, view: [-0.72, 1.11, -0.66, -0.14, 0.66, 0.28, 43] },
  'peppers-ghost': { hall: 6, view: [0.26, 1.45, 1.17, 0.83, 0.84, 0.03, 58] },
  'lancework': { hall: 6, view: 'crowd' },
  'fog-screen': { hall: 6, view: [0.67, 1.47, 0.43, 0.27, 2.01, 0, 39] },
  'illusion-transmitter': { hall: 6, view: [0.07, 1.19, 2.05, -0.79, 1.02, 0.21, 44] },
  'persistence-of-vision': { hall: 6, view: [0.12, 1.31, 1.2, 0.27, 1.42, 0, 32], night: true },
  'swept-volume': { hall: 6, view: [0.55, 0.91, 1.08, 0.06, 0.49, -0.01, 31] },
  'static-volume': { hall: 6, view: [1.4, 0.81, 0.65, 0.58, 0.4, 0, 47] },
  'optical-trap': { hall: 6, view: [0.69, 1.1, 1.35, 0.15, 0.64, 0, 39] },
  'acoustic-levitation': { hall: 6, view: [0.34, 0.88, 0.62, 0.09, 0.33, 0.18, 36] },
  'laser-plasma': { hall: 6, view: [0.9, 1.22, 0.88, 0.33, 0.46, 0, 39] },
  'stereoscope': { hall: 7, view: [0.36, 1.85, 0.43, -0.25, 1.24, -0.25, 54] },
  'parallax-barrier': { hall: 7, view: [-0.482, 0.95, 3, 0, 0.9, 0, 28] },
  'stereo-glasses': { hall: 7, view: [-0.44, 0.55, 1.36, -0.5, 0.45, 0.96, 26] },
  'lenticular': { hall: 7, view: [0.42, 1.05, 1.67, 0, 0.88, -0.16, 45] },
  'integral-imaging': { hall: 7, view: 'lenses' },
  'holography': { hall: 7, view: [0.95, 1.54, 0.76, 0.6, 1.37, 0, 36] },
  'reflection-hologram': { hall: 7, view: 'layers' },
  'head-mounted': { hall: 7, view: [1.18, 0.35, -0.2, 0.91, 0.32, 0.4, 34] },
  'cave': { hall: 7, view: [0.22, 3.05, -0.24, 0.96, 3.13, -1.48, 32] },
  'retinal-display': { hall: 7, view: [1.21, 1.14, 0.55, 0, 1.05, 0.46, 40] },
  'head-up': { hall: 7, view: 'seat', night: true },
};

// Exercise the animation and view code without rasterising every frame. Include
// pauses, changes of light, erasures, and returns to the start of long cycles.
async function checkModels({ ids, details }) {
  const { builders } = await import('/src/three/models/index.ts');
  const { THREE } = await import('/src/three/kit.ts');
  const camera = new THREE.PerspectiveCamera(40, 390 / 844, 0.01, 100);
  let views = 0, updates = 0, maxOilError = 0;
  for (const id of ids) {
    const piece = builders[id]();
    camera.position.set(0.1, 1.3, 3);
    camera.lookAt(0, 1, 0);
    camera.fov = 40;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const geometries = new Set();
    const check = (ok, detail) => {
      if (!ok) throw new Error(id + ' has invalid ' + detail);
    };
    // a piece under a lens is measured as it was built, whatever the lens makes of its size and place
    const glass = piece.root.getObjectByName('In the glass');
    // and so is one that stands at its real size
    const sized = piece.root.getObjectByName('As it was built');
    if (sized && !glass) { sized.position.set(0, 0, 0); sized.scale.setScalar(1); }
    const model = glass ?? sized ?? piece.root;
    const asBuilt = () => {
      piece.root.updateMatrixWorld(true);
      if (!glass) return;
      model.matrixWorld.identity();
      for (const part of model.children) part.updateMatrixWorld(true);
    };
    asBuilt();
    const step = (t, lights, view) => {
      piece.update?.({ t, lights, camera, view });
      asBuilt();
      updates++;
      piece.root.traverse(o => {
        check(o.matrixWorld.elements.every(Number.isFinite), 'transform at ' + t);
        if (o.geometry) geometries.add(o.geometry);
        if (!o.isInstancedMesh) return;
        check(o.count >= 0 && o.count <= o.instanceMatrix.count, 'instance count');
        for (const attr of [o.instanceMatrix, o.instanceColor]) {
          if (attr) check(attr.array.subarray(0, o.count * attr.itemSize).every(Number.isFinite), 'instance data at ' + t);
        }
      });
    };
    if (['grating-light-valve', 'photochromic-paint', 'aerial-imaging-plate'].includes(id)) {
      check(piece.views?.study, 'missing mechanism study');
      const study = piece.views.study;
      check([...study.at, ...study.to, study.fov].every(Number.isFinite), 'invalid study camera');
    }
    const detail = details[id];
    check(detail?.camera?.length === 7 && detail.camera.every(Number.isFinite), 'detail camera');
    const [x, y, z, tx, ty, tz, fov] = detail.camera;
    check(fov > 0 && fov < 180 && Math.hypot(x - tx, y - ty, z - tz) > 0.005, 'detail framing');
    check(Number.isFinite(detail.time ?? 2.8) && detail.note?.trim(), 'detail caption or time');
    for (const t of [0, 0.01, 1.6, 2.8, 4.75, 7.9, 13.99, 14, 20, 28, 39.99, 40, 41]) step(t, t < 10 ? 1 : 0);
    for (const [view, spot] of Object.entries(piece.views ?? {})) {
      const root = piece.root;
      camera.position.fromArray(spot.at);
      if (spot.room) {
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const scale = Math.min(1.95 / Math.max(size.x, size.z), 1.5 / size.y);
        const origin = box.getCenter(new THREE.Vector3());
        origin.y = box.min.y;
        camera.position.y -= 0.22;
        camera.position.divideScalar(scale).add(origin);
      } else root.localToWorld(camera.position);
      camera.lookAt(root.localToWorld(new THREE.Vector3(...spot.to)));
      camera.fov = spot.fov ?? 32;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      step(42 + views++ / 100, 1, view);
    }

    if (id === 'aerial-imaging-plate') {
      const optics = model.getObjectByName('Aerial plate optical assembly');
      const mirrors = optics?.getObjectByName('Orthogonal mirror cells');
      const source = optics?.getObjectByName('Aerial plate source');
      const image = optics?.getObjectByName('Aerial plate real image proxy');
      check(mirrors?.count > 0 && mirrors.count % 2 === 0 && source && image, 'optical assembly');
      check(Math.abs(source.position.y + image.position.y) < 1e-8 &&
        source.position.y < 0 && source.position.x === image.position.x &&
        source.position.z === image.position.z && source.scale.y === -1, 'plane-symmetric image');
      const pads=optics.children.filter(o=>o.name==='Aerial rail mounting pad');
      const seats=model.children.filter(o=>o.name==='Aerial support seat');
      check(pads.length===2 && seats.length===2,'two aerial plate rail seats');
      for(const pad of pads){
        const seat=seats.find(o=>Math.abs(o.position.x-pad.position.x)<1e-6);
        check(seat,'matching aerial plate support');
        const local=optics.worldToLocal(seat.getWorldPosition(new THREE.Vector3()));
        check(Math.abs(local.x-pad.position.x)<1e-6 && Math.abs(local.z-pad.position.z)<1e-6 &&
          Math.abs(local.y+0.065)<1e-6 && Math.abs(pad.position.y+0.050)<1e-6,'inclined mounting contact');
      }
      const a = new THREE.Matrix4(), b = new THREE.Matrix4();
      for (let i = 0; i < mirrors.count; i += 2) {
        mirrors.getMatrixAt(i, a); mirrors.getMatrixAt(i + 1, b);
        const v = new THREE.Vector3(1,0,0).transformDirection(a);
        const w = new THREE.Vector3(1,0,0).transformDirection(b);
        check(Math.abs(v.dot(w)) < 1e-6, 'orthogonal mirror walls');
      }
    }
    if (id === 'grating-light-valve') {
      const ribbons = model.getObjectByName('Reflective ribbons');
      const pos = ribbons.geometry.attributes.position;
      let lowest = Infinity, highest = -Infinity;
      const zero = model.getObjectByName('Stopped zero order');
      const plus = model.getObjectByName('Upper diffraction order');
      const minus = model.getObjectByName('Lower diffraction order');
      check(zero && plus && minus, 'named GLV optical paths');
      const lens=model.getObjectByName('GLV projection lens');
      const stop=model.getObjectByName('GLV Fourier stop');
      const sample=model.getObjectByName('GLV sample image plane');
      const spot=model.getObjectByName('GLV selected image spot');
      const rejected=model.getObjectByName('GLV rejected first order stop');
      check(lens && stop && sample && spot && rejected,'mounted GLV optical elements');
      const upper=model.getObjectByName('GLV Fourier stop upper jaw');
      const cheeks=model.children.filter(o=>o.name==='GLV Fourier slit holder');
      const pads=model.getObjectByName('GLV bond pads');
      check(upper && cheeks.length===2 && pads?.count===84 && pads.material.isMeshStandardMaterial && pads.material.emissive.getHex()===0,'supported slit and non-emissive bond pads');
      const lowerBox=new THREE.Box3().setFromObject(stop),upperBox=new THREE.Box3().setFromObject(upper);
      check(upperBox.min.y>lowerBox.max.y,'open Fourier slit');
      const slitCentre=new THREE.Vector3(lens.position.x,lens.position.y,stop.position.z);
      for(const cheek of cheeks){
        const box=new THREE.Box3().setFromObject(cheek);
        check(box.intersectsBox(lowerBox) && box.intersectsBox(upperBox) && !box.containsPoint(slitCentre),'slit holder touches both jaws and clears selected ray');
      }
      const p=plus.geometry.attributes.position, q=zero.geometry.attributes.position, r=minus.geometry.attributes.position;
      const point=(attr,i)=>new THREE.Vector3().fromBufferAttribute(attr,i);
      const f=stop.position.z-lens.position.z;
      check(f>0 && Math.abs(sample.position.z-stop.position.z-f)<1e-6 &&
        Math.abs(lens.position.z-p.getZ(0)-2*f)<1e-6,'2F imaging layout');
      check(point(p,1).distanceTo(lens.position)<1e-6 &&
        Math.abs(p.getY(2)-lens.position.y)<1e-6 && Math.abs(p.getZ(2)-stop.position.z)<1e-6 &&
        new THREE.Box3().setFromObject(sample).containsPoint(point(p,p.count-1)),'selected ray passes slit to sample plane');
      check(new THREE.Box3().setFromObject(stop).containsPoint(point(q,q.count-1)) &&
        new THREE.Box3().setFromObject(rejected).containsPoint(point(r,r.count-1)),'unselected rays terminate at physical stops');
      let reflected = 0, diffracted = 0;
      for (let i = 0; i < 80; i++) {
        step(i * 2.6 / 80, 1);
        const specular = zero.material.opacity > 0.1;
        const split = plus.material.opacity > 0.1 && minus.material.opacity > 0.1;
        check(specular !== split && spot.visible===split, 'exclusive GLV reflection or diffraction');
        check(Math.abs(plus.material.opacity - minus.material.opacity) < 1e-6, 'paired diffraction orders');
        if (specular) reflected++; else diffracted++;
        for (let j = 0; j < pos.count; j++) {
          lowest = Math.min(lowest, pos.getZ(j));
          highest = Math.max(highest, pos.getZ(j));
        }
      }
      check(reflected > 0 && diffracted > 0, 'both GLV optical states during one sweep');
      console.log('GLV sweep states', { reflected, diffracted });
      const aperture = model.getObjectByName('Collimated source aperture');
      check(aperture, 'source aperture');
      const axis = new THREE.Vector3(0,1,0).applyQuaternion(aperture.quaternion);
      const target = new THREE.Vector3(-0.77,0.77,0.048).sub(aperture.position).normalize();
      check(axis.dot(target) > 0.99999, 'collimated incident axis');
      const electrodes = model.getObjectByName('Lower electrodes');
      check(electrodes?.count === 42, 'electrode count');
      const bounds = new THREE.Box3().setFromObject(electrodes);
      check(lowest > Math.max(0.0075, bounds.max.z) && highest - lowest > 0.03, 'ribbon stroke or electrode clearance');
    }
    if (id === 'photochromic-paint') {
      const indicator = model.getObjectByName('Write indicator');
      const sample = t => {
        step(t, 1);
        check(indicator.visible === (t < 2.2), 'writer at ' + t);
        const writer = model.getObjectByName('Photochromic writer');
        const aim = new THREE.Vector3(0,0,1).applyQuaternion(writer.quaternion);
        const aperture = writer.getObjectByName('Writing aperture');
        check(aperture, 'writing aperture');
        const target = new THREE.Vector3(0,0.91,-0.036).sub(aperture.getWorldPosition(new THREE.Vector3())).normalize();
        check(aim.dot(target) > 0.99999, 'projector optical axis');
        const base = new THREE.Box3().setFromObject(model.getObjectByName('Photochromic instrument base'));
        const foot = new THREE.Box3().setFromObject(model.getObjectByName('Photochromic swivel foot'));
        check(foot.min.x >= base.min.x && foot.max.x <= base.max.x &&
          foot.min.z >= base.min.z && foot.max.z <= base.max.z &&
          Math.abs(foot.min.y-base.max.y)<0.002,'swivel foot supported by common base');
        return piece.surface.toDataURL();
      };
      const surface = piece.surface;
      const readRed = () => surface.getContext('2d').getImageData(0,0,surface.width,surface.height).data;
      const blank = sample(0), background = readRed(), writing = sample(1), held = sample(3), full = readRed();
      const stable = sample(7), fading = sample(11), faded = readRed();
      // Compare residual colour against its own fully exposed pixel, ignoring antialiased edges.
      // At the same time the later-written right half must retain more of its colour.
      const sums = [0, 0], n = [0, 0];
      for (let i=0; i<full.length; i+=4) {
        const delta = background[i] - full[i];
        if (delta < 80) continue;
        const side = (i/4)%surface.width < surface.width/2 ? 0 : 1;
        sums[side] += (background[i]-faded[i])/delta;
        n[side]++;
      }
      check(n.every(v=>v>0) && sums[1]/n[1] > sums[0]/n[0] + 0.1, 'later exposed columns retain more colour');
      check(blank !== writing && writing !== held && held === stable &&
        held !== fading && blank === sample(13.8), 'write, hold or fade');
    }
    if (id === 'ferrofluid-display') {
      const drops = model.getObjectByName('Magnetic droplets');
      const bars = model.getObjectByName('Propagation bars');
      const stems = model.getObjectByName('Propagation stems');
      check(bars?.count > 0 && stems?.count >= bars.count / 2 && stems.count <= bars.count / 2 + 4, 'T/I propagation element counts');
      const front = new THREE.Box3().setFromObject(model.getObjectByName('Liquid cell front glass'));
      const rear = new THREE.Box3().setFromObject(model.getObjectByName('Liquid cell rear glass'));
      const seal = new THREE.Box3().setFromObject(model.getObjectByName('Liquid cell perimeter seal'));
      check(front.min.z > rear.max.z && Math.abs(seal.min.z-rear.max.z)<0.002 &&
        Math.abs(seal.max.z-front.min.z)<0.002,'liquid cell sealed between glass plates');
      const peripheral=model.getObjectByName('Peripheral magnetic return structures');
      check(peripheral && peripheral.children.length>0,'schematic magnetic return and selectors');
      const hardware=new THREE.Box3().setFromObject(peripheral);
      drops.geometry.computeBoundingBox();
      const positions = () => Array.from({ length: drops.count }, (_, i) => {
        const m=drops.instanceMatrix.array, x=m[16*i+12], y=m[16*i+13], z=m[16*i+14];
        const bounds=drops.geometry.boundingBox.max;
        const rx=bounds.x*Math.abs(m[16*i]),ry=bounds.y*Math.abs(m[16*i+5]),rz=bounds.z*Math.abs(m[16*i+10]);
        check(z-rz>rear.max.z && z+rz<front.min.z,'droplet clearance between glass plates');
        check(x-rx>front.min.x+0.035 && x+rx<front.max.x-0.035 &&
          y-ry>front.min.y+0.035 && y+ry<front.max.y-0.035,'droplet contained within perimeter seal');
        check(z-rz>hardware.max.z,'droplet clears magnetic return hardware');
        return x;
      }).join(',');
      const Clock = globalThis.Date;
      try {
        let minute = 59;
        globalThis.Date = class extends Clock {
          constructor() { super(2026, 0, 1, 12, minute, 0); }
        };
        step(48, 1);
        step(58, 1);
        const before = positions();
        minute++;
        step(60, 1);
        check(before === positions(), 'premature minute change');
        for (let i = 0; i <= 120; i++) {step(64 + i / 20, 1);positions();}
        const after = positions();
        step(71.9, 1);
        check(after !== before && after === positions(), 'minute transition or hold');
      } finally {
        globalThis.Date = Clock;
      }
    }

    if (id === 'mechanical-television') {
      // Each field must bring all thirty apertures past the hood in turn.
      const disc = model.getObjectByName('Nipkow disc');
      for (let i = 0; i <= 30; i++) {
        step(50 + i / (30 * 12.5), 1);
        const phase = disc.rotation.z + i * Math.PI / 15;
        check(Math.abs(Math.sin(phase / 2)) < 1e-6, 'disc phase at line ' + i);
      }
    }
    if (id === 'hidden-lcd') {
      const ring = model.getObjectByName('Analyser ring');
      const wheel = model.getObjectByName('Drive wheel');
      check(Math.abs(ring.position.distanceTo(wheel.position) - 0.36) < 1e-6, 'drive clearance');
      step(50, 1);
      const a = ring.rotation.z, b = wheel.rotation.z;
      for (let i = 1; i <= 20; i++) {
        step(50 + i, 1);
        const travel = (ring.rotation.z - a) * 0.334 + (wheel.rotation.z - b) * 0.026;
        check(Math.abs(travel) < 1e-6, 'slipping filter drive');
      }
      check(Math.abs(ring.rotation.z - a + 2 * Math.PI) < 1e-6, 'filter period');
    }
    if (id === 'retinal-display') {
      const beam = model.getObjectByName('Retinal scan');
      const pos = beam.geometry.attributes.position;
      for (let row = 0; row < 32; row++) for (const u of [0, 0.5, 0.99]) {
        step(64 + (row + u + 1e-6) / 22, 1);
        const x = pos.getX(1), y = pos.getY(1) - 1.05, z = pos.getZ(1);
        check(Math.abs(x - (0.5 - u) * 0.525) < 1e-5, 'horizontal scan');
        check(Math.abs(y - ((row + 0.5) / 32 - 0.5) * 0.525) < 1e-5, 'scan row');
        check(Math.abs(z + 0.68 - 0.13 * (x * x + y * y) / (0.42 ** 2)) < 1e-5, 'retinal focus');
      }
    }
    if (id === 'persistence-of-vision') {
      const leds = model.getObjectByName('Rotor emitters');
      const { position, uv } = leds.geometry.attributes;
      const centre = new THREE.Vector3(), v = new THREE.Vector3();
      const stride = position.count / 36;
      for (let frame = 0; frame < 12; frame++) {
        step(50 + frame / 60, 1);
        for (let i = 0; i < position.count; i += stride) {
          centre.set(0, 0, 0);
          for (let j = 0; j < stride; j++) centre.add(v.fromBufferAttribute(position, i + j));
          centre.divideScalar(stride).applyQuaternion(leds.parent.quaternion);
          check(Math.abs(2 * uv.getX(i) - 1 - centre.x) < 1e-5 &&
            Math.abs(2 * uv.getY(i) - 1 - centre.y) < 1e-5, 'rotor sampling');
        }
      }
    }
    if (id === 'integral-imaging') {
      // On the reconstructed picture a foreground dot moves left when
      // the observer moves right and down (in canvas coordinates) on rising.
      const centre = (x, y) => {
        camera.position.set(x, y, 2);
        camera.lookAt(0, 0.9, 0);
        camera.updateMatrixWorld();
        step(50, 1);
        const canvas = piece.surface;
        const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
        let sx = 0, sy = 0, n = 0;
        for (let i = 0; i < pixels.length; i += 4) {
          if (pixels[i] < 240 || pixels[i + 1] > 110) continue;
          sx += (i / 4) % canvas.width;
          sy += Math.floor(i / 4 / canvas.width);
          n++;
        }
        check(n > 0, 'missing foreground');
        return [sx / n, sy / n];
      };
      check(centre(-0.5, 0.9)[0] > centre(0.5, 0.9)[0], 'horizontal parallax');
      check(centre(0, 0.4)[1] < centre(0, 1.4)[1], 'vertical parallax');
    }
    if (id === 'electrowetting') {
      // Independently integrate the animated surface, including partially
      // retracted cells. The sealed tray has 0.199 units of clearance.
      const g = [...geometries].find(o => o.attributes.aDrop);
      const { position, aDrop, aState } = g.attributes;
      const points = Array.from({ length: position.count }, () => new THREE.Vector3());
      const tmp = new THREE.Vector3();
      let reference;
      for (let frame = 0; frame < 90; frame++) {
        step(50 + frame / 60, 1);
        for (let cell = 0; cell < aState.count; cell++) {
          points.forEach((p, i) => {
            p.fromBufferAttribute(position, i).lerp(tmp.fromBufferAttribute(aDrop, i), aState.getX(cell));
            p.y *= aState.getY(cell);
            check(p.y >= 0 && p.y < 0.199, 'oil height');
          });
          let volume = 0;
          const ix = g.index.array;
          for (let j = 0; j < ix.length; j += 3) {
            const a = points[ix[j]], b = points[ix[j + 1]], c = points[ix[j + 2]];
            const area = (b.z - a.z) * (c.x - a.x) - (b.x - a.x) * (c.z - a.z);
            check(area > 0, 'inverted oil surface');
            volume += area * (a.y + b.y + c.y) / 6;
          }
          reference ??= volume;
          maxOilError = Math.max(maxOilError, Math.abs(volume / reference - 1));
        }
      }
      check(maxOilError < 1e-5, 'oil volume drift ' + maxOilError);
    }
    for (const g of geometries) {
      for (const attr of Object.values(g.attributes)) check(attr.array.every(Number.isFinite), 'vertex data');
      if (g.index) check(g.index.array.every(i => i < g.attributes.position.count), 'triangle indices');
    }
  }
  return { models: ids.length, views, updates, maxOilError };
}

const checking = process.argv.includes('--check');
if (!checking) mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: checking ? ['--disable-gpu'] : [
  '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
] });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, timezoneId: 'UTC' });
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', msg => { if (msg.type() === 'error' && msg.text().includes('WebGL')) errors.push(msg.text()); });
  await page.clock.setFixedTime(new Date('2026-01-02T12:38:56Z'));
  await page.route(base, route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><canvas></canvas>' }));
  await page.goto(base);
  const ids = selected ?? await page.evaluate(async () => Object.keys((await import('/src/three/models/index.ts')).builders));
  for (const id of ids) if (!shots[id]) throw new Error('Missing comparison camera for ' + id);
  const details = checking || process.argv.includes('--details')
    ? JSON.parse(readFileSync(new URL('./detail-views.json', import.meta.url), 'utf8')) : null;
  if (checking) console.log(await page.evaluate(checkModels, { ids, details }));
  else if (details || process.argv.includes('--angles')) await inspect(page, ids, details);
  else await capture(page, ids);
  if (errors.length) throw new Error(errors.join('\n'));
} finally {
  await browser.close();
}

async function capture(page, ids) {
  const countsOnly = process.argv.includes('--counts');
  const studio = await page.evaluateHandle(async () => {
    const { Stage } = await import('/src/three/stage.ts');
    const { builders } = await import('/src/three/models/index.ts');
    const canvas = document.querySelector('canvas');
    const stage = new Stage(canvas);
    await stage.ready;
    stage.settle();
    return { stage, canvas, builders };
  });
  // Reuse the browser, room, PMREM and Stage across the matrix, but build a
  // fresh deterministic model for every case, exactly like a standalone capture.
  // This avoids dozens of SwiftShader/browser initializations per review.
  const cases = [];
  const add = (group, light, time, home, targets, minute = false) => {
    const dest = join(out, group, light, String(time), home ? 'home' : 'close');
    for (const id of targets.filter(id => ids.includes(id))) cases.push({ id, dest, phase: time, reviewLights: light, reviewHome: home, reviewMinuteChange: minute });
  };
  if (matrixMode) {
    for (const light of ['day', 'night']) {
      for (const time of matrixMode === 'full' ? [0, 1, 3, 7, 11, 13.8] : [3])
        for (const home of [false, true]) add('stage', light, time, home, ids);
      for (const time of matrixMode === 'full' ? [12, 16, 19, 21, 23] : [16, 19, 23])
        for (const home of matrixMode === 'full' ? [false, true] : [false]) add('minute-transition', light, time, home, ['ferrofluid-display'], true);
      for (const time of matrixMode === 'full' ? Array.from({ length: 13 }, (_, i) => Number((i / 5).toFixed(1))) : [0, 0.6])
        add('glv-sweep', light, time, false, ['grating-light-valve']);
      if (matrixMode === 'quick') for (const time of [11, 13.8])
        add('stage', light, time, false, ['photochromic-paint']);
    }
  } else for (const id of ids) cases.push({ id, dest: out, phase, reviewLights, reviewHome, reviewMinuteChange });
  const seen = new Set();
  for (const { id, dest, ...settings } of cases) {
    const key = join(dest, id);
    if (seen.has(key)) throw Error('Duplicate capture ' + key);
    seen.add(key);
    mkdirSync(dest, { recursive: true });
    const result = await studio.evaluate(({ stage, canvas, builders }, { id, hall, view, night, warmup, countsOnly, phase, reviewLights, reviewHome, reviewMinuteChange }) => {
      const Clock = globalThis.Date;
      try {
      const colours = ['', '#586067', '#d1481f', '#1f3fa6', '#dba51a', '#efe8d2', '#13827a', '#57409a'];
      let seed = 42;
      const random = Math.random;
      Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
      let piece;
      try { piece = builders[id](); } finally { Math.random = random; }
      if (countsOnly) stage.resize(390, 844);
      else if (warmup) stage.resize(740, 650);
      else stage.resize(760, 760);
      stage.setPiece(id, () => piece, warmup ? '#586067' : colours[hall], hall);
      stage.setLights(true, true);
      const update = t => piece.update?.({ t, lights: 1, camera: stage.look.camera });
      if (phase !== null) {
        update(0);
        // Latch the old minute before advancing the wall clock; the model shifts to the new minute during the next cycle.
        if (reviewMinuteChange) globalThis.Date = class extends Clock {
          constructor(...args) { super(...(args.length ? args : ['2026-01-02T12:39:00Z'])); }
          static now() { return new Clock('2026-01-02T12:39:00Z').getTime(); }
        };
      }
      else if (warmup) for (let i = 0; i < 50; i++) update(i / 30);
      else update(2.6);
      if (countsOnly) {
        stage.look.camera.updateMatrixWorld();
        update(warmup ? 2 : 2.8);
      } else stage.step(phase ?? (warmup ? 2 : 2.8));

      // A separate pass excludes the room, reflections and shadow maps.
      stage.renderer.render(piece.root, stage.look.camera);
      const { calls, triangles, lines, points } = stage.renderer.info.render;
      if (!calls || stage.renderer.getContext().isContextLost()) throw new Error('Empty render for ' + id);
      if (countsOnly) return { counts: { calls, triangles, lines, points } };
      if (!warmup) stage.resize(620, 460);
      stage.look.goHome();
      if (reviewLights !== null) stage.setLights(reviewLights === 'day', true);
      else if (night) stage.setLights(false, true);
      if (!reviewHome && typeof view === 'string') {
        if (!piece.views?.[view]) throw new Error('Unknown view ' + view + ' for ' + id);
        stage.look.goView(view, true);
      } else if (!reviewHome) {
        const [x, y, z, tx, ty, tz, fov] = view;
        piece.views = { ...piece.views, comparison: { at: [x, y, z], to: [tx, ty, tz], fov } };
        stage.look.goView('comparison', true);
      }
      stage.step(phase ?? (warmup ? 2.2 : 2.8));
      if (!calls || stage.renderer.getContext().isContextLost()) throw new Error('Empty render for ' + id);
      return { image: canvas.toDataURL('image/webp', warmup ? 0.96 : 0.92), counts: { calls, triangles, lines, points } };
      } finally { globalThis.Date = Clock; }
    }, { id, countsOnly, ...shots[id], ...settings });
    console.log(matrixMode ? key : id, result.counts);
    if (!countsOnly) writeFileSync(join(dest, id + '.webp'), Buffer.from(result.image.split(',')[1], 'base64'));
    writeFileSync(join(dest, id + '.json'), JSON.stringify(result.counts) + '\n');
  }
  if (matrixMode) {
    const expected = ids.length * (matrixMode === 'full' ? 24 : 4) +
      (ids.includes('ferrofluid-display') ? (matrixMode === 'full' ? 20 : 6) : 0) +
      (ids.includes('grating-light-valve') ? (matrixMode === 'full' ? 26 : 4) : 0) +
      (matrixMode === 'quick' && ids.includes('photochromic-paint') ? 4 : 0);
    if (seen.size !== expected) throw Error(`Expected ${expected} matrix captures, got ${seen.size}`);
    writeFileSync(join(out, 'matrix-manifest.json'), JSON.stringify({ mode: matrixMode, captures: cases.map(({ id, dest, ...settings }) => ({ id, dest, ...settings })) }, null, 2) + '\n');
    console.log(matrixMode, seen.size, 'matrix captures');
  }
}

// Neutral inspection lighting, no plinth or floor. Fit the same physical envelope
// at every angle, ignoring virtual scenes behind windows as Stage.setPiece does.
async function inspect(page, ids, details) {
  const studio = await page.evaluateHandle(async details => {
    const { THREE, footprint } = await import('/src/three/kit.ts');
    const { builders } = await import('/src/three/models/index.ts');
    const { RoomEnvironment } = await import('/node_modules/three/examples/jsm/environments/RoomEnvironment.js');
    const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: true, preserveDrawingBuffer: true });
    if (details) renderer.setSize(600, 420);
    else renderer.setSize(288, 240);
    renderer.toneMapping = THREE.NeutralToneMapping;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xb0b7bd);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    scene.environment = pmrem.fromScene(room).texture;
    scene.environmentIntensity = 0.28;
    room.dispose();
    pmrem.dispose();
    const key = new THREE.DirectionalLight(0xfff8ee, 1.5);
    key.position.set(3, 5, 4);
    scene.add(key, new THREE.HemisphereLight(0xffffff, 0xadc4dd, 0.65));
    if (details) {
      // A fill opposite the key brings out detail on the backs of dark enclosures.
      const fill = new THREE.DirectionalLight(0xf4f8ff, 1.3);
      fill.position.set(-3, 2, -5);
      scene.add(fill);
    }
    return { THREE, footprint, builders, renderer, scene };
  }, !!details);
  for (const id of ids) {
    if (details && !details[id]) throw new Error('Missing detail camera for ' + id);
    const strip = await studio.evaluate(({ THREE, footprint, builders, renderer, scene }, { id, detail }) => {
      let seed = 42;
      const random = Math.random;
      Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
      const piece = builders[id]();
      Math.random = random;
      const root = piece.root;
      const box = footprint(root);
      const centre = box.getCenter(new THREE.Vector3());
      scene.add(root);
      const views = detail ? [[0, 0]] : [[0, 6], [64, 17], [162, 12], [-84, 4], [24, 70], [-135, -32]];
      const canvas = document.createElement('canvas');
      const { width, height } = renderer.domElement;
      canvas.width = width * views.length;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      const camera = new THREE.PerspectiveCamera(34, width / height, 0.005, 200);
      const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      views.forEach(([az, el], index) => {
        if (detail) {
          const [x, y, z, tx, ty, tz, fov] = detail.camera;
          camera.position.set(x, y, z);
          camera.lookAt(tx, ty, tz);
          camera.fov = fov;
          camera.updateProjectionMatrix();
        } else {
          const dir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - el), THREE.MathUtils.degToRad(az));
          camera.position.copy(centre).add(dir);
          camera.lookAt(centre);
          const inverse = camera.quaternion.clone().invert();
          let distance = 0;
          for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
            const p = new THREE.Vector3(x, y, z).sub(centre).applyQuaternion(inverse);
            distance = Math.max(distance, p.z + 1.08 * Math.max(Math.abs(p.x) / camera.aspect, Math.abs(p.y)) / slope);
          }
          camera.position.copy(centre).addScaledVector(dir, distance);
        }
        camera.updateMatrixWorld();
        piece.update?.({ camera, lights: 1, t: detail?.time ?? 2.8 });
        renderer.render(scene, camera);
        if (!renderer.info.render.calls || renderer.getContext().isContextLost()) throw new Error('Empty render for ' + id);
        ctx.drawImage(renderer.domElement, width * index, 0);
      });
      scene.remove(root);
      root.traverse(o => {
        o.geometry?.dispose();
        if (o.isInstancedMesh) o.dispose();
        for (const mat of [o.material].flat().filter(Boolean)) {
          for (const v of Object.values(mat)) if (v?.isTexture) v.dispose();
          mat.dispose();
        }
      });
      return canvas.toDataURL('image/webp', 0.94);
    }, { id, detail: details?.[id] });
    writeFileSync(join(out, id + (details ? '-detail.webp' : '-angles.webp')), Buffer.from(strip.split(',')[1], 'base64'));
    console.log(id);
  }
}
