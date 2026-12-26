/** Text is always set as text, so nothing a visitor types can turn into markup. */
export const $ = (q, root = document) => root.querySelector(q);
export function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (v === undefined || v === null || v === false) continue; if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (k === 'class') n.className = v; else if (k in n && typeof v !== 'string') n[k] = v; else n.setAttribute(k, v === true ? '' : v); }
  n.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false)); return n;
}
export function svg(tag, props = {}, ...kids) { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, v] of Object.entries(props)) if (v !== null && v !== undefined) n.setAttribute(k, v); n.append(...kids.flat().filter(Boolean)); return n; }
/** Shows or clears a message under a field and ties the two together for screen readers. */
export function fault(input, text) { const id = `${input.id}-err`; $(`#${CSS.escape(id)}`)?.remove(); if (text) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', id); input.after(el('span', { class: 'err', id }, text)); } else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); } }
/** One of the pictures of the bay, in two sizes. */
export const photo = (name, alt, sizes, props = {}) => el('img', { src: `img/${name}.webp`, srcset: `img/${name}-s.webp 640w, img/${name}.webp 1280w`, sizes, width: '1280', height: '1600', alt, loading: 'lazy', decoding: 'async', ...props });
export const money = (n) => `$${n}`;
export const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const party = (a, c) => [count(a, 'adult'), c ? count(c, 'child', 'children') : ''].filter(Boolean).join(', ');
