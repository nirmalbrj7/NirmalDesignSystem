# Elevation

Raised layers sit on a hard printed offset: 4px for menus and popovers, 6px for dialogs, 8px for spatial windows, all in ink. Resting cards keep only their border. One card per view may wear `nds-shadow-frame`, the red print offset. At night the offset turns black and lighter surfaces carry the lift. Bright sun removes offsets and keeps the borders.

## Levels

| Level | Surface token | Shadow | Use |
| --- | --- | --- | --- |
| 0 | `nds-bg` | none | Page ground |
| 1 | `nds-surface` | `nds-shadow-1` | Cards and panels at rest |
| 2 | `nds-surface-raised` | `nds-shadow-2` | Menus, popovers, sticky bars, the calendar |
| 3 | `nds-surface-raised` | `nds-shadow-3` | Toasts, dialogs on wide screens |
| 4 | `nds-surface-raised` or `nds-glass` | `nds-shadow-4` | Dialogs, sheets, spatial windows |
| Inverse | `nds-surface-inverse` | `nds-shadow-2` | Tooltips and toasts |

## Shadow tokens

| Token | Day | Night | Bright | Use |
| --- | --- | --- | --- | --- |
| `nds-shadow-1` | `0 2px 0 rgba(17, 19, 20, 0.16)` | `0 2px 0 rgba(0, 0, 0, 0.6)` | `none` | Resting cards that need lift off bg. |
| `nds-shadow-2` | `4px 4px 0 #111314` | `4px 4px 0 #000000` | `none` | Menus, popovers, sticky bars: a printed offset. |
| `nds-shadow-3` | `6px 6px 0 #111314` | `6px 6px 0 #000000` | `0 0 0 2px #000000` | Dialogs and sheets. |
| `nds-shadow-4` | `8px 8px 0 #111314` | `8px 8px 0 #000000` | `0 0 0 3px #000000` | Spatial windows and full-screen takeovers. |
| `nds-shadow-frame` | `6px 6px 0 #F15A30` | `6px 6px 0 #BF3606` | `4px 4px 0 #000000` | Homura's red print offset for the one featured card or a hero button. |

## Rules

- In Night and Evening, height is shown by a lighter surface first and a shadow second: `nds-surface-raised` is lighter than `nds-surface`, which is lighter than `nds-bg`.
- Bright sun has no soft shadows; dialogs and windows get solid ink rings and every raised layer keeps its border.
- Do not stack more than two raised layers on screen at once (for example a menu over a dialog).
- Use z-index tokens, never raw numbers:

| Token | Value | Use |
| --- | --- | --- |
| `nds-z-base` | `0` | Page content. |
| `nds-z-raised` | `10` | Cards lifted on hover, sticky table headers. |
| `nds-z-sticky` | `100` | Sticky bars inside content. |
| `nds-z-nav` | `200` | App bar, sidebar, bottom navigation. |
| `nds-z-dropdown` | `1000` | Menus, selects, popovers. |
| `nds-z-overlay` | `1100` | Scrim. |
| `nds-z-modal` | `1200` | Dialogs and sheets. |
| `nds-z-toast` | `1300` | Toasts. |
| `nds-z-tooltip` | `1400` | Tooltips: always on top. |
