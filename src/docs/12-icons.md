# Icons

{{prose.icons}} {{gen:iconCount}} icons ship in ten categories.

## Using icons

- In HTML: `<i data-nds-icon="anchor"></i>`. `NDS.init()` swaps it for an inline SVG that inherits `currentColor` and the theme's stroke.
- From the sprite: `<svg class="nds-icon"><use href="icons/sprite.svg#nds-anchor"/></svg>`.
- As files: `icons/<name>.svg` (currentColor) in `dist/{{theme.id}}/`, or the Icons asset group (drawn in ink for Day).
- Sizes: `nds-icon--sm` 16, default 20, `nds-icon--lg` 24, `nds-icon--xl` 32. Stroke stays at the theme width; at 16px consider the `sm` context only for simple glyphs.

## Set

{{gen:iconList}}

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
