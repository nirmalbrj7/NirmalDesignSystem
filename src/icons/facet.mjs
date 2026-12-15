// Facet: redraws a stroke icon with straight, blade-cut edges.
// Curves become short straight cuts, circles become octagons, tiny dots become
// solid diamonds and rounded rectangles get chamfered corners. A theme can run
// the shared icon set through it to get a cut-geometry version of every glyph.

const fmt = (n) => { const v = Math.round(n * 100) / 100; return Object.is(v, -0) ? '0' : String(v); };
const pts = (list) => list.map(([x, y], i) => `${i ? 'L' : 'M'}${fmt(x)} ${fmt(y)}`).join('');

// A solid diamond for dots, an octagon for rings.
export const diamond = (x, y, s = 1.9, cls = '') => `<path${cls ? ` class="${cls}"` : ''} fill="currentColor" stroke="none" d="${pts([[x, y - s], [x + s, y], [x, y + s], [x - s, y]])}Z"/>`;
export const octagon = (x, y, rx, ry = rx, extra = '') => {
  const k = 1.04, v = [];
  for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; v.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); }
  return `<path${extra} d="${pts(v)}Z"/>`;
};
export const hexagon = (x, y, r, extra = '') => {
  const v = [];
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 3; v.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  return `<path${extra} d="${pts(v)}Z"/>`;
};
export const chamferRect = (x, y, w, h, c, extra = '') => {
  c = Math.min(c, w / 2, h / 2);
  return `<path${extra} d="${pts([[x + c, y], [x + w - c, y], [x + w, y + c], [x + w, y + h - c], [x + w - c, y + h], [x + c, y + h], [x, y + h - c], [x, y + c]])}Z"/>`;
};

/* ---------- path flattening ---------- */
function tokenize(d) { return d.match(/[MmLlHhVvCcSsQqTtAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) || []; }

function arcPoints(x1, y1, rx, ry, phi, fa, fs, x2, y2) {
  // SVG arc endpoint → centre parameterisation (SVG 1.1, F.6.5)
  if (rx === 0 || ry === 0) return [[x2, y2]];
  rx = Math.abs(rx); ry = Math.abs(ry);
  const cp = Math.cos(phi), sp = Math.sin(phi);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const x1p = cp * dx + sp * dy, y1p = -sp * dx + cp * dy;
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
  const sign = fa === fs ? -1 : 1;
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const co = sign * Math.sqrt(Math.max(0, num / (rx * rx * y1p * y1p + ry * ry * x1p * x1p)));
  const cxp = (co * rx * y1p) / ry, cyp = (-co * ry * x1p) / rx;
  const cx = cp * cxp - sp * cyp + (x1 + x2) / 2, cy = sp * cxp + cp * cyp + (y1 + y2) / 2;
  const ang = (ux, uy, vx, vy) => { const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy); return a; };
  const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
  const r = Math.max(rx, ry);
  const n = r <= 1.6 ? 1 : Math.max(1, Math.round(Math.abs(dt) / (Math.PI / 4)));
  const out = [];
  for (let i = 1; i <= n; i++) {
    const t = t1 + (dt * i) / n;
    out.push(i === n ? [x2, y2] : [cx + rx * Math.cos(t) * cp - ry * Math.sin(t) * sp, cy + rx * Math.cos(t) * sp + ry * Math.sin(t) * cp]);
  }
  return out;
}
function bezierPoints(p0, p1, p2, p3) {
  const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) + Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) + Math.hypot(p3[0] - p2[0], p3[1] - p2[1]);
  const chord = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]);
  if (len - chord < 0.15) return [p3];
  const n = Math.max(2, Math.min(4, Math.round(len / 4.5)));
  const out = [];
  for (let i = 1; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push(i === n ? p3 : [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
  }
  return out;
}

export function facetPath(d) {
  const tk = tokenize(d); let i = 0, cmd = '';
  let x = 0, y = 0, sx = 0, sy = 0, lc = null, lq = null;
  const subs = []; let cur = null;
  const num = () => parseFloat(tk[i++]);
  const push = (p) => { cur.pts.push(p); x = p[0]; y = p[1]; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    const ox = rel ? x : 0, oy = rel ? y : 0;
    if (C === 'Z') { if (cur) cur.closed = true; x = sx; y = sy; lc = lq = null; continue; }
    if (C === 'M') { const p = [num() + ox, num() + oy]; cur = { pts: [p], closed: false }; subs.push(cur); x = sx = p[0]; y = sy = p[1]; cmd = rel ? 'l' : 'L'; lc = lq = null; continue; }
    if (C === 'L') { push([num() + ox, num() + oy]); lc = lq = null; continue; }
    if (C === 'H') { push([num() + ox, y]); lc = lq = null; continue; }
    if (C === 'V') { push([x, num() + oy]); lc = lq = null; continue; }
    if (C === 'C' || C === 'S') {
      const c1 = C === 'C' ? [num() + ox, num() + oy] : (lc ? [2 * x - lc[0], 2 * y - lc[1]] : [x, y]);
      const c2 = [num() + ox, num() + oy], e = [num() + ox, num() + oy];
      bezierPoints([x, y], c1, c2, e).forEach(push); lc = c2; lq = null; continue;
    }
    if (C === 'Q' || C === 'T') {
      const q = C === 'Q' ? [num() + ox, num() + oy] : (lq ? [2 * x - lq[0], 2 * y - lq[1]] : [x, y]);
      const e = [num() + ox, num() + oy];
      const c1 = [x + (2 / 3) * (q[0] - x), y + (2 / 3) * (q[1] - y)], c2 = [e[0] + (2 / 3) * (q[0] - e[0]), e[1] + (2 / 3) * (q[1] - e[1])];
      bezierPoints([x, y], c1, c2, e).forEach(push); lq = q; lc = null; continue;
    }
    if (C === 'A') {
      const rx = num(), ry = num(), phi = (num() * Math.PI) / 180, fa = num(), fs = num(), e = [num() + ox, num() + oy];
      arcPoints(x, y, rx, ry, phi, fa, fs, e[0], e[1]).forEach(push); lc = lq = null; continue;
    }
    i++; // unknown token: skip
  }
  return subs.map((s) => {
    // a sub-path that is a single near-zero stroke (a dot like "M12 17v1") becomes a diamond
    if (!s.closed && s.pts.length === 2 && Math.hypot(s.pts[1][0] - s.pts[0][0], s.pts[1][1] - s.pts[0][1]) <= 1.01) return { dot: [(s.pts[0][0] + s.pts[1][0]) / 2, (s.pts[0][1] + s.pts[1][1]) / 2] };
    return { d: pts(s.pts) + (s.closed ? 'Z' : '') };
  });
}

const attrs = (s) => Object.fromEntries([...s.matchAll(/([a-zA-Z-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const keep = (a) => Object.entries(a).filter(([k]) => !['d', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'width', 'height'].includes(k)).map(([k, v]) => ` ${k}="${v}"`).join('');

// facet(svgBody) → svgBody with every shape cut to straight edges.
export function facet(body) {
  return body.replace(/<(path|circle|ellipse|rect)\b([^>]*)\/>/g, (m, tag, rest) => {
    const a = attrs(rest), extra = keep(a);
    if (tag === 'circle') {
      const x = +a.cx, y = +a.cy, r = +a.r;
      if (r <= 1.25) return diamond(x, y, r <= 0.6 ? 1.4 : 1.9, a.class || '');
      return octagon(x, y, r, r, extra);
    }
    if (tag === 'ellipse') return octagon(+a.cx, +a.cy, +a.rx, +a.ry, extra);
    if (tag === 'rect') {
      const rx = +(a.rx || 0);
      if (!rx) return m;
      return chamferRect(+a.x, +a.y, +a.width, +a.height, Math.min(rx * 1.25, 2.6), extra);
    }
    const parts = facetPath(a.d);
    const lines = parts.filter((p) => p.d).map((p) => p.d).join('');
    const dots = parts.filter((p) => p.dot).map((p) => diamond(p.dot[0], p.dot[1], 1.5)).join('');
    return (lines ? `<path${extra} d="${lines}"/>` : '') + dots;
  });
}
