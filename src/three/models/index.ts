import type { Built } from '../kit';
import * as board from './board';
import * as drones from './drones';
import * as h1 from './h1';
import * as h2 from './h2';
import * as h3 from './h3';
import * as h4 from './h4';
import * as h4b from './h4b';
import * as h5 from './h5';
import * as h6 from './h6';
import * as h7 from './h7';
import * as room from './cave';
import * as ghost from './ghost';
import * as obscura from './obscura';
import * as shadows from './shadows';

/** One builder per piece id. CI fails if a piece in the data has no entry here. */
export const builders: Record<string, () => Built> = {
  'split-flap': board.splitFlap,
  'flip-disc': h1.flipDisc,
  'water-curtain': h1.waterCurtain,
  'mechanical-television': h1.nipkow,
  'kinetic-mirror': h1.kineticMirror,
  'shape-display': h1.shapeDisplay,
  'braille-display': h1.braille,
  'drone-show': drones.droneShow,
  'ferrofluid-display': h1.ferrofluidDisplay,
  'cathode-ray-tube': h2.crt,
  'colour-wheel-television': h2.colourWheel,
  'vector-display': h2.vector,
  'storage-tube': h2.storageTube,
  'nixie-tube': h2.nixie,
  'vacuum-fluorescent': h2.vfd,
  'numitron': h2.numitron,
  'plasma-panel': h2.plasma,
  'field-emission': h2.fed,
  'neon-sign': h2.neonSign,
  'news-zipper': h2.newsZipper,
  'eggcrate': h2.eggcrate,
  'led-display': h3.led,
  'oled': h3.oled,
  'microled': h3.microled,
  'quantum-dot': h3.quantumDots,
  'thin-film-el': h3.tfel,
  'transparent-display': h3.transparent,
  'flexible-display': h3.flexible,
  'camera-obscura': obscura.cameraObscura,
  'shadow-play': shadows.shadowPlay,
  'magic-lantern': h4b.magicLantern,
  'liquid-crystal': h4.lcd,
  'hidden-lcd': h4.hiddenLcd,
  'switchable-glass': h4.switchableGlass,
  'micromirror': h4.dmd,
  'lcos': h4.lcos,
  'eidophor': h4.eidophor,
  'scanned-laser': h4.laserScan,
  'scanning-fiber': h4.scanningFiber,
  'projection-mapping': h4.projectionMapping,
  'grating-light-valve': h4.gratingLightValve,
  'gyricon': h5.gyricon,
  'electrophoretic-ink': h5.eink,
  'cholesteric-lcd': h5.chlcd,
  'electrowetting': h5.electrowetting,
  'interferometric-modulator': h5.imod,
  'electrochromic': h5.electrochromic,
  'photochromic-paint': h5.photochromicPaint,
  'peppers-ghost': ghost.peppersGhost,
  'lancework': h6.lancework,
  'fog-screen': h6.fogScreen,
  'illusion-transmitter': h6.illusionTransmitter,
  'persistence-of-vision': h6.pov,
  'swept-volume': h6.sweptVolume,
  'static-volume': h6.staticVolume,
  'optical-trap': h6.opticalTrap,
  'acoustic-levitation': h6.acousticLev,
  'laser-plasma': h6.laserPlasma,
  'aerial-imaging-plate': h6.aerialImagingPlate,
  'stereoscope': h7.stereoscope,
  'parallax-barrier': h7.parallaxBarrier,
  'stereo-glasses': h7.stereoGlasses,
  'lenticular': h7.lenticular,
  'integral-imaging': h7.integral,
  'holography': h7.hologram,
  'reflection-hologram': h7.reflectionHologram,
  'head-mounted': h7.hmd,
  'cave': room.cave,
  'retinal-display': h7.retinal,
  'head-up': h7.hud,
};
