# Color

{{prose.color}}

## Rules

- Paint grounds with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Never invent greys: every neutral is a token.
- Set text in `nds-text`; secondary copy in `nds-text-muted`. Both hold 4.5:1 on `nds-bg`, `nds-bg-subtle`, `nds-surface` and `nds-surface-raised` in Day, Night and Evening, and 7:1 in Bright sun.
- Use `nds-primary` for the main action, selection and progress. Put text on it in `nds-on-primary`, never literal white: in Night and Evening the primary lightens and takes dark text.
- Ration `nds-accent`, {{theme.words.accent}}: one per screen. It is never a status colour and never a second primary.
- Status always pairs a colour with an icon and a word. Use `-subtle` grounds with `-text` foregrounds for banners and badges; solids (`nds-success`, `nds-danger`) only for small fills with their `nds-on-` text.
- {{theme.words.statusHues}} Never let colour carry the meaning alone: the icon and the word do.
- Focus is always `nds-focus`, a separate hue from primary so the ring is visible on primary buttons.
- Code against semantic tokens. Primitives (`{{theme.words.primitiveExample}}`) exist for charts, illustrations and new semantic tokens, not for components.

## Source colours

{{gen:sourceList}}

## Semantic tokens by mode

### Grounds and surfaces
{{gen:colorTable nds-bg,nds-surface,nds-scrim,nds-glass}}

### Borders and text
{{gen:colorTable nds-border,nds-panel-edge,nds-text,nds-link,nds-focus,nds-highlight,nds-on-highlight}}

### Action and accent
{{gen:colorTable nds-primary,nds-on-primary,nds-accent,nds-on-accent,nds-disabled}}

### Status
{{gen:colorTable nds-success,nds-on-success,nds-warning,nds-on-warning,nds-danger,nds-on-danger,nds-info,nds-on-info}}

### Brand, pattern and spatial
{{gen:colorTable nds-pattern,nds-logo,nds-anchor}}

## Primitive ramps

Ten steps per hue in OKLCH, 50 lightest to 900 darkest, with {{gen:keyColourNote}} sitting on its nearest step.

{{gen:primitivesTable}}

{{gen:otherPrimitives}}

## Contrast

Every pair is tested by `npm test` (`scripts/check-contrast.mjs`) in every mode. Text needs 4.5:1 (7:1 in Bright sun); control borders, focus rings, chart marks and primary fills need 3:1.

{{gen:contrastSummary}}

The full table is in `contrast-report.md` beside the tokens.
