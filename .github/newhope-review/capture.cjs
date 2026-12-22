// Before and after screenshots of the NewHope theme, plus an axe-core audit per mode.
// Runs on GitHub Actions (see .github/workflows/newhope-review.yml); removed before merge.
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');

const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'docs/screenshots/newhope-resilience');
const SITES = { before: '/tmp/before/site/index.html', after: path.join(ROOT, 'site/index.html') };
const MODES = ['day', 'night', 'evening', 'bright'];
const CARDS = ['c-Banner', 'c-Badge', 'c-SeverityScale', 'c-Button', 'c-Stat', 'c-MapPanel'];

(async () => {
  const browser = await chromium.launch();
  const report = { before: {}, after: {} };
  for (const [variant, file] of Object.entries(SITES)) {
    const dir = path.join(OUT, variant);
    fs.mkdirSync(dir, { recursive: true });
    for (const mode of MODES) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.goto('file://' + file + '?theme=newhope&mode=' + mode);
      await page.waitForTimeout(3000);
      await page.screenshot({ path: path.join(dir, `${mode}-01-hero.jpg`), type: 'jpeg', quality: 85 });
      let i = 2;
      for (const id of CARDS) {
        const card = page.locator('#' + id);
        if (await card.count()) {
          await card.scrollIntoViewIfNeeded();
          await page.waitForTimeout(300);
          await card.screenshot({ path: path.join(dir, `${mode}-${String(i).padStart(2, '0')}-${id.slice(2).toLowerCase()}.jpg`), type: 'jpeg', quality: 85 });
        }
        i++;
      }
      if (mode === 'day' || mode === 'night') {
        // Keyboard focus on the primary button, to show the focus ring.
        const btn = page.locator('#c-Button .nds-btn--primary').first();
        if (await btn.count()) {
          await btn.scrollIntoViewIfNeeded();
          await page.keyboard.press('Tab');
          await btn.focus();
          await page.waitForTimeout(200);
          await page.locator('#c-Button').screenshot({ path: path.join(dir, `${mode}-20-focus.jpg`), type: 'jpeg', quality: 85 });
        }
      }
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      report[variant][mode] = axe.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help, targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')) }));
      await ctx.close();
    }
    const pctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    const phone = await pctx.newPage();
    await phone.goto('file://' + file + '?theme=newhope&mode=day');
    await phone.waitForTimeout(3000);
    await phone.screenshot({ path: path.join(dir, 'phone-day-hero.jpg'), type: 'jpeg', quality: 80 });
    await pctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'axe-report.json'), JSON.stringify(report, null, 2) + '\n');
  const lines = ['# axe-core audit, NewHope (WCAG 2.0 to 2.2 A and AA rules)', '', '| Mode | Before: rules failed (nodes) | After: rules failed (nodes) |', '| --- | --- | --- |'];
  const sum = (vs) => vs.length ? vs.map((v) => `${v.id} (${v.nodes})`).join(', ') : 'none';
  for (const mode of MODES) lines.push(`| ${mode} | ${sum(report.before[mode] || [])} | ${sum(report.after[mode] || [])} |`);
  fs.writeFileSync(path.join(OUT, 'axe-report.md'), lines.join('\n') + '\n');
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
