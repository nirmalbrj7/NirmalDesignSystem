**炎 Homura**: Flame on ivory paper. Fire red, sumi ink and gold, set like a poster, for launches, talks and anything that needs energy.

Nirmal Homura is one of five themes of the Nirmal Design System, the shared language of Nirmal's products: locative stories, mixed reality research tools, studio apps and the website. All five themes share token names and components; this one sets the colours, type, shapes, motion and haptics. Release 0.8.0.

## Principles

1. **Poster first.** Homura is set like a Taishō-era poster: ivory paper, sumi ink, fire. Big type, heavy rules, few words. Every screen has one headline and one action.
2. **One gold spark.** Fire red carries the work; gold (lemon at night) is rationed to the single moment that matters. If two things are gold, one of them is wrong.
3. **Cut like print.** Corners are square or nearly so (0, 2, 4, 8px), panels wear a 3px ink border, and raised layers sit on a hard printed offset.
4. **Ignite, then hold.** Motion rises fast and overshoots once (Moeru, 160ms), haptics strike like a drum (Taiko): one deep thump, then a light echo. Energy comes from timing, never from loops.
5. **Two scripts, one voice.** English and Nepali (Devanagari) sit side by side: Dela Gothic One and Work Sans for Latin, Teko for Nepali headings and Mukta for Nepali text. Kanji appears only as the name mark 炎.

## Content fundamentals

Homura speaks like a good stage announcer: short, bold, generous. It names the moment, then the action, and gets out of the way.

- Sentence case for text, capitals only for labels, buttons and badges (set by the type styles, never typed in capitals).
- Address the person as "you"; say "we" only for the team behind the product.
- Verbs first, two words where possible: "Go live", "Start story", "Save draft".
- Numbers as numerals with units: "25 min", "Hall B", "3 of 6".
- Energy without noise: no exclamation marks in errors, no emoji. "Mic offline. Check the cable or switch to the room mic."

- Write English and Nepali as equals; set `lang="ne"` on Nepali text so it takes `nds-deva-body` metrics and the Mukta face.
- Buttons: "Start walk", "Place anchor", "Delete story". Empty states: say what is missing and the next step. Errors: what happened, then what to do.
- See the Content guide for numbers, dates (with Bikram Sambat where expected), units and the pattern table.

## Visual foundations

**Colour.** Homura takes its palette from Sanzo Wada's plates 190 and 298: Ivory Buff for the washi paper, Black for sumi ink, Peach Red for the fire primary, Lemon Yellow for the heart of the flame, and English Red and Raw Sienna for the embers. The primary is fire, so its buttons carry ink text and an ink border. Gold is the rationed accent by day; at night it becomes Lemon Yellow. Danger is a deep crimson set apart from the fire by lightness, and every destructive action carries its icon and word. Paint pages with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Set text in `nds-text` and `nds-text-muted`. Use `nds-primary` with `nds-on-primary` for the main action, `nds-accent` with `nds-on-accent` once per screen, `-subtle` grounds with `-text` foregrounds for status. Never hard-code a colour.

**Modes.** Every token has four values: Day (昼), Night (夜), Evening (夕暮れ, warm and low in blue) and Bright sun (日差し, 7:1 text, borders instead of shadows). Set `data-theme` on `<html>`; `NDS.mode.set('auto', { time: true })` follows the system, contrast preference and time of day.

**Type.** Dela Gothic One sets display lines: a heavy poster face whose Latin and kana share the same weight. Use it for titles only, never for paragraphs. Work Sans carries the interface, plain and sturdy at 13px; labels, buttons and badges are set in its ExtraBold capitals with open tracking. Teko sets Nepali headings, condensed like the poster face, and Mukta sets Nepali text. JetBrains Mono labels times, rooms and code. Dela Gothic One also draws the name mark 炎. Use the token classes: `nds-display-xl` once per view at most, `nds-h1` to `nds-h4` for headings, `nds-body` for UI copy, `nds-body-lg` for reading, `nds-label` for controls, `nds-caption` and `nds-overline` in mono.

**Spacing and layout.** A 4px grid. `nds-space-2` inside controls, `nds-space-4` to `nds-space-6` inside cards, `nds-space-8` between groups, `nds-space-12` between sections. 4, 8 and 12 columns at 480, 768 and 1024px; container `nds-size-container`; reading width `nds-size-measure`. Touch targets at least `nds-size-touch`, 56px in field use.

**Borders and radius.** The 3px ink border is Homura's signature. Cards, lists, tables, menus and dialogs use `nds-border-panel` (3px) in `nds-panel-edge`, sumi ink by day and a warm grey at night. Solid buttons wear a 2px ink border. Controls use `nds-border-control` (2px) in `nds-border`, which holds 3:1 against every ground. The focus ring is 3px, as heavy as the rules. Homura is cut like print: 0 for most surfaces and checkboxes, 2px chips and badges, 4px buttons, inputs and menus, 8px cards, dialogs and spatial windows. Only avatars, switches and status dots are round.

**Elevation and material.** Raised layers sit on a hard printed offset: 4px for menus and popovers, 6px for dialogs, 8px for spatial windows, all in ink. Resting cards keep only their border. One card per view may wear `nds-shadow-frame`, the red print offset. At night the offset turns black and lighter surfaces carry the lift. Bright sun removes offsets and keeps the borders. The material is washi paper with a flame hem: flame tongues in `nds-pattern-a` rising from `nds-pattern-b`, only along the bottom edge of heroes and poster cards (`.nds-pattern` as a band, or `.nds-hem` on a container). Flat ivory and ink carry everything else. Glass (`nds-glass`) is kept for spatial windows, camera overlays and sticky bars over moving content.

**Motion.** Moeru (燃, to burn) ignites: elements rise fast and overshoot once on `nds-ease-enter`, 160ms for menus and tooltips, 240ms for panels and tabs, 100ms for presses. A success ends with one bright flicker (`nds-ease-pulse`), never a loop. Spatial windows take 560ms. Under reduced motion every transition collapses to a fade or an instant change.

**Haptics.** Taiko (太鼓, drum) strikes like a festival drum. A crisp tick for toggles and detents, a firm tap for primary presses, one deep thump when something commits, a thump and a light echo for success, two even beats for warnings, three heavy beats for errors, and a rising roll while a spatial anchor locks on.

**Focus and states.** Every control shows the `nds-focus` ring outside its edge. Hover darkens or tints, pressed moves down 1px, disabled uses `nds-disabled-bg` and `nds-text-disabled`, invalid uses `nds-danger-text` with a message.

## Iconography

Icons are cut with square caps and mitred joins at a heavy 2.5px stroke, to stand beside poster type. Drawn on a 24px grid with 2px padding, the same set as every Nirmal theme.

From 0.4.0 Homura cuts every icon sharp. The sun and the guard (`tsuba`) become flame wheels with a gold core (`--nds-icon-accent`), the flame is a pillar of straight tongues, the wave becomes a row of flames, the checker a row of flame teeth, and status marks sit in an octagon.

The woodblock layer, shared by all four themes, gives Homura a flame pillar in gold, orange and crimson on card media, flame wheels on the featured card, poster-sharp actions and a gold and crimson tooth hem. Progress is a blade that burns from crimson to gold, the spinner a turning flame wheel, and big headings use the brush face Yuji Boku. Patterns never sit under text, and every motif follows all four modes. 153 icons cover navigation, actions, status, content, media, places, spatial and MR (anchor, headset, hand, pinch, gaze, reticle states), data, system and research. Write `<i data-nds-icon="name"></i>` and the behaviour layer draws them inline in `currentColor`. Illicons (two-tone, 64px) mark features and small empty states; spot illustrations (checker, discs, the sun) mark welcome, empty, offline, error, success and onboarding. No emoji in the interface. No characters or faces in illustrations.

## Logo

The mark is a sumi-ink tile with 8px corners. The N sits on it in ivory, and a peach-red flame with a lemon heart rises beside the N's top-right corner. At night the tile turns ivory with an ink N; the flame keeps its colours. The wordmark is "NIRMAL" in Dela Gothic One, tracked open at 4 percent. Use the Logos asset group or `<span data-nds-logo>`; the tile flips light on dark modes.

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
