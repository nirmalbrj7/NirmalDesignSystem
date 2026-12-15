@@ cover
<div style="position: relative; width: 960px; height: 300px; background: var(--nds-bg); overflow: hidden;">
<svg viewBox="0 0 960 300" width="960" height="300" style="position: absolute; inset: 0;" aria-hidden="true">
<!--
blocks: a large primary hexagon with an ink outline; a hemp-leaf pattern field (pattern-a lines on pattern-b) bleeding off the bottom-right; a bamboo bud disc; an accent ember disc; a highlight leaf block; a primary-subtle relief block at radius-lg
arrangement: the hexagon sits centre-right and overlaps the pattern field; the bud floats at the hexagon's top-right corner like the logo; the ember disc sits low-left of the hexagon; the leaf highlight bleeds off the top-right
scales: space-8 rhythm, radius-lg on the relief block, radius-full on the discs, 3px ink outline on the hexagon to match the logo
-->
<defs><pattern id="asa" width="48" height="83.138" patternUnits="userSpaceOnUse"><g transform="scale(2)"><rect width="24" height="41.569" style="fill:var(--nds-pattern-b)"/><path d="M0 0L24 0M-12 20.785L36 20.785M0 41.569L24 41.569M0 0L12 20.785M24 0L12 20.785M0 0L-12 20.785M24 0L36 20.785M12 20.785L0 41.569M12 20.785L24 41.569M-12 20.785L0 41.569M36 20.785L24 41.569M12 6.928L0 0M12 6.928L24 0M12 6.928L12 20.785M0 13.857L0 0M0 13.857L12 20.785M0 13.857L-12 20.785M24 13.857L24 0M24 13.857L36 20.785M24 13.857L12 20.785M12 34.641L12 20.785M12 34.641L0 41.569M12 34.641L24 41.569M0 27.713L12 20.785M0 27.713L-12 20.785M0 27.713L0 41.569M24 27.713L12 20.785M24 27.713L36 20.785M24 27.713L24 41.569" style="fill:none;stroke:var(--nds-pattern-a);stroke-width:1.2"/></g></pattern></defs>
<style>.ps{fill:var(--nds-primary-subtle)}.p{fill:var(--nds-primary);stroke:var(--nds-border-strong);stroke-width:3;stroke-linejoin:round}.bud{fill:var(--nds-success)}.ac{fill:var(--nds-accent)}.hi{fill:var(--nds-highlight)}</style>
<rect class="ps" x="500" y="40" width="160" height="160" rx="20"/>
<rect x="640" y="132" width="320" height="168" fill="url(#asa)"/>
<rect class="hi" x="872" y="0" width="88" height="72"/>
<path class="p" d="M720 34 818 90V202L720 258 622 202V90Z"/>
<circle class="bud" cx="842" cy="52" r="18"/>
<circle class="ac" cx="600" cy="236" r="36"/>
</svg>
<div style="position: absolute; left: 48px; bottom: 40px; max-width: 460px;">
<p style="margin: 0; font-family: var(--font-display); font-weight: 900; font-size: 76px; line-height: 0.98; letter-spacing: -0.01em; color: var(--nds-text);">Nirmal<br>Asanoha</p>
<p style="margin: 14px 0 0; font-size: 14px; line-height: 20px; color: var(--nds-text-muted);">Sakura and bamboo. Small stories, carried gently.</p>
</div>
</div>

@@ principles
1. **Care first.** Asanoha is for products that look after people: families, health, learning, memory. Every screen says what is safe, who can see it and how to undo.
2. **Soft colour, firm lines.** Pink, seashell and bamboo are soft; the 2px ink outline around cards, buttons and the logo is firm. Softness never costs clarity.
3. **Stickers you can press.** Buttons and cards sit on a hard 2px ink shadow. Pressing a button collapses its shadow, so a press feels like pushing a sticker flat.
4. **Grow into place.** Motion blooms (Hana, from 96 percent with a small overshoot) and haptics follow a heartbeat (Kodō): a soft double tap that says "kept safe".
5. **Two scripts, one voice.** English and Nepali (Devanagari) sit side by side: Zen Maru Gothic and Nunito Sans for Latin, Baloo 2 for Nepali, all with the same round warmth. Kanji appears only as the name mark 麻の葉.

@@ voice
Asanoha speaks like a kind older sister: warm, plain and protective. It reassures first, then explains, then asks.

- Sentence case everywhere, including buttons and titles.
- Address the person as "you"; say "we" only for the team behind the product.
- Verbs first on actions: "Start story", "Add a voice", "Keep private".
- Say who can see something every time it matters: "Only family members can see this."
- Numbers as numerals: "8 min", "4 voices", "2 of 5".
- Errors never blame: "That didn't save. Your words are still here; try again when you're back online."
- No exclamation marks in errors. No emoji in interface copy.

@@ color
Asanoha takes its palette from Sanzo Wada's plates 242 and 276: Eosine Pink for the sakura primary, Diamine Green for bamboo, Burnt Sienna for the ember accent, Seashell Pink for soft grounds, Yellow Green for the highlight, and Black for the ink outline. The primary pink is tuned one step deeper than Eosine Pink so it passes 3:1 on white; its buttons carry ink text. The ember accent is rationed. Danger is a deep crimson that sits well below the pink in lightness. In Evening the highlight turns to Light Pinkish Cinnamon, the colour of a coal.

@@ type
Zen Maru Gothic sets display lines: a rounded Japanese gothic, soft at the edges and firm in the middle. Nunito Sans carries the interface with rounded details that match without being childish. Baloo 2 sets Nepali with the same round warmth and a taller line. JetBrains Mono labels data and code. Zen Maru Gothic also draws the name mark 麻の葉.

@@ border
The ink outline is Asanoha's signature. Cards, lists, tables, menus and dialogs use a 2px `nds-border-panel` in `nds-panel-edge`, ink by day and a warm grey at night. Solid and secondary buttons wear the same ink outline. Controls use a 2px `nds-border-control` in `nds-border`, which holds 3:1 against every ground. Dividers inside panels use the 1px hairline in `nds-border-subtle`.

@@ radius
Asanoha is rounded but not bubbly: 6px chips and badges (pills where they hold one value), 12px buttons, inputs and menus, 20px cards, 28px dialogs, sheets and spatial windows. Avatars, switches and the bud are fully round. The hexagon of the logo is the one sharp shape, and its corners are rounded by the outline's join.

@@ elevation
Height is a hard ink shadow: 2px for resting cards, 4px for menus and hovered cards, 6px and 8px with a soft spread for dialogs and spatial windows. At night the hard shadow turns black and lighter surfaces carry most of the lift. One card per view may wear `nds-shadow-frame`, the pink sticker shadow. Bright sun removes every shadow and keeps the outlines.

@@ material
The material is paper with the asanoha hemp-leaf star: pink lines on a pale pink ground by day, pink on deep plum at night. The star means "grow strong", so it marks moments of care: onboarding, privacy, safety and family settings. Glass (`nds-glass`) is kept for spatial windows, ornaments, camera overlays and sticky bars.

@@ motion
Hana (花, bloom) grows things into place: menus, chips and tooltips scale from 96 percent with a small overshoot on `nds-ease-enter` over 240ms; panels and tabs take 300ms; presses 120ms. A success ends with one bud pulse. Spatial windows take 640ms. Under reduced motion every transition collapses to a fade or an instant change.

@@ haptics
Kodō (鼓動, heartbeat) is a small vocabulary built on a soft double tap. A selection tick for toggles and detents, a light tap for primary presses, the heartbeat when something is saved, a heartbeat and an echo for success, two even beats for warnings, three heavy beats for errors, and a quickening pulse while a spatial anchor locks on.

@@ icons
Icons are drawn with round caps and joins at a 2px stroke, the same weight as the ink outline. Drawn on a 24px grid with 2px padding, the same set as every Nirmal theme.

From 0.4.0 Asanoha cuts every icon in straight hexagonal facets. Status marks sit in a hexagon, the star becomes the six-point hemp-leaf star, the guard (`tsuba`) holds one inside a hexagon, the wave becomes bamboo with its nodes and a leaf, and pins carry one accent leaf (`--nds-icon-accent`).

The woodblock layer, shared by all four themes, gives Asanoha a bamboo grove under a large hemp-leaf star on card media, a hexagon star on the featured card, bevelled hexagon-cut actions and a diamond hem. Progress ends in a hexagon point, loaders turn the hemp-leaf star, and big headings use the brush face Yuji Syuku. Patterns never sit under text, and every motif follows all four modes.

@@ logo
The mark is a pink hexagon, the cell the asanoha star is built from, outlined in ink on light grounds and bare on dark ones. The N sits inside in ink, and a bamboo-green bud floats at the top-right corner. Below 24px the bud grows so it survives as a dot. The wordmark is "nirmal" in lowercase Zen Maru Gothic Black: soft, round and friendly.
