# Using {{theme.title}} in code

## Files

`dist/{{theme.id}}/` in the repository holds everything for this theme:

| File | What |
| --- | --- |
| `{{theme.id}}.css` | One file: fonts, tokens, components, theme layer |
| `tokens.css` | Tokens only, as CSS custom properties per mode |
| `fonts.css`, `theme.css` | Font loading and the theme layer, if you load parts separately |
| `../nds.css` | Components, shared by every theme |
| `{{theme.id}}.js` | Theme registration plus the behaviour layer (`window.NDS`) |
| `tokens.json` | Tokens in the Design System format (lists per family) |
| `tokens.dtcg.json` | Tokens in the W3C Design Tokens format, colours grouped per mode |
| `figma.variables.json` | Figma variable collections (Primitives, Color with four modes, Dimension, Type), text and effect styles |
| `tailwind.preset.cjs` | Tailwind preset mapping utilities to the CSS variables |
| `icons/`, `illicons/`, `illustrations/`, `patterns/`, `logos/` | SVG assets |
| `docs/` | These guides |

## Plain HTML

```html
<html lang="en" data-theme="day">
<head>
  <link rel="stylesheet" href="dist/{{theme.id}}/{{theme.id}}.css">
  <script src="dist/{{theme.id}}/{{theme.id}}.js"></script>
  <script>NDS.mode.restore();</script>
</head>
<body>
  <button class="nds-btn nds-btn--primary"><i data-nds-icon="plus"></i>New story</button>
</body>
</html>
```

## React, Vue, Svelte

Components are CSS classes plus data attributes, so they work in any framework: write `className="nds-btn nds-btn--primary"`. After rendering new content that uses icons, charts, menus or tabs, call `NDS.init(containerElement)`; it only wires elements once.

## Tailwind

```js
// tailwind.config.js
module.exports = { presets: [require('./dist/{{theme.id}}/tailwind.preset.cjs')] };
```

Then `bg-surface text-text border-border rounded-md shadow-2 duration-base ease-standard`. Load `tokens.css` so the variables exist.

## Native and other platforms

Use `tokens.dtcg.json` with Style Dictionary or a similar tool to generate Swift, Kotlin, Unity or Unreal values. Map modes to the platform's appearance APIs: Day to light, Night to dark, Bright sun to increased contrast, Evening to an app setting.

## Choosing a theme per product

All four Nirmal themes (Ichimatsu, Fuji, Asanoha, Homura) share token names and component classes. Switching a product's theme means loading a different `dist/<theme>/` folder; no markup changes.

## Versioning

The system follows semantic versioning. Token renames and removed classes are major changes; new tokens and components are minor; value tweaks that keep contrast are patches. See the changelog in the repository.
