import { DAY, HOUR, MIN, dayStart, fromIso, isoDay, longDay, month, shortDay, time } from './tide.js';
import { AHEAD, PARTY, WALKS, book, cancel, check, dayState, find, ics, makeRef, next, open, price } from './walks.js';
import { $, count, el, fault, money, party, photo } from './dom.js';
import { tideLine } from './line.js';
import { get, set, watch } from './store.js';

const main = $('#main'), q = new URLSearchParams(location.search), now = () => Date.now();
const long = (w) => (w.length >= 2 * HOUR ? `${w.length / HOUR} hours` : `${w.length / MIN} minutes`);

/* What the visitor has chosen so far. Everything on the page is drawn from this. */
const s = { walk: q.get('walk') in WALKS ? q.get('walk') : 'edge', day: null, id: null, adults: 2, children: 0, month: 0, key: crypto.randomUUID(), why: '', busy: false };
const place = () => { const u = new URLSearchParams({ walk: s.walk }); if (s.day) u.set('day', isoDay(s.day)); history.replaceState(null, '', `?${u}`); };

function chooseDay(d, tell = true) {
  const st = dayState(s.walk, d, get(), now());
  if (!st.can) { s.why = tell ? `${longDay(d)}: ${st.why.toLowerCase()}.` : ''; s.day = null; s.id = null; return false; }
  s.day = d; s.why = ''; const free = st.all.filter(open); s.id = free.length === 1 ? free[0].id : free.some((x) => x.id === s.id) ? s.id : null; return true;
}
function chooseWalk(w) { s.walk = w; const keep = s.day; if (!keep || !chooseDay(keep)) { const n = next(w, get(), now()); if (n && !keep) chooseDay(dayStart(n.start)); } if (s.day) s.month = s.day; }

/* ---------- the form ---------- */
const F = {};
function field(id, label, props = {}, hint) { F[id] = el(props.rows ? 'textarea' : 'input', { id, name: id, ...props }); return el('div', { class: 'f' }, el('label', { for: id }, label), hint && el('small', {}, hint), F[id]); }
const parts = { walk: el('div', { class: 'pick', role: 'radiogroup', 'aria-labelledby': 'h1' }), cal: el('div'), time: el('div', { class: 'pick', role: 'radiogroup', 'aria-labelledby': 'h3' }), timeBox: el('section'), party: el('div'), sum: el('div') };

function drawWalks() {
  parts.walk.replaceChildren(...Object.entries(WALKS).map(([id, w]) => el('label', {}, el('input', { type: 'radio', name: 'walk', value: id, checked: s.walk === id, onchange: () => { chooseWalk(id); place(); draw('walk'); } }), photo(w.photo, '', '84px'),
    el('span', {}, el('b', {}, w.name), el('small', {}, `${long(w)}, ${w.km} km, ${w.age ? `from age ${w.age}` : 'any age'}`)), el('span', { class: 'num price' }, money(w.adult)))));
}
function drawCal() {
  const first = dayStart(now()), last = first + AHEAD * DAY, m = new Date(s.month || first), y = m.getUTCFullYear(), mo = m.getUTCMonth(), start = Date.UTC(y, mo, 1), end = Date.UTC(y, mo + 1, 1), lead = (new Date(start).getUTCDay() + 6) % 7;
  const go = (n) => () => { s.month = Date.UTC(y, mo + n, 1); drawCal(); $(n < 0 ? '#m-back' : '#m-next')?.focus(); };
  const rows = [], monday = (d) => d - ((new Date(d).getUTCDay() + 6) % 7) * DAY, from = Math.max(start, Math.min(monday(first), end - DAY)); let row = [...Array(from === start ? lead : 0)].map(() => el('td'));
  // Weeks that have gone are left out, so this month opens on the current one.
  const days = []; for (let d = from; d < end; d += DAY) days.push(d);
  const focusDay = s.day >= start && s.day < end ? s.day : days.find((d) => dayState(s.walk, d, get(), now()).can) ?? start;
  for (const d of days) {
    const st = dayState(s.walk, d, get(), now()), t = st.all?.find(open);
    row.push(el('td', {}, el('button', { type: 'button', class: d < first ? 'gone' : undefined, 'data-day': String(d), tabindex: d === focusDay ? '0' : '-1', 'aria-pressed': String(s.day === d), 'aria-disabled': String(!st.can), 'aria-label': `${longDay(d)}. ${st.can ? `${st.all.filter(open).map((x) => `Leaves ${time(x.start)}, ${count(x.left, 'place')}`).join('. ')}` : st.why}`,
      onclick: () => { chooseDay(d); if (s.day) place(); draw('day'); $(`[data-day="${d}"]`).focus(); } }, el('b', {}, String(new Date(d).getUTCDate())), el('small', { class: 'num' }, t ? time(t.start) : st.why === 'Full' ? 'Full' : st.why === 'Called off' ? 'Off' : d < first ? '' : '\u2013'))));
    if (row.length === 7) { rows.push(el('tr', {}, row)); row = []; }
  }
  if (row.length) rows.push(el('tr', {}, row));
  parts.cal.replaceChildren(el('div', { class: 'cal-top' }, el('h2', { id: 'h2' }, month(start)), el('div', { class: 'row' }, el('button', { type: 'button', class: 'text', id: 'm-back', disabled: start <= first, hidden: start <= first, onclick: go(-1) }, 'Month before'), ' ', el('button', { type: 'button', class: 'text', id: 'm-next', hidden: end > last, onclick: go(1) }, 'Next month'))),
    el('table', { class: 'cal', 'aria-labelledby': 'h2', onkeydown: keys }, el('thead', {}, el('tr', {}, ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((x) => el('th', { scope: 'col' }, x)))), el('tbody', {}, rows)),
    el('p', { class: 'why', role: 'status' }, s.why || 'Days with a time are open. The time is when we leave.'));
}
function keys(e) {
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], d = Number(document.activeElement?.dataset?.day); if (!step || !d) return; e.preventDefault();
  const to = d + step * DAY, first = dayStart(now()); if (to < first || to > first + AHEAD * DAY) return;
  if (new Date(to).getUTCMonth() !== new Date(d).getUTCMonth()) { s.month = to; drawCal(); } for (const b of parts.cal.querySelectorAll('[data-day]')) b.tabIndex = b.dataset.day === String(to) ? 0 : -1; $(`[data-day="${to}"]`)?.focus();
}
function drawTimes() {
  const all = s.day ? dayState(s.walk, s.day, get(), now()).all ?? [] : []; parts.timeBox.hidden = all.length < 2;
  parts.time.replaceChildren(...all.map((x) => el('label', {}, el('input', { type: 'radio', name: 'time', checked: s.id === x.id, disabled: !open(x), onchange: () => { s.id = x.id; draw('time'); } }), el('span', {}, el('b', { class: 'num' }, `${time(x.start)} to ${time(x.end)}`), el('small', {}, `Low tide ${time(x.low)}, ${x.height.toFixed(1)} metres`)), el('span', {}, x.off ? 'Called off' : x.late ? 'Too late' : x.left ? count(x.left, 'place') : 'Full'))));
}
function drawParty() {
  const w = WALKS[s.walk], sess = s.id && find(s.id, get(), now()), room = Math.min(PARTY, sess?.left ?? PARTY), total = s.adults + s.children;
  const r = (k, label, hint, min) => { const set1 = (n) => () => { s[k] += n; drawParty(); drawSum(); $(`#${k}-${n > 0 ? 'more' : 'less'}`).focus(); }; return el('div', { class: 'count' }, el('div', {}, el('b', {}, label), el('div', {}, hint)), el('div', { role: 'group', 'aria-label': label }, el('button', { type: 'button', id: `${k}-less`, 'aria-label': `One fewer: ${label.toLowerCase()}`, disabled: s[k] <= min, onclick: set1(-1) }, '\u2212'), el('output', { 'aria-live': 'polite', class: 'num' }, String(s[k])), el('button', { type: 'button', id: `${k}-more`, 'aria-label': `One more: ${label.toLowerCase()}`, disabled: total >= room, onclick: set1(1) }, '+'))); };
  parts.party.replaceChildren(r('adults', 'Adults', `${money(w.adult)} each`, 1), r('children', 'Children under 16', `${money(w.child)} each${w.age ? `, from age ${w.age}` : ', any age'}`, 0),
    el('p', { style: 'margin-top:12px', role: 'status' }, sess && total > sess.left ? el('span', { class: 'err' }, `Only ${count(sess.left, 'place')} left on this walk.`) : total >= room ? (room < PARTY ? 'That’s every place left on this walk.' : el('span', {}, `${PARTY} is the most we take in one booking. `, el('a', { href: 'index.html#private' }, 'Ask for a private walk'))) : ''));
}
function drawSum(problem) {
  const w = WALKS[s.walk], x = s.id && find(s.id, get(), now());
  parts.sum.replaceChildren(...[el('div', { class: 'shot' }, photo(w.photo, '', '(min-width: 901px) 40vw, 100vw', { loading: 'eager' }), el('h2', {}, w.name), x && tideLine(x)), el('div', { class: 'facts' }, el('dl', { class: 'num' },
    el('dt', {}, 'Day'), el('dd', {}, s.day ? longDay(s.day) : 'Not picked yet'), el('dt', {}, 'Out'), el('dd', {}, x ? `${time(x.start)} to ${time(x.end)}` : s.day ? 'Pick a time' : '\u2013'), x && [el('dt', {}, 'Low tide'), el('dd', {}, `${time(x.low)}, ${x.height.toFixed(1)} metres`)], el('dt', {}, 'Who'), el('dd', {}, party(s.adults, s.children)), el('dt', {}, 'Meet'), el('dd', {}, 'The slipway, 15 minutes early')),
    el('p', { class: 'sum num' }, el('span', {}, 'Total'), el('span', {}, money(price(s.walk, s.adults, s.children)))), el('p', {}, 'You’d pay the guide on the day. This is a sample, so nothing is charged.'),
    problem && el('p', { class: 'alert', role: 'alert', tabindex: '-1', id: 'problem' }, problem), el('button', { class: 'flag', form: 'book', disabled: s.busy, style: 'justify-self:start' }, s.busy ? 'Booking\u2026' : 'Book these places'))].filter(Boolean));
}
function draw(from) { if (from !== 'walk') drawWalks(); drawCal(); if (from !== 'time') drawTimes(); drawParty(); drawSum(); }

async function submit(e) {
  e.preventDefault(); if (s.busy) return;
  const b = { key: s.key, session: s.id, adults: s.adults, children: s.children, name: F.name.value, email: F.email.value, phone: F.phone.value, notes: F.notes.value }, wrong = check(b);
  for (const k of ['name', 'email', 'phone']) fault(F[k], wrong[k] ?? '');
  if (!s.id) { drawSum(s.day ? 'Pick which time you’d like to leave.' : 'Pick a day first. Days with a time are open.'); return $('#problem').focus(); }
  const bad = ['name', 'email', 'phone'].find((k) => wrong[k]); if (bad) return F[bad].focus(); if (wrong.party) { drawSum(wrong.party); return $('#problem').focus(); }
  s.busy = true; drawSum(); await new Promise((r) => setTimeout(r, 700)); s.busy = false;
  const r = book(get(), b, now(), makeRef()); if (!r.ok) { draw(); drawSum(r.why); return $('#problem').focus(); }
  s.done = true; set(r.state); history.pushState(null, '', `?ref=${r.booking.ref}`); showBooking(r.booking.ref, true);
}
function showForm() {
  s.done = false; const want = fromIso(q.get('day')); s.month = want ?? 0; if (!(want && chooseDay(want))) { if (!want) chooseWalk(s.walk); }
  const form = el('form', { id: 'book', class: 'steps', novalidate: true, onsubmit: submit },
    el('div', {}, el('h1', { style: 'font-size:clamp(40px,5vw,76px)' }, 'Book a walk'), el('p', { style: 'margin-top:12px' }, 'All times are bay time. ', el('a', { href: '?find' }, 'Already booked?'))),
    el('section', {}, el('h2', { id: 'h1' }, 'Which walk'), parts.walk), el('section', {}, parts.cal), parts.timeBox, el('section', {}, el('h2', {}, 'Who’s coming'), parts.party),
    el('section', { class: 'stack' }, el('div', {}, el('h2', { style: 'margin-bottom:8px' }, 'Who do we look for'), el('p', {}, 'It’s a sample, so use a made-up name and email.')), field('name', 'Name', { autocomplete: 'name' }), el('div', { class: 'half' }, field('email', 'Email', { type: 'email', autocomplete: 'email' }), field('phone', 'Phone (optional)', { type: 'tel', autocomplete: 'tel' })), field('notes', 'Anything the guide should know? (optional)', { rows: 3, maxlength: 300 }, 'Shoe sizes to borrow, a slow walker, a birthday.')));
  parts.timeBox.replaceChildren(el('h2', { id: 'h3' }, 'Which tide'), parts.time);
  for (const k of ['name', 'email', 'phone']) F[k].addEventListener('input', () => fault(F[k], ''));
  main.className = 'book'; main.replaceChildren(form, el('aside', { 'aria-label': 'Your booking so far' }, parts.sum)); draw();
}

/* ---------- a booking, and finding one ---------- */
function showBooking(ref, fresh = false) {
  const b = get().bookings.find((x) => x.ref === ref); if (!b) return showFind(ref); const sess = find(b.session, get(), 0), off = get().off[b.session], gone = b.status === 'cancelled', past = b.start < now(); let sure = false;
  const title = gone ? 'This booking is cancelled' : off ? 'This walk has been called off' : past ? 'Hope you’re dry again' : fresh ? `See you on the slipway, ${b.name.split(' ')[0]}` : 'You’re on the list';
  const acts = el('div', { class: 'row' });
  const drawActs = () => acts.replaceChildren(...(gone || off ? [el('a', { class: 'flag', href: `book.html?walk=${b.walk}` }, 'Pick another day')] : past ? [el('a', { class: 'flag', href: 'book.html' }, 'Go again')] : sure
    ? [el('b', {}, 'Give up your places?'), el('button', { class: 'plain', onclick: () => { set(cancel(get(), ref)); showBooking(ref); $('h1').focus(); } }, 'Yes, cancel it'), el('button', { class: 'text', id: 'keep', onclick: () => { sure = false; drawActs(); } }, 'Keep my places')]
    : [el('button', { class: 'flag', onclick: () => { const u = URL.createObjectURL(new Blob([ics(b)], { type: 'text/calendar' })); el('a', { href: u, download: `long-ebb-${b.ref}.ics` }).click(); setTimeout(() => URL.revokeObjectURL(u), 1000); } }, 'Add to my calendar'), el('button', { class: 'text', onclick: () => { sure = true; drawActs(); $('#keep').focus(); } }, 'Cancel this booking')]));
  drawActs(); main.className = 'beside done';
  main.replaceChildren(photo(WALKS[b.walk].photo, WALKS[b.walk].alt, '(min-width: 901px) 50vw, 100vw', { loading: 'eager' }), el('div', { class: 'band' }, el('h1', { tabindex: '-1' }, title), el('p', { style: 'font-size:21px' }, off ? `The guide wrote: “${off}”. You’d get your money back, or another day.` : gone ? 'Your places have gone back on sale.' : 'Keep this code. It’s how you change or cancel.'), gone ? '' : el('p', { class: 'ref', 'aria-label': `Booking code ${[...b.ref].join(' ')}` }, b.ref),
    el('p', { style: 'font-size:21px' }, el('b', {}, WALKS[b.walk].name), el('br'), `${longDay(b.start)}, ${time(b.start)} to ${time(b.end)}`, sess && [el('br'), `Low tide ${time(sess.low)}`], el('br'), `${party(b.adults, b.children)}, ${money(b.total)} on the day`), acts, el('p', {}, el('a', { href: 'guide.html' }, 'See it on the guide’s side'))));
  if (fresh) { scrollTo(0, 0); $('h1').focus({ preventScroll: true }); }
}
function showFind(tried) {
  main.className = 'beside done'; const input = el('input', { id: 'code', maxlength: 5, autocomplete: 'off', autocapitalize: 'characters', style: 'max-width:200px;text-transform:uppercase;font-size:24px;letter-spacing:.1em', value: tried && /^\w{1,5}$/.test(tried) ? tried : '' });
  main.replaceChildren(photo('steps', 'Bare footprints crossing the sand', '(min-width: 901px) 50vw, 100vw', { loading: 'eager' }), el('div', { class: 'band' }, el('h1', { tabindex: '-1' }, 'Find your booking'), el('form', { class: 'stack', novalidate: true, onsubmit: (e) => { e.preventDefault(); const c = input.value.trim().toUpperCase(); if (!get().bookings.some((b) => b.ref === c)) { fault(input, c.length < 5 ? 'Codes have five letters and numbers.' : 'No booking with that code in this browser. Check the letters.'); return input.focus(); } history.pushState(null, '', `?ref=${c}`); showBooking(c); } },
    el('div', { class: 'f' }, el('label', { for: 'code' }, 'Booking code'), input), el('div', {}, el('button', { class: 'flag' }, 'Find it'))), el('p', {}, el('a', { href: 'book.html' }, 'Book a new walk'))));
  if (tried) fault(input, 'No booking with that code in this browser. Check the letters.');
}
function route() { const p = new URLSearchParams(location.search); if (p.has('ref')) showBooking(p.get('ref').toUpperCase()); else if (p.has('find')) showFind(); else showForm(); }
addEventListener('popstate', () => location.reload()); route();
// Another tab, such as the guide calling a walk off, updates this page without losing what's typed.
watch(() => { if (s.done || s.busy) return; const p = new URLSearchParams(location.search); if (p.has('ref')) return showBooking(p.get('ref').toUpperCase()); if (p.has('find') || !parts.sum.isConnected) return; if (s.id) { const x = find(s.id, get(), now()); if (!x || !open(x)) { s.id = null; s.why = 'The walk you picked has just filled up or been called off. Pick another.'; s.day = null; } } draw(); });
