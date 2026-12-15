#!/usr/bin/env node
// Outlines the Nirmal wordmark for each theme from its display face, so logo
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
  // A static single-weight family (an empty axes string) is asked for by name alone.
  const axes = W.axes ?? `wght@${weight}`;
  const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, '+')}${axes ? ':' + axes : ''}&text=${encodeURIComponent(text)}`;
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
  const glyphs = font.stringToGlyphs(text);
  const advance = (g, i) => g.advanceWidth + (glyphs[i + 1] ? font.getKerningValue(g, glyphs[i + 1]) + tracking * upm : 0);
  // lay the glyphs on a baseline at y = 0, then move the ink box to the origin, so
  // lowercase ascenders and capitals alike sit inside the viewBox
  const all = new opentype.Path();
  const parts = [];
  let x = 0;
  glyphs.forEach((g, i) => { const p = g.getPath(x, 0, upm); all.extend(p); parts.push(p.toPathData(1)); x += advance(g, i); });
  const bb = all.getBoundingBox();
  const paths = `<path transform="translate(${(-bb.x1).toFixed(1)} ${(-bb.y1).toFixed(1)})" d="${parts.join('')}"/>`;
  const out = { text, family, weight, stretch: face.stretch, source: 'Google Fonts, SIL Open Font License', paths, width: Math.round(bb.x2 - bb.x1), unitsHeight: Math.round(bb.y2 - bb.y1) };
  write(`src/logos/${id}.wordmark.json`, JSON.stringify(out, null, 2) + '\n');
  console.log(`${id}: ${family} ${weight} at ${face.stretch}% → ${out.width}×${out.unitsHeight}`);
}
