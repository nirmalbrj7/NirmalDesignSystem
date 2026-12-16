# Border

NewHope's panels have a quiet 1px `nds-border-panel` edge in `nds-panel-edge` and a soft, close shadow, so dense case screens do not look like a grid of boxes. Controls are firm: inputs, checkboxes, radios and secondary buttons use a 2px `nds-border-control` in `nds-border`, which holds 3:1 against every ground. The focus ring is 3px, one pixel wider than in other themes, with a 2px gap. Dividers inside panels use the 1px hairline in `nds-border-subtle`.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `nds-border-hairline` | `1px` | Dividers and table rules (border-subtle). |
| `nds-border-control` | `2px` | Inputs, checkboxes, radios and secondary buttons: a clear edge for low vision. |
| `nds-border-panel` | `1px` | NewHope's quiet panel edge on cards and panels (panel-edge). |
| `nds-focus-width` | `3px` | Focus ring width, one pixel wider than the other themes. |
| `nds-focus-offset` | `2px` | Gap between control edge and focus ring. |

## Rules

- A control's boundary is `nds-border` at `nds-border-control` width. It meets 3:1 against `nds-bg` and `nds-surface` in every mode, so fields stay findable in sunlight.
- Panels (cards, lists, tables, menus, dialogs, the calendar) use `nds-border-panel` in `nds-panel-edge`.
- Hairline dividers (`nds-border-hairline`, `nds-border-subtle`) separate rows inside a panel. They are decoration: never the only edge of a control.
- Selection and emphasis use `nds-border-strong`: the secondary button, the current step, the "today" outline in the calendar.
- Focus is an outline, not a border: `nds-focus-width` of `nds-focus` at `nds-focus-offset`, so it never shifts layout. Bright sun draws it 3px wide.
- Invalid fields switch their border to `nds-danger-text` and their ground to `nds-danger-subtle`, and always show a message.
- Bright sun replaces shadows with borders: solid buttons gain a 2px ink ring, banners a 2px edge in their text colour.
