#!/usr/bin/env node
// Contrast test for every theme and mode. Text pairs need 4.5:1 (7:1 in Bright),
// non-text marks (control borders, focus ring, chart series, primary fill) need 3:1.
//   node scripts/check-contrast.mjs [theme...]
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJSON, makeResolver, contrast, over, toHex } from './lib.mjs';

const GROUNDS = ['nds-bg', 'nds-bg-subtle', 'nds-surface', 'nds-surface-raised'];
export const TEXT_PAIRS = [
  ['nds-text', [...GROUNDS, 'nds-surface-sunken']],
  ['nds-text-muted', GROUNDS],
  ['nds-link', ['nds-bg', 'nds-surface']],
  ['nds-text-inverse', ['nds-surface-inverse']],
  ['nds-on-primary', ['nds-primary', 'nds-primary-hover', 'nds-primary-active']],
  ['nds-on-primary-subtle', ['nds-primary-subtle']],
  ['nds-on-accent', ['nds-accent', 'nds-accent-hover']],
  ['nds-on-accent-subtle', ['nds-accent-subtle']],
  ['nds-on-highlight', ['nds-highlight']],
  ...['success', 'warning', 'danger', 'info'].flatMap((s) => [
    [`nds-on-${s}`, [`nds-${s}`]],
    [`nds-${s}-text`, [`nds-${s}-subtle`, 'nds-surface', 'nds-bg']],
  ]),
];
export const MARK_PAIRS = [
  ['nds-border', ['nds-bg', 'nds-surface']],
  ['nds-border-strong', ['nds-bg', 'nds-surface']],
  ['nds-focus', ['nds-bg', 'nds-surface', 'nds-surface-raised']],
  ['nds-primary', ['nds-surface', 'nds-bg']],
  ['nds-accent', ['nds-surface']],
  ['nds-anchor', ['nds-surface']],
  ...[1, 2, 3, 4, 5].map((i) => [`nds-chart-${i}`, ["nds-surface", "nds-bg"]]),
];

export function checkTheme(T, val) {
  const rows = [];
  const exceptions = T.contrastExceptions || {};
  for (const [mode, v] of Object.entries(val)) {
    const textMin = mode === 'bright' ? 7 : 4.5;
    for (const [kind, pairs, min] of [['text', TEXT_PAIRS, textMin], ['mark', MARK_PAIRS, 3]]) {
      for (const [fg, bgs] of pairs) {
        if (!(fg in v)) continue;
        for (const bg of bgs) {
          if (!(bg in v)) continue;
          const ratio = contrast(v[fg], v[bg]);
          const key = `${mode}:${fg}:${bg}`;
          rows.push({ mode, kind, fg, bg, ratio, min: exceptions[key] ?? min, note: exceptions[key] ? 'documented exception' : '' });
        }
      }
    }
  }
  // Heatmap numbers sit on up to 48% of series 1 over the surface (HEAT in src/js/charts.js).
  for (const [mode, v] of Object.entries(val)) {
    const min = mode === 'bright' ? 7 : 4.5;
    const ratio = contrast(v['nds-text'], over(toHex(v['nds-chart-1']) + '7A', v['nds-surface']));
    rows.push({ mode, kind: 'text', fg: 'nds-text', bg: 'heatmap step 5', ratio, min, note: '' });
  }
  return { rows, failures: rows.filter((r) => r.ratio < r.min) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const F = readJSON('src/foundations.json');
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(ROOT, 'src/themes')).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''));
  let failed = 0;
  for (const id of ids) {
    const T = readJSON(`src/themes/${id}.json`);
    const R = makeResolver(T);
    const val = {};
    for (const m of F.modes) { val[m.id] = {}; for (const n of Object.keys(T.color)) val[m.id][n] = R.resolve(T.color[n][m.id]); }
    const { rows, failures } = checkTheme(T, val);
    console.log(`${id}: ${rows.length} pairs, ${failures.length} failures`);
    for (const f of failures) console.log(`  FAIL ${f.mode} ${f.fg} on ${f.bg}: ${f.ratio.toFixed(2)} < ${f.min}`);
    failed += failures.length;
  }
  process.exit(failed ? 1 : 0);
}
