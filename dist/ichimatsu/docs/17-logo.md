# Logo

The mark is a rounded tile split into a 2 by 2 checker: two green quadrants, two ink quadrants. The N sits across it in white, and a small carmine sun sits in the top-right ink square. Below 24px the sun grows from 4.5 to 6 units so it survives as a dot. The wordmark is "NIRMAL" in Bricolage Grotesque ExtraBold at 85 percent width, tracked at 2 percent.

## Files

The Logos asset group and `dist/ichimatsu/logos/` hold: `mark-day.svg`, `mark-night.svg`, `mark-bright.svg`, `lockup-day.svg`, `lockup-night.svg`, `wordmark-day.svg`, `wordmark-night.svg`, `favicon.svg` and `app-icon.svg` (1024px). In code, `<span data-nds-logo data-size="32" data-lockup></span>` draws it from tokens.

## Use

- Minimum size: 16px for the mark (favicon), 24px in interfaces, 96px wide for the lockup.
- Clear space: half the mark's width on every side. Nothing enters it.
- On light grounds use the day mark; on dark grounds the night mark (light tile); in Bright sun the bright mark. On photos, place the mark on a solid `nds-surface` chip.
- The lockup reads mark then wordmark, the wordmark's cap height at 40 percent of the mark.

## Do not

- Recolour the tile, the motif, the N or the accent mark.
- Put the mark on the pattern, on busy photos, or inside another shape.
- Stretch, rotate, outline, add shadows or effects.
- Rebuild the wordmark in another font.
- Use the old navy tile mark beside this one. The four themes share the N; the tile, its motif and the accent mark tell them apart. In Ichimatsu the motif is a 2 by 2 checker with a red sun.
