#!/usr/bin/env node
// Outlines the "NIRMAL" wordmark for each theme from its display face, so logo
// files never depend on an installed font.
//   node scripts/outline-wordmark.mjs            every theme
//   node scripts/outline-wordmark.mjs ichimatsu  one theme
// Writes src/logos/<theme>.wordmark.json: { text, family, weight, stretch, paths, width, unitsHeight }.
// Fonts come from Google Fonts (SIL Open Font License) as static TrueType instances.
import fs from 'node:fs';
import path from 'node:path';
import opentype from 'opentype.js';
import { ROOT, readJSON, write } from './lib.mjs';

const STRETCH = { 'ultra-condensed': 50, 'extra-condensed': 62.5, condensed: 75, 'semi-condensed': 87.5, normal: 100, 'semi-expanded': 112.5, expanded: 125 };
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(ROOT, 'src/themes')).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''));

for (const id of ids) {
  const T = readJSON(`src/themes/${id}.json`);
  const W = T.logo.wordmark || {};
  const text = W.text || 'NIRMAL';
  const family = W.family || T.type.families.display.split(',')[0].replace(/"/g, '').trim();
  const weight = W.weight || 800;
  const stretch = parseFloat(W.stretch || T.type.displayStretch || '100');
  const tracking = W.tracking ?? 0.02; // em

  // Ask for the requested weight; the API answers with one face per named width it has.
  const axes = W.axes || `wght@${weight}`;
  const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, '+')}:${axes}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(cssUrl, { headers: { 'User-Agent': 'Mozilla/4.0' } })).text();
  const faces = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map((m) => ({
    stretch: STRETCH[(m[1].match(/font-stretch:\s*([\w-]+)/) || [])[1] || 'normal'] ?? 100,
    url: (m[1].match(/url\(([^)]+)\)/) || [])[1],
  })).filter((f) => f.url);
  if (!faces.length) throw new Error(`${id}: no font faces for ${family} (${cssUrl})`);
  const face = faces.sort((a, b) => Math.abs(a.stretch - stretch) - Math.abs(b.stretch - stretch))[0];
  const buf = await (await fetch(face.url)).arrayBuffer();
  const font = opentype.parse(buf);

  const upm = font.unitsPerEm;
  const cap = font.tables.os2.sCapHeight || font.charToGlyph('H').getBoundingBox().y2;
  const glyphs = font.stringToGlyphs(text);
  let x = 0;
  const parts = [];
  glyphs.forEach((g, i) => {
    parts.push(g.getPath(x, cap, upm).toPathData(1));
    x += g.advanceWidth + (glyphs[i + 1] ? font.getKerningValue(g, glyphs[i + 1]) : 0) + (glyphs[i + 1] ? tracking * upm : 0);
  });
  // tight horizontal bounds
  const all = new opentype.Path();
  x = 0;
  glyphs.forEach((g, i) => {
    all.extend(g.getPath(x, cap, upm));
    x += g.advanceWidth + (glyphs[i + 1] ? font.getKerningValue(g, glyphs[i + 1]) + tracking * upm : 0);
  });
  const bb = all.getBoundingBox();
  const dx = -bb.x1;
  const paths = `<path transform="translate(${dx.toFixed(1)} 0)" d="${parts.join('')}"/>`;
  const out = { text, family, weight, stretch: face.stretch, source: 'Google Fonts, SIL Open Font License', paths, width: Math.round(bb.x2 - bb.x1), unitsHeight: Math.round(cap) };
  write(`src/logos/${id}.wordmark.json`, JSON.stringify(out, null, 2) + '\n');
  console.log(`${id}: ${family} ${weight} at ${face.stretch}% → ${out.width}×${out.unitsHeight}`);
}
