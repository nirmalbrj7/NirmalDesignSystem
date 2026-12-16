# Corner radius

NewHope is gently rounded: 6px chips and badges, 10px buttons, inputs, menus and form-builder fields, 14px cards, panels and tables, 20px dialogs and sheets. Avatars, switches, status dots and the sync pill are fully round. Maps and photos run square to the edge.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `nds-radius-none` | `0` | Full-bleed media, maps and the pattern. |
| `nds-radius-xs` | `4px` | Checkbox, progress bar, keyboard keys. |
| `nds-radius-sm` | `6px` | Chips, badges, tags, tooltips. |
| `nds-radius-md` | `10px` | Buttons, inputs, menus, form-builder fields. |
| `nds-radius-lg` | `14px` | Cards, panels and tables. |
| `nds-radius-xl` | `20px` | Dialogs, sheets and spatial windows. |
| `nds-radius-full` | `9999px` | Avatars, switches, status dots, the sync pill. |

## Rules

- Radius grows with the size of the object: chips are tighter than buttons, buttons tighter than cards, cards tighter than dialogs.
- Nested corners: an inner element's radius is the outer radius minus the padding between them, never larger than the outer one.
- Elements that touch the edge of a container (media in a card, a full-bleed band) take the container's radius on the touching corners and 0 elsewhere.
- Fully round (`nds-radius-full`) is for things that are round in meaning: avatars, the switch, status dots, pills that hold a single value.
- Never mix two radius styles in one row of controls.
