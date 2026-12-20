**藤 Fuji**: Wisteria at night. Violet dusk, lavender light and one rose blossom, made for evening stories and headsets.

Nirmal Fuji is one of five themes of the Nirmal Design System, the shared language of Nirmal's products: locative stories, mixed reality research tools, studio apps and the website. All five themes share token names and components; this one sets the colours, type, shapes, motion and haptics. Release 0.8.0.

## Principles

1. **Night first, never dim.** Fuji is drawn for the dark: violet-black grounds, lavender actions, text that stays soft but always passes 4.5:1. Day is the same idea in daylight, not a different brand.
2. **One blossom.** Violet and lavender carry the work; the rose blossom appears once per screen, where the moment matters. If two things are rose, one of them is wrong.
3. **Distance, not frames.** Height is shown by distance: lighter surfaces, a 1px rim and a soft glow. Panels float; nothing is boxed in ink.
4. **Mist, not motion.** Things arrive the way mist lifts (Kasumi, 400ms, an 8px drift) and haptics flutter (Chō), never buzz. Calm is the feature.
5. **Two scripts, one voice.** English and Nepali (Devanagari) sit side by side as equals: Cormorant and Albert Sans for Latin, Martel for Nepali. Kanji appears only as the name mark 藤.

## Content fundamentals

Fuji speaks like a storyteller at dusk: quiet, warm, a little poetic, never vague. It invites rather than instructs, and it still tells people what to do next.

- Sentence case everywhere, including buttons and titles.
- Address the person as "you"; the product speaks as "we" only for the team behind it.
- Verbs first on actions, softened by the scene: "Enter story", "Listen", "Place lantern".
- Numbers as numerals with units: "4 m ahead", "12 min", "3 of 6".
- One image per sentence at most. Errors stay plain: "We lost the anchor. Look back at the trellis to find it again."
- No exclamation marks, no emoji in interface copy.

- Write English and Nepali as equals; set `lang="ne"` on Nepali text so it takes `nds-deva-body` metrics and the Mukta face.
- Buttons: "Start walk", "Place anchor", "Delete story". Empty states: say what is missing and the next step. Errors: what happened, then what to do.
- See the Content guide for numbers, dates (with Bikram Sambat where expected), units and the pattern table.

## Visual foundations

**Colour.** Fuji takes its palette from Sanzo Wada's plates 331 and 307. Dull Violet Black is the night ground, Violet is the working colour by day, Grayish Lavender A becomes the primary at night, Light Mauve and Aconite Violet tint the blossoms, and Indian Lake is the rose accent. Danger is a vermilion set well apart from the rose, so a destructive action never reads as a highlight. Peacock blue draws the focus ring and information; cobalt green marks success; cream yellow warns. Paint pages with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Set text in `nds-text` and `nds-text-muted`. Use `nds-primary` with `nds-on-primary` for the main action, `nds-accent` with `nds-on-accent` once per screen, `-subtle` grounds with `-text` foregrounds for status. Never hard-code a colour.

**Modes.** Every token has four values: Day (昼), Night (夜), Evening (夕暮れ, warm and low in blue) and Bright sun (日差し, 7:1 text, borders instead of shadows). Set `data-theme` on `<html>`; `NDS.mode.set('auto', { time: true })` follows the system, contrast preference and time of day.

**Type.** Cormorant sets display lines with high contrast and elegant italics: it shines from 36px up, and the h2 is always italic. Albert Sans carries the interface, one size up (17px body) for night reading and headsets. Martel sets Nepali with matching contrast and a taller line. JetBrains Mono labels coordinates and code. In Bright sun, display lines switch to Albert Sans ExtraBold so thin strokes never fade outdoors. Shippori Mincho appears only for the name mark 藤. Use the token classes: `nds-display-xl` once per view at most, `nds-h1` to `nds-h4` for headings, `nds-body` for UI copy, `nds-body-lg` for reading, `nds-label` for controls, `nds-caption` and `nds-overline` in mono.

**Spacing and layout.** A 4px grid. `nds-space-2` inside controls, `nds-space-4` to `nds-space-6` inside cards, `nds-space-8` between groups, `nds-space-12` between sections. 4, 8 and 12 columns at 480, 768 and 1024px; container `nds-size-container`; reading width `nds-size-measure`. Touch targets at least `nds-size-touch`, 56px in field use.

**Borders and radius.** Fuji draws edges lightly. Cards, lists, menus and dialogs use a 1px `nds-border-panel` rim in `nds-panel-edge`: a quiet grey by day, a lavender line at night. Controls keep a 2px `nds-border-control` in `nds-border`, which holds 3:1 against every ground, so fields stay findable in the dark. Dividers inside panels use the 1px hairline in `nds-border-subtle`. Fuji is round and soft: pills for buttons, chips and segmented controls; 16px inputs and menus; 24px cards; 32px dialogs, sheets and spatial windows. Badges and tooltips take 8px, checkboxes 4px. Nothing in Fuji has a sharp corner except full-bleed media.

**Elevation and material.** Elevation is distance. At night a raised layer is lighter (`nds-surface-raised` over `nds-surface` over `nds-bg`) and carries a soft, deep shadow; spatial windows add a faint lavender rim. One card per view may wear `nds-shadow-frame`, Fuji's halo: a lavender ring with a soft glow, the same light a gazed window takes in a headset. Bright sun drops every glow for solid black rings. The material is Kasumi glass: translucent violet panels with a 1px rim (`nds-glass`, `nds-glass-rim`) for spatial windows, ornaments, sticky bars and camera overlays. Flat surfaces carry everything else. The pattern is Kasumi mist, rounded bands of `nds-pattern-a` on `nds-pattern-b`, painted per mode from the theme layer. Use it for title screens and quiet headers, never under text.

**Motion.** Kasumi (霞, mist) moves like mist lifting off a hill: a fade with an 8px drift on `nds-ease-standard`, 400ms for panels and tabs, 220ms for menus and tooltips, 120ms for presses. A success ends with one soft blossom pulse, never a loop. Spatial windows take the scenic 800ms so people keep their bearings in the dark. Under reduced motion every transition collapses to a fade or an instant change.

**Haptics.** Chō (蝶, butterfly) is a vocabulary of soft flutters. The lightest touch for toggles and detents, a light tap for primary presses, two soft flutters when something commits, three rising flutters for success, two even beats for warnings, three firm beats for errors, and a fluttering rise while an anchor locks on. Fuji never uses a long buzz: in a dark room a hard vibration is louder than any sound.

**Focus and states.** Every control shows the `nds-focus` ring outside its edge. Hover darkens or tints, pressed moves down 1px, disabled uses `nds-disabled-bg` and `nds-text-disabled`, invalid uses `nds-danger-text` with a message.

## Iconography

Icons are drawn with round caps and joins at a 1.75px stroke, soft like the blossoms. Drawn on a 24px grid with 2px padding, the same set as every Nirmal theme.

From 0.4.0 Fuji keeps the shared curves and redraws its own motifs as wisteria. The sun, status marks and pins carry one accent blossom (`--nds-icon-accent`), the star becomes a five-petal flower, the guard (`tsuba`) is a wheel of petals and the wave becomes hanging racemes.

The woodblock layer, shared by all four themes, gives Fuji a night garden: racemes of wisteria hang over card media and the featured card, a moon with a ring of petals marks the featured card, and actions are pills with a diagonal violet and lilac hem. Progress is a rounded violet bar, the spinner a turning wheel of petals, and big headings use the brush face Yuji Mai. Patterns never sit under text, and every motif follows all four modes. 153 icons cover navigation, actions, status, content, media, places, spatial and MR (anchor, headset, hand, pinch, gaze, reticle states), data, system and research. Write `<i data-nds-icon="name"></i>` and the behaviour layer draws them inline in `currentColor`. Illicons (two-tone, 64px) mark features and small empty states; spot illustrations (checker, discs, the sun) mark welcome, empty, offline, error, success and onboarding. No emoji in the interface. No characters or faces in illustrations.

## Logo

The mark is a rounded tile in night violet. The N sits on it in lavender, and a hanging wisteria cluster of three blossoms falls down the right edge: two mauve blossoms and a rose tip. Below 24px the rose tip grows so the cluster survives as a dot. At night the tile turns pale lavender with a violet-black N. The wordmark is "Nirmal" in Cormorant SemiBold Italic, like the title of a poem. Use the Logos asset group or `<span data-nds-logo>`; the tile flips light on dark modes.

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
