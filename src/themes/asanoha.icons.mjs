// Asanoha icon cut: every shared icon redrawn in straight hexagonal cuts, plus
// hand-drawn glyphs for the theme's motifs: the six-point hemp-leaf star,
// bamboo with its nodes and leaves, and hexagon status marks. Class "a" paints
// with --nds-icon-accent and falls back to currentColor.
import { icons } from '../icons/icons.mjs';
import { facet, diamond, hexagon, chamferRect } from '../icons/facet.mjs';

const r2 = (n) => Math.round(n * 100) / 100;
const p = (d, extra = '') => `<path${extra} d="${d}"/>`;
const solid = (d, cls = '') => `<path${cls ? ` class="${cls}"` : ''} fill="currentColor" stroke="none" d="${d}"/>`;
const hexPts = (x, y, r) => Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return [r2(x + Math.cos(a) * r), r2(y + Math.sin(a) * r)]; });
// the hemp-leaf star: a hexagon with a spoke to every corner and every
// mid-edge, the way the lattice is built
const hempStar = (x, y, r, outline = true) => {
  const v = hexPts(x, y, r);
  let d = v.map(([a, b]) => `M${x} ${y}L${a} ${b}`).join('');
  for (let i = 0; i < 6; i++) { const [a, b] = v[i], [c, e] = v[(i + 1) % 6]; d += `M${x} ${y}L${r2((a + c) / 2 * 0.86 + x * 0.14)} ${r2((b + e) / 2 * 0.86 + y * 0.14)}`; }
  return (outline ? hexagon(x, y, r) : '') + p(d);
};
const leafDot = (x, y, s) => diamond(x, y, s, 'a');

const hand = {
  star: hempStar(12, 12, 9.5) + leafDot(12, 12, 1.6),
  sun: hexagon(12, 12, 4.8) + leafDot(12, 12, 2.1) + p('M12 2v3M12 19v3M3.3 7l2.6 1.5M18.1 15.5l2.6 1.5M3.3 17l2.6-1.5M18.1 8.5l2.6-1.5'),
  success: hexagon(12, 12, 9.5) + p('M8 12.2l3 3 5-6.2'),
  info: hexagon(12, 12, 9.5) + p('M12 11v6') + diamond(12, 7.6, 1.5),
  help: hexagon(12, 12, 9.5) + p('M9.5 9.5L10.7 8h2.6L14.5 9.5v1.4L12 12.6v1.4') + diamond(12, 17, 1.5),
  // the lattice cell for the checker and grid motifs
  checker: hempStar(12, 12, 9.5),
  grid: hexagon(7, 7.5, 4.3) + hexagon(17, 7.5, 4.3) + hexagon(12, 16.3, 4.3) + leafDot(12, 16.3, 1.4),
  // bamboo for the wave: two culms with nodes and one leaf
  wave: p('M8 2v20M15 2v20M6.6 7h2.8M6.6 13h2.8M6.6 19h2.8M13.6 5h2.8M13.6 11h2.8M13.6 17h2.8M15 11l5.5-3.5-2 4.6z') + solid('M15 11l5.5-3.5-2 4.6z', 'a'),
  tsuba: hexagon(12, 12, 9.2) + hempStar(12, 12, 4.6, false) + leafDot(12, 12, 1.2),
  flag: p('M5 21V3.5M5 4h13v10H5') + hempStar(11.5, 9, 3.6, false),
  'map-pin': facet(p('M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z')) + leafDot(12, 9.5, 2.4),
  locate: hexagon(12, 12, 7.5) + leafDot(12, 12, 2.4) + p('M12 2v2.5M12 19.5V22M2 12h3M19 12h3'),
  anchor: facet(`<ellipse cx="12" cy="18" rx="8" ry="3"/>`) + p('M12 15V8') + leafDot(12, 5.5, 2.4),
  'sun-card': chamferRect(7, 2.5, 10, 19, 1.8) + diamond(12, 5.6, 1.1) + hempStar(12, 13.5, 3.2, false),
  flame: facet(p('M12 21c-3.9 0-7-2.8-7-6.5 0-2.6 1.5-4.4 3-5.5.2 1.7 1 2.8 2.2 3.3C10 9 11 5.5 13.5 3c.5 3 2.5 4.3 4 6.3 1 1.3 1.5 3 1.5 4.7 0 4-3.1 7-7 7z')) + solid('M12 21l-3-3 3-3.5 3 3.5z', 'a'),
};

export const icons_asanoha = Object.fromEntries(Object.keys(icons).map((n) => [n, hand[n] || facet(icons[n])]));
export default icons_asanoha;
