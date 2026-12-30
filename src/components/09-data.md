# Data

## Chart
<!-- meta: group="Data" height=1240 -->
Bar, horizontal bar, line, stacked, funnel, range and heatmap charts drawn as inline SVG from data attributes, painted with the theme's validated chart tokens so they follow every mode. Charts include a hover tooltip and a table view; multi-series charts use a legend where needed. Legends wrap long names without hiding series and the heatmap scale keeps its five swatches together. Pointer tooltips wrap long labels and values within the chart width; the data table remains the keyboard-accessible way to read exact values. Long table headers wrap; when columns overflow, a visible scroll hint and named keyboard-focusable region make them reachable without scrolling the whole page. A table stays open and retains focus and horizontal position (clamped to its new width) during a chart resize.

**Pick the form first**: change over time is a line; comparing categories is bars (horizontal when labels are long or the list is ranked); a single headline number is a Stat, not a chart. Never use two y-axes: draw two charts. For programmes and cases:

| `data-nds-chart` | Use it for | Series |
| --- | --- | --- |
| `stack` | Parts of a whole, one bar per row. Add `data-percent` to compare shares | One per part, at most five and "Other" |
| `funnel` | Ordered steps that each keep part of the one before | One; the share of the first step is written out |
| `range` | Spread, such as shortest, median and longest wait | Exactly three: low, middle, high |
| `heatmap` | Amounts in a grid, such as district by phase | One per row; `data-labels` are the columns |

**Missing and withheld values** are `null`, never 0. They are drawn as a gap and written with the words in `data-empty`, for example "Hidden: small group".

**Colour**: series take `nds-chart-1` to `nds-chart-5` in fixed order and keep their colour when filters change. A sixth series folds into "Other" (`nds-chart-other`). Status colours never stand in for series. `"muted": true` paints a series grey when it is only context. A heatmap uses series 1 in five steps that keep its numbers readable. Labels, values and legends use text tokens, never the series colour.

**Marks**: 2px lines, 8px markers, bars with 4px rounded data ends anchored to the baseline, a 2px surface gap between adjacent bars, recessive gridlines (`nds-chart-grid`) and axis labels in `nds-text-muted`.

**Consumer provides**: `<figure class="nds-chart" data-nds-chart="bar|hbar|line|stack|funnel|range|heatmap">` with `data-labels` (JSON array), `data-series` (JSON array of `{name, values}`), optional `data-unit`, and a `<figcaption>` title. Call `NDS.chart(el, options)` to render from script instead.

```html preview
<figure class="nds-chart" data-nds-chart="line" data-unit=" walks" data-labels='["Jul","Aug","Sep","Oct","Nov","Dec"]' data-series='[{"name":"Phone","values":[120,180,210,260,240,318]},{"name":"Headset","values":[20,34,52,61,88,104]}]'>
  <figcaption><span class="nds-label">Completed walks per month</span><span class="nds-caption nds-text-muted">Patan pilot, 2026</span></figcaption>
</figure>
<div class="nds-grid" style="--nds-grid-columns-sm: 2; --nds-grid-columns-md: 2; --nds-grid-columns-lg: 2;">
  <figure class="nds-chart" data-nds-chart="bar" data-unit=" m" data-labels='["Patan","Bhaktapur","Kirtipur","Halifax"]' data-series='[{"name":"Geospatial","values":[0.8,1.1,2.6,1.4]},{"name":"Image target","values":[0.4,0.3,0.9,0.5]}]'>
    <figcaption><span class="nds-label">Median anchor error by method</span></figcaption>
  </figure>
  <figure class="nds-chart" data-nds-chart="hbar" data-unit="%" data-labels='["Felt present","Wanted more stories","Got lost","Felt unsafe"]' data-series='[{"name":"Participants","values":[82,64,18,6]}]'>
    <figcaption><span class="nds-label">Post-walk survey, n = 48</span></figcaption>
  </figure>
  <figure class="nds-chart" data-nds-chart="funnel" data-labels='["Registered","Assessed","Approved","Under construction","Completed"]' data-series='[{"name":"Homes","values":[240,198,151,96,62]}]'>
    <figcaption><span class="nds-label">How far homes have come</span></figcaption>
  </figure>
  <figure class="nds-chart" data-nds-chart="range" data-unit=" d" data-labels='["Assessment","Design","Household choice"]' data-series='[{"name":"Shortest","values":[2,5,1]},{"name":"Median","values":[6,14,4]},{"name":"Longest","values":[19,41,12]}]'>
    <figcaption><span class="nds-label">Days to a decision</span></figcaption>
  </figure>
  <figure class="nds-chart" data-nds-chart="stack" data-percent data-labels='["Older people","Disability","No flag"]' data-series='[{"name":"Completed","values":[12,6,44]},{"name":"Under way","values":[20,11,61]},{"name":"Waiting","values":[9,8,30],"muted":true}]'>
    <figcaption><span class="nds-label">Progress by household group</span></figcaption>
  </figure>
  <figure class="nds-chart" data-nds-chart="heatmap" data-empty="Hidden: small group" data-labels='["Intake","Design","Build","Done"]' data-series='[{"name":"Gorkha","values":[12,8,21,9]},{"name":"Dhading","values":[4,15,6,2]},{"name":"Rasuwa","values":[null,null,null,null]}]'>
    <figcaption><span class="nds-label">Homes by district and phase</span></figcaption>
  </figure>
</div>
```

```css
.nds-chart { margin: 0; display: flex; flex-direction: column; gap: var(--nds-space-3); padding: var(--nds-space-4); background: var(--nds-surface); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); position: relative; min-width: 0; }
.nds-chart > figcaption { display: flex; flex-direction: column; }
.nds-chart__legend { display: flex; flex-wrap: wrap; gap: var(--nds-space-4); margin: 0; padding: 0; list-style: none; font-size: 13px; line-height: 18px; color: var(--nds-text); }
.nds-chart__legend li { display: inline-flex; align-items: flex-start; gap: var(--nds-space-2); min-width: 0; max-width: 100%; overflow-wrap: anywhere; }
.nds-chart__legend-label { min-width: 0; }
.nds-chart__legend li > .nds-chart__key { margin-block-start: 3px; }
.nds-chart__legend li > .nds-chart__key--line { margin-block-start: 7px; }
.nds-chart__legend li.nds-chart__legend-scale { flex-wrap: wrap; align-items: center; gap: var(--nds-space-1); }
.nds-chart__scale-keys { display: inline-flex; align-items: center; gap: var(--nds-space-1); max-width: 100%; min-width: 0; padding: 3px; box-sizing: border-box; }
.nds-chart__scale-keys .nds-chart__key { flex: 0 1 12px; }
@media (forced-colors: active) { .nds-chart__key { outline: 1px solid CanvasText; outline-offset: -1px; } }
.nds-chart__key { width: 12px; height: 12px; border-radius: 3px; flex: none; }
.nds-chart__key--dot { border-radius: 50%; }
.nds-chart__key--line { height: 3px; border-radius: 2px; width: 16px; }
.nds-chart svg { display: block; width: 100%; height: auto; overflow: visible; font-family: var(--font-sans); }
.nds-chart .grid line { stroke: var(--nds-chart-grid); stroke-width: 1; }
.nds-chart .axis text { fill: var(--nds-text-muted); font-size: 11px; font-variant-numeric: tabular-nums; }
.nds-chart .baseline { stroke: var(--nds-chart-other); stroke-width: 1; }
.nds-chart .series-line { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.nds-chart .marker { stroke: var(--nds-surface); stroke-width: 2; }
.nds-chart .bar { stroke: var(--nds-surface); stroke-width: 2; paint-order: stroke; }
.nds-chart .part { stroke: none; }
.nds-chart .track { fill: var(--nds-chart-grid); opacity: .45; }
.nds-chart .span { stroke-width: 6; stroke-linecap: round; opacity: .35; }
.nds-chart .cell { stroke: var(--nds-chart-grid); stroke-width: 1; }
.nds-chart .value { fill: var(--nds-text); font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; pointer-events: none; }
.nds-chart .value--zero, .nds-chart .empty { fill: var(--nds-text-muted); font-size: 12px; font-weight: 400; }
.nds-chart .direct-label { fill: var(--nds-text); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.nds-chart .hit { fill: transparent; cursor: crosshair; }
.nds-chart .crosshair { stroke: var(--nds-text-muted); stroke-width: 1; stroke-dasharray: 3 3; }
.nds-chart__tip { position: absolute; z-index: var(--nds-z-tooltip); pointer-events: none; box-sizing: border-box; width: max-content; min-width: min(140px, 100%); max-width: min(24rem, 100%); overflow-wrap: anywhere; padding: 8px 10px; border-radius: var(--nds-radius-sm); background: var(--nds-surface-inverse); color: var(--nds-text-inverse); font-size: 12px; line-height: 18px; box-shadow: var(--nds-shadow-2); font-variant-numeric: tabular-nums; }
.nds-chart__tip b { display: block; font-size: 12px; margin-bottom: 2px; }
.nds-chart__tip-row { display: flex; align-items: flex-start; gap: var(--nds-space-1, 4px); }
.nds-chart__tip-text { min-width: 0; }
.nds-chart__tip i { width: 8px; height: 8px; border-radius: 2px; flex: none; display: inline-block; margin-block-start: 5px; }
@media (forced-colors: active) { .nds-chart__tip, .nds-chart__tip i { outline: 1px solid CanvasText; outline-offset: -1px; } }
.nds-chart__empty { margin: 0; color: var(--nds-text-muted); }
.nds-chart__scroll { overflow-x: auto; max-width: 100%; }
.nds-chart__scroll:focus-visible { outline: var(--nds-focus-width, 2px) solid var(--nds-focus, currentColor); outline-offset: -2px; }
.nds-chart__scroll-hint { margin: var(--nds-space-2) 0 0; font-size: 12px; line-height: 18px; color: var(--nds-text-muted); }
.nds-chart__scroll-hint[hidden] { display: none; }
@media (forced-colors: active) { .nds-chart__scroll:focus-visible { outline-color: CanvasText; } }
.nds-chart__table summary { font-size: 13px; font-weight: 600; color: var(--nds-link); cursor: pointer; width: max-content; }
.nds-chart__table table { margin-top: var(--nds-space-2); width: 100%; border-collapse: collapse; font-size: 13px; font-variant-numeric: tabular-nums; }
.nds-chart__table th, .nds-chart__table td { padding: 4px 8px; border-bottom: 1px solid var(--nds-border-subtle); text-align: right; }
.nds-chart__table th { min-width: 6rem; max-width: 18rem; overflow-wrap: anywhere; }
.nds-chart__table th:first-child, .nds-chart__table td:first-child { text-align: left; }
@media (forced-colors: active) { .nds-chart .bar, .nds-chart .part, .nds-chart .cell { stroke: CanvasText; stroke-width: 1; } }
```

## Stat
<!-- meta: group="Data" height=220 -->
A single headline number with its label, the change since the last period, and an optional sparkline for shape only. When the job is one number, use a Stat, not a chart.

**Content**: label names the measure and period ("Walks this month"); delta says direction in words and an arrow, not colour alone; units are written out once.

```html preview
<div class="nds-grid" style="--nds-grid-columns-sm: 3; --nds-grid-columns-md: 3; --nds-grid-columns-lg: 3;">
  <div class="nds-stat"><p class="nds-stat__label">Walks this month</p><p class="nds-stat__value">318</p><p class="nds-stat__delta is-up"><i data-nds-icon="trend-up" class="nds-icon--sm"></i>32% more than November</p><span class="nds-stat__spark" data-nds-spark='[120,180,210,260,240,318]' aria-hidden="true"></span></div>
  <div class="nds-stat"><p class="nds-stat__label">Median anchor error</p><p class="nds-stat__value">0.8<span class="nds-stat__unit"> m</span></p><p class="nds-stat__delta is-up"><i data-nds-icon="trend-down" class="nds-icon--sm"></i>0.3 m better</p></div>
  <div class="nds-stat"><p class="nds-stat__label">Drop-off before chapter 3</p><p class="nds-stat__value">18<span class="nds-stat__unit">%</span></p><p class="nds-stat__delta is-down"><i data-nds-icon="trend-up" class="nds-icon--sm"></i>4 points worse</p></div>
</div>
```

```css
.nds-stat { display: flex; flex-direction: column; gap: var(--nds-space-1); padding: var(--nds-space-5); background: var(--nds-surface); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); min-width: 0; }
.nds-stat__label { font-size: 14px; line-height: 20px; font-weight: 600; color: var(--nds-text-muted); }
.nds-stat__value { font-family: var(--font-display); font-weight: 800; font-size: 44px; line-height: 48px; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.nds-stat__unit { font-size: 0.5em; font-weight: 700; color: var(--nds-text-muted); letter-spacing: 0; }
.nds-stat__delta { display: inline-flex; align-items: center; gap: var(--nds-space-1); font-size: 13px; line-height: 18px; font-weight: 600; }
.nds-stat__delta.is-up { color: var(--nds-success-text); }
.nds-stat__delta.is-down { color: var(--nds-danger-text); }
.nds-stat__spark svg { display: block; width: 100%; height: 36px; margin-top: var(--nds-space-2); }
.nds-stat__spark path { fill: none; stroke: var(--nds-chart-1); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.nds-stat__spark circle { fill: var(--nds-chart-1); stroke: var(--nds-surface); stroke-width: 2; }
```
