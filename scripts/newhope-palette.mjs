#!/usr/bin/env node
// Builds NewHope's colour primitives from Sanzo Wada's combinations (A Dictionary of Color
// Combinations, 1933; colour names and values as published in the open dataset by Matt DesLauriers)
// and writes them, with the semantic colour tokens, into src/themes/newhope.json.
// Every ramp is an OKLCH lightness ladder at the Wada colour's own hue; the Wada colour itself sits
// on the step nearest its lightness, so each plate colour appears unchanged in the theme.
//   node scripts/newhope-palette.mjs && npm run build && npm test
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib.mjs';

// ---------- the plates ----------
export const PLATES = [
  { plate: 119, colors: [['Light Glaucous Blue', '#A5C8D1'], ['Dark Tyrian Blue', '#12354E']] },
  { plate: 251, colors: [['Red', '#A72144'], ['Yellow', '#FFF200'], ['Diamine Green', '#1A7444'], ['Slate Color', '#34454C']] },
  { plate: 2, colors: [['Yellow Orange', '#F99D1B'], ['Dark Tyrian Blue', '#12354E']] },
  { plate: 54, colors: [['Benzol Green', '#00978D'], ['Light Glaucous Blue', '#A5C8D1']] },
  { plate: 67, colors: [['Olympic Blue', '#5A82B3'], ['Dark Tyrian Blue', '#12354E']] },
];

// ---------- OKLab / OKLCH ----------
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function hexToRgb(h) { return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); }
function rgbToHex(rgb) { return '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase(); }
function rgbToOklab([r, g, b]) {
  [r, g, b] = [r, g, b].map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function oklabToRgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(gam);
}
const toLch = (hex) => { const [L, a, b] = rgbToOklab(hexToRgb(hex)); return [L, Math.hypot(a, b), Math.atan2(b, a)]; };
function fromLch(L, C, h) {
  // Reduce chroma until the colour fits in sRGB.
  for (let c = C; c >= 0; c -= 0.002) {
    const rgb = oklabToRgb([L, c * Math.cos(h), c * Math.sin(h)]);
    if (rgb.every((v) => v >= -0.0005 && v <= 1.0005)) return rgbToHex(rgb);
  }
  return rgbToHex(oklabToRgb([L, 0, 0]));
}

const STEPS = { 50: 0.975, 100: 0.945, 200: 0.895, 300: 0.82, 400: 0.735, 500: 0.65, 600: 0.565, 700: 0.48, 800: 0.4, 900: 0.32, 950: 0.245 };

// A ramp at the anchor's hue. Chroma follows the anchor's, eased toward the light and dark ends.
function ramp(hex, { chroma = 1, keep = true, minC = 0 } = {}) {
  const [L0, C0, h] = toLch(hex);
  const out = {};
  let nearest = null;
  for (const [step, L] of Object.entries(STEPS)) {
    const ease = 1 - Math.min(1, Math.abs(L - L0) / 0.62) ** 1.6;
    // Light tints stay quiet: wells and grounds should read as tinted white, not as colour.
    const cap = { 50: 0.016, 100: 0.032, 200: 0.055 }[step] ?? Infinity;
    out[step] = fromLch(L, Math.min(cap, Math.max(minC, C0 * chroma * (0.35 + 0.65 * ease))), h);
    if (!nearest || Math.abs(L - L0) < Math.abs(STEPS[nearest] - L0)) nearest = step;
  }
  if (keep) out[nearest] = hex.toUpperCase();
  return { ramp: out, anchorStep: nearest };
}

// Neutral: Slate Color's hue at a whisper of chroma, so greys read cool and never yellow.
function neutral(hex) {
  const [, , h] = toLch(hex);
  const out = { 0: '#FFFFFF' };
  for (const [step, L] of Object.entries(STEPS)) out[step] = fromLch(L, step <= 100 ? 0.006 : 0.014, h);
  return out;
}

const tyrian = ramp('#12354E');
const glaucous = ramp('#A5C8D1');
const crimson = ramp('#A72144');
const diamine = ramp('#1A7444');
const signal = ramp('#F99D1B');
const benzol = ramp('#00978D');
const olympic = ramp('#5A82B3');

export const PRIMITIVES = {
  tyrian: tyrian.ramp,
  glaucous: glaucous.ramp,
  slate: neutral('#34454C'),
  benzol: benzol.ramp,
  olympic: olympic.ramp,
  diamine: diamine.ramp,
  signal: signal.ramp,
  crimson: crimson.ramp,
};
export const ANCHORS = { tyrian: tyrian.anchorStep, glaucous: glaucous.anchorStep, crimson: crimson.anchorStep, diamine: diamine.anchorStep, signal: signal.anchorStep, benzol: benzol.anchorStep, olympic: olympic.anchorStep };

// ---------- semantic tokens ----------
// [day, night, evening, bright, usage]
const NIGHT = { bg: '#0B1217', bgSubtle: '#0F181E', surface: '#142028', raised: '#1A2832', sunken: '#071015', text: '#E8EFF2', muted: '#A6B6BE' };
const EVE = { bg: '#141414', bgSubtle: '#191918', surface: '#1F1E1D', raised: '#272625', sunken: '#0E0E0D', text: '#ECE8E3', muted: '#BDB6AE' };
const T = {
  'nds-bg': ['slate.50', NIGHT.bg, EVE.bg, 'slate.0', 'Page background behind every surface: a cool, near-white mist by day that cuts glare without tinting text.'],
  'nds-bg-subtle': ['slate.100', NIGHT.bgSubtle, EVE.bgSubtle, '#F2F2F2', 'Alternating sections, table zebra rows, sidebar ground.'],
  'nds-surface': ['slate.0', NIGHT.surface, EVE.surface, 'slate.0', 'Cards, panels, inputs and sheets.'],
  'nds-surface-raised': ['slate.0', NIGHT.raised, EVE.raised, 'slate.0', 'Menus, popovers and dialogs that float above a surface.'],
  'nds-surface-sunken': ['slate.200', NIGHT.sunken, EVE.sunken, '#F2F2F2', 'Wells, code blocks, form-builder canvas, track of sliders and progress bars.'],
  'nds-surface-inverse': ['tyrian.950', NIGHT.text, EVE.text, '#000000', 'Tooltips and toasts: the one surface that flips.'],
  'nds-scrim': ['rgba(11, 18, 23, 0.56)', 'rgba(0, 0, 0, 0.68)', 'rgba(0, 0, 0, 0.7)', 'rgba(0, 0, 0, 0.74)', 'Overlay behind dialogs and sheets.'],
  'nds-glass': ['rgba(255, 255, 255, 0.86)', 'rgba(20, 32, 40, 0.86)', 'rgba(31, 30, 29, 0.86)', '#FFFFFF', 'Translucent material for sticky bars, map overlays and camera overlays. Opaque in Bright.'],
  'nds-glass-rim': ['rgba(255, 255, 255, 0.92)', 'rgba(232, 239, 242, 0.16)', 'rgba(236, 232, 227, 0.16)', '#000000', '1px rim light on glass edges.'],
  'nds-border-subtle': ['slate.200', '#24333C', '#33312F', 'slate.600', 'Dividers, table rules and card hairlines. Decorative, never the only boundary of a control.'],
  'nds-border': ['slate.600', '#7D8F99', '#8D8780', '#000000', 'Control edges: inputs, checkboxes, radios, secondary buttons. Holds 3:1 on every ground.'],
  'nds-border-strong': ['slate.900', 'slate.300', '#D6D0C8', '#000000', 'Selected and pressed edges, table header rules.'],
  'nds-panel-edge': ['slate.200', '#2A3A44', '#3A3835', '#000000', "NewHope's quiet 1px edge on cards and panels."],
  'nds-text': ['slate.950', NIGHT.text, EVE.text, '#000000', 'Body text and headings.'],
  'nds-text-muted': ['slate.700', NIGHT.muted, EVE.muted, '#1A1A1A', 'Secondary text, captions, metadata. Holds 4.5:1 (7:1 in Bright).'],
  'nds-text-inverse': ['slate.50', NIGHT.bg, EVE.bg, '#FFFFFF', 'Text on the inverse surface.'],
  'nds-text-disabled': ['slate.500', '#5C6C75', '#6E6A65', 'slate.700', 'Disabled labels. Exempt from contrast rules, but never the only sign a control is off.'],
  'nds-link': ['tyrian.800', 'glaucous.300', 'glaucous.300', 'tyrian.900', 'Links, always underlined in NewHope.'],
  'nds-primary': ['tyrian.900', 'glaucous.300', '#A5C8D1', 'tyrian.800', 'Primary actions and selected states: Dark Tyrian Blue by day, Light Glaucous Blue on dark grounds.'],
  'nds-primary-hover': ['tyrian.950', 'glaucous.200', 'glaucous.200', 'tyrian.900', 'Primary hover.'],
  'nds-primary-active': ['#00182A', 'glaucous.100', 'glaucous.100', '#00182A', 'Primary pressed.'],
  'nds-on-primary': ['slate.0', 'tyrian.950', '#141414', '#FFFFFF', 'Text and icons on primary.'],
  'nds-primary-subtle': ['tyrian.100', '#1B3444', '#28302F', 'tyrian.100', 'Selected rows, active nav, info-neutral wells.'],
  'nds-on-primary-subtle': ['tyrian.900', 'glaucous.200', 'glaucous.200', 'tyrian.900', 'Text on primary-subtle.'],
  'nds-accent': ['benzol.700', 'benzol.200', 'benzol.200', 'benzol.800', 'Lifeline teal: one moment per screen. Live markers, the next visit, notification dots. Never a status.'],
  'nds-accent-hover': ['benzol.800', 'benzol.100', 'benzol.100', 'benzol.900', 'Accent hover.'],
  'nds-on-accent': ['slate.0', 'tyrian.950', '#141414', '#FFFFFF', 'Text on accent.'],
  'nds-accent-subtle': ['benzol.50', '#123230', '#25302D', 'benzol.50', 'Quiet accent wells.'],
  'nds-on-accent-subtle': ['benzol.800', 'benzol.200', 'benzol.200', 'benzol.900', 'Text on accent-subtle.'],
  'nds-highlight': ['glaucous.200', 'glaucous.400', 'glaucous.300', 'glaucous.300', 'Text selection and marked search hits: Light Glaucous Blue, not yellow.'],
  'nds-on-highlight': ['slate.950', 'tyrian.950', '#141414', '#000000', 'Text on highlight.'],
  'nds-focus': ['olympic.600', 'olympic.300', 'olympic.200', 'olympic.800', 'Focus ring, 3px with a 2px gap. Olympic Blue, a separate hue from the primary. Holds 3:1 on every ground.'],
  'nds-success': ['diamine.500', 'diamine.400', 'diamine.400', 'diamine.800', 'Safe, inspected, done. Always with a check icon and a word.'],
  'nds-on-success': ['slate.950', 'tyrian.950', '#141414', '#FFFFFF', 'Text on success.'],
  'nds-success-subtle': ['diamine.50', '#12291D', '#1F2A22', 'diamine.50', 'Success wells and banners.'],
  'nds-success-text': ['diamine.800', 'diamine.300', 'diamine.200', 'diamine.900', 'Success text on light wells.'],
  'nds-warning': ['signal.300', 'signal.300', 'signal.300', 'signal.300', 'Caution, restricted use. Yellow Orange fill with dark text, always with a triangle icon and a word.'],
  'nds-on-warning': ['slate.950', 'tyrian.950', '#141414', '#000000', 'Text on warning.'],
  'nds-warning-subtle': ['signal.50', '#30230C', '#332914', 'signal.50', 'Warning wells and banners.'],
  'nds-warning-text': ['signal.800', 'signal.200', 'signal.200', 'signal.900', 'Warning text on light wells.'],
  'nds-danger': ['crimson.800', 'crimson.500', 'crimson.500', 'crimson.800', 'Unsafe, do not enter, destructive. Always with an octagon icon and a word.'],
  'nds-on-danger': ['slate.0', 'tyrian.950', '#141414', '#FFFFFF', 'Text on danger.'],
  'nds-danger-subtle': ['crimson.50', '#3A1520', '#381D22', 'crimson.50', 'Danger wells and banners.'],
  'nds-danger-text': ['crimson.700', 'crimson.300', 'crimson.200', 'crimson.800', 'Danger text on light wells.'],
  'nds-info': ['olympic.800', 'olympic.300', 'olympic.300', 'olympic.800', 'Information and guidance.'],
  'nds-on-info': ['slate.0', 'tyrian.950', '#141414', '#FFFFFF', 'Text on info.'],
  'nds-info-subtle': ['olympic.50', '#172538', '#22262C', 'olympic.50', 'Info wells and banners.'],
  'nds-info-text': ['olympic.800', 'olympic.200', 'olympic.200', 'olympic.900', 'Info text on light wells.'],
  'nds-disabled-bg': ['slate.100', NIGHT.raised, EVE.raised, 'slate.100', 'Disabled control fill.'],
  'nds-chart-1': ['tyrian.800', 'glaucous.400', 'glaucous.400', 'tyrian.800', 'Series 1: Dark Tyrian Blue.'],
  'nds-chart-2': ['signal.600', 'signal.400', 'signal.400', 'signal.700', 'Series 2: Yellow Orange.'],
  'nds-chart-3': ['benzol.600', 'benzol.600', 'benzol.600', 'benzol.700', 'Series 3: Benzol Green.'],
  'nds-chart-4': ['crimson.600', 'crimson.300', 'crimson.300', 'crimson.600', 'Series 4: Red, lightened so it is not read as danger.'],
  'nds-chart-5': ['olympic.500', 'olympic.600', 'olympic.600', 'olympic.600', 'Series 5: Olympic Blue.'],
  'nds-chart-other': ['slate.500', '#7D8F99', '#8D8780', 'slate.700', 'Other, remainder and baseline series.'],
  'nds-chart-grid': ['slate.200', '#24333C', '#33312F', 'slate.400', 'Gridlines.'],
  'nds-pattern-a': ['glaucous.200', '#22394A', '#3A3835', '#000000', 'Running-bond mortar lines.'],
  'nds-pattern-b': ['slate.50', '#0F1A21', '#191918', '#FFFFFF', 'Running-bond ground.'],
  'nds-logo-tile': ['#12354E', 'glaucous.300', '#A5C8D1', '#000000', 'Logo tile: Dark Tyrian Blue.'],
  'nds-logo-check': ['#A5C8D1', 'tyrian.950', '#141414', '#FFFFFF', 'Logo roof line: Light Glaucous Blue.'],
  'nds-logo-ink': ['slate.0', 'tyrian.950', '#141414', '#FFFFFF', 'Logo N.'],
  'nds-logo-sun': ['#F99D1B', '#F99D1B', 'signal.300', '#000000', 'Logo beacon: Yellow Orange, plate 2 with Dark Tyrian Blue. Brand only, never a status.'],
  'nds-anchor': ['benzol.700', 'benzol.300', 'benzol.300', 'benzol.800', 'AR anchor leader lines and dots.'],
};

export function apply() {
  const file = path.join(ROOT, 'src/themes/newhope.json');
  const theme = JSON.parse(fs.readFileSync(file, 'utf8'));
  const color = {};
  for (const [name, [day, night, evening, bright, usage]] of Object.entries(T)) {
    const old = theme.color[name] || {};
    color[name] = { day, night, evening, bright, usage: usage || old.usage };
  }
  for (const name of Object.keys(theme.color)) if (!color[name]) throw new Error('Token not set: ' + name);
  // Rebuild the object so `wada` sits where the other themes keep it.
  const out = {};
  for (const [k, v] of Object.entries(theme)) {
    if (k === 'sources') { out.wada = PLATES; continue; }
    if (k === 'wada') { out.wada = PLATES; continue; }
    if (k === 'primitives') { out.primitives = PRIMITIVES; continue; }
    if (k === 'color') { out.color = color; continue; }
    out[k] = v;
  }
  out.keyColors = { brand: 'tyrian.900', accent: 'benzol.700', ink: 'slate.950', highlight: 'glaucous.200', relief: 'slate.50' };
  fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
  return out;
}

if (process.argv[1] && import.meta.url === new URL('file://' + path.resolve(process.argv[1])).href) {
  apply();
  console.log('anchors', ANCHORS);
  for (const [n, r] of Object.entries(PRIMITIVES)) console.log(n.padEnd(9), Object.entries(r).map(([s, h]) => `${s}:${h}`).join(' '));
}
