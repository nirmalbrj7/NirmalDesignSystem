// Ichimatsu icon cut: every shared icon redrawn in blade-cut geometry, plus
// hand-drawn glyphs for the theme's motifs. Straight cuts, octagon rings,
// diamond dots, a solid red sun where a glyph carries one (class "a" paints
// with --nds-icon-accent and falls back to currentColor).
import { icons } from '../icons/icons.mjs';
import { facet, diamond, octagon, hexagon, chamferRect } from '../icons/facet.mjs';

const p = (d, extra = '') => `<path${extra} d="${d}"/>`;
const solid = (d) => `<path fill="currentColor" stroke="none" d="${d}"/>`;
const sun = (d) => `<path class="a" fill="currentColor" stroke="none" d="${d}"/>`;
const sunDisc = (x, y, r) => octagon(x, y, r, r, ' class="a" fill="currentColor" stroke="none"');

// Hand-drawn glyphs. Everything else is the shared drawing, faceted.
const hand = {
  // the rising sun: an octagon ring, a solid sun and eight cut rays
  sun: octagon(12, 12, 4.6) + sunDisc(12, 12, 2) + p('M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1'),
  sunset: p('M2 17h20M7 21h10M6 17l1.8-4.2L12 11l4.2 1.8L18 17') + sun('M9 17l1-2.2L12 14l2 .8L15 17z') + p('M12 3v3M4.9 7.4L7 9.5M19.1 7.4L17 9.5'),
  // tsuba-shaped status marks
  success: hexagon(12, 12, 9.5) + p('M8 12.2l3 3 5-6.2'),
  info: hexagon(12, 12, 9.5) + p('M12 11v6') + diamond(12, 7.6, 1.5),
  help: hexagon(12, 12, 9.5) + p('M9.5 9.5L10.7 8h2.6L14.5 9.5v1.4L12 12.6v1.4') + diamond(12, 17, 1.5),
  // a temple roof with lifted eaves
  home: p('M2 10.5L5 9 12 4l7 5 3 1.5M5 9v11h14V9M9.5 20v-5.5h5V20'),
  // a banner of checks
  flag: p('M5 21V3.5M5 4h13v10H5') + solid('M5 4h6.5v5H5zM11.5 9H18v5h-6.5z'),
  checker: p('M4 4h16v16H4z') + solid('M4 4h8v8H4zM12 12h8v8h-8z'),
  grid: p('M4 4h6v6H4zM14 14h6v6h-6z') + solid('M14 4h6v6h-6zM4 14h6v6H4z'),
  // water keeps its curves: it flows where everything else is cut
  wave: p('M2 13.5c2 0 2.8-1.6 4-3.6S9 5.5 12 5.5c2.4 0 3.8 1.7 3.8 3.4s-1.3 2.6-2.6 2.6-2-.9-2-1.8M2 18c2.5 0 3.5-1.5 5-1.5s2.5 1.5 5 1.5 3.5-1.5 5-1.5 2.5 1.5 5 1.5'),
  water: icons.water,
  // motifs, sharpened for this theme
  'sun-card': chamferRect(7, 2.5, 10, 19, 1.8) + diamond(12, 5.6, 1.1) + sunDisc(12, 13.5, 2.6) + p('M12 8.3v1.6M12 17.1v1.6M8.4 13.5H10M14 13.5h1.6'),
  blade: p('M9.5 14.5L20 4v1.8L11 14.8') + solid('M6.3 11.2l1.4-1.4 6.5 6.5-1.4 1.4z') + p('M8.6 15.4L4 20'),
  tsuba: hexagon(12, 12, 9.2) + solid('M11 8h2v8h-2z') + diamond(8.3, 12, 1.2) + diamond(15.7, 12, 1.2),
  flame: facet(p('M12 21c-3.9 0-7-2.8-7-6.5 0-2.6 1.5-4.4 3-5.5.2 1.7 1 2.8 2.2 3.3C10 9 11 5.5 13.5 3c.5 3 2.5 4.3 4 6.3 1 1.3 1.5 3 1.5 4.7 0 4-3.1 7-7 7z')) + sun('M12 21c-1.7 0-3-1.3-3-3 0-1.5 1.2-2.3 2-3.5.8 1.2 4 2 4 3.5 0 1.7-1.3 3-3 3z'),
  // a red sun at the heart of the places that mark "here"
  'map-pin': facet(p('M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z')) + sunDisc(12, 9.5, 2.4),
  locate: octagon(12, 12, 7) + sunDisc(12, 12, 2.4) + p('M12 2v3M12 19v3M2 12h3M19 12h3'),
  recenter: sunDisc(12, 12, 2.6) + p('M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4'),
  anchor: octagon(12, 18, 8, 3) + p('M12 15V8') + sunDisc(12, 5.5, 2.4),
  // the sword in the edit and close glyphs
  edit: p('M4 20h4L19 9l-4-4L4 16zM13 7l4 4') + solid('M4 20v-3.2L7.2 20z'),
};

export const icons_ichimatsu = Object.fromEntries(Object.keys(icons).map((n) => [n, hand[n] || facet(icons[n])]));
export default icons_ichimatsu;
