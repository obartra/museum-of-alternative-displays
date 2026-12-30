import at from './data/door-signs.json';
import { hallById, halls } from './data/halls';
import { pieceById } from './data/pieces';
import { esc } from './html';
import { said } from './i18n';

/**
 * The names on the signs over the doorways, in the picture on the door. The picture is taken with the names left off
 * (scripts/door.mjs), and they are lettered here in the language in use, as the hall itself letters them
 * (`plate` in src/three/walk/hall.ts). The nearest sign is that of hall 2.
 */
const LEFT = 264, ROOM = 818, BIG = 150;
const pad = document.createElement('canvas').getContext('2d')!;
/** The name of a hall as its sign has it, in the measures of the sign: 1152 by 320. */
export function signText(no: number): string {
  const face = getComputedStyle(document.documentElement).getPropertyValue('--display').trim(), hall = hallById(no), name = said.hall(hall).name.toLocaleUpperCase(document.documentElement.lang);
  pad.font = `800 ${BIG}px ${face}`;
  const size = Math.min(BIG, Math.floor((BIG * ROOM) / pad.measureText(name).width));
  return `<text x="${LEFT}" y="${160 + size * 0.36}" font-size="${size}" fill="${no === 4 || no === 5 ? '#14171a' : '#fff'}">${esc(name)}</text>`;
}
/** The name over the doorway of a room, which is that of the piece in it, in the same measures. */
export function roomText(id: string): string {
  const face = getComputedStyle(document.documentElement).getPropertyValue('--display').trim(), piece = pieceById(id)!, name = said.piece(piece).name.toLocaleUpperCase(document.documentElement.lang), big = 260, room = 1152 - 74 + 60 - 60 - 70;
  pad.font = `800 ${big}px ${face}`;
  const wide = pad.measureText(name).width, size = wide > room ? Math.floor((big * room) / wide) : big;
  return `<text x="576" y="${160 + size * 0.36}" font-size="${size}" text-anchor="middle" fill="${piece.hall === 4 || piece.hall === 5 ? '#14171a' : '#fff'}">${esc(name)}</text>`;
}
export const doorSigns = (): string => at.map(([x, y, w, h], i) => (
  // past the third doorway a sign is a few dots wide
  !halls[i + 1] || w < 1.2 ? '' : `<svg class="door__sign" viewBox="0 0 1152 320" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-hidden="true">${signText(halls[i + 1].id)}</svg>`)).join('');
