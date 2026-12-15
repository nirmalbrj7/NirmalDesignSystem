# Typography

Dela Gothic One sets display lines: a heavy poster face whose Latin and kana share the same weight. Use it for titles only, never for paragraphs. Work Sans carries the interface, plain and sturdy at 13px; labels, buttons and badges are set in its ExtraBold capitals with open tracking. Teko sets Nepali headings, condensed like the poster face, and Mukta sets Nepali text. JetBrains Mono labels times, rooms and code. Dela Gothic One also draws the name mark 炎.

## Families

| Key | CSS variable | Stack |
| --- | --- | --- |
| display | `--font-display` | `"Dela Gothic One", "Work Sans", "Teko", system-ui, sans-serif` |
| sans | `--font-sans` | `"Work Sans", "Mukta", system-ui, -apple-system, "Segoe UI", sans-serif` |
| deva | `--font-deva` | `"Teko", "Mukta", "Noto Sans Devanagari", sans-serif` |
| mono | `--font-mono` | `"JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace` |
| kanji | `--font-kanji` | `"Dela Gothic One", "Hiragino Sans", "Yu Gothic", sans-serif` |

Load them with `fonts.css` (Google Fonts, `display=swap`) or self-host the same families. Every stack falls back to system faces of similar width.

## Type scale

The scale sits on the 4px baseline: every line height is a multiple of 4. Classes come from the tokens, so `.nds-h2` is the same everywhere.

| Style | Family | Size / line | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `.nds-display-xl` | `display` | 80px / 80px | 400 | -0.01em | Hero lines on marketing and title screens. One per view. |
| `.nds-display` | `display` | 60px / 64px | 400 | 0 | Section openers and big numbers. |
| `.nds-h1` | `display` | 46px / 52px | 400 | 0 | Page title. |
| `.nds-h2` | `display` | 32px / 40px | 400 | 0 | Section title. |
| `.nds-h3` | `sans` | 22px / 30px | 800 | 0 | Card and dialog titles. |
| `.nds-h4` | `sans` | 20px / 28px | 800 | 0 | Group headings inside panels. |
| `.nds-body-lg` | `sans` | 18px / 30px | 400 | 0 | Long-form reading and narrative text. |
| `.nds-body` | `sans` | 16px / 26px | 400 | 0 | Default UI and body copy. |
| `.nds-body-sm` | `sans` | 14px / 22px | 400 | 0 | Dense tables, helper text, metadata. |
| `.nds-label-lg` | `sans` | 16px / 24px | 800 | 0.04em | Large buttons and tabs, set in capitals. |
| `.nds-label` | `sans` | 14px / 20px | 800 | 0.05em | Buttons, field labels, menu items, set in capitals. |
| `.nds-label-sm` | `sans` | 12px / 16px | 800 | 0.06em | Badges, chips, compact controls, set in capitals. |
| `.nds-overline` | `mono` | 12px / 16px | 600 | 0.12em | Eyebrows above titles, set in capitals. |
| `.nds-caption` | `mono` | 12px / 16px | 400 | 0 | Coordinates, timestamps, figure captions. |
| `.nds-code` | `mono` | 14px / 22px | 400 | 0 | Inline code and token names. |
| `.nds-deva-h` | `deva` | 36px / 44px | 600 | 0 | Nepali headings in Teko, condensed like the poster face. |
| `.nds-deva-body` | `sans` | 17px / 30px | 400 | 0 | Nepali body copy in Mukta, through the sans stack. |
| `.nds-kanji` | `kanji` | 48px / 48px | 400 | 0 | The theme's name mark only. Never for running text. |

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

The kanji name mark (`nds-kanji`, 炎) is the only Japanese text in the system. If a product needs Japanese copy, use a Japanese UI face (for example Noto Sans JP) at the same sizes with a 1.7 line height.

## Spatial text

In a headset, size text by angle, not pixels: body cap height at least `nds-spatial-text-angle` (1 degree), titles about 1.6 degrees. Use `nds-body-lg` and up for windows at 1.25 m, and bold weights for anything over passthrough video.
