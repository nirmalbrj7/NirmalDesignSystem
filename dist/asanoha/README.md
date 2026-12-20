**麻の葉 Asanoha**: Sakura and bamboo. Soft pink, bamboo green and a warm ember, for products that look after people.

Nirmal Asanoha is one of five themes of the Nirmal Design System, the shared language of Nirmal's products: locative stories, mixed reality research tools, studio apps and the website. All five themes share token names and components; this one sets the colours, type, shapes, motion and haptics. Release 0.8.0.

## Principles

1. **Care first.** Asanoha is for products that look after people: families, health, learning, memory. Every screen says what is safe, who can see it and how to undo.
2. **Soft colour, firm lines.** Pink, seashell and bamboo are soft; the 2px ink outline around cards, buttons and the logo is firm. Softness never costs clarity.
3. **Stickers you can press.** Buttons and cards sit on a hard 2px ink shadow. Pressing a button collapses its shadow, so a press feels like pushing a sticker flat.
4. **Grow into place.** Motion blooms (Hana, from 96 percent with a small overshoot) and haptics follow a heartbeat (Kodō): a soft double tap that says "kept safe".
5. **Two scripts, one voice.** English and Nepali (Devanagari) sit side by side: Zen Maru Gothic and Nunito Sans for Latin, Baloo 2 for Nepali, all with the same round warmth. Kanji appears only as the name mark 麻の葉.

## Content fundamentals

Asanoha speaks like a kind older sister: warm, plain and protective. It reassures first, then explains, then asks.

- Sentence case everywhere, including buttons and titles.
- Address the person as "you"; say "we" only for the team behind the product.
- Verbs first on actions: "Start story", "Add a voice", "Keep private".
- Say who can see something every time it matters: "Only family members can see this."
- Numbers as numerals: "8 min", "4 voices", "2 of 5".
- Errors never blame: "That didn't save. Your words are still here; try again when you're back online."
- No exclamation marks in errors. No emoji in interface copy.

- Write English and Nepali as equals; set `lang="ne"` on Nepali text so it takes `nds-deva-body` metrics and the Mukta face.
- Buttons: "Start walk", "Place anchor", "Delete story". Empty states: say what is missing and the next step. Errors: what happened, then what to do.
- See the Content guide for numbers, dates (with Bikram Sambat where expected), units and the pattern table.

## Visual foundations

**Colour.** Asanoha takes its palette from Sanzo Wada's plates 242 and 276: Eosine Pink for the sakura primary, Diamine Green for bamboo, Burnt Sienna for the ember accent, Seashell Pink for soft grounds, Yellow Green for the highlight, and Black for the ink outline. The primary pink is tuned one step deeper than Eosine Pink so it passes 3:1 on white; its buttons carry ink text. The ember accent is rationed. Danger is a deep crimson that sits well below the pink in lightness. In Evening the highlight turns to Light Pinkish Cinnamon, the colour of a coal. Paint pages with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Set text in `nds-text` and `nds-text-muted`. Use `nds-primary` with `nds-on-primary` for the main action, `nds-accent` with `nds-on-accent` once per screen, `-subtle` grounds with `-text` foregrounds for status. Never hard-code a colour.

**Modes.** Every token has four values: Day (昼), Night (夜), Evening (夕暮れ, warm and low in blue) and Bright sun (日差し, 7:1 text, borders instead of shadows). Set `data-theme` on `<html>`; `NDS.mode.set('auto', { time: true })` follows the system, contrast preference and time of day.

**Type.** Zen Maru Gothic sets display lines: a rounded Japanese gothic, soft at the edges and firm in the middle. Nunito Sans carries the interface with rounded details that match without being childish. Baloo 2 sets Nepali with the same round warmth and a taller line. JetBrains Mono labels data and code. Zen Maru Gothic also draws the name mark 麻の葉. Use the token classes: `nds-display-xl` once per view at most, `nds-h1` to `nds-h4` for headings, `nds-body` for UI copy, `nds-body-lg` for reading, `nds-label` for controls, `nds-caption` and `nds-overline` in mono.

**Spacing and layout.** A 4px grid. `nds-space-2` inside controls, `nds-space-4` to `nds-space-6` inside cards, `nds-space-8` between groups, `nds-space-12` between sections. 4, 8 and 12 columns at 480, 768 and 1024px; container `nds-size-container`; reading width `nds-size-measure`. Touch targets at least `nds-size-touch`, 56px in field use.

**Borders and radius.** The ink outline is Asanoha's signature. Cards, lists, tables, menus and dialogs use a 2px `nds-border-panel` in `nds-panel-edge`, ink by day and a warm grey at night. Solid and secondary buttons wear the same ink outline. Controls use a 2px `nds-border-control` in `nds-border`, which holds 3:1 against every ground. Dividers inside panels use the 1px hairline in `nds-border-subtle`. Asanoha is rounded but not bubbly: 6px chips and badges (pills where they hold one value), 12px buttons, inputs and menus, 20px cards, 28px dialogs, sheets and spatial windows. Avatars, switches and the bud are fully round. The hexagon of the logo is the one sharp shape, and its corners are rounded by the outline's join.

**Elevation and material.** Height is a hard ink shadow: 2px for resting cards, 4px for menus and hovered cards, 6px and 8px with a soft spread for dialogs and spatial windows. At night the hard shadow turns black and lighter surfaces carry most of the lift. One card per view may wear `nds-shadow-frame`, the pink sticker shadow. Bright sun removes every shadow and keeps the outlines. The material is paper with the asanoha hemp-leaf star: pink lines on a pale pink ground by day, pink on deep plum at night. The star means "grow strong", so it marks moments of care: onboarding, privacy, safety and family settings. Glass (`nds-glass`) is kept for spatial windows, ornaments, camera overlays and sticky bars.

**Motion.** Hana (花, bloom) grows things into place: menus, chips and tooltips scale from 96 percent with a small overshoot on `nds-ease-enter` over 240ms; panels and tabs take 300ms; presses 120ms. A success ends with one bud pulse. Spatial windows take 640ms. Under reduced motion every transition collapses to a fade or an instant change.

**Haptics.** Kodō (鼓動, heartbeat) is a small vocabulary built on a soft double tap. A selection tick for toggles and detents, a light tap for primary presses, the heartbeat when something is saved, a heartbeat and an echo for success, two even beats for warnings, three heavy beats for errors, and a quickening pulse while a spatial anchor locks on.

**Focus and states.** Every control shows the `nds-focus` ring outside its edge. Hover darkens or tints, pressed moves down 1px, disabled uses `nds-disabled-bg` and `nds-text-disabled`, invalid uses `nds-danger-text` with a message.

## Iconography

Icons are drawn with round caps and joins at a 2px stroke, the same weight as the ink outline. Drawn on a 24px grid with 2px padding, the same set as every Nirmal theme.

From 0.4.0 Asanoha cuts every icon in straight hexagonal facets. Status marks sit in a hexagon, the star becomes the six-point hemp-leaf star, the guard (`tsuba`) holds one inside a hexagon, the wave becomes bamboo with its nodes and a leaf, and pins carry one accent leaf (`--nds-icon-accent`).

The woodblock layer, shared by all four themes, gives Asanoha a bamboo grove under a large hemp-leaf star on card media, a hexagon star on the featured card, bevelled hexagon-cut actions and a diamond hem. Progress ends in a hexagon point, loaders turn the hemp-leaf star, and big headings use the brush face Yuji Syuku. Patterns never sit under text, and every motif follows all four modes. 153 icons cover navigation, actions, status, content, media, places, spatial and MR (anchor, headset, hand, pinch, gaze, reticle states), data, system and research. Write `<i data-nds-icon="name"></i>` and the behaviour layer draws them inline in `currentColor`. Illicons (two-tone, 64px) mark features and small empty states; spot illustrations (checker, discs, the sun) mark welcome, empty, offline, error, success and onboarding. No emoji in the interface. No characters or faces in illustrations.

## Logo

The mark is a pink hexagon, the cell the asanoha star is built from, outlined in ink on light grounds and bare on dark ones. The N sits inside in ink, and a bamboo-green bud floats at the top-right corner. Below 24px the bud grows so it survives as a dot. The wordmark is "nirmal" in lowercase Zen Maru Gothic Black: soft, round and friendly. Use the Logos asset group or `<span data-nds-logo>`; the tile flips light on dark modes.

## Components

92 components, each with a live preview and guidelines:

- **Brand**: Logo, Pattern, ModeSwitch, Icon
- **Actions**: Button, IconButton, Link
- **Inputs**: TextField, TextArea, CodeField, Select, Checkbox, Radio, Switch, Slider, SegmentedControl, ColorField, Search, DatePicker, FileUpload
- **Selection**: Chip, Badge, Avatar
- **Content**: Card, PromptCard, List, Table, Accordion, EmptyState, DescriptionList, StepList, Figure, Gallery, VideoEmbed, CodeBlock, Kbd
- **Page**: SkipLink, PageHeader, PageSection, EntryList, SiteFooter
- **Navigation**: NavBar, Sidebar, BottomNav, Tabs, Breadcrumbs, Pagination, Stepper
- **Feedback**: Banner, Toast, ProgressBar, Spinner, Skeleton, Tooltip
- **Overlays**: Dialog, Sheet, Menu, Popover, Lightbox, CommandPalette
- **Data**: Chart, Stat
- **Records**: SyncStatus, SyncQueue, ConflictResolver, DataTable, FilterBar, FieldPalette, FormCanvas, FieldInspector, SeverityScale, GeoCapture, PhotoCapture, SignatureCapture, CaseTimeline, MapPanel, PermissionMatrix, SecretField, AiSuggestion, ChoiceOther, ImageChoice, LocationFallback, ExpressionField, RevisionHistory, ReasonDialog, EditableTable, ImportReport
- **Spatial**: SpatialWindow, Ornament, AnchorLabel, Reticle, Waypoint

Components are CSS classes plus data attributes (`components/bundle.css`), with a small behaviour script (`window.NDS` in `components/bundle.js`) for icons, art, keyboard patterns, modes, haptics, toasts and charts. They work in plain HTML and in any framework.

## Using this system

- Load `tokens.css`, then `components/bundle.css` (it imports the fonts from Google Fonts), then `components/bundle.js`.
- Read a component's card before using it; the card names the classes, attributes and what you provide.
- Build only from tokens and components. When something is missing, add a semantic token rather than a literal value.
- The foundations guides cover Color, Typography, Content, Border, Corner radius, Dimensions, Elevation, Layout grids, Material, Motion, Haptics, Icons, Illicons, Illustrations, Modes, Data visualization, Logo, Spatial and MR, Accessibility, and Using in code.
