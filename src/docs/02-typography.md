# Typography

{{prose.type}}

## Families

{{gen:familyTable}}

Load them with `fonts.css` (Google Fonts, `display=swap`) or self-host the same families. Every stack falls back to system faces of similar width.

## Type scale

The scale sits on the 4px baseline: every line height is a multiple of 4. Classes come from the tokens, so `.nds-h2` is the same everywhere.

{{gen:typeTable}}

## Rules

- One `nds-display-xl` per view at most, and never in dense tools.
- Headings step down without skipping levels in the document outline, even when the visual size skips.
- Set body copy at `nds-body` (16/26). Long reading uses `nds-body-lg` and a `nds-size-measure` (68ch) column.
- Numbers that compare or update use tabular figures (`.nds-tabular`): tables, timers, stats, prices, coordinates.
- Overlines are `nds-overline` in capitals; never set other text in all capitals.
- Never go below 12px. Captions and labels at 12px are the floor, and only in `nds-caption` or `nds-label-sm`.
- Line length 45 to 75 characters for reading text.

## Nepali and other Devanagari text

- Set `lang="ne"` on Nepali text; the base styles switch to `--font-deva` with a 1.75 line height so matras and the headstroke never clip.
- Devanagari runs one size larger than Latin at the same role: use `nds-deva-body` (17/30) beside `nds-body` (16/26), and `nds-deva-h` for headings.
- Never letter-space or set Devanagari in italic or capitals styles. Keep conjuncts together: do not break words with hyphenation.
- In mixed lines, let the stack pick the face: `--font-sans` already falls back to Mukta for Devanagari glyphs.
- Numerals follow the interface language: Devanagari digits (०१२) in a fully Nepali interface, Latin digits otherwise. Never mix them in one table.

## Japanese

The kanji name mark (`nds-kanji`, {{theme.kanji}}) is the only Japanese text in the system. If a product needs Japanese copy, use a Japanese UI face (for example Noto Sans JP) at the same sizes with a 1.7 line height.

## Spatial text

In a headset, size text by angle, not pixels: body cap height at least `nds-spatial-text-angle` (1 degree), titles about 1.6 degrees. Use `nds-body-lg` and up for windows at 1.25 m, and bold weights for anything over passthrough video.
