import { esc } from './html';
import type { Words } from './classroom';

// Side and plan views of the desk setups. The teacher text alongside each
// drawing gives the instructions. Measurements refer to the real apparatus.
const ink = '#203035', green = '#87c9b9', flame = '#ea582f', gold = '#ffcb52', sheet = '#fffffa';
const path = (d: string, fill = 'none') => `<path d="${d}" fill="${fill}"/>`;
const dot = (x: number, y: number, r: number, fill = ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const box = (x: number, y: number, w: number, h: number, fill = sheet, rx = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const label = (x: number, y: number, text: string, size = 15) =>
  `<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="650" fill="${ink}" stroke="none" text-anchor="middle">${esc(text)}</text>`;
const place = (x: number, y: number, angle: number, body: string) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})">${body}</g>`;
const guide = (d: string) => `<path d="${d}" stroke-dasharray="4 5" stroke="#647674"/>`;
const arrow = (d: string) => `<path d="${d}" stroke="${flame}" stroke-width="3"/>`;
const eye = path('M-18 0Q0 -20 18 0Q0 20 -18 0Z', sheet) + dot(0, 0, 7, green) + dot(0, 0, 2);
const torch = box(0, -8, 41, 16, green) + path('M31 -8L43 -14H52V14H43L31 8Z', ink) + box(47, -13, 6, 26, gold) + path('M8 -4H19');
const glasses = box(-51, -14, 45, 28, green, 9) + box(6, -14, 45, 28, green, 9) + path('M-6 -4Q0 -10 6 -4M-55 -10H55M-41 5L-34 -2M15 5L22 -2');
type Ui = Words['ui'];
const setups: Record<string, (ui: Ui) => string> = {
  'drone-show': (ui) =>
    label(180, 19, ui('teach.diagram.above'), 14) + box(176, 31, 8, 100, '#cae7e4') +
    label(180, 150, ui('teach.diagram.sleeve')) + place(40, 81, 0, eye) + place(320, 81, 0, eye) +
    guide('M63 81H174M186 81H297') + label(113, 66, '21:05', 22) +
    `<g transform="translate(360 0) scale(-1 1)">${label(113, 66, '21:05', 22)}</g>`,
  'camera-obscura': (ui) =>
    place(18, 83, 0, torch) + guide('M71 83H182M188 83H262') +
    box(184, 53, 92, 60, '#dbba88') + box(180, 51, 10, 64, '#bac4c8') +
    box(270, 51, 10, 64) + path('M194 53V113M266 53V113') + dot(181, 83, 2) +
    place(322, 83, 0, eye) + path('M71 117V127M71 122H180M180 117V127M184 32V42M184 37H276M276 32V42') +
    label(126, 145, '1 m') + label(230, 27, '10 cm') + label(108, 44, ui('teach.diagram.foil'), 13) + guide('M159 46L180 55') + label(278, 137, ui('teach.diagram.paper'), 12),
  'shadow-play': (ui) =>
    path('M82 40L276 145V12Z M82 124L276 19V152Z', '#ffedb9') +
    path('M180 92L276 145V97L189 71Z M180 72L276 19V67L189 93Z', '#b8afa0') +
    place(31, 26, 16, torch) + place(31, 138, -16, torch) +
    box(276, 10, 10, 144) + box(276, 19, 10, 48, ink) + box(276, 97, 10, 48, ink) +
    dot(186, 82, 11, gold) + dot(186, 82, 3) + label(187, 17, ui('teach.diagram.pencil')) + guide('M186 22V67') +
    label(322, 87, ui('teach.diagram.paper'), 13),
  'liquid-crystal': (ui) =>
    path('M65 122L170 101L254 125L148 148Z', sheet) + guide('M75 41V122M252 40V119') +
    path('M75 96L180 75L261 99L156 120Z', '#85b3c2') +
    path('M114 66L219 45L300 69L195 90Z', '#ceebe4') + path('M173 54L192 51L234 81L216 85Z', gold) +
    path('M75 35L180 14L261 38L156 59Z', '#85b3c2') + arrow('M108 74H49M56 67L49 74L56 81') +
    label(306, 112, ui('teach.diagram.tape'), 13) + guide('M274 99L233 79'),
  'hidden-lcd': () =>
    box(70, 18, 160, 131, green, 9) + box(81, 33, 138, 42, '#e2e8c5') + label(150, 64, '8 8 8 8', 26) +
    [0,1,2,3].map(i => box(85+i*34, 86, 27, 21, sheet) + box(85+i*34, 113, 27, 21, i === 3 ? gold : sheet)).join('') +
    `<g fill-opacity=".72">${box(150, 15, 98, 102, '#70a0b6')}</g>` +
    arrow('M262 30Q310 30 310 78M302 70L310 78L318 70') + label(286, 104, '90°'),
  'scanning-fiber': (ui) =>
    path('M177 123V32') + dot(177, 32, 9, green) +
    guide('M177 123Q185 59 136 32M177 123Q168 59 218 32M130 32Q177 5 225 32') +
    path('M161 156L146 131Q138 119 150 117L171 126V104Q178 95 185 104L186 116L202 124Q210 129 202 156Z', '#ecbd86') +
    arrow('M124 139H81M90 131L81 139L90 147M227 139H270M261 131L270 139L261 147') +
    label(298, 34, ui('teach.diagram.clay')) + guide('M189 32H250'),
  'interferometric-modulator': (ui) =>
    path('M32 113H140Q132 132 112 132H59Q39 132 32 113Z', green) +
    path('M59 113L65 56H107L113 113Z', ink) + arrow('M148 70Q174 39 207 67M195 68L207 67L205 55') +
    path('M215 121L286 106L336 132L256 150Z', sheet) +
    path('M261 38L316 45V87L261 94Z', ink) +
    '<ellipse cx="261" cy="66" rx="14" ry="28" fill="#87c9b9"/>' +
    path('M252 50Q259 55 270 51M249 63Q261 67 273 64M250 74Q259 77 272 74') +
    label(86, 34, '1 : 10') + label(202, 139, ui('teach.diagram.paper'), 13),
  'peppers-ghost': (ui) =>
    path('M56 130H327') + box(73, 115, 128, 14, ink, 6) + box(142, 110, 30, 5, gold) +
    path('M203 114L105 16L100 21L198 119Z', green) +
    place(33, 70, 0, eye) + guide('M54 70H204M151 110V70') +
    path('M209 117L227 64L245 117Z', flame) + box(207, 117, 40, 12, gold) +
    path('M164 114Q165 103 173 92') + label(118, 100, '45°') + label(137, 149, ui('teach.diagram.phone')) +
    label(302, 49, ui('teach.diagram.toy')) + guide('M253 49L232 66'),
  'persistence-of-vision': () =>
    place(35, 82, 0, eye) + box(60, 59, 170, 46, '#e3c18d') + box(222, 58, 11, 48, ink) +
    box(293, 24, 46, 118, sheet) + dot(316, 54, 13, gold) + path('M300 123L319 68L332 123Z', green) +
    path('M60 42V51M60 46H229M229 42V51') + label(145, 34, '60 cm') +
    arrow('M244 44Q271 82 244 120M245 56L244 44L256 47M245 108L244 120L256 117') +
    label(189, 138, '3 mm') + guide('M214 129L229 106'),
  stereoscope: (ui) =>
    box(70, 16, 220, 57) + box(106, 25, 38, 38) + box(216, 25, 38, 38) +
    dot(127, 44, 3) + dot(233, 44, 3) + guide('M125 122V65M235 122V65') +
    box(176, 47, 8, 100, green) + place(125, 131, 0, eye) + place(235, 131, 0, eye) +
    label(53, 97, ui('teach.diagram.card'), 13) + guide('M105 94H176'),
  'stereo-glasses': () =>
    place(180, 39, 180, glasses) + place(180, 124, 0, glasses) + guide('M151 58V104M209 58V104') +
    path('M133 143L131 110Q136 101 141 109V99Q146 91 151 100V97Q156 90 161 100V105Q169 99 170 110L167 143Z', '#eaba82') +
    arrow('M181 103H237M229 96L237 103L229 110'),
  'parallax-barrier': () =>
    box(59, 14, 242, 48, '#c2e0d4') + label(180, 45, 'A B C D E F G H I J', 20) +
    guide('M116 123L214 49M244 123L146 49') +
    place(116, 131, 0, eye) + place(244, 131, 0, eye) +
    path('M167 146V83Q167 67 179 67Q191 67 191 83V113L206 128V146Z', '#efc38f') +
    arrow('M74 74V113M67 81L74 74L81 81M67 106L74 113L81 106'),
  'head-mounted': () =>
    box(91, 131, 188, 13) + label(179, 127, 'p', 24) +
    box(111, 77, 134, 11, ink) + path('M105 82Q167 47 231 82Q167 116 105 82Z', green) +
    box(230, 77, 81, 10, flame) + place(167, 28, 0, eye) +
    arrow('M74 43V125M67 50L74 43L81 50M67 118L74 125L81 118') +
    label(37, 53, '30') + label(37, 88, '20') + label(37, 123, '10') + label(37, 142, 'cm', 12),
};

export function deskGuide(id: string, ui: Ui): string {
  return `<svg class="desk-guide" viewBox="0 0 360 164" aria-hidden="true" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${setups[id](ui)}</svg>`;
}
