# Color

Asanoha takes its palette from Sanzo Wada's plates 242 and 276: Eosine Pink for the sakura primary, Diamine Green for bamboo, Burnt Sienna for the ember accent, Seashell Pink for soft grounds, Yellow Green for the highlight, and Black for the ink outline. The primary pink is tuned one step deeper than Eosine Pink so it passes 3:1 on white; its buttons carry ink text. The ember accent is rationed. Danger is a deep crimson that sits well below the pink in lightness. In Evening the highlight turns to Light Pinkish Cinnamon, the colour of a coal.

## Rules

- Paint grounds with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Never invent greys: every neutral is a token.
- Set text in `nds-text`; secondary copy in `nds-text-muted`. Both hold 4.5:1 on `nds-bg`, `nds-bg-subtle`, `nds-surface` and `nds-surface-raised` in Day, Night and Evening, and 7:1 in Bright sun.
- Use `nds-primary` for the main action, selection and progress. Put text on it in `nds-on-primary`, never literal white: in Night and Evening the primary lightens and takes dark text.
- Ration `nds-accent`, the ember: one per screen. It is never a status colour and never a second primary.
- Status always pairs a colour with an icon and a word. Use `-subtle` grounds with `-text` foregrounds for banners and badges; solids (`nds-success`, `nds-danger`) only for small fills with their `nds-on-` text.
- Success is bamboo green, danger a deep crimson that sits well below the pink primary in lightness, warning amber and info blue. Never let colour carry the meaning alone: the icon and the word do.
- Focus is always `nds-focus`, a separate hue from primary so the ring is visible on primary buttons.
- Code against semantic tokens. Primitives (`nds-pink-500`) exist for charts, illustrations and new semantic tokens, not for components.

## Source colours

- **Plate 242**: Eosine Pink `#F37F94`, Diamine Green `#1A7444`, Burnt Sienna `#AE5224`, Black `#111314`
- **Plate 276**: Eosine Pink `#F37F94`, Seashell Pink `#FDD4BD`, Yellow Green `#AFD472`, Black `#111314`

## Semantic tokens by mode

### Grounds and surfaces
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-bg` | `#FFF8F4` | `#141012` | `#1A1310` | `#FFFFFF` warm.0 | Page background behind every surface. |
| `nds-bg-subtle` | `#FBEFE9` | `#1A1517` | `#201814` | `#F5F3F2` | Alternating sections, table zebra rows, sidebar ground. |
| `nds-surface` | `#FFFFFF` warm.0 | `#1F191B` | `#261C17` | `#FFFFFF` warm.0 | Cards, panels, inputs and sheets. |
| `nds-surface-raised` | `#FFFFFF` warm.0 | `#282123` | `#2E231D` | `#FFFFFF` warm.0 | Menus, popovers and dialogs that float above a surface. |
| `nds-surface-sunken` | `#F7ECE6` | `#0E0B0C` | `#140E0B` | `#F5F3F2` | Wells, code blocks, track of sliders and progress bars. |
| `nds-surface-inverse` | `#111314` warm.950 | `#F5ECEE` | `#F7E7DA` | `#000000` | Tooltips and toasts: the one surface that flips. |
| `nds-scrim` | `rgba(17, 19, 20, 0.52)` | `rgba(0, 0, 0, 0.66)` | `rgba(10, 6, 4, 0.68)` | `rgba(0, 0, 0, 0.74)` | Overlay behind dialogs and sheets. |
| `nds-glass` | `rgba(255, 255, 255, 0.76)` | `rgba(31, 25, 27, 0.80)` | `rgba(38, 28, 23, 0.80)` | `#FFFFFF` | Translucent material for spatial windows, sticky bars and camera overlays. Opaque in Bright. |
| `nds-glass-rim` | `rgba(255, 255, 255, 0.92)` | `rgba(245, 236, 238, 0.16)` | `rgba(247, 231, 218, 0.16)` | `#000000` | 1px rim light on glass edges. |

### Borders and text
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-border-subtle` | `#EBDDD6` | `#33292C` | `#3A2D25` | `#736C69` | Dividers, table rules and card hairlines. Decorative, never the only boundary of a control. |
| `nds-border` | `#8C8481` warm.500 | `#7F7477` | `#8F7A6A` | `#000000` | Boundary of inputs, checkboxes and other controls; holds 3:1 on bg and surface. |
| `nds-border-strong` | `#111314` warm.950 | `#C2BCBA` warm.300 | `#D9C4B3` | `#000000` | Ink frames: Ichimatsu's 2px panel border, secondary buttons, selected outlines. |
| `nds-panel-edge` | `#111314` warm.950 | `#4A3E42` | `#4E3E33` | `#000000` | Asanoha's ink outline on cards, lists, menus and dialogs. Ink by day; it steps back to a warm grey at night. |
| `nds-text` | `#111314` warm.950 | `#F5ECEE` | `#F7E7DA` | `#000000` | Body copy and headings on bg, bg-subtle, surface and surface-raised. |
| `nds-text-muted` | `#5C5552` warm.700 | `#B8ADB0` | `#C9B3A2` | `#1A1A1A` | Secondary copy, helper text, placeholders and captions on bg, bg-subtle, surface and surface-raised. |
| `nds-text-inverse` | `#FFF8F4` | `#141012` | `#1A1310` | `#FFFFFF` | Text on surface-inverse (tooltips, toasts). |
| `nds-text-disabled` | `#8C8481` warm.500 | `#6A5F62` | `#766455` | `#5C5552` | Disabled labels on disabled-bg. Exempt from contrast minimums but kept readable. |
| `nds-link` | `#8A3648` pink.700 | `#FF9DAD` pink.300 | `#FF9DAD` pink.300 | `#6C2535` pink.800 | Inline links on bg and surface; always underlined. |
| `nds-highlight` | `#AFD472` leaf.300 | `#AFD472` leaf.300 | `#FCC79B` cinnamon.200 | `#AFD472` leaf.300 | Marker highlight behind text, search hits, text selection. |
| `nds-on-highlight` | `#111314` warm.950 | `#111314` warm.950 | `#1A1310` | `#000000` | Text on highlight. |
| `nds-focus` | `#365882` blue.700 | `#A3C0E5` blue.300 | `#AFD472` leaf.300 | `#254266` blue.800 | Focus ring, drawn 2px outside the control (3px in Bright). Holds 3:1 on every ground. |

### Action and accent
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-primary` | `#DC6681` pink.500 | `#F37F94` pink.400 | `#FF9DAD` pink.300 | `#8A3648` pink.700 | Primary action fill, selected state, progress, the checker's green. |
| `nds-primary-hover` | `#F37F94` pink.400 | `#FF9DAD` pink.300 | `#FFC6CE` pink.200 | `#6C2535` pink.800 | Primary fill on hover. |
| `nds-primary-active` | `#FF9DAD` pink.300 | `#FFC6CE` pink.200 | `#FFE3E6` pink.100 | `#4D1422` pink.900 | Primary fill while pressed. |
| `nds-on-primary` | `#111314` warm.950 | `#111314` warm.950 | `#1A1310` | `#FFFFFF` | Text and icons on primary, primary-hover and primary-active. |
| `nds-primary-subtle` | `#FFE3E6` pink.100 | `#3B1F27` | `#3A2324` | `#FFE3E6` pink.100 | Selected rows, active nav item, tinted chips. |
| `nds-on-primary-subtle` | `#6C2535` pink.800 | `#FFC6CE` pink.200 | `#FFC6CE` pink.200 | `#4D1422` pink.900 | Text and icons on primary-subtle. |
| `nds-accent` | `#AE5224` sienna.600 | `#DA8B67` sienna.400 | `#DA8B67` sienna.400 | `#8D3908` sienna.700 | The red sun: one moment per screen. Notification dots, live markers, the logo sun, a hero highlight. |
| `nds-accent-hover` | `#8D3908` sienna.700 | `#EDAC90` sienna.300 | `#EDAC90` sienna.300 | `#6D2900` sienna.800 | Accent fill on hover. |
| `nds-on-accent` | `#FFFFFF` | `#111314` warm.950 | `#1A1310` | `#FFFFFF` | Text and icons on accent and accent-hover. |
| `nds-accent-subtle` | `#FFE5DA` sienna.100 | `#3A2117` | `#3D2417` | `#FFE5DA` sienna.100 | Tinted ground for accent badges and callouts. |
| `nds-on-accent-subtle` | `#6D2900` sienna.800 | `#FCCBB6` sienna.200 | `#FCCBB6` sienna.200 | `#4C1900` sienna.900 | Text on accent-subtle. |
| `nds-disabled-bg` | `#EDEAE9` warm.100 | `#282123` | `#2E231D` | `#EDEAE9` warm.100 | Fill of disabled controls. |

### Status
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-success` | `#1A7444` bamboo.600 | `#75B28A` bamboo.400 | `#9CCBAB` bamboo.300 | `#004F29` bamboo.800 | Success fill (badge, toast stripe). Pair with an icon and a word. |
| `nds-on-success` | `#FFFFFF` | `#111314` warm.950 | `#1A1310` | `#FFFFFF` | Text on success. |
| `nds-success-subtle` | `#DBF2E1` bamboo.100 | `#14271C` | `#1F2A1D` | `#DBF2E1` bamboo.100 | Success banner ground. |
| `nds-success-text` | `#004F29` bamboo.800 | `#9CCBAB` bamboo.300 | `#BFE2C9` bamboo.200 | `#00351A` bamboo.900 | Success text and icons on success-subtle, surface and bg. |
| `nds-warning` | `#FCB315` amber.300 | `#FCB315` amber.300 | `#FCB315` amber.300 | `#FCB315` amber.300 | Warning fill. Always carries dark on-warning text. |
| `nds-on-warning` | `#111314` warm.950 | `#111314` warm.950 | `#1A1310` | `#000000` | Text on warning. |
| `nds-warning-subtle` | `#FFF1C7` | `#2E2108` | `#33260F` | `#FFF1C7` | Warning banner ground. |
| `nds-warning-text` | `#7A4F00` | `#FFCF82` amber.200 | `#FFCF82` amber.200 | `#573B00` amber.800 | Warning text and icons on warning-subtle, surface and bg. |
| `nds-danger` | `#B0172E` crimson.700 | `#EB7B7B` crimson.400 | `#FCA19F` crimson.300 | `#7E001A` crimson.800 | Destructive buttons and error fills. Deeper than the accent sun. |
| `nds-on-danger` | `#FFFFFF` | `#111314` warm.950 | `#1A1310` | `#FFFFFF` | Text on danger. |
| `nds-danger-subtle` | `#FFE4E2` crimson.100 | `#3A1418` | `#3A1A17` | `#FFE4E2` crimson.100 | Error banner ground, invalid field tint. |
| `nds-danger-text` | `#B0172E` crimson.700 | `#FCA19F` crimson.300 | `#FFC8C5` crimson.200 | `#7E001A` crimson.800 | Error messages and icons on danger-subtle, surface and bg. |
| `nds-info` | `#365882` blue.700 | `#80A4D1` blue.400 | `#A3C0E5` blue.300 | `#254266` blue.800 | Informational fill. |
| `nds-on-info` | `#FFFFFF` | `#111314` warm.950 | `#1A1310` | `#FFFFFF` | Text on info. |
| `nds-info-subtle` | `#DEEDFF` blue.100 | `#16222F` | `#1E2328` | `#DEEDFF` blue.100 | Info banner ground. |
| `nds-info-text` | `#365882` blue.700 | `#A3C0E5` blue.300 | `#B9CFDD` | `#142C48` blue.900 | Info text and icons on info-subtle, surface and bg. |

### Brand, pattern and spatial
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-pattern-a` | `#A8495D` pink.600 | `#F37F94` pink.400 | `#DA8B67` sienna.400 | `#000000` | Hemp-leaf lines, the foreground of the pattern. |
| `nds-pattern-b` | `#FFC6CE` pink.200 | `#2A1A1F` | `#2A1D16` | `#FFFFFF` | Hemp-leaf pattern ground. |
| `nds-logo-tile` | `#F37F94` pink.400 | `#F37F94` pink.400 | `#FF9DAD` pink.300 | `#000000` | The pink hexagon of the mark. |
| `nds-logo-check` | `#111314` warm.950 | `#F37F94` pink.400 | `#FF9DAD` pink.300 | `#000000` | The hexagon's outline: ink on light grounds, the tile colour (no outline) on dark ones. |
| `nds-logo-ink` | `#111314` warm.950 | `#111314` warm.950 | `#1A1310` | `#FFFFFF` | The N in the logo tile. |
| `nds-logo-sun` | `#1A7444` bamboo.600 | `#AFD472` leaf.300 | `#AFD472` leaf.300 | `#08683A` bamboo.700 | The bamboo bud beside the hexagon. |
| `nds-anchor` | `#AE5224` sienna.600 | `#DA8B67` sienna.400 | `#DA8B67` sienna.400 | `#8D3908` sienna.700 | World anchor dot and leader line of spatial labels. |

## Primitive ramps

Ten steps per hue in OKLCH, 50 lightest to 900 darkest, with the Wada key colour sitting on its nearest step.

| Ramp | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pink | `#FFF4F5` | `#FFE3E6` | `#FFC6CE` | `#FF9DAD` | `#F37F94` | `#DC6681` | `#A8495D` | `#8A3648` | `#6C2535` | `#4D1422` |
| bamboo | `#EBFCF0` | `#DBF2E1` | `#BFE2C9` | `#9CCBAB` | `#75B28A` | `#50986B` | `#1A7444` | `#08683A` | `#004F29` | `#00351A` |
| sienna | `#FFF4F0` | `#FFE5DA` | `#FCCBB6` | `#EDAC90` | `#DA8B67` | `#C46B41` | `#AE5224` | `#8D3908` | `#6D2900` | `#4C1900` |
| warm | `#F8F6F5` | `#EDEAE9` | `#DAD6D5` | `#C2BCBA` | `#A7A09D` | `#8C8481` | `#736C69` | `#5C5552` | `#45403D` | `#2F2A29` |
| leaf | `#EFFDDE` | `#DFF5C1` | `#C5E594` | `#AFD472` | `#8EB053` | `#74933D` | `#5D782B` | `#49601B` | `#35490C` | `#223100` |
| blue | `#F1F7FF` | `#DEEDFF` | `#C4DAF5` | `#A3C0E5` | `#80A4D1` | `#5A82B3` | `#496F9E` | `#365882` | `#254266` | `#142C48` |
| amber | `#FFF5E7` | `#FFE8C4` | `#FFCF82` | `#FCB315` | `#D39400` | `#B07B00` | `#906400` | `#734F00` | `#573B00` | `#3B2700` |
| crimson | `#FFF4F3` | `#FFE4E2` | `#FFC8C5` | `#FCA19F` | `#EB7B7B` | `#D6555A` | `#BF303D` | `#B0172E` | `#7E001A` | `#58000F` |

- **seashell**: 100 `#FDD4BD`
- **cinnamon**: 200 `#FCC79B`

## Contrast

Every pair is tested by `npm test` (`scripts/check-contrast.mjs`) in every mode. Text needs 4.5:1 (7:1 in Bright sun); control borders, focus rings, chart marks and primary fills need 3:1.

- **Day**: 57 pairs, 0 below target. Tightest: `nds-primary` on `nds-bg` at 3.19:1 (needs 3).
- **Night**: 57 pairs, 0 below target. Tightest: `nds-border` on `nds-surface` at 3.85:1 (needs 3).
- **Evening**: 57 pairs, 0 below target. Tightest: `nds-border` on `nds-surface` at 4.09:1 (needs 3).
- **Bright sun**: 57 pairs, 0 below target. Tightest: `nds-on-accent` on `nds-accent` at 7.72:1 (needs 7).

The full table is in `contrast-report.md` beside the tokens.
