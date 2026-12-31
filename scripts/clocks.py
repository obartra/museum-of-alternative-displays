#!/usr/bin/env python3
"""
Takes the time out of the photographs of the clocks, and lays the ten figures beside them.

A photograph of a clock is right for one minute of the day. So each clock is photographed without its hours and minutes, and once with
each figure. What a figure changes is kept below the photograph, in the same file. The hall puts the time of the visitor together from
that while it draws (`src/three/walk/clocks.ts`), and nothing more is fetched when the minute changes.

    npm run clocks                           (needs playwright, numpy, scipy, Pillow and fonttools for Python)

It finds out by itself what has to be done: a clock whose ordinary picture in public/cutouts, public/posters or public/stands is another than the one its picture
without a time was made from, and one whose model no longer looks like its pictures (the ordinary ones are then taken again first). What was done is written down
in src/clock/taken.json as it goes, so that a run that was stopped goes on where it was. A run for every clock takes some hours, one for a few of them minutes.

The still pictures are made in the same way, each with its figures in a file of its own beside it: the posters, the view in front of a piece in the hall, and the hall
from its door. There src/clock/face.ts puts them together. What comes out is compared with a photograph of the clock at two other times. One that does not match is
named at the end, and goes on with its ordinary picture.

IDS=oled,door does these whether they have changed or not. SITE is the address of a site that is already served, CHROME a browser to use, KEEP a folder for the raw photographs.
"""
import base64, hashlib, itertools, io, json, math, os, re, sys, tempfile
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.environ.get('SITE', 'http://localhost:5173/')
KEEP = os.environ.get('KEEP') or tempfile.mkdtemp()
W, H, VIEWS = 512, 384, 3
AT = [0, 1, 3, 4]          # where the hours and minutes stand in 12:38:56
# clocks whose figures differ from place to place, by their colour or by what is behind them: each place gets figures of its own
OWN = {'lcos', 'drone-show', 'oled', 'led-display', 'projection-mapping'}
# clocks that are seen in a lens, and once more beside it at their real size. Each figure is bent by the glass in its own way, and changes more than one part of the picture
LENS = {'ferrofluid-display', 'vacuum-fluorescent', 'numitron', 'thin-film-el', 'grating-light-valve', 'electrochromic', 'quantum-dot'}
OWN |= LENS
# without a figure these show something else in its place: they are photographed with noughts instead
ZERO = {'split-flap', 'drone-show'}
NEED = {0: '012', 1: '0123456789', 2: ':', 3: '012345', 4: '0123456789', 5: ':', 6: '012345', 7: '0123456789'}
# what is behind the figures on these changes its colour from one side to the other, and the figures do not: how much they cover is kept, and their colour
PAINT = {'liquid-crystal', 'microled', 'quantum-dot'}
# the small print on this one counts the seconds of the day, and is taken as the mean of ten times: it is too small to be read
MEAN = {'electrophoretic-ink'}
# a figure on these throws a light round it, which is not counted with it
BRIGHT = {'vacuum-fluorescent': 90}
# a swarm of lights spells the time on these. Where its places are is worked out from the lights themselves, and on those of the second kind nothing can be left out: what lies behind the figures is what is there when some other figure is lit
SWARM = {'drone-show', 'lancework'}; FULL = {'lancework'}
# the place the ten figures are taken from, where it is not the second: this one shows the minutes only
FROM = {'electrochromic': 4}
# these cannot be without a figure either, or show a nought instead, and are photographed with every figure in every place: what is darkest there is the place with nothing lit
DARK = {'split-flap', 'numitron', 'water-curtain', 'neon-sign', 'nixie-tube', 'vacuum-fluorescent'}
# and on the pictures with a light wall behind it the figures of this one are darker than what they hide
LIGHT = {'water-curtain'}
# they change with the time, and show none that could be read
SKIP = {'lenticular', 'magic-lantern', 'head-mounted', 'scanning-fiber'}
# this one shows the hall itself, upside down, with the clocks that stand in it. In the view in front of it they show no time
MIRROR = {'camera-obscura', 'drone-show'}
# a board of many signs, whose rows follow from the time, with a clock on it. The board is taken with every sign on every flap, and laid on in one piece
BOARD = {'split-flap'}; COLS, ROWS, DRUM = 35, 9, ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:'
# clocks with hands: how long the one of the hours is and how far both reach back past the middle, as shares of the one of the minutes
HANDS = {'vector-display': (0.5 / 0.78, 0), 'scanned-laser': (0.5 / 0.78, 0), 'transparent-display': (56 / 84, 14 / 84)}
QUIET = 0.003              # the same for a piece that has no figures laid on it
MOVED = 0.07               # a clock of which more than this looks different has changed
GOOD = 0.75                # further off than this, a clock is not right
CROP = 8                   # how much room is left round a figure, in dots
ARGS = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']


class Camera:
    """Photographs a clock with any figures on it, and keeps every photograph it has taken."""
    how = 'shoot'
    def __init__(self, browser): self.browser, self.page, self.n = browser, None, 0
    def open(self):
        if self.page: self.page.close()
        self.page = self.browser.new_page(viewport={'width': 1600, 'height': 900}); self.page.set_default_timeout(240000); self.n = 0
        self.page.goto(SITE + '#cutouts'); self.page.wait_for_selector('body[data-ready="1"]')
        # without its letters a clock would be photographed in others
        self.page.evaluate("""Promise.all(['800 40px "Sofia Sans Extra Condensed Variable"', '500 16px "Sofia Sans Variable"', '16px "PT Mono"'].map((f) => document.fonts.load(f)))""")
    def shoot(self, id, day, say, only=None):
        # with nothing said about the board its flaps are empty, and `#!` leaves it as it is at that time
        if id.split('.')[0].split('@')[-1] in BOARD and '#' not in say: say += '# '
        say = say.removesuffix('#!')
        bare = id.split('.')[0] in HANDS and only not in (None, 8) and '-' not in say
        name = f"{KEEP}/{'' if self.how == 'shoot' else 'still-'}{id}-{'day' if day else 'night'}-{say.replace(':', '.')}{'' if only is None else f'-{only}'}{'-bare' if bare else ''}"
        if not os.path.exists(name + '.png'):
            if os.path.exists(name + '.no'): return None, None
            for go in range(2):
                try:
                    if not self.page or self.n > 70 and id != 'door' and '.' not in id: self.open()
                    shot = self.page.evaluate('([i, d, s, o, b, p]) => window.cutouts.' + self.how + '(i, d, s, o ?? undefined, b, p)', [id, day, say, only, bare, [*several(id).values()]]); self.n += 1
                    open(name + '.png', 'wb').write(base64.b64decode(shot[0].split(',')[1])); json.dump(shot[2] if len(shot) > 2 else None, open(name + '.json', 'w')); break
                except Exception as e:
                    self.page.close(); self.page = None
                    if '_' in say or go: open(name + '.no', 'w').write(str(e)[:300]); return None, None
        return np.asarray(Image.open(name + '.png').convert('RGB')).astype(np.int16), json.load(open(name + '.json'))

    def where(self, id, say='88:88:56'):
        """Where the piece is in a photograph with these figures on it, and each light of its swarms. The page works it out from the model and the camera."""
        whole = id.split('@')[0]; name = f"{KEEP}/{'' if self.how == 'shoot' else 'still-'}{whole}-{say.replace(':', '.')}-where.json"
        if not os.path.exists(name):
            for go in range(3):
                try:
                    if not self.page or self.n > 70 and whole != 'door' and '.' not in whole: self.open()
                    self.page.evaluate('([h, i, s]) => window.cutouts[h](i, true, s).then(() => 0)', [self.how, whole, say]); self.n += 1
                    json.dump(self.page.evaluate('window.cutouts.where(true)'), open(name, 'w')); break
                except Exception:
                    self.page.close(); self.page = None
                    if go == 2: raise
        return json.load(open(name))

class Painter(Camera):
    """The same for the still pictures: a piece on its stand, and the hall in front of a piece or from its door, of which only the part with one clock is taken."""
    how = 'pose'; part = None
    def shoot(self, id, day, say, only=None):
        if id.split('@')[-1] in BOARD and '#' not in say: say += '# '
        a, how = super().shoot(id.split('@')[0], day, say, only)
        if a is None: return a, how
        if '@' in id: x0, y0, x1, y1 = several(id.split('@')[0])[id.split('@')[1]]; a = a[y0:y1, x0:x1]
        return np.concatenate([a, np.zeros_like(a)], 1), how


def part(a, v): return a[v * H:(v + 1) * H, :]
def only(a, base, parts):
    """The photograph with nothing changed outside these parts of its sides: a list of boxes for each."""
    if a is None: return None
    out = base.copy()
    for v, boxes in enumerate(parts):
        for x0, y0, x1, y1 in boxes or ():
            for half in (0, W): out[v * H + y0:v * H + y1, half + x0:half + x1] = a[v * H + y0:v * H + y1, half + x0:half + x1]
    return out
def box(a, b, least=10):
    """What differs between two pictures, as a box round it: left, top, right, bottom."""
    d = np.abs(a - b).max(2) > least
    if d.sum() < 6: return None
    y, x = np.where(d); return [int(x.min()), int(y.min()), int(x.max()) + 1, int(y.max()) + 1]
def lumps(d, least=12, gap=7, dots=5):
    """The parts in which a picture has changed, each as a box round it, the largest first. What lies nearer together than this is one part."""
    from scipy import ndimage as nd
    m = d > least; far = nd.binary_dilation(m, iterations=gap); names, n = nd.label(far); out = []
    for k, (ys, xs) in enumerate(nd.find_objects(names)):
        y, x = np.where(m[ys, xs] & (names[ys, xs] == k + 1))
        if len(y) >= dots: out.append((len(y), [int(xs.start + x.min()), int(ys.start + y.min()), int(xs.start + x.max()) + 1, int(ys.start + y.max()) + 1]))
    # one that reaches into another belongs to it, or what they share would be laid on twice
    out = [b for _, b in sorted(out, reverse=True)]; k = 0
    while k < len(out):
        a = out[k]; more = [b for b in out[k + 1:] if a[0] - 7 < b[2] and b[0] < a[2] + 7 and a[1] - 7 < b[3] and b[1] < a[3] + 7]
        if more: out[k] = join(a, *more); out = [b for b in out if b not in more]; k = 0
        else: k += 1
    return out
def join(*b):
    b = [x for x in b if x]; return [min(x[0] for x in b), min(x[1] for x in b), max(x[2] for x in b), max(x[3] for x in b)] if b else None

ADVANCE = {}
def advance(weight):
    """How wide each character is, as a share of the height of the type."""
    if weight not in ADVANCE:
        from fontTools.ttLib import TTFont
        from fontTools.varLib.instancer import instantiateVariableFont
        f = instantiateVariableFont(TTFont(f'{ROOT}/node_modules/@fontsource-variable/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-wght-normal.woff2'), {'wght': weight})
        ADVANCE[weight] = [f['hmtx'][f.getBestCmap()[ord(c)]][0] / f['head'].unitsPerEm for c in '0123456789:']
    return ADVANCE[weight]
def line(text, weight, most):
    """Where each character of a line of type begins and ends, from its middle."""
    adv = [advance(weight)['0123456789:'.index(c)] for c in text]; total = sum(adv); k = min(1, most / total) if most else 1
    at, out = -total / 2, []
    for a in adv: out.append((at * k, (at + a) * k)); at += a
    return out


def hands(cam, id):
    """Where the hands turn on each side, how wide they are and what colour, from photographs with one at a quarter after another."""
    hour, tail = HANDS[id.split('@')[0].split('.')[0]]; none = {d: cam.shoot(id, d, '--:--:20', 8)[0] for d in (True, False)}; sides, wide, ink = [], [], {}
    at = {(d, m): cam.shoot(id, d, f'--:{m}:20', 8)[0] for d in none for m in ('00', '15', '30', '45')}; three = {d: cam.shoot(id, d, '03:00:20', 8)[0] for d in none}
    def seen(a, b, v): return np.abs(part(a, v)[:, :W] - part(b, v)[:, :W]).max(2).astype(float)
    def across(k, p, a):
        n = np.array([-a[1], a[0]]) / np.hypot(*a); q = p + n * np.arange(-8, 8.01, 0.5)[:, None]; i, j = np.floor(q - .5).astype(int).T; fx, fy = (q - .5 - np.floor(q - .5)).T
        g = lambda i, j: k[np.clip(j, 0, H - 1), np.clip(i, 0, W - 1)]; r = ((g(i, j) * (1 - fx) + g(i + 1, j) * fx) * (1 - fy) + (g(i, j + 1) * (1 - fx) + g(i + 1, j + 1) * fx) * fy) / 2; r[r < 4] = 0; return r
    for v in range(VIEWS):
        masks = {m: np.maximum(*[seen(at[d, m], none[d], v) for d in none]) for m in ('00', '15', '30', '45')}
        dots = {m: np.argwhere(k > 0.4 * k.max())[:, ::-1] + 0.5 if k.max() > 40 else np.zeros((0, 2)) for m, k in masks.items()}
        if any(len(x) < 6 for x in dots.values()): sides.append(None); wide.append(None); continue
        middle = (dots['00'].mean(0) + dots['15'].mean(0) + dots['30'].mean(0) + dots['45'].mean(0)) / 4
        # the one of the seconds stands at twenty, out of the way, and has taken the one of the minutes on a third of one
        go = [(int(m) + 1 / 3) / 30 * np.pi for m in dots]
        for _ in range(4): middle, up, right = np.linalg.lstsq(np.array([[1, np.cos(g), np.sin(g)] for g in go]), np.array([x[np.argsort(np.hypot(*(x - middle).T))[-3:]].mean(0) for x in dots.values()]), rcond=None)[0]
        turned = lambda m: up * np.cos(go[m]) + right * np.sin(go[m])
        sides.append([*map(float, (*middle, *up, *right))])
        # across the hand, at some places along it: what it changes there in all, over what it changes in the middle, is how wide it is
        over = lambda k, a, e: float(np.median([across(k, middle + a * e * q, a).sum() / max(1, 2 * across(k, middle + a * e * q, a).max()) for q in (0.3, 0.45, 0.6, 0.75)]))
        h = np.maximum(*[seen(three[d], at[d, '00'], v) for d in none]); wide.append([over(h, right, hour), (over(masks['45'], turned(3), 1) + over(masks['30'], turned(2), 1)) / 2])
    # hands that are a few dots long, on a clock as small as one beside a bed, are not to be found: that dial is shown without them
    if not sides[0]: return None
    for d in none:
        got = []; x, y, *a = sides[0]
        for new, old, e, g in ((three[d], at[d, '00'], hour, 15), (at[d, '45'], none[d], 1, 45 + 1 / 3)):
            k = (part(new, 0) - part(old, 0))[:, :W].astype(float); some = []
            for q in np.linspace(0.3, 0.85, 12):
                sn, cs = np.sin(g / 30 * np.pi), np.cos(g / 30 * np.pi); px, py = x + (a[0] * cs + a[2] * sn) * e * q, y + (a[1] * cs + a[3] * sn) * e * q; box_ = k[int(py) - 2:int(py) + 3, int(px)]; some.append(box_[np.abs(box_).sum(1).argmax()])
            got.append([float(q) for q in np.median(some, 0) / 255])
        ink['day' if d else 'night'] = got
    # from the side the one of the hours is too short to be measured across: it narrows as much as the other. And a face that is hardly to be seen has no hands
    for v in range(VIEWS):
        if sides[v] and (np.hypot(*sides[v][2:4]) < 12 or not wide[v][1]): sides[v] = wide[v] = None
        elif sides[v]: wide[v][0] = wide[0][0] * wide[v][1] / wide[0][1]
    return {'sides': sides, 'wide': wide, 'long': hour, 'back': tail, 'ink': ink}


def chains(pairs, v, most=3):
    """
    Where the four figures of the hours and minutes stand on one side of a picture. `pairs` has for each place two photographs or more that differ in the figure there and in
    nothing else. Most changes round one place are the figure itself, and the four of them stand in a row, as large as each other. What a figure throws on the glass or on the
    floor is not in that row. A clock that is seen in a lens and beside it as well has a second row. Each comes as four boxes, the plainest first.
    """
    from scipy import ndimage as nd
    found = []
    for some in pairs:
        d = np.max([np.abs(part(a, v) - part(b, v))[:, :W].max(2) for a, b in some], 0); m = d > 12; names, n = nd.label(nd.binary_dilation(m, iterations=min(7, 1 + H // 60))); all_ = []
        for k, at in enumerate(nd.find_objects(names)):
            own = d[at] * (m[at] & (names[at] == k + 1)); y, x = np.where(own > 0)
            if len(y) > 8: all_.append((float(own.sum()), [int(at[1].start + x.min()), int(at[0].start + y.min()), int(at[1].start + x.max()) + 1, int(at[0].start + y.max()) + 1]))
        found.append(sorted(all_, reverse=True)[:5])
    out = []
    while all(found) and len(out) < most:
        top = [max(f[0] for f in x) for x in found]; best = None
        for four in itertools.product(*found):
            b = np.array([f[1] for f in four], float); mid = (b[:, :2] + b[:, 2:]) / 2; high = b[:, 3] - b[:, 1]; go = np.diff(mid, axis=0); size = max(1, np.median(high))
            line_ = np.polyfit(mid[:, 0], mid[:, 1], 1) if np.ptp(mid[:, 0]) > 1 else (0, 0)
            # in a row from left to right, as high as each other, with the wider step over the colon
            bad = np.abs(np.polyval(line_, mid[:, 0]) - mid[:, 1]).max() / size + np.ptp(high) / size + 9 * (go[:, 0] <= 0).any() + abs(go[0, 0] - go[2, 0]) / max(1, go[:, 0].max()) + 0.3 * sum(1 - f[0] / t for f, t in zip(four, top))
            if best is None or bad < best[0]: best = (bad, four)
        if best[0] > 1.1 or max(f[1][3] - f[1][1] for f in best[1]) < 7: break
        out.append([f[1] for f in best[1]]); found = [[g for g in x if g is not f] for x, f in zip(found, best[1])]
    return out
def round_(b, much=0.17, least=4):
    """The box with a little room round it."""
    g = max(least, int(round((b[3] - b[1]) * much))); return (max(0, b[0] - g), max(0, b[1] - g), min(W, b[2] + g), min(H, b[3] + g))
FOUND = {}
def rooms(id, pairs, a, b, most=3):
    """
    The parts of each side in which something counts, or None if all of it does. In a view of the hall a neighbour shows a time as well, and with some clocks more changes than
    the figures: a shine on a glass, a line of small print. `a` and `b` are the clock at two times.
    """
    parts = []; hall = '.' in id or '@' in id
    for v in range(VIEWS):
        rows = chains(pairs, v, most); far = lumps(np.max([np.abs(part(a[d], v) - part(b[d], v))[:, :W].max(2) for d in a], 0), 24, 8, 20 if '.' in id else 6)
        if '.' in id: far = [f for f in far if f[0] > 3 and f[2] < W - 3 and f[3] < H - 3] or far
        if not rows: parts.append([round_(join(*far), 0.15, 8)] if far else None); continue
        mine = [round_(join(*x)) for x in rows]; wide = [round_(join(*x), 0.4, 10) for x in rows]
        # what lies outside of them
        rest = [f for f in far if not any(w[0] <= f[0] and w[1] <= f[1] and w[2] >= f[2] and w[3] >= f[3] for w in wide)]
        parts.append((mine, rest))
    if not hall and not any(isinstance(p, tuple) and p[1] for p in parts): FOUND.pop(id, None); return None
    parts = [p if not isinstance(p, tuple) else p[0] if p[1] else [round_(b, 0.25, 8) for b in p[0]] for p in parts]; FOUND[id] = parts
    return parts
def slots(cam, id):
    """The same four places where a swarm of lights spells the time: from where each of its lights is, in the model and before the camera."""
    out = []; both = [cam.where(id, f'{c}{c}:{c}{c}:56') for c in '81']; name = id.split('@')[-1] if id.startswith('door') else id.split('.')[0]; x_, y_ = several(id.split('@')[0])[id.split('@')[1]][:2] if '@' in id else (0, 0)
    for one, other in zip(both[0][name], both[1][name]):
        n = lambda k: (len(one['lamps'][k]) - len(other['lamps'].get(k, []))) / len(one['lamps'][k]); most = max(one['lamps'], key=lambda k: abs(n(k)), default=None)
        if most is None or abs(n(most)) < 0.1: out.append(None); continue
        q = np.array(sorted(one['lamps'][most])) - (x_, y_); gaps = np.diff(q[:, 0]); five = [(*c.min(0), *c.max(0)) for c in np.split(q, np.sort(np.argsort(gaps)[-4:] + 1))]; room = [(r[0] - l[2]) / 2 for l, r in zip(five, five[1:])]; four = []
        if min(f[2] - f[0] for f in (five[0], five[4])) < 1.5: out.append(None); continue
        for i in (0, 1, 3, 4):
            f = five[i]; h = f[3] - f[1]; near = min(room[max(0, i - 1):i + 1]); l, r = (room[i - 1] if i else near), (room[i] if i < 4 else near)
            four.append((max(0, int(round(f[0] - l))), max(0, int(f[1] - 0.17 * h - 1)), min(W, int(round(f[2] + r))), min(H, int(f[3] + 0.08 * h + 2.5))))
        out.append(four)
    return out
def clock(cam, id):
    c = clock_(cam, id)
    if c and not isinstance(c, str) and id.split('.')[0].split('@')[-1] in BOARD: c['board'] = board(cam, id)
    return c
def clock_(cam, id):
    """Everything the hall needs to put a time on this clock, or None if it shows none."""
    lights = (True, False); piece, _, part_ = id.partition('@'); kind = part_ if piece == 'door' else piece.split('.')[0]; within = None
    if kind in SKIP: return None
    a = {d: cam.shoot(id, d, '18:30:42')[0] for d in lights}; b = {d: cam.shoot(id, d, '07:59:42') for d in lights}
    if kind in HANDS and not (b[True][0] is not None and b[True][1]): return {'own': False, 'type': None, 'at': 1, 'base': {d: cam.shoot(id, d, '--:--:56', 9)[0] for d in lights}, 'cuts': {}, 'sides': [None] * VIEWS, 'hands': hands(cam, id)}
    if any(b[d][0] is None for d in lights) or not any(box(a[d][:, :W], b[d][0][:, :W], 14) for d in lights): return None
    set_ = b[True][1]; b = {d: b[d][0] for d in lights}
    if set_:
        weight, most, n = set_; say = lambda c: f'{c}{c}:{c}{c}:{c}{c}'
        base = {d: cam.shoot(id, d, '88:88:88', 9)[0] for d in lights}
        spots = [p for p in (0, 1, 3, 4, 6, 7) if p < n]; ones = {(d, p): cam.shoot(id, d, '88:88:88', p)[0] for d in lights for p in spots}
        cuts = {(d, c): cam.shoot(id, d, say(c), 3)[0] for d in lights for c in '0123456789'}
        for d in lights: cuts[d, ':'] = cam.shoot(id, d, '88:88:88', 2)[0]
        if kind in OWN: cuts = {(d, (q, c)): cam.shoot(id, d, '88:88:88' if c == ':' else say(c), q)[0] for d in lights for q in range(n) for c in NEED[q]}
        if kind in LENS:
            # the same time stands in more than one place, such as on a chip and on the screen it is thrown on: each part that changes is laid on by itself. The colon stays
            dots = {d: cuts[d, (2, ':')] - base[d] for d in lights}; cuts = {k: np.clip(a + dots[k[0]], 0, 255).astype(np.int16) for k, a in cuts.items() if k[1][0] in AT}; base = {d: np.clip(base[d] + dots[d], 0, 255).astype(np.int16) for d in lights}
            return {'own': True, 'each': True, 'type': None, 'at': 1, 'base': base, 'cuts': cuts, 'sides': [{}] * VIEWS}
        lit = lambda p: [(ones[d, p], base[d]) for d in lights]; within = rooms(id, [lit(p) for p in AT], a, b, 1)
        if within and n > 5:
            # the seconds stand in the same row: the minutes and they are four figures as well
            for v in range(VIEWS):
                for row in chains([lit(p) for p in (3, 4, 6, 7)], v) if within[v] else ():
                    x0, y0, x1, y1 = round_(join(*row)); u0, v0, u1, v1 = within[v][0]
                    if x0 < u1 and u0 < x1 and y0 < v1 and v0 < y1: within[v][0] = tuple(join((x0, y0, x1, y1), within[v][0])); break
        if kind in MEAN and within:
            for d in lights: mean = np.mean([cuts[d, c] for c in '0123456789'], 0).round().astype(np.int16); base[d] = only(base[d], mean, within); cuts, ones = ({k: only(a, base[d], within) if k[0] == d else a for k, a in x.items()} for x in (cuts, ones))
        if within: cuts, ones = ({k: only(a, base[k[0]], within) for k, a in x.items()} for x in (cuts, ones))
        where = line('88:88:88'[:n], weight, most)
        sides = []
        for v in range(VIEWS):
            u, x, end, m, y0, y1 = [], [], [], [], [], []
            for p in spots:
                q = join(*[box(part(ones[d, p], v)[:, :W], part(base[d], v)[:, :W], 40) for d in lights])
                if not q or q[2] - q[0] < 2: continue
                u += [where[p][0] + 0.02, where[p][1] - 0.02]; x += [q[0], q[2]]; end += [-0.5, 0.5]; m += [(where[p][0] + where[p][1]) / 2] * 2; y0 += [q[1]] * 2; y1 += [q[3]] * 2
            if len(u) < 6: sides.append(None); continue
            u, x, end, m, y0, y1 = (np.array(z, float) for z in (u, x, end, m, y0, y1))
            # x = (a + b u) / (1 + c u): a line of type seen at a slant. If the figures lean over as well, each reaches further than that at both ends. What something
            # else stands in front of does not end where it should: the line is the one that most of the ends agree on
            rows_ = np.stack([np.ones_like(u), u, -u * x, end], 1); best = None
            for four in itertools.combinations(range(len(u)), 4):
                try: sol = np.linalg.solve(rows_[list(four)], x[list(four)])
                except np.linalg.LinAlgError: continue
                off = np.abs((sol[0] + sol[1] * u) / (1 + sol[2] * u) + end * sol[3] - x)
                if sol[3] < -2 or np.min(1 + sol[2] * u) < 0.3: continue
                good = off < 1.6; mark = (good.sum(), -off[good].sum())
                if best is None or mark > best[0]: best = (mark, good)
            good = best[1]; sol = np.linalg.lstsq(rows_[good], x[good], rcond=None)[0]
            whole = np.array([good[k ^ 1] and good[k] for k in range(len(u))]); whole = whole if whole.sum() >= 4 else good
            f0, f1 = np.polyfit(m[whole], y0[whole], 1), np.polyfit(m[whole], y1[whole], 1)
            sides.append({'line': [*map(float, sol[:3]), max(0.0, float(sol[3]) / 2)], 'top': [float(f0[1]), float(f0[0])], 'foot': [float(f1[1]), float(f1[0])], 'clip': [float(x.min()) - 3, float(x.max()) + 3]})
        paint = {}
        if kind in PAINT:
            for d in lights:
                paint['day' if d else 'night'] = inks = []
                for v in range(VIEWS):
                    a, b = part(cuts[d, '8'], v)[:, :W].astype(float), part(base[d], v)[:, :W].astype(float); much = np.abs(a - b).max(2); inks.append([float(z) for z in np.median(a[much > 0.8 * much.max()], 0) / 255] if much.max() > 24 else None)
        return {'own': kind in OWN, 'type': [weight, most, n], 'base': base, 'cuts': cuts, 'sides': sides, **({'paint': paint} if paint else {}), **({'hands': turn} if kind in HANDS and (turn := hands(cam, id)) else {})}
    empty = '__:__:56'; base = {d: cam.shoot(id, d, empty)[0] for d in lights}
    if kind in ZERO or any(base[d] is None for d in lights): empty = '00:00:56'; base = {d: cam.shoot(id, d, empty)[0] for d in lights}
    put = lambda p, c: empty[:p] + c + empty[p + 1:]
    if kind in SWARM:
        four = slots(cam, id); at_ = [[s and [s[i]] for s in four] for i in range(4)]; all_ = [s or [] for s in four]; FOUND[id] = all_; sides = [{'places': [[x0 + CROP, y0 + CROP, x1 - CROP, y1 - CROP] for x0, y0, x1, y1 in s]} if s else None for s in four]
        if kind in FULL:
            full = {(d, c): cam.shoot(id, d, f'{c}{c}:{c}{c}:56')[0] for d in lights for c in '0123456789'}
            for d in lights: some = np.stack([full[d, c] for c in '0123456789']); base[d] = only(np.take_along_axis(some, some.sum(3).argmin(0)[None, ..., None], 0)[0], base[d], all_)
            cuts = {(d, (q, c)): only(full[d, c], base[d], at_[i]) for d in lights for i, q in enumerate(AT) for c in NEED[q]}
        else:
            for d in lights: base[d] = only(cam.shoot(id, d, '__:__:56')[0], base[d], all_)
            cuts = {(d, (q, c)): only(cam.shoot(id, d, put(q, c))[0], base[d], at_[i]) for d in lights for i, q in enumerate(AT) for c in NEED[q]}
        return {'own': True, 'type': None, 'at': 1, 'base': base, 'cuts': cuts, 'sides': sides}
    at = FROM.get(kind, 1); cuts = {(d, c): cam.shoot(id, d, put(at, c))[0] for d in lights for c in '0123456789'}; shots = {(d, p, c): cam.shoot(id, d, put(p, c))[0] for d in lights for p in AT for c in '18'}
    if any(x is None for x in [*cuts.values(), *shots.values()]): return 'odd'
    if kind in OWN: cuts = {(d, (q, c)): cam.shoot(id, d, put(q, c))[0] for d in lights for q in AT for c in NEED[q]}
    within = rooms(id, [[(shots[d, p, '1'], shots[d, p, '8']) for d in lights] for p in AT], a, b)
    if kind in DARK:
        every = {(d, p, c): cam.shoot(id, d, put(p, c))[0] for d in lights for p in AT for c in '0123456789'}; nought = base; base = {}
        out = {(d, p): (np.max if VIEWS == 1 and kind in LIGHT else np.min)([every[d, p, c] for c in '0123456789'], 0) for d in lights for p in AT}
        for d in lights: base[d] = np.clip(nought[d] + sum(out[d, p] - nought[d] for p in AT), 0, 255).astype(np.int16); base[d] = only(base[d], nought[d], within) if within else base[d]
        one = lambda d, p, c: np.clip(base[d] + every[d, p, c] - out[d, p], 0, 255).astype(np.int16)
        cuts = {(d, (q, c)): one(d, q, c) for d in lights for q in AT for c in NEED[q]} if kind in OWN else {(d, c): one(d, 1, c) for d in lights for c in '0123456789'}; shots = {(d, p, c): base[d] + every[d, p, c] - out[d, p] for d in lights for p in AT for c in '18'}
    if within: cuts, shots = ({k: only(a, base[k[0]], within) for k, a in x.items()} for x in (cuts, shots))
    if kind in LENS: return {'own': True, 'each': True, 'type': None, 'at': 1, 'base': base, 'cuts': cuts, 'sides': [{}] * VIEWS}
    sides = []
    for v in range(VIEWS): sides.append({'places': [join(*[box(part(shots[d, p, c], v)[:, :W], part(base[d], v)[:, :W], BRIGHT.get(kind, 24)) for d in lights for c in '18']) for p in AT]})
    return {'own': kind in OWN, 'type': None, 'at': AT.index(at), 'base': base, 'cuts': cuts, 'sides': sides}


def on(grid, x, y):
    a, b, c, d, e, f, p, q, r = grid; z = p * x + q * y + r; return (a * x + b * y + c) / z, (d * x + e * y + f) / z
def solve(cells, dots):
    """Three rows of three numbers that lead from each of these dots of the picture to its place on the board."""
    m = [r for (u, v), (x, y) in zip(cells, dots) for r in ([x, y, 1, 0, 0, 0, -u * x, -u * y, -u], [0, 0, 0, x, y, 1, -v * x, -v * y, -v])]
    even = np.array([W, W, 1] * 3, float); g = np.linalg.svd(np.array(m, float) / even)[2][-1] / even
    return g / g[8]
def board(cam, id):
    """The board of the split-flap: where it is on each side, and what each sign changes on a flap."""
    lights = (True, False); say = lambda c, some='': cam.shoot(id, True, f'00:00:56#{c}{some}')[0].astype(float)
    corners = [(0, 0), (COLS - 1, 0), (0, ROWS - 1), (COLS - 1, ROWS - 1)]; spread = [(c, r) for r in range(0, ROWS, 3) for c in range(0, COLS, 5)]; blank = say(' ')
    at = lambda cells: ','.join(str(r * COLS + c) for c, r in cells); few, many = say('8', at(corners)), say('8', at(spread)); sides = []
    middle = lambda k, X, Y: (float((k * X).sum() / k.sum()), float((k * Y).sum() / k.sum()))
    for v in range(VIEWS):
        d, e = (np.abs(part(a, v) - part(blank, v))[:, :W].max(2) for a in (few, many)); Y, X = np.mgrid[0:H, 0:W] + 0.5; found = lumps(d, 24, 3)[:4]
        # from round the sides the bars of the case hide the letters
        if len(found) < 4: sides.append(None); continue
        dots = []
        for x0, y0, x1, y1 in found: k = d * (X > x0) * (X < x1) * (Y > y0) * (Y < y1); dots.append(middle(k, X, Y))
        dots.sort(key=lambda p: p[0]); dots = [*sorted(dots[:2], key=lambda p: p[1]), *sorted(dots[2:], key=lambda p: p[1])]; dots = [dots[0], dots[2], dots[1], dots[3]]
        grid = solve([(c + .5, r + .5) for c, r in corners], dots); e[e < 16] = 0
        for _ in range(3):
            U, V = on(grid, X, Y); some = [(q, middle(e * (np.abs(U - q[0] - .5) < 0.7) * (np.abs(V - q[1] - .5) < 0.6), X, Y)) for q in spread]; grid = solve([(c + .5, r + .5) for (c, r), _ in some], [p for _, p in some])
        far = max(np.hypot(*(np.subtract(on(grid, *p), (c + .5, r + .5)))) for (c, r), p in some)
        x0, x1 = dots[0][0], dots[1][0]; print(f'  the board from side {v}: a flap is {(x1 - x0) / (COLS - 1):.1f} dots wide, and the furthest is off by {far:.3f} of one', flush=True); sides.append(grid)
    wide = max((on(np.linalg.inv(np.reshape(g, (3, 3))).ravel(), COLS, ROWS / 2)[0] - on(np.linalg.inv(np.reshape(g, (3, 3))).ravel(), 0, ROWS / 2)[0]) / COLS for g in sides if g is not None)
    cw = max(8, min(2 * W // len(DRUM) // 8 * 8, int(np.ceil(wide * 1.2 / 8)) * 8)); ch = 2 * cw; strip = {}
    from scipy import ndimage as nd
    for d in lights:
        none = cam.shoot(id, d, '00:00:56# ')[0].astype(float); strip[d] = np.zeros((VIEWS, ch, cw * len(DRUM), 3))
        for i, c in enumerate(DRUM):
            if not i: continue
            a = cam.shoot(id, d, f'00:00:56#{c}')[0] - none
            for v, g in enumerate(sides):
                if g is None: continue
                back = np.linalg.inv(np.reshape(g, (3, 3))); C, R, y, x = np.meshgrid(np.arange(COLS), np.arange(ROWS), (np.arange(ch) + .5) / ch, (np.arange(cw) + .5) / cw, indexing='ij'); X, Y = on(back.ravel(), C + x, R + y)
                for k in range(3): strip[d][v, :, i * cw:(i + 1) * cw, k] = nd.map_coordinates(part(a, v)[:, :W, k], [Y - .5, X - .5], order=1, mode='nearest').mean((0, 1))
    return {'grids': sides, 'cell': (cw, ch), 'strip': strip}


def signs(text):
    """Which sign stands on each flap at this time, as src/clock/board.ts has it."""
    h, m, s = map(int, text.split(':')); code = open(f'{ROOT}/src/clock/board.ts').read(); names = lambda k: re.findall(r"'([^']+)'", re.search(rf'const {k} = \[(.*?)\]', code)[1]); cities, lines = names('CITIES'), names('LINES')
    some = lambda n, salt: (lambda x: x - math.floor(x))(math.sin(n * 12.9898 + salt * 78.233) * 43758.5453); at = h * 60 + m; rows = []; k = at
    while len(rows) < ROWS:
        k += 1; t = k % 1440
        if some(t, 1) < 0.34: continue
        moved = int(s >= 30 and math.floor(some(at, 5) * ROWS) == len(rows)); n = (t * 7 + t // 20) % len(cities); via = (n + 1 + math.floor(some(t, 4) * (len(cities) - 1))) % len(cities); rows.append(f'{t // 60:02}:{t % 60:02} {cities[n]:9} VIA {cities[via]:9} {lines[math.floor(some(t, 2) * len(lines))]:3} {1 + (math.floor(some(t, 3) * 9) + moved * 4) % 9}')
    return np.array([[DRUM.index(c) for c in r.ljust(COLS)] for r in rows])


def areas(cam, id, c, data):
    """Where the time can be read in each side of a picture, now or at any other moment."""
    from scipy import ndimage as nd
    times = ('00:00:00', '11:11:11', '18:30:42', '07:59:42', '12:38:56'); real = [(d, cam.shoot(id, d, t)[0]) for d in (True, False) for t in ('18:30:42', '07:59:42')]; out = []
    for v in range(VIEWS):
        # what lies along the edges of a view belongs to a neighbour
        m = np.max([np.abs(part(a, v) - part(c['base'][d], v))[:, :W].max(2) for d, a in real if a is not None] or [np.zeros((H, W))], 0) > 14
        if id in FOUND:
            own = np.zeros_like(m)
            for x0, y0, x1, y1 in FOUND[id][v] or (): own[y0:y1, x0:x1] = True
            m &= own
        m = nd.binary_dilation(m, iterations=6); Y, X = np.mgrid[0:H, 0:W] + 0.5; side = data['sides'][v]
        for t in times:
            for _, (x, y, w, h) in places(data, v, t) if side else (): m |= (X > x) & (X < x + w) & (Y > y) & (Y < y + h)
        if side and 'grid' in side: U, V = on(side['grid'], X, Y); m |= (U > 0) & (V > 0) & (U < COLS) & (V < ROWS)
        if data.get('hands') and data['hands']['sides'][v]: x, y, *a = data['hands']['sides'][v]; m |= np.hypot(X - x, Y - y) < max(np.hypot(*a[:2]), np.hypot(*a[2:])) + 6
        out.append(m)
    return np.concatenate(out)
def proof(cam, id, data, pics, m):
    """
    How far the picture put together is from a photograph of the clock at the same time, on its worst side: what is wrong as a share of all that the time changes there.
    A clock with no figures at all has 1, one that shows other figures more, and one that is right about a tenth.
    """
    from scipy import ndimage as nd
    board_ = '#!' if id.split('.')[0].split('@')[-1] in BOARD else ''; worst = 0; m = m.reshape(VIEWS, H, W); wide = 9 if data.get('hands') else 3; soft = lambda a: nd.uniform_filter(a.astype(float), (wide, wide, 1))
    for d in (True, False):
        # at the second at which every clock is photographed: on some of them the seconds are a part of the picture
        for t in ('18:30:56', '07:59:56'):
            real = cam.shoot(id, d, t + board_)[0]
            if real is None: continue
            # a hand that goes round without a stop is by then nearly at the next minute
            mine = tell(data, pics[d], t if not data.get('hands') else '18:31:56' if t[0] == '1' else '08:00:56', d)
            for v in range(VIEWS):
                if not data['sides'][v] and not (data.get('hands') and data['hands']['sides'][v]): continue
                a, b, c = (soft(part(x, v)[:, :W]) for x in (real, mine, pics[d])); wrong, all_ = (float((np.abs(x).max(2) * m[v]).sum()) for x in (a - b, a - c)); worst = max(worst, wrong / max(all_, 1500))
    return worst
def taken(cam, id):
    """A clock taken apart, packed and tried: the table, the pictures, and where the time can be read. If it does not come out right the usual way, each place gets figures of its own, and then each part of the picture that a figure changes."""
    global OWN, LENS
    kind = id.split('.')[0].split('@')[-1]; best = None
    for go in range(3):
        was = OWN, LENS
        if go: OWN = OWN | {kind}
        if go == 2: LENS = LENS | {kind}
        try: c = clock(cam, id)
        finally: OWN, LENS = was
        if c is None: return None
        if isinstance(c, str): return best or c
        data, pics = pack(c); m = areas(cam, id, c, data); off = proof(cam, id, data, pics, m)
        # seen from the side a hand is thinnest where it stands upright, and thinner than it was measured lying down
        full = data['hands']['wide'] if data.get('hands') else []
        for thin in (0.8, 0.65, 0.5) if off >= GOOD and len(full) == VIEWS and all(full) else ():
            less = {**data, 'hands': {**data['hands'], 'wide': [full[0], *([q * thin for q in w] for w in full[1:])]}}; now = proof(cam, id, less, pics, m)
            if now < off: data, off = less, now
        if os.environ.get('SAY'): print('  ', id, 'try', go, f'{off:.2f}', flush=True)
        if best is None or off < best[3]: best = (data, pics, m, off)
        if off < GOOD or data.get('hands') or 'board' in c or kind in PAINT or go == 1 and kind in LENS: break
    return best
def onto(was, base, m, soft=10):
    """The picture there is, with nothing changed but where the time can be read. There the clock without its time is put in, in the light of what is round it."""
    from scipy import ndimage as nd
    was, base = was.astype(float), base.astype(float); off = was - base; free = (~nd.binary_dilation(m, iterations=3)).astype(float); near = 0; much = 0
    for s, k in ((soft, 1), (8 * soft, 1e-3)): near = near + k * np.stack([nd.gaussian_filter(off[..., i] * free, s) for i in range(3)], 2); much = much + k * nd.gaussian_filter(free, s)
    edge = np.clip(nd.gaussian_filter(m.astype(float), 1.2) * 2, 0, 1)[..., None]; new = base + near / np.maximum(much, 1e-9)[..., None]
    return np.clip(np.round(was * (1 - edge) + new * edge), 0, 255).astype(np.uint8)


def keep(d):
    """How a change is kept in a picture: grey is none, and small ones are drawn out, so that packing the file does not blur them."""
    return np.clip(np.round(127.5 + 127.5 * np.sign(d) * np.sqrt(np.abs(d) / 255.0)), 0, 255).astype(np.uint8)


def kind_of(c): return 'each' if c.get('each') else 'type' if c['type'] else 'places'
def pack(c):
    """Lay the figures out below the photograph. The same places by day and by night."""
    if not c['cuts']: return {'rows': 0, 'cover': False, 'type': None, 'sides': [None] * VIEWS, 'hands': c['hands']}, {d: a.astype(np.uint8) for d, a in c['base'].items()}
    lights = (True, False); n = c['type'][2] if c['type'] else 8; each = {}
    chars = [(q, ch) for q in (range(n) if c['type'] else AT) for ch in NEED[q]] if c['own'] else [*('0123456789:' if c['type'] else '0123456789')]; rects = []
    for v, side in enumerate(c['sides']):
        if kind_of(c) == 'each':
            for gap in (7, 12, 18, 26):
                found = [(q, b) for q in AT for b in lumps(np.max([np.abs(part(c['cuts'][d, (q, ch)], v) - part(c['base'][d], v))[:, :W].max(2) for d in lights for ch in NEED[q]], 0), gap=gap)]
                if len(found) <= 12 or VIEWS == 1: break
            found = sorted(found, key=lambda f: -(f[1][2] - f[1][0]) * (f[1][3] - f[1][1])); each[v] = [(q, k, b) for k, (q, b) in enumerate(found[:12 if VIEWS > 1 else 40])]
            if len(found) > 12 and VIEWS > 1: print('  more parts than there is room for:', len(found), 'from side', v, [b for _, b in found[12:]])
            for q, k, b in each[v]: rects += [(v, (q, k, ch), b[0] - 3, b[1] - 3, b[2] + 3, b[3] + 3) for ch in NEED[q]]
            continue
        if not side or not c['type'] and (not (any(side['places']) if c['own'] else side['places'][c['at']]) or not c['own'] and not any(box(part(c['cuts'][d, ch], v)[:, :W], part(c['base'][d], v)[:, :W], 24) for d in lights for ch in chars)): continue
        if c['type']:
            weight, most, n = c['type']; a, b, k, lean = side['line']; X = lambda u: (a + b * u) / (1 + k * u)
            for key in chars:
                q, ch = key if c['own'] else (2 if key == ':' else 3, key)
                text = '88:88:88' if ch == ':' else f'{ch}{ch}:{ch}{ch}:{ch}{ch}'; u0, u1 = line(text[:n], weight, most)[q]
                m = (u0 + u1) / 2; ends = sorted((X(u0 - 0.06), X(u1 + 0.06))); ends = [ends[0] - lean, ends[1] + lean]; rects.append((v, key, ends[0], side['top'][0] + side['top'][1] * m - CROP, ends[1], side['foot'][0] + side['foot'][1] * m + CROP))
        elif c['own']:
            for q, ch in chars:
                s = side['places'][AT.index(q)]
                if not s: continue
                rects.append((v, (q, ch), s[0] - CROP, s[1] - CROP, s[2] + CROP, s[3] + CROP))
        else:
            x0, y0, x1, y1 = join(*[box(part(c['cuts'][d, ch], v)[:, :W], part(c['base'][d], v)[:, :W], 24) for d in lights for ch in chars])
            q = side['places'][c['at']]; pad = CROP
            for ch in chars: rects.append((v, ch, min(x0, q[0]) - pad, min(y0, q[1]) - pad, max(x1, q[2]) + pad, max(y1, q[3]) + pad))
    diff = lambda d, v, ch: part(c['cuts'][d, (ch[0], ch[2]) if len(ch) == 3 else ch], v) - part(c['base'][d], v)
    cover = any(np.abs(diff(d, v, ch)[:, W:]).max() > 24 for d in lights for v, ch, *_ in rects); wide = W if cover else 2 * W
    out, x, y, row, cells = [], 0, 0, 0, {}
    for v, ch, x0, y0, x1, y1 in rects:
        ix, iy, jx, jy = int(np.floor(x0)) - 1, int(np.floor(y0)) - 1, int(np.ceil(x1)) + 1, int(np.ceil(y1)) + 1
        if x + jx - ix > wide: x, y, row = 0, y + row, 0
        out.append((v, ch, ix, iy, jx, jy, x, y)); cells[v, ch] = [round(x + x0 - ix, 1), round(y + y0 - iy, 1), round(x1 - x0, 1), round(y1 - y0, 1)]; x += jx - ix; row = max(row, jy - iy)
    S = -(-(y + row) // 8) * 8; pics = {}
    for d in lights:
        strip = np.full((S, 2 * W, 3), 128, np.uint8)
        for v, ch, ix, iy, jx, jy, x, y in out:
            for half in ((0, W) if cover else (0,)):
                src = np.zeros((jy - iy, jx - ix, 3)); a0, b0, a1, b1 = max(ix, 0), max(iy, 0), min(jx, W), min(jy, H)
                src[b0 - iy:b1 - iy, a0 - ix:a1 - ix] = diff(d, v, ch)[b0:b1, half + a0:half + a1]; src[np.abs(src).max(2) < 3] = 0
                paint = c.get('paint', {}).get('day' if d else 'night', [None] * VIEWS)[v]
                if paint: under = np.zeros_like(src); under[b0 - iy:b1 - iy, a0 - ix:a1 - ix] = part(c['base'][d], v)[b0:b1, a0:a1]; far = np.array(paint) * 255 - under; src = np.repeat(np.clip((src * far).sum(2) / np.maximum((far * far).sum(2), 400), 0, 1)[..., None] * 255, 3, 2)
                strip[y:y + jy - iy, half + x:half + x + jx - ix] = keep(src)
        pics[d] = np.concatenate([c['base'][d].astype(np.uint8), strip])
    r = lambda l: [round(float(z), 3) for z in l]
    data = {'rows': S, 'cover': cover, 'type': c['type'], 'sides': []}
    if each:
        for v in range(VIEWS):
            at, all_ = [], []
            for q, k, b in each[v]: at.append([q, b[0] - 3, b[1] - 3, b[2] - b[0] + 6, b[3] - b[1] + 6, len(all_)]); all_ += [cells[v, (q, k, ch)] for ch in NEED[q]]
            data['sides'].append({'each': at, 'cells': all_} if at else None)
        return data, pics
    if c['own']: data['own'] = [[next(i for i, k in enumerate(chars) if k[0] == q), 0] for q in (range(n) if c['type'] else AT)]
    for v, side in enumerate(c['sides']):
        if not any((v, ch) in cells for ch in chars): data['sides'].append(None); continue
        if c['type']: data['sides'].append({'line': r(side['line']), 'clip': r(side['clip']), 'top': r(side['top']), 'foot': r(side['foot']), 'cells': [cells[v, ch] for ch in chars]})
        else:
            q = side['places']
            if c['own']: data['sides'].append({'places': [r([p[0] - CROP, p[1] - CROP, p[2] - p[0] + 2 * CROP, p[3] - p[1] + 2 * CROP]) if p else None for p in q], 'cells': [cells.get((v, ch), [0, 0, 0, 0]) for ch in chars]}); continue
            at = next((x0, y0, x1, y1) for w, ch, x0, y0, x1, y1 in rects if w == v)
            # each place is the reference place, moved and drawn larger or smaller by as much as the figure 8 is there
            def to(p):
                f = q[c['at']]
                if not p: return None
                kx, ky = (p[2] - p[0]) / (f[2] - f[0]), (p[3] - p[1]) / (f[3] - f[1])
                return r([p[0] + (at[0] - f[0]) * kx, p[1] + (at[1] - f[1]) * ky, (at[2] - at[0]) * kx, (at[3] - at[1]) * ky])
            data['sides'].append({'places': [to(p) for p in q], 'cells': [cells[v, ch] for ch in chars]})
    if 'hands' in c: data['hands'] = c['hands']
    if 'paint' in c: data['paint'] = c['paint']
    if 'board' in c:
        cw, ch = c['board']['cell']; y = data['rows']; more = {d: [] for d in lights}
        for v, g in enumerate(c['board']['grids']):
            if g is None: continue
            data['sides'][v] = {**(data['sides'][v] or {'places': [None] * 4, 'cells': []}), 'grid': [float(f'{x:.7g}') for x in g], 'sign': [0, y, cw, ch]}; y += ch
            for d in lights: s = c['board']['strip'][d][v].copy(); s[np.abs(s).max(2) < 3] = 0; full = np.full((ch, 2 * W, 3), 128, np.uint8); full[:, :s.shape[1]] = keep(s); more[d].append(full)
        data['rows'] = y; pics = {d: np.concatenate([p, *more[d]]) for d, p in pics.items()}
    return data, pics


def places(data, v, text):
    """Which part of the strip goes where in the picture, for this time. As `figuresOf` in clocks.ts does it."""
    side = data['sides'][v]
    if not side: return []
    if 'each' in side: return [(side['cells'][first + int(text[q])], [x, y, w, h]) for q, x, y, w, h, first in side['each']]
    cell = lambda i, ch: side['cells'][(data['own'][i][0] if 'own' in data else 0) + (int(ch) if ch != ':' else 0 if 'own' in data else 10)]
    if not data['type']: return [(cell(i, text[p]), side['places'][i]) for i, p in enumerate(AT) if side['places'][i]]
    weight, most, n = data['type']; a, b, k, lean = side['line']; X = lambda u: (a + b * u) / (1 + k * u); out = []; lo, hi = side['clip']
    for i, (ch, (u0, u1)) in enumerate(zip(text[:n], line(text[:n], weight, most))):
        m = (u0 + u1) / 2; e = sorted((X(u0 - 0.06), X(u1 + 0.06))); t, f = side['top'][0] + side['top'][1] * m - CROP, side['foot'][0] + side['foot'][1] * m + CROP
        x0, x1 = e[0] - lean, e[1] + lean; g0, g1 = max(x0, lo), min(x1, hi); c = cell(i, ch)
        if g1 > g0: out.append(([c[0] + (g0 - x0) / (x1 - x0) * c[2], c[1], (g1 - g0) / (x1 - x0) * c[2], c[3]], [g0, t, g1 - g0, f - t]))
    return out
def tell(data, pic, text, day=True):
    """The photograph with this time on it, as the hall draws it: to check the figures against a real photograph."""
    img = pic[:VIEWS * H].astype(float); strip = pic[VIEWS * H:].astype(float) / 127.5 - 1; strip = strip * np.abs(strip) * 255
    for v in range(VIEWS):
        for (sx, sy, sw, sh), (x, y, w, h) in places(data, v, text):
            X, Y = np.meshgrid(np.arange(max(0, int(np.ceil(x - .5))), min(W, int(x + w + .5))), np.arange(max(0, int(np.ceil(y - .5))), min(H, int(y + h + .5))))
            if not X.size: continue
            for half in ((0, W) if data['cover'] else (0,)):
                u, t = sx + (X + .5 - x) / w * sw - .5 + half, sy + (Y + .5 - y) / h * sh - .5; i, j = np.floor(u).astype(int), np.floor(t).astype(int); fu, ft = (u - i)[..., None], (t - j)[..., None]
                g = lambda a, b: strip[np.clip(b, 0, strip.shape[0] - 1), np.clip(a, 0, 2 * W - 1)]
                there = img[v * H + Y, half + X]; paint = (data.get('paint') or {}).get('day' if day else 'night', [None] * VIEWS)[v]
                img[v * H + Y, half + X] += (1 if not paint else np.array(paint) - there / 255) * ((g(i, j) * (1 - fu) + g(i + 1, j) * fu) * (1 - ft) + (g(i, j + 1) * (1 - fu) + g(i + 1, j + 1) * fu) * ft)
        if data['sides'][v] and 'grid' in data['sides'][v]:
            Y, X = np.mgrid[0:H, 0:W]; U, V = on(data['sides'][v]['grid'], X + .5, Y + .5); here = (U > 0) & (V > 0) & (U < COLS) & (V < ROWS); u, t = U[here], V[here]; sx, sy, sw, sh = data['sides'][v]['sign']
            which = signs(text)[t.astype(int), u.astype(int)]; a, b = sx + (which + u % 1) * sw - .5, sy + (t % 1) * sh - .5; i, j = np.floor(a).astype(int), np.floor(b).astype(int); fu, ft = (a - i)[:, None], (b - j)[:, None]; g = lambda p, q: strip[np.clip(q, 0, strip.shape[0] - 1), np.clip(p, 0, 2 * W - 1)]
            img[v * H + Y[here], X[here]] += ((g(i, j) * (1 - fu) + g(i + 1, j) * fu) * (1 - ft) + (g(i, j + 1) * (1 - fu) + g(i + 1, j + 1) * fu) * ft) * (which > 0)[:, None]
        turn = data.get('hands')
        if turn and turn['sides'][v]:
            x, y, *a = turn['sides'][v]; h, m = int(text[:2]), int(text[3:5]); Y, X = np.mgrid[0:H, 0:W] + 0.5; ink = turn['ink']['day' if day else 'night']
            for i, (go, long) in enumerate((((h % 12 + m / 60) / 12, turn['long']), (m / 60, 1))):
                s, c, r = np.sin(go * 2 * np.pi), np.cos(go * 2 * np.pi), turn['wide'][v][i] / 2; d = np.array([a[0] * c + a[2] * s, a[1] * c + a[3] * s])
                p = np.stack([X - x, Y - y], -1); k = np.clip(p @ d / (d @ d), -turn['back'], long); far = np.hypot(*(p - k[..., None] * d).transpose(2, 0, 1)); cover = np.clip(r + 0.5 - far, 0, 1)
                img[v * H:(v + 1) * H, :W] += cover[..., None] * np.array(ink[i]) * 255
    return np.clip(img, 0, 255).astype(np.uint8)


def took(names):
    """Write down which ordinary pictures these were made from, for scripts/old-pictures.ts: the site does not use a picture without a time that is older than the ordinary one."""
    path = f'{ROOT}/src/clock/taken.json'; all_ = json.load(open(path)) if os.path.exists(path) else {}
    for n in names: all_[n] = hashlib.sha256(open(f'{ROOT}/public/{n}.webp', 'rb').read()).hexdigest()[:10]
    open(path, 'w').write('{\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in sorted(all_.items())) + '\n}\n')
def sheets(cam):
    """The sheets of small pictures, from the photographs as they now are."""
    cam.open()
    for when in ('day', 'night'): open(f'{ROOT}/public/timed/cutouts/far-{when}.webp', 'wb').write(base64.b64decode(cam.page.evaluate('(day) => window.cutouts.sheet(day, true)', when == 'day').split(',')[1])); took([f'cutouts/far-{when}'])


def write(done, what='figures'):
    """The table for the hall, or for the still pictures. A clock that was not photographed this time keeps what it had."""
    tables = {'figures': f'{ROOT}/src/three/walk/figures.ts', 'stills': f'{ROOT}/src/clock/stills.ts'}
    def read(path): return dict(re.findall(r"^  '([a-z0-9.-]+)': (.*),$", open(path).read(), re.M)) if os.path.exists(path) else {}
    old = read(tables[what])
    short = lambda x: {k: short(v) for k, v in x.items()} if isinstance(x, dict) else [short(v) for v in x] if isinstance(x, list) else (round(x, 4) if abs(x) >= 0.05 else float(f'{x:.4g}')) if isinstance(x, float) else x
    def said(data):
        o = {'rows': data['rows'], **({'cover': True} if data['cover'] else {}), **({'type': data['type']} if data['type'] else {}), **({'own': data['own']} if 'own' in data else {}), **({'hands': data['hands']} if 'hands' in data else {}), **({'paint': data['paint']} if 'paint' in data else {}), 'sides': data['sides']}
        return re.sub(r'"(\w+)":', r'\1: ', json.dumps(short(o), separators=(', ', ':'))).replace('.0,', ',').replace('.0]', ']')
    for id, data in done.items():
        if data is None: old.pop(id, None)
        else: old[id] = '[' + ', '.join(map(said, data)) + ']' if isinstance(data, list) else said(data)
    made = '// Written by scripts/clocks.py from the models themselves. Do not edit: run it again.\n'; rows = ''.join(f"  '{k}': {v},\n" for k, v in sorted(old.items()))
    if what == 'figures': head = "import type { Clock } from '../../clock/lay';\n\n/** The clocks among the photographs in the hall, and where their figures lie and go. */\nexport const figures: Record<string, Clock> = {\n"
    else: head = "import type { Clock } from './lay';\n\n/** The clocks in the still pictures: of each piece on its stand, of the view in front of each in the hall, for a tall window and for a wide one, and of the hall from its door. */\nexport const stills: Record<string, Clock[]> = {\n"
    open(tables[what], 'w').write(made + head + rows + '};\n')
    # the pictures that have a table are asked for by a mark of it, so that a table never meets a picture of another time
    now = {k: read(p) for k, p in tables.items()}; sets = {'posters': [k for k in now['stills'] if '.' not in k and k != 'door'], 'stands': sorted({k.split('.')[0] for k in now['stills'] if k.endswith('.tall') and k[:-4] + 'wide' in now['stills']}), 'cutouts': [*now['figures'], 'far']}
    mark = hashlib.sha256(json.dumps(now, sort_keys=True).encode()).hexdigest()[:6]
    open(f'{ROOT}/src/clock/edition.ts', 'w').write(made + "\n/** The mark of the tables that say where the figures go. The pictures without a time, in public/timed, are asked for with it: one that a browser has kept from before would not fit them. */\nexport const edition = '" + mark + "';\n/** The pieces with such a picture. */\nexport const timed: Record<'posters' | 'stands' | 'cutouts', string> = {\n" + ''.join(f"  {k}: ' {' '.join(v)} ',\n" for k, v in sets.items()) + "};\n/** Written in by the build (scripts/old-pictures.ts): the pieces whose ordinary picture has been taken again since. Until they are done again they go by that one, with no time laid on it. */\ndeclare const __OLD__: string | undefined;\n/** Whether a piece goes by its picture without a time. In the hall it is all or none. */\nexport const isTimed = (kind: keyof typeof timed, id: string): boolean => { const old = typeof __OLD__ === 'string' ? __OLD__ : ''; return timed[kind].includes(` ${id} `) && !old.includes(kind === 'cutouts' ? ' cutouts ' : ` ${kind}/${id} `); };\n/** And the hall from its door. */\nexport const doorTimed = (): boolean => !(typeof __OLD__ === 'string' && __OLD__.includes(' door '));\n/** What the address of a picture is: that of a clock is in the folder of its own, with the mark behind it. */\nexport const address = (kind: keyof typeof timed, id: string, rest: string): string => (isTimed(kind, id) ? `./timed/${kind}/${id}-${rest}.webp?${edition}` : `./${kind}/${id}-${rest}.webp`);\n")
    used = sorted({int(x) for p in tables.values() for v in read(p).values() for x in re.findall(r'type: \[(\d+)', v)})
    open(f'{ROOT}/src/clock/wide.ts', 'w').write(made + "/** How wide the characters `0` to `9` and `:` are, as a share of the height of the type, by its weight. */\nexport const wide: Record<number, number[]> = {\n" + ''.join(f"  {w}: {[round(x, 3) for x in advance(w)]},\n" for w in used) + '};\n')


# the views in front of a piece: how large they are, and where the piece can be in them. Its neighbours are cut off by the edges, and none of them can be read
STANDS = {'tall': (640, 964), 'wide': (1520, 760)}
def size_of(id): return (1600, 900) if id == 'door' else STANDS[id.split('.')[1]] if '.' in id else (760, 760)
# in a picture of the hall, the part in which a clock stands. It is the piece with some room round it, from the model and the camera, and is filled in once the picture has been taken for the first time
PARTS = {}
def several(id): return PARTS.get(id, {})
def parts_of(cam, id):
    if '.' not in id and id != 'door': return
    w, h = size_of(id); seen = cam.where(id); PARTS[id] = {}
    for k, sides in seen.items():
        b = sides[0]['piece']
        if not b: continue
        gx, gy = (b[2] - b[0]) * 0.06 + 6, (b[3] - b[1]) * 0.06 + 6; x0, y0, x1, y1 = (int(min(max(z, 0), top)) // 2 * 2 for z, top in ((b[0] - gx, w), (b[1] - gy, h), (b[2] + gx + 2, w), (b[3] + gy + 2, h)))
        # one that stands further into the hall than this is too small to be read
        if x1 - x0 > 8 and y1 - y0 > 8 and (id != 'door' or y1 - y0 > 36): PARTS[id][k if id == 'door' else 'piece'] = (x0, y0, x1, y1)

def mirrored(cam, id):
    """The view in front of the piece that shows the clocks of others: it is photographed whole, with no time on any of them, and no figures are laid on it."""
    w, h = size_of(id); PARTS[id] = {'whole': (0, 0, w, h)}; names = pictures_of(id)
    # the hall may still hold clocks from the picture before, and some of them do not know a figure that is empty
    cam.open()
    for d, name in zip((True, False), names): Image.fromarray(cam.shoot(id, d, '__:__:__')[0][:, :w].astype(np.uint8)).save(f'{ROOT}/public/timed/{name}.webp', 'webp', quality=86, method=6)
    write({id: []}, 'stills'); took(names); print(f'{id}: the clocks in it show no time', flush=True)

def stills(cam, ids):
    """The still pictures of the clocks: the picture without its time, and beside it a file with the figures. The page puts them together (src/clock/face.ts)."""
    global W, H, VIEWS, OWN
    if VIEWS > 1: VIEWS, OWN = 1, OWN | {'mechanical-television', 'split-flap'}
    for id in ids:
        if '.' in id and id.split('.')[0] in MIRROR: mirrored(cam, id); continue
        parts_of(cam, id); size = size_of(id); parts = [f'{id}@{k}' for k in several(id)] or [id]; all_ = []
        for one in parts:
            box_ = several(id)[one.split('@')[1]] if '@' in one else (0, 0, *size); W, H = box_[2] - box_[0], box_[3] - box_[1]
            got = taken(cam, one)
            if got is None: print(f'  {one} shows no time', flush=True); continue
            if isinstance(got, str) or got[3] > GOOD: print(f'  {one} CANNOT BE TAKEN APART', got if isinstance(got, str) else f'{got[3]:.2f}', flush=True); failed.append(one); continue
            data, pics, mine, _ = got; all_.append((box_, data, {d: p[:H, :W] for d, p in pics.items()}, {d: p[H:] for d, p in pics.items()}, mine))
        names = pictures_of(id)
        if not all_: write({id: None}, 'stills'); drop(names); took(names); continue
        wide = max(p[True].shape[1] for *_, p, _ in all_); rows = [x[1]['rows'] for x in all_]; clocks = []; y = 0
        for (x0, y0, *_), data, *_ in all_:
            for s in data['sides']:
                if not s: continue
                s['cells'] = [[c[0], c[1] + y, c[2], c[3]] for c in s['cells']]
                if 'each' in s: s['each'] = [[q, x + x0, y_ + y0, *rest] for q, x, y_, *rest in s['each']]
                if 'grid' in s: a, b, c_, d_, e, f, p, q, r = s['grid']; s['sign'][1] += y; s['grid'] = [a, b, c_ - a * x0 - b * y0, d_, e, f - d_ * x0 - e * y0, p, q, r - p * x0 - q * y0]
                if 'places' in s: s['places'] = [p and [p[0] + x0, p[1] + y0, p[2], p[3]] for p in s['places']]
                if 'line' in s: a, b, k, lean = s['line']; s['line'] = [a + x0, b + k * x0, k, lean]; s['clip'] = [c + x0 for c in s['clip']]; s['top'] = [s['top'][0] + y0, s['top'][1]]; s['foot'] = [s['foot'][0] + y0, s['foot'][1]]
            if 'hands' in data: data['hands']['sides'] = [h and [h[0] + x0, h[1] + y0, *h[2:]] for h in data['hands']['sides']]
            y += data['rows']; clocks.append(data)
        for d in (True, False):
            when = 'day' if d else 'night'; whole = np.zeros((size[1], size[0], 3)); m = np.zeros((size[1], size[0]), bool)
            for (x0, y0, x1, y1), _, base, _, mine in all_: whole[y0:y1, x0:x1] = base[d]; m[y0:y1, x0:x1] = mine
            strip = np.full((sum(rows), wide, 3), 128, np.uint8); y = 0
            for *_, p, _ in all_: strip[y:y + p[d].shape[0], :p[d].shape[1]] = p[d]; y += p[d].shape[0]
            name = f'door-{when}-%s' if id == 'door' else f"stands/{id.split('.')[0]}-{when}-%s" if '.' in id else f'posters/{id}-{when}-%s'
            for k in (1,) if '.' in id else (1, 2):
                w = id.split('.')[1] if '.' in id else size[0] // k; s = strip; was = np.asarray(Image.open(f'{ROOT}/public/{name % w}.webp').convert('RGB'))
                if k == 2:
                    e = s.astype(float) / 127.5 - 1; e = e * np.abs(e); e = e.reshape(e.shape[0] // 2, 2, e.shape[1] // 2, 2, 3).mean((1, 3)); s = np.round(127.5 + 127.5 * np.sign(e) * np.sqrt(np.abs(e))).astype(np.uint8)
                # the picture there is stays as it is, but for the clock
                a, b, at = whole, m, 10 // k
                if k == 2: a = a.reshape(size[1] // 2, 2, size[0] // 2, 2, 3).mean((1, 3)); b = b.reshape(size[1] // 2, 2, size[0] // 2, 2).any((1, 3))
                img = Image.fromarray(onto(was, np.where(b[..., None] | (a > 0).any(2)[..., None], a, was), b, at))
                img.save(f'{ROOT}/public/timed/{name % w}.webp', 'webp', quality=86, method=6)
                if s.size: Image.fromarray(s).save(f'{ROOT}/public/timed/{name % w}-time.webp', 'webp', quality=86, method=6)
        write({id: clocks}, 'stills'); took(names); print(f'{id}: {sum(rows)} rows', flush=True)


def photographs(cam, ids):
    """The same for the photographs in the hall: the three sides of a piece, with the figures below them in the same file."""
    for id in ids:
        names = pictures_of(id, True); got = taken(cam, id)
        if got is None or isinstance(got, str) or got[3] > GOOD:
            if got is not None: print(f'  {id} CANNOT BE TAKEN APART', got if isinstance(got, str) else f'{got[3]:.2f}', flush=True); failed.append(f'{id} in the hall')
            write({id: None}); drop(names); took(names); continue
        data, pics, m, _ = got; m = np.concatenate([m, m], 1)
        for day, name in zip((True, False), names):
            was = np.asarray(Image.open(f'{ROOT}/public/{name}.webp').convert('RGB')); pics[day][:VIEWS * H] = onto(was[:VIEWS * H], pics[day][:VIEWS * H], m)
            Image.fromarray(pics[day]).save(f'{ROOT}/public/timed/{name}.webp', 'webp', quality=88, method=6)
        write({id: data}); took(names); print(f"{id} in the hall: {data['rows']} rows", flush=True)


# ---------- what has changed ----------
failed = []
def pictures_of(id, hall=False):
    """The files of one picture, by day and by night and in each size: of a piece in the hall, on its stand, in front of the visitor (`.tall`, `.wide`), or of the door."""
    if hall: return [f'cutouts/{id}-{w}' for w in ('day', 'night')]
    if id == 'door': return [f'door-{w}-{s}' for w in ('day', 'night') for s in (800, 1600)]
    if '.' in id: piece, shape = id.split('.'); return [f'stands/{piece}-{w}-{shape}' for w in ('day', 'night')]
    return [f'posters/{id}-{w}-{s}' for w in ('day', 'night') for s in (380, 760)]
def drop(names):
    for n in names:
        for file in (f'{ROOT}/public/timed/{n}.webp', f'{ROOT}/public/timed/{n}-time.webp'):
            if os.path.exists(file): os.remove(file)
def is_new(names):
    """Whether one of these ordinary pictures is another than the one the picture without a time was made from."""
    path = f'{ROOT}/src/clock/taken.json'; had = json.load(open(path)) if os.path.exists(path) else {}
    return any(had.get(n) != hashlib.sha256(open(f'{ROOT}/public/{n}.webp', 'rb').read()).hexdigest()[:10] for n in names)
def table(what):
    text = open(f"{ROOT}/{'src/three/walk/figures.ts' if what == 'figures' else 'src/clock/stills.ts'}").read()
    return {k: json.loads(re.sub(r'([{ ,])(\w+): ', r'\1"\2": ', v)) for k, v in re.findall(r"^  '([a-z0-9.-]+)': (.*),$", text, re.M)}
def model_moved(cam, id, data=None):
    """Whether a clock no longer looks as it does in its photographs, though these have not been taken again: the share of it that has changed."""
    from scipy import ndimage as nd
    real = cam.shoot(id, True, '18:30:56' + ('#!' if id in BOARD else ''))[0]
    if real is None: return 1.0
    pic = np.asarray(Image.open(f"{ROOT}/public/{'timed/' if data else ''}cutouts/{id}-day.webp").convert('RGB')); mine = (tell({'type': None, 'cover': False, **data}, pic, '18:30:56') if data else pic).astype(float); real = real.astype(float)
    off = np.abs(nd.uniform_filter(real - mine, (5, 5, 1))).max(2) > 20; there = np.maximum(real, mine).max(2) > 8
    return float((off & there).sum() / max(1, there.sum()))

class Site:
    """The site as it is being written, unless SITE says where it is already served. It looks at no file twice, so that a page is not loaded anew in the middle of a photograph."""
    def __enter__(self): self.own = None if os.environ.get('SITE') else self.start(); return self
    def start(self):
        global SITE
        import subprocess
        code = "import('vite').then(async (v) => { const s = await v.createServer({ server: { host: '127.0.0.1', port: 5190, watch: null, hmr: false } }); await s.listen(); console.log(s.resolvedUrls.local[0] ?? s.resolvedUrls.network[0]); });"
        p = subprocess.Popen(['node', '-e', code], cwd=ROOT, stdout=subprocess.PIPE, text=True, env={**os.environ, 'VITE_CONFIG_NATIVE_IGNORE_WARNING': 'true'}); SITE = p.stdout.readline().strip()
        while SITE and 'http' not in SITE: SITE = p.stdout.readline().strip()
        if not SITE: sys.exit('the site could not be served: run npm ci first')
        return p
    def again(self):
        """With the tables as they now are."""
        if self.own: self.__exit__(); self.own = self.start()
    def __exit__(self, *_):
        if self.own: self.own.terminate(); self.own.wait()

def run():
    import shutil, signal, subprocess
    # whoever stops it stops the site and the scripts it has started as well
    signal.signal(signal.SIGTERM, lambda *_: sys.exit(1))
    from playwright.sync_api import sync_playwright
    want = os.environ['IDS'].split(',') if os.environ.get('IDS') else None; mine = lambda id: not want or id.split('.')[0] in want
    with Site() as site, sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME'), args=ARGS); cam = Camera(b); cam.open(); all_ = cam.page.evaluate('window.cutouts.ids')
        hall = [id for id in all_ if mine(id) and (want or is_new(pictures_of(id, True)))]
        # a model that has changed while its ordinary pictures have not: those are taken first
        moved = [id for id, data in table('figures').items() if id in all_ and id not in hall and mine(id) and model_moved(cam, id, data) > MOVED]
        # and a piece that shows the time in some moments only, whose pictures were taken in one in which it does
        moved += [id for id in re.findall(r"'([a-z0-9-]+)': \[", open(f'{ROOT}/src/three/walk/moments.ts').read()) if mine(id) and model_moved(cam, id) > QUIET]
        if moved:
            print('these no longer look like their pictures, which are taken again first:', ', '.join(moved), flush=True); cam.page.close(); cam.page = None
            for script, what in (('posters', ''), ('stands', ''), ('door', ''), ('cutouts', 'pieces'), ('cutouts', 'sheets')):
                # the door shows the first pieces of the first hall. The photographs come last: they are what tells a run that was stopped that all of this is done
                if script != 'door' or set(moved) & set(all_[:9]): subprocess.run(['node', f'scripts/{script}.mjs'], cwd=ROOT, check=True, env={**os.environ, 'SITE': SITE, 'IDS': ','.join(moved), 'ONLY': what})
            hall += [id for id in moved if id not in hall]
        if hall: print('in the hall:', ', '.join(hall), flush=True)
        photographs(cam, hall); clocks = list(table('figures')); b.close(); site.again()
        if hall or is_new(['cutouts/far-day', 'cutouts/far-night']): b = p.chromium.launch(executable_path=os.environ.get('CHROME'), args=ARGS); sheets(Camera(b)); b.close()
        # the still pictures of the pieces that show the time, by their kind: a hall that is open for one kind stays open
        still = [f'{id}{shape}' for shape in ('', '.tall', '.wide') for id in all_ if (id in clocks or os.path.exists(f"{ROOT}/public/timed/{pictures_of(id + shape)[0]}.webp")) and mine(id) and (want or is_new(pictures_of(id + shape)))] + [f'{id}{shape}' for shape in ('.tall', '.wide') for id in all_ if id in MIRROR and mine(id) and (want or is_new(pictures_of(id + shape)))]
        if (not want or 'door' in want) and (want or is_new(pictures_of('door'))): still.append('door')
        if still: print('still pictures:', ', '.join(still), flush=True)
        for kind in ('', '.tall', '.wide', 'door'):
            some = [x for x in still if (x == 'door' if kind == 'door' else x.endswith(kind) if kind else '.' not in x and x != 'door')]
            if some: b = p.chromium.launch(executable_path=os.environ.get('CHROME'), args=ARGS); cam = Painter(b); cam.open(); stills(cam, some); b.close()
    if not os.environ.get('KEEP'): shutil.rmtree(KEEP, ignore_errors=True)
    if not hall and not still: print('every clock is as its pictures show it')
    if failed: sys.exit('These show 12:38 until the script can take them apart: ' + ', '.join(failed))


if __name__ == '__main__': run()
