@@ cover
<div style="position: relative; width: 960px; height: 300px; background: var(--nds-bg); overflow: hidden;">
<svg viewBox="0 0 960 300" width="960" height="300" style="position: absolute; inset: 0;" aria-hidden="true">
<!--
blocks: a sumi-ink slab 300x220 bleeding off the right and bottom edges; a flame hem of primary tongues rising from the bottom edge across the slab; an accent gold disc r56; a highlight lemon block; a primary-subtle relief block; a 6px printed offset under the slab
arrangement: slab right; the flame hem burns along its bottom; the gold disc overlaps the slab's top-left corner; the lemon block bleeds off the top-right
scales: radius-none everywhere (Homura is cut like print), radius-full on the disc, flame tongues on a 40px pitch to match the pattern tile
-->
<style>.ink{fill:var(--nds-pattern-b)}.fl{fill:var(--nds-pattern-a)}.ac{fill:var(--nds-accent)}.hi{fill:var(--nds-highlight)}.ps{fill:var(--nds-primary-subtle)}.p{fill:var(--nds-primary)}</style>
<rect class="ps" x="500" y="30" width="140" height="140"/>
<rect class="p" x="666" y="86" width="300" height="220"/>
<rect class="ink" x="660" y="80" width="300" height="220"/>
<path class="fl" d="M660 300C663 293 661 287 665 279 667 286 671 288 672 293 674 286 677 280 680 269 683 280 686 286 688 293 689 288 693 286 695 279 699 287 697 293 700 300ZM700 300C703 291 700 282 706 270 709 280 714 284 716 291 719 280 724 270 728 252 732 270 737 280 740 291 742 284 747 280 750 270 756 282 753 291 756 300ZM756 300C760 288 756 276 763 260 767 274 773 280 776 289 780 274 786 258 792 232 798 258 804 274 808 289 811 280 817 274 821 260 828 276 824 288 828 300ZM828 300C831 291 828 282 834 270 837 280 842 284 844 291 847 280 852 270 856 252 860 270 865 280 868 291 870 284 875 280 878 270 884 282 881 291 884 300ZM884 300C887 293 885 287 889 279 891 286 895 288 896 293 898 286 901 280 904 269 907 280 910 286 912 293 913 288 917 286 919 279 923 287 921 293 924 300ZM924 300C927 293 925 287 929 279 931 286 935 288 936 293 938 286 941 280 944 269 947 280 950 286 952 293 953 288 957 286 959 279 963 287 961 293 964 300Z"/>
<rect class="hi" x="876" y="0" width="84" height="56"/>
<circle class="ac" cx="668" cy="88" r="56"/>
</svg>
<div style="position: absolute; left: 48px; bottom: 40px; max-width: 520px;">
<p style="margin: 0; font-family: var(--font-display); font-weight: 400; font-size: 72px; line-height: 0.98; letter-spacing: -0.01em; text-transform: uppercase; color: var(--nds-text);">Nirmal<br>Homura</p>
<p style="margin: 14px 0 0; font-size: 14px; line-height: 20px; color: var(--nds-text-muted);">Flame on ivory paper. Fire red, sumi ink and gold.</p>
</div>
</div>

@@ principles
1. **Poster first.** Homura is set like a Taishō-era poster: ivory paper, sumi ink, fire. Big type, heavy rules, few words. Every screen has one headline and one action.
2. **One gold spark.** Fire red carries the work; gold (lemon at night) is rationed to the single moment that matters. If two things are gold, one of them is wrong.
3. **Cut like print.** Corners are square or nearly so (0, 2, 4, 8px), panels wear a 3px ink border, and raised layers sit on a hard printed offset.
4. **Ignite, then hold.** Motion rises fast and overshoots once (Moeru, 160ms), haptics strike like a drum (Taiko): one deep thump, then a light echo. Energy comes from timing, never from loops.
5. **Two scripts, one voice.** English and Nepali (Devanagari) sit side by side: Dela Gothic One and Work Sans for Latin, Teko for Nepali headings and Mukta for Nepali text. Kanji appears only as the name mark 炎.

@@ voice
Homura speaks like a good stage announcer: short, bold, generous. It names the moment, then the action, and gets out of the way.

- Sentence case for text, capitals only for labels, buttons and badges (set by the type styles, never typed in capitals).
- Address the person as "you"; say "we" only for the team behind the product.
- Verbs first, two words where possible: "Go live", "Start story", "Save draft".
- Numbers as numerals with units: "25 min", "Hall B", "3 of 6".
- Energy without noise: no exclamation marks in errors, no emoji. "Mic offline. Check the cable or switch to the room mic."

@@ color
Homura takes its palette from Sanzo Wada's plates 190 and 298: Ivory Buff for the washi paper, Black for sumi ink, Peach Red for the fire primary, Lemon Yellow for the heart of the flame, and English Red and Raw Sienna for the embers. The primary is fire, so its buttons carry ink text and an ink border. Gold is the rationed accent by day; at night it becomes Lemon Yellow. Danger is a deep crimson set apart from the fire by lightness, and every destructive action carries its icon and word.

@@ type
Dela Gothic One sets display lines: a heavy poster face whose Latin and kana share the same weight. Use it for titles only, never for paragraphs. Work Sans carries the interface, plain and sturdy at 13px; labels, buttons and badges are set in its ExtraBold capitals with open tracking. Teko sets Nepali headings, condensed like the poster face, and Mukta sets Nepali text. JetBrains Mono labels times, rooms and code. Dela Gothic One also draws the name mark 炎.

@@ border
The 3px ink border is Homura's signature. Cards, lists, tables, menus and dialogs use `nds-border-panel` (3px) in `nds-panel-edge`, sumi ink by day and a warm grey at night. Solid buttons wear a 2px ink border. Controls use `nds-border-control` (2px) in `nds-border`, which holds 3:1 against every ground. The focus ring is 3px, as heavy as the rules.

@@ radius
Homura is cut like print: 0 for most surfaces and checkboxes, 2px chips and badges, 4px buttons, inputs and menus, 8px cards, dialogs and spatial windows. Only avatars, switches and status dots are round.

@@ elevation
Raised layers sit on a hard printed offset: 4px for menus and popovers, 6px for dialogs, 8px for spatial windows, all in ink. Resting cards keep only their border. One card per view may wear `nds-shadow-frame`, the red print offset. At night the offset turns black and lighter surfaces carry the lift. Bright sun removes offsets and keeps the borders.

@@ material
The material is washi paper with a flame hem: flame tongues in `nds-pattern-a` rising from `nds-pattern-b`, only along the bottom edge of heroes and poster cards (`.nds-pattern` as a band, or `.nds-hem` on a container). Flat ivory and ink carry everything else. Glass (`nds-glass`) is kept for spatial windows, camera overlays and sticky bars over moving content.

@@ motion
Moeru (燃, to burn) ignites: elements rise fast and overshoot once on `nds-ease-enter`, 160ms for menus and tooltips, 240ms for panels and tabs, 100ms for presses. A success ends with one bright flicker (`nds-ease-pulse`), never a loop. Spatial windows take 560ms. Under reduced motion every transition collapses to a fade or an instant change.

@@ haptics
Taiko (太鼓, drum) strikes like a festival drum. A crisp tick for toggles and detents, a firm tap for primary presses, one deep thump when something commits, a thump and a light echo for success, two even beats for warnings, three heavy beats for errors, and a rising roll while a spatial anchor locks on.

@@ icons
Icons are cut with square caps and mitred joins at a heavy 2.5px stroke, to stand beside poster type. Drawn on a 24px grid with 2px padding, the same set as every Nirmal theme.

From 0.4.0 Homura cuts every icon sharp. The sun and the guard (`tsuba`) become flame wheels with a gold core (`--nds-icon-accent`), the flame is a pillar of straight tongues, the wave becomes a row of flames, the checker a row of flame teeth, and status marks sit in an octagon.

The woodblock layer, shared by all four themes, gives Homura a flame pillar in gold, orange and crimson on card media, flame wheels on the featured card, poster-sharp actions and a gold and crimson tooth hem. Progress is a blade that burns from crimson to gold, the spinner a turning flame wheel, and big headings use the brush face Yuji Boku. Patterns never sit under text, and every motif follows all four modes.

@@ logo
The mark is a sumi-ink tile with 8px corners. The N sits on it in ivory, and a peach-red flame with a lemon heart rises beside the N's top-right corner. At night the tile turns ivory with an ink N; the flame keeps its colours. The wordmark is "NIRMAL" in Dela Gothic One, tracked open at 4 percent.
