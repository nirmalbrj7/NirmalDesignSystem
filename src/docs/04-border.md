# Border

{{prose.border}}

## Tokens

{{gen:borderTable}}

## Rules

- A control's boundary is `nds-border` at `nds-border-control` width. It meets 3:1 against `nds-bg` and `nds-surface` in every mode, so fields stay findable in sunlight.
- Panels (cards, lists, tables, menus, dialogs, the calendar) use `nds-border-panel` in `nds-panel-edge`.
- Hairline dividers (`nds-border-hairline`, `nds-border-subtle`) separate rows inside a panel. They are decoration: never the only edge of a control.
- Selection and emphasis use `nds-border-strong`: the secondary button, the current step, the "today" outline in the calendar.
- Focus is an outline, not a border: `nds-focus-width` of `nds-focus` at `nds-focus-offset`, so it never shifts layout. Bright sun draws it 3px wide.
- Invalid fields switch their border to `nds-danger-text` and their ground to `nds-danger-subtle`, and always show a message.
- Bright sun replaces shadows with borders: solid buttons gain a 2px ink ring, banners a 2px edge in their text colour.
