# Elevation

Height is a hard ink shadow: 2px for resting cards, 4px for menus and hovered cards, 6px and 8px with a soft spread for dialogs and spatial windows. At night the hard shadow turns black and lighter surfaces carry most of the lift. One card per view may wear `nds-shadow-frame`, the pink sticker shadow. Bright sun removes every shadow and keeps the outlines.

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
| `nds-shadow-1` | `0 2px 0 #111314` | `0 2px 0 #000000` | `none` | Sticker lift for resting cards: a hard 2px ink shadow. |
| `nds-shadow-2` | `0 4px 0 #111314` | `0 4px 0 #000000` | `none` | Menus, popovers, sticky bars and hovered cards. |
| `nds-shadow-3` | `0 6px 0 #111314, 0 16px 32px rgba(17, 19, 20, 0.12)` | `0 6px 0 #000000, 0 16px 32px rgba(0, 0, 0, 0.5)` | `0 0 0 2px #000000` | Dialogs and sheets. |
| `nds-shadow-4` | `0 8px 0 #111314, 0 24px 48px rgba(17, 19, 20, 0.16)` | `0 8px 0 #000000, 0 24px 48px rgba(0, 0, 0, 0.6)` | `0 0 0 3px #000000` | Spatial windows and full-screen takeovers. |
| `nds-shadow-frame` | `5px 5px 0 #F37F94` | `5px 5px 0 #A8495D` | `4px 4px 0 #000000` | Asanoha's pink sticker shadow for the one featured card or the pressed-out state of a hero button. |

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
