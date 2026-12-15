# Motion

Kasumi (霞, mist) moves like mist lifting off a hill: a fade with an 8px drift on `nds-ease-standard`, 400ms for panels and tabs, 220ms for menus and tooltips, 120ms for presses. A success ends with one soft blossom pulse, never a loop. Spatial windows take the scenic 800ms so people keep their bearings in the dark. Under reduced motion every transition collapses to a fade or an instant change.

Name: **霞 Kasumi**, mist: things arrive the way mist lifts from a hill.

## Durations

| Token | Value | Use |
| --- | --- | --- |
| `nds-duration-instant` | `0ms` | Reduced motion and state changes that must not animate. |
| `nds-duration-fast` | `120ms` | Hover, press, checkbox tick. |
| `nds-duration-quick` | `220ms` | Tooltips, menus opening, chips. |
| `nds-duration-base` | `400ms` | Kasumi: Fuji's signature mist, a fade with an 8px drift for panels, tabs and sheets. |
| `nds-duration-slow` | `560ms` | Dialogs, page transitions. |
| `nds-duration-scenic` | `800ms` | Spatial window placement and anchor lock-on. |

## Easing

| Token | Value | Use |
| --- | --- | --- |
| `nds-ease-standard` | `cubic-bezier(0.33, 0, 0.2, 1)` | Kasumi mist: an unhurried ease-out for elements that move on screen. |
| `nds-ease-enter` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Elements arriving: menus, toasts, sheets drift in. |
| `nds-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Elements leaving the screen. |
| `nds-ease-pulse` | `cubic-bezier(0.3, 1.3, 0.6, 1)` | The single blossom pulse on success. A soft overshoot, once. |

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
