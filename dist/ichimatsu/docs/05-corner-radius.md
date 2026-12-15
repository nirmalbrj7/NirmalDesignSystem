# Corner radius

Ichimatsu is mostly square with softened corners: 8px controls, 12px cards, 16px dialogs and spatial windows, 4px chips and badges. The checker and tables stay square. Only avatars, switches and the sun are fully round. The motif layer cuts corners asymmetrically (`--nds-kiri-xs` to `--nds-kiri-lg`): a sharp corner where the blade enters and a softer one where it leaves.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `nds-radius-none` | `0` | Tables, full-bleed media, the checker. |
| `nds-radius-xs` | `2px` | Checkbox, progress bar, keyboard keys. |
| `nds-radius-sm` | `4px` | Chips, badges, tags, tooltips. |
| `nds-radius-md` | `8px` | Buttons, inputs, menus. |
| `nds-radius-lg` | `12px` | Cards and panels. |
| `nds-radius-xl` | `16px` | Dialogs, sheets and spatial windows. |
| `nds-radius-full` | `9999px` | Avatars, switches, the sun. |

## Rules

- Radius grows with the size of the object: chips are tighter than buttons, buttons tighter than cards, cards tighter than dialogs.
- Nested corners: an inner element's radius is the outer radius minus the padding between them, never larger than the outer one.
- Elements that touch the edge of a container (media in a card, a full-bleed band) take the container's radius on the touching corners and 0 elsewhere.
- Fully round (`nds-radius-full`) is for things that are round in meaning: avatars, the switch, status dots, pills that hold a single value.
- Never mix two radius styles in one row of controls.
