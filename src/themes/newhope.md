@@ cover
<div style="position: relative; width: 960px; height: 300px; background: var(--nds-bg); overflow: hidden;">
<svg viewBox="0 0 960 300" width="960" height="300" style="position: absolute; inset: 0;" aria-hidden="true">
<!--
blocks: a running-bond brick field (pattern-a mortar on pattern-b) rising from the bottom-right like a wall being rebuilt; a primary teal house shape with a roof chevron; a dawn sun rising behind the roof; a highlight band at the horizon; a primary-subtle relief block at radius-lg
arrangement: the house sits centre-right on the brick field; the sun sits half above the roof line at the top-right like the logo; the relief block sits behind the house to the left
scales: space-8 rhythm, radius-lg on the relief block, radius-full on the sun, round 4px joins on the roof line to match the logo
-->
<defs><pattern id="bond" width="48" height="24" patternUnits="userSpaceOnUse"><rect width="48" height="24" style="fill:var(--nds-pattern-b)"/><path d="M0 0.5H48M0 12.5H48M0.5 0.5V12.5M24.5 12.5V24.5" style="fill:none;stroke:var(--nds-pattern-a);stroke-width:1"/></pattern></defs>
<style>.ps{fill:var(--nds-primary-subtle)}.p{fill:var(--nds-primary)}.roof{fill:none;stroke:var(--nds-accent);stroke-width:10;stroke-linecap:round;stroke-linejoin:round}.ac{fill:var(--nds-accent)}.hi{fill:var(--nds-highlight)}.win{fill:var(--nds-highlight)}</style>
<rect class="ps" x="500" y="56" width="168" height="168" rx="14"/>
<rect x="560" y="204" width="400" height="96" fill="url(#bond)"/>
<rect class="hi" x="560" y="196" width="400" height="8"/>
<circle class="ac" cx="852" cy="92" r="40"/>
<path class="p" d="M640 204V128L728 72 816 128V204Z"/>
<path class="roof" d="M624 132 728 64 832 132"/>
<rect class="win" x="712" y="148" width="32" height="56" rx="4"/>
</svg>
<div style="position: absolute; left: 48px; bottom: 40px; max-width: 460px;">
<p style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: 76px; line-height: 0.98; letter-spacing: -0.02em; color: var(--nds-text);">Nirmal<br>NewHope</p>
<p style="margin: 14px 0 0; font-size: 15px; line-height: 22px; color: var(--nds-text-muted);">Harbour teal and a dawn sun. Calm, clear tools for rebuilding homes and lives.</p>
</div>
</div>

@@ principles
1. **Calm in a crisis.** NewHope is for people working after a disaster: field assessors, engineers, case workers, volunteers and the households they serve. Screens stay quiet, say what happened in plain words and never add alarm that the facts do not.
2. **Readable by everyone, everywhere.** Atkinson Hyperlegible was drawn for low vision, so similar letters (I, l, 1; O, 0) are easy to tell apart on a cracked phone in the sun. Body text starts at 17px, touch targets at 48px, focus rings at 3px, and Bright mode holds 7:1.
3. **Works offline, says so honestly.** Every record shows where it lives: saved on this device, waiting to sync, synced or in conflict. Nothing is lost silently, and nothing claims to be sent before it is.
4. **Dignity first.** People are households and neighbours, not cases or victims. Interfaces ask only what is needed, say who will see it and why, and let people correct their own records.
5. **Hope, rationed.** Teal carries trust and action. The dawn apricot is the one warm moment on a screen: a finished home, a new record, the logo sun. Status colours always come with an icon and a word.
6. **Many languages, one voice.** English and Nepali (Devanagari) sit side by side at the same weight, with Nepali one size up. The only Japanese is the name mark 希望, kibō, hope.

@@ voice
NewHope speaks like a steady, kind field coordinator: plain, respectful and practical. It says what happened, what it means and what to do next.

- Sentence case everywhere, including buttons and titles.
- Address the person as "you". Call people households, families, owners or residents, never victims or beneficiaries.
- Verbs first on actions: "Start assessment", "Add photo", "Sync now", "Assign engineer".
- Say where data lives and who can see it: "Saved on this phone. It will send when you are back online." "Only your team and the household can see this."
- Numbers as numerals with units: "3 of 12 sections", "1,284 homes", "± 6 m".
- Errors never blame and always keep work: "That didn't send. Your answers are safe on this phone. We'll try again when you're online."
- Plain words over jargon: "unsafe to enter" before "red-tagged"; explain any technical term the first time.
- No exclamation marks, no emoji and no humour in interface copy. Celebrate quietly: "Home marked complete."

@@ color
NewHope does not draw on Sanzo Wada's plates. Its colours come from the scene of recovery: Harbour teal for trust and calm action, Dawn apricot for hope, Sprout green for progress, Brick red for danger, Sky blue for information and focus, Concrete greys for structure, and Warm paper for the ground. Day primary is teal 700, which holds 7.2:1 with white text. In Night and Evening the primary lightens to a pale teal and takes dark text. The accent is tuned one step deeper than Dawn apricot by day so it holds 3:1 on white and still carries dark text. Teal and danger red differ in both hue and lightness, and every status pairs a colour with an icon and a word, so nothing depends on telling red from green. Focus is sky blue, a separate hue from the teal primary.

@@ type
Lexend sets display lines: wide, open letterforms that research links to easier reading. Atkinson Hyperlegible Next carries the interface; it was designed by the Braille Institute so that confusable letters and numerals stay distinct for readers with low vision. Atkinson Hyperlegible Mono sets record ids, coordinates and code, so a 0 never reads as an O. Noto Sans Devanagari sets Nepali one size larger with a taller line. Noto Sans JP draws only the name mark 希望. Body text starts at 17px, one step above the other themes, because NewHope is read outdoors, on small phones and by tired eyes.

@@ border
NewHope's panels have a quiet 1px `nds-border-panel` edge in `nds-panel-edge` and a soft, close shadow, so dense case screens do not look like a grid of boxes. Controls are firm: inputs, checkboxes, radios and secondary buttons use a 2px `nds-border-control` in `nds-border`, which holds 3:1 against every ground. The focus ring is 3px, one pixel wider than in other themes, with a 2px gap. Dividers inside panels use the 1px hairline in `nds-border-subtle`.

@@ radius
NewHope is gently rounded: 6px chips and badges, 10px buttons, inputs, menus and form-builder fields, 14px cards, panels and tables, 20px dialogs and sheets. Avatars, switches, status dots and the sync pill are fully round. Maps and photos run square to the edge.

@@ elevation
Height is a soft, close shadow: 1px for resting cards, 4px for menus, sticky bars and hovered cards, 12px and 24px for dialogs and full-screen sheets. At night shadows deepen and lighter surfaces carry most of the lift. One card per screen may wear `nds-shadow-frame`, the dawn rule: a 4px apricot top edge for the thing that matters most now, such as the next visit or the household's progress. Bright sun removes every shadow and draws a black outline on dialogs instead.

@@ material
The material is warm paper with a running bond: the brick-course pattern of a wall being rebuilt, in quiet mortar lines on paper by day and teal-grey on slate at night. It marks moments of progress and welcome: onboarding, empty states, a completed home. It never sits under text, forms, maps or data. Glass (`nds-glass`) is kept for sticky bars, map overlays and camera overlays.

@@ motion
Yoake (夜明け, dawn) lets things rise gently into place: menus, chips and tooltips rise 4px and fade in over 180ms on `nds-ease-enter`, with no overshoot or bounce, because bouncing feels flippant in a crisis and can upset people with vestibular disorders. Panels and tabs take 240ms, dialogs 320ms, presses 120ms. Map fly-to and location lock take 560ms. Sync spinners turn slowly. Under reduced motion every transition becomes an instant change or a plain fade and spinners stop.

@@ haptics
Akari (灯, lamplight) is soft by default and firm when it counts. A selection tick for toggles and detents, a light tap for primary presses, two soft taps when a record is saved on the device, a tap and a longer glow when it has synced, and two firm beats for warnings and three heavy beats for errors, strong enough to feel through work gloves. A quickening pulse plays while a GPS fix or spatial anchor locks on. Haptics never replace a visible message.

@@ icons
Icons are drawn with round caps and joins at a 2px stroke on a 24px grid with 2px padding, the same set as every Nirmal theme. NewHope adds field and recovery icons that every theme can use: house-crack, hard hat, hammer, clipboard, checklist, sync, cloud-off, layers, key and hand-heart. Icons in NewHope are always paired with a visible label in navigation and actions; icon-only buttons need an accessible name and a tooltip. Status icons differ in shape as well as colour: a circle-check for success, a triangle for warning, an octagon for danger and a circle-i for information.

NewHope uses no woodblock layer. Its own layer adds 48px touch targets, underlined links, the dawn rule on the featured card and a teal-to-apricot horizon line under page headers.

@@ logo
The mark is a rounded teal tile with a roof line drawn over the N in pale apricot, like a home rebuilt, and a dawn sun rising at the top-right corner. On dark grounds the tile turns pale teal and the roof and N turn slate. Below 24px the sun grows so it survives as a dot. The wordmark is "nirmal" in lowercase Lexend Bold: open, plain and steady.
