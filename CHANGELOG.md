# Changelog

## Unreleased (NewHope for disaster resilience)

NewHope is redrawn for disaster-resilience work, with its colours now taken from Sanzo Wada's plates like the other four themes.

- **Palette**: plates 119 (Light Glaucous Blue, Dark Tyrian Blue), 251 (Red, Yellow, Diamine Green, Slate Color), 2 (Yellow Orange), 54 (Benzol Green) and 67 (Olympic Blue). Each Wada colour sits unchanged on its ramp; `scripts/newhope-palette.mjs` builds the ramps and the colour tokens.
- **No yellow grounds**: warm paper, the apricot hero wash and brown Evening grounds are gone. Day is a cool mist (`#F3F8FA`) with white surfaces; Evening is neutral graphite with little blue light.
- **Safety-tag status colours**: safe is Diamine Green, caution is Yellow Orange, unsafe is Wada's Red, following the green, yellow and red building-safety tags. They also differ in lightness, so they stay apart under protanopia, deuteranopia and in greyscale (checked by simulation), and always come with an icon shape and a word.
- **Primary and accent**: Dark Tyrian Blue (12.8:1 with white) by day and Light Glaucous Blue on dark grounds. Benzol Green is the one lifeline accent and never a status. Olympic Blue is info and the focus ring. The Yellow Orange beacon appears only in the logo.
- **Banners**: a 6px solid status edge, a status-coloured title and icon, and body text at full contrast for reading in glare.
- **Primitives renamed**: `teal`, `dawn`, `stone`, `sprout`, `sky`, `amber`, `brick`, `paper` are now `tyrian`, `glaucous`, `slate`, `benzol`, `olympic`, `diamine`, `signal`, `crimson`. Semantic token names are unchanged.
- **Contrast**: 232 pairs, 0 failures in Day, Night, Evening and Bright sun.

## Unreleased (playground)

The live playground is now a playground for every component, not only a gallery.

- **Every card**: a line that says what you just did (pressed, typed, chose), **Show code** with the card's HTML and a copy button, and **Reset** to put the preview back.
- **Demo behaviour**: input chips and filters can be removed, banners and suggestions dismissed, table columns sorted, editable rows added and removed, rules added and removed, form fields selected and moved, lightbox pictures paged, and code blocks copied.
- **Links in previews** no longer jump to the top of the page; navigation demos move their current item instead.
- **Contents**: the side list marks the section in view. On phones, where the list was hidden, a **Contents** button opens it.
- **Phones**: the top bar is about half as tall, the mode switch shows icons without a scroll bar, and the Ichimatsu title no longer runs into the flame.
- **Packages README** lists the packages at 0.8.0.

## 0.8.0 (Records for corrections and imports)

Eight new **Records** components, taken from what RetrofitTwin's forms and admin screens needed. Each has docs, a live preview and styles in all five themes.

- **ChoiceOther**: a choice whose "Other" option reveals a "Your own answer" box under it.
- **ImageChoice**: answer by picking a picture card; the label is always shown, and a card whose picture fails shows the label alone.
- **LocationFallback**: shown when photos were taken without a location; counts them and offers "Use my location" or typed coordinates.
- **ExpressionField**: a monospaced formula box for show-when rules and calculations that names unknown functions and suggests the nearest one.
- **RevisionHistory**: earlier versions of a submitted record, newest first, with who, when, the reason and the changed questions.
- **ReasonDialog**: a dialog that asks why before correcting or reopening a record; the reason goes into the history.
- **EditableTable**: a table of inputs with add and remove rows and a problem written in the row.
- **ImportReport**: the check of a spreadsheet before import: totals, problems by row, warnings, then confirm.
- The React, Vue and Angular packages do not have these eight yet; use the markup from the docs.
- **Contrast**: all pairs still pass in every theme.

## 0.7.0 (charts for programmes) and packages 0.8.0

- **Four chart types**: `stack` (parts of a whole, with `data-percent` for shares), `funnel` (ordered steps with the share of the first), `range` (low, median, high) and `heatmap` (one hue in five steps). They work in every theme and in the React, Vue and Angular `Chart`.
- **Missing and withheld values**: `null` draws a gap and is written with your words (`data-empty`), never as zero. `muted` series take the grey for context.
- **Charts on their own**: `dist/charts.js`, `dist/charts.css` and `dist/charts.d.ts` hold the charts and Stat for apps that bring their own component library.
- **NewHope chart order**: the same five colours now run teal, vermilion, blue, ochre, purple. Teal and blue next to each other were too alike, above all for colour-blind readers. A chart with two or more series changes colour.
- **Fixes**: a chart redrawn after a change of width keeps its newest data, crowded month names are thinned out, and names at line ends no longer overlap.
- **Checks**: the contrast test now covers numbers on the darkest heatmap step, in every theme and mode.
- **Windows**: the design system, its contrast test and the framework packages now build there too.

## 0.6.0 (NewHope theme and Records) and packages 0.7.0

A fifth theme, **NewHope 希望**, for disaster management, housing recovery, reconstruction, community support and non-profit work, and a new **Records** group of 17 components for field data collection, case management and form building. NewHope was chosen over "NewBorn", which reads as babies and maternity care.

- **NewHope 希望 (harbour and dawn)**: harbour teal for action, warm paper grounds, night slate text and one dawn apricot accent kept for progress and good news. Status uses sprout green, brick, sky and amber, always with an icon and words. Lexend for headings, Atkinson Hyperlegible Next for body text at 17px, Atkinson Hyperlegible Mono for case ids, Noto Sans Devanagari for Nepali and Hindi. Soft 6 to 14px corners, 2px control borders, a 3px focus ring, calm motion with no overshoot (夜明け Yoake), quiet haptics (灯 Akari) and a running-bond brick pattern. Logo: the shared N under a roof line with a rising sun. Day is the home mode; Bright sun is tuned for field work.
- **Field-ready sizes**: NewHope sets controls to 48px (56px for large and for fields), touch targets to 48px, and underlines links in text.
- **Records**: SyncStatus, SyncQueue, ConflictResolver, DataTable (search, select all with indeterminate state, bulk actions, count, severity tags), FilterBar, FieldPalette, FormCanvas (select a field, Move up and Move down buttons as well as drag), FieldInspector with show-when rules, SeverityScale (number, shape and word for each grade), GeoCapture (accuracy in words and metres), PhotoCapture (named slots that open the camera), SignatureCapture (consent text, signature pad and a typed-name alternative), CaseTimeline, MapPanel (controls, markers, clusters, legend), PermissionMatrix, SecretField (masked key, show toggle, test and status) and AiSuggestion (marked "not saved", with source and accept, edit, dismiss). Each has docs, a live preview and styles in all five themes.
- **Behaviour layer**: select-all checkboxes keep row selection and `aria-selected` in step (`nds:select`), secret fields toggle between hidden and shown (`aria-pressed`, label and icon change), and signature pads draw with finger, pen or mouse (`nds:signature`).
- **Icons**: a Field set of 12: `house-crack`, `hard-hat`, `hammer`, `clipboard`, `checklist`, `sync`, `key`, `hand-heart`, `signature`, `sparkle`, `form` and `gps-fix` (153 icons in all).
- **Guides**: new UX principles (trauma-informed forms, offline as normal, people not cases, humans decide, audit trails) and documentation standards for every theme; accessibility adds forms, records and field work; layout grids add responsive patterns for list and detail, forms, dashboards, builders and tables.
- **Build**: the colour guide lists a theme's own source colours when it has no Wada plates, and guides no longer assume four themes.
- **Packages 0.7.0**: the 17 Records components in React, Vue and Angular with the same markup, plus core helpers `SYNC_STATES`, `DAMAGE_LEVELS`, `geoQuality`, `formatCoords` and `wireSignature`. The package check now reads every theme in `dist/`, and 81 shared fixtures cover the new parts.
- **Contrast**: all 228 pairs pass in every theme, NewHope included.

## 0.5.0 (page parts) and packages 0.6.0

Fourteen components for content sites, found by rebuilding nirmalad.com.np on the system. Each has docs, a live preview, styles in all four themes and React, Vue and Angular versions with the same markup.

- **Page**: SkipLink, PageHeader (overline, lede, actions and an aside that sits beside the title on wide screens), PageSection (heading in its own column), EntryList and Entry (dated items with milestones), SiteFooter.
- **Content**: DescriptionList (rows or large-value tiles), StepList (numbered method steps), Figure (picture, caption, credit, optional zoom), Gallery (grid or scrolling strip), VideoEmbed (privacy-friendly, loads on play), CodeBlock (copy button with a spoken confirmation), Kbd.
- **Overlays**: Lightbox (always dark, arrows, zoom, thumbnails, focus returns on close) and CommandPalette (combobox and listbox with grouped results and arrow-key selection).
- **Woodblock layer**: checker hems, sun overlines, ink offset shadows and kiri corners for every new part, with bright-mode and forced-colors fallbacks.
- **Fix**: ghost buttons inside a coloured nav bar now use the bar's on-colour, so a Search button there stays readable.
- **DescriptionList** stacks each term above its value when its space is narrower than 24rem.
- **Checks**: 63 shared fixtures now render the same markup in all three frameworks. Contrast: all 228 pairs per theme still pass.

## Unreleased (React, Vue and Angular packages)

- **Framework packages**: `packages/` adds `@nirmal/design-system-react`, `-vue` and `-angular` 0.5.0, each with all 65 components written natively, plus a shared `-core`. They load any of the four themes and work with server rendering.
- **Checks**: 49 shared fixtures render the same classes, roles and ARIA in all three frameworks, with labelled controls, valid ARIA and resolvable id references.
- **Fixes**: the playground's theme menu now shows the theme that is loaded, and calendar days use `aria-pressed` in a plain grid of buttons instead of an incomplete ARIA grid.

## 0.4.0 (woodblock layer for every theme)

The ink and woodblock treatment that Ichimatsu wore in 0.3.0 is now a shared layer, and Fuji, Asanoha and Homura each get their own art on top of it. All artwork is original and drawn from tokens.

- **Shared layer**: `src/themes/_woodblock.css` holds the ink and woodblock treatment for every component. A theme opts in with `"layer": "woodblock"` and adds its own art in `src/themes/<id>.css`. Ichimatsu's output is unchanged.
- **Fuji 藤**: a night garden of hanging wisteria, a moon with a ring of petals, pill actions with a diagonal violet and lilac hem, a rounded violet progress bar, a turning petal-wheel spinner, and the brush face Yuji Mai on big headings. Icons keep their curves, with blossom accents.
- **Asanoha 麻の葉**: a bamboo grove under a pink hemp-leaf star, a hexagon star emblem, bevelled hexagon-cut actions and a diamond hem, and the brush face Yuji Syuku. Every icon is cut in hexagonal facets, with a hemp-leaf star and bamboo glyphs.
- **Homura 炎**: a flame pillar in gold, orange and crimson, flame-wheel emblems, poster-sharp actions with a flame-tooth hem, a blade progress bar that burns from crimson to gold, and the brush face Yuji Boku. Every icon is cut sharp, with flame wheels and a gold core.
- **Charts**: theme markers and bar ends (`chart.marker`, `chart.bar`) for all four themes.
- **Access**: on every theme and mode, text never sits on a pattern, actions keep a 44px hit area, focus rings stay visible, badges and danger buttons pass contrast, motion stops under reduced motion and forced-colors mode falls back to plain system colours.
- Contrast: all 228 pairs per theme still pass, plus 369 extra checks on the new art.

## 0.3.0 (Ichimatsu motif layer)

Ichimatsu now commits to its motifs on every component: the checkered coat, a red sun on a playing card, a blade with a hexagonal guard, water and flame. All of it is original artwork drawn from tokens.

- **Icons**: all 136 icons redrawn for Ichimatsu in a blade-cut style (faceted curves, diamond dots, octagon frames), with hand-drawn sun, home, flag, status, pin and anchor icons that carry an accent disc. Five new motif icons: `sun-card`, `blade`, `tsuba`, `flame` and `water`.
- **Motif layer (剣 Ken, the cut)**: cut corners, checker strips and hems, ink offset shadows and sun details across all 50 components, from buttons, inputs and badges to navigation, overlays and spatial elements.
- **Loaders**: a blade progress bar with a pointed tip and a slash for indeterminate work, a turning sun spinner and a drifting checker skeleton. Motion stops under reduced motion.
- **Charts**: mitred lines, diamond markers and blade-cut bars, set from the theme (`chart.marker`, `chart.bar`).
- **Build**: themes may add `src/themes/<id>.css` and `src/themes/<id>.icons.mjs`. `NDS.theme.icons` replaces shared drawings, and `NDS.refresh()` repaints icons and charts.
- Contrast: all 228 pairs per theme still pass.

## 0.2.0 (all four themes)

Fuji, Asanoha and Homura join Ichimatsu. Each product can now pick one of four complete themes.

- **Fuji 藤**: wisteria at night. Wada plates 331 and 307: violet, mauve and lavender with one rose accent and vermilion for danger. Cormorant italic display over Albert Sans, Martel for Devanagari and Shippori Mincho for kanji. Pill-shaped controls, soft shadows, slow mist motion (霞 Kasumi) and light haptics (蝶 Chō). Night is the home mode.
- **Asanoha 麻の葉**: sakura and bamboo. Plates 242 and 276: eosine pink, bamboo green and burnt sienna. Zen Maru Gothic and Nunito Sans, Baloo 2 for Devanagari. Ink-outlined sticker buttons that press flat, a hexagon mark, bouncy motion (花 Hana) and heartbeat haptics (鼓動 Kodō).
- **Homura 炎**: flame on ivory paper. Plates 190 and 298: fire red, lemon, gold and sumi ink. Dela Gothic One and Work Sans, Teko for Devanagari headings. Square corners, 3px ink borders, print-offset shadows, uppercase labels, quick motion (燃 Moeru) and strong haptics (太鼓 Taiko).
- **Every theme in every mode**: 228 contrast pairs per theme pass (4.5:1 text, 7:1 in Bright sun, 3:1 marks). Each theme's chart palette passes every palette check, colour-vision separation included, on the background and surface of all four modes.
- **Theme layer**: logos, wordmarks, patterns and the logo tile now come from the theme. Illustrations draw their floor from the theme's pattern: checker, mist, hemp leaf or flame hem.
- **Docs**: the foundation guides name each theme's own accent, status hues, panel edge, motif and home mode.
- **Design System cards** are sized per theme.

## 0.1.0 (Ichimatsu)

First release of the Nirmal Design System, with the Ichimatsu theme complete.

- **Theme Ichimatsu 市松**: colours from Sanzo Wada plates 313 and 216, with green ramps, a carmine accent, slate neutrals and supporting blue, amber and teal.
- **Four modes**: Day, Night, Evening and Bright sun. Every semantic colour has a value in each mode; 228 contrast pairs pass (4.5:1 for text, 7:1 in Bright sun, 3:1 for marks).
- **Foundations**: Border, Color, Content, Corner radius, Dimensions, Elevation, Layout grids, Material, Haptics, Icons, Illicons, Illustrations, Motion and Typography, plus Modes, Data visualization, Logo, Spatial and MR, Accessibility and Using in code.
- **50 components** across Brand, Actions, Inputs, Selection, Content, Navigation, Feedback, Overlays, Data and Spatial.
- **Assets**: the Nirmal mark, lockups and an app icon; 136 icons; 20 illicons; 9 spot illustrations (Day and Night); traditional pattern tiles.
- **Outputs**: CSS tokens, a JSON token file, DTCG tokens, Figma variables, a Tailwind preset, the component CSS and the behaviour script `window.NDS`.
