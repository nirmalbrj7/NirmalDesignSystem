# Corner radius

Homura is cut like print: 0 for most surfaces and checkboxes, 2px chips and badges, 4px buttons, inputs and menus, 8px cards, dialogs and spatial windows. Only avatars, switches and status dots are round.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `nds-radius-none` | `0` | Most surfaces: Homura is cut like print. |
| `nds-radius-xs` | `0` | Checkbox, progress bar, keyboard keys. |
| `nds-radius-sm` | `2px` | Chips, badges, tags, tooltips. |
| `nds-radius-md` | `4px` | Buttons, inputs, menus. |
| `nds-radius-lg` | `8px` | Cards and panels. |
| `nds-radius-xl` | `8px` | Dialogs, sheets and spatial windows. |
| `nds-radius-full` | `9999px` | Avatars, switches and status dots only. |

## Rules

- Radius grows with the size of the object: chips are tighter than buttons, buttons tighter than cards, cards tighter than dialogs.
- Nested corners: an inner element's radius is the outer radius minus the padding between them, never larger than the outer one.
- Elements that touch the edge of a container (media in a card, a full-bleed band) take the container's radius on the touching corners and 0 elsewhere.
- Fully round (`nds-radius-full`) is for things that are round in meaning: avatars, the switch, status dots, pills that hold a single value.
- Never mix two radius styles in one row of controls.
