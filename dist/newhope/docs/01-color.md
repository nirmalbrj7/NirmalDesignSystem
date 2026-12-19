# Color

NewHope does not draw on Sanzo Wada's plates. Its colours come from the scene of recovery: Harbour teal for trust and calm action, Dawn apricot for hope, Sprout green for progress, Brick red for danger, Sky blue for information and focus, Concrete greys for structure, and Warm paper for the ground. Day primary is teal 700, which holds 7.2:1 with white text. In Night and Evening the primary lightens to a pale teal and takes dark text. The accent is tuned one step deeper than Dawn apricot by day so it holds 3:1 on white and still carries dark text. Teal and danger red differ in both hue and lightness, and every status pairs a colour with an icon and a word, so nothing depends on telling red from green. Focus is sky blue, a separate hue from the teal primary.

## Rules

- Paint grounds with `nds-bg`, panels with `nds-surface`, floating layers with `nds-surface-raised`. Never invent greys: every neutral is a token.
- Set text in `nds-text`; secondary copy in `nds-text-muted`. Both hold 4.5:1 on `nds-bg`, `nds-bg-subtle`, `nds-surface` and `nds-surface-raised` in Day, Night and Evening, and 7:1 in Bright sun.
- Use `nds-primary` for the main action, selection and progress. Put text on it in `nds-on-primary`, never literal white: in Night and Evening the primary lightens and takes dark text.
- Ration `nds-accent`, the dawn sun: one per screen. It is never a status colour and never a second primary.
- Status always pairs a colour with an icon and a word. Use `-subtle` grounds with `-text` foregrounds for banners and badges; solids (`nds-success`, `nds-danger`) only for small fills with their `nds-on-` text.
- Success is sprout green, danger is brick red, warning is amber and info is sky blue. Teal is never a status: it is the primary. Never let colour carry the meaning alone: the icon and the word do.
- Focus is always `nds-focus`, a separate hue from primary so the ring is visible on primary buttons.
- Code against semantic tokens. Primitives (`nds-teal-700`) exist for charts, illustrations and new semantic tokens, not for components.

## Source colours

- **Harbour and dawn**: Harbour teal `#0B5F5C`, Dawn apricot `#F39A3A`, Warm paper `#F7F6F2`, Night slate `#0E1716`
- **Rebuilding**: Sprout green `#3A7F2B`, Brick `#B9352A`, Sky `#2B5FB3`, Concrete `#66706E`

## Semantic tokens by mode

### Grounds and surfaces
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-bg` | `#F7F6F2` paper.50 | `#0E1716` | `#19140F` | `#FFFFFF` stone.0 | Page background behind every surface: warm paper by day. |
| `nds-bg-subtle` | `#EFEEE8` paper.100 | `#131E1D` | `#1F1913` | `#F2F2F2` | Alternating sections, table zebra rows, sidebar ground. |
| `nds-surface` | `#FFFFFF` stone.0 | `#182423` | `#261F18` | `#FFFFFF` stone.0 | Cards, panels, inputs and sheets. |
| `nds-surface-raised` | `#FFFFFF` stone.0 | `#1F2D2C` | `#2E261D` | `#FFFFFF` stone.0 | Menus, popovers and dialogs that float above a surface. |
| `nds-surface-sunken` | `#E4E2DA` paper.200 | `#0A1110` | `#120E0A` | `#F2F2F2` | Wells, code blocks, form-builder canvas, track of sliders and progress bars. |
| `nds-surface-inverse` | `#121A19` stone.950 | `#EAF2F0` | `#F4E9DB` | `#000000` | Tooltips and toasts: the one surface that flips. |
| `nds-scrim` | `rgba(18, 26, 25, 0.52)` | `rgba(0, 0, 0, 0.66)` | `rgba(10, 6, 4, 0.68)` | `rgba(0, 0, 0, 0.74)` | Overlay behind dialogs and sheets. |
| `nds-glass` | `rgba(255, 255, 255, 0.82)` | `rgba(24, 36, 35, 0.84)` | `rgba(38, 31, 24, 0.84)` | `#FFFFFF` | Translucent material for sticky bars, map overlays and camera overlays. Opaque in Bright. |
| `nds-glass-rim` | `rgba(255, 255, 255, 0.92)` | `rgba(234, 242, 240, 0.16)` | `rgba(244, 233, 219, 0.16)` | `#000000` | 1px rim light on glass edges. |

### Borders and text
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-border-subtle` | `#DEDCD3` | `#2A3837` | `#3A3026` | `#66706E` stone.600 | Dividers, table rules and card hairlines. Decorative, never the only boundary of a control. |
| `nds-border` | `#66706E` stone.600 | `#7E8E8B` | `#8F7D69` | `#000000` | Boundary of inputs, checkboxes and other controls; holds 3:1 on bg and surface. |
| `nds-border-strong` | `#232B2A` stone.900 | `#BEC4C2` stone.300 | `#D9C8B3` | `#000000` | Secondary buttons, selected outlines and strong frames. |
| `nds-panel-edge` | `#D3D0C6` | `#2F3F3D` | `#43382C` | `#000000` | NewHope's quiet 1px panel edge on cards, lists, tables, menus and dialogs. |
| `nds-text` | `#121A19` stone.950 | `#EAF2F0` | `#F4E9DB` | `#000000` | Body copy and headings on bg, bg-subtle, surface and surface-raised. |
| `nds-text-muted` | `#4E5856` stone.700 | `#A9B8B5` | `#C9B8A3` | `#1A1A1A` | Secondary copy, helper text, placeholders and captions on bg, bg-subtle, surface and surface-raised. |
| `nds-text-inverse` | `#F7F6F2` paper.50 | `#0E1716` | `#19140F` | `#FFFFFF` | Text on surface-inverse (tooltips, toasts). |
| `nds-text-disabled` | `#828B89` stone.500 | `#5F6E6C` | `#77685A` | `#4E5856` stone.700 | Disabled labels on disabled-bg. Exempt from contrast minimums but kept readable. |
| `nds-link` | `#0B5F5C` teal.700 | `#79C9C3` teal.300 | `#7FCFC6` | `#073533` teal.900 | Inline links on bg and surface; always underlined. |
| `nds-highlight` | `#FFD09A` dawn.200 | `#FDB463` dawn.300 | `#FDB463` dawn.300 | `#FDB463` dawn.300 | Marker highlight behind text, search hits, text selection. |
| `nds-on-highlight` | `#121A19` stone.950 | `#121A19` stone.950 | `#19140F` | `#000000` | Text on highlight. |
| `nds-focus` | `#224B91` sky.700 | `#8DB6EF` sky.300 | `#FDB463` dawn.300 | `#1B3A70` sky.800 | Focus ring, drawn 3px outside the control. Holds 3:1 on every ground and differs from primary. |

### Action and accent
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-primary` | `#0B5F5C` teal.700 | `#79C9C3` teal.300 | `#7FCFC6` | `#0A4A48` teal.800 | Primary action fill, selected state, progress. |
| `nds-primary-hover` | `#0A4A48` teal.800 | `#ABE0DC` teal.200 | `#A3DED7` | `#073533` teal.900 | Primary fill on hover. |
| `nds-primary-active` | `#073533` teal.900 | `#D5F0EE` teal.100 | `#C6EBE6` | `#04211F` | Primary fill while pressed. |
| `nds-on-primary` | `#FFFFFF` stone.0 | `#121A19` stone.950 | `#19140F` | `#FFFFFF` | Text and icons on primary, primary-hover and primary-active. |
| `nds-primary-subtle` | `#D5F0EE` teal.100 | `#173634` | `#26302A` | `#D5F0EE` teal.100 | Selected rows, active nav item, tinted chips, the selected field in the form builder. |
| `nds-on-primary-subtle` | `#0A4A48` teal.800 | `#ABE0DC` teal.200 | `#BFE5DF` | `#073533` teal.900 | Text and icons on primary-subtle. |
| `nds-accent` | `#BD6E14` | `#F39A3A` dawn.400 | `#FDB463` dawn.300 | `#6E3909` dawn.800 | The dawn sun: one moment per screen. Notification dots, the logo sun, a hero highlight, a new-item marker. Never a status colour. |
| `nds-accent-hover` | `#DB7F1F` dawn.500 | `#FDB463` dawn.300 | `#FFD09A` dawn.200 | `#4A2606` dawn.900 | Accent fill on hover. |
| `nds-on-accent` | `#121A19` stone.950 | `#121A19` stone.950 | `#19140F` | `#FFFFFF` | Text and icons on accent and accent-hover. |
| `nds-accent-subtle` | `#FFE8CC` dawn.100 | `#3A2612` | `#3D2914` | `#FFE8CC` dawn.100 | Tinted ground for accent badges and callouts. |
| `nds-on-accent-subtle` | `#6E3909` dawn.800 | `#FFD09A` dawn.200 | `#FFD09A` dawn.200 | `#4A2606` dawn.900 | Text on accent-subtle. |
| `nds-disabled-bg` | `#ECEEED` stone.100 | `#1F2D2C` | `#2E261D` | `#ECEEED` stone.100 | Fill of disabled controls. |

### Status
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-success` | `#2D6622` sprout.700 | `#6DB656` sprout.400 | `#94CF7C` sprout.300 | `#214D1A` sprout.800 | Success fill (badge, toast stripe, synced dot). Pair with an icon and a word. |
| `nds-on-success` | `#FFFFFF` stone.0 | `#121A19` stone.950 | `#19140F` | `#FFFFFF` | Text on success. |
| `nds-success-subtle` | `#DCF2D1` sprout.100 | `#16291A` | `#232B1C` | `#DCF2D1` sprout.100 | Success banner ground. |
| `nds-success-text` | `#214D1A` sprout.800 | `#94CF7C` sprout.300 | `#BCE3A9` sprout.200 | `#163511` sprout.900 | Success text and icons on success-subtle, surface and bg. |
| `nds-warning` | `#FFBE4D` amber.300 | `#FFBE4D` amber.300 | `#FFBE4D` amber.300 | `#FFBE4D` amber.300 | Warning fill. Always carries dark on-warning text and a triangle icon. |
| `nds-on-warning` | `#121A19` stone.950 | `#121A19` stone.950 | `#19140F` | `#000000` | Text on warning. |
| `nds-warning-subtle` | `#FFEBBF` amber.100 | `#2E2308` | `#33270F` | `#FFEBBF` amber.100 | Warning banner ground, offline and queued states. |
| `nds-warning-text` | `#664004` amber.800 | `#FFD68A` amber.200 | `#FFD68A` amber.200 | `#452B03` amber.900 | Warning text and icons on warning-subtle, surface and bg. |
| `nds-danger` | `#992A21` brick.700 | `#EE6E5D` brick.400 | `#FB9A8B` brick.300 | `#76211A` brick.800 | Destructive buttons, error fills and unsafe-building markers. |
| `nds-on-danger` | `#FFFFFF` stone.0 | `#121A19` stone.950 | `#19140F` | `#FFFFFF` | Text on danger. |
| `nds-danger-subtle` | `#FFE2DD` brick.100 | `#3A1714` | `#3A1B16` | `#FFE2DD` brick.100 | Error banner ground, invalid field tint. |
| `nds-danger-text` | `#992A21` brick.700 | `#FB9A8B` brick.300 | `#FFC3B9` brick.200 | `#76211A` brick.800 | Error messages and icons on danger-subtle, surface and bg. |
| `nds-info` | `#224B91` sky.700 | `#5F95E3` sky.400 | `#8DB6EF` sky.300 | `#1B3A70` sky.800 | Informational fill. |
| `nds-on-info` | `#FFFFFF` stone.0 | `#121A19` stone.950 | `#19140F` | `#FFFFFF` | Text on info. |
| `nds-info-subtle` | `#DCEAFC` sky.100 | `#152337` | `#1E2328` | `#DCEAFC` sky.100 | Info banner ground. |
| `nds-info-text` | `#224B91` sky.700 | `#8DB6EF` sky.300 | `#B9CFDD` | `#13284F` sky.900 | Info text and icons on info-subtle, surface and bg. |

### Brand, pattern and spatial
| Token | Day | Night | Evening | Bright sun | Use |
| --- | --- | --- | --- | --- | --- |
| `nds-pattern-a` | `#D9D5C9` | `#26403D` | `#45372A` | `#000000` | Running-bond mortar lines, the foreground of the pattern. |
| `nds-pattern-b` | `#EFEEE8` paper.100 | `#121D1C` | `#1E1812` | `#FFFFFF` | Running-bond pattern ground. |
| `nds-logo-tile` | `#0B5F5C` teal.700 | `#79C9C3` teal.300 | `#7FCFC6` | `#000000` | The teal tile of the mark. |
| `nds-logo-check` | `#FFD09A` dawn.200 | `#121A19` stone.950 | `#19140F` | `#FFFFFF` | The roof line over the N. |
| `nds-logo-ink` | `#FFFFFF` stone.0 | `#121A19` stone.950 | `#19140F` | `#FFFFFF` | The N in the logo tile. |
| `nds-logo-sun` | `#F39A3A` dawn.400 | `#F39A3A` dawn.400 | `#FDB463` dawn.300 | `#000000` | The dawn sun beside the tile. |
| `nds-anchor` | `#BD6E14` | `#F39A3A` dawn.400 | `#FDB463` dawn.300 | `#6E3909` dawn.800 | Map pin dot and leader line of spatial and AR labels. |

## Primitive ramps

Ten steps per hue in OKLCH, 50 lightest to 900 darkest, with the theme's key colour sitting on its nearest step.

| Ramp | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| teal | `#EEF9F8` | `#D5F0EE` | `#ABE0DC` | `#79C9C3` | `#46AEA8` | `#1F918C` | `#0E7772` | `#0B5F5C` | `#0A4A48` | `#073533` |
| dawn | `#FFF6EC` | `#FFE8CC` | `#FFD09A` | `#FDB463` | `#F39A3A` | `#DB7F1F` | `#B96511` | `#944E0C` | `#6E3909` | `#4A2606` |
| stone | `#F6F7F6` | `#ECEEED` | `#D8DCDB` | `#BEC4C2` | `#A0A8A6` | `#828B89` | `#66706E` | `#4E5856` | `#384140` | `#232B2A` |
| sprout | `#F0FAEB` | `#DCF2D1` | `#BCE3A9` | `#94CF7C` | `#6DB656` | `#4F9A3B` | `#3A7F2B` | `#2D6622` | `#214D1A` | `#163511` |
| sky | `#F0F6FE` | `#DCEAFC` | `#B9D3F7` | `#8DB6EF` | `#5F95E3` | `#3D77CF` | `#2B5FB3` | `#224B91` | `#1B3A70` | `#13284F` |
| amber | `#FFF7E6` | `#FFEBBF` | `#FFD68A` | `#FFBE4D` | `#F5A524` | `#D98A0B` | `#B36F06` | `#8C5605` | `#664004` | `#452B03` |
| brick | `#FFF3F1` | `#FFE2DD` | `#FFC3B9` | `#FB9A8B` | `#EE6E5D` | `#D84B3A` | `#B9352A` | `#992A21` | `#76211A` | `#521712` |

- **paper**: 50 `#F7F6F2`, 100 `#EFEEE8`, 200 `#E4E2DA`

## Contrast

Every pair is tested by `npm test` (`scripts/check-contrast.mjs`) in every mode. Text needs 4.5:1 (7:1 in Bright sun); control borders, focus rings, chart marks and primary fills need 3:1.

- **Day**: 58 pairs, 0 below target. Tightest: `nds-on-accent` on `nds-accent` at 4.55:1 (needs 4.5).
- **Night**: 58 pairs, 0 below target. Tightest: `nds-text` on `heatmap step 5` at 5.25:1 (needs 4.5).
- **Evening**: 58 pairs, 0 below target. Tightest: `nds-text` on `heatmap step 5` at 5.13:1 (needs 4.5).
- **Bright sun**: 58 pairs, 0 below target. Tightest: `nds-danger-text` on `nds-danger-subtle` at 8.58:1 (needs 7).

The full table is in `contrast-report.md` beside the tokens.
