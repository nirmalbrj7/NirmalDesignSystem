// Nirmal Design System — the behaviour layer (window.NDS). Components are CSS classes plus
// data attributes; this script draws icons and art, wires keyboard behaviour, and runs modes,
// haptics, toasts and charts. Every component card names its classes and attributes.

export type Mode = 'day' | 'night' | 'evening' | 'bright';
export type ModeChoice = Mode | 'auto';
export type HapticName = 'select' | 'tap' | 'confirm' | 'success' | 'warning' | 'error' | 'anchor';
export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface FollowOptions {
  /** Switch to Evening at sunset and Night after 21:00. Remembered per device. */
  time?: boolean;
  /** Local sunset hour, 0-23. Default 18. */
  sunset?: number;
  /** Use the ambient light sensor where the browser allows it: above 10,000 lux selects Bright. */
  light?: boolean;
}

export interface ModeApi {
  list: Mode[];
  /** Current mode of the root element, or of target. */
  get(target?: Element): Mode;
  /** Set a mode or 'auto'. Stores the choice unless persist is false. Fires nds:modechange. */
  set(mode: ModeChoice, options?: FollowOptions & { persist?: boolean; target?: Element }): ModeChoice;
  /** The mode auto would pick now. */
  resolve(options?: FollowOptions & { now?: Date; lux?: number }): Mode;
  follow(options?: FollowOptions): void;
  unfollow(): void;
  /** Re-apply the stored choice. Call early, before first paint, to avoid a flash. */
  restore(): ModeChoice | null;
}

export interface ToastOptions {
  title: string;
  body?: string;
  tone?: Tone;
  /** One action label, for example "Undo". */
  action?: string;
  onAction?: () => void;
  /** Milliseconds before it leaves. Default 5000. Paused while hovered or focused. */
  duration?: number;
}

export interface ChartSeries {
  name: string;
  /** null means unknown or withheld: a gap in the chart, and the `empty` words in text. */
  values: (number | null)[];
  /** Grey for context instead of the series' own colour. */
  muted?: boolean;
}
export interface ChartOptions {
  type?: 'bar' | 'hbar' | 'line' | 'stack' | 'funnel' | 'range' | 'heatmap';
  labels?: string[];
  series?: ChartSeries[];
  /** Appended to values in tooltips and the table, for example " m" or "%". */
  unit?: string;
  /** For stack: every row is a whole, shown to 100%. */
  percent?: boolean;
  /** Words for missing values. Default "No data". */
  empty?: string;
  /** Writes every value, for example as money. */
  format?: (value: number | null) => string;
}

export interface ThemeInfo {
  id: 'ichimatsu' | 'fuji' | 'asanoha' | 'homura' | string;
  name: string;
  kanji: string;
  title: string;
  logo: { tileRx: number; marks: string; n: string; sun: string };
}

export interface NDSApi {
  version: string;
  theme?: ThemeInfo;
  /** Set true before the script loads to skip automatic init on DOMContentLoaded. */
  manual?: boolean;
  /** Draw icons, logos, illicons, illustrations and charts, and wire behaviour inside scope. Safe to call again on new content. */
  init(scope?: ParentNode): ParentNode;
  /** Inline SVG markup for an icon, inheriting currentColor. */
  icon(name: string, className?: string, label?: string): string;
  icons: string[];
  illicon(name: string): string;
  illustration(name: string): string;
  mode: ModeApi;
  /** Play a named haptic pattern from the theme tokens (--nds-haptic-*). Returns false where unsupported or turned off. */
  haptic(name: HapticName): boolean;
  haptics: { enabled: boolean; pattern(name: HapticName): number[] | null };
  toast(options: ToastOptions | string): { close(): void; el: HTMLElement };
  chart(figure: HTMLElement, options?: ChartOptions): void;
  /** Names of the illicons, for galleries. */
  readonly illiconNames: string[];
  /** Names of the spot illustrations, for galleries. */
  readonly illustrationNames: string[];
  /** Redraw logos after `NDS.theme` changes (used when swapping themes at runtime). */
  refresh(scope?: ParentNode): void;
  /** One sun pulse on an element: the success moment. */
  pulse(el: Element): void;
  /** Read a token's current value, for example NDS.token('nds-primary'). */
  token(name: string, el?: Element): string;
}

declare global { interface Window { NDS: NDSApi; } }
