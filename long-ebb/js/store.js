/** The only file that saves anything. This sample uses the visitor's own browser; a real one would call a server here. */
const KEY = 'longebb.v1';
const empty = () => ({ v: 1, bookings: [], off: {}, here: {}, enquiries: [] });
let state = null; const subs = new Set();
function read() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.v === 1 && Array.isArray(s.bookings) && Array.isArray(s.enquiries)) return { ...empty(), ...s }; } catch { /* blocked or damaged: start fresh */ } return empty(); }
export const get = () => (state ??= read());
export function set(next) { state = next; try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* keep going in memory */ } subs.forEach((f) => f(next)); }
export const watch = (f) => { subs.add(f); };
export const wipe = () => set(empty());
addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) { state = read(); subs.forEach((f) => f(state)); } });
