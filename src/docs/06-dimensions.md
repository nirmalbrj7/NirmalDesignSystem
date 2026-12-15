# Dimensions

Every size in Nirmal is a multiple of 4px (`nds-baseline`). Spacing, control heights and line heights share that grid, so text and controls align across columns.

## Spacing

{{gen:spacingTable}}

- Inside a component, use the small steps (`nds-space-1` to `nds-space-3`); between components, `nds-space-4` to `nds-space-8`; between page sections, `nds-space-12` and up.
- Group by proximity: the gap inside a group is at most half the gap between groups.
- Field label to field is `nds-space-2`; field to field is `nds-space-6`; form group to form group is `nds-space-8`.

## Sizes

{{gen:sizeTable}}

## Touch and pointer targets

- Every interactive element has a hit area of at least `nds-size-touch` (44 by 44px), even when the visible control is smaller. Buttons and icon buttons extend their hit area with a pseudo-element.
- Outdoor and field products (Bright sun mode, gloves, walking) use `nds-size-control-xl` and `nds-size-touch-field` (56px).
- Keep at least `nds-space-2` between adjacent targets.
- Pointer-only surfaces (desktop tools) may use `nds-size-control-sm` for dense toolbars and tables.

## Icon sizes

{{gen:iconSizeTable}}
