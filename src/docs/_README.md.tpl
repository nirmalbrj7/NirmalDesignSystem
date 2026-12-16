**{{theme.kanji}} {{theme.name}}**: {{theme.tagline}}

{{theme.title}} is one of {{gen:themeCount}} themes of the Nirmal Design System, the shared language of Nirmal's products: locative stories, mixed reality research tools, studio apps and the website. All {{gen:themeCount}} themes share token names and components; this one sets the colours, type, shapes, motion and haptics. Release {{version}}.

## Principles

{{prose.principles}}

## Content fundamentals

{{prose.voice}}

- Write English and Nepali as equals; set `lang="ne"` on Nepali text so it takes `nds-deva-body` metrics and the Mukta face.
- Buttons: "Start walk", "Place anchor", "Delete story". Empty states: say what is missing and the next step. Errors: what happened, then what to do.
- See the Content guide for numbers, dates (with Bikram Sambat where expected), units and the pattern table.

## Visual foundations

**Colour.** {{prose.color}} Paint pages with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Set text in `nds-text` and `nds-text-muted`. Use `nds-primary` with `nds-on-primary` for the main action, `nds-accent` with `nds-on-accent` once per screen, `-subtle` grounds with `-text` foregrounds for status. Never hard-code a colour.

**Modes.** Every token has four values: Day (昼), Night (夜), Evening (夕暮れ, warm and low in blue) and Bright sun (日差し, 7:1 text, borders instead of shadows). Set `data-theme` on `<html>`; `NDS.mode.set('auto', { time: true })` follows the system, contrast preference and time of day.

**Type.** {{prose.type}} Use the token classes: `nds-display-xl` once per view at most, `nds-h1` to `nds-h4` for headings, `nds-body` for UI copy, `nds-body-lg` for reading, `nds-label` for controls, `nds-caption` and `nds-overline` in mono.

**Spacing and layout.** A 4px grid. `nds-space-2` inside controls, `nds-space-4` to `nds-space-6` inside cards, `nds-space-8` between groups, `nds-space-12` between sections. 4, 8 and 12 columns at 480, 768 and 1024px; container `nds-size-container`; reading width `nds-size-measure`. Touch targets at least `nds-size-touch`, 56px in field use.

**Borders and radius.** {{prose.border}} {{prose.radius}}

**Elevation and material.** {{prose.elevation}} {{prose.material}}

**Motion.** {{prose.motion}}

**Haptics.** {{prose.haptics}}

**Focus and states.** Every control shows the `nds-focus` ring outside its edge. Hover darkens or tints, pressed moves down 1px, disabled uses `nds-disabled-bg` and `nds-text-disabled`, invalid uses `nds-danger-text` with a message.

## Iconography

{{prose.icons}} {{gen:iconCount}} icons cover navigation, actions, status, content, media, places, spatial and MR (anchor, headset, hand, pinch, gaze, reticle states), data, system and research. Write `<i data-nds-icon="name"></i>` and the behaviour layer draws them inline in `currentColor`. Illicons (two-tone, 64px) mark features and small empty states; spot illustrations (checker, discs, the sun) mark welcome, empty, offline, error, success and onboarding. No emoji in the interface. No characters or faces in illustrations.

## Logo

{{prose.logo}} Use the Logos asset group or `<span data-nds-logo>`; the tile flips light on dark modes.

## Components

{{gen:componentCount}} components, each with a live preview and guidelines:

{{gen:componentList}}

Components are CSS classes plus data attributes (`components/bundle.css`), with a small behaviour script (`window.NDS` in `components/bundle.js`) for icons, art, keyboard patterns, modes, haptics, toasts and charts. They work in plain HTML and in any framework.

## Using this system

- Load `tokens.css`, then `components/bundle.css` (it imports the fonts from Google Fonts), then `components/bundle.js`.
- Read a component's card before using it; the card names the classes, attributes and what you provide.
- Build only from tokens and components. When something is missing, add a semantic token rather than a literal value.
- The foundations guides cover Color, Typography, Content, Border, Corner radius, Dimensions, Elevation, Layout grids, Material, Motion, Haptics, Icons, Illicons, Illustrations, Modes, Data visualization, Logo, Spatial and MR, Accessibility, and Using in code.
