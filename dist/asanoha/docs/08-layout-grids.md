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

| Token | Value | Use |
| --- | --- | --- |
| `nds-bp-sm` | `480px` | Breakpoint: large phones. Below it: 4 columns, 16px margin, 16px gutter. |
| `nds-bp-md` | `768px` | Breakpoint: tablets. 8 columns, 32px margin, 24px gutter. |
| `nds-bp-lg` | `1024px` | Breakpoint: laptops. 12 columns, 40px margin, 24px gutter. |
| `nds-bp-xl` | `1280px` | Breakpoint: desktops. 12 columns, 1280px container, 32px gutter. |
| `nds-bp-2xl` | `1536px` | Breakpoint: wide screens and casting. Container stays 1280px; side panels may open. |
| `nds-grid-columns-sm` | `4` | Columns below md. |
| `nds-grid-columns-md` | `8` | Columns from md. |
| `nds-grid-columns-lg` | `12` | Columns from lg. |
| `nds-grid-gutter-sm` | `16px` | Gutter below md. |
| `nds-grid-gutter-md` | `24px` | Gutter md to xl. |
| `nds-grid-gutter-xl` | `32px` | Gutter from xl. |
| `nds-grid-margin-sm` | `16px` | Page margin below sm. |
| `nds-grid-margin-md` | `32px` | Page margin md. |
| `nds-grid-margin-lg` | `40px` | Page margin lg and up. |
| `nds-baseline` | `4px` | Baseline grid: every line height and spacing step is a multiple. |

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

## Responsive patterns for record screens

Data tools have three screen shapes. Use the same breakpoints as above.

- **List and detail**: below 1024px the list fills the screen and a record opens as its own page with a back link; from 1024px the list sits in a 360px column and the record fills the rest.
- **Form**: one column, at most `nds-size-measure` wide, on every size. Section navigation moves from a top progress bar (below 1024px) to a sticky side list (from 1024px). Action buttons sit at the end of each section and, on phones, in a sticky bottom bar above the keyboard.
- **Dashboard**: Stats on a 2-column grid below 768px, 4 columns from 1024px; charts take full width below 768px; a map never goes below 260px high.
- **Builder**: below 1024px the field palette and inspector open as sheets over the canvas; from 1024px they are side panels (palette 280px, inspector 360px) with the canvas between.
- **Tables**: keep the first column and status on phones and move the rest into the row's detail view; never make the whole page scroll sideways.
