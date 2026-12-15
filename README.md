# Nirmal Design System

The shared design language for Nirmal's products: locative stories, mixed reality research tools, studio apps and the website.

The system is one component library with four themes. Each product picks one theme. Every theme works in four modes, from morning light to direct sun.

| Theme | Kanji | Idea | Status |
|---|---|---|---|
| **Ichimatsu** | 市松 | A checkered field, one red sun. Green and carmine on calm neutrals. | Complete (0.1.0) |
| Fuji | 藤 | Wisteria night: deep violet with lantern gold. | In progress |
| Asanoha | 麻の葉 | Sakura and bamboo: soft pink with bamboo green, for products that look after people. | In progress |
| Homura | 炎 | Flame: ember red and gold on ink. | In progress |

Theme colours come from Sanzo Wada's *A Dictionary of Color Combinations*. The themes take only colour, traditional Japanese patterns and mood from their inspirations: no characters, logos or quotations.

## Modes

| Mode | Use |
|---|---|
| Day 昼 | Default. Offices, classrooms, indoor light. |
| Night 夜 | Dark rooms and headsets; reduces glare. |
| Evening 夕暮れ | Warm and low in blue light, for after sunset. |
| Bright sun 日差し | High contrast for field work in direct sun: 7:1 text, borders instead of shadows. |

Set `data-theme="day|night|evening|bright"` on `<html>`, or call `NDS.mode.set('auto', { time: true })` to follow the system, the contrast preference and the time of day.

## Use it

```html
<link rel="stylesheet" href="dist/ichimatsu/ichimatsu.css">
<script src="dist/ichimatsu/ichimatsu.js" defer></script>

<button class="nds-btn nds-btn--primary"><i data-nds-icon="walk"></i>Start walk</button>
```

`ichimatsu.css` holds the fonts, tokens, components and theme layer. `ichimatsu.js` registers the theme and loads the behaviour layer (`window.NDS`): icons, logos, keyboard patterns, modes, haptics, toasts and charts.

For finer control, load the parts separately: `fonts.css`, `tokens.css`, `../nds.css` and `theme.css`, then `theme.js` and `../nds.js`.

## What is in `dist/<theme>/`

| File | Contents |
|---|---|
| `tokens.css` | Every token as a CSS variable, per mode |
| `tokens.json` | Tokens with usage notes (design-system format) |
| `tokens.dtcg.json` | W3C design tokens format |
| `figma.variables.json` | Figma variable collections (Primitives, Color in four modes, Dimension, Type), text and effect styles |
| `tailwind.preset.cjs` | Tailwind preset mapped to the CSS variables |
| `docs/` | The foundation guides: Color, Typography, Content, Border, Corner radius, Dimensions, Elevation, Layout grids, Material, Motion, Haptics, Icons, Illicons, Illustrations, Modes, Data visualization, Logo, Spatial and MR, Accessibility, Using in code |
| `README.md` | The brand book for the theme |
| `contrast-report.md` | Every checked colour pair and its ratio |
| `logos/`, `icons/`, `illicons/`, `illustrations/`, `patterns/` | SVG assets; `icons/sprite.svg` is a symbol sprite |

`site/` is the live playground: every foundation and component, with theme and mode switches.

## Build

```bash
npm install
```

```bash
npm run build
```

```bash
npm test
```

`npm run build` regenerates `dist/` and `site/` from `src/`. `npm test` checks contrast for every theme and mode. `npm run wordmark` re-outlines the wordmark from the display font.

Source layout:

- `src/themes/<id>.json`: primitives, semantic colours per mode, type, radius, border, motion, haptics, logo and pattern.
- `src/themes/<id>.md`: the theme's prose and cover.
- `src/foundations.json`: modes, spacing, sizes, layout, z-index, opacity, material and spatial tokens shared by every theme.
- `src/components/*.md`: each component's guidance, live preview and CSS.
- `src/js/nds.js`: the behaviour layer. `src/js/nds.d.ts` documents its API.
- `src/docs/`: the foundation guide templates.

## Licences

The code and assets in this repository are © Nirmal Adhikari, all rights reserved. The fonts (Bricolage Grotesque, Hanken Grotesk, Mukta, JetBrains Mono, Shippori Mincho) are loaded from Google Fonts under the SIL Open Font License 1.1.
