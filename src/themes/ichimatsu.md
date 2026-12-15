@@ cover
<div style="position: relative; width: 960px; height: 300px; background: var(--nds-bg); overflow: hidden;">
<svg viewBox="0 0 960 300" width="960" height="300" style="position: absolute; inset: 0;" aria-hidden="true">
<!--
blocks: pattern-a and pattern-b checker 240x240 (space-10 squares); accent sun r72; primary slab 240x100; highlight 80x80; primary-subtle relief 160x160 at radius-lg
arrangement: checker anchored bottom-left of the zone and bleeding off the bottom; slab bleeds bottom-right; highlight bleeds top-right; the sun overlaps the relief block
pattern: checker at the 40px spacing pitch (space-10). Ichimatsu is the checker itself, so the loud-poster row is the brand's own material
scales: space-10 squares, radius-none on slabs and checker, radius-lg on the relief block, radius-full on the sun
-->
<style>.ck-a{fill:var(--nds-pattern-a)}.ck-b{fill:var(--nds-pattern-b)}.sun{fill:var(--nds-accent)}.slab{fill:var(--nds-primary)}.hi{fill:var(--nds-highlight)}.relief{fill:var(--nds-primary-subtle)}.rl{rx:var(--nds-radius-lg)}</style>
<rect class="ck-b" x="480" y="60" width="240" height="240"/>
<rect class="ck-a" x="480" y="60" width="40" height="40"/><rect class="ck-a" x="560" y="60" width="40" height="40"/><rect class="ck-a" x="640" y="60" width="40" height="40"/>
<rect class="ck-a" x="520" y="100" width="40" height="40"/><rect class="ck-a" x="600" y="100" width="40" height="40"/><rect class="ck-a" x="680" y="100" width="40" height="40"/>
<rect class="ck-a" x="480" y="140" width="40" height="40"/><rect class="ck-a" x="560" y="140" width="40" height="40"/><rect class="ck-a" x="640" y="140" width="40" height="40"/>
<rect class="ck-a" x="520" y="180" width="40" height="40"/><rect class="ck-a" x="600" y="180" width="40" height="40"/><rect class="ck-a" x="680" y="180" width="40" height="40"/>
<rect class="ck-a" x="480" y="220" width="40" height="40"/><rect class="ck-a" x="560" y="220" width="40" height="40"/><rect class="ck-a" x="640" y="220" width="40" height="40"/>
<rect class="ck-a" x="520" y="260" width="40" height="40"/><rect class="ck-a" x="600" y="260" width="40" height="40"/><rect class="ck-a" x="680" y="260" width="40" height="40"/>
<rect class="relief rl" x="744" y="36" width="160" height="160"/>
<rect class="hi" x="880" y="0" width="80" height="80"/>
<circle class="sun" cx="800" cy="112" r="72"/>
<rect class="slab" x="720" y="220" width="240" height="80"/>
</svg>
<div style="position: absolute; left: 48px; bottom: 40px; max-width: 440px;">
<p style="margin: 0; font-family: var(--font-display); font-weight: 800; font-stretch: 85%; font-size: 80px; line-height: 0.95; letter-spacing: -0.02em; color: var(--nds-text);">Nirmal<br>Ichimatsu</p>
<p style="margin: 14px 0 0; font-size: 14px; line-height: 20px; color: var(--nds-text-muted);">A checkered field, one red sun.</p>
</div>
</div>

@@ principles
1. **Steady ground, one sun.** Green and ink carry the work; the carmine sun appears once per screen, where the moment matters. If two things are red, one of them is wrong.
2. **Frames, not fog.** Panels are drawn with a 2px ink edge, like manga frames: clear edges instead of soft shadows. At night the frame steps back so text leads.
3. **Practised movement.** Motion flows (Nagare, 320ms, smooth in and out) and haptics follow forms (Kata): a few exact patterns, always the same for the same meaning.
4. **Every light, every place.** The same product works by day, at night, at dusk and in direct sun, on a phone, a laptop or a headset. Modes are a promise, not decoration.
5. **Two scripts, one voice.** English and Nepali (Devanagari) sit side by side as equals. Kanji appears only as the theme's name mark.

@@ voice
Ichimatsu speaks like a good field guide: calm, direct, encouraging. It tells people what is happening and what to do next, in that order.

- Sentence case everywhere, including buttons and titles.
- Address the person as "you"; the product speaks as "we" only for the team behind it.
- Verbs first on actions: "Start walk", "Place anchor", "Save draft".
- Numbers as numerals with units: "20 m", "4 min", "3 of 6".
- No exclamation marks in errors. No emoji in interface copy.
- Errors say what happened, then what to do: "Weak GPS. Step into the open or switch to image anchors."

@@ color
Ichimatsu takes its palette from Sanzo Wada's plates 313 and 216: Diamine Green and Black for the checker, Carmine for the sun, and Yellow for the highlight marker. Green is the working colour: actions, selection and progress. Ink frames panels. Carmine is the accent and is rationed. Danger uses a deeper carmine than the accent so destructive actions never look like celebration.

@@ type
Bricolage Grotesque at 85 percent width sets display lines with a hand-cut, poster energy. Hanken Grotesk carries the interface at every size. Mukta sets Nepali with matching weight and a taller line. JetBrains Mono labels coordinates, overlines and code. Shippori Mincho appears only for the kanji name mark 市松.

@@ border
The 2px ink frame is Ichimatsu's signature. Cards, lists, tables, menus and dialogs use `nds-border-panel` in `nds-panel-edge`, which is ink by day and a quiet slate at night. Controls use `nds-border-control` (2px) in `nds-border`, which holds 3:1 against every ground. Dividers inside panels use the 1px `nds-border-hairline` in `nds-border-subtle`.

@@ radius
Ichimatsu is mostly square with softened corners: 8px controls, 12px cards, 16px dialogs and spatial windows, 4px chips and badges. The checker and tables stay square. Only avatars, switches and the sun are fully round. The motif layer cuts corners asymmetrically (`--nds-kiri-xs` to `--nds-kiri-lg`): a sharp corner where the blade enters and a softer one where it leaves.

@@ elevation
Elevation is mostly drawn with frames, so shadows stay small and cool by day and deepen at night. One card per view may wear `nds-shadow-frame`, the hard 4px offset shadow that reads like a printed panel. Bright sun mode removes soft shadows entirely and replaces dialog and window shadows with solid ink rings.

@@ material
The material is a printed textile: flat colour, crisp edges, the checker. Glass (`nds-glass`) is reserved for spatial windows, ornaments, camera overlays and sticky bars over moving content. The checker is drawn by a conic gradient with `nds-pattern-a` and `nds-pattern-b`, so it follows every mode without image files.

@@ motion
Nagare (流れ, flow) moves like water across stepping stones: smooth in and out on `nds-ease-standard`, 320ms for panels and tabs, 200ms for menus and tooltips, 120ms for presses. A success ends with one sun pulse (`nds-ease-pulse`), never a loop. Spatial windows take the scenic 720ms so people keep their bearings. Under reduced motion every transition collapses to a fade or an instant change.

@@ haptics
Kata (型, form) is a small vocabulary of practised taps. A selection tick for toggles and slider detents, a light tap for primary presses, one firm tap when something commits, a tap-then-beat for success, two even beats for warnings, three heavy beats for errors, and a rising triple while a spatial anchor locks on. The same meaning always uses the same pattern.

@@ icons
Icons are cut, not drawn: square caps, mitred joins and a 2px stroke, with every curve broken into short straight facets the way a blade cuts cloth. Small dots become diamonds and round frames become octagons. Status icons sit inside a hexagonal guard, and the sun, pins and anchors carry one solid disc in the accent colour (`--nds-icon-accent`, which falls back to the icon's own colour on solid fills). Five motif icons belong to this theme: `sun-card` (a sun on a playing card), `blade`, `tsuba` (a hexagonal sword guard), `flame` and `water`. Drawn on a 24px grid with 2px padding.

The motif layer, Ken (剣, the cut), carries the same idea into every component. Actions are cut on one corner and wear a narrow checker strip on the leading edge, with a hard ink offset that presses flat. Cards and dialogs end in a checker hem, and the featured card wears the sun. Checkboxes fill with a checker patch, radios become a red sun in a green ring, switches run on a checker track and slider thumbs are diamond guards. Progress is a drawn blade with a pointed tip, the spinner is a turning sun of rays around a red heart, and skeletons drift as a faint checker. Charts use mitred lines, diamond markers and blade-cut bars. Every motif is drawn from tokens, so it follows all four modes and passes the same contrast checks; animation stops under reduced motion.

@@ logo
The mark is a rounded tile split into a 2 by 2 checker: two green quadrants, two ink quadrants. The N sits across it in white, and a small carmine sun sits in the top-right ink square. Below 24px the sun grows from 4.5 to 6 units so it survives as a dot. The wordmark is "NIRMAL" in Bricolage Grotesque ExtraBold at 85 percent width, tracked at 2 percent.
