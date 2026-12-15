# Illustrations

Spot illustrations are geometric scenes built from the theme's own parts: {{theme.words.illustration}}. They mark the big moments: welcome, empty, offline, error, success, permissions and onboarding for walking and spatial use. They never show faces, characters or crowds.

## Using illustrations

- In HTML: `<span data-nds-illustration="empty-stories"></span>`. Painted with live tokens, so they follow every mode.
- As files: the Illustrations asset group has a Day file and a `-night` file of each.
- Size: 200 to 320px wide in empty states and dialogs; up to 480px on title screens.

## Set

{{gen:illustrationList}}

## Rules

- One illustration per view, above the title of an empty state, permission request or onboarding step.
- Illustrations explain; the words still carry the message. The alt text says what the picture shows in one sentence.
- Keep the composition on a 320 by 240 frame with the ground colour from `{b}`, so it sits flush on `nds-bg`.
- New illustrations reuse the vocabulary: pattern strips, {{theme.words.accent}} as the single accent point, ink outlines at 3px, tints from `primary-subtle`. No gradients, no drop shadows, no people's faces, no copyrighted characters.
