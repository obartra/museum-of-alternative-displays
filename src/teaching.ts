import { field, inClass, meta, notesFor, promptText, pupilPath, subject, target, type Words } from './classroom';
import { lessons, type Note } from './data/class';
import { pieceById } from './data/pieces';
import { levels, materials, preparation, supplies, type Supply } from './data/preparation';
import { tours } from './data/tours';
import { address } from './clock/edition';
import { esc } from './html';
import { deskGuide } from './desk-guides';
import { AUTHOR, CLASS_EMAIL, LICENCE } from './site';

export function activities(w: Words) {
  return Object.keys(lessons).flatMap(id => notesFor(w, id).map(n => ({ id, n })))
    .sort((a, b) => Number(b.n.kind === 'try') - Number(a.n.kind === 'try'));
}

function translated(w: Words, key: string, english: string) {
  return w.pre ? w.classroom('prep.' + key) : english;
}

function available(w: Words, id: string) {
  const p = preparation[id];
  return !w.pre || (w.classroom('prep.' + id + '.before') && w.classroom('prep.' + id + '.fallback') &&
    [...Object.keys(p.perGroup), ...p.shared ?? []].every(item => w.classroom('prep.item.' + item)));
}

const pieceName = (w: Words, id: string) => esc(w.piece(pieceById(id)!).name);
const option = (v: string | number, label: string) => `<option value="${v}">${label}</option>`;

function filters(w: Words, all: ReturnType<typeof activities>) {
  const select = (key: 'subject' | 'kind' | 'age' | 'oldest' | 'minutes' | 'equipment', options: string[]) =>
    `<label>${esc(w.ui(`teach.${key}`))}<span class="choice"><select name="${key}">${option('', esc(w.ui(key === 'oldest' ? 'teach.single' : key === 'equipment' ? 'teach.allKit' : 'teach.any')))}${options.join('')}</select><span aria-hidden="true"></span></span></label>`;
  const ages = Array.from({ length: 10 }, (_, i) => option(i + 9, String(i + 9)));
  const kit = [
    option('none', esc(w.ui('teach.noneNeeded'))), option('gather', esc(w.ui('teach.gather'))),
    option('print', esc(w.ui('teach.printKit'))), option('test', esc(w.ui('teach.testKit'))),
  ];
  return `<form hidden class="teach-filter" id="find">
    ${select('age', ages)}${select('oldest', ages)}
    ${select('minutes', [...new Set(all.map(({ n }) => n.minutes))].sort((a, b) => a - b).map(minutes => option(minutes, esc(w.ui('teach.limit', { minutes })))))}
    ${select('equipment', kit)}
    ${select('subject', [...new Set(all.map(({ n }) => n.subject))].map(s => option(s, subject(w, s))))}
    ${select('kind', [...new Set(all.map(({ n }) => n.kind))].map(k => option(k, esc(w.ui(`class.${k}`)))))}
    <div class="result-bar">
      <output>${esc(w.ui('teach.matches'))} <b>${all.length}</b></output>
      <button class="text-key" type="reset">${esc(w.ui('teach.clear'))}</button>
      <button class="btn" type="button" data-jump="results">${esc(w.ui('teach.browse'))}</button>
    </div>
    <div class="no-match" hidden><p role="status">${esc(w.ui('teach.none'))}</p>
      <button class="btn" type="button" data-relax>${esc(w.ui('teach.relax'))}</button></div>
  </form>`;
}

function equipment(w: Words, ids: string[], groups?: number) {
  const { counts, shared } = supplies(ids, groups ?? 1);
  const item = (key: Supply, count?: number) => {
    const title = esc(translated(w, 'item.' + key, materials[key])!);
    const label = count ? `<b>${count} ×</b> ${title}` : title;
    return `<li>${groups ? `<label><input type="checkbox" value="${key}"> ${label}</label>` : label}</li>`;
  };
  const list = [...counts].map(([k, n]) => item(k, n)).join('');
  return `<div class="supplies">
    ${list ? `<div><b>${groups ? esc(w.ui('teach.groups')) + ' · ' + groups : esc(w.ui('teach.group'))}</b><ul>${list}</ul></div>` : ''}
    ${shared.size ? `<div><b>${esc(w.ui('teach.shared'))}</b><ul>${[...shared].map(k => item(k)).join('')}</ul></div>` : ''}
  </div>`;
}

function advice(w: Words, id: string) {
  const prep = preparation[id];
  const setup = prep.setupMinutes === undefined ? '' :
    `<p>${esc(w.ui('teach.setup', { minutes: prep.setupMinutes }))}</p>`;
  return setup + (['before', 'fallback'] as const).map(k =>
    `<p><b>${esc(w.ui(`teach.${k}`))}</b> ${esc(translated(w, id + '.' + k, prep[k])!)}</p>`).join('');
}

function preview(w: Words, id: string, n: Note) {
  const prep = n.kind === 'try' && available(w, id) ? preparation[id] : undefined;
  return `<details class="preview">
    <summary>${esc(w.ui('teach.preview'))}</summary>
    <div class="activity-panel">
      ${prep ? `<div class="preparation">${equipment(w, [id])}
        ${prep.partners ? `<p>${esc(w.ui('teach.pairs'))}</p>` : ''}
        ${advice(w, id)}
        ${id === 'peppers-ghost' ? `<p><a class="btn" href="${w.pre}teach/shape.svg" target="_blank" rel="noopener"><img src="${w.pre}teach/shape.svg" alt="" width="30" height="30"> ${esc(w.ui('teach.shape'))}</a></p>` : ''}
        <label class="add-kit" hidden><input type="checkbox" value="${id}"> ${esc(w.ui('teach.add'))}</label>
        <button hidden type="button" class="text-key" data-jump="materials">${esc(w.ui('teach.plan'))}</button>
      </div>` : ''}
      <div class="trial-prompt">${!prep ? `<img class="preview-piece" src="${address('posters', id!, 'day-380')}" width="380" height="380" loading="lazy" alt="">` : ''}${promptText(w, id, n)}
        <details><summary>${esc(w.ui('teach.answer'))}</summary><p>${field(w, id, n, 'teacher')}</p></details>
      </div>
    </div>
    <div class="class-actions">
      <a href="${w.pre}${pupilPath(id, n)}" class="btn" target="_blank" rel="noopener">${esc(w.ui('teach.project'))}</a>
      <button hidden class="btn" type="button" data-copy>${esc(w.ui('teach.copy'))}</button>
      <button hidden class="btn" type="button" data-print>${esc(w.ui('teach.print'))}</button>
      <output></output>
    </div>
  </details>`;
}

function planner(w: Words) {
  const input = (k: 'count' | 'size', value: number) =>
    `<label>${esc(w.ui(`teach.${k}`))}<input name="${k}" type="number" inputmode="numeric" min="1" max="999" required value="${value}"></label>`;
  return `<details class="planner" id="materials" hidden>
    <summary>${esc(w.ui('teach.plan'))} <span></span></summary>
    <form>
      ${input('count', 30)}${input('size', 2)}
      <label><input type="checkbox" name="demo"> ${esc(w.ui('teach.demo'))}</label>
    </form>
    <div class="shopping"></div>
    <button type="button" class="btn" data-list>${esc(w.ui('teach.printList'))}</button>
  </details>`;
}

const starts = ['colour-wheel-television', 'flexible-display', 'split-flap', 'parallax-barrier', 'peppers-ghost', 'stereoscope'];

function starters(w: Words, rows: ReturnType<typeof activities>) {
  const chosen = starts.flatMap(id => rows.filter(row => row.id === id).slice(0, 1));
  return [...new Set([...chosen, ...rows])].slice(0, 6).map(({ id, n }) =>
    `<a href="${target(w, id, n)}"><img src="${address('posters', id, `${id === 'peppers-ghost' ? 'night' : 'day'}-380`)}" width="380" height="380" alt="">
    <span><span class="muted small">${pieceName(w, id)}</span><strong>${field(w, id, n, 'hook')}</strong><span class="small">${meta(w, n)}</span></span></a>`).join('');
}

export function teach(w: Words): string {
  const all = activities(w);
  const rows = all.map(({ id, n }) => {
    const level = n.kind === 'try' ? preparation[id].level : 'none';
    const label = level === 'none' ? '' : translated(w, 'level.' + level, levels[level]);
    return `<li data-id="${id}" data-subject="${n.subject}" data-kind="${n.kind}" data-min="${n.ages[0]}" data-max="${n.ages[1]}" data-minutes="${n.minutes}" data-equipment="${level}">
      ${n.kind === 'try' ? deskGuide(id, w.ui) : ''}
      <span class="small muted">${subject(w, n.subject)} · ${field(w, id, n, 'practice')} · ${pieceName(w, id)}</span>
      <a href="${target(w, id, n)}"><strong>${field(w, id, n, 'hook')}</strong><span class="small">${meta(w, n)}</span></a>
      ${n.kit ? `<p class="kit-line">${label ? `<b>${esc(label)}</b> · ` : ''}${field(w, id, n, 'kit')}</p>` : ''}
      ${preview(w, id, n)}
    </li>`;
  });
  const guides = tours.filter(t => !t.draft).map(t => {
    const own = w.tour(t);
    if (!own) return '';
    const title = esc(own.title);
    return `<p><a href="${w.pre || './'}#tour-${t.id}">${title}</a> · <a href="${w.pre}tour/${t.id}/">${esc(w.ui('tour.words'))}</a></p>`;
  });
  return `<div class="teach stack">
    <h1>${esc(w.ui('teach.title'))}</h1><p class="lead">${esc(w.ui('teach.intro'))}</p>
    <p class="small"><b>${esc(w.ui('teach.trial'))}</b></p>
    <p class="small">${esc(w.ui('teach.report', { email: CLASS_EMAIL })).replace(CLASS_EMAIL, `<a href="mailto:${CLASS_EMAIL}">${CLASS_EMAIL}</a>`)}</p>
    <button hidden type="button" class="text-key jump-start" data-jump="first-activities">${esc(w.ui('teach.start'))}</button>
    ${filters(w, all)}${planner(w)}
    <section class="starting" id="first-activities" tabindex="-1"><h2 class="h-sec">${esc(w.ui('teach.start'))}</h2>
      <div class="starters">${starters(w, all)}</div></section>
    <div id="results" tabindex="-1"><h2 class="h-sec">${esc(w.ui('teach.list'))}</h2>
      <button class="text-key" type="button" hidden data-jump="find">${esc(w.ui('teach.return'))}</button></div>
    <p class="muted small">${esc(w.ui('teach.prepTime'))}</p><ul class="activities">${rows.join('')}</ul>
    <h2 class="h-sec">${esc(w.ui('teach.tours'))}</h2><p>${esc(w.ui('teach.credit'))}</p>${guides.join('')}
    <p><a href="${LICENCE}">CC BY-SA 4.0</a> · ${esc(w.ui('teach.reuse'))}</p>
  </div>`;
}

// Keep the search in a bookmark. Local choices such as class size and ticked
// supplies belong only to this history entry, never to a pupil link.
function remember(state: Record<string, unknown>, url?: URL) {
  history.replaceState({ ...history.state, ...state }, '', url);
}

function wireFilters(w: Words, root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('.teach-filter')!;
  const selects = [...form.querySelectorAll('select')];
  const rows = root.querySelectorAll<HTMLElement>('.activities > li');
  const all = activities(w);
  const age = form.querySelector<HTMLSelectElement>('[name=age]')!;
  const oldest = form.querySelector<HTMLSelectElement>('[name=oldest]')!;
  const url = new URL(location.href);
  for (const el of selects) {
    let value = url.searchParams.get('class.' + el.name);
    if (el.name === 'equipment' && value === 'ready') value = 'none';
    if (value && [...el.options].some(o => o.value === value)) el.value = value;
  }
  function filter() {
    oldest.disabled = !age.value;
    for (const o of oldest.options) o.disabled = !!o.value && Number(o.value) < Number(age.value);
    if (oldest.disabled || oldest.selectedOptions[0].disabled) oldest.value = '';
    const high = Number(oldest.value || age.value);
    const search = new URL(location.href);
    for (const el of selects) {
      // Native selects clip long translations. Let the visible value wrap.
      el.nextElementSibling!.textContent = el.selectedOptions[0].textContent;
      const key = 'class.' + el.name;
      if (el.value) search.searchParams.set(key, el.value);
      else search.searchParams.delete(key);
    }
    const matches = all.filter((_, i) => {
      const row = rows[i], d = row.dataset;
      row.hidden = selects.some(({ name, value }) => {
        if (!value || name === 'oldest') return false;
        if (name === 'age') return Number(value) < Number(d.min) || high > Number(d.max);
        // Include simpler setups. Printing and testing are separate capabilities.
        if (name === 'equipment') {
          if (d.equipment === 'ready' || d.equipment === 'none') return false;
          if (d.equipment === 'gather') return value === 'none';
        }
        if (name === 'minutes') return Number(d.minutes) > Number(value);
        return d[name] !== value;
      });
      return !row.hidden;
    });
    root.querySelector('.starters')!.innerHTML = starters(w, matches);
    root.querySelector<HTMLElement>('.starting')!.hidden = !matches.length;
    root.querySelector<HTMLButtonElement>('[data-jump="results"]')!.disabled = !matches.length;
    form.querySelector('output b')!.textContent = String(matches.length);
    const empty = form.querySelector<HTMLElement>('.no-match')!;
    empty.hidden = !!matches.length;
    if (!matches.length) {
      const inRange = all.filter(({ n }) => !age.value || (n.ages[0] <= Number(age.value) && n.ages[1] >= high));
      const kind = form.querySelector<HTMLSelectElement>('[name=kind]')!.value;
      const noKind = kind && !inRange.some(({ n }) => n.kind === kind);
      empty.querySelector('p')!.textContent = w.ui(!inRange.length ? 'teach.narrow' : noKind ? 'teach.ageKind' : 'teach.none');
      empty.querySelector('button')!.hidden = !inRange.length;
    }
    remember({}, search);
  }
  form.hidden = false;
  form.addEventListener('change', filter);
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('reset', () => setTimeout(() => { if (form.isConnected) filter(); }, 0));
  form.querySelector('[data-relax]')!.addEventListener('click', () => {
    for (const el of selects) if (el !== age && el !== oldest) el.value = '';
    filter();
    age.focus();
  });
  filter();
}

async function printSheet(content: string) {
  document.querySelector('.teacher-print')?.remove();
  const sheet = document.createElement('main');
  sheet.className = 'teacher-print';
  sheet.innerHTML = content;
  document.getElementById('app')!.append(sheet);
  window.addEventListener('afterprint', () => sheet.remove(), { once: true });
  await Promise.all([...sheet.querySelectorAll('img')].map(img => img.decode().catch(() => {})));
  // and the clocks among them get their time a moment later (src/clock/face.ts)
  const clocks = [...sheet.querySelectorAll('img')].filter(img => img.src.includes('/timed/'));
  for (let i = 0; i < 30 && clocks.some(img => !img.dataset.time); i++) await new Promise(done => setTimeout(done, 100));
  await Promise.all(clocks.map(img => img.decode().catch(() => {})));
  if (sheet.isConnected) window.print();
}

function wireMaterials(w: Words, root: HTMLElement) {
  const plan = root.querySelector<HTMLDetailsElement>('.planner')!;
  const boxes = [...root.querySelectorAll<HTMLInputElement>('.add-kit input')];
  if (!boxes.length) return;
  const form = plan.querySelector('form')!;
  const list = plan.querySelector<HTMLElement>('.shopping')!;
  const print = plan.querySelector<HTMLButtonElement>('[data-list]')!;
  const count = form.querySelector<HTMLInputElement>('[name=count]')!;
  const size = form.querySelector<HTMLInputElement>('[name=size]')!;
  const demo = form.querySelector<HTMLInputElement>('[name=demo]')!;
  const saved = history.state?.materials;
  plan.hidden = false;
  if (saved) {
    count.value = saved.count;
    size.value = saved.size;
    demo.checked = saved.demo;
    plan.open = saved.open;
    for (const box of boxes) box.checked = saved.ids.includes(box.value);
  }
  const selected = () => boxes.filter(b => b.checked).map(b => b.value);
  const ticks = () => [...list.querySelectorAll<HTMLInputElement>('input:checked')].map(i => i.value);
  function save() {
    if (plan.isConnected) remember({ materials: { ids: selected(), open: plan.open,
      count: count.value, size: size.value, demo: demo.checked, checked: ticks() } });
  }
  function draw() {
    const ids = selected();
    plan.querySelector('summary span')!.textContent = ids.length ? String(ids.length) : '';
    size.disabled = count.disabled = demo.checked;
    const partners = ids.some(id => preparation[id].partners);
    size.min = partners ? '2' : '1';
    const valid = form.checkValidity();
    print.hidden = !valid || !ids.length;
    const groups = demo.checked ? 1 : Math.ceil(count.valueAsNumber / size.valueAsNumber);
    const names = ids.map(id => `<button type="button" class="text-key" data-remove="${id}">${esc(w.ui('teach.remove'))} · ${pieceName(w, id)} ×</button>`);
    list.innerHTML = !ids.length ? `<p>${esc(w.ui('teach.empty'))}</p>` :
      `<div>${names.join(' ')}</div>` + (valid ?
        `<p>${esc(w.ui('teach.total'))}</p>
         ${partners ? `<p>${esc(w.ui('teach.pairs'))}</p>` : ''}
         ${equipment(w, ids, groups)}` : `<p role="alert">${esc(w.ui(partners && size.valueAsNumber === 1 ? 'teach.minPair' : 'teach.check'))}</p>`);
    save();
  }
  draw();
  for (const box of list.querySelectorAll<HTMLInputElement>('input')) box.checked = saved?.checked.includes(box.value) ?? false;
  save();
  plan.addEventListener('toggle', save);
  list.addEventListener('change', save);
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('input', draw);
  for (const box of boxes) box.addEventListener('change', draw);
  list.addEventListener('click', e => {
    const remove = (e.target as Element).closest<HTMLElement>('[data-remove]');
    if (!remove) return;
    boxes.find(b => b.value === remove.dataset.remove)!.checked = false;
    draw();
    plan.querySelector('summary')!.focus();
  });
  print.addEventListener('click', () => {
    const names = selected().map(id => pieceName(w, id)).join(' · ');
    const groups = demo.checked ? esc(w.ui('teach.demo')) :
      `${esc(w.ui('teach.count'))} ${count.valueAsNumber} · ${esc(w.ui('teach.size'))} ${size.valueAsNumber}`;
    const copy = list.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('button').forEach(b => b.remove());
    void printSheet(`<h1>${esc(w.ui('teach.plan'))}</h1><p>${names}</p><p>${groups}</p>${copy.innerHTML}
      <p class="small">${AUTHOR} · ${esc(w.ui('site.name'))} · CC BY-SA 4.0</p>`);
  });
}

export function wireTeach(w: Words) {
  const root = document.querySelector<HTMLElement>('.teach')!;
  for (const el of root.querySelectorAll<HTMLElement>('button[hidden], .add-kit')) el.hidden = false;
  wireFilters(w, root);
  wireMaterials(w, root);
  const previews = [...root.querySelectorAll<HTMLDetailsElement>('.preview, .trial-prompt details')];
  const links = [...root.querySelectorAll<HTMLAnchorElement>('a')];
  previews.forEach((d, i) => { d.open = history.state?.previews?.includes(i) ?? false; });
  if (history.state?.teacherLink != null) links[history.state.teacherLink]?.focus({ preventScroll: true });

  root.addEventListener('click', async e => {
    const el = e.target as Element;
    const link = el.closest('a');
    // A featured activity goes straight to its preparation. The link still
    // opens the label in a new tab or when scripts are off.
    if (link?.closest('.starters') && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      const row = [...root.querySelectorAll<HTMLAnchorElement>('.activities > li > a')].find(a => a.href === link.href);
      if (!row) return;
      e.preventDefault();
      const preview = row.parentElement!.querySelector<HTMLDetailsElement>('.preview')!;
      preview.open = true;
      preview.querySelector('summary')!.focus({ preventScroll: true });
      row.parentElement!.scrollIntoView();
      return;
    }
    if (link) remember({ teacherLink: [...root.querySelectorAll('a')].indexOf(link),
      previews: previews.flatMap((d, i) => d.open ? [i] : []) });
    const button = el.closest('button');
    if (!button) return;
    const jump = button.dataset.jump;
    if (jump) {
      const to = document.getElementById(jump)!;
      if (to instanceof HTMLDetailsElement) to.open = true;
      (to.querySelector<HTMLElement>('summary, select') ?? to).focus({ preventScroll: true });
      to.scrollIntoView();
    }
    const actions = button.closest<HTMLElement>('.class-actions');
    if (!actions) return;
    if (button.hasAttribute('data-copy')) {
      const href = actions.querySelector('a')!.href;
      const status = actions.querySelector('output')!;
      try {
        await navigator.clipboard.writeText(href);
        status.textContent = w.ui('teach.copied');
      } catch {
        const input = document.createElement('input');
        input.readOnly = true;
        input.value = href;
        input.setAttribute('aria-label', w.ui('teach.copy'));
        status.replaceChildren(input);
        input.select();
      }
    }
    if (button.hasAttribute('data-print')) {
      const { id, kind } = actions.closest('li')!.dataset;
      const n = notesFor(w, id!).find(n => n.kind === kind)!;
      const p = pieceById(id!)!;
      const before = n.kind === 'try' && available(w, id!) ? deskGuide(id!, w.ui) + advice(w, id!) : '';
      void printSheet(`<h1>${pieceName(w, id!)}</h1>
        <img class="print-picture" src="${address('posters', id!, 'day-760')}" alt="">
        <p class="lead">${esc(w.piece(p).lead)}</p>
        ${inClass(w, p, [n], before && `<div class="print-prep">${before}</div>`)}`);
    }
  });
}
