/**
 * What stands on the departures board of the split-flap at a given time, for its pictures. The board is a model that turns its own flaps,
 * and this says the same as `timetable` in src/three/models/board.ts does: `npm run validate` compares the two.
 */
export const COLS = 35, ROWS = 9;
/** What a flap can show, in the order in which the figures lie in the strip. */
export const DRUM = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:';

const CITIES = ['BARCELONA', 'UDINE', 'LIEGE', 'LLEIDA', 'PARIS', 'MILANO', 'GIRONA', 'PRAHA', 'LISBOA', 'ZURICH', 'VALENCIA', 'TRIESTE', 'MADRID', 'WIEN', 'MARSEILLE', 'TORINO', 'SEVILLA', 'LYON', 'NAPOLI', 'BOLOGNA'];
const LINES = ['R4', 'IC', 'R12', 'AVE', 'EC', 'R5'];
const some = (n: number, salt: number) => { const x = Math.sin(n * 12.9898 + salt * 78.233) * 43758.5453; return x - Math.floor(x); };
/** The next trains: one leaves in two minutes out of three. Between them, now and then, one is sent to another platform. */
function timetable(h: number, m: number, s: number): string[] {
  const at = h * 60 + m, rows: string[] = [];
  for (let k = at + 1; rows.length < ROWS; k++) {
    const t = k % 1440;
    if (some(t, 1) < 0.34) continue;
    const moved = s >= 30 && Math.floor(some(at, 5) * ROWS) === rows.length ? 1 : 0;
    const n = (t * 7 + Math.floor(t / 20)) % CITIES.length, city = CITIES[n], via = CITIES[(n + 1 + Math.floor(some(t, 4) * (CITIES.length - 1))) % CITIES.length], line = LINES[Math.floor(some(t, 2) * LINES.length)];
    rows.push(`${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')} ${city.padEnd(9)} VIA ${via.padEnd(9)} ${line.padEnd(3)} ${1 + ((Math.floor(some(t, 3) * 9) + moved * 4) % 9)}`);
  }
  return rows;
}

/** Which sign stands on each flap at this time, row after row. */
export function signs(text: string): Uint8Array {
  const [h, m, s] = text.split(':').map(Number), out = new Uint8Array(COLS * ROWS);
  if (Number.isNaN(h + m)) return out;
  timetable(h, m, s).forEach((row, r) => { for (let c = 0; c < COLS; c++) out[r * COLS + c] = Math.max(0, DRUM.indexOf(row[c] ?? ' ')); });
  return out;
}
