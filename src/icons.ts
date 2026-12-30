/** The signs on the keys. Each stands beside its word, never in place of it. */
const P = {
  turn: '<path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6"/><path d="M18 2v5h-5M6 22v-5h5"/>',
  up: '<path d="M12 20V5M5.5 11L12 4.5l6.5 6.5"/>',
  closer: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/>',
  dark: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  light: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/>',
  next: '<path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"/>',
  back: '<path d="M20 12H5M11 5.5L4.5 12l6.5 6.5"/>',
  out: '<path d="M10 4H5v16h5M9 12h11M15 6.5l5.5 5.5-5.5 5.5"/>',
  find: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  halls: '<path d="M4 21V9l8-6 8 6v12M9 21v-7h6v7"/>',
  language: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  about: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/>',
  glasses: '<path d="M2 7h20M2 7v7.5a2 2 0 0 0 2 2h3.6a2 2 0 0 0 1.9-1.4L10.6 12h2.8l1.1 3.1a2 2 0 0 0 1.9 1.4H20a2 2 0 0 0 2-2V7"/>',
  worn: '<path fill="#ff4a3d" stroke="none" d="M2 7h9.2v5h-.6l-1.1 3.1a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2z"/><path fill="#19d3e6" stroke="none" d="M22 7h-9.2v5h.6l1.1 3.1a2 2 0 0 0 1.9 1.4H20a2 2 0 0 0 2-2z"/><path d="M2 7h20M2 7v7.5a2 2 0 0 0 2 2h3.6a2 2 0 0 0 1.9-1.4L10.6 12h2.8l1.1 3.1a2 2 0 0 0 1.9 1.4H20a2 2 0 0 0 2-2V7"/>',
  full: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
  small: '<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>',
  left: '<path d="M15 4.5 7.5 12l7.5 7.5"/>',
  right: '<path d="M9 4.5l7.5 7.5L9 19.5"/>',
  play: '<path d="M7 4.5v15L19.5 12z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
} as const;
export type Icon = keyof typeof P;
/** `ic--way` is turned round where a language is written from right to left. */
export const icon = (name: Icon): string => `<svg class="ic${name === 'next' || name === 'back' || name === 'out' ? ' ic--way' : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${P[name]}</svg>`;
