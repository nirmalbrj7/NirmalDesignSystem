# Motion

Yoake (夜明け, dawn) lets things rise gently into place: menus, chips and tooltips rise 4px and fade in over 180ms on `nds-ease-enter`, with no overshoot or bounce, because bouncing feels flippant in a crisis and can upset people with vestibular disorders. Panels and tabs take 240ms, dialogs 320ms, presses 120ms. Map fly-to and location lock take 560ms. Sync spinners turn slowly. Under reduced motion every transition becomes an instant change or a plain fade and spinners stop.

Name: **夜明け Yoake**, dawn: things rise gently into place and settle, never bounce.

## Durations

| Token | Value | Use |
| --- | --- | --- |
| `nds-duration-instant` | `0ms` | Reduced motion and state changes that must not animate. |
| `nds-duration-fast` | `120ms` | Hover, press, checkbox tick. |
| `nds-duration-quick` | `180ms` | Yoake: menus, chips and tooltips rise 4px into place. |
| `nds-duration-base` | `240ms` | Panels, tabs and sheets. |
| `nds-duration-slow` | `320ms` | Dialogs, page transitions. |
| `nds-duration-scenic` | `560ms` | Map fly-to, spatial window placement and anchor lock-on. |

## Easing

| Token | Value | Use |
| --- | --- | --- |
| `nds-ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Gentle in and out for elements that move on screen. |
| `nds-ease-enter` | `cubic-bezier(0.2, 0, 0, 1)` | Yoake rise: elements arrive and settle, with no overshoot or bounce. |
| `nds-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Elements leaving the screen. |
| `nds-ease-pulse` | `cubic-bezier(0.4, 0, 0.2, 1)` | The single soft glow on success. No overshoot. |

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
