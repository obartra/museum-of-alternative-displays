import at from './data/door-signs.json';
import { halls } from './data/halls';
import { esc } from './html';
import { said } from './i18n';

/**
 * The names on the signs over the doorways, in the picture on the door. The picture is taken with the names left off
 * (scripts/door.mjs), and they are lettered here in the language in use, as the hall itself letters them
 * (`plate` in src/three/walk/hall.ts). The nearest sign is that of hall 2.
 */
const LEFT = 264, ROOM = 818, BIG = 150;
const pad = document.createElement('canvas').getContext('2d')!;
export function doorSigns(): string {
  const face = getComputedStyle(document.documentElement).getPropertyValue('--display').trim();
  return at.map(([x, y, w, h], i) => {
    const hall = halls[i + 1];
    // past the third doorway a sign is a few dots wide
    if (!hall || w < 1.2) return '';
    const name = said.hall(hall).name.toLocaleUpperCase(document.documentElement.lang);
    pad.font = `800 ${BIG}px ${face}`;
    const size = Math.min(BIG, Math.floor((BIG * ROOM) / pad.measureText(name).width));
    return `<svg class="door__sign" viewBox="0 0 1152 320" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-hidden="true"><text x="${LEFT}" y="${160 + size * 0.36}" font-size="${size}" fill="${hall.id === 4 || hall.id === 5 ? '#14171a' : '#fff'}">${esc(name)}</text></svg>`;
  }).join('');
}
