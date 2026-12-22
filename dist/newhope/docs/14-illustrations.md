# Illustrations

Spot illustrations are geometric scenes built from the theme's own parts: roof lines, brick courses, the beacon disc and plain shapes. They mark the big moments: welcome, empty, offline, error, success, permissions and onboarding for walking and spatial use. They never show faces, characters or crowds.

## Using illustrations

- In HTML: `<span data-nds-illustration="empty-stories"></span>`. Painted with live tokens, so they follow every mode.
- As files: the Illustrations asset group has a Day file and a `-night` file of each.
- Size: 200 to 320px wide in empty states and dialogs; up to 480px on title screens.

## Set

| Name | Use |
| --- | --- |
| `empty-stories` | No stories yet: an open book waiting on the patterned floor |
| `no-results` | Nothing matched: a lens over an empty map |
| `offline` | Offline: the cloud is cut, your work is kept on the device |
| `anchor-lost` | Could not place the anchor: the ground could not be read |
| `success` | Done: the sun rises over the pattern |
| `walk-onboarding` | Hold your phone up and walk to the pin to open the next chapter |
| `spatial-onboarding` | Look around: windows float in your room and follow your gaze |
| `location-permission` | Allow location so stories can appear where they happened |
| `welcome` | Welcome: mountains, a patterned field and the sun |

## Rules

- One illustration per view, above the title of an empty state, permission request or onboarding step.
- Illustrations explain; the words still carry the message. The alt text says what the picture shows in one sentence.
- Keep the composition on a 320 by 240 frame with the ground colour from `{b}`, so it sits flush on `nds-bg`.
- New illustrations reuse the vocabulary: pattern strips, the lifeline teal as the single accent point, ink outlines at 3px, tints from `primary-subtle`. No gradients, no drop shadows, no people's faces, no copyrighted characters.
