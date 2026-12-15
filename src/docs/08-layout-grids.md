# Layout grids

A 4, 8 and 12 column fluid grid with fixed margins, on a 4px baseline. Content stays inside `nds-size-container` (1280px); reading text inside `nds-size-measure`.

## Breakpoints and columns

| Range | Columns | Margin | Gutter | Typical layout |
| --- | --- | --- | --- | --- |
| 0 to 479 | 4 | 16 | 16 | Phone: one column, bottom navigation |
| 480 to 767 | 4 | 16 | 16 | Large phone: one column, two-up cards |
| 768 to 1023 | 8 | 32 | 24 | Tablet: rail plus content, or two columns |
| 1024 to 1279 | 12 | 40 | 24 | Laptop: sidebar plus content |
| 1280 and up | 12 | 40, container 1280 | 32 | Desktop: sidebar, content and a detail panel |

## Tokens

{{gen:layoutTable}}

## Classes

- `.nds-container`: centred, max `nds-size-container`, with the margin for the current breakpoint.
- `.nds-grid`: the column grid; children span with `grid-column: span N`, `.nds-span-full` spans all.
- `.nds-stack` and `.nds-row`: one-dimensional flex layouts with a `--nds-gap` you can set per use.
- `.nds-measure`: caps reading width.

## Patterns

- **Map and list**: on phones, the map fills the screen and the list lives in a sheet; on tablets, the list is a 3-column panel beside a 5-column map; on desktop, 4 and 8.
- **Studio**: sidebar (`nds-size-sidebar`), content, and an optional 360px inspector from 1280px.
- **Reading**: one centred column at `nds-size-measure`, images may break out to 8 columns.
- **Camera and AR**: full-bleed view; controls float in glass bars at the top and bottom safe areas; never more than three controls per bar.

## Spatial layout

Windows sit in a curved arc around the person at `nds-spatial-default` (1.25 m), centred 10 to 15 degrees below eye level, within `nds-spatial-fov-comfort` (60 degrees). A second window opens beside the first, never in front of it. See the Spatial guide.
