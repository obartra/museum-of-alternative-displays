#!/usr/bin/env python3
"""
Whether every clock in the hall shows the visitor's own time, give or take a minute.

    npm run dev                              (in one terminal)
    python3 scripts/time-check.py            (in another; needs playwright and Pillow for Python)

It sets the clock of the browser, stands at the door, in front of every piece and between any two, and asks the hall what each clock that is
in the picture says: a photograph, or a model that runs. It does so on a phone and on a computer, by day and by night, and waits at one place
while the minute and the hour change. The pictures it takes are laid out in sheets, in the folder OUT, for someone to look at.
SITE points it at another address, CHROME at a browser to use, AT is the time to begin at, and ONLY=phone-night does one of the four.
"""
import io, os, sys, tempfile
from PIL import Image
from playwright.sync_api import sync_playwright

SITE = os.environ.get('SITE', 'http://localhost:5173/'); OUT = os.environ.get('OUT') or tempfile.mkdtemp(); AT = os.environ.get('AT', '18:30:05')
ARGS = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
# the clock of the page can be set again while it is open
CLOCK = """(() => { const D = Date; let by = 0; window.__set = (h, m, s) => { by = new D(2026, 5, 15, h, m, s).getTime() - D.now(); }; window.__set(%s);
  class T extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + by); } static now() { return D.now() + by; } } window.Date = T; })()"""
# what the clocks in the picture say that are not models, and how many minutes the furthest of them is off
SAID = """() => { const g = window.__hall, now = new Date(), min = now.getHours() * 60 + now.getMinutes(); g.camera.updateMatrixWorld();
  let off = 0, seen = 0; const odd = [];
  for (const s of g.stands.stands) { const u = s.card.material.uniforms; if (!s.card.visible || !window.__clocks[s.place.id]) continue; seen++;
    const said = s.told, t = said ? Number(said.slice(0, 2)) * 60 + Number(said.slice(3, 5)) : -9999, d = Math.min(Math.abs(t - min), 1440 - Math.abs(t - min));
    if (d > 1) odd.push(s.place.id + ' ' + said); off = Math.max(off, d); }
  return { off, seen, odd, live: g.stands.count.live }; }"""

def look(b, phone, day):
    name = f"{'phone' if phone else 'computer'}-{'day' if day else 'night'}"
    page = b.new_context(service_workers='block', **(dict(viewport=dict(width=390, height=760), is_mobile=True, has_touch=True) if phone else dict(viewport=dict(width=1100, height=700)))).new_page()
    page.set_default_timeout(180000); page.add_init_script(CLOCK % ', '.join(str(int(x)) for x in AT.split(':')) + f"; try {{ localStorage.setItem('lights', '{'on' if day else 'off'}'); }} catch {{}}"); wrong = []
    page.on('pageerror', lambda e: wrong.append(f'{name}: {e}'))
    # the pictures that are there before the hall is: from the door, and in front of a piece
    for place, img in (('', 'img[data-door]'), ('#walk-split-flap', '.view__still img')):
        page.goto('about:blank'); page.goto(SITE + '?gl=force' + place); page.wait_for_selector(img + '[data-time]', state='attached')
        if (t := page.get_attribute(img, 'data-time')) != AT[:5]: wrong.append(f'{name}: {img} says {t}')
    page.wait_for_selector('canvas.is-live')
    ids = page.evaluate("""async () => { window.__hall = (await import('/src/three/engine.ts')).engine().gallery; window.__clocks = (await import('/src/three/walk/figures.ts')).figures; window.__plan = (await import('/src/three/walk/plan.ts')).places; return window.__plan.map((p) => p.id); }""")
    shots = []; stops = ['door'] + [x for i, id in enumerate(ids) for x in ((id, f'{i}+') if i + 1 < len(ids) else (id,))]
    for n, stop in enumerate(stops):
        if stop == 'door': page.evaluate('() => { __hall.put({ x: 1.7, z: 0, yaw: -Math.PI / 2 }); __hall.pose(); __hall.locate(); }')
        elif stop.endswith('+'): page.evaluate('(i) => { const a = __plan[i], b = __plan[i + 1]; __hall.put({ x: (a.x + b.x) / 2 - 3, z: 0, yaw: -Math.PI / 2 }); __hall.pose(); __hall.locate(); }', int(stop[:-1]))
        else: page.evaluate('(id) => __hall.goPiece(id, true)', stop)
        for wait in (120, 900):
            page.wait_for_timeout(wait); said = page.evaluate(SAID)
            if said['odd']: wrong.append(f"{name}, {stop}: {', '.join(said['odd'])}")
        c = page.locator('canvas.is-live').bounding_box(); clip = dict(x=c['x'], y=max(0, c['y']), width=c['width'], height=min(c['height'], page.viewport_size['height'] - max(0, c['y'])))
        shots.append(Image.open(io.BytesIO(page.screenshot(clip=clip))).convert('RGB'))
    w = 240 if phone else 440; h = round(shots[0].height * w / shots[0].width); cols = 8 if phone else 5
    for k in range(0, len(shots), cols * 7):
        part = shots[k:k + cols * 7]; sheet = Image.new('RGB', (w * cols, h * -(-len(part) // cols)))
        for i, s in enumerate(part): sheet.paste(s.resize((w, h)), ((i % cols) * w, i // cols * h))
        sheet.save(f'{OUT}/{name}-{k // (cols * 7)}.png')
    # the minute and the hour change while the visitor stands still
    page.evaluate("() => __hall.goPiece('split-flap', true)"); page.wait_for_timeout(1500); page.evaluate('() => window.__set(18, 59, 55)'); page.wait_for_timeout(1500)
    before = page.evaluate(SAID); page.wait_for_timeout(6500); after = page.evaluate(SAID); times = page.evaluate("() => [...new Set(__hall.stands.stands.filter((s) => s.card.visible && __clocks[s.place.id]).map((s) => s.told.slice(0, 5)))]")
    if before['odd'] or after['odd'] or times != ['19:00']: wrong.append(f'{name}, as seven o\'clock came: {before} {after} {times}')
    print(name, len(stops), 'places', 'all right' if not wrong else f'{len(wrong)} wrong', flush=True); page.context.close(); return wrong

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME'), args=ARGS); wrong = []
    for phone in (False, True):
        for day in (True, False):
            if os.environ.get('ONLY') in (None, f"{'phone' if phone else 'computer'}-{'day' if day else 'night'}"): wrong += look(b, phone, day)
    b.close()
for w in wrong: print(w)
print('the pictures are in', OUT); sys.exit(bool(wrong))
