# Color

Ichimatsu takes its palette from Sanzo Wada's plates 313 and 216: Diamine Green and Black for the checker, Carmine for the sun, and Yellow for the highlight marker. Green is the working colour: actions, selection and progress. Ink frames panels. Carmine is the accent and is rationed. Danger uses a deeper carmine than the accent so destructive actions never look like celebration.

## Rules

- Paint grounds with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Never invent greys: every neutral is a token.
- Set text in `nds-text`; secondary copy in `nds-text-muted`. Both hold 4.5:1 on `nds-bg`, `nds-bg-subtle`, `nds-surface` and `nds-surface-raised` in Day, Night and Evening, and 7:1 in Bright sun.
- Use `nds-primary` for the main action, selection and progress. Put text on it in `nds-on-primary`, never literal white: in Night and Evening the primary lightens and takes dark text.
- Ration `nds-accent`, the sun: one per screen. It is never a status colour and never a second primary.
- Status always pairs a colour with an icon and a word. Use `-subtle` grounds with `-text` foregrounds for banners and badges; solids (`nds-success`, `nds-danger`) only for small fills with their `nds-on-` text.
- Success and danger in this theme are a green and a red; danger uses a deeper carmine than the accent, so destructive actions never look like celebration. Never let colour carry the meaning alone: the icon and the word do.
- Focus is always `nds-focus`, a separate hue from primary so the ring is visible on primary buttons.
- Code against semantic tokens. Primitives (`nds-green-600`) exist for charts, illustrations and new semantic tokens, not for components.

## Source plates

- **Plate 313**: Carmine `#CC1236`, Yellow `#FFF200`, Diamine Green `#1A7444`, Black `#111314`
- **Plate 216**: Jasper Red `#EB5324`, Green `#489B6E`, Black `#111314`

## Semantic tokens by mode

### Grounds and surfaces
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-bg` | `#F5F7F8` slate.50 | `#111314` slate.950 | `#17140F` | `#FFFFFF` slate.0 | Page background behind every surface. |
| `nds-bg-subtle` | `#E8ECED` slate.100 | `#15191A` | `#1B1712` | `#F3F4F4` | Alternating sections, table zebra rows, sidebar ground. |
| `nds-surface` | `#FFFFFF` slate.0 | `#1A1F21` | `#221D17` | `#FFFFFF` slate.0 | Cards, panels, inputs and sheets. |
| `nds-surface-raised` | `#FFFFFF` slate.0 | `#222829` | `#2A241D` | `#FFFFFF` slate.0 | Menus, popovers and dialogs that float above a surface. |
| `nds-surface-sunken` | `#E8ECED` slate.100 | `#0C0E0F` | `#120F0B` | `#F3F4F4` | Wells, code blocks, track of sliders and progress bars. |
| `nds-surface-inverse` | `#111314` slate.950 | `#ECEFF0` | `#F2E8D8` | `#000000` | Tooltips and toasts: the one surface that flips. |
| `nds-scrim` | `rgba(17, 19, 20, 0.56)` | `rgba(0, 0, 0, 0.66)` | `rgba(10, 8, 5, 0.68)` | `rgba(0, 0, 0, 0.74)` | Overlay behind dialogs and sheets. |
| `nds-glass` | `rgba(255, 255, 255, 0.74)` | `rgba(26, 31, 33, 0.78)` | `rgba(34, 29, 23, 0.80)` | `#FFFFFF` | Translucent material for spatial windows, sticky bars and camera overlays. Opaque in Bright. |
| `nds-glass-rim` | `rgba(255, 255, 255, 0.90)` | `rgba(236, 239, 240, 0.16)` | `rgba(242, 232, 216, 0.16)` | `#000000` | 1px rim light on glass edges. |

### Borders and text
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-border-subtle` | `#D4D8DA` slate.200 | `#2C3438` | `#3A3128` | `#6B7276` | Dividers, table rules and card hairlines. Decorative, never the only boundary of a control. |
| `nds-border` | `#7F888C` slate.500 | `#6E787C` | `#857561` | `#000000` | Boundary of inputs, checkboxes and other controls; holds 3:1 on bg and surface. |
| `nds-border-strong` | `#111314` slate.950 | `#B6BFC1` slate.300 | `#D2C4AD` | `#000000` | Ink frames: Ichimatsu's 2px panel border, secondary buttons, selected outlines. |
| `nds-panel-edge` | `#111314` slate.950 | `#3A4448` | `#4A3F33` | `#000000` | Edge of cards and panels drawn at border-panel width. Ichimatsu frames panels in ink by day; at night the frame steps back so text leads. |
| `nds-text` | `#111314` slate.950 | `#ECEFF0` | `#F2E8D8` | `#000000` | Body copy and headings on bg, bg-subtle, surface and surface-raised. |
| `nds-text-muted` | `#4F585D` slate.700 | `#9BA3A6` slate.400 | `#BFB29E` | `#1A1A1A` | Secondary copy, helper text, placeholders and captions on bg, bg-subtle, surface and surface-raised. |
| `nds-text-inverse` | `#F5F7F8` slate.50 | `#111314` slate.950 | `#17140F` | `#FFFFFF` | Text on surface-inverse (tooltips, toasts). |
| `nds-text-disabled` | `#7F888C` slate.500 | `#5E686C` | `#6F6252` | `#4F585D` | Disabled labels on disabled-bg. Exempt from contrast minimums but kept readable. |
| `nds-link` | `#08683A` green.700 | `#9CCBAB` green.300 | `#9CCBAB` green.300 | `#004F29` green.800 | Inline links on bg and surface; always underlined. |
| `nds-highlight` | `#FFF200` yellow.100 | `#FFF200` yellow.100 | `#FCB315` amber.300 | `#FFF200` yellow.100 | Marker highlight behind text, search hits, text selection. |
| `nds-on-highlight` | `#111314` slate.950 | `#111314` slate.950 | `#17140F` | `#000000` | Text on highlight. |
| `nds-focus` | `#005B8D` blue.700 | `#9BC3E3` blue.300 | `#FFCF82` amber.200 | `#00456D` blue.800 | Focus ring, drawn 2px outside the control (3px in Bright). Holds 3:1 on every ground. |

### Action and accent
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-primary` | `#1A7444` green.600 | `#75B28A` green.400 | `#9CCBAB` green.300 | `#004F29` green.800 | Primary action fill, selected state, progress, the checker's green. |
| `nds-primary-hover` | `#08683A` green.700 | `#9CCBAB` green.300 | `#BFE2C9` green.200 | `#00351A` green.900 | Primary fill on hover. |
| `nds-primary-active` | `#004F29` green.800 | `#BFE2C9` green.200 | `#DBF2E1` green.100 | `#00240F` | Primary fill while pressed. |
| `nds-on-primary` | `#FFFFFF` | `#111314` slate.950 | `#17140F` | `#FFFFFF` | Text and icons on primary, primary-hover and primary-active. |
| `nds-primary-subtle` | `#DBF2E1` green.100 | `#0F2A1C` | `#1F2A1D` | `#DBF2E1` green.100 | Selected rows, active nav item, tinted chips. |
| `nds-on-primary-subtle` | `#004F29` green.800 | `#BFE2C9` green.200 | `#BFE2C9` green.200 | `#00351A` green.900 | Text and icons on primary-subtle. |
| `nds-accent` | `#CC1236` carmine.600 | `#F96F74` carmine.400 | `#FF9F9F` carmine.300 | `#A40027` carmine.700 | The red sun: one moment per screen. Notification dots, live markers, the logo sun, a hero highlight. |
| `nds-accent-hover` | `#A40027` carmine.700 | `#FF9F9F` carmine.300 | `#FFC8C6` carmine.200 | `#7E001B` carmine.800 | Accent fill on hover. |
| `nds-on-accent` | `#FFFFFF` | `#111314` slate.950 | `#17140F` | `#FFFFFF` | Text and icons on accent and accent-hover. |
| `nds-accent-subtle` | `#FFE4E3` carmine.100 | `#3A1216` | `#3A1A17` | `#FFE4E3` carmine.100 | Tinted ground for accent badges and callouts. |
| `nds-on-accent-subtle` | `#7E001B` carmine.800 | `#FFC8C6` carmine.200 | `#FFC8C6` carmine.200 | `#580010` carmine.900 | Text on accent-subtle. |
| `nds-disabled-bg` | `#E8ECED` slate.100 | `#222829` | `#2A241D` | `#E8ECED` slate.100 | Fill of disabled controls. |

### Status
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-success` | `#1A7444` green.600 | `#75B28A` green.400 | `#9CCBAB` green.300 | `#004F29` green.800 | Success fill (badge, toast stripe). Pair with an icon and a word. |
| `nds-on-success` | `#FFFFFF` | `#111314` slate.950 | `#17140F` | `#FFFFFF` | Text on success. |
| `nds-success-subtle` | `#DBF2E1` green.100 | `#0E2A1B` | `#1F2A1D` | `#DBF2E1` green.100 | Success banner ground. |
| `nds-success-text` | `#004F29` green.800 | `#9CCBAB` green.300 | `#BFE2C9` green.200 | `#00351A` green.900 | Success text and icons on success-subtle, surface and bg. |
| `nds-warning` | `#FCB315` amber.300 | `#FCB315` amber.300 | `#FCB315` amber.300 | `#FCB315` amber.300 | Warning fill. Always carries dark on-warning text. |
| `nds-on-warning` | `#111314` slate.950 | `#111314` slate.950 | `#17140F` | `#000000` | Text on warning. |
| `nds-warning-subtle` | `#FFF1C7` | `#2E2108` | `#33260F` | `#FFF1C7` | Warning banner ground. |
| `nds-warning-text` | `#7A4F00` | `#FFCF82` amber.200 | `#FFCF82` amber.200 | `#573B00` amber.800 | Warning text and icons on warning-subtle, surface and bg. |
| `nds-danger` | `#A40027` carmine.700 | `#F96F74` carmine.400 | `#FF9F9F` carmine.300 | `#A40027` carmine.700 | Destructive buttons and error fills. Deeper than the accent sun. |
| `nds-on-danger` | `#FFFFFF` | `#111314` slate.950 | `#17140F` | `#FFFFFF` | Text on danger. |
| `nds-danger-subtle` | `#FFE4E3` carmine.100 | `#3A1216` | `#3A1A17` | `#FFE4E3` carmine.100 | Error banner ground, invalid field tint. |
| `nds-danger-text` | `#A40027` carmine.700 | `#FF9F9F` carmine.300 | `#FFC8C6` carmine.200 | `#7E001B` carmine.800 | Error messages and icons on danger-subtle, surface and bg. |
| `nds-info` | `#005B8D` blue.700 | `#75A8CF` blue.400 | `#9BC3E3` blue.300 | `#00456D` blue.800 | Informational fill. |
| `nds-on-info` | `#FFFFFF` | `#111314` slate.950 | `#17140F` | `#FFFFFF` | Text on info. |
| `nds-info-subtle` | `#E2EEF7` | `#0D2433` | `#1E2328` | `#DAEEFF` blue.100 | Info banner ground. |
| `nds-info-text` | `#005B8D` blue.700 | `#9BC3E3` blue.300 | `#B9CFDD` | `#002E4B` blue.900 | Info text and icons on info-subtle, surface and bg. |

### Brand, pattern and spatial
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-pattern-a` | `#1A7444` green.600 | `#08683A` green.700 | `#3E6B4B` | `#004F29` green.800 | Checker squares, light half. Never behind text. |
| `nds-pattern-b` | `#111314` slate.950 | `#0A0C0D` | `#0E0C09` | `#000000` | Checker squares, dark half. |
| `nds-logo-tile` | `#111314` slate.950 | `#ECEFF0` | `#F2E8D8` | `#000000` | Logo tile ground; flips to light on dark modes so the mark never sinks. |
| `nds-logo-check` | `#1A7444` green.600 | `#1A7444` green.600 | `#1A7444` green.600 | `#004F29` green.800 | Logo checker quadrants. |
| `nds-logo-ink` | `#FFFFFF` | `#111314` slate.950 | `#17140F` | `#FFFFFF` | The N in the logo tile. |
| `nds-logo-sun` | `#CC1236` carmine.600 | `#CC1236` carmine.600 | `#CC1236` carmine.600 | `#A40027` carmine.700 | The sun in the logo. |
| `nds-anchor` | `#CC1236` carmine.600 | `#F96F74` carmine.400 | `#FF9F9F` carmine.300 | `#A40027` carmine.700 | World anchor dot and leader line of spatial labels. |

## Primitive ramps

Ten steps per hue in OKLCH, 50 lightest to 900 darkest, with the Wada key colour sitting on its nearest step.

| Ramp | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green | `#EBFCF0` | `#DBF2E1` | `#BFE2C9` | `#9CCBAB` | `#75B28A` | `#50986B` | `#1A7444` | `#08683A` | `#004F29` | `#00351A` |
| carmine | `#FFF4F3` | `#FFE4E3` | `#FFC8C6` | `#FF9F9F` | `#F96F74` | `#E44351` | `#CC1236` | `#A40027` | `#7E001B` | `#580010` |
| slate | `#F5F7F8` | `#E8ECED` | `#D4D8DA` | `#B6BFC1` | `#9BA3A6` | `#7F888C` | `#656F73` | `#4F585D` | `#34454C` | `#242D30` |
| blue | `#F0F8FF` | `#DAEEFF` | `#BFDCF3` | `#9BC3E3` | `#75A8CF` | `#508DBA` | `#2D73A4` | `#005B8D` | `#00456D` | `#002E4B` |
| amber | `#FFF5E7` | `#FFE8C4` | `#FFCF82` | `#FCB315` | `#D39400` | `#B07B00` | `#906400` | `#734F00` | `#573B00` | `#3B2700` |

- **teal**: 100 `#CCF5F1`, 300 `#62C6BF`, 500 `#399791`, 700 `#11645F`
- **yellow**: 50 `#FFFBB1`, 100 `#FFF200`
- **jasper**: 500 `#EB5324`

## Contrast

Every pair is tested by `npm test` (`scripts/check-contrast.mjs`) in every mode. Text needs 4.5:1 (7:1 in Bright sun); control borders, focus rings, chart marks and primary fills need 3:1.

- **Day**: 57 pairs, 0 below target. Tightest: `nds-border` on `nds-bg` at 3.37:1 (needs 3).
- **Night**: 57 pairs, 0 below target. Tightest: `nds-border` on `nds-surface` at 3.68:1 (needs 3).
- **Evening**: 57 pairs, 0 below target. Tightest: `nds-border` on `nds-surface` at 3.75:1 (needs 3).
- **Bright sun**: 57 pairs, 0 below target. Tightest: `nds-on-accent` on `nds-accent` at 8.05:1 (needs 7).

The full table is in `contrast-report.md` beside the tokens.
