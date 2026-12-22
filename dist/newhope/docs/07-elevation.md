# Elevation

Height is a soft, close shadow: 1px for resting cards, 4px for menus, sticky bars and hovered cards, 12px and 24px for dialogs and full-screen sheets. At night shadows deepen and lighter surfaces carry most of the lift. One card per screen may wear `nds-shadow-frame`, the lifeline rule: a 4px Benzol Green top edge for the thing that matters most now, such as the next visit or the household's progress. Bright sun removes every shadow and draws a black outline on dialogs instead.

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
| `nds-shadow-1` | `0 1px 2px rgba(11, 30, 44, 0.08), 0 1px 1px rgba(11, 30, 44, 0.04)` | `0 1px 2px rgba(0, 0, 0, 0.5)` | `none` | Resting cards: a soft, close shadow. |
| `nds-shadow-2` | `0 4px 12px rgba(11, 30, 44, 0.10), 0 1px 3px rgba(11, 30, 44, 0.06)` | `0 4px 12px rgba(0, 0, 0, 0.55)` | `none` | Menus, popovers, sticky bars and hovered cards. |
| `nds-shadow-3` | `0 12px 32px rgba(11, 30, 44, 0.14), 0 2px 6px rgba(11, 30, 44, 0.06)` | `0 12px 32px rgba(0, 0, 0, 0.6)` | `0 0 0 2px #000000` | Dialogs and sheets. |
| `nds-shadow-4` | `0 24px 56px rgba(11, 30, 44, 0.18), 0 4px 12px rgba(11, 30, 44, 0.08)` | `0 24px 56px rgba(0, 0, 0, 0.7)` | `0 0 0 3px #000000` | Spatial windows and full-screen takeovers. |
| `nds-shadow-frame` | `inset 0 4px 0 #046C65, 0 4px 12px rgba(11, 30, 44, 0.10)` | `inset 0 4px 0 #B4E9E2, 0 4px 12px rgba(0, 0, 0, 0.55)` | `inset 0 4px 0 #000000` | The lifeline rule: a 4px teal top edge for the one featured card on a screen, such as the next visit. |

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
