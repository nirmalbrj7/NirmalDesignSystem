# Border

The 3px ink border is Homura's signature. Cards, lists, tables, menus and dialogs use `nds-border-panel` (3px) in `nds-panel-edge`, sumi ink by day and a warm grey at night. Solid buttons wear a 2px ink border. Controls use `nds-border-control` (2px) in `nds-border`, which holds 3:1 against every ground. The focus ring is 3px, as heavy as the rules.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `nds-border-hairline` | `1px` | Dividers and table rules (border-subtle). |
| `nds-border-control` | `2px` | Inputs, checkboxes, radios and buttons. |
| `nds-border-panel` | `3px` | Homura's heavy ink border on cards and panels (panel-edge). |
| `nds-focus-width` | `3px` | Focus ring width, heavy like the borders. |
| `nds-focus-offset` | `2px` | Gap between control edge and focus ring. |

## Rules

- A control's boundary is `nds-border` at `nds-border-control` width. It meets 3:1 against `nds-bg` and `nds-surface` in every mode, so fields stay findable in sunlight.
- Panels (cards, lists, tables, menus, dialogs, the calendar) use `nds-border-panel` in `nds-panel-edge`.
- Hairline dividers (`nds-border-hairline`, `nds-border-subtle`) separate rows inside a panel. They are decoration: never the only edge of a control.
- Selection and emphasis use `nds-border-strong`: the secondary button, the current step, the "today" outline in the calendar.
- Focus is an outline, not a border: `nds-focus-width` of `nds-focus` at `nds-focus-offset`, so it never shifts layout. Bright sun draws it 3px wide.
- Invalid fields switch their border to `nds-danger-text` and their ground to `nds-danger-subtle`, and always show a message.
- Bright sun replaces shadows with borders: solid buttons gain a 2px ink ring, banners a 2px edge in their text colour.
