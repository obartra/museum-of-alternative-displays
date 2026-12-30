"""Read every page of the built site the way a search engine does, without scripts, and say what is wrong.

    python3 scripts/crawl.py [dist]

It looks at what `scripts/static-pages.ts` wrote. For each page: the way back to the museum's folder, the
address the page gives as its own, a title no other page has, a sentence, the same place in the other languages
and whether those pages point back, the data for a search engine, one heading, and whether every link and
picture in the plain words leads somewhere. Then whether every page can be reached from the entrance of its
language by following links, and whether the sitemap lists the pages and nothing else.

It also checks that llms.txt and llms-full.txt, the files for AI agents, match the pages.
It ends with an error if anything is wrong, so that the build stops.
"""
import json
import os
import re
import sys
from datetime import datetime
from html import unescape
from urllib.parse import urlsplit
from pathlib import Path
from collections import defaultdict

dist = (sys.argv[1] if len(sys.argv) > 1 else 'dist').rstrip('/')


def one(rx, s):
    m = re.search(rx, s, re.S)
    return m.group(1) if m else None


pages = {}
for root, _, files in os.walk(dist):
    if 'index.html' in files:
        rel = os.path.relpath(root, dist).replace(os.sep, '/')
        pages['' if rel == '.' else rel + '/'] = open(os.path.join(root, 'index.html'), encoding='utf-8').read()

site = one(r'<link rel="canonical" href="([^"]+)"', pages[''])
# a language is a folder at the top that has an About page of its own
langs = sorted(p.split('/')[0] for p in pages if re.fullmatch(r'[a-z-]+/about/', p))
lang_of = lambda path: path.split('/')[0] if path.split('/')[0] in langs else ''
# Pages are immutable for this crawl. Extract the plain body once instead of
# rescanning the entire HTML (including inline CSS) at every incoming link.
bodies = {path: one(r'<main id="main" data-plain[^>]*>(.*?)</main>', html) or ''
          for path, html in pages.items()}

wrong, titles = [], defaultdict(list)

def check_images(path, node, body):
    # A social card can fall back to a model even when the biography shows a portrait.
    if re.fullmatch(r'(?:[a-z-]+/)?person/[^/]+/', path):
        portrait = one(r'<img src="(people/[^"]+)"', body)
        if node.get('image') != (site + portrait if portrait else None) or 'primaryImageOfPage' in node:
            wrong.append(f'{path}: the biography must link only to its own portrait, without model rights')
        return

    images = node.get('image', [])
    primary = node.get('primaryImageOfPage')
    if node['@type'] == 'ItemPage':
        poster = one(r'<img src="((?:timed/)?posters/[^"]+)"', body)
        if not poster or not primary or primary.get('contentUrl') != site + poster:
            wrong.append(f'{path}: primary image does not match the visible poster')
        archive = {site + name for name in re.findall(r'href="(media/[^"]+\.webp)"', body)}
        if {picture['contentUrl'] for picture in images} != archive or len(images) != len(archive):
            wrong.append(f'{path}: archive pictures and structured image credits disagree')
        # The licence in the markup must be the one offered beside that particular image.
        for picture in images:
            item = body.partition(f'<li><a href="{picture["contentUrl"][len(site):]}">')[2].partition('</li>')[0]
            terms = one(r'<a href="([^"]+)" rel="noopener license">', item)
            if not terms or unescape(terms) != picture.get('license'):
                wrong.append(f'{path}: licence differs from the visible credit for {picture["contentUrl"]}')

    if primary:
        images = [*images, primary]
    for picture in images:
        src = picture['contentUrl']
        if not isinstance(src, str) or not src.startswith(site) or not (Path(dist) / src[len(site):]).is_file():
            wrong.append(f'{path}: its data names a picture that is not there: {src}')
            continue
        if picture['@type'] != 'ImageObject' or src.startswith((site + 'og/people/', site + 'people/')):
            wrong.append(f'{path}: unexpected image rights for {src}')
        for field in ('creditText', 'copyrightNotice', 'license', 'acquireLicensePage'):
            value = picture.get(field)
            if not isinstance(value, str) or not value.strip() or (
                    field in ('license', 'acquireLicensePage') and
                    (not value.startswith('https://') or not urlsplit(value).hostname)):
                wrong.append(f'{path}: missing or invalid {field} for {src}')
        creators = picture.get('creator', [])
        if not isinstance(creators, list):
            creators = [creators]
        named = not str(picture.get('creditText', '')).startswith('Unknown ')
        if bool(creators) != named or any(
                not isinstance(c, dict) or c.get('@type') not in ('Person', 'Organization')
                or not isinstance(c.get('name'), str) or not c['name'].strip() for c in creators):
            wrong.append(f'{path}: missing or incorrect creator for {src}')


modified = {}
for path, html in sorted(pages.items()):
    url = site + path
    if one(r'<base href="([^"]+)"', html) != ('../' * path.count('/') or './'):
        wrong.append(f'{path}: the base does not lead back to the museum')
    if one(r'<link rel="canonical" href="([^"]+)"', html) != url:
        wrong.append(f'{path}: the canonical address is not its own')
    lang = one(r'<html lang="([^"]+)"', html)
    titles[one(r'<title>([^<]*)</title>', html)].append(path)
    if not one(r'<meta name="description" content="([^"]+)"', html):
        wrong.append(f'{path}: no sentence in the head')
    alts = re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"', html)
    if (lang, url) not in alts:
        wrong.append(f'{path}: no hreflang for itself ({lang})')
    for tag, to in alts:
        other = to[len(site):]
        if other not in pages:
            wrong.append(f'{path}: hreflang {tag} leads nowhere: {other}')
        elif tag != 'x-default':
            if one(r'<html lang="([^"]+)"', pages[other]) != tag:
                wrong.append(f'{path}: hreflang {tag} leads to a page in another language')
            if f'<link rel="alternate" hreflang="{lang}" href="{url}">' not in pages[other]:
                wrong.append(f'{path}: {other} does not point back')
    try:
        node = json.loads(one(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', html))['@graph'][1]
        if node['url'] != url or node['inLanguage'] != lang:
            wrong.append(f'{path}: its data names another page or language')
        if 'dateModified' in node:
            stamp = node['dateModified']
            try:
                modified[path] = datetime.strptime(stamp, '%Y-%m-%dT%H:%M:%S%z').date().isoformat()
            except (TypeError, ValueError):
                wrong.append(f'{path}: dateModified needs a valid date, time and UTC offset, got {stamp!r}')
        if re.fullmatch(r'(?:[a-z-]+/)?person/[^/]+/', path):
            person = node.get('mainEntity', {})
            if (node['@type'] != 'WebPage' or not isinstance(person, dict) or
                    person.get('@type') != 'Person' or person.get('name') != node['name']):
                wrong.append(f'{path}: expected a biography with a named Person as its main entity')
        for crumb in node.get('breadcrumb', {}).get('itemListElement', []):
            if crumb['item'][len(site):] not in pages:
                wrong.append(f'{path}: a breadcrumb leads nowhere: {crumb["item"]}')
        check_images(path, node, bodies[path])
    except (TypeError, ValueError, KeyError, IndexError) as e:
        wrong.append(f'{path}: its data cannot be read: {e}')
    body = bodies[path]
    if body.count('<h1>') != 1:
        wrong.append(f'{path}: {body.count("<h1>")} main headings in the plain words')
    for href, tongue in re.findall(r'<a href="([^"]+)"( hreflang="[^"]+")?', body):
        if href == 'mailto:class@altdisplays.com' and re.fullmatch(r'(?:[a-z-]+/)?teach/', path):
            continue
        if href.startswith('mailto:'):
            if not re.fullmatch(r"mailto:portraits@altdisplays\.com(?:\?subject=(?:[A-Za-z0-9_.!~*()'-]|%[0-9A-F]{2})+)?", href.replace('&#39;', "'")) or re.search(r'%0[AD]', href, re.I):
                wrong.append(f'{path}: invalid portrait email link: {href}')
            continue
        if re.match(r'https?:', href):
            continue
        # A named view and a guided walk are states of the page at the path.
        target = re.sub(r'(?:\?view=[a-z0-9-]+&amp;lights=(?:on|off)|#tour-(?:women|black))$', '', href)
        if '?embed&amp;pupil' in target:
            embed = re.fullmatch(r'([a-z-]+/)?\?embed&amp;pupil(?:&amp;view=[a-z0-9-]+&amp;lights=(?:on|off))?#embed-([a-z0-9-]+)', target)
            if not embed or not path.startswith(f"{embed[1] or ''}teach/{embed[2]}/"):
                wrong.append(f'{path}: incorrect pupil model {href}')
            else:
                target = f"{embed[1] or ''}piece/{embed[2]}/"
        if '#in-class-' in target:
            target, anchor = target.split('#', 1)
            if f'id="{anchor}"' not in bodies.get(target, ''):
                wrong.append(f'{path}: missing class note at {href}')
        to = '' if target == './' else target
        if re.search(r'\.[a-z0-9]{2,5}$', to):
            if not os.path.exists(os.path.join(dist, to)):
                wrong.append(f'{path}: a link to a file that is not there: {href}')
        elif to not in pages:
            wrong.append(f'{path}: a link leads nowhere: {href}')
        elif lang_of(to) != lang_of(path) and not tongue:
            wrong.append(f'{path}: a link leaves the language: {href}')
    for src in re.findall(r'<img src="([^"]+)"', body):
        if not os.path.exists(os.path.join(dist, src.split('?')[0])):
            wrong.append(f'{path}: a picture that is not there: {src}')

# every page is reached from the entrance of its language by links in the plain words
for lang in [''] + langs:
    top = lang + '/' if lang else ''
    seen, todo = {top}, [top]
    while todo:
        for href in re.findall(r'<a href="([^"]+)"', bodies[todo.pop()]):
            to = '' if href == './' else href
            if to in pages and to not in seen:
                seen.add(to)
                todo.append(to)
    lost = [p for p in pages if lang_of(p) == lang and p not in seen]
    if lost:
        wrong.append(f'{lang or "en"}: {len(lost)} pages no link leads to, such as {lost[0]}')

sitemap = (Path(dist) / 'sitemap.xml').read_text(encoding='utf-8')
listed = {u[len(site):] for u in re.findall(r'<loc>([^<]+)</loc>', sitemap)}
for entry in re.findall(r'<url>(.*?)</url>', sitemap, re.S):
    path = (one(r'<loc>([^<]+)</loc>', entry) or '')[len(site):]
    if one(r'<lastmod>([^<]*)</lastmod>', entry) != modified.get(path):
        wrong.append(f'{path}: sitemap lastmod and structured dateModified disagree')
handouts = {p for p in pages if re.fullmatch(r'(?:[a-z-]+/)?teach/[a-z0-9-]+/(try|guess|work|argue)/', p)}
for path in handouts:
    prefix, activity = path.split('teach/')
    piece, kind, _ = activity.split('/')
    label = bodies.get(f'{prefix}piece/{piece}/', '')
    block = one(f'id="in-class-{kind}"[^>]*>.*?</div>(.*?)</div>', label) or ''
    questions = re.findall(r'<p>.*?</p>', block, re.S)
    if not questions or questions != re.findall(r'<p>.*?</p>', bodies[path].split('<footer>')[0], re.S):
        wrong.append(f'{path}: missing class prompt from the label')
    if '<meta name="robots" content="noindex">' not in pages[path] or 'class="pupil"' not in bodies[path] or 'class="answers"' in bodies[path]:
        wrong.append(f'{path}: check pupil page, indexing and answers')
# A translated activity needs the same preparation, pupil and teacher routes.
def activities(prefix):
    return {p[len(prefix):] for p in handouts if p.startswith(prefix + 'teach/')}

english_teacher = bodies.get('teach/', '')
english_activities = activities('')
for prefix in [''] + [lang + '/' for lang in langs]:
    teaching = prefix + 'teach/'
    for path in (prefix, prefix + 'about/'):
        if f'href="{teaching}"' not in bodies[path]:
            wrong.append(f'{path}: missing teacher entrance')
    if teaching not in pages or 'noindex' in pages[teaching]:
        wrong.append(f'{teaching}: missing or unlisted teacher index')
    if activities(prefix) != english_activities:
        wrong.append(f'{teaching}: pupil pages differ from the English set')
    teacher = bodies.get(teaching, '')
    for marker in ('class="preparation"', 'class="desk-guide"', 'class="class-actions"'):
        if teacher.count(marker) != english_teacher.count(marker):
            wrong.append(f'{teaching}: incomplete activities at {marker}')
expected = set(pages) - handouts
if listed != expected:
    wrong.append(f'sitemap: {len(listed - expected)} unexpected addresses, {len(expected - listed)} pages not listed')
# Teacher pages live on the same host but are never an entrance dependency.
if 'teach/' not in pages or not handouts:
    wrong.append('missing teacher page or pupil handouts')
if '.desk-guide' in pages['']:
    wrong.append('the ordinary entrance includes classroom styles')
for bundle in (Path(dist) / 'assets').glob('*.js'):
    if bundle.name.startswith(('classroom-', 'teaching-', 'class-')):
        continue
    data = bundle.read_text()
    if any(marker in data for marker in ('Boston planned', 'ui.class.teacher', 'piece.split-flap.class.', 'teach.allKit')):
        wrong.append(f'{bundle}: museum bundle contains classroom data')
# The files for AI agents are written from the same data as the pages. Hold them to it: every link in the map
# leads to a page, every piece page is on the map and has its label in the full file, under its own name and
# with the sentence its page opens with.
import html as htmllib
flat = lambda t: re.sub(r'\s+', ' ', htmllib.unescape(t)).strip()
for name in ('llms.txt', 'llms-full.txt'):
    if not os.path.exists(os.path.join(dist, name)):
        wrong.append(f'{name}: missing')
if not any(w.startswith('llms') for w in wrong):
    llms = open(os.path.join(dist, 'llms.txt'), encoding='utf-8').read()
    full = open(os.path.join(dist, 'llms-full.txt'), encoding='utf-8').read()
    for url in re.findall(r'\]\((' + re.escape(site) + r'[^)]*)\)', llms):
        rel = url[len(site):]
        if rel not in pages and not os.path.exists(os.path.join(dist, rel)):
            wrong.append(f'llms.txt: a link leads nowhere: {url}')
    sections = {m.group(2): m.group(1) for m in re.finditer(r'^### (.+)\n\n' + re.escape(site) + r'(piece/[^/\s]+/)$', full, re.M)}
    for path in (p for p in pages if re.fullmatch(r'piece/[^/]+/', p)):
        if f'({site}{path})' not in llms:
            wrong.append(f'llms.txt: {path} is not on the map')
        if path not in sections:
            wrong.append(f'llms-full.txt: no label for {path}')
            continue
        name = flat(one(r'<h1>(.*?)</h1>', bodies[path]) or '')
        if sections[path] != name:
            wrong.append(f'llms-full.txt: {path} is called {sections[path]!r} there and {name!r} on its page')
        lead = flat(one(r'<meta name="description" content="([^"]*)"', pages[path]) or '')
        part = full.split(f'{site}{path}\n', 1)[1].split('\n### ', 1)[0]
        if lead and lead not in flat(part):
            wrong.append(f'llms-full.txt: the label of {path} does not open as its page does')
    for path in sections:
        if path not in pages:
            wrong.append(f'llms-full.txt: a label for a page that is not there: {path}')
for title, where in titles.items():
    if len(where) > 1:
        wrong.append(f'the same title on {len(where)} pages: {title} ({where[0]}, {where[1]})')

print(f'{len(pages)} pages in {len(langs) + 1} languages, {len(wrong)} things wrong')
for line in wrong[:40]:
    print('  ' + line)
sys.exit(1 if wrong else 0)
