# Elevation

Elevation is distance. At night a raised layer is lighter (`nds-surface-raised` over `nds-surface` over `nds-bg`) and carries a soft, deep shadow; spatial windows add a faint lavender rim. One card per view may wear `nds-shadow-frame`, Fuji's halo: a lavender ring with a soft glow, the same light a gazed window takes in a headset. Bright sun drops every glow for solid black rings.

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
| `nds-shadow-1` | `0 1px 3px rgba(30, 14, 63, 0.08), 0 1px 1px rgba(30, 14, 63, 0.04)` | `0 1px 3px rgba(5, 0, 20, 0.5)` | `none` | Resting cards that need lift off bg. |
| `nds-shadow-2` | `0 6px 16px rgba(30, 14, 63, 0.10), 0 2px 4px rgba(30, 14, 63, 0.06)` | `0 8px 20px rgba(5, 0, 20, 0.55)` | `none` | Menus, popovers, sticky bars. |
| `nds-shadow-3` | `0 16px 36px rgba(30, 14, 63, 0.14), 0 4px 10px rgba(30, 14, 63, 0.08)` | `0 18px 40px rgba(5, 0, 20, 0.6)` | `0 0 0 2px #000000` | Dialogs and sheets. |
| `nds-shadow-4` | `0 28px 64px rgba(30, 14, 63, 0.20), 0 6px 16px rgba(30, 14, 63, 0.10)` | `0 28px 64px rgba(5, 0, 20, 0.7), 0 0 0 1px rgba(215, 211, 244, 0.10)` | `0 0 0 3px #000000` | Spatial windows and full-screen takeovers. |
| `nds-shadow-frame` | `0 0 0 1px #B5B1D8, 0 12px 32px rgba(79, 64, 134, 0.22)` | `0 0 0 1px #A199D0, 0 0 28px rgba(181, 177, 216, 0.22)` | `0 0 0 3px #000000` | Fuji's halo: a lavender ring with a soft glow for the featured card or a gazed window. |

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
