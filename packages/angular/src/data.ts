import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterRenderEffect, booleanAttribute, computed, inject, input } from '@angular/core';
import { drawChart, onModeChange, type ChartSeries, type ChartType } from '@nirmal/design-system-core';
import { NdsIcon, useTrusted } from './icon.js';

/** Bar, horizontal bar, line, stacked, funnel, range and heatmap charts in the theme's chart colours, with a legend, tooltip and data table. */
@Component({
  selector: 'nds-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display: contents' },
  template: `<figure #fig class="nds-chart" [attr.data-nds-chart]="type()"><figcaption><span class="nds-label">{{ caption() }}</span>@if (sub()) {<span class="nds-caption nds-text-muted">{{ sub() }}</span>}</figcaption></figure>`,
})
export class NdsChart {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly type = input<ChartType>('bar');
  readonly labels = input.required<string[]>();
  readonly series = input.required<ChartSeries[]>();
  /** Appended to values in tooltips and the table, for example " m" or "%". */
  readonly unit = input('');
  /** For stack: every row is a whole, shown to 100%. */
  readonly percent = input(false, { transform: booleanAttribute });
  /** Words for missing or withheld values. Default "No data". */
  readonly empty = input<string>();
  /** The chart's title; it also names the chart for screen readers. */
  readonly caption = input.required<string>();
  readonly sub = input<string>();
  constructor() {
    const fig = () => this.el.nativeElement.querySelector('figure') as HTMLElement | null;
    const draw = () => { const f = fig(); if (f) drawChart(f, { type: this.type(), labels: this.labels(), series: this.series(), unit: this.unit(), percent: this.percent(), empty: this.empty() }); };
    afterRenderEffect(() => draw());
    const off = onModeChange(() => setTimeout(draw, 30));
    inject(DestroyRef).onDestroy(off);
  }
}

/** One headline number with its label and change. */
@Component({
  selector: '[ndsStat]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-stat' },
  template: `<p class="nds-stat__label">{{ label() }}</p>
    <p class="nds-stat__value">{{ value() }}@if (unit()) {<span class="nds-stat__unit">{{ unit() }}</span>}</p>
    @if (delta()) {<p class="nds-stat__delta" [class.is-up]="good()" [class.is-down]="!good()"><svg [ndsIcon]="trend() === 'up' ? 'trend-up' : 'trend-down'" [size]="'sm'"></svg>{{ delta() }}</p>}
    @if (spark(); as s) {<span class="nds-stat__spark" aria-hidden="true" [innerHTML]="sparkHtml()"></span>}`,
})
export class NdsStat {
  private t = useTrusted();
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly unit = input<string>();
  /** The change since the last period, in words: "32% more than November". */
  readonly delta = input<string>();
  readonly trend = input<'up' | 'down'>('up');
  /** Whether the change is good news (green) or bad news (red). */
  readonly good = input(true, { transform: booleanAttribute });
  /** Values for a sparkline: shape only. */
  readonly spark = input<number[]>();
  protected sparkHtml = computed(() => this.t.spark(this.spark() ?? []));
}
