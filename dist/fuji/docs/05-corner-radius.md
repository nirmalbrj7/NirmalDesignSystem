# Corner radius

Fuji is round and soft: pills for buttons, chips and segmented controls; 16px inputs and menus; 24px cards; 32px dialogs, sheets and spatial windows. Badges and tooltips take 8px, checkboxes 4px. Nothing in Fuji has a sharp corner except full-bleed media.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `nds-radius-none` | `0` | Full-bleed media and the pattern. |
| `nds-radius-xs` | `4px` | Checkbox, progress bar, keyboard keys. |
| `nds-radius-sm` | `8px` | Badges, tags, tooltips. |
| `nds-radius-md` | `16px` | Inputs and menus. Buttons, chips and segmented controls are pills in Fuji. |
| `nds-radius-lg` | `24px` | Cards and panels. |
| `nds-radius-xl` | `32px` | Dialogs, sheets and spatial windows. |
| `nds-radius-full` | `9999px` | Buttons, chips, avatars, switches, the blossom. |

## Rules

- Radius grows with the size of the object: chips are tighter than buttons, buttons tighter than cards, cards tighter than dialogs.
- Nested corners: an inner element's radius is the outer radius minus the padding between them, never larger than the outer one.
- Elements that touch the edge of a container (media in a card, a full-bleed band) take the container's radius on the touching corners and 0 elsewhere.
- Fully round (`nds-radius-full`) is for things that are round in meaning: avatars, the switch, status dots, pills that hold a single value.
- Never mix two radius styles in one row of controls.
