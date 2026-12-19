# Data visualization

Charts in Nirmal are drawn by the Chart component (`NDS.chart`) or by any library that reads the chart tokens. Pick the form first, then colour.

## Pick the form

| The data's job | Use |
| --- | --- |
| One headline number | Stat, not a chart |
| Change over time | Line (one to five series) |
| Compare categories | Vertical bars; horizontal bars when labels are long or the list is ranked |
| Part of a whole | Stacked bars (`stack`), with `data-percent` to compare shares; avoid pies |
| Ordered steps that lose some on the way | Funnel (`funnel`), with the share of the first step written out |
| Spread: shortest, usual, longest | Range (`range`): a line from low to high with a dot at the median |
| Amounts over two categories | Heatmap (`heatmap`), one hue from light to dark, with the numbers in the cells |
| Distribution | Histogram or dot plot |
| Where | Map with waypoints; never a 3D globe for data |
| Two measures of different scale | Two charts side by side. Never two y-axes |

## Categorical colour

Series take colours in this fixed order and keep them when filters change. A sixth series folds into "Other".

| Series | Day | Night | Evening | Bright sun |
| --- | --- | --- | --- | --- |
| `nds-chart-1` | `#005B8D` | `#8DB8DA` | `#8DB8DA` | `#005B8D` |
| `nds-chart-2` | `#0E6E78` | `#62C6BF` | `#62C6BF` | `#0E6E78` |
| `nds-chart-3` | `#B07B00` amber.500 | `#CD9130` | `#CD9130` | `#B07B00` amber.500 |
| `nds-chart-4` | `#C2410C` | `#F08A5D` | `#F08A5D` | `#C2410C` |
| `nds-chart-5` | `#CC1236` carmine.600 | `#E45B67` | `#E45B67` | `#CC1236` carmine.600 |

`nds-chart-other` is the grey for "Other", totals, baselines and context. `nds-chart-grid` draws gridlines. Each mode's set was run through the palette validator (lightness band, chroma floor, colour-vision separation of neighbours, normal-vision separation, 3:1 against the surface) on that mode's surface.

## Sequential and diverging

- **Sequential**: one hue, light to dark. Use the green ramp from `nds-green-100` to `nds-green-800`; for a second sequential map at once, the blue ramp.
- **Diverging**: blue (`nds-blue-700` … `nds-blue-200`) through a neutral grey midpoint (`nds-slate-200`) to carmine (`nds-carmine-200` … `nds-carmine-700`). Never put a hue at the midpoint.
- **Status** colours (success, warning, danger) never stand in for series.

## Marks and anatomy

- Lines 2px, markers 8 to 9px with a 2px surface ring, bars with 4px rounded data ends anchored to the baseline and a 2px surface gap between neighbours.
- Gridlines recessive (`nds-chart-grid`), axis text in `nds-text-muted` at 11 to 12px with tabular figures.
- A value that is unknown or withheld to protect people is a gap with words, never a zero.
- A legend for two or more series, plus direct labels at line ends for up to four series. Never a value on every point.
- Values, labels and legends use text tokens, never the series colour.
- Every chart has a hover tooltip (crosshair on lines), a text title in the figcaption, and a "Show data table" view.

## Do not

- Dual axes, 3D, rainbow scales, stacked areas with more than three layers, truncated bar baselines.
- Colour as the only difference between two series that matter: add direct labels or texture.
- Animating data on load for more than `nds-duration-base`.
