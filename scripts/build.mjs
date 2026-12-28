#!/usr/bin/env node
// Nirmal Design System build.
//   node scripts/build.mjs            build every theme in src/themes
//   node scripts/build.mjs ichimatsu  build one theme
// Outputs: dist/nds.css, dist/nds.js, dist/<theme>/..., build/artifact/<theme>/project/..., site/
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { ROOT, read, readJSON, write, rmrf, makeResolver, parseComponents, parseBlocks, render, contrast, toHex, esc, table } from './lib.mjs';
import { checkTheme } from './check-contrast.mjs';
import { icons, iconCategories } from '../src/icons/icons.mjs';
import { illicons } from '../src/illicons/illicons.mjs';
import { illustrations } from '../src/illustrations/illustrations.mjs';

const VERSION = readJSON('package.json').version;
const F = readJSON('src/foundations.json');
const MODES = F.modes.map((m) => m.id);
const argThemes = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const allThemes = fs.readdirSync(path.join(ROOT, 'src/themes')).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''));
const themeIds = argThemes.length ? argThemes : allThemes;

/* ---------- components (shared by every theme) ---------- */
const GROUP_ORDER = ['Brand', 'Actions', 'Inputs', 'Selection', 'Content', 'Page', 'Navigation', 'Feedback', 'Overlays', 'Data', 'Records', 'Spatial'];
const componentFiles = fs.readdirSync(path.join(ROOT, 'src/components')).filter((f) => f.endsWith('.md')).sort();
let components = [];
for (const f of componentFiles) components.push(...parseComponents(read('src/components/' + f), f));
components.sort((a, b) => GROUP_ORDER.indexOf(a.meta.group) - GROUP_ORDER.indexOf(b.meta.group));
const seen = new Set();
for (const c of components) { if (seen.has(c.name)) throw new Error('Duplicate component ' + c.name); seen.add(c.name); }

const measured = fs.existsSync(path.join(ROOT, 'src/components/heights.json')) ? readJSON('src/components/heights.json') : {};

/* ---------- shared CSS + JS ---------- */
const baseCss = read('src/css/base.css');
const componentCss = components.filter((c) => c.css).map((c) => `/* ${c.name} */\n${c.css}`).join('\n\n');
const ndsCss = `/*! Nirmal Design System ${VERSION} — components. Load after a theme's tokens.css. */\n${baseCss}\n\n${componentCss}\n`;
write('dist/nds.css', ndsCss);

const iconJs = 'var ICONS = ' + JSON.stringify(icons) + ';\nvar ILLICONS = ' + JSON.stringify(illicons) + ';\nvar ILLUSTRATIONS = ' + JSON.stringify(illustrations) + ';\n';
const chartsJs = read('src/js/charts.js');
const ndsJs = read('src/js/nds.js').replace('/*__ICONS__*/', iconJs).replace('/*__CHARTS__*/', () => chartsJs).replace('__VERSION__', VERSION);
if (/<\/script|<!--/i.test(ndsJs)) throw new Error('nds.js must not contain </script or <!--');
write('dist/nds.js', ndsJs);
// The charts alone, as a module, for apps that bring their own components.
write('dist/charts.js', `/*! Nirmal Design System ${VERSION} — charts only. */\n${chartsJs}
let style = { marker: 'circle', bar: 'round', fill: 'solid', area: false, rowColors: false };
const charts = createCharts(globalThis, () => style);
export const drawChart = charts.chart;
export const sparkMarkup = charts.sparkMarkup;
export function setChartStyle(next) { style = { ...style, ...next }; }
`);
write('dist/charts.d.ts', read('src/js/charts.d.ts'));
write('dist/charts.css', `/*! Nirmal Design System ${VERSION} — styles for charts.js. Needs the --nds-* colour tokens. */\n${components.filter((c) => c.name === 'Chart' || c.name === 'Stat').map((c) => c.css).join('\n')}\n`);

/* ---------- icons, shared ---------- */
const iconSvg = (name, { stroke = 'currentColor', width = 2, cap = 'round', join = 'round', size = 24, set = icons } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="${cap}" stroke-linejoin="${join}">${set[name]}</svg>\n`;

// A theme may redraw the shared icons (src/themes/<id>.icons.mjs, default export name → svg body)
// and add a CSS layer of its own (src/themes/<id>.css) on top of the json's short `css`.
const themeIcons = {};
for (const id of themeIds) {
  const f = path.join(ROOT, `src/themes/${id}.icons.mjs`);
  if (fs.existsSync(f)) themeIcons[id] = (await import(pathToFileURL(f).href)).default;
}
const themeLayer = (id, T) => (T.layer ? read(`src/themes/_${T.layer}.css`) + '\n' : '') +
  (fs.existsSync(path.join(ROOT, `src/themes/${id}.css`)) ? read(`src/themes/${id}.css`) : '');

const report = [];
for (const id of themeIds) buildTheme(id);
buildSite();
console.log(report.join('\n'));

/* ====================================================================== */
function buildTheme(id) {
  const T = readJSON(`src/themes/${id}.json`);
  const prose = parseBlocks(read(`src/themes/${id}.md`));
  const R = makeResolver(T);
  const out = `dist/${id}`;
  const art = `build/artifact/${id}/project`;
  rmrf(out); rmrf(`build/artifact/${id}`);

  // resolved colour values per mode
  const colorNames = Object.keys(T.color);
  const val = {};
  for (const m of MODES) { val[m] = {}; for (const n of colorNames) val[m][n] = R.resolve(T.color[n][m]); }
  const primList = [];
  for (const [ramp, steps] of Object.entries(T.primitives)) for (const [s, hex] of Object.entries(steps)) primList.push({ name: `nds-${ramp}-${s}`, ramp, step: s, hex });

  // contrast
  const check = checkTheme(T, val);
  if (check.failures.length) {
    console.error(`\n${id}: contrast failures\n` + check.failures.map((f) => `  ${f.mode}: ${f.fg} on ${f.bg} = ${f.ratio.toFixed(2)} (needs ${f.min})`).join('\n'));
    process.exitCode = 1;
  }
  report.push(`${id}: ${check.rows.length} pairs checked, ${check.failures.length} failures`);

  const ic = T.iconStroke;
  const tokenFamilies = {
    border: T.border, duration: T.duration, easing: T.easing, haptic: T.haptic,
    size: F.size, icon: [...F.icon, ['nds-icon-stroke', String(ic.width), 'Icon stroke width at 24px.'], ['nds-icon-linecap', ic.linecap, 'Icon stroke caps.'], ['nds-icon-linejoin', ic.linejoin, 'Icon stroke joins.']],
    layout: F.layout, zIndex: F.zIndex, opacity: F.opacity, material: F.material, spatial: F.spatial,
  };

  /* ---- tokens.json (Design System format) ---- */
  const dsColor = [];
  for (const n of colorNames) {
    const value = {};
    for (const m of MODES) { const v = T.color[n][m]; value[m] = R.isRef(v) ? `{${R.refName(v)}}` : v; }
    dsColor.push({ name: n, value, usage: T.color[n].usage });
  }
  for (const p of primList) dsColor.push({ name: p.name, value: p.hex, usage: `Primitive ${p.ramp} ${p.step}. Use through a semantic token.` });
  const dsTokens = {
    name: T.title, version: 1,
    meta: { source: 'nirmalbrj7/NirmalDesignSystem src/themes/' + id + '.json', generator: 'scripts/build.mjs', release: VERSION },
    color: { themes: F.modes.map((m) => ({ id: m.id, name: m.name })), tokens: dsColor },
    type: {
      fonts: [],
      families: T.type.families,
      groups: T.type.groups,
    },
    spacing: { tokens: F.spacing.map(([name, value, usage]) => ({ name, value, usage })) },
    radius: { tokens: T.radius.map(([name, value, usage]) => ({ name, value, usage })) },
    shadow: { tokens: Object.entries(T.shadow).map(([name, v]) => ({ name, value: Object.fromEntries(MODES.map((m) => [m, v[m]])), usage: v.usage })) },
  };
  for (const [fam, list] of Object.entries(tokenFamilies)) dsTokens[fam] = { tokens: list.map(([name, value, usage]) => ({ name, value, usage })) };
  const tokensJson = JSON.stringify(dsTokens, null, 2) + '\n';

  /* ---- tokens.css, laid out as the Design System page compiles it ---- */
  const decl = (n, v) => `  --${n}: ${v};`;
  const colorDecl = (m) => colorNames.map((n) => { const v = T.color[n][m]; return decl(n, R.isRef(v) ? `var(--${R.refName(v)})` : v); });
  const shadowDecl = (m) => Object.entries(T.shadow).map(([n, v]) => decl(n, v[m]));
  let css = `/* ${T.title} — generated from tokens.json */\n`;
  css += `:root, [data-theme="${MODES[0]}"] {\n${[...colorDecl(MODES[0]), ...primList.map((p) => decl(p.name, p.hex)), ...shadowDecl(MODES[0])].join('\n')}\n}\n`;
  for (const m of MODES.slice(1)) css += `[data-theme="${m}"] {\n${[...colorDecl(m), ...shadowDecl(m)].join('\n')}\n}\n`;
  const statics = [...F.spacing, ...T.radius, ...Object.values(tokenFamilies).flat()].map(([n, v]) => decl(n, v));
  const fams = Object.entries(T.type.families).map(([k, v]) => decl('font-' + k, v));
  css += `:root {\n${[...statics, ...fams].join('\n')}\n}\n`;
  for (const g of T.type.groups) for (const s of g.styles) {
    const fam = s.family || g.family;
    css += `.${s.name} { font-family: var(--font-${fam}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight};${s.letterSpacing ? ` letter-spacing: ${s.letterSpacing};` : ''}${s.fontStyle ? ` font-style: ${s.fontStyle};` : ''}${s.textTransform ? ` text-transform: ${s.textTransform};` : ''} }\n`;
  }
  write(`${out}/tokens.css`, css);
  write(`${out}/tokens.json`, tokensJson);

  /* ---- theme.css: the few structural choices tokens cannot carry ---- */
  const fontsCss = `@import url("https://fonts.googleapis.com/css2?${T.type.google}&display=swap");\n`;
  const L0 = T.logo;
  const P0 = T.pattern;
  const patternTile = (m) => P0.svg.replace(/\{a\}/g, toHex(val[m]['nds-pattern-a'])).replace(/\{b\}/g, toHex(val[m]['nds-pattern-b']));
  const patternUri = (m) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${P0.w || P0.tile} ${P0.h || P0.tile}" width="${P0.w || P0.tile}" height="${P0.h || P0.tile}">${patternTile(m)}</svg>`)}")`;
  const themeCss = `/* ${T.title} — theme layer. Load after nds.css. */\n` +
    `.nds-display-xl, .nds-display, .nds-h1, .nds-h2 { font-stretch: ${T.type.displayStretch || '100%'}; }\n` +
    `:root {\n  --nds-logo-word-weight: ${L0.wordmarkWeight || 800};\n  --nds-logo-word-style: ${L0.wordmarkStyle || 'normal'};\n  --nds-logo-word-stretch: ${L0.wordmarkStretch || '100%'};\n  --nds-logo-word-tracking: ${L0.wordmarkTracking || '0'};\n  --nds-logo-word-transform: ${L0.wordmarkTransform || 'none'};\n  --nds-pattern-tile: ${P0.w || P0.tile}px;\n}\n` +
    MODES.map((m, i) => `${i === 0 ? ':root, ' : ''}[data-theme="${m}"] { --nds-pattern-image: ${patternUri(m)}; }`).join('\n') + '\n' +
    `/* ${P0.name}: the theme's pattern, painted per mode. */\n.nds-pattern { background-image: var(--nds-pattern-image); background-size: var(--nds-pattern-size, var(--nds-pattern-tile)) auto; }\n` +
    (T.css || '') + '\n' + themeLayer(id, T);
  const themeJs = `/*! ${T.title} ${VERSION}: theme registration. Load before nds.js. */\nwindow.NDS = window.NDS || {};\nwindow.NDS.theme = ${JSON.stringify({ id: T.id, name: T.name, kanji: T.kanji, title: T.title, tagline: T.tagline, defaultMode: T.defaultMode || 'day', logo: { tileRx: T.logo.tileRx, tile: T.logo.tile || '', marks: T.logo.marks, n: T.logo.n, sun: T.logo.sun }, pattern: { name: T.pattern.name, tile: T.pattern.tile, w: T.pattern.w || T.pattern.tile, h: T.pattern.h || T.pattern.tile, svg: T.pattern.svg }, chart: T.chart, icons: themeIcons[id] })};\n`;
  write(`${out}/theme.js`, themeJs);
  write(`${out}/${id}.js`, themeJs + ndsJs);
  write(`${out}/fonts.css`, fontsCss);
  write(`${out}/theme.css`, themeCss);
  write(`${out}/${id}.css`, `/*! ${T.title} ${VERSION}: fonts, tokens, components and theme in one file. */\n${fontsCss}\n${css}\n${ndsCss}\n${themeCss}`);

  /* ---- DTCG ---- */
  const dtcg = { $description: `${T.title} ${VERSION}. Semantic colours are grouped per mode.`, primitive: {}, mode: {}, space: {}, radius: {}, font: {}, typography: {}, shadow: {}, duration: {}, easing: {} };
  for (const p of primList) (dtcg.primitive[p.ramp] ??= {})[p.step] = { $type: 'color', $value: p.hex };
  for (const m of MODES) {
    dtcg.mode[m] = {};
    for (const n of colorNames) { const v = T.color[n][m]; dtcg.mode[m][n.replace('nds-', '')] = { $type: 'color', $value: R.isRef(v) ? `{primitive.${v}}` : v, $description: T.color[n].usage }; }
  }
  for (const [n, v, u] of F.spacing) dtcg.space[n.replace('nds-space-', '')] = { $type: 'dimension', $value: v === '0' ? '0px' : v, $description: u };
  for (const [n, v, u] of T.radius) dtcg.radius[n.replace('nds-radius-', '')] = { $type: 'dimension', $value: v === '0' ? '0px' : v, $description: u };
  for (const [k, v] of Object.entries(T.type.families)) dtcg.font[k] = { $type: 'fontFamily', $value: v.split(',').map((s) => s.trim().replace(/"/g, '')) };
  for (const g of T.type.groups) for (const s of g.styles) dtcg.typography[s.name.replace('nds-', '')] = { $type: 'typography', $value: { fontFamily: `{font.${s.family || g.family}}`, fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, letterSpacing: s.letterSpacing || '0em' }, $description: s.usage };
  for (const [n, v] of Object.entries(T.shadow)) dtcg.shadow[n.replace('nds-shadow-', '')] = { $type: 'shadow', $value: Object.fromEntries(MODES.map((m) => [m, v[m]])), $description: v.usage };
  for (const [n, v, u] of T.duration) dtcg.duration[n.replace('nds-duration-', '')] = { $type: 'duration', $value: v, $description: u };
  for (const [n, v, u] of T.easing) dtcg.easing[n.replace('nds-ease-', '')] = { $type: 'cubicBezier', $value: v.match(/[-\d.]+/g).map(Number), $description: u };
  write(`${out}/tokens.dtcg.json`, JSON.stringify(dtcg, null, 2) + '\n');

  /* ---- Figma variables ---- */
  const figName = (n) => n.replace(/^nds-/, '').replace(/-/g, '/');
  const px = (v) => parseFloat(v) || 0;
  const figma = {
    $description: `${T.title} ${VERSION}. Import with scripts/figma-import.js or the Figma MCP. Colour aliases point into Primitives.`,
    collections: [
      { name: 'Primitives', modes: ['Value'], variables: primList.map((p) => ({ name: `${p.ramp}/${p.step}`, type: 'COLOR', values: { Value: p.hex } })) },
      { name: 'Color', modes: F.modes.map((m) => m.name), variables: colorNames.map((n) => ({ name: figName(n), type: 'COLOR', description: T.color[n].usage, values: Object.fromEntries(F.modes.map((m) => { const v = T.color[n][m.id]; return [m.name, R.isRef(v) ? { alias: 'Primitives/' + v.replace('.', '/') } : toFigmaColor(v)]; })) })) },
      { name: 'Dimension', modes: ['Value'], variables: [
        ...F.spacing.map(([n, v, u]) => ({ name: 'space/' + n.replace('nds-space-', ''), type: 'FLOAT', description: u, values: { Value: px(v) } })),
        ...T.radius.map(([n, v, u]) => ({ name: 'radius/' + n.replace('nds-radius-', ''), type: 'FLOAT', description: u, values: { Value: px(v) } })),
        ...T.border.map(([n, v, u]) => ({ name: 'border/' + n.replace('nds-', ''), type: 'FLOAT', description: u, values: { Value: px(v) } })),
        ...F.size.filter(([, v]) => v.endsWith('px')).map(([n, v, u]) => ({ name: 'size/' + n.replace('nds-size-', ''), type: 'FLOAT', description: u, values: { Value: px(v) } })),
        ...F.icon.map(([n, v, u]) => ({ name: 'icon/' + n.replace('nds-icon-', ''), type: 'FLOAT', description: u, values: { Value: px(v) } })),
      ] },
      { name: 'Type', modes: ['Value'], variables: Object.entries(T.type.families).map(([k, v]) => ({ name: 'font/' + k, type: 'STRING', values: { Value: v.split(',')[0].replace(/"/g, '').trim() } })) },
    ],
    textStyles: T.type.groups.flatMap((g) => g.styles.map((s) => ({ name: `${g.name}/${s.name.replace('nds-', '')}`, family: T.type.families[s.family || g.family].split(',')[0].replace(/"/g, '').trim(), size: px(s.fontSize), lineHeight: px(s.lineHeight), weight: s.fontWeight, letterSpacing: s.letterSpacing || '0' }))),
    effectStyles: Object.entries(T.shadow).map(([n, v]) => ({ name: 'elevation/' + n.replace('nds-shadow-', ''), day: v.day, night: v.night })),
  };
  write(`${out}/figma.variables.json`, JSON.stringify(figma, null, 2) + '\n');

  /* ---- Tailwind preset ---- */
  const tw = {
    theme: {
      extend: {
        colors: Object.fromEntries(colorNames.map((n) => [n.replace('nds-', ''), `var(--${n})`])),
        spacing: Object.fromEntries(F.spacing.map(([n]) => [n.replace('nds-space-', '').replace('-', '.'), `var(--${n})`])),
        borderRadius: Object.fromEntries(T.radius.map(([n]) => [n.replace('nds-radius-', ''), `var(--${n})`])),
        boxShadow: Object.fromEntries(Object.keys(T.shadow).map((n) => [n.replace('nds-shadow-', ''), `var(--${n})`])),
        fontFamily: Object.fromEntries(Object.keys(T.type.families).map((k) => [k, `var(--font-${k})`])),
        transitionDuration: Object.fromEntries(T.duration.map(([n]) => [n.replace('nds-duration-', ''), `var(--${n})`])),
        transitionTimingFunction: Object.fromEntries(T.easing.map(([n]) => [n.replace('nds-ease-', ''), `var(--${n})`])),
        zIndex: Object.fromEntries(F.zIndex.map(([n, v]) => [n.replace('nds-z-', ''), v])),
      },
      screens: Object.fromEntries(F.layout.filter(([n]) => n.startsWith('nds-bp-')).map(([n, v]) => [n.replace('nds-bp-', ''), v])),
    },
  };
  write(`${out}/tailwind.preset.cjs`, `// ${T.title} ${VERSION} Tailwind preset. Load tokens.css too; values are CSS variables so modes switch at runtime.\nmodule.exports = ${JSON.stringify(tw, null, 2)};\n`);

  /* ---- assets ---- */
  const dayHex = (n) => toHex(val.day[n].startsWith('rgba') ? '#000000' : val.day[n]);
  const PH = { p: 'nds-primary', p2: 'nds-primary-subtle', a: 'nds-accent', a2: 'nds-accent-subtle', k: 'nds-text', m: 'nds-text-muted', s: 'nds-surface', b: 'nds-bg', h: 'nds-highlight', e: 'nds-border-subtle', pa: 'nds-pattern-a', pb: 'nds-pattern-b', i: 'nds-info', w: 'nds-warning', t: 'nds-logo-tile', c: 'nds-logo-check', n: 'nds-logo-ink', u: 'nds-logo-sun' };
  const floors = (tpl) => {
    const P = T.pattern; let defs = '', n = 0;
    const body = tpl.replace(/\{F:([\d.,]+)\}/g, (_, args) => {
      const [x, y, w, h, s] = args.split(',').map(Number), tw = P.w || P.tile, th = P.h || P.tile, k = (2 * s) / tw, pid = `floor${++n}`;
      defs += `<pattern id="${pid}" patternUnits="userSpaceOnUse" x="${x}" y="${y}" width="${+(tw * k).toFixed(3)}" height="${+(th * k).toFixed(3)}"><g transform="scale(${+k.toFixed(5)})">${P.svg.replace(/\{a\}/g, '{pa}').replace(/\{b\}/g, '{pb}')}</g></pattern>`;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${pid})"/>`;
    });
    return (defs ? `<defs>${defs}</defs>` : '') + body;
  };
  const fill = (tpl, mode) => tpl.replace(/\{(p2|a2|pa|pb|[pakmsbheiwtcnu])\}/g, (_, k) => (mode === 'var' ? `var(--${PH[k]})` : toHex(val[mode][PH[k]])));
  const assets = { Logos: {}, Icons: {}, Illicons: {}, Illustrations: {}, Patterns: {} };

  // logos
  const L = T.logo;
  const markInner = (sunR) => `${L.tile || `<rect class="tile" width="64" height="64" rx="${L.tileRx}"/>`}${L.marks}${L.n}${L.sun.replace('{sunR}', sunR)}`;
  const markStyle = (m) => `<style>.tile{fill:${toHex(val[m]['nds-logo-tile'])}}.check{fill:${toHex(val[m]['nds-logo-check'])}}.rim{fill:none;stroke:${toHex(val[m]['nds-logo-check'])}}.ink{fill:${toHex(val[m]['nds-logo-ink'])}}.sun{fill:${toHex(val[m]['nds-logo-sun'])}}</style>`;
  const markSvg = (mode, size = 64, sunR = 4.5) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="Nirmal">${markStyle(mode)}${markInner(sunR)}</svg>\n`;
  const wordmark = readWordmark(id);
  assets.Logos['mark-day.svg'] = markSvg('day');
  assets.Logos['mark-night.svg'] = markSvg('night');
  assets.Logos['mark-bright.svg'] = markSvg('bright');
  assets.Logos['favicon.svg'] = markSvg('day', 32, 6);
  if (wordmark) {
    for (const m of ['day', 'night']) {
      const ink = toHex(val[m]['nds-text']);
      const w = 64 + 20 + wordmark.width * (40 / wordmark.unitsHeight);
      assets.Logos[`lockup-${m}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} 64" height="64" role="img" aria-label="Nirmal">${markStyle(m)}${markInner(4.5)}<g transform="translate(84 12) scale(${(40 / wordmark.unitsHeight).toFixed(5)})" fill="${ink}">${wordmark.paths}</g></svg>\n`;
      assets.Logos[`wordmark-${m}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wordmark.width} ${wordmark.unitsHeight}" height="40" role="img" aria-label="Nirmal"><g fill="${ink}">${wordmark.paths}</g></svg>\n`;
    }
  }
  // app icon: mark on padded ground
  assets.Logos['app-icon.svg'] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><rect width="1024" height="1024" fill="${toHex(val.day[L.appGround || 'nds-logo-tile'])}"/><g transform="translate(192 192) scale(10)">${markStyle('day')}${markInner(4.5)}</g></svg>\n`;

  // icons (ink in files; currentColor in dist)
  const TI = { ...icons, ...(themeIcons[id] || {}) };
  for (const name of Object.keys(icons)) {
    assets.Icons[`${name}.svg`] = iconSvg(name, { stroke: toHex(val.day['nds-text']), width: ic.width, cap: ic.linecap, join: ic.linejoin, set: TI }).replace(/class="a" fill="currentColor"/g, `class="a" fill="${toHex(val.day['nds-accent'])}"`);
    write(`${out}/icons/${name}.svg`, iconSvg(name, { width: ic.width, cap: ic.linecap, join: ic.linejoin, set: TI }));
  }
  write(`${out}/icons/sprite.svg`, `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${Object.keys(icons).map((n) => `<symbol id="nds-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${ic.width}" stroke-linecap="${ic.linecap}" stroke-linejoin="${ic.linejoin}">${TI[n]}</symbol>`).join('\n')}\n</svg>\n`);
  for (const [name, def] of Object.entries(illicons)) assets.Illicons[`${name}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="${esc(def.label)}">${fill(def.svg, 'day')}</svg>\n`;
  for (const [name, def] of Object.entries(illustrations)) {
    assets.Illustrations[`${name}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="${esc(def.label)}">${fill(floors(def.svg), 'day')}</svg>\n`;
    assets.Illustrations[`${name}-night.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="${esc(def.label)}">${fill(floors(def.svg), 'night')}</svg>\n`;
  }
  // patterns: the theme's own plus shared traditional tiles
  const P = T.pattern;
  for (const m of ['day', 'night']) {
    const a = toHex(val[m]['nds-pattern-a']), b = toHex(val[m]['nds-pattern-b']);
    const pw = P.w || P.tile, ph = P.h || P.tile;
    assets.Patterns[`${id}-tile-${m}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${pw} ${ph}" width="${pw}" height="${ph}">${P.svg.replace(/\{a\}/g, a).replace(/\{b\}/g, b)}</svg>\n`;
    assets.Patterns[`${id}-band-${m}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 ${ph}" width="480" height="${ph}"><defs><pattern id="t" width="${pw}" height="${ph}" patternUnits="userSpaceOnUse">${P.svg.replace(/\{a\}/g, a).replace(/\{b\}/g, b)}</pattern></defs><rect width="480" height="${ph}" fill="url(#t)"/></svg>\n`;
  }
  const trad = readJSON('src/patterns/patterns.json');
  for (const [name, def] of Object.entries(trad)) assets.Patterns[`${name}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${def.w} ${def.h}" width="${def.w}" height="${def.h}">${fill(def.svg, 'day')}</svg>\n`;

  // dist keeps currentColor icons; the artifact's uploads are staged separately
  for (const [g, files] of Object.entries(assets)) for (const [f, svg] of Object.entries(files)) {
    if (g !== 'Icons') write(`${out}/${g.toLowerCase()}/${f}`, svg);
    write(`build/artifact/${id}/uploads/${g}/${f}`, svg);
  }

  /* ---- docs ---- */
  const ctx = { theme: T, prose, F, version: VERSION, modes: F.modes, val, check, components, assets };
  const gens = makeGens(T, R, val, check, primList, tokenFamilies, assets);
  const docFiles = fs.readdirSync(path.join(ROOT, 'src/docs')).filter((f) => f.endsWith('.md')).sort();
  const docs = {};
  for (const f of docFiles) docs[f] = render(read('src/docs/' + f), ctx, gens);
  const readme = render(read('src/docs/_README.md.tpl'), ctx, gens);
  for (const [f, text] of Object.entries(docs)) { write(`${out}/docs/${f}`, text); write(`${art}/foundations/${f}`, text); }
  write(`${out}/README.md`, readme);
  write(`${art}/README.md`, readme);
  write(`${out}/contrast-report.md`, gens.contrastTable());

  /* ---- Design System artifact tree ---- */
  // the artifact copy records where it came from (repository, branch and commit)
  const git = (args) => { try { return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
  const sha = git(['rev-parse', '--short', 'HEAD']);
  const branch = git(['rev-parse', '--abbrev-ref', 'HEAD']);
  const artTokens = { ...dsTokens, meta: {
    source: 'github', repo: 'nirmalbrj7/NirmalDesignSystem', ref: sha ? `${branch}@${sha}` : 'uncommitted', package: '.',
    paths: { tokens: [`src/themes/${id}.json`, 'src/foundations.json'], fonts: [], assets: ['src/logos', 'src/icons', 'src/illicons', 'src/illustrations', 'src/patterns'], docs: [`src/themes/${id}.md`, 'src/docs'] },
    components: Object.fromEntries(components.map((c) => [c.name, 'src/components/' + c.file])),
    synced: new Date().toISOString().slice(0, 10), generator: 'scripts/build.mjs', release: VERSION,
  } };
  write(`${art}/tokens.json`, JSON.stringify(artTokens, null, 2) + '\n');
  write(`${art}/tokens.css`, css);
  write(`${art}/components/bundle.css`, `${fontsCss}\n${ndsCss}\n${themeCss}`);
  write(`${art}/components/bundle.js`, themeJs + ndsJs);
  write(`${art}/components/index.d.ts`, read('src/js/nds.d.ts'));
  for (const c of components) {
    write(`${art}/components/${c.name}/README.md`, `# ${c.name}\n\n${c.readme}\n`);
    write(`${art}/components/${c.name}/preview.html`, previewDoc(c, id));
  }
  write(`${art}/components/Cover/preview.html`, `<!-- @dsCard height=${prose.coverHeight || 300} -->\n${prose.cover}\n`);
  const groupReadme = {
    Logos: gens.logoAssetNote(), Icons: gens.iconAssetNote(), Illicons: 'Two-tone illustrative icons on a 64px grid, coloured from the Day palette (primary, accent, ink, subtle tints). For other modes render them inline from `NDS.illicon(name)`, which paints with live tokens.\n',
    Illustrations: `Spot illustrations at 320 by 240, built from ${T.words.illustration}. Each comes in a Day file and a \`-night\` file. Inline versions follow every mode through \`NDS.illustration(name)\`.\n`,
    Patterns: `The ${P.name} tile (Day and Night) plus shared traditional Japanese tiles. Patterns are decoration: never place text on them, keep them under 30 percent of a view.\n`,
  };
  const uploads = [];
  for (const [g, files] of Object.entries(assets)) {
    write(`${art}/assets/${g}/README.md`, `# ${g}\n\n${groupReadme[g]}`);
    for (const f of Object.keys(files)) uploads.push({ group: g, name: f, path: path.join(ROOT, `build/artifact/${id}/uploads`, g, f) });
  }
  write(`build/artifact/${id}/uploads.json`, JSON.stringify(uploads, null, 2));
}

/* ---------- preview document ---------- */
function previewDoc(c, themeId) {
  const g = c.meta.group ? ` group="${c.meta.group}"` : '';
  const height = (measured[themeId] || {})[c.name] || c.meta.height || 200;
  const sub = c.meta.subtitle ? ` subtitle="${c.meta.subtitle}"` : '';
  return `<!-- @dsCard${g} height=${height}${sub} -->\n<div class="nds-preview" data-preview="${c.name}">\n${c.preview}\n</div>\n<script>window.NDS && NDS.init(document.currentScript.previousElementSibling);</script>\n`;
}

/* ---------- playground site ---------- */
function buildSite() {
  const themes = allThemes.map((id) => readJSON(`src/themes/${id}.json`));
  const cards = components.map((c) => `<section class="pg-card" id="c-${c.name}"><header class="pg-card-head"><h2 class="nds-label-lg">${c.name}</h2><span class="nds-caption">${c.meta.group || ''}</span></header><div class="nds-preview" data-preview="${c.name}">\n${c.preview}\n</div></section>`).join('\n');
  const nav = GROUP_ORDER.map((g) => { const items = components.filter((c) => c.meta.group === g); return items.length ? `<p class="nds-overline">${g}</p>` + items.map((c) => `<a href="#c-${c.name}">${c.name}</a>`).join('') : ''; }).join('');
  const reactExample = read('packages/examples/react/ProjectName.tsx');
  const vueExample = read('packages/examples/vue/ProjectName.vue');
  const angularExample = read('packages/examples/angular/project-name.component.ts');
  const html = read('src/site/index.html')
    .replace('<!--THEMES-->', themes.map((t) => `<option value="${t.id}">${t.name} ${t.kanji}</option>`).join(''))
    .replace('<!--MODES-->', F.modes.map((m) => `<option value="${m.id}">${m.name} · ${m.native}</option>`).join(''))
    .replace('<!--NAV-->', nav)
    .replace('<!--CARDS-->', cards)
    .replace('<!--REACT-EXAMPLE-->', () => esc(reactExample))
    .replace('<!--VUE-EXAMPLE-->', () => esc(vueExample))
    .replace('<!--ANGULAR-EXAMPLE-->', () => esc(angularExample))
    .replace(/__VERSION__/g, VERSION);
  write('site/index.html', html);
  write('site/examples/ProjectName.tsx', reactExample);
  write('site/examples/ProjectName.vue', vueExample);
  write('site/examples/project-name.component.ts', angularExample);
  for (const t of themes) {
    const d = `dist/${t.id}`;
    if (!fs.existsSync(path.join(ROOT, d, 'tokens.css'))) continue;
    write(`site/themes/${t.id}.css`, read(`${d}/fonts.css`) + read(`${d}/tokens.css`) + read(`${d}/theme.css`));
    write(`site/themes/${t.id}.js`, read(`${d}/theme.js`));
  }
  write('site/nds.css', ndsCss);
  write('site/nds.js', ndsJs);
}

/* ---------- wordmark outlines (prepared by scripts/outline-wordmark.mjs) ---------- */
function readWordmark(id) {
  const p = path.join(ROOT, `src/logos/${id}.wordmark.json`);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null;
}

function toFigmaColor(v) { return v; }

/* ---------- doc generators ---------- */
function makeGens(T, R, val, check, primList, fams, assets) {
  const sw = (hex) => `\`${hex}\``;
  const modeHead = F.modes.map((m) => m.name);
  const show = (n, m) => { const v = T.color[n][m]; return R.isRef(v) ? `${sw(R.resolve(v))} ${v}` : sw(v); };
  const famTable = (list) => table(['Token', 'Value', 'Use'], list.map(([n, v, u]) => [`\`${n}\``, `\`${v}\``, u]));
  return {
    defaultModeNote: () => (T.defaultMode === 'night'
      ? `- **Night** is ${T.name}'s home mode: the palette was drawn for it first. Start a new install in Night (\`NDS.mode.set('night')\`) unless the person has already chosen, and keep Day for daylight and print.`
      : '- **Day** is the default.'),
    modesTable: () => table(['Mode', 'Name', 'When', 'Automatic switch'], F.modes.map((m) => [`\`${m.id}\``, `${m.name} · ${m.native}`, m.when, m.auto])),
    colorTable: (_, prefix) => table(['Token', ...modeHead, 'Use'], Object.keys(T.color).filter((n) => !prefix || prefix.split(',').some((p) => n.startsWith(p))).map((n) => [`\`${n}\``, ...MODES.map((m) => show(n, m)), T.color[n].usage])),
    primitivesTable: () => table(['Ramp', ...['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'].map(String)], Object.entries(T.primitives).filter(([, s]) => Object.keys(s).length >= 8).map(([r, s]) => [r, ...['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'].map((k) => (s[k] ? sw(s[k]) : ''))])),
    otherPrimitives: () => Object.entries(T.primitives).filter(([, s]) => Object.keys(s).length < 8).map(([r, s]) => `- **${r}**: ${Object.entries(s).map(([k, v]) => `${k} ${sw(v)}`).join(', ')}`).join('\n'),
    // A theme names where its colours came from: Sanzo Wada plates (`wada`) or its own named sources (`sources`).
    sourceList: () => (T.wada || []).map((w) => `- **Plate ${w.plate}**: ${w.colors.map(([n, h]) => `${n} ${sw(h)}`).join(', ')}`)
      .concat((T.sources || []).map((w) => `- **${w.name}**: ${w.colors.map(([n, h]) => `${n} ${sw(h)}`).join(', ')}`)).join('\n'),
    keyColourNote: () => (T.wada ? 'the Wada key colour' : 'the theme\'s key colour'),
    themeCount: () => ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][allThemes.length - 1] || String(allThemes.length),
    contrastTable: () => table(['Mode', 'Foreground', 'Ground', 'Ratio', 'Needs', 'Result'], check.rows.map((r) => [r.mode, `\`${r.fg}\``, `\`${r.bg}\``, r.ratio.toFixed(2), String(r.min), r.ratio >= r.min ? 'pass' : '**fail**'])),
    contrastSummary: () => F.modes.map((m) => { const rows = check.rows.filter((r) => r.mode === m.id); const low = rows.reduce((a, r) => (r.ratio / r.min < a.ratio / a.min ? r : a), rows[0]); return `- **${m.name}**: ${rows.length} pairs, ${rows.filter((r) => r.ratio < r.min).length} below target. Tightest: \`${low.fg}\` on \`${low.bg}\` at ${low.ratio.toFixed(2)}:1 (needs ${low.min}).`; }).join('\n'),
    typeTable: () => table(['Style', 'Family', 'Size / line', 'Weight', 'Tracking', 'Use'], T.type.groups.flatMap((g) => g.styles.map((s) => [`\`.${s.name}\``, `\`${s.family || g.family}\``, `${s.fontSize} / ${s.lineHeight}`, String(s.fontWeight), s.letterSpacing || '0', s.usage]))),
    familyTable: () => table(['Key', 'CSS variable', 'Stack'], Object.entries(T.type.families).map(([k, v]) => [k, `\`--font-${k}\``, `\`${v}\``])),
    spacingTable: () => famTable(F.spacing),
    sizeTable: () => famTable(F.size),
    iconSizeTable: () => famTable(fams.icon),
    radiusTable: () => famTable(T.radius),
    borderTable: () => famTable(T.border),
    durationTable: () => famTable(T.duration),
    easingTable: () => famTable(T.easing),
    hapticTable: () => famTable(T.haptic),
    layoutTable: () => famTable(F.layout),
    zTable: () => famTable(F.zIndex),
    opacityTable: () => famTable(F.opacity),
    materialTable: () => famTable(F.material),
    spatialTable: () => famTable(F.spatial),
    shadowTable: () => table(['Token', 'Day', 'Night', 'Bright', 'Use'], Object.entries(T.shadow).map(([n, v]) => [`\`${n}\``, `\`${v.day}\``, `\`${v.night}\``, `\`${v.bright}\``, v.usage])),
    iconList: () => Object.entries(iconCategories).map(([cat, names]) => `- **${cat}** (${names.length}): ${names.map((n) => `\`${n}\``).join(', ')}`).join('\n'),
    iconCount: () => String(Object.keys(icons).length),
    illiconList: () => table(['Name', 'Meaning'], Object.entries(illicons).map(([n, d]) => [`\`${n}\``, d.label])),
    illustrationList: () => table(['Name', 'Use'], Object.entries(illustrations).map(([n, d]) => [`\`${n}\``, d.label])),
    componentList: () => GROUP_ORDER.map((g) => { const items = components.filter((c) => c.meta.group === g); return items.length ? `- **${g}**: ${items.map((c) => c.name).join(', ')}` : ''; }).filter(Boolean).join('\n'),
    componentCount: () => String(components.length),
    chartTable: () => table(['Series', ...modeHead], [1, 2, 3, 4, 5].map((i) => [`\`nds-chart-${i}\``, ...MODES.map((m) => show(`nds-chart-${i}`, m))])),
    logoAssetNote: () => `The Nirmal mark for ${T.name}: a ${T.logo.tileRx}px-radius tile with the theme's motif and the N. \`mark-day.svg\` sits on light grounds, \`mark-night.svg\` on dark ones, \`mark-bright.svg\` in sunlight. \`lockup-*\` adds the outlined wordmark; \`favicon.svg\` enlarges the accent mark for 16px; \`app-icon.svg\` is the 1024px store icon. Never recolour, outline, rotate or place the mark on the pattern.\n`,
    iconAssetNote: () => `${Object.keys(icons).length} line icons on a 24px grid, ${T.iconStroke.width}px stroke, ${T.iconStroke.linecap} caps. These files are drawn in ink \`${toHex(val.day['nds-text'])}\` for Day grounds. In code use \`<i data-nds-icon="name"></i>\` or the sprite in \`dist/${T.id}/icons/sprite.svg\`; both inherit \`currentColor\`.\n`,
    assetCounts: () => Object.entries(assets).map(([g, f]) => `${g} ${Object.keys(f).length}`).join(', '),
  };
}
