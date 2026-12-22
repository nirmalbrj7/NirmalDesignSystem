# NewHope theme: implementation plan

> Update, December 2026: the colour choices in this plan (harbour teal, dawn apricot, warm paper) were replaced by a palette from Sanzo Wada's plates 119, 251, 2, 54 and 67. See `src/themes/newhope.md` and the changelog.

NewHope 希望 is the fifth theme of the Nirmal Design System, for disaster management, housing recovery, reconstruction, community support and non-profit organisations. Its first product is RetrofitTwin, a field data collection and case management system for housing retrofit after earthquakes.

This plan lists every milestone and task in order. Each phase was finished and checked before the next began. Status: ✓ done in this branch, ○ waiting on review or a later step.

## Name

**NewHope**, not NewBorn. "NewBorn" reads as babies and maternity care; "NewHope" says recovery and a future, and fits a reconstruction product without sounding like a slogan. The kanji is 希望 (kibō, hope), following the other themes' pattern.

## Goals and how they are measured

| Goal | Measure |
|---|---|
| Accessible | Every text pair 4.5:1 (7:1 in Bright sun), marks 3:1; 228 pairs per mode pass. Focus ring 3px. Works with screen readers, keyboard only, 200% zoom, reduced motion and forced colours. |
| Usable in the field | Controls 48px, fields and large actions 56px. Readable in direct sun. Every action works offline and says where the data is. |
| Professional | Calm palette, no decoration on data, one accent kept for progress and good news. |
| Inclusive | Plain language, many scripts (Latin, Devanagari), no colour-only meaning, typed alternatives to drawing and dragging. |
| Hopeful | Warm paper and a dawn accent, used sparingly so it still means something. |

## Phase 1. Foundations ✓

1. ✓ Write the theme's principles and voice: calm in a crisis, readable by everyone, works offline honestly, dignity first, hope rationed, many languages. (`src/themes/newhope.md`)
2. ✓ Choose source colours (harbour teal, dawn apricot, warm paper, night slate; sprout, brick, sky, concrete) and build eight primitive ramps.
3. ✓ Map all 63 colour tokens in Day, Night, Evening and Bright sun, with usage notes. (`src/themes/newhope.json`)
4. ✓ Pick type: Lexend display, Atkinson Hyperlegible Next body at 17/27, Atkinson Hyperlegible Mono, Noto Sans Devanagari, Noto Sans JP for the kanji.
5. ✓ Set radius (0 to 20px), borders (control 2px, focus 3px), shadows, motion (夜明け Yoake, no overshoot), haptics (灯 Akari), icon stroke and pattern (running bond).
6. ✓ Draw the logo: the shared N under a roof line with a rising sun; Lexend wordmark.
7. ✓ Chart palette: based on the Okabe-Ito colour-blind-safe set, darkened or lightened so each series has 3:1 on the background and surface in all four modes.
8. ✓ Run the contrast check and fix failures (one: accent hover in Day). Result: 228 pairs, 0 failures.

## Phase 2. Theme layer ✓

1. ✓ Field-ready sizes: 48px controls and touch targets, 56px fields and large actions, 17px body. (`src/themes/newhope.css`)
2. ✓ Underlined links in running text, pill badges, horizon line under page headers, gentle rise for menus and toasts.
3. ✓ Bright sun: borders instead of shadows. Reduced motion and forced colours fallbacks.
4. ✓ Playground hero for NewHope (dawn gradient, low sun, brick bond).

## Phase 3. Records components ✓

Seventeen parts that RetrofitTwin and any data collection product need, documented with live previews and styled in all five themes. (`src/components/12-records.md`)

1. ✓ Offline and sync: SyncStatus, SyncQueue, ConflictResolver.
2. ✓ Finding records: DataTable (search, select all, bulk actions, count, severity tags), FilterBar.
3. ✓ Form builder: FieldPalette, FormCanvas (select, Move up and Move down besides drag), FieldInspector with show-when rules.
4. ✓ Field capture: SeverityScale, GeoCapture, PhotoCapture, SignatureCapture (with typed-name alternative).
5. ✓ Case work: CaseTimeline, MapPanel (always paired with a list), PermissionMatrix.
6. ✓ Settings and AI: SecretField (masked key, test, status), AiSuggestion (marked not saved; a person decides).
7. ✓ Behaviour layer: select-all, secret reveal, signature pad. (`src/js/nds.js`)
8. ✓ Field icon set: 12 new icons. (`src/icons/icons.mjs`)
9. ✓ Run the package accessibility rules on every preview: no problems.

## Phase 4. Framework packages ✓

1. ✓ Core helpers: `SYNC_STATES`, `DAMAGE_LEVELS`, `geoQuality`, `formatCoords`, `wireSignature`. (`packages/core/src/records.ts`)
2. ✓ React, Vue and Angular versions of all 17 parts with the same markup. (`packages/*/src/records.*`)
3. ✓ Export them, register them in the Vue plugin, add 18 shared fixtures.
4. ✓ Make the package check read every theme in `dist/`.
5. ✓ Install the packages' listed dependencies and run `npm run build` and `npm test` in `packages/`. Fixed five type errors and a React image preload; all 81 components render the same markup in React, Vue and Angular with no accessibility problems.

## Phase 5. Guides and documentation ✓

1. ✓ UX principles, including data collection and case work. (`src/docs/21-ux-principles.md`)
2. ✓ Documentation standards. (`src/docs/22-documentation-standards.md`)
3. ✓ Accessibility: forms, records and field work. (`src/docs/19-accessibility.md`)
4. ✓ Responsive patterns for record screens. (`src/docs/08-layout-grids.md`)
5. ✓ Iconography guidance in the theme's icon block and the Field set.
6. ✓ Design tokens in every format (`dist/newhope/tokens.css`, `tokens.json`, `tokens.dtcg.json`, `figma.variables.json`, `tailwind.preset.cjs`).
7. ✓ README, packages README and CHANGELOG.

## Phase 6. Review and release ○

1. ✓ Open a pull request for review (#5). ○ Add screenshots once a headless browser is available.
2. ○ Address review comments.
3. ○ Merge to `main` (Cloudflare then deploys design-system.nirmalad.com.np). Only on the owner's go-ahead.
4. ○ Tag the release (0.6.0, packages 0.7.0). The owner's step.

## Phase 7. Adoption in RetrofitTwin ○

1. ○ Load `dist/newhope/newhope.css` (or the framework package) in the RetrofitTwin app.
2. ○ Build its screens from the Records parts: household list (DataTable, FilterBar, MapPanel), survey form (SeverityScale, GeoCapture, PhotoCapture, SignatureCapture), form builder (FieldPalette, FormCanvas, FieldInspector), case page (CaseTimeline), admin (PermissionMatrix, SecretField).
3. ○ Test with field staff on low-end Android phones, in sunlight and offline, and in Nepali.
4. ○ Feed findings back as new tokens or components here, never as one-off styles in the app.

## Risks

- **Fonts offline**: Atkinson and Lexend load from Google Fonts; an offline-first app should bundle them. The fallback stacks keep the layout readable without them.
- **Map library styling**: MapPanel styles the frame, controls and markers; the map tiles themselves come from the chosen library.
- **Damage scale words**: `DAMAGE_LEVELS` is a starting point; replace it with the assessment method the programme uses.
