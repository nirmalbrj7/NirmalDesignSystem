# Typography

Lexend sets display lines: wide, open letterforms that research links to easier reading. Atkinson Hyperlegible Next carries the interface; it was designed by the Braille Institute so that confusable letters and numerals stay distinct for readers with low vision. Atkinson Hyperlegible Mono sets record ids, coordinates and code, so a 0 never reads as an O. Noto Sans Devanagari sets Nepali one size larger with a taller line. Noto Sans JP draws only the name mark 希望. Body text starts at 17px, one step above the other themes, because NewHope is read outdoors, on small phones and by tired eyes.

## Families

| Key | CSS variable | Stack |
| --- | --- | --- |
| display | `--font-display` | `"Lexend", "Atkinson Hyperlegible Next", system-ui, sans-serif` |
| sans | `--font-sans` | `"Atkinson Hyperlegible Next", "Noto Sans Devanagari", system-ui, -apple-system, "Segoe UI", sans-serif` |
| deva | `--font-deva` | `"Noto Sans Devanagari", "Atkinson Hyperlegible Next", sans-serif` |
| mono | `--font-mono` | `"Atkinson Hyperlegible Mono", ui-monospace, "SFMono-Regular", Menlo, monospace` |
| kanji | `--font-kanji` | `"Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif` |

Load them with `fonts.css` (Google Fonts, `display=swap`) or self-host the same families. Every stack falls back to system faces of similar width.

## Type scale

The scale sits on the 4px baseline: every line height is a multiple of 4. Classes come from the tokens, so `.nds-h2` is the same everywhere.

| Style | Family | Size / line | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `.nds-display-xl` | `display` | 60px / 68px | 700 | -0.02em | Hero lines on landing and title screens. One per view. |
| `.nds-display` | `display` | 48px / 56px | 700 | -0.015em | Section openers and big numbers. |
| `.nds-h1` | `display` | 36px / 44px | 700 | -0.01em | Page title. |
| `.nds-h2` | `display` | 28px / 36px | 600 | 0 | Section title. |
| `.nds-h3` | `sans` | 22px / 30px | 700 | 0 | Card and dialog titles. |
| `.nds-h4` | `sans` | 19px / 28px | 700 | 0 | Group headings inside panels and form sections. |
| `.nds-body-lg` | `sans` | 19px / 30px | 400 | 0 | Long-form reading, guidance and consent text. |
| `.nds-body` | `sans` | 17px / 27px | 400 | 0 | Default UI and body copy. One step larger than the other themes for field reading. |
| `.nds-body-sm` | `sans` | 15px / 23px | 400 | 0 | Dense tables, helper text, metadata. The smallest size for sentences. |
| `.nds-label-lg` | `sans` | 17px / 24px | 700 | 0 | Large buttons and tabs. |
| `.nds-label` | `sans` | 15px / 20px | 700 | 0 | Buttons, field labels, menu items. |
| `.nds-label-sm` | `sans` | 13px / 18px | 700 | 0.01em | Badges, chips, compact controls. Never for sentences. |
| `.nds-overline` | `mono` | 13px / 18px | 700 | 0.06em | Eyebrows above titles, set in capitals. |
| `.nds-caption` | `mono` | 13px / 18px | 400 | 0 | Coordinates, record ids, timestamps, figure captions. |
| `.nds-code` | `mono` | 14px / 22px | 400 | 0 | Inline code, token names and field keys. |
| `.nds-deva-h` | `deva` | 30px / 46px | 700 | 0 | Nepali headings in Noto Sans Devanagari. |
| `.nds-deva-body` | `deva` | 18px / 32px | 400 | 0 | Nepali body copy, one size up from Latin body, with a taller line. |
| `.nds-kanji` | `kanji` | 44px / 48px | 700 | 0 | The theme's name mark only. Never for running text. |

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

The kanji name mark (`nds-kanji`, 希望) is the only Japanese text in the system. If a product needs Japanese copy, use a Japanese UI face (for example Noto Sans JP) at the same sizes with a 1.7 line height.

## Spatial text

In a headset, size text by angle, not pixels: body cap height at least `nds-spatial-text-angle` (1 degree), titles about 1.6 degrees. Use `nds-body-lg` and up for windows at 1.25 m, and bold weights for anything over passthrough video.
