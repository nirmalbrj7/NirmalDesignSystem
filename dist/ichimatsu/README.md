**市松 Ichimatsu**: A checkered field, one red sun. Calm green work surfaces with one red accent that marks the moment that matters.

Nirmal Ichimatsu is one of five themes of the Nirmal Design System, the shared language of Nirmal's products: locative stories, mixed reality research tools, studio apps and the website. All five themes share token names and components; this one sets the colours, type, shapes, motion and haptics. Release 0.8.0.

## Principles

1. **Steady ground, one sun.** Green and ink carry the work; the carmine sun appears once per screen, where the moment matters. If two things are red, one of them is wrong.
2. **Frames, not fog.** Panels are drawn with a 2px ink edge, like manga frames: clear edges instead of soft shadows. At night the frame steps back so text leads.
3. **Practised movement.** Motion flows (Nagare, 320ms, smooth in and out) and haptics follow forms (Kata): a few exact patterns, always the same for the same meaning.
4. **Every light, every place.** The same product works by day, at night, at dusk and in direct sun, on a phone, a laptop or a headset. Modes are a promise, not decoration.
5. **Two scripts, one voice.** English and Nepali (Devanagari) sit side by side as equals. Kanji appears only as the theme's name mark.

## Content fundamentals

Ichimatsu speaks like a good field guide: calm, direct, encouraging. It tells people what is happening and what to do next, in that order.

- Sentence case everywhere, including buttons and titles.
- Address the person as "you"; the product speaks as "we" only for the team behind it.
- Verbs first on actions: "Start walk", "Place anchor", "Save draft".
- Numbers as numerals with units: "20 m", "4 min", "3 of 6".
- No exclamation marks in errors. No emoji in interface copy.
- Errors say what happened, then what to do: "Weak GPS. Step into the open or switch to image anchors."

- Write English and Nepali as equals; set `lang="ne"` on Nepali text so it takes `nds-deva-body` metrics and the Mukta face.
- Buttons: "Start walk", "Place anchor", "Delete story". Empty states: say what is missing and the next step. Errors: what happened, then what to do.
- See the Content guide for numbers, dates (with Bikram Sambat where expected), units and the pattern table.

## Visual foundations

**Colour.** Ichimatsu takes its palette from Sanzo Wada's plates 313 and 216: Diamine Green and Black for the checker, Carmine for the sun, and Yellow for the highlight marker. Green is the working colour: actions, selection and progress. Ink frames panels. Carmine is the accent and is rationed. Danger uses a deeper carmine than the accent so destructive actions never look like celebration. Paint pages with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Set text in `nds-text` and `nds-text-muted`. Use `nds-primary` with `nds-on-primary` for the main action, `nds-accent` with `nds-on-accent` once per screen, `-subtle` grounds with `-text` foregrounds for status. Never hard-code a colour.

**Modes.** Every token has four values: Day (昼), Night (夜), Evening (夕暮れ, warm and low in blue) and Bright sun (日差し, 7:1 text, borders instead of shadows). Set `data-theme` on `<html>`; `NDS.mode.set('auto', { time: true })` follows the system, contrast preference and time of day.

**Type.** Bricolage Grotesque at 85 percent width sets display lines with a hand-cut, poster energy. Hanken Grotesk carries the interface at every size. Mukta sets Nepali with matching weight and a taller line. JetBrains Mono labels coordinates, overlines and code. Shippori Mincho appears only for the kanji name mark 市松. Use the token classes: `nds-display-xl` once per view at most, `nds-h1` to `nds-h4` for headings, `nds-body` for UI copy, `nds-body-lg` for reading, `nds-label` for controls, `nds-caption` and `nds-overline` in mono.

**Spacing and layout.** A 4px grid. `nds-space-2` inside controls, `nds-space-4` to `nds-space-6` inside cards, `nds-space-8` between groups, `nds-space-12` between sections. 4, 8 and 12 columns at 480, 768 and 1024px; container `nds-size-container`; reading width `nds-size-measure`. Touch targets at least `nds-size-touch`, 56px in field use.

**Borders and radius.** The 2px ink frame is Ichimatsu's signature. Cards, lists, tables, menus and dialogs use `nds-border-panel` in `nds-panel-edge`, which is ink by day and a quiet slate at night. Controls use `nds-border-control` (2px) in `nds-border`, which holds 3:1 against every ground. Dividers inside panels use the 1px `nds-border-hairline` in `nds-border-subtle`. Ichimatsu is mostly square with softened corners: 8px controls, 12px cards, 16px dialogs and spatial windows, 4px chips and badges. The checker and tables stay square. Only avatars, switches and the sun are fully round. The motif layer cuts corners asymmetrically (`--nds-kiri-xs` to `--nds-kiri-lg`): a sharp corner where the blade enters and a softer one where it leaves.

**Elevation and material.** Elevation is mostly drawn with frames, so shadows stay small and cool by day and deepen at night. One card per view may wear `nds-shadow-frame`, the hard 4px offset shadow that reads like a printed panel. Bright sun mode removes soft shadows entirely and replaces dialog and window shadows with solid ink rings. The material is a printed textile: flat colour, crisp edges, the checker. Glass (`nds-glass`) is reserved for spatial windows, ornaments, camera overlays and sticky bars over moving content. The checker is drawn by a conic gradient with `nds-pattern-a` and `nds-pattern-b`, so it follows every mode without image files.

**Motion.** Nagare (流れ, flow) moves like water across stepping stones: smooth in and out on `nds-ease-standard`, 320ms for panels and tabs, 200ms for menus and tooltips, 120ms for presses. A success ends with one sun pulse (`nds-ease-pulse`), never a loop. Spatial windows take the scenic 720ms so people keep their bearings. Under reduced motion every transition collapses to a fade or an instant change.

**Haptics.** Kata (型, form) is a small vocabulary of practised taps. A selection tick for toggles and slider detents, a light tap for primary presses, one firm tap when something commits, a tap-then-beat for success, two even beats for warnings, three heavy beats for errors, and a rising triple while a spatial anchor locks on. The same meaning always uses the same pattern.

**Focus and states.** Every control shows the `nds-focus` ring outside its edge. Hover darkens or tints, pressed moves down 1px, disabled uses `nds-disabled-bg` and `nds-text-disabled`, invalid uses `nds-danger-text` with a message.

## Iconography

Icons are cut, not drawn: square caps, mitred joins and a 2px stroke, with every curve broken into short straight facets the way a blade cuts cloth. Small dots become diamonds and round frames become octagons. Status icons sit inside a hexagonal guard, and the sun, pins and anchors carry one solid disc in the accent colour (`--nds-icon-accent`, which falls back to the icon's own colour on solid fills). Five motif icons belong to this theme: `sun-card` (a sun on a playing card), `blade`, `tsuba` (a hexagonal sword guard), `flame` and `water`. Drawn on a 24px grid with 2px padding.

The motif layer, Ken (剣, the cut), carries the same idea into every component. Actions are cut on one corner and wear a narrow checker strip on the leading edge, with a hard ink offset that presses flat. Cards and dialogs end in a checker hem, and the featured card wears the sun. Checkboxes fill with a checker patch, radios become a red sun in a green ring, switches run on a checker track and slider thumbs are diamond guards. Progress is a drawn blade with a pointed tip, the spinner is a turning sun of rays around a red heart, and skeletons drift as a faint checker. Charts use mitred lines, diamond markers and blade-cut bars. Every motif is drawn from tokens, so it follows all four modes and passes the same contrast checks; animation stops under reduced motion. 153 icons cover navigation, actions, status, content, media, places, spatial and MR (anchor, headset, hand, pinch, gaze, reticle states), data, system and research. Write `<i data-nds-icon="name"></i>` and the behaviour layer draws them inline in `currentColor`. Illicons (two-tone, 64px) mark features and small empty states; spot illustrations (checker, discs, the sun) mark welcome, empty, offline, error, success and onboarding. No emoji in the interface. No characters or faces in illustrations.

## Logo

The mark is a rounded tile split into a 2 by 2 checker: two green quadrants, two ink quadrants. The N sits across it in white, and a small carmine sun sits in the top-right ink square. Below 24px the sun grows from 4.5 to 6 units so it survives as a dot. The wordmark is "NIRMAL" in Bricolage Grotesque ExtraBold at 85 percent width, tracked at 2 percent. Use the Logos asset group or `<span data-nds-logo>`; the tile flips light on dark modes.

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
