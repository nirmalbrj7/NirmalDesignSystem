# Haptics

Kodō (鼓動, heartbeat) is a small vocabulary built on a soft double tap. A selection tick for toggles and detents, a light tap for primary presses, the heartbeat when something is saved, a heartbeat and an echo for success, two even beats for warnings, three heavy beats for errors, and a quickening pulse while a spatial anchor locks on.

Name: **鼓動 Kodō**, heartbeat: a soft double tap that says kept safe.

## Patterns

Values are vibration patterns in milliseconds (on, off, on…), ready for the Web Vibration API. `NDS.haptic('confirm')` reads them from the tokens.

| Token | Value | Use |
| --- | --- | --- |
| `nds-haptic-select` | `6` | Kodō · selection tick: toggles, segmented controls, slider detents. |
| `nds-haptic-tap` | `10` | Kodō · light tap on a primary press. |
| `nds-haptic-confirm` | `14 90 10` | Kodō · the heartbeat, a soft double tap: saved and kept safe. |
| `nds-haptic-success` | `10 80 16 140 10` | Kodō · a heartbeat and an echo: task complete (paired with the bud pulse). |
| `nds-haptic-warning` | `24 70 24` | Kodō · two even beats: needs attention. |
| `nds-haptic-error` | `36 50 36 50 36` | Kodō · three heavy beats: failed or blocked. |
| `nds-haptic-anchor` | `8 60 12 60 16` | Kodō · a quickening pulse while a spatial anchor locks on. |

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
