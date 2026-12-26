/**
 * The tide at Tarrow Sands. The bay is made up, and so are these numbers: a simple 12 h 25 min tide
 * that swings between big and small every two weeks, the way real ones do. Never use it to plan a walk.
 *
 * All times are bay time, kept in UTC. A walk leaves at one moment wherever the visitor's phone thinks it is.
 */
export const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const CYCLE = 12.4206 * HOUR, FORTNIGHT = 14.765 * DAY;
const HIGH = Date.UTC(2026, 0, 4, 6, 20), SPRING = Date.UTC(2026, 0, 4);
const TAU = Math.PI * 2;

const reach = (t) => 2.6 + 1.1 * Math.cos((TAU * (t - SPRING)) / FORTNIGHT);
/** Metres of water at the first marker pole. */
export const height = (t) => 4.7 + reach(t) * Math.cos((TAU * (t - HIGH)) / CYCLE);
export const falling = (t) => height(t + 5 * MIN) < height(t);

export const dayStart = (t) => Math.floor(t / DAY) * DAY;
export function lows(from, to) {
  const out = [];
  for (let k = Math.ceil((from - HIGH) / CYCLE - 0.5); ; k++) {
    const t = Math.round((HIGH + (k + 0.5) * CYCLE) / MIN) * MIN;
    if (t >= to) return out;
    if (t >= from) out.push({ at: t, height: height(t) });
  }
}

/** Rough sunrise and sunset for a northern bay: short days in December, long ones in June. */
export function daylight(t) {
  const day = dayStart(t), year = Date.UTC(new Date(day).getUTCFullYear(), 5, 21);
  const summer = (1 + Math.cos((TAU * (day - year)) / (365.25 * DAY))) / 2;
  return { rise: day + (8.3 - 3.6 * summer) * HOUR, set: day + (15.9 + 5.6 * summer) * HOUR };
}

const f = (o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o });
const T = f({ hour: '2-digit', minute: '2-digit' }), D = f({ weekday: 'long', day: 'numeric', month: 'long' }), S = f({ weekday: 'short', day: 'numeric', month: 'short' }), M = f({ month: 'long', year: 'numeric' });
export const time = (t) => T.format(t), longDay = (t) => D.format(t), shortDay = (t) => S.format(t), month = (t) => M.format(t);
export const isoDay = (t) => new Date(t).toISOString().slice(0, 10);
export const fromIso = (s) => (/^\d{4}-\d\d-\d\d$/.test(s ?? '') && !Number.isNaN(Date.parse(s)) ? Date.parse(s) : null);
