// Homura icon cut: every shared icon redrawn in sharp straight cuts, plus
// hand-drawn glyphs for the theme's motifs: a flame wheel for the sun and the
// guard, flame tongues for the wave, and a gold core in the places that mark
// "here". Class "a" paints with --nds-icon-accent and falls back to currentColor.
import { icons } from '../icons/icons.mjs';
import { facet, diamond, octagon, chamferRect } from '../icons/facet.mjs';

const r2 = (n) => Math.round(n * 100) / 100;
const p = (d, extra = '') => `<path${extra} d="${d}"/>`;
const solid = (d, cls = '') => `<path${cls ? ` class="${cls}"` : ''} fill="currentColor" stroke="none" d="${d}"/>`;
const core = (x, y, r) => octagon(x, y, r, r, ' class="a" fill="currentColor" stroke="none"');
// a ring of curled flame tongues around a centre
const flameWheel = (x, y, r, n = 8) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n, b = a + Math.PI / n * 0.9;
    const x1 = x + Math.cos(a) * r * 0.62, y1 = y + Math.sin(a) * r * 0.62;
    const x2 = x + Math.cos(b) * r, y2 = y + Math.sin(b) * r;
    d += `M${r2(x1)} ${r2(y1)}L${r2(x2)} ${r2(y2)}`;
  }
  return p(d);
};
const tongue = (x, y, h) => `M${x - h * 0.35} ${y}L${x - h * 0.1} ${y - h * 0.55}L${x + h * 0.12} ${y - h}L${x + h * 0.3} ${y - h * 0.45}L${x + h * 0.35} ${y}`;

const hand = {
  flame: p('M12 21.5L5.5 16l1-6.5 2.5 3L10.5 6 13.5 2.5l1 5 3-1.5-.5 4.5 2.5 1.5-1 4.5z') + solid('M12 21.5L9 18l1.5-3.5 1.5 1.5 1-3 2 5z', 'a'),
  sun: octagon(12, 12, 4.4) + core(12, 12, 2) + flameWheel(12, 12, 10.5),
  tsuba: octagon(12, 12, 9.2) + flameWheel(12, 12, 7.6, 6) + core(12, 12, 1.6),
  star: p('M12 2.5l2.4 6.3 6.6-.6-4.8 4.6 2.4 6.7L12 15.6l-6.6 3.9 2.4-6.7L3 8.2l6.6.6z') + core(12, 11.6, 1.6),
  success: octagon(12, 12, 9.2) + p('M8 12.2l3 3 5-6.2'),
  info: octagon(12, 12, 9.2) + p('M12 11v6') + diamond(12, 7.6, 1.5),
  help: octagon(12, 12, 9.2) + p('M9.5 9.5L10.7 8h2.6L14.5 9.5v1.4L12 12.6v1.4') + diamond(12, 17, 1.5),
  // flame tongues for the wave and checker motifs
  wave: p(tongue(5, 20, 9) + tongue(12, 20, 15) + tongue(19, 20, 9) + 'M2 21h20'),
  checker: p('M4 4h16v16H4z') + solid('M4 20l4-8 4 8 4-8 4 8z'),
  'map-pin': facet(p('M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z')) + core(12, 9.5, 2.4),
  locate: octagon(12, 12, 7) + core(12, 12, 2.4) + p('M12 2v3M12 19v3M2 12h3M19 12h3'),
  recenter: core(12, 12, 2.6) + p('M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4'),
  anchor: octagon(12, 18, 8, 3) + p('M12 15V8') + core(12, 5.5, 2.4),
  'sun-card': chamferRect(7, 2.5, 10, 19, 1.2) + diamond(12, 5.6, 1.1) + core(12, 13.5, 1.6) + flameWheel(12, 13.5, 4.4, 6),
};

export const icons_homura = Object.fromEntries(Object.keys(icons).map((n) => [n, hand[n] || facet(icons[n])]));
export default icons_homura;
