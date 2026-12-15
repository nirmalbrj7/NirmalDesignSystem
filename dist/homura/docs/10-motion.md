# Motion

Moeru (燃, to burn) ignites: elements rise fast and overshoot once on `nds-ease-enter`, 160ms for menus and tooltips, 240ms for panels and tabs, 100ms for presses. A success ends with one bright flicker (`nds-ease-pulse`), never a loop. Spatial windows take 560ms. Under reduced motion every transition collapses to a fade or an instant change.

Name: **燃 Moeru**, to burn: a fast rise that overshoots, then holds.

## Durations

| Token | Value | Use |
| --- | --- | --- |
| `nds-duration-instant` | `0ms` | Reduced motion and state changes that must not animate. |
| `nds-duration-fast` | `100ms` | Hover, press, checkbox tick. |
| `nds-duration-quick` | `160ms` | Moeru: the ignite rise for menus, tooltips and chips. |
| `nds-duration-base` | `240ms` | Panels, tabs and sheets. |
| `nds-duration-slow` | `360ms` | Dialogs, page transitions. |
| `nds-duration-scenic` | `560ms` | Spatial window placement and anchor lock-on. |

## Easing

| Token | Value | Use |
| --- | --- | --- |
| `nds-ease-standard` | `cubic-bezier(0.6, 0, 0.2, 1)` | Decisive in and out for elements that move on screen. |
| `nds-ease-enter` | `cubic-bezier(0.2, 1.4, 0.4, 1)` | Moeru ignite: elements rise fast and overshoot. |
| `nds-ease-exit` | `cubic-bezier(0.7, 0, 1, 0.5)` | Elements leaving the screen. |
| `nds-ease-pulse` | `cubic-bezier(0.25, 1.8, 0.5, 1)` | The single flicker on success. One bright overshoot. |

## Choreography

| Moment | Animation | Duration and easing |
| --- | --- | --- |
| Hover, press | colour, 1px press-down | `nds-duration-fast`, standard |
| Menu, popover, tooltip in | scale 0.96 to 1 and fade | `nds-duration-quick`, enter |
| Tab change | indicator slides, panel fades | `nds-duration-base`, standard |
| Sheet in | slide up from the edge | `nds-duration-base`, enter |
| Dialog in | scale and fade, scrim fades | `nds-duration-base`, enter |
| Anything out | fade and sink 8px | `nds-duration-quick`, exit |
| Toast | rise in, wait 5s, sink out | base, then quick |
| Success | one accent pulse on the toast or the item | `nds-duration-slow`, pulse |
| Anchor locking | expanding ring around the anchor dot, repeating until locked | 1.2s, enter |
| Spatial window placed | scale from 0.96 at its final position | `nds-duration-scenic`, enter |

Keyframes ship in `nds.css`: `nds-fade-in`, `nds-rise`, `nds-sink`, `nds-scale-in`, `nds-slide-up`, `nds-slide-left`, `nds-sun-pulse`, `nds-spin`, `nds-shimmer`, `nds-anchor-ring`, `nds-checker-wipe`, `nds-indeterminate`.

## Rules

- Motion explains a change in place or state; it is never decoration. If you cannot say what it explains, remove it.
- Enter slower than exit. Exits use `nds-ease-exit` and the quick duration.
- Move things the shortest sensible distance: 8px rises, not slides across the screen.
- Nothing loops forever except progress indicators and the anchor ring while it is actually locking.
- `prefers-reduced-motion: reduce` collapses every transition to 1ms (built into `nds.css`); spinners slow down instead of stopping.
- In headsets, never move content the person did not move. Windows never follow the head; only the reticle and toasts do.
