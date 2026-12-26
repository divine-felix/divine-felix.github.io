import { DAY, HOUR, MIN, dayStart, height } from './tide.js';
import { el, svg } from './dom.js';

/** The day's tide as a line, with the hours we're out marked in orange. */
export function tideLine(x) {
  const day = dayStart(x.start), W = 400, X = (t) => ((t - day) / DAY) * W, Y = (m) => 8 + (1 - (m - 0.6) / 8) * 78, path = (a, b) => { let d = ''; for (let t = a; t <= b; t += 10 * MIN) d += `${d ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(height(t)).toFixed(1)}`; return d; };
  return el('div', { class: 'tideline' }, svg('svg', { viewBox: `0 0 ${W} 112`, 'aria-hidden': 'true' }, svg('path', { d: `${path(day, day + DAY)}L${W} 90L0 90Z`, fill: 'rgb(255 255 255 / .16)' }), svg('path', { d: path(day, day + DAY), fill: 'none', stroke: '#fff', 'stroke-width': 1.5 }), svg('path', { d: path(x.start, x.end), fill: 'none', stroke: '#ff8a5c', 'stroke-width': 6, 'stroke-linecap': 'round' }),
    [6, 12, 18].map((n) => { const t = svg('text', { x: X(day + n * HOUR), y: 108, fill: '#fff', 'font-size': 14, 'text-anchor': 'middle' }); t.textContent = `${String(n).padStart(2, '0')}:00`; return t; })));
}
