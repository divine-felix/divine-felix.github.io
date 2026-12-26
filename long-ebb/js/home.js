import { DAY, HOUR, MIN, dayStart, daylight, falling, height, isoDay, longDay, lows, shortDay, time } from './tide.js';
import { WALKS, dayState, next, open, sessions, validEmail } from './walks.js';
import { $, count, el, fault, money, photo, svg } from './dom.js';
import { get, set, watch } from './store.js';

/* ---------- the bay ---------- */
const canvas = $('.hero canvas'), pen = canvas.getContext('2d'), range = $('.tide input'), pole = $('.pole'), chart = $('.tide svg'), curve = $('.tide .curve');
const FRAMES = 11, small = matchMedia('(max-width: 900px)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pics = Array.from({ length: FRAMES }, () => null);
/** Metres of water where each picture was taken, driest first. */
const MARKS = [1, 1.5, 2, 2.5, 3, 3.5, 4.1, 4.8, 5.7, 6.9, 8.4];
let day = dayStart(Date.now()), at = 0, shown = null;

function draw() {
  const m = height(at); let i = MARKS.findIndex((x) => x >= m); i = i < 0 ? FRAMES - 1 : Math.max(1, i);
  const mix = Math.max(0, Math.min(1, (m - MARKS[i - 1]) / (MARKS[i] - MARKS[i - 1]))), a = pics[i - 1], b = pics[i];
  if (!a || !b) return;
  const W = canvas.width, H = canvas.height, low = W > H * 1.6, s = Math.max(W / a.width, H / a.height) * (low ? 1.16 : 1), w = a.width * s, h = a.height * s, x = (W - w) * (W < H ? 0.12 : 0.18), y = low ? 0 : (H - h) / 2; // on short, wide screens the flags sit lower, clear of the words
  pen.globalAlpha = 1; pen.drawImage(a, x, y, w, h); pen.globalAlpha = mix; pen.drawImage(b, x, y, w, h);
  canvas.hidden = false;
}
function size() { const r = canvas.parentElement.getBoundingClientRect(), d = Math.min(devicePixelRatio, 1.5); canvas.width = r.width * d; canvas.height = r.height * d; draw(); line(); }
async function load() {
  // The pictures nearest the current tide come first, so the flag works long before all eleven are here.
  const m = height(at), order = MARKS.map((x, i) => [Math.abs(x - m), i]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  await Promise.all(order.map(async (i) => { const im = new Image(); im.src = `img/tide-${String(i).padStart(2, '0')}${small ? '-s' : ''}.webp`; try { await im.decode(); pics[i] = im; draw(); } catch { /* the still picture stays */ } }));
}

/* ---------- the day's curve ---------- */
const outOn = () => { const list = Object.keys(WALKS).flatMap((w) => sessions(w, day, get(), Date.now())).filter((s) => !s.off); return list; };
function line() {
  const w = curve.clientWidth, h = 100, X = (t) => ((t - day) / DAY) * w, Y = (m) => 8 + (1 - (m - 0.6) / 8) * (h - 12);
  const path = (from, to) => { let d = ''; for (let t = from; t <= to; t += 10 * MIN) d += `${d ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(height(t)).toFixed(1)}`; return d; };
  const windows = []; for (const s of outOn().sort((a, b) => a.start - b.start)) { const last = windows.at(-1); if (last && s.start <= last[1]) last[1] = Math.max(last[1], s.end); else windows.push([s.start, s.end]); }
  chart.setAttribute('viewBox', `0 0 ${w} 122`);
  chart.replaceChildren(
    svg('path', { d: `${path(day, day + DAY)}L${w} 101L0 101Z`, fill: 'rgb(180 214 224 / .28)' }), svg('path', { d: path(day, day + DAY), fill: 'none', stroke: '#fff', 'stroke-width': 2 }),
    ...windows.map(([a, b]) => svg('path', { d: path(a, b), fill: 'none', stroke: '#ff7a47', 'stroke-width': 7, 'stroke-linecap': 'round' })),
    ...[0, 6, 12, 18, 24].map((n) => { const t = svg('text', { x: (n / 24) * w, y: 119, fill: '#fff', 'font-size': 15, 'text-anchor': n === 0 ? 'start' : n === 24 ? 'end' : 'middle' }); t.textContent = `${String(n).padStart(2, '0')}:00`; return t; }));
  place();
}
function place() { const f = (at - day) / DAY; pole.style.left = `${f * 100}%`; pole.classList.toggle('left', f > 0.9); }
function say() {
  const m = height(at), walk = outOn().find((s) => at >= s.start && at <= s.end), sun = daylight(at);
  const what = walk ? 'We’re out on the sand.' : m > 4.4 ? 'That’s sea now.' : at < sun.rise || at > sun.set ? 'Sand, but it’s dark.' : falling(at) ? 'Going out. Wait for it.' : 'Coming in. Stay ashore.';
  const words = `${time(at)}, ${m.toFixed(1)} metre tide. ${what}`;
  $('#now').replaceChildren(el('span', { class: 'num' }, `${time(at)}, ${m.toFixed(1)} metre tide.`), ' ', what); range.setAttribute('aria-valuetext', words);
}
function goTo(t) { at = t; range.value = String(Math.round((at - day) / MIN / 5) * 5); place(); say(); draw(); }
let run = 0;
function glide(to) { cancelAnimationFrame(run); if (calm) return goTo(to); const from = at, t0 = performance.now(); const step = (n) => { const p = Math.min(1, (n - t0) / 1500), e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2; goTo(from + (to - from) * e); if (p < 1) run = requestAnimationFrame(step); }; run = requestAnimationFrame(step); }
function setDay(d, move = true) {
  const first = dayStart(Date.now()); day = Math.max(first, Math.min(first + 89 * DAY, d)); $('#day').textContent = longDay(day); $('#prev').hidden = day === first;
  $('#go').href = `book.html?day=${isoDay(day)}`; line(); const low = lows(day + 5 * HOUR, day + DAY)[0]?.at ?? day + 12 * HOUR;
  if (move) { at = day + ((at % DAY) + DAY) % DAY; glide(low); }
}
range.addEventListener('input', () => { cancelAnimationFrame(run); goTo(day + Number(range.value) * MIN); });
$('#prev').onclick = () => { setDay(day - DAY); if ($('#prev').hidden) $('#after').focus(); }; $('#after').onclick = () => setDay(day + DAY);

/* ---------- walks and the two-week strip ---------- */
function list() {
  $('#list').replaceChildren(...Object.entries(WALKS).map(([id, w]) => { const s = next(id, get(), Date.now()); return el('li', {},
    photo(w.photo, w.alt, '(min-width: 901px) 33vw, 100vw'),
    el('h3', {}, w.name), el('p', {}, w.line),
    el('dl', {}, el('dt', {}, 'Out for'), el('dd', {}, w.length >= 2 * HOUR ? `${w.length / HOUR} hours, ${w.km} km` : `${w.length / MIN} minutes, ${w.km} km`), el('dt', {}, 'Price'), el('dd', {}, `${money(w.adult)}, children ${money(w.child)}`), el('dt', {}, 'Next'), el('dd', {}, s ? `${shortDay(s.start)}, ${time(s.start)}, ${count(s.left, 'place')}` : 'Nothing in the next three months')),
    el('a', { class: 'flag', href: `book.html?walk=${id}${s ? `&day=${isoDay(s.start)}` : ''}`, 'aria-label': `Book ${w.name}` }, 'Book')); }));
}
function strip() {
  const W = 1200, H = 360, L = 64, T = 24, B = 46, first = dayStart(Date.now()), col = (W - L) / 14, y = (t) => T + (((t % DAY) + DAY) % DAY) / DAY * (H - T - B);
  const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'group' });
  for (const n of [0, 6, 12, 18, 24]) { const yy = T + (n / 24) * (H - T - B); root.append(svg('line', { x1: L, x2: W, y1: yy, y2: yy, stroke: 'rgb(255 255 255 / .22)' })); const t = svg('text', { x: 0, y: yy + 5, fill: '#fff', 'font-size': 16 }); t.textContent = `${String(n).padStart(2, '0')}:00`; root.append(t); }
  for (let i = 0; i < 14; i++) {
    const d = first + i * DAY, sun = daylight(d + 12 * HOUR), x = L + i * col, walks = Object.keys(WALKS).flatMap((w) => sessions(w, d, get(), Date.now())).filter(open);
    root.append(svg('rect', { x: x + 1, width: col - 2, y: y(sun.rise), height: y(sun.set) - y(sun.rise), fill: 'rgb(255 255 255 / .1)' }));
    const dots = lows(d, d + DAY).map((l) => { const yes = walks.some((s) => s.low === l.at), r = Math.max(7, 19 - l.height * 4); return svg('circle', { cx: x + col / 2, cy: y(l.at), r, fill: yes ? '#ffb08f' : 'none', stroke: yes ? '#ffb08f' : '#fff', 'stroke-width': 2 }); });
    const a = svg('text', { x: x + col / 2, y: H - 22, fill: '#fff', 'font-size': 16, 'text-anchor': 'middle' }), b = svg('text', { x: x + col / 2, y: H - 3, fill: '#fff', 'font-size': 16, 'text-anchor': 'middle' }); const [wd, n] = shortDay(d).replace(',', '').split(' '); a.textContent = wd; b.textContent = n;
    const hit = svg('rect', { class: 'hit', x: x + 1, y: 1, width: col - 2, height: H - 2, fill: 'transparent' });
    root.append(walks.length ? svg('a', { href: `book.html?walk=${walks[0].walk}&day=${isoDay(d)}`, 'aria-label': `${longDay(d)}, ${count(walks.length, 'walk')} you can book` }, hit, ...dots, a, b) : svg('g', {}, ...dots, a, b));
  }
  $('#strip').replaceChildren(root);
}

/* ---------- private groups ---------- */
const ask = $('#ask');
ask.addEventListener('submit', (e) => {
  e.preventDefault(); const f = Object.fromEntries(new FormData(ask)), n = Number(f.size);
  const wrong = { name: f.name.trim().length < 2 && 'Add your name.', email: !validEmail(f.email) && 'Add a full email, like name@example.com.', size: !(Number.isInteger(n) && n >= 1 && n <= 200) && 'Add a number of people, up to 200.', text: f.text.trim().length < 5 && 'A few words are enough.' };
  for (const k of Object.keys(wrong)) fault(ask.elements[k], wrong[k] || ''); const bad = Object.keys(wrong).find((k) => wrong[k]); if (bad) return ask.elements[bad].focus();
  set({ ...get(), enquiries: [{ id: crypto.randomUUID(), at: Date.now(), name: f.name.trim(), email: f.email.trim(), size: n, date: f.date, text: f.text.trim(), done: false }, ...get().enquiries].slice(0, 100) });
  ask.reset(); $('#asked').replaceChildren(el('b', {}, 'Sent.'), ' No email goes out from this sample, but ', el('a', { href: 'guide.html' }, 'the guide’s side'), ' has it now.');
});
ask.addEventListener('input', (e) => fault(e.target, ''));

const today = dayStart(Date.now()); at = today + 1 * HOUR;
const soon = Array.from({ length: 15 }, (_, i) => today + i * DAY).find((d) => Object.keys(WALKS).some((w) => dayState(w, d, get(), Date.now()).can)) ?? today;
list(); strip(); setDay(soon, false); at = soon + 6 * HOUR; goTo(at); size(); load().then(() => {}); glide(lows(soon + 5 * HOUR, soon + DAY)[0].at);
new ResizeObserver(size).observe(canvas.parentElement); watch(() => { list(); strip(); line(); });
