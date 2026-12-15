# Dimensions

Every size in Nirmal is a multiple of 4px (`nds-baseline`). Spacing, control heights and line heights share that grid, so text and controls align across columns.

## Spacing

| Token | Value | Use |
| --- | --- | --- |
| `nds-space-0` | `0` | Flush joins. |
| `nds-space-0-5` | `2px` | Icon to badge nudge, hairline insets. |
| `nds-space-1` | `4px` | Gap between an icon and its label in compact controls. |
| `nds-space-2` | `8px` | Gap inside controls, between chips, list item rows. |
| `nds-space-3` | `12px` | Input horizontal padding, gap between form label and field. |
| `nds-space-4` | `16px` | Card padding (compact), gap between related fields, mobile page margin. |
| `nds-space-5` | `20px` | Button horizontal padding at md and lg. |
| `nds-space-6` | `24px` | Card padding, gap between cards, dialog padding. |
| `nds-space-8` | `32px` | Gap between form groups, tablet page margin. |
| `nds-space-10` | `40px` | Desktop page margin. |
| `nds-space-12` | `48px` | Gap between page sections. |
| `nds-space-16` | `64px` | Large section breaks. |
| `nds-space-20` | `80px` | Hero padding. |
| `nds-space-24` | `96px` | Marketing section rhythm. |
| `nds-space-32` | `128px` | Title screens and spatial window margins. |

- Inside a component, use the small steps (`nds-space-1` to `nds-space-3`); between components, `nds-space-4` to `nds-space-8`; between page sections, `nds-space-12` and up.
- Group by proximity: the gap inside a group is at most half the gap between groups.
- Field label to field is `nds-space-2`; field to field is `nds-space-6`; form group to form group is `nds-space-8`.

## Sizes

| Token | Value | Use |
| --- | --- | --- |
| `nds-size-control-sm` | `32px` | Height of small buttons, inputs and chips. Pointer-only surfaces. |
| `nds-size-control-md` | `40px` | Default control height. |
| `nds-size-control-lg` | `48px` | Touch-first screens and primary calls to action. |
| `nds-size-control-xl` | `56px` | Field and glove mode, kiosk, Bright sun. |
| `nds-size-touch` | `44px` | Minimum touch target, even when the visible control is smaller. |
| `nds-size-touch-field` | `56px` | Touch target for outdoor field work and gloves. |
| `nds-size-avatar-xs` | `24px` | Inline mentions. |
| `nds-size-avatar-sm` | `32px` | Lists and comments. |
| `nds-size-avatar-md` | `40px` | Default avatar. |
| `nds-size-avatar-lg` | `56px` | Profile headers. |
| `nds-size-avatar-xl` | `80px` | Profile pages. |
| `nds-size-nav` | `64px` | Top app bar height. |
| `nds-size-bottom-nav` | `72px` | Bottom navigation height, safe area excluded. |
| `nds-size-sidebar` | `272px` | Expanded side navigation width. |
| `nds-size-sidebar-rail` | `72px` | Collapsed side navigation rail. |
| `nds-size-dialog-sm` | `400px` | Confirmations. |
| `nds-size-dialog-md` | `560px` | Forms in dialogs. |
| `nds-size-dialog-lg` | `800px` | Rich content dialogs. |
| `nds-size-measure` | `68ch` | Maximum line length for reading text. |
| `nds-size-container` | `1280px` | Maximum content width. |

## Touch and pointer targets

- Every interactive element has a hit area of at least `nds-size-touch` (44 by 44px), even when the visible control is smaller. Buttons and icon buttons extend their hit area with a pseudo-element.
- Outdoor and field products (Bright sun mode, gloves, walking) use `nds-size-control-xl` and `nds-size-touch-field` (56px).
- Keep at least `nds-space-2` between adjacent targets.
- Pointer-only surfaces (desktop tools) may use `nds-size-control-sm` for dense toolbars and tables.

## Icon sizes

| Token | Value | Use |
| --- | --- | --- |
| `nds-icon-xs` | `12px` | Inside badges and dense chips. |
| `nds-icon-sm` | `16px` | Inside small controls and inline with body-sm. |
| `nds-icon-md` | `20px` | Default icon inside controls and lists. |
| `nds-icon-lg` | `24px` | Navigation, standalone icon buttons. |
| `nds-icon-xl` | `32px` | Empty states and feature rows. |
| `nds-icon-stroke` | `2.5` | Icon stroke width at 24px. |
| `nds-icon-linecap` | `square` | Icon stroke caps. |
| `nds-icon-linejoin` | `miter` | Icon stroke joins. |
