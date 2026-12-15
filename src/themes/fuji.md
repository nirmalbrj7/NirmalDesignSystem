@@ cover
<div style="position: relative; width: 960px; height: 300px; background: var(--nds-bg); overflow: hidden;">
<svg viewBox="0 0 960 300" width="960" height="300" style="position: absolute; inset: 0;" aria-hidden="true">
<!--
blocks: a kasumi mist field (pattern-b ground with pattern-a bands) 280x200 bleeding off the bottom; four hanging wisteria strings of discs from the top edge; a highlight moon r40; a primary-subtle relief panel at radius-xl
arrangement: mist field bottom-centre-right; wisteria strings hang from the top edge across the right half, each ending in one accent blossom; the moon sits top-right behind the strings
scales: space-8 rhythm for the blossoms, radius-full on discs and mist bands, radius-xl on the relief panel
-->
<style>.mb{fill:var(--nds-pattern-b)}.ma{fill:var(--nds-pattern-a)}.p{fill:var(--nds-primary)}.ps{fill:var(--nds-primary-subtle)}.ac{fill:var(--nds-accent)}.hi{fill:var(--nds-highlight)}.vine{stroke:var(--nds-border-subtle);stroke-width:2;fill:none}</style>
<rect class="ps" x="520" y="36" width="200" height="200" rx="32"/>
<circle class="hi" cx="868" cy="70" r="40"/>
<rect class="mb" x="560" y="120" width="300" height="180"/>
<rect class="ma" x="576" y="146" width="150" height="14" rx="7"/><rect class="ma" x="680" y="186" width="160" height="14" rx="7"/>
<rect class="ma" x="596" y="226" width="140" height="14" rx="7"/><rect class="ma" x="700" y="266" width="150" height="14" rx="7"/>
<path class="vine" d="M600 0V96M664 0V128M728 0V80M792 0V116"/>
<circle class="ps" cx="600" cy="20" r="12"/><circle class="p" cx="600" cy="48" r="11"/><circle class="p" cx="600" cy="74" r="9"/><circle class="ac" cx="600" cy="96" r="8"/>
<circle class="ps" cx="664" cy="22" r="13"/><circle class="p" cx="664" cy="52" r="12"/><circle class="p" cx="664" cy="80" r="10"/><circle class="p" cx="664" cy="106" r="9"/><circle class="ac" cx="664" cy="128" r="8"/>
<circle class="ps" cx="728" cy="18" r="11"/><circle class="p" cx="728" cy="44" r="10"/><circle class="ac" cx="728" cy="80" r="8"/>
<circle class="ps" cx="792" cy="20" r="12"/><circle class="p" cx="792" cy="48" r="11"/><circle class="p" cx="792" cy="74" r="9"/><circle class="p" cx="792" cy="96" r="8"/><circle class="ac" cx="792" cy="116" r="7"/>
</svg>
<div style="position: absolute; left: 48px; bottom: 40px; max-width: 460px;">
<p style="margin: 0; font-family: var(--font-display); font-weight: 600; font-size: 84px; line-height: 0.92; letter-spacing: -0.01em; color: var(--nds-text);">Nirmal<br><em>Fuji</em></p>
<p style="margin: 14px 0 0; font-size: 14px; line-height: 20px; color: var(--nds-text-muted);">Wisteria at night. Violet dusk, one rose blossom.</p>
</div>
</div>

@@ principles
1. **Night first, never dim.** Fuji is drawn for the dark: violet-black grounds, lavender actions, text that stays soft but always passes 4.5:1. Day is the same idea in daylight, not a different brand.
2. **One blossom.** Violet and lavender carry the work; the rose blossom appears once per screen, where the moment matters. If two things are rose, one of them is wrong.
3. **Distance, not frames.** Height is shown by distance: lighter surfaces, a 1px rim and a soft glow. Panels float; nothing is boxed in ink.
4. **Mist, not motion.** Things arrive the way mist lifts (Kasumi, 400ms, an 8px drift) and haptics flutter (Chō), never buzz. Calm is the feature.
5. **Two scripts, one voice.** English and Nepali (Devanagari) sit side by side as equals: Cormorant and Albert Sans for Latin, Martel for Nepali. Kanji appears only as the name mark 藤.

@@ voice
Fuji speaks like a storyteller at dusk: quiet, warm, a little poetic, never vague. It invites rather than instructs, and it still tells people what to do next.

- Sentence case everywhere, including buttons and titles.
- Address the person as "you"; the product speaks as "we" only for the team behind it.
- Verbs first on actions, softened by the scene: "Enter story", "Listen", "Place lantern".
- Numbers as numerals with units: "4 m ahead", "12 min", "3 of 6".
- One image per sentence at most. Errors stay plain: "We lost the anchor. Look back at the trellis to find it again."
- No exclamation marks, no emoji in interface copy.

@@ color
Fuji takes its palette from Sanzo Wada's plates 331 and 307. Dull Violet Black is the night ground, Violet is the working colour by day, Grayish Lavender A becomes the primary at night, Light Mauve and Aconite Violet tint the blossoms, and Indian Lake is the rose accent. Danger is a vermilion set well apart from the rose, so a destructive action never reads as a highlight. Peacock blue draws the focus ring and information; cobalt green marks success; cream yellow warns.

@@ type
Cormorant sets display lines with high contrast and elegant italics: it shines from 36px up, and the h2 is always italic. Albert Sans carries the interface, one size up (17px body) for night reading and headsets. Martel sets Nepali with matching contrast and a taller line. JetBrains Mono labels coordinates and code. In Bright sun, display lines switch to Albert Sans ExtraBold so thin strokes never fade outdoors. Shippori Mincho appears only for the name mark 藤.

@@ border
Fuji draws edges lightly. Cards, lists, menus and dialogs use a 1px `nds-border-panel` rim in `nds-panel-edge`: a quiet grey by day, a lavender line at night. Controls keep a 2px `nds-border-control` in `nds-border`, which holds 3:1 against every ground, so fields stay findable in the dark. Dividers inside panels use the 1px hairline in `nds-border-subtle`.

@@ radius
Fuji is round and soft: pills for buttons, chips and segmented controls; 16px inputs and menus; 24px cards; 32px dialogs, sheets and spatial windows. Badges and tooltips take 8px, checkboxes 4px. Nothing in Fuji has a sharp corner except full-bleed media.

@@ elevation
Elevation is distance. At night a raised layer is lighter (`nds-surface-raised` over `nds-surface` over `nds-bg`) and carries a soft, deep shadow; spatial windows add a faint lavender rim. One card per view may wear `nds-shadow-frame`, Fuji's halo: a lavender ring with a soft glow, the same light a gazed window takes in a headset. Bright sun drops every glow for solid black rings.

@@ material
The material is Kasumi glass: translucent violet panels with a 1px rim (`nds-glass`, `nds-glass-rim`) for spatial windows, ornaments, sticky bars and camera overlays. Flat surfaces carry everything else. The pattern is Kasumi mist, rounded bands of `nds-pattern-a` on `nds-pattern-b`, painted per mode from the theme layer. Use it for title screens and quiet headers, never under text.

@@ motion
Kasumi (霞, mist) moves like mist lifting off a hill: a fade with an 8px drift on `nds-ease-standard`, 400ms for panels and tabs, 220ms for menus and tooltips, 120ms for presses. A success ends with one soft blossom pulse, never a loop. Spatial windows take the scenic 800ms so people keep their bearings in the dark. Under reduced motion every transition collapses to a fade or an instant change.

@@ haptics
Chō (蝶, butterfly) is a vocabulary of soft flutters. The lightest touch for toggles and detents, a light tap for primary presses, two soft flutters when something commits, three rising flutters for success, two even beats for warnings, three firm beats for errors, and a fluttering rise while an anchor locks on. Fuji never uses a long buzz: in a dark room a hard vibration is louder than any sound.

@@ icons
Icons are drawn with round caps and joins at a 1.75px stroke, soft like the blossoms. Drawn on a 24px grid with 2px padding, the same set as every Nirmal theme.

From 0.4.0 Fuji keeps the shared curves and redraws its own motifs as wisteria. The sun, status marks and pins carry one accent blossom (`--nds-icon-accent`), the star becomes a five-petal flower, the guard (`tsuba`) is a wheel of petals and the wave becomes hanging racemes.

The woodblock layer, shared by all four themes, gives Fuji a night garden: racemes of wisteria hang over card media and the featured card, a moon with a ring of petals marks the featured card, and actions are pills with a diagonal violet and lilac hem. Progress is a rounded violet bar, the spinner a turning wheel of petals, and big headings use the brush face Yuji Mai. Patterns never sit under text, and every motif follows all four modes.

@@ logo
The mark is a rounded tile in night violet. The N sits on it in lavender, and a hanging wisteria cluster of three blossoms falls down the right edge: two mauve blossoms and a rose tip. Below 24px the rose tip grows so the cluster survives as a dot. At night the tile turns pale lavender with a violet-black N. The wordmark is "Nirmal" in Cormorant SemiBold Italic, like the title of a poem.
