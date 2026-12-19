// Shared helpers for the Nirmal Design System build. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
export const readJSON = (p) => JSON.parse(read(p));
export function write(p, text) {
  const abs = path.isAbsolute(p) ? p : path.join(ROOT, p);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, text);
}
export function rmrf(p) { fs.rmSync(path.join(ROOT, p), { recursive: true, force: true }); }

/* ---------- colour ---------- */
export function parseColor(c) {
  c = String(c).trim();
  let m = /^#([0-9a-f]{3,8})$/i.exec(c);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = h.split('').map((x) => x + x).join('');
    const n = (i) => parseInt(h.slice(i, i + 2), 16) / 255;
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 };
  }
  m = /^rgba?\(([^)]+)\)$/i.exec(c);
  if (m) {
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: p[0] / 255, g: p[1] / 255, b: p[2] / 255, a: p[3] ?? 1 };
  }
  throw new Error('Unparseable colour ' + c);
}
const lin = (u) => (u <= 0.04045 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4);
export function over(fg, bg) {
  const f = parseColor(fg), b = parseColor(bg);
  const a = f.a;
  return { r: f.r * a + b.r * (1 - a), g: f.g * a + b.g * (1 - a), b: f.b * a + b.b * (1 - a), a: 1 };
}
export function luminance(c) {
  const k = typeof c === 'string' ? parseColor(c) : c;
  return 0.2126 * lin(k.r) + 0.7152 * lin(k.g) + 0.0722 * lin(k.b);
}
export function contrast(a, b) {
  const ground = typeof b === 'string' ? parseColor(b) : b;
  const fg = typeof a === 'string' && parseColor(a).a < 1 ? over(a, toHex(ground)) : a;
  const la = luminance(fg), lb = luminance(ground);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
export function toHex(c) {
  const k = typeof c === 'string' ? parseColor(c) : c;
  return '#' + [k.r, k.g, k.b].map((x) => Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}

/* ---------- theme resolution ---------- */
export function makeResolver(theme) {
  const prim = theme.primitives;
  const isRef = (v) => typeof v === 'string' && /^[a-z]+\.\d+$/.test(v);
  const refName = (v) => 'nds-' + v.replace('.', '-');
  const resolve = (v) => {
    if (!isRef(v)) return v;
    const [ramp, step] = v.split('.');
    const out = prim[ramp]?.[step];
    if (!out) throw new Error(`${theme.id}: unknown primitive ${v}`);
    return out;
  };
  return { isRef, refName, resolve };
}

/* ---------- markdown component sources ---------- */
// A component group file holds sections: "## Name", a meta comment, prose, then fences:
// ```html preview  -> the live preview markup
// ```css           -> component styles (bundled)
// Other fences stay in the README.
export function parseComponents(text, file) {
  const out = [];
  const parts = text.split(/^## +([A-Za-z][A-Za-z0-9]*)\s*$/m);
  for (let i = 1; i < parts.length; i += 2) {
    const name = parts[i];
    let body = parts[i + 1];
    const meta = {};
    body = body.replace(/<!--\s*meta:(.*?)-->\s*/s, (_, m) => {
      for (const [, k, v1, v2] of m.matchAll(/(\w+)=(?:"([^"]*)"|(\S+))/g)) meta[k] = v1 ?? v2;
      return '';
    });
    let preview = '', css = '';
    body = body.replace(/^```html preview\n([\s\S]*?)^```\s*$/gm, (_, code) => { preview += code; return '{{preview}}'; });
    body = body.replace(/^```css\n([\s\S]*?)^```\s*$/gm, (_, code) => { css += code; return ''; });
    const readme = body.replace(/\{\{preview\}\}\n?/g, '').replace(/\n{3,}/g, '\n\n').trim();
    if (!preview) throw new Error(`${file}: component ${name} has no preview`);
    out.push({ name, meta, readme, preview: preview.trim(), css: css.trim(), file });
  }
  return out;
}

/* ---------- tiny template engine for docs ---------- */
// {{ path.to.value }} reads ctx; {{ gen:name }} calls gens[name](ctx); {{ gen:name arg }} passes arg.
export function render(tpl, ctx, gens) {
  return tpl.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (all, expr) => {
    if (expr.startsWith('gen:')) {
      const [name, ...args] = expr.slice(4).split(/\s+/);
      if (!gens[name]) throw new Error('Unknown generator ' + name);
      return gens[name](ctx, ...args);
    }
    const v = expr.split('.').reduce((o, k) => (o == null ? o : o[k]), ctx);
    if (v == null) throw new Error('Missing template value ' + expr);
    return String(v);
  });
}

// Theme prose file: "@@ key" headings split blocks.
export function parseBlocks(text) {
  const out = {};
  const parts = text.split(/^@@ +([\w-]+)\s*$/m);
  for (let i = 1; i < parts.length; i += 2) out[parts[i]] = parts[i + 1].trim();
  return out;
}

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const table = (head, rows) =>
  `| ${head.join(' | ')} |\n| ${head.map(() => '---').join(' | ')} |\n` + rows.map((r) => `| ${r.join(' | ')} |`).join('\n');
