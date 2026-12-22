# Color

NewHope's colours come from five of Sanzo Wada's combinations in *A Dictionary of Color Combinations*:

- **Plate 119, Light Glaucous Blue and Dark Tyrian Blue.** Dark Tyrian Blue `#12354E` is the primary by day and holds 12:1 with white text. Light Glaucous Blue `#A5C8D1` becomes the primary on dark grounds, the text highlight and the brick-pattern mortar. Grounds are a cool mist (`nds-slate-50`, `#F3F8FA`) with white surfaces: no paper, cream or beige, so pages stay clean in sunlight and never look yellow.
- **Plate 251, Red, Yellow, Diamine Green and Slate Color.** This plate is the safety-tag set: Diamine Green `#1A7444` for safe and done, Red `#A72144` for unsafe and destructive, and Slate Color `#34454C`, whose hue tints every grey so neutrals read cool. Its pure Yellow is cited but not used for interface colour, because it cannot hold contrast as text.
- **Plate 2, Yellow Orange and Dark Tyrian Blue.** Yellow Orange `#F99D1B` is caution (restricted use, weak signal, needs checking) as a light fill with dark text, and the beacon in the logo, set on its own Dark Tyrian Blue tile exactly as the plate pairs them.
- **Plate 54, Benzol Green and Light Glaucous Blue.** Benzol Green `#00978D` is the lifeline accent: the next visit, a live marker, a notification dot. It is never used for a status.
- **Plate 67, Olympic Blue and Dark Tyrian Blue.** Olympic Blue `#5A82B3` is information and the focus ring, a separate hue from the primary.

Each Wada colour sits unchanged on its own ramp step (for example `nds-tyrian-900` is Dark Tyrian Blue and `nds-signal-400` is Yellow Orange); the other steps are an OKLCH lightness ladder at the same hue, made by `scripts/newhope-palette.mjs`. Status colours are separated by lightness as well as hue: by day danger is darkest (white text), safe is mid (dark text) and caution is lightest (dark text), so the three stay apart under protanopia, deuteranopia and tritanopia and in greyscale. Every status still pairs colour with an icon shape and a word. Evening keeps little blue light with neutral graphite grounds rather than brown ones. Bright sun holds 7:1 for all text.

## Rules

- Paint grounds with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Never invent greys: every neutral is a token.
- Set text in `nds-text`; secondary copy in `nds-text-muted`. Both hold 4.5:1 on `nds-bg`, `nds-bg-subtle`, `nds-surface` and `nds-surface-raised` in Day, Night and Evening, and 7:1 in Bright sun.
- Use `nds-primary` for the main action, selection and progress. Put text on it in `nds-on-primary`, never literal white: in Night and Evening the primary lightens and takes dark text.
- Ration `nds-accent`, the lifeline teal: one per screen. It is never a status colour and never a second primary.
- Status always pairs a colour with an icon and a word. Use `-subtle` grounds with `-text` foregrounds for banners and badges; solids (`nds-success`, `nds-danger`) only for small fills with their `nds-on-` text.
- Success is Diamine Green, warning is Yellow Orange, danger is Wada's Red and info is Olympic Blue, in the order of the building-safety tags: green inspected, yellow restricted, red unsafe. They also differ in lightness (danger darkest, caution lightest), so they stay apart for colour-blind readers. Dark Tyrian Blue is never a status: it is the primary. Never let colour carry the meaning alone: the icon and the word do.
- Focus is always `nds-focus`, a separate hue from primary so the ring is visible on primary buttons.
- Code against semantic tokens. Primitives (`nds-tyrian-900`) exist for charts, illustrations and new semantic tokens, not for components.

## Source colours

- **Plate 119**: Light Glaucous Blue `#A5C8D1`, Dark Tyrian Blue `#12354E`
- **Plate 251**: Red `#A72144`, Yellow `#FFF200`, Diamine Green `#1A7444`, Slate Color `#34454C`
- **Plate 2**: Yellow Orange `#F99D1B`, Dark Tyrian Blue `#12354E`
- **Plate 54**: Benzol Green `#00978D`, Light Glaucous Blue `#A5C8D1`
- **Plate 67**: Olympic Blue `#5A82B3`, Dark Tyrian Blue `#12354E`

## Semantic tokens by mode

### Grounds and surfaces
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-bg` | `#F3F8FA` slate.50 | `#0B1217` | `#141414` | `#FFFFFF` slate.0 | Page background behind every surface: a cool, near-white mist by day that cuts glare without tinting text. |
| `nds-bg-subtle` | `#E9EEF0` slate.100 | `#0F181E` | `#191918` | `#F2F2F2` | Alternating sections, table zebra rows, sidebar ground. |
| `nds-surface` | `#FFFFFF` slate.0 | `#142028` | `#1F1E1D` | `#FFFFFF` slate.0 | Cards, panels, inputs and sheets. |
| `nds-surface-raised` | `#FFFFFF` slate.0 | `#1A2832` | `#272625` | `#FFFFFF` slate.0 | Menus, popovers and dialogs that float above a surface. |
| `nds-surface-sunken` | `#D3DFE3` slate.200 | `#071015` | `#0E0E0D` | `#F2F2F2` | Wells, code blocks, form-builder canvas, track of sliders and progress bars. |
| `nds-surface-inverse` | `#00233A` tyrian.950 | `#E8EFF2` | `#ECE8E3` | `#000000` | Tooltips and toasts: the one surface that flips. |
| `nds-scrim` | `rgba(11, 18, 23, 0.56)` | `rgba(0, 0, 0, 0.68)` | `rgba(0, 0, 0, 0.7)` | `rgba(0, 0, 0, 0.74)` | Overlay behind dialogs and sheets. |
| `nds-glass` | `rgba(255, 255, 255, 0.86)` | `rgba(20, 32, 40, 0.86)` | `rgba(31, 30, 29, 0.86)` | `#FFFFFF` | Translucent material for sticky bars, map overlays and camera overlays. Opaque in Bright. |
| `nds-glass-rim` | `rgba(255, 255, 255, 0.92)` | `rgba(232, 239, 242, 0.16)` | `rgba(236, 232, 227, 0.16)` | `#000000` | 1px rim light on glass edges. |

### Borders and text
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-border-subtle` | `#D3DFE3` slate.200 | `#24333C` | `#33312F` | `#6E787C` slate.600 | Dividers, table rules and card hairlines. Decorative, never the only boundary of a control. |
| `nds-border` | `#6E787C` slate.600 | `#7D8F99` | `#8D8780` | `#000000` | Control edges: inputs, checkboxes, radios, secondary buttons. Holds 3:1 on every ground. |
| `nds-border-strong` | `#2B3438` slate.900 | `#BBC6CB` slate.300 | `#D6D0C8` | `#000000` | Selected and pressed edges, table header rules. |
| `nds-panel-edge` | `#D3DFE3` slate.200 | `#2A3A44` | `#3A3835` | `#000000` | NewHope's quiet 1px edge on cards and panels. |
| `nds-text` | `#192226` slate.950 | `#E8EFF2` | `#ECE8E3` | `#000000` | Body text and headings. |
| `nds-text-muted` | `#565F64` slate.700 | `#A6B6BE` | `#BDB6AE` | `#1A1A1A` | Secondary text, captions, metadata. Holds 4.5:1 (7:1 in Bright). |
| `nds-text-inverse` | `#F3F8FA` slate.50 | `#0B1217` | `#141414` | `#FFFFFF` | Text on the inverse surface. |
| `nds-text-disabled` | `#879196` slate.500 | `#5C6C75` | `#6E6A65` | `#565F64` slate.700 | Disabled labels. Exempt from contrast rules, but never the only sign a control is off. |
| `nds-link` | `#2A4B65` tyrian.800 | `#A5C8D1` glaucous.300 | `#A5C8D1` glaucous.300 | `#12354E` tyrian.900 | Links, always underlined in NewHope. |
| `nds-highlight` | `#C1E3EC` glaucous.200 | `#8EB0B9` glaucous.400 | `#A5C8D1` glaucous.300 | `#A5C8D1` glaucous.300 | Text selection and marked search hits: Light Glaucous Blue, not yellow. |
| `nds-on-highlight` | `#192226` slate.950 | `#00233A` tyrian.950 | `#141414` | `#000000` | Text on highlight. |
| `nds-focus` | `#3B5F8C` olympic.700 | `#A2C7F5` olympic.300 | `#C6DFFE` olympic.200 | `#284971` olympic.800 | Focus ring, 3px with a 2px gap. Olympic Blue, a separate hue from the primary. Holds 3:1 on every ground. |

### Action and accent
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-primary` | `#12354E` tyrian.900 | `#A5C8D1` glaucous.300 | `#A5C8D1` | `#2A4B65` tyrian.800 | Primary actions and selected states: Dark Tyrian Blue by day, Light Glaucous Blue on dark grounds. |
| `nds-primary-hover` | `#00233A` tyrian.950 | `#C1E3EC` glaucous.200 | `#C1E3EC` glaucous.200 | `#12354E` tyrian.900 | Primary hover. |
| `nds-primary-active` | `#00182A` | `#D6F3FA` glaucous.100 | `#D6F3FA` glaucous.100 | `#00182A` | Primary pressed. |
| `nds-on-primary` | `#FFFFFF` slate.0 | `#00233A` tyrian.950 | `#141414` | `#FFFFFF` | Text and icons on primary. |
| `nds-primary-subtle` | `#E1EFFA` tyrian.100 | `#1B3444` | `#28302F` | `#E1EFFA` tyrian.100 | Selected rows, active nav, info-neutral wells. |
| `nds-on-primary-subtle` | `#12354E` tyrian.900 | `#C1E3EC` glaucous.200 | `#C1E3EC` glaucous.200 | `#12354E` tyrian.900 | Text on primary-subtle. |
| `nds-accent` | `#046C65` benzol.700 | `#B4E9E2` benzol.200 | `#B4E9E2` benzol.200 | `#05534E` benzol.800 | Lifeline teal: one moment per screen. Live markers, the next visit, notification dots. Never a status. |
| `nds-accent-hover` | `#05534E` benzol.800 | `#D6F4F0` benzol.100 | `#D6F4F0` benzol.100 | `#033C37` benzol.900 | Accent hover. |
| `nds-on-accent` | `#FFFFFF` slate.0 | `#00233A` tyrian.950 | `#141414` | `#FFFFFF` | Text on accent. |
| `nds-accent-subtle` | `#ECFBF8` benzol.50 | `#123230` | `#25302D` | `#ECFBF8` benzol.50 | Quiet accent wells. |
| `nds-on-accent-subtle` | `#05534E` benzol.800 | `#B4E9E2` benzol.200 | `#B4E9E2` benzol.200 | `#033C37` benzol.900 | Text on accent-subtle. |
| `nds-disabled-bg` | `#E9EEF0` slate.100 | `#1A2832` | `#272625` | `#E9EEF0` slate.100 | Disabled control fill. |

### Status
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-success` | `#56A272` diamine.500 | `#76BB8E` diamine.400 | `#76BB8E` diamine.400 | `#02572E` diamine.800 | Safe, inspected, done. Always with a check icon and a word. |
| `nds-on-success` | `#192226` slate.950 | `#00233A` tyrian.950 | `#141414` | `#FFFFFF` | Text on success. |
| `nds-success-subtle` | `#EFFAF2` diamine.50 | `#12291D` | `#1F2A22` | `#EFFAF2` diamine.50 | Success wells and banners. |
| `nds-success-text` | `#02572E` diamine.800 | `#97D5AB` diamine.300 | `#C1E8CC` diamine.200 | `#013E20` diamine.900 | Success text on light wells. |
| `nds-warning` | `#FFB25A` signal.300 | `#FFB25A` signal.300 | `#FFB25A` signal.300 | `#FFB25A` signal.300 | Caution, restricted use. Yellow Orange fill with dark text, always with a triangle icon and a word. |
| `nds-on-warning` | `#192226` slate.950 | `#00233A` tyrian.950 | `#141414` | `#000000` | Text on warning. |
| `nds-warning-subtle` | `#FEF5EC` signal.50 | `#30230C` | `#332914` | `#FEF5EC` signal.50 | Warning wells and banners. |
| `nds-warning-text` | `#663D02` signal.800 | `#F6D6B6` signal.200 | `#F6D6B6` signal.200 | `#4A2B01` signal.900 | Warning text on light wells. |
| `nds-danger` | `#880230` crimson.800 | `#DC6176` crimson.500 | `#DC6176` crimson.500 | `#880230` crimson.800 | Unsafe, do not enter, destructive. Always with an octagon icon and a word. |
| `nds-on-danger` | `#FFFFFF` slate.0 | `#00233A` tyrian.950 | `#141414` | `#FFFFFF` | Text on danger. |
| `nds-danger-subtle` | `#FFF4F5` crimson.50 | `#3A1520` | `#381D22` | `#FFF4F5` crimson.50 | Danger wells and banners. |
| `nds-danger-text` | `#A72144` crimson.700 | `#FEA9B3` crimson.300 | `#FFCED3` crimson.200 | `#880230` crimson.800 | Danger text on light wells. |
| `nds-info` | `#284971` olympic.800 | `#A2C7F5` olympic.300 | `#A2C7F5` olympic.300 | `#284971` olympic.800 | Information and guidance. |
| `nds-on-info` | `#FFFFFF` slate.0 | `#00233A` tyrian.950 | `#141414` | `#FFFFFF` | Text on info. |
| `nds-info-subtle` | `#F1F7FF` olympic.50 | `#172538` | `#22262C` | `#F1F7FF` olympic.50 | Info wells and banners. |
| `nds-info-text` | `#284971` olympic.800 | `#C6DFFE` olympic.200 | `#C6DFFE` olympic.200 | `#163456` olympic.900 | Info text on light wells. |

### Brand, pattern and spatial
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-pattern-a` | `#C1E3EC` glaucous.200 | `#22394A` | `#3A3835` | `#000000` | Running-bond mortar lines. |
| `nds-pattern-b` | `#F3F8FA` slate.50 | `#0F1A21` | `#191918` | `#FFFFFF` | Running-bond ground. |
| `nds-logo-tile` | `#12354E` | `#A5C8D1` glaucous.300 | `#A5C8D1` | `#000000` | Logo tile: Dark Tyrian Blue. |
| `nds-logo-check` | `#A5C8D1` | `#00233A` tyrian.950 | `#141414` | `#FFFFFF` | Logo roof line: Light Glaucous Blue. |
| `nds-logo-ink` | `#FFFFFF` slate.0 | `#00233A` tyrian.950 | `#141414` | `#FFFFFF` | Logo N. |
| `nds-logo-sun` | `#F99D1B` | `#F99D1B` | `#FFB25A` signal.300 | `#000000` | Logo beacon: Yellow Orange, plate 2 with Dark Tyrian Blue. Brand only, never a status. |
| `nds-anchor` | `#046C65` benzol.700 | `#50BEB3` benzol.400 | `#76D8CE` benzol.300 | `#05534E` benzol.800 | AR anchor leader lines and dots. |

## Primitive ramps

Ten steps per hue in OKLCH, 50 lightest to 900 darkest, with the Wada key colour sitting on its nearest step.

| Ramp | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tyrian | `#F0F8FE` | `#E1EFFA` | `#CFDFEC` | `#B3C7D8` | `#95ADC1` | `#7893A9` | `#5C7A92` | `#41617B` | `#2A4B65` | `#12354E` |
| glaucous | `#EBFAFE` | `#D6F3FA` | `#C1E3EC` | `#A5C8D1` | `#8EB0B9` | `#76959D` | `#607B82` | `#4A6268` | `#384C51` | `#26363A` |
| slate | `#F3F8FA` | `#E9EEF0` | `#D3DFE3` | `#BBC6CB` | `#A0ABB0` | `#879196` | `#6E787C` | `#565F64` | `#40494D` | `#2B3438` |
| benzol | `#ECFBF8` | `#D6F4F0` | `#B4E9E2` | `#76D8CE` | `#50BEB3` | `#00978D` | `#08887F` | `#046C65` | `#05534E` | `#033C37` |
| olympic | `#F1F7FF` | `#E1EEFE` | `#C6DFFE` | `#A2C7F5` | `#85ACDD` | `#6A92C3` | `#5A82B3` | `#3B5F8C` | `#284971` | `#163456` |
| diamine | `#EFFAF2` | `#DDF4E3` | `#C1E8CC` | `#97D5AB` | `#76BB8E` | `#56A272` | `#368958` | `#1A7444` | `#02572E` | `#013E20` |
| signal | `#FEF5EC` | `#FCE9D7` | `#F6D6B6` | `#FFB25A` | `#F99D1B` | `#C87B03` | `#A56502` | `#845003` | `#663D02` | `#4A2B01` |
| crimson | `#FFF4F5` | `#FFE6E8` | `#FFCED3` | `#FEA9B3` | `#F58091` | `#DC6176` | `#C2415C` | `#A72144` | `#880230` | `#630221` |



## Contrast

Every pair is tested by `npm test` (`scripts/check-contrast.mjs`) in every mode. Text needs 4.5:1 (7:1 in Bright sun); control borders, focus rings, chart marks and primary fills need 3:1.

- **Day**: 58 pairs, 0 below target. Tightest: `nds-chart-5` on `nds-bg` at 3.01:1 (needs 3).
- **Night**: 58 pairs, 0 below target. Tightest: `nds-on-danger` on `nds-danger` at 4.62:1 (needs 4.5).
- **Evening**: 58 pairs, 0 below target. Tightest: `nds-text` on `heatmap step 5` at 5.07:1 (needs 4.5).
- **Bright sun**: 58 pairs, 0 below target. Tightest: `nds-text` on `heatmap step 5` at 8.69:1 (needs 7).

The full table is in `contrast-report.md` beside the tokens.
