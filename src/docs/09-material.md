# Material

{{prose.material}}

## Materials

| Material | Tokens | Use | Never |
| --- | --- | --- | --- |
| Paper | `nds-bg`, `nds-surface` | Every page and panel | Gradients, noise, textures behind text |
| Panel edge ({{theme.words.panel}}) | `nds-panel-edge`, `nds-border-panel` | Cards, lists, tables, dialogs | Double frames, frames inside frames |
| Pattern ({{theme.pattern.name}}) | `nds-pattern-a`, `nds-pattern-b`, `.nds-pattern` | Bands, headers, title screens, card strips | Behind text, over 30 percent of a view, animated loops |
| Glass | `nds-glass`, `nds-glass-rim`, `nds-blur-glass` | Spatial windows, ornaments, camera overlays, sticky bars | Static pages over flat colour, Bright sun |
| Scrim | `nds-scrim`, `nds-blur-scrim` | Behind dialogs and sheets | As decoration |

## Tokens

{{gen:materialTable}}

## Rules

- Glass needs something to show through: use it over the camera, a map, video or 3D space, never over a plain background.
- Glass always carries its 1px rim (`nds-glass-rim`) so its edge survives on any content.
- When `prefers-reduced-transparency` is set, and always in Bright sun, glass becomes `nds-surface-raised`.
- One patterned element per screen. Text, icons and controls never sit on the pattern.
- The traditional tiles in the Patterns asset group (asanoha, uroko, shippo, yagasuri, same-komon) are for editorial and marketing pieces; product UI uses only the theme's own pattern.
