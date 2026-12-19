// Bridges to the behaviour layer (window.NDS, loaded by a theme's <theme>.js) with fallbacks,
// so components work in plain browsers, during server rendering and in tests.
import { ICONS } from './icons.js';

export type Mode = 'day' | 'night' | 'evening' | 'bright';
export type ModeChoice = Mode | 'auto';
export type HapticName = 'select' | 'tap' | 'confirm' | 'success' | 'warning' | 'error' | 'anchor';
export interface ToastOptions { title: string; body?: string; tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info'; action?: string; onAction?: () => void; duration?: number; }
/** A null value is unknown or withheld: a gap in the chart. `muted` paints the series grey, as context. */
export interface ChartSeries { name: string; values: (number | null)[]; muted?: boolean; }
export type ChartType = 'bar' | 'hbar' | 'line' | 'stack' | 'funnel' | 'range' | 'heatmap';
export interface ChartOptions {
  type?: ChartType; labels?: string[]; series?: ChartSeries[]; unit?: string;
  /** For stack: every row is a whole, shown to 100%. */ percent?: boolean;
  /** Words for missing values. Default "No data". */ empty?: string;
}

interface ThemeInfo { id?: string; logo?: { tile?: string; tileRx: number; marks: string; n: string; sun: string }; icons?: Record<string, string>; }
interface NDSLike {
  manual?: boolean; theme?: ThemeInfo;
  mode?: { set(m: ModeChoice, o?: Record<string, unknown>): ModeChoice; get(t?: Element): Mode; restore(): ModeChoice | null };
  haptic?(n: HapticName): boolean;
  toast?(o: ToastOptions): { close(): void; el: HTMLElement };
  chart?(el: HTMLElement, o?: ChartOptions): void;
  illicon?(n: string): string; illustration?(n: string): string;
}

const hasDom = () => typeof window !== 'undefined' && typeof document !== 'undefined';
export const MODES: Mode[] = ['day', 'night', 'evening', 'bright'];

/** The behaviour layer if a theme script has loaded it. */
export function getNDS(): NDSLike | undefined { return hasDom() ? (window as unknown as { NDS?: NDSLike }).NDS : undefined; }

/**
 * Stop nds.js from wiring the page itself: the framework components own their DOM. Runs on import,
 * so import a framework package before (or instead of putting) a theme's <script> in the page.
 */
export function useManualInit(): void {
  if (!hasDom()) return;
  const w = window as unknown as { NDS?: NDSLike };
  w.NDS = w.NDS || {};
  w.NDS.manual = true;
}
useManualInit();

/* ---------- icons ---------- */
export const iconNames = Object.keys(ICONS);
/** The SVG body of an icon: the active theme's drawing where it has one, the shared drawing otherwise. */
export function iconBody(name: string): string { return getNDS()?.theme?.icons?.[name] ?? ICONS[name] ?? ''; }

/* ---------- modes ---------- */
const store = {
  get(k: string) { try { return hasDom() ? localStorage.getItem(k) : null; } catch { return null; } },
  set(k: string, v: string) { try { if (hasDom()) localStorage.setItem(k, v); } catch { /* private mode */ } },
};
export function storedMode(): ModeChoice | null { return (store.get('nds-mode') as ModeChoice | null); }
export function getMode(): Mode { return hasDom() ? ((document.documentElement.getAttribute('data-theme') as Mode) || 'day') : 'day'; }
export function setMode(choice: ModeChoice): ModeChoice {
  const nds = getNDS();
  if (nds?.mode) return nds.mode.set(choice);
  if (!hasDom()) return choice;
  const root = document.documentElement;
  const mm = (q: string) => !!window.matchMedia && window.matchMedia(q).matches;
  const mode: Mode = choice !== 'auto' ? choice
    : mm('(prefers-contrast: more)') || mm('(forced-colors: active)') ? 'bright' : mm('(prefers-color-scheme: dark)') ? 'night' : 'day';
  root.setAttribute('data-theme', mode);
  store.set('nds-mode', choice);
  root.dispatchEvent(new CustomEvent('nds:modechange', { bubbles: true, detail: { mode, choice } }));
  return choice;
}
/** Listen for mode changes from any source. Returns a function that stops listening. */
export function onModeChange(cb: (detail: { mode: Mode; choice: ModeChoice }) => void): () => void {
  if (!hasDom()) return () => {};
  const fn = (e: Event) => cb((e as CustomEvent).detail);
  document.addEventListener('nds:modechange', fn);
  return () => document.removeEventListener('nds:modechange', fn);
}

/* ---------- haptics, toasts, charts ---------- */
export function haptic(name?: HapticName | null): boolean {
  if (!name || !hasDom()) return false;
  const nds = getNDS();
  if (nds?.haptic) return nds.haptic(name);
  if (store.get('nds-haptics') === '0' || !navigator.vibrate) return false;
  const v = getComputedStyle(document.documentElement).getPropertyValue('--nds-haptic-' + name).trim();
  return v ? navigator.vibrate(v.split(/\s+/).map(Number)) : false;
}
/** Show a toast through the behaviour layer. Returns null where it is not loaded (server rendering). */
export function toast(options: ToastOptions | string) {
  const nds = getNDS();
  const o = typeof options === 'string' ? { title: options } : options;
  return nds?.toast ? nds.toast(o) : null;
}
export function drawChart(el: HTMLElement, options: ChartOptions): void { getNDS()?.chart?.(el, options); }

/* ---------- token-painted art ---------- */
const esc = (s: string) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
/** Inner markup of the theme's logo, drawn from NDS.theme.logo. Empty until a theme script has loaded. */
export function logoMarkup(size = 40, lockup = false): string {
  const logo = getNDS()?.theme?.logo;
  if (!logo) return '';
  const sunR = size < 24 ? 6 : 4.5;
  return '<svg viewBox="0 0 64 64" aria-hidden="true">' + (logo.tile || `<rect class="tile" width="64" height="64" rx="${logo.tileRx}"/>`) + logo.marks + logo.n +
    logo.sun.replace('{sunR}', String(sunR)) + '</svg>' + (lockup ? '<span class="nds-logo__word" aria-hidden="true">Nirmal</span>' : '');
}
const relabel = (svg: string, label?: string) => (label ? svg.replace(/aria-label="[^"]*"/, `aria-label="${esc(label)}"`) : svg);
export function illiconMarkup(name: string, label?: string): string { return relabel(getNDS()?.illicon?.(name) ?? '', label); }
export function illustrationMarkup(name: string, label?: string): string { return relabel(getNDS()?.illustration?.(name) ?? '', label); }

/** A sparkline's SVG, for Stat. Shape only: hidden from assistive technology by the Stat. */
export function sparkMarkup(values: number[]): string {
  if (!values || values.length < 2) return '';
  const W = 200, H = 36, min = Math.min(...values), max = Math.max(...values), rng = max - min || 1;
  const pts = values.map((v, i) => [i / (values.length - 1) * (W - 8) + 4, H - 4 - (v - min) / rng * (H - 8)]);
  const last = pts[pts.length - 1];
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('')}" vector-effect="non-scaling-stroke"/><circle cx="${last[0]}" cy="${last[1]}" r="4"/></svg>`;
}
