# Haptics

Chō (蝶, butterfly) is a vocabulary of soft flutters. The lightest touch for toggles and detents, a light tap for primary presses, two soft flutters when something commits, three rising flutters for success, two even beats for warnings, three firm beats for errors, and a fluttering rise while an anchor locks on. Fuji never uses a long buzz: in a dark room a hard vibration is louder than any sound.

Name: **蝶 Chō**, butterfly: soft flutters, never a hard buzz.

## Patterns

Values are vibration patterns in milliseconds (on, off, on…), ready for the Web Vibration API. `NDS.haptic('confirm')` reads them from the tokens.

| Token | Value | Use |
| --- | --- | --- |
| `nds-haptic-select` | `4` | Chō · the lightest touch: toggles, segmented controls, slider detents. |
| `nds-haptic-tap` | `6` | Chō · light tap on a primary press. |
| `nds-haptic-confirm` | `8 40 8` | Chō · two soft flutters when an action commits. |
| `nds-haptic-success` | `6 50 6 50 12` | Chō · three flutters rising: task complete (paired with the blossom pulse). |
| `nds-haptic-warning` | `14 80 14` | Chō · two even beats: needs attention. |
| `nds-haptic-error` | `22 60 22 60 22` | Chō · three firm beats: failed or blocked. Still never a long buzz. |
| `nds-haptic-anchor` | `4 40 6 40 8 40 10` | Chō · a fluttering rise while a spatial anchor locks on. |

## Platform mapping

| Token | iOS (UIKit) | Android | Headset controllers |
| --- | --- | --- | --- |
| `nds-haptic-select` | UISelectionFeedbackGenerator | `CLOCK_TICK` | 10ms at 0.2 amplitude |
| `nds-haptic-tap` | UIImpactFeedbackGenerator .light | `VIRTUAL_KEY` | 15ms at 0.4 |
| `nds-haptic-confirm` | UIImpactFeedbackGenerator .medium | `CONFIRM` | 25ms at 0.6 |
| `nds-haptic-success` | UINotificationFeedbackGenerator .success | `CONFIRM` then `CLOCK_TICK` | pattern as tokens at 0.6 |
| `nds-haptic-warning` | UINotificationFeedbackGenerator .warning | `REJECT` (soft) | pattern at 0.7 |
| `nds-haptic-error` | UINotificationFeedbackGenerator .error | `REJECT` | pattern at 0.9 |
| `nds-haptic-anchor` | Core Haptics: three transients, rising intensity 0.3, 0.6, 1.0 | composition of three `PRIMITIVE_TICK` rising | three pulses rising |

## Rules

- Haptics confirm what the screen already shows; they never carry information on their own.
- Use the same pattern for the same meaning everywhere. Do not design new patterns per feature.
- Fire on the moment of commitment (release, not press-down) except for selection ticks.
- Never more than one pattern per second, and never on scroll or continuous gestures except slider detents.
- Respect the setting: `NDS.haptics.enabled = false` turns them off, and the system's own vibration settings win.
- Pair success haptics with the accent pulse, warnings and errors with a banner or message.
