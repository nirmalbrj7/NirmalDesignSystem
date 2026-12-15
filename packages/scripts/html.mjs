// A small HTML tokenizer and tree builder, enough for server-rendered component markup.
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' };
const unent = (s) => s.replace(/&(#\d+|#x[0-9a-f]+|\w+);/gi, (m, e) => ENT[e] ?? (e[0] === '#' ? String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : m));

export function parse(html) {
  const root = { tag: '#root', attrs: {}, children: [], parent: null };
  let cur = root;
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const tag = m[1].toLowerCase();
      let n = cur; while (n && n.tag !== tag) n = n.parent;
      if (n && n.parent) cur = n.parent;
    } else if (m[2]) {
      const tag = m[2].toLowerCase(), attrs = {};
      const ar = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g; let a;
      while ((a = ar.exec(m[3]))) attrs[a[1].toLowerCase()] = unent(a[2] ?? a[3] ?? a[4] ?? '');
      const el = { tag, attrs, children: [], parent: cur };
      cur.children.push(el);
      if (!m[4] && !VOID.has(tag)) cur = el;
    } else if (m[5] != null) {
      const t = unent(m[5]);
      if (t.trim()) cur.children.push({ text: t, parent: cur });
    }
  }
  return root;
}
export function* walk(node) { for (const c of node.children || []) { if (c.tag) { yield c; yield* walk(c); } } }
export function text(node) { if (node.text != null) return node.text; return (node.children || []).map(text).join(''); }
/** Text that a screen reader would read: skips aria-hidden and hidden subtrees. */
export function a11yText(node) {
  if (node.text != null) return node.text;
  if (node.attrs && (node.attrs['aria-hidden'] === 'true' || 'hidden' in node.attrs)) return '';
  if (node.tag === 'svg') return node.attrs['aria-label'] || '';
  return (node.children || []).map(a11yText).join(' ');
}
