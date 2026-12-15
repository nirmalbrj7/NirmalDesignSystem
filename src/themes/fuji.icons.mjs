// Fuji icon cut: the shared drawing keeps its soft curves, and the theme's
// motifs are redrawn as wisteria. Five-petal blossoms, hanging racemes and a
// round petal wheel; class "a" paints with --nds-icon-accent and falls back
// to currentColor.
import { icons } from '../icons/icons.mjs';

const r2 = (n) => Math.round(n * 100) / 100;
const p = (d, extra = '') => `<path${extra} d="${d}"/>`;
const dot = (x, y, r, cls = '') => `<circle${cls ? ` class="${cls}"` : ''} fill="currentColor" stroke="none" cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}"/>`;
const ring = (x, y, r) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}"/>`;
// a five-petal blossom: petals as small rings, a solid accent heart
const blossom = (x, y, r) => {
  let s = '';
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; s += ring(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.62); }
  return s + dot(x, y, r * 0.42, 'a');
};
// a hanging raceme: blossoms that shrink as they fall
const raceme = (x, y, n, r) => {
  let s = p(`M${x} ${y - 2}v2`);
  for (let i = 0; i < n; i++) { const rr = r * (1 - i * 0.16), dx = i % 2 ? 1.1 : -1.1; s += ring(x + dx, y + 1 + i * 3.1, rr); }
  return s;
};

const hand = {
  // the sun wears a blossom at its heart
  sun: ring(12, 12, 4.4) + dot(12, 12, 1.8, 'a') + p('M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'),
  moon: p('M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z') + dot(15.5, 7.5, 1.1, 'a') + dot(18.6, 10, .8, 'a'),
  // status marks sit inside a petal ring
  success: ring(12, 12, 9) + dot(12, 2.6, 1.1, 'a') + p('M8 12l3 3 5-6'),
  info: ring(12, 12, 9) + dot(12, 2.6, 1.1, 'a') + p('M12 11v6') + dot(12, 7.6, 1.2),
  help: ring(12, 12, 9) + dot(12, 2.6, 1.1, 'a') + p('M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6') + dot(12, 17.4, 1.1),
  star: blossom(12, 12, 5.4),
  bookmark: p('M6 3h12v18l-6-4-6 4z') + dot(12, 9, 1.6, 'a'),
  // racemes stand in for the wave and checker motifs
  wave: raceme(6, 4, 5, 1.8) + raceme(12, 2.5, 6, 1.9) + raceme(18, 4, 5, 1.8),
  checker: p('M4 4h16v16H4z') + p('M4 12L12 4M12 20l8-8') + `<path fill="currentColor" stroke="none" d="M4 4h8L4 12zM20 20h-8l8-8z"/>`,
  // the guard is a wheel of petals
  tsuba: ring(12, 12, 9) + blossom(12, 12, 4.4),
  // a blossom marks "here"
  'map-pin': p('M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z') + dot(12, 9.5, 2.2, 'a'),
  locate: ring(12, 12, 7) + dot(12, 12, 2.3, 'a') + p('M12 2v3M12 19v3M2 12h3M19 12h3'),
  anchor: `<ellipse cx="12" cy="18" rx="8" ry="3"/>` + p('M12 15V9') + blossom(12, 5.6, 2.2),
  'sun-card': `<rect x="7" y="2.5" width="10" height="19" rx="2.5"/>` + dot(12, 5.6, .7) + blossom(12, 13.5, 2.1),
  flame: icons.flame.replace(/M12 21c-1\.7[^"]*/, '') + `<path class="a" fill="currentColor" stroke="none" d="M12 21c-1.7 0-3-1.3-3-3 0-1.5 1.2-2.3 2-3.5.8 1.2 4 2 4 3.5 0 1.7-1.3 3-3 3z"/>`,
};

export const icons_fuji = Object.fromEntries(Object.keys(icons).map((n) => [n, hand[n] || icons[n]]));
export default icons_fuji;
