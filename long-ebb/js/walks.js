/** The rules of the business, with no page in sight, so they can all be tested. */
import { DAY, HOUR, MIN, daylight, dayStart, lows } from './tide.js';

export const WALKS = {
  island: { name: 'Across to Inch Tarrow', length: 3.5 * HOUR, before: 1.75 * HOUR, km: 9, adult: 38, child: 24, age: 10, seats: 14, below: 2.3, photo: 'island', alt: 'Marker poles leading over rippled sand to a low island with a lighthouse',
    line: 'All the way over the sands to the island, tea from a flask at the old light, and back before the channel fills.' },
  edge: { name: 'To the water’s edge', length: 2 * HOUR, before: 1 * HOUR, km: 4, adult: 22, child: 12, age: 5, seats: 18, below: 3.2, photo: 'edge', alt: 'Still blue water meeting the last bank of rippled sand at dusk',
    line: 'Out past the last marker pole to where the sea has got to. Bare feet if you’re brave.' },
  mud: { name: 'Mud and birds', length: 1.25 * HOUR, before: 0.75 * HOUR, km: 2, adult: 14, child: 7, age: 0, seats: 12, below: 9, photo: 'birds', alt: 'A flock of long-billed birds feeding on the wet sand',
    line: 'A slow loop near the shore with binoculars to share. Good for small legs and long questions.' },
};
export const NOTICE = 2 * HOUR, AHEAD = 90, PARTY = 8;

/** The same number every time for the same words. Fills the sample diary without a server. */
export function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; }

const NAMES = ['Aldana', 'Hartigan', 'Tanaka', 'Weller', 'Nair', 'Osei', 'Lindqvist', 'Kapoor', 'Brandt', 'Moretti', 'Dunmore', 'Ibarra', 'Sayle', 'Petit', 'Okada', 'Rourke'];
/** Made-up parties already on a walk. */
export function samplePeople(id, seats) {
  let left = Math.floor(seats * Math.min(1, hash(id) * 1.15)); const out = [];
  for (let i = 0; left > 0; i++) { const n = Math.min(left, 1 + Math.floor(hash(`${id}/${i}`) * 4)); const kids = n > 2 ? n - 2 : 0; left -= n; out.push({ ref: `S${Math.floor(hash(`${id}#${i}`) * 9000 + 1000)}`, name: NAMES[Math.floor(hash(`${id}~${i}`) * NAMES.length)], adults: n - kids, children: kids, sample: true }); }
  return out;
}
const heads = (l) => l.reduce((n, b) => n + b.adults + b.children, 0);
export const people = (s, state) => [...samplePeople(s.id, WALKS[s.walk].seats), ...state.bookings.filter((b) => b.session === s.id && b.status === 'booked')];

/** Every departure of one walk on one day. The tide decides when, the daylight decides whether. */
export function sessions(walk, day, state, now) {
  const w = WALKS[walk], sun = daylight(day), start0 = dayStart(day);
  return lows(start0, start0 + DAY).flatMap((low) => {
    const start = Math.round((low.at - w.before) / (5 * MIN)) * 5 * MIN, end = start + w.length;
    if (low.height > w.below || start < sun.rise - 15 * MIN || end > sun.set + 15 * MIN) return [];
    const s = { id: `${walk}@${start}`, walk, start, end, low: low.at, height: low.height };
    const left = Math.max(0, w.seats - heads(people(s, state)));
    return [{ ...s, left, off: state.off[s.id] ?? null, late: start - now < NOTICE }];
  });
}
export const open = (s) => s.left > 0 && !s.off && !s.late;
/** Finds a departure again from its id, and refuses one that the tide table doesn't have. */
export function find(id, state, now) { const [walk, at] = String(id).split('@'); return WALKS[walk] && Number(at) ? sessions(walk, Number(at), state, now).find((s) => s.id === id) ?? null : null; }

/** Why a day can't be booked, in the order a person would ask. */
export function dayState(walk, day, state, now) {
  if (day < dayStart(now) || day > dayStart(now) + AHEAD * DAY) return { can: false, why: 'Outside the dates we take' };
  const all = sessions(walk, day, state, now);
  if (!all.length) { const w = WALKS[walk]; return { can: false, why: lows(day, day + DAY).some((l) => l.height <= w.below) ? 'Low tide is in the dark' : 'The tide stays too high' }; }
  if (all.some(open)) return { can: true, left: all.filter(open).reduce((n, s) => n + s.left, 0), all };
  return { can: false, all, why: all.every((s) => s.off) ? 'Called off' : all.some((s) => !s.off && !s.late) ? 'Full' : 'Too late to book' };
}
export function next(walk, state, now) { for (let d = dayStart(now); d <= dayStart(now) + AHEAD * DAY; d += DAY) { const s = sessions(walk, d, state, now).find(open); if (s) return s; } return null; }

export const price = (walk, adults, children) => WALKS[walk].adult * adults + WALKS[walk].child * children;
export const validEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
export function check(b) {
  const e = {};
  if (b.name.trim().length < 2) e.name = 'Add a name for the guide’s list.';
  if (!b.email.trim()) e.email = 'Add an email for the meeting point.'; else if (!validEmail(b.email)) e.email = 'That email looks unfinished. It should be like name@example.com.';
  if (b.phone.trim() && b.phone.replace(/\D/g, '').length < 7) e.phone = 'That number looks short. Check it, or leave it empty.';
  if (b.adults < 1) e.party = 'At least one adult has to come.'; else if (b.adults + b.children > PARTY) e.party = `More than ${PARTY} people is a private walk. Ask us below.`;
  return e;
}
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const makeRef = (rnd = (n) => crypto.getRandomValues(new Uint8Array(n))) => [...rnd(5)].map((x) => LETTERS[x % LETTERS.length]).join('');

/** Books it, or says why not. Seats are counted again here, because someone may have been quicker. */
export function book(state, b, now, ref = makeRef()) {
  const twin = state.bookings.find((x) => x.key === b.key); if (twin) return { ok: true, state, booking: twin };
  const s = find(b.session, state, now);
  if (!s) return { ok: false, why: 'That walk isn’t in the tide table any more. Pick another day.' };
  if (s.off) return { ok: false, why: 'The guide has just called that walk off. Pick another day.' };
  if (s.late) return { ok: false, why: 'Booking closes two hours before we leave. Pick a later walk.' };
  if (Object.keys(check(b)).length) return { ok: false, why: 'Something in the form still needs fixing.' };
  if (b.adults + b.children > s.left) return { ok: false, why: s.left ? `Only ${s.left} ${s.left === 1 ? 'place is' : 'places are'} left on that walk.` : 'The last places have just gone. Pick another walk.' };
  const booking = { key: b.key, ref, session: s.id, walk: s.walk, start: s.start, end: s.end, adults: b.adults, children: b.children, name: b.name.trim(), email: b.email.trim(), phone: b.phone.trim(), notes: b.notes.trim().slice(0, 300), total: price(s.walk, b.adults, b.children), at: now, status: 'booked' };
  return { ok: true, booking, state: { ...state, bookings: [...state.bookings, booking] } };
}
export const cancel = (state, ref) => ({ ...state, bookings: state.bookings.map((b) => (b.ref === ref ? { ...b, status: 'cancelled' } : b)) });

const esc = (s) => String(s).replace(/([\\,;])/g, '\\$1').replace(/\r?\n/g, '\\n');
const stamp = (t) => new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, '');
export const ics = (b) => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Long Ebb sample//EN', 'BEGIN:VEVENT', `UID:${b.ref}@longebb.example`, `DTSTAMP:${stamp(b.at)}`, `DTSTART:${stamp(b.start)}`, `DTEND:${stamp(b.end)}`,
  `SUMMARY:${esc(`${WALKS[b.walk].name} (sample booking)`)}`, `LOCATION:${esc('The slipway, Tarrow Sands')}`, `DESCRIPTION:${esc(`Booking ${b.ref}. This is a sample. The bay is made up.`)}`, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
