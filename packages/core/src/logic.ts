// Pure helpers for the stateful components: pagination ranges, roving focus and the calendar.

/** Pages to show: first, last, current and its neighbours, with 'gap' where pages are skipped. */
export function pageItems(page: number, count: number, siblings = 1): Array<number | 'gap'> {
  const set = new Set<number>([1, count]);
  for (let p = page - siblings; p <= page + siblings; p++) if (p >= 1 && p <= count) set.add(p);
  const sorted = [...set].sort((a, b) => a - b);
  const out: Array<number | 'gap'> = [];
  sorted.forEach((p, i) => {
    if (i && p - sorted[i - 1] === 2) out.push(p - 1);
    else if (i && p - sorted[i - 1] > 2) out.push('gap');
    out.push(p);
  });
  return out;
}

/** Index to move to for a roving-focus key press, or null when the key is not a move. */
export function rovingIndex(key: string, index: number, count: number, opts: { vertical?: boolean; homeEnd?: boolean } = {}): number | null {
  const next = key === 'ArrowRight' || (opts.vertical !== false && key === 'ArrowDown');
  const prev = key === 'ArrowLeft' || (opts.vertical !== false && key === 'ArrowUp');
  if (next) return (index + 1) % count;
  if (prev) return (index - 1 + count) % count;
  if (opts.homeEnd && key === 'Home') return 0;
  if (opts.homeEnd && key === 'End') return count - 1;
  return null;
}

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_SHORT = MONTHS.map((m) => m.slice(0, 3));
export const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function isoDate(d: Date): string { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
export function parseIso(s: string): Date { return new Date(s + 'T00:00:00'); }
/** "15 Dec 2026", the house date format. */
export function formatDate(d: Date): string { return d.getDate() + ' ' + MONTHS_SHORT[d.getMonth()] + ' ' + d.getFullYear(); }

export interface CalendarDay { iso: string; day: number; label: string; }
export interface CalendarMonth { title: string; weekdays: string[]; blanks: number; days: CalendarDay[]; }
/** One month laid out for the calendar grid. */
export function calendarMonth(year: number, month: number, weekStart = 0): CalendarMonth {
  const first = new Date(year, month, 1);
  const count = new Date(year, month + 1, 0).getDate();
  const days: CalendarDay[] = [];
  for (let d = 1; d <= count; d++) { const dt = new Date(year, month, d); days.push({ iso: isoDate(dt), day: d, label: formatDate(dt) }); }
  return { title: MONTHS[month] + ' ' + year, weekdays: WEEKDAYS.map((_, i) => WEEKDAYS[(i + weekStart) % 7]), blanks: (first.getDay() - weekStart + 7) % 7, days };
}
/** The ISO date a calendar arrow key moves to, or null. */
export function calendarStep(iso: string, key: string): string | null {
  const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
  if (!(key in map)) return null;
  const d = parseIso(iso); d.setDate(d.getDate() + map[key]); return isoDate(d);
}

let seq = 0;
/** A page-unique id, for frameworks without their own id hook. */
export function nextId(prefix = 'nds'): string { return `${prefix}-${++seq}`; }

/** Reads a typed date ("15 Dec 2026", "2026-12-15", "Dec 15 2026") as an ISO date, or null. */
export function parseDateInput(text: string): string | null {
  const t = text.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return isNaN(parseIso(t).getTime()) ? null : t;
  const m = /^(\d{1,2})\s+([A-Za-z]{3,})\.?\s+(\d{4})$/.exec(t);
  if (m) {
    const mi = MONTHS.findIndex((n) => n.toLowerCase().startsWith(m[2].slice(0, 3).toLowerCase()));
    if (mi >= 0) { const d = new Date(+m[3], mi, +m[1]); if (d.getMonth() === mi) return isoDate(d); }
    return null;
  }
  const d = new Date(t);
  return t && !isNaN(d.getTime()) ? isoDate(d) : null;
}

/** Initials for an avatar: the first letters of the first two words. */
export function initials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase();
}

export const toneIcon = (tone: string): string => ({ success: 'success', warning: 'warning', danger: 'error' } as Record<string, string>)[tone] || 'info';
export const waypointIcon = (state?: string): string | null => ({ done: 'check', live: 'volume', locked: 'lock' } as Record<string, string>)[state || ''] || null;

/** Steps through a set and wraps at both ends: wrapIndex(-1, 5) is 4. */
export function wrapIndex(i: number, n: number): number { return n ? ((i % n) + n) % n : 0; }

/** Copies text to the clipboard. Resolves false where the browser refuses. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* fall through */ }
  if (typeof document === 'undefined') return false;
  const t = document.createElement('textarea');
  t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
  document.body.appendChild(t); t.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  t.remove();
  return ok;
}
