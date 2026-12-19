'use client';
import * as React from 'react';
import { cx, drawChart, onModeChange, sparkMarkup, type ChartSeries, type ChartType } from '@nirmal/design-system-core';
import { Icon } from './icon.js';

export interface ChartProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  type?: ChartType;
  labels: string[];
  series: ChartSeries[];
  /** Appended to values in tooltips and the table, for example " m" or "%". */
  unit?: string;
  /** For stack: every row is a whole, shown to 100%. */
  percent?: boolean;
  /** Words for missing or withheld values. Default "No data". */
  empty?: string;
  /** The chart's title; it also names the chart for screen readers. */
  caption: React.ReactNode;
  sub?: React.ReactNode;
}
/** Bar, horizontal bar, line, stacked, funnel, range and heatmap charts in the theme's chart colours, with a legend, tooltip and data table. */
export function Chart({ type = 'bar', labels, series, unit = '', percent = false, empty, caption, sub, className, ...rest }: ChartProps) {
  const ref = React.useRef<HTMLElement>(null);
  const data = JSON.stringify({ type, labels, series, unit, percent, empty });
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const draw = () => drawChart(el, JSON.parse(data));
    draw();
    return onModeChange(() => setTimeout(draw, 30));
  }, [data]);
  return (
    <figure {...rest} ref={ref} className={cx('nds-chart', className)} data-nds-chart={type}>
      <figcaption><span className="nds-label">{caption}</span>{sub && <span className="nds-caption nds-text-muted">{sub}</span>}</figcaption>
    </figure>
  );
}

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: React.ReactNode;
  unit?: string;
  /** The change since the last period, in words: "32% more than November". */
  delta?: React.ReactNode;
  /** Arrow direction of the change. */
  trend?: 'up' | 'down';
  /** Whether the change is good news (green) or bad news (red). Default good. */
  good?: boolean;
  /** Values for a sparkline: shape only. */
  spark?: number[];
}
/** One headline number with its label and change. */
export function Stat({ label, value, unit, delta, trend = 'up', good = true, spark, className, ...rest }: StatProps) {
  return (
    <div {...rest} className={cx('nds-stat', className)}>
      <p className="nds-stat__label">{label}</p>
      <p className="nds-stat__value">{value}{unit && <span className="nds-stat__unit">{unit}</span>}</p>
      {delta && <p className={cx('nds-stat__delta', good ? 'is-up' : 'is-down')}><Icon name={trend === 'up' ? 'trend-up' : 'trend-down'} size="sm" />{delta}</p>}
      {spark && <span className="nds-stat__spark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sparkMarkup(spark) }} />}
    </div>
  );
}
