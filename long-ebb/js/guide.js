import { DAY, dayStart, longDay, shortDay, time } from './tide.js';
import { WALKS, people, sessions } from './walks.js';
import { $, count, el, party, photo } from './dom.js';
import { tideLine } from './line.js';
import { get, set, watch } from './store.js';

const say = (t) => { $('#toast').textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { $('#toast').textContent = ''; }, 3500); };
const today = dayStart(Date.now()), REASONS = ['Fog on the sands', 'Wind too strong', 'Thunder about', 'Guide is ill'];
let id = decodeURIComponent(location.hash.slice(1)) || null, asking = false;
const upcoming = () => Array.from({ length: 14 }, (_, i) => today + i * DAY).map((d) => [d, Object.keys(WALKS).flatMap((w) => sessions(w, d, get(), 0)).sort((a, b) => a.start - b.start)]).filter(([, l]) => l.length);
const heads = (l) => l.reduce((n, p) => n + p.adults + p.children, 0);

function diary() {
  const all = upcoming(); if (!all.some(([, l]) => l.some((s) => s.id === id))) id = all.flatMap(([, l]) => l).find((s) => s.end > Date.now())?.id ?? null;
  $('#diary').replaceChildren(...all.flatMap(([d, l]) => [el('h2', {}, d === today ? 'Today' : shortDay(d)), ...l.map((s) => { const n = heads(people(s, get())); return el('button', { 'aria-current': s.id === id ? 'true' : undefined, 'data-id': s.id, onclick: () => { id = s.id; asking = false; history.replaceState(null, '', `#${encodeURIComponent(id)}`); draw(); $('#sheet').focus({ preventScroll: true }); if (innerWidth < 900) $('#sheet').scrollIntoView(); } }, el('b', { class: 'num' }, time(s.start)), WALKS[s.walk].name, el('span', { class: 'num', 'aria-label': s.off ? 'Called off' : `${n} of ${WALKS[s.walk].seats} places` }, s.off ? 'Off' : `${n}/${WALKS[s.walk].seats}`)); })]));
}
function sheet() {
  const s = upcoming().flatMap(([, l]) => l).find((x) => x.id === id); if (!s) return $('#sheet').replaceChildren(el('h1', { style: 'font-size:48px' }, 'No walks in the next two weeks'));
  const w = WALKS[s.walk], list = people(s, get()).sort((a, b) => a.name.split(' ').at(-1).localeCompare(b.name.split(' ').at(-1))), here = new Set(get().here[id] ?? []), came = heads(list.filter((p) => here.has(p.ref)));
  const tick = (ref, on) => { const h = new Set(get().here[id] ?? []); on ? h.add(ref) : h.delete(ref); set({ ...get(), here: { ...get().here, [id]: [...h] } }); $(`#h-${ref}`)?.focus(); };
  const off = (why) => { const o = { ...get().off }; if (why) o[id] = why; else delete o[id]; asking = false; set({ ...get(), off: o }); say(why ? 'Walk called off. The website shows it now' : 'Walk is back on'); };
  $('#sheet').replaceChildren(
    el('div', { class: 'shot' }, photo(w.photo, '', '(min-width: 901px) 70vw, 100vw', { loading: 'eager' }), el('div', {}, el('h1', {}, w.name), el('p', { class: 'num' }, `${longDay(s.start)}, ${time(s.start)} to ${time(s.end)}. Low tide ${time(s.low)} at ${s.height.toFixed(1)} metres.`)), tideLine(s)),
    s.off ? el('div', { class: 'alert row', style: 'margin-top:18px;border:2px solid var(--bad)' }, el('b', {}, `Called off: ${s.off}`), el('button', { class: 'plain', onclick: () => off(null) }, 'Put it back on'))
      : asking ? el('div', { class: 'row', style: 'margin-top:18px', role: 'group', 'aria-label': 'Why?' }, el('b', {}, 'Why?'), ...REASONS.map((r) => el('button', { class: 'plain', onclick: () => off(r) }, r)), el('button', { class: 'text', onclick: () => { asking = false; draw(); $('#call').focus(); } }, 'Keep it on'))
      : el('div', { class: 'row', style: 'margin-top:18px' }, el('button', { class: 'plain', onclick: () => print() }, 'Print the list'), el('button', { class: 'text', id: 'call', onclick: () => { asking = true; draw(); $('#sheet .plain').focus(); } }, 'Call it off')),
    list.length ? el('table', {}, el('thead', {}, el('tr', {}, ['Here', 'Name', 'Who', 'Notes'].map((h) => el('th', { scope: 'col' }, h)))), el('tbody', {}, list.map((p) => el('tr', {}, el('td', {}, el('input', { type: 'checkbox', id: `h-${p.ref}`, checked: here.has(p.ref), 'aria-label': `${p.name} is here`, onchange: (e) => tick(p.ref, e.target.checked) })), el('td', {}, el('label', { for: `h-${p.ref}` }, el('b', {}, p.name)), el('br'), el('span', { class: 'num' }, p.ref)), el('td', {}, party(p.adults, p.children)), el('td', {}, [p.phone, p.notes].filter(Boolean).join('. ')))))) : el('p', { style: 'margin-top:26px;font-size:20px' }, 'Nobody has booked this one yet.'),
    list.length ? el('p', { class: 'num', role: 'status', style: 'margin-top:18px;font-size:20px' }, el('b', {}, `${came} of ${heads(list)} here.`), ` ${count(s.left, 'place')} still free.`) : '');
}
function post() {
  const l = get().enquiries, box = $('#post');
  box.replaceChildren(el('h2', {}, 'Private group messages'), l.length ? el('ul', { class: 'lines', style: 'margin-top:20px' }, l.map((e) => el('li', {}, el('b', {}, `${e.name}, ${count(e.size, 'person', 'people')}${e.done ? ' (answered)' : ''}`), el('p', { style: 'overflow-wrap:anywhere' }, e.text), el('p', {}, `${e.email}${e.date ? `, around ${shortDay(Date.parse(e.date))}` : ''}`), el('button', { class: 'text', onclick: () => { set({ ...get(), enquiries: get().enquiries.map((x) => (x.id === e.id ? { ...x, done: !x.done } : x)) }); } }, e.done ? 'Mark as not answered' : 'Mark as answered'))))
    : el('p', { style: 'margin-top:14px' }, 'None yet. ', el('a', { href: 'index.html#private' }, 'Send one from the website'), ' and it shows up here.'));
}
function draw() { diary(); sheet(); post(); }
draw(); watch(draw);
