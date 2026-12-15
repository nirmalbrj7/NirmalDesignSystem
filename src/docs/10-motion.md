# Motion

{{prose.motion}}

Name: **{{theme.motionName}}**, {{theme.motionMeaning}}.

## Durations

{{gen:durationTable}}

## Easing

{{gen:easingTable}}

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
