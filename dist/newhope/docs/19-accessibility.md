# Accessibility

Nirmal targets WCAG 2.2 AA in Day, Night and Evening and AAA contrast in Bright sun. Accessibility is part of each component, not an add-on.

## Built in

- **Contrast**: every text and mark token pair is tested in every mode (`npm test`). Text 4.5:1 (7:1 in Bright sun), controls, focus rings and chart marks 3:1.
- **Focus**: one visible ring, `nds-focus`, outside every control, never removed. It uses a separate hue from primary so it shows on filled buttons.
- **Targets**: hit areas of at least 44px (56px in field mode), even for small icon buttons.
- **Keyboard**: tabs, menus, radio groups, calendars and dialogs follow the WAI-ARIA Authoring Practices patterns: arrows, Home, End, Escape, type-ahead in menus. Dialogs return focus to their trigger.
- **Semantics**: native elements first (`button`, `dialog`, `details`, `select`, `input type="range"`, `popover`). ARIA only where HTML has no element.
- **Status without colour**: every status has an icon and a word; charts have legends, direct labels and a data table.
- **Motion**: reduced-motion collapses transitions; nothing flashes more than three times a second; no autoplaying motion longer than five seconds without a pause control.
- **Transparency**: reduced-transparency turns glass solid.
- **Forced colours**: controls and cards keep a system-colour border in Windows high contrast.
- **Language**: set `lang` on the page and on every Nepali passage, so screen readers switch voice and the Devanagari face applies.

## Checklist for every screen

1. Works with keyboard only, in a logical order, with focus always visible.
2. Every image has alt text or is marked decorative; every icon-only button has a label.
3. Form fields have visible labels; errors say how to fix and are announced.
4. Content reflows at 320px width and at 200 percent zoom without horizontal scrolling (data tables excepted).
5. Checked in Day, Night, Evening and Bright sun.
6. Status messages use live regions (`role="status"`); urgent errors `role="alert"`.
7. Time limits can be extended; walking stories can pause anywhere.
8. Spatial: every gaze or dwell action has a direct alternative (hand, controller, voice or phone).

## Forms, records and field work

These apply to every theme and matter most in data-collection tools such as surveys, case management and assessments, the work the Records components are built for.

- **One question per idea.** Ask only what is needed, say why sensitive questions are asked, and offer "Prefer not to say" where an answer is personal.
- **Errors keep work.** Validate on leave or on submit, never on each keystroke. Keep every answer after an error, move focus to an error summary that links to each field, and say how to fix it.
- **Save without a connection.** Show where each record lives with SyncStatus. Never discard a queued record without a confirmation that names it.
- **Gloves and sunlight.** Use 56px targets (`nds-size-touch-field`) and Bright mode outdoors. Never rely on hover, long-press or a precise drag alone: every drag (form-builder fields, map pins) has buttons that do the same thing.
- **Grades and status.** Severity and status always carry a shape, a number or icon, and a word, as SeverityScale and the map markers do.
- **Consent.** A signature always has a typed-name alternative, and the consent words sit right above it. Read them aloud on request.
- **Maps.** A map is never the only way to find a record; pair it with a list or table of the same records.
- **AI suggestions.** Mark them as suggestions, say what they were based on, and save nothing until a person accepts or edits them.
- **Languages.** Let people switch language on every screen, including sign-in, and keep the choice per device.
