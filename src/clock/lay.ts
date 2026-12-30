import { signs } from './board';
import { wide as widths } from './wide';

/**
 * The time on a picture of a clock. The picture is taken without its hours and minutes, and what each of the ten figures changes in it
 * is kept in a strip. Here it is worked out which part of the strip goes where at a given time: in the hall the graphics card lays them on
 * (src/three/walk/clocks.ts), on the pages src/clock/face.ts does. The pictures, the strips and the tables are made by `scripts/clocks.py`.
 */
export interface Side {
  /** Where each figure lies in the strip: left, top, width, height, in dots. In a clock that is set in type, the colon comes last. */
  cells: number[][];
  /** Seen through a lens each figure is another, and one may change more than one part of the picture: which of the text it is, where it goes, and at which cell its figures begin. */
  each?: number[][];
  /** Where the four of the hours and minutes stand in the picture, where that is always the same. Some show the minutes only. */
  places?: (number[] | null)[];
  /** A board of many signs: from a dot of the picture to a column and a row of it, as three rows of three numbers, and where the first of its signs lies in the strip. The others follow it. */
  grid?: number[]; sign?: number[];
  /** In a line of type the place of each depends on the others, as they are not equally wide: from a place along the line to one in the picture, how much further each reaches at both ends because it leans, how high it reaches, and between which ends the line is seen. */
  line?: number[]; top?: number[]; foot?: number[]; clip?: number[];
}
export interface Clock {
  /** How many rows of dots the strip has. */
  rows: number;
  /** Whether the figures change what the piece hides behind it. */
  cover?: boolean;
  /** Set in type: its weight, the width it may take in heights of the type, and how many characters. */
  type?: [number, number, number];
  /** Each place has figures of its own: they start at these numbers in `cells`. */
  own?: number[][];
  /** From in front, and from round either side. */
  sides: (Side | null)[];
  hands?: Hands;
  /** What is behind the figures is not the same colour everywhere: the strip says how much they cover, and this is their own colour on each side, as shares of the whole range. */
  paint?: { day: (number[] | null)[]; night: (number[] | null)[] };
}

/** A clock with hands is photographed without the two of the hours and minutes. They are drawn. */
export interface Hands {
  /** On each side the middle of the face, and from there to the tip of the one of the minutes at noon and at a quarter past. */
  sides: (number[] | null)[];
  /** How wide they are there, the one of the hours first. */
  wide: (number[] | null)[];
  /** How long the one of the hours is, and how far both reach back past the middle, as shares of the one of the minutes. */
  long: number; back: number;
  /** What each adds to the picture, or takes from it. */
  ink: { day: number[][]; night: number[][] };
}

/** Which sign stands where on the board at this time, row after row. */
export { COLS, ROWS, DRUM } from './board';
export const board = signs;

const AT = [0, 1, 3, 4], CROP = 8, MORE = 0.06;
export interface Place { /** Its part of the strip. */ cell: number[]; x: number; y: number; w: number; h: number }

/** Where the figures of this time go in the picture of one side, in dots from its upper left corner. */
export function places(c: Clock, view: number, text: string): Place[] {
  const side = c.sides[view], out: Place[] = [];
  if (!side) return out;
  if (side.each) return side.each.map(([at, x, y, w, h, first]) => ({ cell: side.cells[first + Number(text[at])], x, y, w, h })).filter((p) => p.cell);
  const cellOf = (i: number, ch: string) => side.cells[(c.own ? c.own[i][0] - c.own[i][1] : 0) + (ch === ':' ? (c.own ? 0 : 10) : Number(ch))];
  if (side.places) { AT.forEach((p, i) => { const cell = cellOf(i, text[p]), at = side.places![i]; if (cell && at) out.push({ cell, x: at[0], y: at[1], w: at[2], h: at[3] }); }); return out; }
  const [weight, most, long] = c.type!, wide = [...text.slice(0, long)].map((ch) => widths[weight][ch === ':' ? 10 : Number(ch)]), all = wide.reduce((a, b) => a + b, 0), k = most ? Math.min(1, most / all) : 1;
  const [a, b, d, lean] = side.line!, [lo, hi] = side.clip!, X = (u: number) => (a + b * u) / (1 + d * u);
  let u = (-all / 2) * k;
  wide.forEach((w, i) => {
    const x0 = X(u - MORE), x1 = X(u + w * k + MORE), m = u + (w * k) / 2, y = side.top![0] + side.top![1] * m - CROP, foot = side.foot![0] + side.foot![1] * m + CROP;
    const cell = cellOf(i, text[i]), left = Math.min(x0, x1) - lean, far = Math.abs(x1 - x0) + 2 * lean, from = Math.max(left, lo), to = Math.min(left + far, hi);
    if (cell && to > from) out.push({ cell: [cell[0] + ((from - left) / far) * cell[2], cell[1], ((to - from) / far) * cell[2], cell[3]], x: from, y, w: to - from, h: foot - y });
    u += w * k;
  });
  return out;
}

/** From where to where the two hands go at this time, and how wide they are: the one of the hours first. None where there are none to be seen. */
export function turned(c: Clock, view: number, text: string): { from: [number, number]; to: [number, number]; wide: number }[] {
  const at = c.hands?.sides[view], how = c.hands?.wide[view];
  if (!at || !how) return [];
  const h = Number(text.slice(0, 2)), m = Number(text.slice(3, 5)), [x, y, ux, uy, rx, ry] = at, { long, back } = c.hands!;
  return [[((h % 12) + m / 60) / 12, long], [m / 60, 1]].map(([go, reach], i) => {
    const a = Math.cos(go * 2 * Math.PI), b = Math.sin(go * 2 * Math.PI), dx = ux * a + rx * b, dy = uy * a + ry * b;
    return { from: [x - dx * back, y - dy * back], to: [x + dx * reach, y + dy * reach], wide: how[i] };
  });
}
