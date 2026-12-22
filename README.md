# Nirmal Design System

The shared design language for Nirmal's products: locative stories, mixed reality research tools, studio apps and the website.

[Live playground](https://design-system.nirmalad.com.np/) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md)

The system is one component library with five themes. Each product picks one theme. Every theme works in four modes, from morning light to direct sun.

| Theme | Kanji | Idea | Type | Home mode |
|---|---|---|---|---|
| **Ichimatsu** | 市松 | A checkered field, one red sun. Calm green work surfaces with one red accent. Wada plates 313 and 216. | Bricolage Grotesque, Hanken Grotesk | Day |
| **Fuji** | 藤 | Wisteria at night. Violet dusk, lavender light and one rose blossom, for evening stories and headsets. Plates 331 and 307. | Cormorant, Albert Sans | Night |
| **Asanoha** | 麻の葉 | Sakura and bamboo. Soft pink, bamboo green and a warm ember, for products that look after people. Plates 242 and 276. | Zen Maru Gothic, Nunito Sans | Day |
| **Homura** | 炎 | Flame on ivory paper. Fire red, sumi ink and gold, set like a poster, for launches and talks. Plates 190 and 298. | Dela Gothic One, Work Sans | Day |
| **NewHope** | 希望 | Shelter and signal. Dark Tyrian Blue on a cool glaucous ground, with safety-tag green, yellow and red, for disaster resilience: damage assessment, shelter, reconstruction and community recovery. | Lexend, Atkinson Hyperlegible Next | Day |

The original four themes were introduced in 0.2.0. Each has its own colours, type, corner radius, borders, shadows, motion, haptics, icon stroke, logo motif, pattern and illustration floor, on the same 50 components and the same token names. A product switches theme by loading a different stylesheet. From 0.3.0 a theme can also carry a motif layer and its own icon drawings; Ichimatsu is the first, with blade-cut icons and a checker-and-sun treatment on every component. From 0.4.0 that treatment is a shared woodblock layer, and Fuji, Asanoha and Homura carry their own art and icon drawings on it: wisteria, hemp-leaf and bamboo, and flame.

NewHope arrives in 0.6.0 for public-service work: case management, field data collection and community support. It is built for people under stress, on cheap phones, outdoors and offline. Body text is 17px in Atkinson Hyperlegible Next, controls are 48px and 56px for gloved hands, motion is calm with no bounce, and it adds a Records group of 17 components (sync status and queue, conflict resolver, data table, filter bar, form builder parts, severity scale, location, photo and signature capture, case timeline, map panel, permissions, secret field and AI suggestion) that every theme can use.

All five themes take their colours from Sanzo Wada's *A Dictionary of Color Combinations*, and take only colour, traditional Japanese patterns and mood from their inspirations: no characters, logos or quotations. NewHope draws on plates 119, 251, 2, 54 and 67: Dark Tyrian Blue and Light Glaucous Blue for action and ground, plate 251's green and red with plate 2's Yellow Orange for the safe, caution and unsafe signals of building-safety tags, Benzol Green for the one accent and Olympic Blue for information and focus. Its grounds are cool and neutral, never paper or cream.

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
<link rel="stylesheet" href="dist/fuji/fuji.css">
<script src="dist/fuji/fuji.js" defer></script>

<button class="nds-btn nds-btn--primary"><i data-nds-icon="walk"></i>Start walk</button>
```

Swap `fuji` for `ichimatsu`, `asanoha`, `homura` or `newhope`. `<theme>.css` holds the fonts, tokens, components and theme layer. `<theme>.js` registers the theme and loads the behaviour layer (`window.NDS`): icons, logos, keyboard patterns, modes, haptics, toasts and charts.

Using React, Vue or Angular? The [`packages/`](packages/README.md) folder has the same components written for each framework.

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
npm ci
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
- `src/themes/<id>.css` (optional): the theme's motif layer, appended after its component CSS.
- `src/themes/<id>.icons.mjs` (optional): the theme's own icon drawings, used in place of the shared set.
- `src/foundations.json`: modes, spacing, sizes, layout, z-index, opacity, material and spatial tokens shared by every theme.
- `src/components/*.md`: each component's guidance, live preview and CSS.
- `src/js/nds.js`: the behaviour layer. `src/js/nds.d.ts` documents its API.
- `src/docs/`: the foundation guide templates.

## Contributing and support

See the [contribution guide](CONTRIBUTING.md), [code of conduct](CODE_OF_CONDUCT.md), [support guide](SUPPORT.md) and [private security reporting instructions](SECURITY.md).

## License

Original project code, documentation and assets are available under the [Apache License 2.0](LICENSE). The license does not grant trademark rights except as stated in its terms. Fonts and other third-party material retain their upstream licenses; see [third-party notices](THIRD_PARTY_NOTICES.md).
