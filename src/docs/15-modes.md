# Modes: day, night, evening, bright sun

Every Nirmal product works in four lighting modes. The same components and the same semantic tokens; only the token values change. Set the mode with `data-theme` on `<html>` (or on any element, for a section in another mode).

{{gen:modesTable}}

## Choosing a mode

- **Day** is the default.
- **Night** follows the system dark preference and suits headsets and dark rooms. Surfaces lift by lightness, accents lighten and take dark text.
- **Evening** is for dusk and bedtime use: warm grounds, cream text, little blue light, an amber focus ring. Offer it with "follow time of day".
- **Bright sun** is the high-contrast mode for outdoors and low vision: text 7:1 or more, black borders around every surface and control, no soft shadows, no glass. It is selected automatically when the system asks for more contrast, or by the ambient light sensor above 10,000 lux where available.

## Auto mode

```js
NDS.mode.restore();                         // re-apply the person's saved choice
NDS.mode.set('auto', { time: true });        // follow system, contrast and time of day
NDS.mode.set('auto', { time: true, light: true, sunset: 18 });
NDS.mode.set('bright');                      // a fixed choice, stored per device
```

Call `NDS.mode.restore()` in the `<head>` before first paint to avoid a flash. Products offer the ModeSwitch component in settings, and field apps also in the app bar.

## Designing for all four

- Use only semantic tokens. A hard-coded colour breaks in at least two modes.
- Check every screen in all four modes before release. The contrast test covers token pairs; screenshots cover layout.
- Images and illustrations: provide a night variant when the image is mostly white, or set it on a `nds-surface` card.
- Maps: switch the basemap style with the mode (light, dark, warm, high-contrast).
- Charts use the mode's chart tokens; they were validated separately for each surface.
- Bright sun is not the same as Day with more contrast: test it outdoors at noon.
