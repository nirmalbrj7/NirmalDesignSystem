// Temporary: axe-core audit of the built playground in every theme and mode. Removed before merge.
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');
const ROOT = path.resolve(__dirname, '../..');
const THEMES = ['asanoha', 'fuji', 'homura', 'ichimatsu', 'newhope'];
const MODES = ['day', 'night', 'evening', 'bright'];
(async () => {
  const browser = await chromium.launch();
  const lines = ['# axe-core audit of the playground (WCAG 2.0 to 2.2 A and AA rules)', '', '| Theme | Mode | Rules failed (nodes) |', '| --- | --- | --- |'];
  const all = {};
  for (const theme of THEMES) for (const mode of MODES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('file://' + path.join(ROOT, 'site/index.html') + `?theme=${theme}&mode=${mode}`);
    await page.waitForTimeout(2500);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    all[`${theme}:${mode}`] = r.violations.map((v) => ({ id: v.id, nodes: v.nodes.length, targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')) }));
    lines.push(`| ${theme} | ${mode} | ${r.violations.length ? r.violations.map((v) => `${v.id} (${v.nodes.length})`).join(', ') : 'none'} |`);
    await ctx.close();
  }
  fs.mkdirSync(path.join(ROOT, 'docs/a11y'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'docs/a11y/axe-report.md'), lines.join('\n') + '\n');
  fs.writeFileSync(path.join(ROOT, 'docs/a11y/axe-report.json'), JSON.stringify(all, null, 2) + '\n');
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
