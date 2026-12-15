# Haptics

Taiko (太鼓, drum) strikes like a festival drum. A crisp tick for toggles and detents, a firm tap for primary presses, one deep thump when something commits, a thump and a light echo for success, two even beats for warnings, three heavy beats for errors, and a rising roll while a spatial anchor locks on.

Name: **太鼓 Taiko**, drum: one deep thump for big actions, then a light echo.

## Patterns

Values are vibration patterns in milliseconds (on, off, on…), ready for the Web Vibration API. `NDS.haptic('confirm')` reads them from the tokens.

| Token | Value | Use |
| --- | --- | --- |
| `nds-haptic-select` | `8` | Taiko · selection tick: toggles, segmented controls, slider detents. |
| `nds-haptic-tap` | `14` | Taiko · a firm tap on a primary press. |
| `nds-haptic-confirm` | `30` | Taiko · one deep thump when an action commits. |
| `nds-haptic-success` | `40 60 12` | Taiko · a deep thump, then a light echo: task complete (paired with the flicker). |
| `nds-haptic-warning` | `30 80 30` | Taiko · two even beats: needs attention. |
| `nds-haptic-error` | `50 40 50 40 50` | Taiko · three heavy beats: failed or blocked. |
| `nds-haptic-anchor` | `10 40 20 40 40` | Taiko · a drum roll rising while a spatial anchor locks on. |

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
