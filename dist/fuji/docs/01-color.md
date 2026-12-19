# Color

Fuji takes its palette from Sanzo Wada's plates 331 and 307. Dull Violet Black is the night ground, Violet is the working colour by day, Grayish Lavender A becomes the primary at night, Light Mauve and Aconite Violet tint the blossoms, and Indian Lake is the rose accent. Danger is a vermilion set well apart from the rose, so a destructive action never reads as a highlight. Peacock blue draws the focus ring and information; cobalt green marks success; cream yellow warns.

## Rules

- Paint grounds with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Never invent greys: every neutral is a token.
- Set text in `nds-text`; secondary copy in `nds-text-muted`. Both hold 4.5:1 on `nds-bg`, `nds-bg-subtle`, `nds-surface` and `nds-surface-raised` in Day, Night and Evening, and 7:1 in Bright sun.
- Use `nds-primary` for the main action, selection and progress. Put text on it in `nds-on-primary`, never literal white: in Night and Evening the primary lightens and takes dark text.
- Ration `nds-accent`, the blossom: one per screen. It is never a status colour and never a second primary.
- Status always pairs a colour with an icon and a word. Use `-subtle` grounds with `-text` foregrounds for banners and badges; solids (`nds-success`, `nds-danger`) only for small fills with their `nds-on-` text.
- Success is cobalt green, danger a vermilion kept well away from the rose accent, warning cream yellow and info peacock blue. Never let colour carry the meaning alone: the icon and the word do.
- Focus is always `nds-focus`, a separate hue from primary so the ring is visible on primary buttons.
- Code against semantic tokens. Primitives (`nds-violet-700`) exist for charts, illustrations and new semantic tokens, not for components.

## Source colours

- **Plate 331**: Dull Violet Black `#1E0E3F`, Violet `#4F4086`, Light Mauve `#9A72AA`, Indian Lake `#C53C69`
- **Plate 307**: Grayish Lavender A `#B5B1D8`, Aconite Violet `#A36AA5`, Cotinga Purple `#501345`, Carmine `#CC1236`

## Semantic tokens by mode

### Grounds and surfaces
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-bg` | `#F7F6F9` mist.50 | `#1E0E3F` mist.950 | `#1C1218` | `#FFFFFF` mist.0 | Page background behind every surface. |
| `nds-bg-subtle` | `#EBEAEE` mist.100 | `#24154A` | `#22171E` | `#F3F3F5` | Alternating sections, table zebra rows, sidebar ground. |
| `nds-surface` | `#FFFFFF` mist.0 | `#2B1D50` | `#281A22` | `#FFFFFF` mist.0 | Cards, panels, inputs and sheets. |
| `nds-surface-raised` | `#FFFFFF` mist.0 | `#35275E` | `#31212A` | `#FFFFFF` mist.0 | Menus, popovers and dialogs that float above a surface. |
| `nds-surface-sunken` | `#EBEAEE` mist.100 | `#170A33` | `#150D12` | `#F3F3F5` | Wells, code blocks, track of sliders and progress bars. |
| `nds-surface-inverse` | `#1E0E3F` mist.950 | `#F1EEFA` | `#F4E6EA` | `#000000` | Tooltips and toasts: the one surface that flips. |
| `nds-scrim` | `rgba(30, 14, 63, 0.56)` | `rgba(8, 3, 22, 0.70)` | `rgba(12, 6, 10, 0.70)` | `rgba(0, 0, 0, 0.74)` | Overlay behind dialogs and sheets. |
| `nds-glass` | `rgba(255, 255, 255, 0.70)` | `rgba(43, 29, 80, 0.70)` | `rgba(40, 26, 34, 0.74)` | `#FFFFFF` | Translucent material for spatial windows, sticky bars and camera overlays. Opaque in Bright. |
| `nds-glass-rim` | `rgba(255, 255, 255, 0.90)` | `rgba(215, 211, 244, 0.22)` | `rgba(244, 230, 234, 0.18)` | `#000000` | 1px rim light on glass edges. |

### Borders and text
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-border-subtle` | `#D7D7DC` mist.200 | `#3D2F66` | `#3C2A34` | `#6D6C77` | Dividers, table rules and card hairlines. Decorative, never the only boundary of a control. |
| `nds-border` | `#86858F` mist.500 | `#8178B2` | `#9A7F8B` | `#000000` | Boundary of inputs, checkboxes and other controls; holds 3:1 on bg and surface. |
| `nds-border-strong` | `#1E0E3F` mist.950 | `#D7D3F4` violet.200 | `#E2CCD5` | `#000000` | Ink frames: Ichimatsu's 2px panel border, secondary buttons, selected outlines. |
| `nds-panel-edge` | `#D7D7DC` mist.200 | `#45376F` | `#47323D` | `#000000` | Fuji's rim: a 1px edge on cards, lists, menus and dialogs. Quiet by day; a lavender line at night. |
| `nds-text` | `#1E0E3F` mist.950 | `#F1EEFA` | `#F4E6EA` | `#000000` | Body copy and headings on bg, bg-subtle, surface and surface-raised. |
| `nds-text-muted` | `#575561` mist.700 | `#BDB7E4` | `#C7AEB8` | `#1A1A1A` | Secondary copy, helper text, placeholders and captions on bg, bg-subtle, surface and surface-raised. |
| `nds-text-inverse` | `#F7F6F9` mist.50 | `#1E0E3F` mist.950 | `#1C1218` | `#FFFFFF` | Text on surface-inverse (tooltips, toasts). |
| `nds-text-disabled` | `#86858F` mist.500 | `#6F6597` | `#7A6370` | `#575561` | Disabled labels on disabled-bg. Exempt from contrast minimums but kept readable. |
| `nds-link` | `#4F4086` violet.700 | `#B5B1D8` violet.300 | `#CFB1DB` mauve.300 | `#2D1F56` violet.900 | Inline links on bg and surface; always underlined. |
| `nds-highlight` | `#FDBF68` cream.200 | `#FDBF68` cream.200 | `#FDBF68` cream.200 | `#FDBF68` cream.200 | Marker highlight behind text, search hits, text selection. |
| `nds-on-highlight` | `#1E0E3F` mist.950 | `#1E0E3F` mist.950 | `#1C1218` | `#000000` | Text on highlight. |
| `nds-focus` | `#006369` peacock.700 | `#84CCD1` peacock.300 | `#FDBF68` cream.200 | `#004B4F` peacock.800 | Focus ring, drawn 2px outside the control (3px in Bright). Holds 3:1 on every ground. |

### Action and accent
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-primary` | `#4F4086` violet.700 | `#B5B1D8` violet.300 | `#CFB1DB` mauve.300 | `#2D1F56` violet.900 | Primary action fill, selected state, progress, the checker's green. |
| `nds-primary-hover` | `#423376` violet.800 | `#D7D3F4` violet.200 | `#E4CEED` mauve.200 | `#1E1240` | Primary fill on hover. |
| `nds-primary-active` | `#2D1F56` violet.900 | `#EBE8FF` violet.100 | `#F4E5FA` mauve.100 | `#120A2A` | Primary fill while pressed. |
| `nds-on-primary` | `#FFFFFF` | `#1E0E3F` mist.950 | `#1C1218` | `#FFFFFF` | Text and icons on primary, primary-hover and primary-active. |
| `nds-primary-subtle` | `#EBE8FF` violet.100 | `#3D2F66` | `#3A2A3F` | `#EBE8FF` violet.100 | Selected rows, active nav item, tinted chips. |
| `nds-on-primary-subtle` | `#423376` violet.800 | `#D7D3F4` violet.200 | `#E4CEED` mauve.200 | `#2D1F56` violet.900 | Text and icons on primary-subtle. |
| `nds-accent` | `#C53C69` rose.600 | `#FD9DB4` rose.300 | `#FD9DB4` rose.300 | `#9A1C4B` rose.700 | The red sun: one moment per screen. Notification dots, live markers, the logo sun, a hero highlight. |
| `nds-accent-hover` | `#9A1C4B` rose.700 | `#FFC6D2` rose.200 | `#FFC6D2` rose.200 | `#7A0637` rose.800 | Accent fill on hover. |
| `nds-on-accent` | `#FFFFFF` | `#1E0E3F` mist.950 | `#1C1218` | `#FFFFFF` | Text and icons on accent and accent-hover. |
| `nds-accent-subtle` | `#FFE3E8` rose.100 | `#4A1E45` | `#45202E` | `#FFE3E8` rose.100 | Tinted ground for accent badges and callouts. |
| `nds-on-accent-subtle` | `#7A0637` rose.800 | `#FFC6D2` rose.200 | `#FFC6D2` rose.200 | `#550024` rose.900 | Text on accent-subtle. |
| `nds-disabled-bg` | `#EBEAEE` mist.100 | `#35275E` | `#31212A` | `#EBEAEE` mist.100 | Fill of disabled controls. |

### Status
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-success` | `#396148` cobalt.700 | `#96D1AA` cobalt.300 | `#96D1AA` cobalt.300 | `#284A34` cobalt.800 | Success fill (badge, toast stripe). Pair with an icon and a word. |
| `nds-on-success` | `#FFFFFF` | `#1E0E3F` mist.950 | `#1C1218` | `#FFFFFF` | Text on success. |
| `nds-success-subtle` | `#D6F4DF` cobalt.100 | `#1B3240` | `#1F2A24` | `#D6F4DF` cobalt.100 | Success banner ground. |
| `nds-success-text` | `#284A34` cobalt.800 | `#96D1AA` cobalt.300 | `#B5E5C5` cobalt.200 | `#173221` cobalt.900 | Success text and icons on success-subtle, surface and bg. |
| `nds-warning` | `#FDBF68` cream.200 | `#FDBF68` cream.200 | `#FDBF68` cream.200 | `#FDBF68` cream.200 | Warning fill. Always carries dark on-warning text. |
| `nds-on-warning` | `#1E0E3F` mist.950 | `#1E0E3F` mist.950 | `#1C1218` | `#000000` | Text on warning. |
| `nds-warning-subtle` | `#FFF1DC` | `#3A2A3A` | `#38281F` | `#FFF1DC` | Warning banner ground. |
| `nds-warning-text` | `#754D09` cream.700 | `#FDBF68` cream.200 | `#FDBF68` cream.200 | `#5A3900` cream.800 | Warning text and icons on warning-subtle, surface and bg. |
| `nds-danger` | `#9E1F05` vermilion.700 | `#FFA28E` vermilion.300 | `#FFA28E` vermilion.300 | `#9E1F05` vermilion.700 | Destructive buttons and error fills. Deeper than the accent sun. |
| `nds-on-danger` | `#FFFFFF` | `#1E0E3F` mist.950 | `#1C1218` | `#FFFFFF` | Text on danger. |
| `nds-danger-subtle` | `#FFE4DE` vermilion.100 | `#47203A` | `#45201F` | `#FFE4DE` vermilion.100 | Error banner ground, invalid field tint. |
| `nds-danger-text` | `#9E1F05` vermilion.700 | `#FFA28E` vermilion.300 | `#FFC9BD` vermilion.200 | `#7A1300` vermilion.800 | Error messages and icons on danger-subtle, surface and bg. |
| `nds-info` | `#006369` peacock.700 | `#84CCD1` peacock.300 | `#84CCD1` peacock.300 | `#004B4F` peacock.800 | Informational fill. |
| `nds-on-info` | `#FFFFFF` | `#1E0E3F` mist.950 | `#1C1218` | `#FFFFFF` | Text on info. |
| `nds-info-subtle` | `#D2F3F5` peacock.100 | `#173A52` | `#1D2A2E` | `#D2F3F5` peacock.100 | Info banner ground. |
| `nds-info-text` | `#006369` peacock.700 | `#84CCD1` peacock.300 | `#B0E2E6` peacock.200 | `#003236` peacock.900 | Info text and icons on info-subtle, surface and bg. |

### Brand, pattern and spatial
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-pattern-a` | `#CFB1DB` mauve.300 | `#4F4086` violet.700 | `#694776` mauve.700 | `#2D1F56` violet.900 | Kasumi mist bands, the foreground of the pattern. |
| `nds-pattern-b` | `#423376` violet.800 | `#170A33` | `#150D12` | `#000000` | Kasumi pattern ground. |
| `nds-logo-tile` | `#2B1D50` | `#D7D3F4` violet.200 | `#F4E5FA` mauve.100 | `#000000` | Logo tile ground; flips to light on dark modes so the mark never sinks. |
| `nds-logo-check` | `#B692C5` mauve.400 | `#825C91` mauve.600 | `#825C91` mauve.600 | `#B5B1D8` violet.300 | The two wisteria blossoms in the mark. |
| `nds-logo-ink` | `#D7D3F4` violet.200 | `#1E0E3F` mist.950 | `#1C1218` | `#FFFFFF` | The N in the logo tile. |
| `nds-logo-sun` | `#EC7695` rose.400 | `#C53C69` rose.600 | `#C53C69` rose.600 | `#FD9DB4` rose.300 | The rose tip of the wisteria cluster. |
| `nds-anchor` | `#C53C69` rose.600 | `#FD9DB4` rose.300 | `#FD9DB4` rose.300 | `#9A1C4B` rose.700 | World anchor dot and leader line of spatial labels. |

## Primitive ramps

Ten steps per hue in OKLCH, 50 lightest to 900 darkest, with the Wada key colour sitting on its nearest step.

| Ramp | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| violet | `#F6F5FF` | `#EBE8FF` | `#D7D3F4` | `#B5B1D8` | `#A199D0` | `#867CBB` | `#6D61A5` | `#4F4086` | `#423376` | `#2D1F56` |
| mauve | `#FCF3FF` | `#F4E5FA` | `#E4CEED` | `#CFB1DB` | `#B692C5` | `#9A72AA` | `#825C91` | `#694776` | `#50345C` | `#372040` |
| rose | `#FFF3F6` | `#FFE3E8` | `#FFC6D2` | `#FD9DB4` | `#EC7695` | `#D55179` | `#C53C69` | `#9A1C4B` | `#7A0637` | `#550024` |
| mist | `#F7F6F9` | `#EBEAEE` | `#D7D7DC` | `#BEBDC4` | `#A1A0AA` | `#86858F` | `#6D6C77` | `#575561` | `#413F4B` | `#2B2A33` |
| peacock | `#E5FCFD` | `#D2F3F5` | `#B0E2E6` | `#84CCD1` | `#52B2B9` | `#00939B` | `#007C83` | `#006369` | `#004B4F` | `#003236` |
| cobalt | `#EAFCEF` | `#D6F4DF` | `#B5E5C5` | `#96D1AA` | `#79B18C` | `#619473` | `#4C795C` | `#396148` | `#284A34` | `#173221` |
| cream | `#FFF5E9` | `#FFE7C9` | `#FDBF68` | `#EEB15B` | `#CE9543` | `#AE7B2D` | `#90631B` | `#754D09` | `#5A3900` | `#3D2600` |
| vermilion | `#FFF4F2` | `#FFE4DE` | `#FFC9BD` | `#FFA28E` | `#F3785F` | `#D2452B` | `#BE351C` | `#9E1F05` | `#7A1300` | `#550900` |

- **aconite**: 500 `#A36AA5`
- **cotinga**: 700 `#501345`

## Contrast

Every pair is tested by `npm test` (`scripts/check-contrast.mjs`) in every mode. Text needs 4.5:1 (7:1 in Bright sun); control borders, focus rings, chart marks and primary fills need 3:1.

- **Day**: 58 pairs, 0 below target. Tightest: `nds-chart-5` on `nds-bg` at 3.08:1 (needs 3).
- **Night**: 58 pairs, 0 below target. Tightest: `nds-border` on `nds-surface` at 3.77:1 (needs 3).
- **Evening**: 58 pairs, 0 below target. Tightest: `nds-text` on `heatmap step 5` at 5.98:1 (needs 4.5).
- **Bright sun**: 58 pairs, 0 below target. Tightest: `nds-chart-5` on `nds-surface` at 3.32:1 (needs 3).

The full table is in `contrast-report.md` beside the tokens.
