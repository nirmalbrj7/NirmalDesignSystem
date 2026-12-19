import { defineComponent, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue';
import { drawChart, onModeChange, sparkMarkup, type ChartSeries, type ChartType } from '@nirmal/design-system-core';
import { iconNode } from './icon.js';

/** Bar, horizontal bar, line, stacked, funnel, range and heatmap charts in the theme's chart colours, with a legend, tooltip and data table. */
export const Chart = defineComponent({
  name: 'NdsChart',
  props: {
    type: { type: String as PropType<ChartType>, default: 'bar' },
    labels: { type: Array as PropType<string[]>, required: true },
    series: { type: Array as PropType<ChartSeries[]>, required: true },
    unit: { type: String, default: '' },
    /** For stack: every row is a whole, shown to 100%. */ percent: Boolean,
    /** Words for missing or withheld values. Default "No data". */ empty: String,
    /** The chart's title; it also names the chart for screen readers. */ caption: { type: String, required: true },
    sub: String,
  },
  setup(props) {
    const el = ref<HTMLElement | null>(null);
    let off: (() => void) | undefined;
    const draw = () => { if (el.value) drawChart(el.value, { type: props.type, labels: props.labels, series: props.series, unit: props.unit, percent: props.percent, empty: props.empty }); };
    onMounted(() => { draw(); off = onModeChange(() => setTimeout(draw, 30)); });
    onBeforeUnmount(() => off?.());
    watch(() => [props.type, props.labels, props.series, props.unit, props.percent, props.empty], draw, { deep: true });
    return () => (
      <figure ref={el} class="nds-chart" data-nds-chart={props.type}>
        <figcaption><span class="nds-label">{props.caption}</span>{props.sub && <span class="nds-caption nds-text-muted">{props.sub}</span>}</figcaption>
      </figure>
    );
  },
});

/** One headline number with its label and change. */
export const Stat = defineComponent({
  name: 'NdsStat',
  props: {
    label: { type: String, required: true }, value: { type: [String, Number], required: true }, unit: String,
    /** The change in words: "32% more than November". */ delta: String,
    trend: { type: String as PropType<'up' | 'down'>, default: 'up' },
    /** Whether the change is good news. */ good: { type: Boolean, default: true },
    /** Values for a sparkline: shape only. */ spark: Array as PropType<number[]>,
  },
  setup(props) {
    return () => (
      <div class="nds-stat">
        <p class="nds-stat__label">{props.label}</p>
        <p class="nds-stat__value">{props.value}{props.unit && <span class="nds-stat__unit">{props.unit}</span>}</p>
        {props.delta && <p class={['nds-stat__delta', props.good ? 'is-up' : 'is-down']}>{iconNode(props.trend === 'up' ? 'trend-up' : 'trend-down', 'sm')}{props.delta}</p>}
        {props.spark && <span class="nds-stat__spark" aria-hidden="true" innerHTML={sparkMarkup(props.spark)} />}
      </div>
    );
  },
});
