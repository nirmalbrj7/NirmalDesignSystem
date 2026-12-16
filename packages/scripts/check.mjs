// Checks the React, Vue and Angular packages: same markup for the same fixture, valid
// ARIA, labelled controls, resolvable id references, and classes that exist in the CSS.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { fixtures, data } from './fixtures.mjs';
import { parse, walk, a11yText } from './html.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const problems = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);

// ---- render -------------------------------------------------------------
async function renderReact() {
  const R = await import('@nirmal/design-system-react');
  const { createElement: h } = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  return Object.fromEntries(fixtures.map((f) => [f.name, renderToStaticMarkup(f.react(R, h))]));
}
async function renderVue() {
  const V = await import('@nirmal/design-system-vue');
  const { h, createSSRApp } = await import('vue');
  const { renderToString } = await import('vue/server-renderer');
  const out = {};
  for (const f of fixtures) out[f.name] = await renderToString(createSSRApp({ render: () => f.vue(V, h) }));
  return out;
}
async function renderAngular() {
  await import('@angular/compiler');
  const { Component, provideZonelessChangeDetection } = await import('@angular/core');
  const { bootstrapApplication } = await import('@angular/platform-browser');
  const { renderApplication } = await import('@angular/platform-server');
  const NG = await import('@nirmal/design-system-angular');
  const imports = Object.values(NG).filter((v) => typeof v === 'function' && v.ɵcmp || v?.ɵdir);
  const template = fixtures.map((f) => `<section data-fx="${f.name}">${f.ng}</section>`).join('');
  const App = Component({ selector: 'x-app', standalone: true, imports, template })(class { constructor() { Object.assign(this, data); } });
  const html = await renderApplication((ctx) => bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] }, ctx), { document: '<html><body><x-app></x-app></body></html>', url: '/' });
  const out = {};
  for (const f of fixtures) {
    const m = html.match(new RegExp(`<section data-fx="${f.name}"[^>]*>([\\s\\S]*?)</section>`));
    out[f.name] = m ? m[1] : '';
  }
  return out;
}

// ---- normalise ----------------------------------------------------------
const ID_ATTRS = ['id', 'for', 'aria-labelledby', 'aria-describedby', 'aria-controls', 'popovertarget', 'list', 'aria-activedescendant', 'aria-owns', 'aria-errormessage'];
const KEEP = (k) => k === 'class' || k === 'role' || k.startsWith('aria-') || ['type', 'tabindex', 'href', 'hidden', 'disabled', 'checked', 'name', 'popover', 'colspan', 'scope'].includes(k);
function signature(root) {
  const out = [];
  const visit = (n) => {
    for (const c of n.children) {
      if (c.text != null) { const t = c.text.replace(/\s+/g, ' ').trim(); if (t) out.push(`"${t}"`); continue; }
      const transparent = c.tag.startsWith('nds-') && /display:\s*contents/.test(c.attrs.style || '');
      if (!transparent) {
        const tag = c.tag.startsWith('nds-') || c.tag.startsWith('x-') ? '*' : c.tag;
        const attrs = Object.entries(c.attrs).filter(([k]) => KEEP(k)).map(([k, v]) => {
          if (k === 'class') v = v.split(/\s+/).filter(Boolean).sort().join(' ');
          if (ID_ATTRS.includes(k)) v = v.split(/\s+/).filter(Boolean).map(() => '#').join(' ');
          if (k === 'tabindex' || k === 'colspan') v = String(+v);
          if (['hidden', 'disabled', 'checked'].includes(k)) v = '';
          return [k, v];
        }).filter(([k, v]) => !(k === 'class' && !v)).sort(([a], [b]) => a.localeCompare(b));
        out.push(`<${tag}${attrs.map(([k, v]) => ` ${k}="${v}"`).join('')}>`);
      }
      visit(c);
      if (!transparent) out.push('</>');
    }
  };
  visit(root);
  return out;
}
// A custom element host (tag "*") may stand where the other framework draws a plain element.
const tokEq = (x, y) => x === y || (x != null && y != null && x.startsWith('<') && y.startsWith('<') && (x.startsWith('<* ') || y.startsWith('<* ')) && x.replace(/^<\S+/, '') === y.replace(/^<\S+/, ''));
function firstDiff(a, b) { for (let i = 0; i < Math.max(a.length, b.length); i++) if (!tokEq(a[i], b[i])) return i; return -1; }

// ---- accessibility ------------------------------------------------------
const ROLES = new Set('alert alertdialog application article banner button cell checkbox columnheader combobox complementary contentinfo definition dialog directory document feed figure form grid gridcell group heading img link list listbox listitem log main marquee math menu menubar menuitem menuitemcheckbox menuitemradio meter navigation none note option presentation progressbar radio radiogroup region row rowgroup rowheader scrollbar search searchbox separator slider spinbutton status switch tab table tablist tabpanel term textbox timer toolbar tooltip tree treegrid treeitem'.split(' '));
const ARIA = new Set('activedescendant atomic autocomplete busy checked colcount colindex colspan controls current describedby description details disabled errormessage expanded flowto haspopup hidden invalid keyshortcuts label labelledby level live modal multiline multiselectable orientation owns placeholder posinset pressed readonly relevant required roledescription rowcount rowindex rowspan selected setsize sort valuemax valuemin valuenow valuetext'.split(' '));
const NAMED_ROLES = new Set(['button', 'link', 'checkbox', 'radio', 'switch', 'tab', 'menuitem', 'menuitemcheckbox', 'slider', 'progressbar', 'img', 'region', 'navigation', 'toolbar', 'tablist', 'menu', 'radiogroup', 'dialog', 'textbox', 'searchbox', 'combobox']);
function a11y(where, root) {
  const els = [...walk(root)];
  const ids = new Map();
  for (const e of els) if (e.attrs.id) { if (ids.has(e.attrs.id)) fail(where, `duplicate id "${e.attrs.id}"`); ids.set(e.attrs.id, e); }
  const labelText = (e) => {
    if (e.attrs['aria-label']) return e.attrs['aria-label'];
    if (e.attrs['aria-labelledby']) return e.attrs['aria-labelledby'].split(/\s+/).map((i) => ids.get(i) ? a11yText(ids.get(i)) : '').join(' ');
    return '';
  };
  for (const e of els) {
    const tag = e.tag, role = e.attrs.role;
    for (const k of Object.keys(e.attrs)) if (k.startsWith('aria-') && !ARIA.has(k.slice(5))) fail(where, `unknown attribute ${k} on <${tag}>`);
    if (role && !role.split(/\s+/).every((r) => ROLES.has(r))) fail(where, `unknown role "${role}" on <${tag}>`);
    for (const k of ['for', 'aria-labelledby', 'aria-describedby', 'aria-controls', 'popovertarget']) {
      if (e.attrs[k] == null) continue;
      for (const id of e.attrs[k].split(/\s+/).filter(Boolean)) if (!ids.has(id)) fail(where, `${k}="${id}" on <${tag}> points at no element`);
      if (!e.attrs[k].trim()) fail(where, `empty ${k} on <${tag}>`);
    }
    if (+e.attrs.tabindex > 0) fail(where, `positive tabindex on <${tag}>`);
    if (e.attrs['aria-hidden'] === 'true' && ['button', 'a', 'input', 'select', 'textarea'].includes(tag)) fail(where, `focusable <${tag}> is aria-hidden`);
    // controls need a name
    const isField = (tag === 'input' && !['hidden', 'submit', 'button', 'reset'].includes(e.attrs.type)) || tag === 'select' || tag === 'textarea';
    if (isField) {
      let wrapped = false; for (let p = e.parent; p; p = p.parent) if (p.tag === 'label') wrapped = true;
      const byFor = e.attrs.id && els.some((l) => l.tag === 'label' && l.attrs.for === e.attrs.id);
      if (!wrapped && !byFor && !labelText(e).trim() && !e.attrs.title) fail(where, `<${tag}${e.attrs.type ? ' type=' + e.attrs.type : ''}> has no label`);
    }
    const named = tag === 'button' || (tag === 'a' && e.attrs.href != null) || (role && NAMED_ROLES.has(role));
    if (named && !isField && !(labelText(e) || a11yText(e)).trim() && !e.attrs.title) {
      const exempt = (role === 'img' && e.attrs['aria-hidden'] === 'true') || (tag === 'a' && e.attrs['aria-disabled'] === 'true' && labelText(e));
      if (!exempt) fail(where, `<${tag}${role ? ' role=' + role : ''}> has no accessible name`);
    }
    if (tag === 'img' && e.attrs.alt == null) fail(where, `<img> has no alt`);
    if (tag === 'svg' && e.attrs['aria-hidden'] !== 'true' && !e.attrs.role && !e.attrs['aria-label']) fail(where, `<svg> is neither hidden nor labelled`);
    if (tag === 'svg' && e.attrs.focusable === 'true') fail(where, `<svg> is focusable`);
    if (role === 'progressbar' && e.attrs['aria-valuenow'] != null && e.attrs['aria-valuemax'] == null) fail(where, 'progressbar without aria-valuemax');
    if (tag === 'dialog' && !e.attrs['aria-labelledby'] && !e.attrs['aria-label']) fail(where, 'dialog without a name');
  }
}

// ---- CSS ----------------------------------------------------------------
const cssPath = path.join(repo, 'dist/nds.css');
const css = existsSync(cssPath) ? readFileSync(cssPath, 'utf8') : '';
const distDir = path.join(repo, 'dist');
const themeCss = (existsSync(distDir) ? (await import('node:fs')).readdirSync(distDir, { withFileTypes: true }) : []).filter((d) => d.isDirectory()).map((d) => d.name).map((t) => path.join(repo, `dist/${t}/${t}.css`)).filter(existsSync).map((p) => readFileSync(p, 'utf8')).join('\n');
const allCss = css + themeCss;
// Classes that the documentation's own markup uses as hooks count too (nds-tabs, is-error).
const docsMarkup = existsSync(path.join(repo, 'src/components')) ? (await import('node:fs')).readdirSync(path.join(repo, 'src/components')).filter((f) => f.endsWith('.md')).map((f) => readFileSync(path.join(repo, 'src/components', f), 'utf8')).join('\n') : '';
const docsClasses = new Set([...docsMarkup.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
function classesExist(where, root) {
  for (const e of walk(root)) for (const c of (e.attrs.class || '').split(/\s+/).filter(Boolean)) {
    if (!c.startsWith('nds-') && !c.startsWith('is-')) continue;
    const esc = c.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
    if (!docsClasses.has(c) && !new RegExp(`\\.${esc}(?![\\w-])`).test(allCss)) fail(where, `class "${c}" is not in the CSS`);
  }
}

// ---- run ----------------------------------------------------------------
const [react, vue, ng] = await Promise.all([renderReact(), renderVue(), renderAngular()]);
let same = 0;
for (const f of fixtures) {
  const trees = { react: parse(react[f.name]), vue: parse(vue[f.name]), angular: parse(ng[f.name]) };
  if (!ng[f.name]) fail(`${f.name} angular`, 'rendered nothing');
  for (const [fw, t] of Object.entries(trees)) { a11y(`${f.name} ${fw}`, t); classesExist(`${f.name} ${fw}`, t); }
  const ref = signature(trees.react);
  let ok = true;
  for (const fw of ['vue', 'angular']) {
    const s = signature(trees[fw]); const i = firstDiff(ref, s);
    if (i >= 0) { ok = false; fail(`${f.name} ${fw}`, `markup differs from React at token ${i}: react ${ref.slice(Math.max(0, i - 2), i + 3).join('')} | ${fw} ${s.slice(Math.max(0, i - 2), i + 3).join('')}`); }
  }
  if (ok) same++;
}
if (!css) fail('css', 'dist/nds.css is missing: run npm run build in the repo root first');
else {
  if (!/prefers-reduced-motion/.test(allCss)) fail('css', 'no prefers-reduced-motion rules');
  if (!/forced-colors/.test(allCss)) fail('css', 'no forced-colors rules');
}
if (process.argv.includes('--dump')) { const n = process.argv[process.argv.indexOf('--dump') + 1]; console.log({ react: react[n], vue: vue[n], angular: ng[n] }); }
console.log(`${fixtures.length} fixtures, ${same} render the same markup in React, Vue and Angular`);
if (problems.length) { console.log(problems.join('\n')); console.log(`${problems.length} problems`); process.exit(1); }
console.log('No problems found');
