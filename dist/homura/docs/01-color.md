# Color

Homura takes its palette from Sanzo Wada's plates 190 and 298: Ivory Buff for the washi paper, Black for sumi ink, Peach Red for the fire primary, Lemon Yellow for the heart of the flame, and English Red and Raw Sienna for the embers. The primary is fire, so its buttons carry ink text and an ink border. Gold is the rationed accent by day; at night it becomes Lemon Yellow. Danger is a deep crimson set apart from the fire by lightness, and every destructive action carries its icon and word.

## Rules

- Paint grounds with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Never invent greys: every neutral is a token.
- Set text in `nds-text`; secondary copy in `nds-text-muted`. Both hold 4.5:1 on `nds-bg`, `nds-bg-subtle`, `nds-surface` and `nds-surface-raised` in Day, Night and Evening, and 7:1 in Bright sun.
- Use `nds-primary` for the main action, selection and progress. Put text on it in `nds-on-primary`, never literal white: in Night and Evening the primary lightens and takes dark text.
- Ration `nds-accent`, the gold: one per screen. It is never a status colour and never a second primary.
- Status always pairs a colour with an icon and a word. Use `-subtle` grounds with `-text` foregrounds for banners and badges; solids (`nds-success`, `nds-danger`) only for small fills with their `nds-on-` text.
- The primary is fire, so danger is a deep crimson set apart by lightness, and every destructive action carries its icon and word. Success is green, warning orange-yellow and info blue. Never let colour carry the meaning alone: the icon and the word do.
- Focus is always `nds-focus`, a separate hue from primary so the ring is visible on primary buttons.
- Code against semantic tokens. Primitives (`nds-red-500`) exist for charts, illustrations and new semantic tokens, not for components.

## Source colours

- **Plate 190**: Ivory Buff `#EBD3A2`, English Red `#D96629`, Black `#111314`
- **Plate 298**: Peach Red `#F15A30`, Lemon Yellow `#F8ED43`, Raw Sienna `#BB7125`, Black `#111314`

## Semantic tokens by mode

### Grounds and surfaces
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-bg` | `#FBF6ED` washi.50 | `#111314` washi.950 | `#1B130D` | `#FFFFFF` washi.0 | Page background behind every surface. |
| `nds-bg-subtle` | `#F2EADA` washi.100 | `#171614` | `#21170F` | `#F5F3EF` | Alternating sections, table zebra rows, sidebar ground. |
| `nds-surface` | `#FFFDF8` | `#1C1A17` | `#271B12` | `#FFFFFF` washi.0 | Cards, panels, inputs and sheets. |
| `nds-surface-raised` | `#FFFDF8` | `#25221E` | `#2F2217` | `#FFFFFF` washi.0 | Menus, popovers and dialogs that float above a surface. |
| `nds-surface-sunken` | `#F2EADA` washi.100 | `#0B0C0D` | `#140E09` | `#F5F3EF` | Wells, code blocks, track of sliders and progress bars. |
| `nds-surface-inverse` | `#111314` washi.950 | `#F4EBDD` | `#F6E6D0` | `#000000` | Tooltips and toasts: the one surface that flips. |
| `nds-scrim` | `rgba(17, 19, 20, 0.60)` | `rgba(0, 0, 0, 0.70)` | `rgba(10, 6, 3, 0.70)` | `rgba(0, 0, 0, 0.74)` | Overlay behind dialogs and sheets. |
| `nds-glass` | `rgba(255, 253, 248, 0.80)` | `rgba(28, 26, 23, 0.82)` | `rgba(39, 27, 18, 0.82)` | `#FFFFFF` | Translucent material for spatial windows, sticky bars and camera overlays. Opaque in Bright. |
| `nds-glass-rim` | `rgba(255, 255, 255, 0.90)` | `rgba(244, 235, 221, 0.16)` | `rgba(246, 230, 208, 0.16)` | `#000000` | 1px rim light on glass edges. |

### Borders and text
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-border-subtle` | `#E3D7BF` | `#2E2B26` | `#3B2C1F` | `#756C5B` | Dividers, table rules and card hairlines. Decorative, never the only boundary of a control. |
| `nds-border` | `#8F8572` washi.500 | `#7C7466` | `#8E7860` | `#000000` | Boundary of inputs, checkboxes and other controls; holds 3:1 on bg and surface. |
| `nds-border-strong` | `#111314` washi.950 | `#E3D7BF` | `#E2CDB0` | `#000000` | Ink frames: Ichimatsu's 2px panel border, secondary buttons, selected outlines. |
| `nds-panel-edge` | `#111314` washi.950 | `#4A453D` | `#53402D` | `#000000` | Homura's 3px print border on cards, lists, menus and dialogs. Sumi ink by day; a warm grey at night. |
| `nds-text` | `#111314` washi.950 | `#F4EBDD` | `#F6E6D0` | `#000000` | Body copy and headings on bg, bg-subtle, surface and surface-raised. |
| `nds-text-muted` | `#5D5647` washi.700 | `#B9AD98` | `#C8B096` | `#1A1A1A` | Secondary copy, helper text, placeholders and captions on bg, bg-subtle, surface and surface-raised. |
| `nds-text-inverse` | `#FBF6ED` washi.50 | `#111314` washi.950 | `#1B130D` | `#FFFFFF` | Text on surface-inverse (tooltips, toasts). |
| `nds-text-disabled` | `#8F8572` washi.500 | `#69635A` | `#776552` | `#5D5647` | Disabled labels on disabled-bg. Exempt from contrast minimums but kept readable. |
| `nds-link` | `#9A2800` red.700 | `#FFA289` red.300 | `#FFA289` red.300 | `#761C00` red.800 | Inline links on bg and surface; always underlined. |
| `nds-highlight` | `#F8ED43` lemon.100 | `#F8ED43` lemon.100 | `#FCB315` gold.300 | `#F8ED43` lemon.100 | Marker highlight behind text, search hits, text selection. |
| `nds-on-highlight` | `#111314` washi.950 | `#111314` washi.950 | `#1B130D` | `#000000` | Text on highlight. |
| `nds-focus` | `#005B8D` blue.700 | `#9BC3E3` blue.300 | `#BFDCF3` blue.200 | `#00456D` blue.800 | Focus ring, drawn 2px outside the control (3px in Bright). Holds 3:1 on every ground. |

### Action and accent
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-primary` | `#F15A30` red.500 | `#FF6E47` red.400 | `#FFA289` red.300 | `#9A2800` red.700 | Primary action fill, selected state, progress, the checker's green. |
| `nds-primary-hover` | `#FF6E47` red.400 | `#FFA289` red.300 | `#FFC9BA` red.200 | `#761C00` red.800 | Primary fill on hover. |
| `nds-primary-active` | `#FFA289` red.300 | `#FFC9BA` red.200 | `#FFE5DD` red.100 | `#521000` red.900 | Primary fill while pressed. |
| `nds-on-primary` | `#111314` washi.950 | `#111314` washi.950 | `#1B130D` | `#FFFFFF` | Text and icons on primary, primary-hover and primary-active. |
| `nds-primary-subtle` | `#FFE5DD` red.100 | `#3A1A10` | `#3B1E12` | `#FFE5DD` red.100 | Selected rows, active nav item, tinted chips. |
| `nds-on-primary-subtle` | `#761C00` red.800 | `#FFC9BA` red.200 | `#FFC9BA` red.200 | `#521000` red.900 | Text and icons on primary-subtle. |
| `nds-accent` | `#B07B00` gold.500 | `#F8ED43` lemon.100 | `#FCB315` gold.300 | `#734F00` gold.700 | Gold, the rationed accent: one per screen. Lemon Yellow at night. |
| `nds-accent-hover` | `#D39400` gold.400 | `#FBE6A0` naples.100 | `#FFCF82` gold.200 | `#573B00` gold.800 | Accent fill on hover. |
| `nds-on-accent` | `#111314` washi.950 | `#111314` washi.950 | `#1B130D` | `#FFFFFF` | Text and icons on accent and accent-hover. |
| `nds-accent-subtle` | `#FFF1C7` | `#2E2A0E` | `#33260F` | `#FFF1C7` | Tinted ground for accent badges and callouts. |
| `nds-on-accent-subtle` | `#573B00` gold.800 | `#FBE6A0` naples.100 | `#FFCF82` gold.200 | `#3B2700` gold.900 | Text on accent-subtle. |
| `nds-disabled-bg` | `#F2EADA` washi.100 | `#25221E` | `#2F2217` | `#F2EADA` washi.100 | Fill of disabled controls. |

### Status
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-success` | `#08683A` green.700 | `#75B28A` green.400 | `#9CCBAB` green.300 | `#004F29` green.800 | Success fill (badge, toast stripe). Pair with an icon and a word. |
| `nds-on-success` | `#FFFFFF` | `#111314` washi.950 | `#1B130D` | `#FFFFFF` | Text on success. |
| `nds-success-subtle` | `#DBF2E1` green.100 | `#13261B` | `#1F2A1D` | `#DBF2E1` green.100 | Success banner ground. |
| `nds-success-text` | `#004F29` green.800 | `#9CCBAB` green.300 | `#BFE2C9` green.200 | `#00351A` green.900 | Success text and icons on success-subtle, surface and bg. |
| `nds-warning` | `#FCB315` gold.300 | `#FCB315` gold.300 | `#FCB315` gold.300 | `#FCB315` gold.300 | Warning fill. Always carries dark on-warning text. |
| `nds-on-warning` | `#111314` washi.950 | `#111314` washi.950 | `#1B130D` | `#000000` | Text on warning. |
| `nds-warning-subtle` | `#FFF1C7` | `#2E2108` | `#33260F` | `#FFF1C7` | Warning banner ground. |
| `nds-warning-text` | `#7A4F00` | `#FFCF82` gold.200 | `#FFCF82` gold.200 | `#573B00` gold.800 | Warning text and icons on warning-subtle, surface and bg. |
| `nds-danger` | `#B0172E` crimson.700 | `#FCA19F` crimson.300 | `#FCA19F` crimson.300 | `#7E001A` crimson.800 | Destructive buttons and error fills. Deeper than the accent sun. |
| `nds-on-danger` | `#FFFFFF` | `#111314` washi.950 | `#1B130D` | `#FFFFFF` | Text on danger. |
| `nds-danger-subtle` | `#FFE4E2` crimson.100 | `#3A1418` | `#3A1A17` | `#FFE4E2` crimson.100 | Error banner ground, invalid field tint. |
| `nds-danger-text` | `#B0172E` crimson.700 | `#FCA19F` crimson.300 | `#FFC8C5` crimson.200 | `#7E001A` crimson.800 | Error messages and icons on danger-subtle, surface and bg. |
| `nds-info` | `#005B8D` blue.700 | `#75A8CF` blue.400 | `#9BC3E3` blue.300 | `#00456D` blue.800 | Informational fill. |
| `nds-on-info` | `#FFFFFF` | `#111314` washi.950 | `#1B130D` | `#FFFFFF` | Text on info. |
| `nds-info-subtle` | `#E2EEF7` | `#0D2433` | `#1E2328` | `#DAEEFF` blue.100 | Info banner ground. |
| `nds-info-text` | `#005B8D` blue.700 | `#9BC3E3` blue.300 | `#B9CFDD` | `#002E4B` blue.900 | Info text and icons on info-subtle, surface and bg. |

### Brand, pattern and spatial
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-pattern-a` | `#F15A30` red.500 | `#BF3606` red.600 | `#B14802` ember.600 | `#9A2800` red.700 | Flame tongues, the foreground of the flame hem. |
| `nds-pattern-b` | `#111314` washi.950 | `#0A0B0C` | `#0E0A06` | `#000000` | Flame hem ground. |
| `nds-logo-tile` | `#111314` washi.950 | `#F4EBDD` | `#F6E6D0` | `#000000` | Logo tile ground; flips to light on dark modes so the mark never sinks. |
| `nds-logo-check` | `#F15A30` red.500 | `#F15A30` red.500 | `#F15A30` red.500 | `#FF6E47` red.400 | The flame in the mark. |
| `nds-logo-ink` | `#FBF6ED` washi.50 | `#111314` washi.950 | `#1B130D` | `#FFFFFF` | The N in the logo tile. |
| `nds-logo-sun` | `#F8ED43` lemon.100 | `#FCB315` gold.300 | `#FCB315` gold.300 | `#F8ED43` lemon.100 | The lemon heart of the flame. |
| `nds-anchor` | `#F15A30` red.500 | `#FF6E47` red.400 | `#FFA289` red.300 | `#9A2800` red.700 | World anchor dot and leader line of spatial labels. |

## Primitive ramps

Ten steps per hue in OKLCH, 50 lightest to 900 darkest, with the Wada key colour sitting on its nearest step.

| Ramp | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| red | `#FFF4F1` | `#FFE5DD` | `#FFC9BA` | `#FFA289` | `#FF6E47` | `#F15A30` | `#BF3606` | `#9A2800` | `#761C00` | `#521000` |
| ember | `#FFF4F0` | `#FFE5DA` | `#FFCAB3` | `#FEA47B` | `#EC804B` | `#D96629` | `#B14802` | `#8E3800` | `#6D2900` | `#4B1A00` |
| washi | `#FBF6ED` | `#F2EADA` | `#EBD3A2` | `#C8BDA6` | `#AAA08F` | `#8F8572` | `#756C5B` | `#5D5647` | `#464034` | `#302B20` |
| gold | `#FFF5E7` | `#FFE8C4` | `#FFCF82` | `#FCB315` | `#D39400` | `#B07B00` | `#906400` | `#734F00` | `#573B00` | `#3B2700` |
| green | `#EBFCF0` | `#DBF2E1` | `#BFE2C9` | `#9CCBAB` | `#75B28A` | `#50986B` | `#1A7444` | `#08683A` | `#004F29` | `#00351A` |
| blue | `#F0F8FF` | `#DAEEFF` | `#BFDCF3` | `#9BC3E3` | `#75A8CF` | `#508DBA` | `#2D73A4` | `#005B8D` | `#00456D` | `#002E4B` |
| crimson | `#FFF4F3` | `#FFE4E2` | `#FFC8C5` | `#FCA19F` | `#EB7B7B` | `#D6555A` | `#BF303D` | `#B0172E` | `#7E001A` | `#58000F` |

- **lemon**: 100 `#F8ED43`
- **naples**: 100 `#FBE6A0`
- **sienna**: 500 `#BB7125`

## Contrast

Every pair is tested by `npm test` (`scripts/check-contrast.mjs`) in every mode. Text needs 4.5:1 (7:1 in Bright sun); control borders, focus rings, chart marks and primary fills need 3:1.

- **Day**: 58 pairs, 0 below target. Tightest: `nds-chart-4` on `nds-bg` at 3.10:1 (needs 3).
- **Night**: 58 pairs, 0 below target. Tightest: `nds-border` on `nds-surface` at 3.76:1 (needs 3).
- **Evening**: 58 pairs, 0 below target. Tightest: `nds-border` on `nds-surface` at 4.00:1 (needs 3).
- **Bright sun**: 58 pairs, 0 below target. Tightest: `nds-on-accent` on `nds-accent` at 7.38:1 (needs 7).

The full table is in `contrast-report.md` beside the tokens.
