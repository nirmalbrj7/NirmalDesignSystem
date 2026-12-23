**希望 NewHope**: Dark Tyrian Blue and Light Glaucous Blue from Sanzo Wada's plates. A calm, high-legibility theme for disaster resilience: damage assessment, shelter, reconstruction and community recovery in the field.

Nirmal NewHope is one of five themes of the Nirmal Design System, the shared language of Nirmal's products: locative stories, mixed reality research tools, studio apps and the website. All five themes share token names and components; this one sets the colours, type, shapes, motion and haptics. Release 0.8.0.

## Principles

1. **Calm in a crisis.** NewHope is for people working after a disaster: field assessors, engineers, case workers, volunteers and the households they serve. Screens stay quiet, say what happened in plain words and never add alarm that the facts do not.
2. **Readable by everyone, everywhere.** Atkinson Hyperlegible was drawn for low vision, so similar letters (I, l, 1; O, 0) are easy to tell apart on a cracked phone in the sun. Body text starts at 17px, touch targets at 48px, focus rings at 3px, and Bright mode holds 7:1.
3. **Works offline, says so honestly.** Every record shows where it lives: saved on this device, waiting to sync, synced or in conflict. Nothing is lost silently, and nothing claims to be sent before it is.
4. **Dignity first.** People are households and neighbours, not cases or victims. Interfaces ask only what is needed, say who will see it and why, and let people correct their own records.
5. **Signals people already know.** Safe, caution and unsafe use the green, yellow and red of the building-safety tags put up after earthquakes, and nothing else on the screen borrows those colours. Each status also has its own lightness, icon shape and word, so it reads in glare, in greyscale and for colour-blind people. Dark Tyrian Blue carries action; Benzol Green is the one lifeline accent; the Yellow Orange beacon lives only in the logo.
6. **Many languages, one voice.** English and Nepali (Devanagari) sit side by side at the same weight, with Nepali one size up. The only Japanese is the name mark 希望, kibō, hope.

## Content fundamentals

NewHope speaks like a steady, kind field coordinator: plain, respectful and practical. It says what happened, what it means and what to do next.

- Sentence case everywhere, including buttons and titles.
- Address the person as "you". Call people households, families, owners or residents, never victims or beneficiaries.
- Verbs first on actions: "Start assessment", "Add photo", "Sync now", "Assign engineer".
- Say where data lives and who can see it: "Saved on this phone. It will send when you are back online." "Only your team and the household can see this."
- Numbers as numerals with units: "3 of 12 sections", "1,284 homes", "± 6 m".
- Errors never blame and always keep work: "That didn't send. Your answers are safe on this phone. We'll try again when you're online."
- Plain words over jargon: "unsafe to enter" before "red-tagged"; explain any technical term the first time.
- No exclamation marks, no emoji and no humour in interface copy. Celebrate quietly: "Home marked complete."

- Write English and Nepali as equals; set `lang="ne"` on Nepali text so it takes `nds-deva-body` metrics and the Mukta face.
- Buttons: "Start walk", "Place anchor", "Delete story". Empty states: say what is missing and the next step. Errors: what happened, then what to do.
- See the Content guide for numbers, dates (with Bikram Sambat where expected), units and the pattern table.

## Visual foundations

**Colour.** NewHope's colours come from five of Sanzo Wada's combinations in *A Dictionary of Color Combinations*:

- **Plate 119, Light Glaucous Blue and Dark Tyrian Blue.** Dark Tyrian Blue `#12354E` is the primary by day and holds 12:1 with white text. Light Glaucous Blue `#A5C8D1` becomes the primary on dark grounds, the text highlight and the brick-pattern mortar. Grounds are a cool mist (`nds-slate-50`, `#F3F8FA`) with white surfaces: no paper, cream or beige, so pages stay clean in sunlight and never look yellow.
- **Plate 251, Red, Yellow, Diamine Green and Slate Color.** This plate is the safety-tag set: Diamine Green `#1A7444` for safe and done, Red `#A72144` for unsafe and destructive, and Slate Color `#34454C`, whose hue tints every grey so neutrals read cool. Its pure Yellow is cited but not used for interface colour, because it cannot hold contrast as text.
- **Plate 2, Yellow Orange and Dark Tyrian Blue.** Yellow Orange `#F99D1B` is caution (restricted use, weak signal, needs checking) as a light fill with dark text, and the beacon in the logo, set on its own Dark Tyrian Blue tile exactly as the plate pairs them.
- **Plate 54, Benzol Green and Light Glaucous Blue.** Benzol Green `#00978D` is the lifeline accent: the next visit, a live marker, a notification dot. It is never used for a status.
- **Plate 67, Olympic Blue and Dark Tyrian Blue.** Olympic Blue `#5A82B3` is information and the focus ring, a separate hue from the primary.

Each Wada colour sits unchanged on its own ramp step (for example `nds-tyrian-900` is Dark Tyrian Blue and `nds-signal-400` is Yellow Orange); the other steps are an OKLCH lightness ladder at the same hue, made by `scripts/newhope-palette.mjs`. Status colours are separated by lightness as well as hue: by day danger is darkest (white text), safe is mid (dark text) and caution is lightest (dark text), so the three stay apart under protanopia, deuteranopia and tritanopia and in greyscale. Every status still pairs colour with an icon shape and a word. Evening keeps little blue light with neutral graphite grounds rather than brown ones. Bright sun holds 7:1 for all text. Paint pages with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Set text in `nds-text` and `nds-text-muted`. Use `nds-primary` with `nds-on-primary` for the main action, `nds-accent` with `nds-on-accent` once per screen, `-subtle` grounds with `-text` foregrounds for status. Never hard-code a colour.

**Modes.** Every token has four values: Day (昼), Night (夜), Evening (夕暮れ, warm and low in blue) and Bright sun (日差し, 7:1 text, borders instead of shadows). Set `data-theme` on `<html>`; `NDS.mode.set('auto', { time: true })` follows the system, contrast preference and time of day.

**Type.** Lexend sets display lines: wide, open letterforms that research links to easier reading. Atkinson Hyperlegible Next carries the interface; it was designed by the Braille Institute so that confusable letters and numerals stay distinct for readers with low vision. Atkinson Hyperlegible Mono sets record ids, coordinates and code, so a 0 never reads as an O. Noto Sans Devanagari sets Nepali one size larger with a taller line. Noto Sans JP draws only the name mark 希望. Body text starts at 17px, one step above the other themes, because NewHope is read outdoors, on small phones and by tired eyes. Use the token classes: `nds-display-xl` once per view at most, `nds-h1` to `nds-h4` for headings, `nds-body` for UI copy, `nds-body-lg` for reading, `nds-label` for controls, `nds-caption` and `nds-overline` in mono.

**Spacing and layout.** A 4px grid. `nds-space-2` inside controls, `nds-space-4` to `nds-space-6` inside cards, `nds-space-8` between groups, `nds-space-12` between sections. 4, 8 and 12 columns at 480, 768 and 1024px; container `nds-size-container`; reading width `nds-size-measure`. Touch targets at least `nds-size-touch`, 56px in field use.

**Borders and radius.** NewHope's panels have a quiet 1px `nds-border-panel` edge in `nds-panel-edge` and a soft, close shadow, so dense case screens do not look like a grid of boxes. Controls are firm: inputs, checkboxes, radios and secondary buttons use a 2px `nds-border-control` in `nds-border`, which holds 3:1 against every ground. The focus ring is 3px, one pixel wider than in other themes, with a 2px gap. Dividers inside panels use the 1px hairline in `nds-border-subtle`. NewHope is gently rounded: 6px chips and badges, 10px buttons, inputs, menus and form-builder fields, 14px cards, panels and tables, 20px dialogs and sheets. Avatars, switches, status dots and the sync pill are fully round. Maps and photos run square to the edge.

**Elevation and material.** Height is a soft, close shadow: 1px for resting cards, 4px for menus, sticky bars and hovered cards, 12px and 24px for dialogs and full-screen sheets. At night shadows deepen and lighter surfaces carry most of the lift. One card per screen may wear `nds-shadow-frame`, the lifeline rule: a 4px Benzol Green top edge for the thing that matters most now, such as the next visit or the household's progress. Bright sun removes every shadow and draws a black outline on dialogs instead. The material is a cool mist with a running bond: the brick-course pattern of a wall being rebuilt, in Light Glaucous Blue mortar on mist by day and blue-slate at night. It marks moments of progress and welcome: onboarding, empty states, a completed home. It never sits under text, forms, maps or data. Glass (`nds-glass`) is kept for sticky bars, map overlays and camera overlays.

**Motion.** Yoake (夜明け, dawn) lets things rise gently into place: menus, chips and tooltips rise 4px and fade in over 180ms on `nds-ease-enter`, with no overshoot or bounce, because bouncing feels flippant in a crisis and can upset people with vestibular disorders. Panels and tabs take 240ms, dialogs 320ms, presses 120ms. Map fly-to and location lock take 560ms. Sync spinners turn slowly. Under reduced motion every transition becomes an instant change or a plain fade and spinners stop.

**Haptics.** Akari (灯, lamplight) is soft by default and firm when it counts. A selection tick for toggles and detents, a light tap for primary presses, two soft taps when a record is saved on the device, a tap and a longer glow when it has synced, and two firm beats for warnings and three heavy beats for errors, strong enough to feel through work gloves. A quickening pulse plays while a GPS fix or spatial anchor locks on. Haptics never replace a visible message.

**Focus and states.** Every control shows the `nds-focus` ring outside its edge. Hover darkens or tints, pressed moves down 1px, disabled uses `nds-disabled-bg` and `nds-text-disabled`, invalid uses `nds-danger-text` with a message.

## Iconography

Icons are drawn with round caps and joins at a 2px stroke on a 24px grid with 2px padding, the same set as every Nirmal theme. NewHope adds field and recovery icons that every theme can use: house-crack, hard hat, hammer, clipboard, checklist, sync, cloud-off, layers, key and hand-heart. Icons in NewHope are always paired with a visible label in navigation and actions; icon-only buttons need an accessible name and a tooltip. Status icons differ in shape as well as colour: a circle-check for success, a triangle for warning, an octagon for danger and a circle-i for information.

NewHope uses no woodblock layer. Its own layer adds 48px touch targets, underlined links, a status edge on banners, the lifeline rule on the featured card and a blue-to-teal horizon line under page headers. 153 icons cover navigation, actions, status, content, media, places, spatial and MR (anchor, headset, hand, pinch, gaze, reticle states), data, system and research. Write `<i data-nds-icon="name"></i>` and the behaviour layer draws them inline in `currentColor`. Illicons (two-tone, 64px) mark features and small empty states; spot illustrations (checker, discs, the sun) mark welcome, empty, offline, error, success and onboarding. No emoji in the interface. No characters or faces in illustrations.

## Logo

The mark is a rounded Dark Tyrian Blue tile with a roof line drawn over the N in Light Glaucous Blue, like a home rebuilt, and a Yellow Orange beacon at the top-right corner: plate 2's pairing, unchanged. On dark grounds the tile turns Light Glaucous Blue and the roof and N turn deep blue. Below 24px the beacon grows so it survives as a dot. The wordmark is "nirmal" in lowercase Lexend Bold: open, plain and steady. Use the Logos asset group or `<span data-nds-logo>`; the tile flips light on dark modes.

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
