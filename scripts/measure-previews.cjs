#!/usr/bin/env node
// Measures each component preview in the built playground at the Design System card width
// for every theme and writes src/components/heights.json ({theme: {component: px}}), which the build
// uses for each card's @dsCard height.
//   node scripts/build.mjs && node scripts/measure-previews.cjs
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const WIDTH = 640; // the preview column of a Design System component card
(async () => {
  const browser = await chromium.launch();
  const themes = fs.readdirSync(path.join(ROOT, 'src/themes')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort();
  const all = {};
  for (const theme of themes) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.goto('file://' + path.join(ROOT, 'site/index.html') + '?mode=day&theme=' + theme);
  await page.waitForTimeout(2500);
  const heights = await page.evaluate((w) => {
    const out = {};
    document.querySelectorAll('.pg-card').forEach((card) => {
      const prev = card.querySelector('.nds-preview');
      prev.style.width = w + 'px'; prev.style.padding = '16px'; prev.style.boxSizing = 'border-box';
      let bottom = 0; const top = prev.getBoundingClientRect().top;
      prev.querySelectorAll('*').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width && r.height && getComputedStyle(el).position !== 'fixed') bottom = Math.max(bottom, r.bottom - top);
      });
      out[card.id.replace('c-', '')] = Math.max(80, Math.ceil((Math.max(bottom, prev.scrollHeight) + 16) / 8) * 8);
    });
    return out;
  }, WIDTH);
  await page.close();
  all[theme] = heights;
  console.log(theme + ': ' + Object.entries(heights).map(([k, v]) => `${k} ${v}`).join(', '));
  }
  await browser.close();
  fs.writeFileSync(path.join(ROOT, 'src/components/heights.json'), JSON.stringify(all, null, 2) + '\n');
})();
