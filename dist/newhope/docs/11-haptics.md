# Haptics

Akari (灯, lamplight) is soft by default and firm when it counts. A selection tick for toggles and detents, a light tap for primary presses, two soft taps when a record is saved on the device, a tap and a longer glow when it has synced, and two firm beats for warnings and three heavy beats for errors, strong enough to feel through work gloves. A quickening pulse plays while a GPS fix or spatial anchor locks on. Haptics never replace a visible message.

Name: **灯 Akari**, lamplight: soft by default, firm enough to feel through work gloves when something needs attention.

## Patterns

Values are vibration patterns in milliseconds (on, off, on…), ready for the Web Vibration API. `NDS.haptic('confirm')` reads them from the tokens.

| Token | Value | Use |
| --- | --- | --- |
| `nds-haptic-select` | `6` | Akari · selection tick: toggles, segmented controls, slider detents. |
| `nds-haptic-tap` | `10` | Akari · light tap on a primary press. |
| `nds-haptic-confirm` | `12 70 12` | Akari · two soft taps: saved on this device. |
| `nds-haptic-success` | `12 70 24` | Akari · a tap and a longer glow: synced or submitted. |
| `nds-haptic-warning` | `30 80 30` | Akari · two firm beats: needs attention, felt through gloves. |
| `nds-haptic-error` | `50 60 50 60 50` | Akari · three heavy beats: failed or blocked. |
| `nds-haptic-anchor` | `8 60 12 60 16` | Akari · a quickening pulse while a location fix or spatial anchor locks on. |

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
