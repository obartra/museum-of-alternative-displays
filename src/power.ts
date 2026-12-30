/** What this device and this visitor can bear: low power, saved data, less motion, and whether 3D may start without being asked. */
const KEY = 'calm';
const saving = (): boolean => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
/** Low power, as the visitor set it on the settings page: nothing eases, and the hall waits until it is asked for. */
export const lowPower = (): boolean => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
export function setLowPower(on: boolean): void { try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch { /* a browser that keeps nothing */ } }

const motion = matchMedia('(prefers-reduced-motion: reduce)');
/** Every movement is a cut: for whoever asked for less motion, or for a page that spares the battery. */
export const still = (): boolean => motion.matches || lowPower();
/** `?gl=force` and `?gl=off` in the address override what the device says of itself. */
export const asked3d = (): string | null => { const v = new URLSearchParams(location.search).get('gl'); return v === 'force' || v === 'off' ? v : null; };

let hardware: boolean | undefined;
/**
 * Whether the hall may start by itself. Not when the browser would draw it in software, which is slow enough to freeze
 * a page, and not when the visitor has asked to save data or power. It then waits behind a key.
 */
export function wants3d(): boolean {
  const asked = asked3d();
  if (asked) return asked === 'force';
  if (lowPower() || saving()) return false;
  if (hardware === undefined) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
      // some browsers hand over a software renderer without calling it a caveat: ask it for its name as well
      const info = gl?.getExtension('WEBGL_debug_renderer_info');
      const name = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
      hardware = !!gl && !/swiftshader|llvmpipe|software|basic render/i.test(name);
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch { hardware = false; }
  }
  return hardware;
}
