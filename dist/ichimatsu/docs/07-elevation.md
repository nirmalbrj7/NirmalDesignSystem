# Elevation

Elevation is mostly drawn with frames, so shadows stay small and cool by day and deepen at night. One card per view may wear `nds-shadow-frame`, the hard 4px offset shadow that reads like a printed panel. Bright sun mode removes soft shadows entirely and replaces dialog and window shadows with solid ink rings.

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
| `nds-shadow-1` | `0 1px 2px rgba(17, 19, 20, 0.08), 0 1px 1px rgba(17, 19, 20, 0.04)` | `0 1px 2px rgba(0, 0, 0, 0.5)` | `none` | Resting cards that need lift off bg. |
| `nds-shadow-2` | `0 4px 12px rgba(17, 19, 20, 0.10), 0 1px 3px rgba(17, 19, 20, 0.08)` | `0 4px 12px rgba(0, 0, 0, 0.55)` | `none` | Menus, popovers, sticky bars. |
| `nds-shadow-3` | `0 12px 28px rgba(17, 19, 20, 0.14), 0 2px 6px rgba(17, 19, 20, 0.08)` | `0 12px 28px rgba(0, 0, 0, 0.6)` | `0 0 0 2px #000000` | Dialogs and sheets. |
| `nds-shadow-4` | `0 24px 56px rgba(17, 19, 20, 0.20), 0 4px 12px rgba(17, 19, 20, 0.10)` | `0 24px 56px rgba(0, 0, 0, 0.7)` | `0 0 0 3px #000000` | Spatial windows and full-screen takeovers. |
| `nds-shadow-frame` | `4px 4px 0 #111314` | `4px 4px 0 #000000` | `4px 4px 0 #000000` | Ichimatsu's hard frame shadow for a featured card or the pressed-out state of a hero button. |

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
