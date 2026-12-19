/** The Nirmal charts on their own. Load charts.css and the theme's --nds-* tokens with it. */
export type ChartType = 'bar' | 'hbar' | 'line' | 'stack' | 'funnel' | 'range' | 'heatmap';
export interface ChartSeries {
  name: string;
  /** null means unknown or withheld. It is drawn as a gap and written as the `empty` text. */
  values: (number | null)[];
  /** Paints the series in the grey for context instead of its own colour. */
  muted?: boolean;
}
export interface ChartOptions {
  type?: ChartType;
  labels?: string[];
  series?: ChartSeries[];
  /** Appended to values, for example " m" or "%". Ignored when `format` is given. */
  unit?: string;
  /** For stack: every row is a whole, shown to 100%. */
  percent?: boolean;
  /** Words for missing values and for a chart without data. Default "No data". */
  empty?: string;
  /** Writes every value, for example as money. */
  format?: (value: number | null) => string;
}
export declare function drawChart(figure: HTMLElement, options?: ChartOptions): void;
export declare function sparkMarkup(values: number[]): string;
export declare function setChartStyle(style: {
  marker?: 'circle' | 'diamond';
  bar?: 'round' | 'blade';
  fill?: 'solid' | 'gradient';
  area?: boolean;
  rowColors?: boolean;
}): void;
