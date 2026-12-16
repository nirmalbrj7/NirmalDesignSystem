# Icons

Icons are cut, not drawn: square caps, mitred joins and a 2px stroke, with every curve broken into short straight facets the way a blade cuts cloth. Small dots become diamonds and round frames become octagons. Status icons sit inside a hexagonal guard, and the sun, pins and anchors carry one solid disc in the accent colour (`--nds-icon-accent`, which falls back to the icon's own colour on solid fills). Five motif icons belong to this theme: `sun-card` (a sun on a playing card), `blade`, `tsuba` (a hexagonal sword guard), `flame` and `water`. Drawn on a 24px grid with 2px padding.

The motif layer, Ken (剣, the cut), carries the same idea into every component. Actions are cut on one corner and wear a narrow checker strip on the leading edge, with a hard ink offset that presses flat. Cards and dialogs end in a checker hem, and the featured card wears the sun. Checkboxes fill with a checker patch, radios become a red sun in a green ring, switches run on a checker track and slider thumbs are diamond guards. Progress is a drawn blade with a pointed tip, the spinner is a turning sun of rays around a red heart, and skeletons drift as a faint checker. Charts use mitred lines, diamond markers and blade-cut bars. Every motif is drawn from tokens, so it follows all four modes and passes the same contrast checks; animation stops under reduced motion. 153 icons ship in ten categories.

## Using icons

- In HTML: `<i data-nds-icon="anchor"></i>`. `NDS.init()` swaps it for an inline SVG that inherits `currentColor` and the theme's stroke.
- From the sprite: `<svg class="nds-icon"><use href="icons/sprite.svg#nds-anchor"/></svg>`.
- As files: `icons/<name>.svg` (currentColor) in `dist/ichimatsu/`, or the Icons asset group (drawn in ink for Day).
- Sizes: `nds-icon--sm` 16, default 20, `nds-icon--lg` 24, `nds-icon--xl` 32. Stroke stays at the theme width; at 16px consider the `sm` context only for simple glyphs.

## Set

- **Navigation** (17): `menu`, `close`, `arrow-left`, `arrow-right`, `arrow-up`, `arrow-down`, `chevron-left`, `chevron-right`, `chevron-up`, `chevron-down`, `external`, `home`, `more-horizontal`, `more-vertical`, `sidebar`, `grid`, `layout`
- **Actions** (24): `plus`, `minus`, `check`, `search`, `filter`, `sort`, `edit`, `trash`, `copy`, `download`, `upload`, `share`, `link`, `refresh`, `undo`, `redo`, `save`, `send`, `settings`, `logout`, `login`, `expand`, `collapse`, `drag`
- **Status** (12): `info`, `warning`, `error`, `success`, `help`, `bell`, `bell-off`, `lock`, `unlock`, `eye`, `eye-off`, `shield`
- **Content** (16): `mail`, `chat`, `phone`, `user`, `users`, `image`, `file`, `folder`, `calendar`, `clock`, `bookmark`, `tag`, `star`, `heart`, `quote`, `flag`
- **Media** (9): `play`, `pause`, `stop`, `skip-forward`, `volume`, `mute`, `mic`, `camera`, `video`
- **Places** (10): `map`, `map-pin`, `compass`, `navigation`, `route`, `globe`, `layers`, `locate`, `walk`, `building`
- **Spatial** (15): `anchor`, `headset`, `hand`, `pinch`, `gaze`, `cube`, `scan`, `window-spatial`, `ornament`, `recenter`, `distance`, `portal`, `plane`, `controller`, `haptic`
- **Data** (8): `chart-bar`, `chart-line`, `chart-pie`, `table`, `database`, `trend-up`, `trend-down`, `activity`
- **System** (15): `sun`, `moon`, `sunset`, `contrast`, `wifi`, `wifi-off`, `cloud`, `cloud-off`, `battery`, `bluetooth`, `smartphone`, `desktop`, `qr`, `language`, `accessibility`
- **Research** (10): `book`, `story`, `notebook`, `lightbulb`, `flask`, `palette`, `type`, `ruler`, `checker`, `wave`
- **Field** (12): `house-crack`, `hard-hat`, `hammer`, `clipboard`, `checklist`, `sync`, `key`, `hand-heart`, `signature`, `sparkle`, `form`, `gps-fix`
- **Motifs** (5): `sun-card`, `blade`, `tsuba`, `flame`, `water`

## Drawing new icons

- 24 by 24 grid, 2px padding (live area 20 by 20), stroke only, no fills.
- Use the theme's stroke tokens: `nds-icon-stroke`, `nds-icon-linecap`, `nds-icon-linejoin`. Draw with round geometry in the source; the theme decides caps.
- Keyline shapes: circle 18 diameter, square 16, portrait rectangle 14 by 18, landscape 18 by 14.
- One metaphor per icon. Avoid text inside icons except in `language`.
- Name icons by what they show (`map-pin`), not what they do in one feature (`open-story`).

## Rules

- Icons support labels, they rarely replace them. Icon-only buttons are reserved for universal actions and always have an `aria-label`.
- Decorative icons are hidden from assistive technology (the renderer adds `aria-hidden`).
- Icons take text colours (`nds-text`, `nds-text-muted`) or status `-text` colours. Never the accent except the live state.
- Do not mix in another icon library. Request new icons through the design system.
