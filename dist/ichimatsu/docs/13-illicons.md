# Illicons

Illicons sit between icons and illustrations: 64px two-tone drawings for feature lists, onboarding steps, settings sections and empty states in small spaces. They use the theme's primary, tints and ink outline, with at most one accent mark.

## Using illicons

- In HTML: `<span data-nds-illicon="anchor-lock"></span>`. They paint with live tokens and follow every mode.
- In script: `NDS.illicon('anchor-lock')` returns SVG markup.
- As files: the Illicons asset group or `dist/ichimatsu/illicons/`, coloured for Day.
- Display at 48 to 96px. Below 48px use an icon instead.

## Set

| Name | Meaning |
| --- | --- |
| `anchor-lock` | Anchor locked in place |
| `story` | Story or chapter |
| `walk-route` | Walking route between story points |
| `headset` | Headset or mixed reality session |
| `layers` | Map layers |
| `camera-ar` | Point your camera to see AR content |
| `offline` | You are offline |
| `success` | Done, it worked |
| `attention` | Needs your attention |
| `search-empty` | Nothing found |
| `upload` | Upload files |
| `community` | People and collaborators |
| `research` | Research or experiment |
| `privacy` | Privacy and safety |
| `notification` | Notification |
| `event` | Scheduled walk or event |
| `accessibility` | Accessibility options |
| `language` | Language: English and Nepali |
| `spatial-window` | Spatial window placed in the room |
| `settings` | Settings and preferences |

## Rules

- One illicon per item in a list of features; all items in the list use illicons, or none do.
- Illicons never act as buttons on their own.
- Give an illicon an `aria-label` only when it adds meaning the text does not already give; otherwise mark it decorative with `aria-hidden="true"`.
- New illicons follow the grid: 64 by 64, 4px padding, 2.5px ink outline, fills from `{p}`, `{p2}`, `{s}`, one `{a}` accent at most.
