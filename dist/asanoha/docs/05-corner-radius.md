# Corner radius

Asanoha is rounded but not bubbly: 6px chips and badges (pills where they hold one value), 12px buttons, inputs and menus, 20px cards, 28px dialogs, sheets and spatial windows. Avatars, switches and the bud are fully round. The hexagon of the logo is the one sharp shape, and its corners are rounded by the outline's join.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `nds-radius-none` | `0` | Full-bleed media and the pattern. |
| `nds-radius-xs` | `3px` | Checkbox, progress bar, keyboard keys. |
| `nds-radius-sm` | `6px` | Chips, badges, tags, tooltips. |
| `nds-radius-md` | `12px` | Buttons, inputs, menus. |
| `nds-radius-lg` | `20px` | Cards and panels. |
| `nds-radius-xl` | `28px` | Dialogs, sheets and spatial windows. |
| `nds-radius-full` | `9999px` | Avatars, switches, the bud. |

## Rules

- Radius grows with the size of the object: chips are tighter than buttons, buttons tighter than cards, cards tighter than dialogs.
- Nested corners: an inner element's radius is the outer radius minus the padding between them, never larger than the outer one.
- Elements that touch the edge of a container (media in a card, a full-bleed band) take the container's radius on the touching corners and 0 elsewhere.
- Fully round (`nds-radius-full`) is for things that are round in meaning: avatars, the switch, status dots, pills that hold a single value.
- Never mix two radius styles in one row of controls.
