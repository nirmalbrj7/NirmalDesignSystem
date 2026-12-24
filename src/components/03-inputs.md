# Inputs

## TextField
<!-- meta: group="Inputs" height=420 -->
Single-line text entry with a visible label, optional helper text, leading icon, suffix and error message.

**Anatomy**: label (always visible, never only a placeholder), control box, optional leading icon or trailing unit, helper or error text.

**States**: rest, hover, focus (ring), filled, invalid (`aria-invalid="true"` plus an error message linked with `aria-describedby`), disabled, read-only.

**Content**: label in sentence case, no colon. Mark optional fields "(optional)" rather than starring required ones, unless most fields are optional. Error text says what to do: "Enter a distance in metres", not "Invalid input".

**Consumer provides**: `.nds-field` wrapper, `<label for>`, `.nds-field__control` around the `<input class="nds-field__input">`, helper `<p class="nds-field__help">` with an id.

```html preview
<div class="nds-grid" style="--nds-grid-columns-sm: 2; --nds-grid-columns-md: 2; --nds-grid-columns-lg: 2;">
  <div class="nds-field">
    <label class="nds-field__label" for="tf1">Story title</label>
    <div class="nds-field__control"><input class="nds-field__input" id="tf1" value="The courtyard well" aria-describedby="tf1-h"></div>
    <p class="nds-field__help" id="tf1-h">Shown on the map pin and in the chapter list.</p>
  </div>
  <div class="nds-field">
    <label class="nds-field__label" for="tf2">Trigger radius</label>
    <div class="nds-field__control"><i data-nds-icon="locate"></i><input class="nds-field__input" id="tf2" inputmode="decimal" value="20"><span class="nds-field__affix">m</span></div>
    <p class="nds-field__help">Between 5 and 200 metres.</p>
  </div>
  <div class="nds-field">
    <label class="nds-field__label" for="tf3">Email</label>
    <div class="nds-field__control"><input class="nds-field__input" id="tf3" value="nirmal@" aria-invalid="true" aria-describedby="tf3-e"></div>
    <p class="nds-field__error" id="tf3-e"><i data-nds-icon="error" class="nds-icon--sm"></i>Enter an email address like name@example.com</p>
  </div>
  <div class="nds-field">
    <label class="nds-field__label" for="tf4">Project ID <span class="nds-field__optional">(read only)</span></label>
    <div class="nds-field__control"><input class="nds-field__input" id="tf4" value="NDS-0313" disabled></div>
  </div>
</div>
```

```css
.nds-field { display: flex; flex-direction: column; gap: var(--nds-space-2); min-width: 0; }
.nds-field__label { font-size: 14px; line-height: 20px; font-weight: 600; color: var(--nds-text); }
.nds-field__optional { font-weight: 400; color: var(--nds-text-muted); }
.nds-field__control {
  display: flex; align-items: center; gap: var(--nds-space-2);
  min-height: var(--nds-size-control-md); padding: 0 var(--nds-space-3);
  background: var(--nds-surface); color: var(--nds-text);
  border: var(--nds-border-control) solid var(--nds-border); border-radius: var(--nds-radius-md);
  transition: border-color var(--nds-duration-fast) var(--nds-ease-standard);
}
.nds-field__control:hover { border-color: var(--nds-border-strong); }
.nds-field__control:focus-within { border-color: var(--nds-primary); outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
.nds-field__control > .nds-icon { color: var(--nds-text-muted); }
.nds-field__input, .nds-field__textarea, .nds-field__select {
  flex: 1; min-width: 0; border: 0; background: transparent; color: inherit; padding: 8px 0;
  font-family: var(--font-sans); font-size: 16px; line-height: 22px;
}
.nds-field__input:focus, .nds-field__textarea:focus, .nds-field__select:focus { outline: none; }
.nds-field__input::placeholder, .nds-field__textarea::placeholder { color: var(--nds-text-muted); opacity: 1; }
.nds-field__affix { color: var(--nds-text-muted); font-size: 14px; }
.nds-field__help { font-size: 14px; line-height: 22px; color: var(--nds-text-muted); }
.nds-field__error { display: flex; gap: var(--nds-space-1); align-items: flex-start; font-size: 14px; line-height: 22px; color: var(--nds-danger-text); font-weight: 500; }
.nds-field__error .nds-icon { margin-top: 3px; }
.nds-field__control:has([aria-invalid="true"]) { border-color: var(--nds-danger-text); background: var(--nds-danger-subtle); }
.nds-field__control:has(:disabled) { background: var(--nds-disabled-bg); border-color: transparent; color: var(--nds-text-disabled); cursor: not-allowed; }
.nds-field--lg .nds-field__control { min-height: var(--nds-size-control-lg); }
.nds-field--xl .nds-field__control { min-height: var(--nds-size-control-xl); }
```

## TextArea
<!-- meta: group="Inputs" height=260 -->
Multi-line text for notes, narration scripts and feedback. Grows with content up to a maximum, then scrolls. Shows a character count when there is a limit.

**Consumer provides**: the field wrapper, `<textarea class="nds-field__textarea">`, and `data-nds-count` with `maxlength` to show the counter.

```html preview
<div class="nds-field" style="max-width: 520px;">
  <label class="nds-field__label" for="ta1">Narration for this beat</label>
  <div class="nds-field__control nds-field__control--multiline"><textarea class="nds-field__textarea" id="ta1" rows="4" maxlength="280" data-nds-count aria-describedby="ta1-c">The well was dug in 1846. Stand at its edge and listen: the voices you hear were recorded here.</textarea></div>
  <p class="nds-field__help nds-spread"><span>Read aloud in about 20 seconds.</span><span id="ta1-c" class="nds-tabular" data-nds-counter>0 / 280</span></p>
</div>
```

```css
.nds-field__control--multiline { align-items: stretch; padding: var(--nds-space-1) var(--nds-space-3); }
.nds-field__textarea { resize: vertical; min-height: 96px; max-height: 320px; line-height: 24px; }
```

## CodeField
<!-- meta: group="Inputs" height=340 -->
A plain-text TextArea variant for source code and structured data. It preserves indentation, uses the theme's monospace face, and lets long lines scroll independently of the page. It does not parse code or intercept Tab.

**Consumer provides**: add `nds-field--code` to the TextArea wrapper, `wrap="off"` and `spellcheck="false"` to the native textarea. Keep a visible label, connect help or error text with `aria-describedby`, and use `readonly` for output users can still select and copy. Validate length and syntax in the application without silently trimming pasted input.

In React and Vue apply the wrapper class to `TextArea` and pass the native attributes through. In Angular apply the class to a wrapper around the documented native textarea markup.

```html preview
<div class="nds-field nds-field--code">
  <label class="nds-field__label" for="code-demo">Input JSON</label>
  <p class="nds-field__help" id="code-demo-help">Paste or type JSON. Long lines scroll horizontally.</p>
  <div class="nds-field__control nds-field__control--multiline"><textarea class="nds-field__textarea" id="code-demo" rows="6" wrap="off" spellcheck="false" aria-describedby="code-demo-help">{
  "name": "Courtyard walk",
  "stops": 4
}</textarea></div>
</div>
```

```css
.nds-field--code .nds-field__textarea {
  min-height: 10rem; max-height: 24rem; width: 100%; overflow: auto;
  font-family: var(--font-mono); line-height: 1.55; tab-size: 4;
  direction: ltr; text-align: left;
}
```

## Select
<!-- meta: group="Inputs" height=200 -->
Chooses one option from a list of five to fifteen. Uses the native `<select>` for reliable keyboard, screen reader and mobile behaviour, styled to match the fields.

**Use**: fewer than five options, use radios or a segmented control. More than fifteen, use a searchable menu.

```html preview
<div class="nds-row" style="align-items: flex-start; --nds-gap: 24px;">
  <div class="nds-field" style="width: 260px;">
    <label class="nds-field__label" for="se1">Language</label>
    <div class="nds-field__control nds-field__control--select"><select class="nds-field__select" id="se1"><option>English</option><option selected>नेपाली (Nepali)</option><option>日本語 (Japanese)</option></select><i data-nds-icon="chevron-down"></i></div>
  </div>
  <div class="nds-field" style="width: 260px;">
    <label class="nds-field__label" for="se2">Anchor type</label>
    <div class="nds-field__control nds-field__control--select"><i data-nds-icon="anchor"></i><select class="nds-field__select" id="se2"><option>Geospatial</option><option>Image target</option><option>Plane</option></select><i data-nds-icon="chevron-down"></i></div>
  </div>
</div>
```

```css
.nds-field__control--select { position: relative; }
.nds-field__select { appearance: none; -webkit-appearance: none; cursor: pointer; padding-right: 28px; margin-right: -28px; position: relative; z-index: 1; }
.nds-field__select option { background: var(--nds-surface-raised); color: var(--nds-text); }
.nds-field__control--select > .nds-icon:last-child { pointer-events: none; color: var(--nds-text); }
```

## Checkbox
<!-- meta: group="Inputs" height=220 -->
Turns an option on or off inside a form that is submitted, or selects several items from a list. For instant settings use a Switch.

**States**: unchecked, checked, indeterminate (`indeterminate` property, for "select all"), disabled, invalid.

**Consumer provides**: `<label class="nds-check">` wrapping `<input type="checkbox">` and the label text. The whole row is the hit area.

```html preview
<fieldset class="nds-fieldset">
  <legend class="nds-field__label">Show on the map</legend>
  <label class="nds-check"><input type="checkbox" checked> Story pins</label>
  <label class="nds-check"><input type="checkbox" checked> Walking route</label>
  <label class="nds-check"><input type="checkbox"> Other people's anchors</label>
  <label class="nds-check"><input type="checkbox" data-indeterminate> All layers</label>
  <label class="nds-check"><input type="checkbox" disabled> Satellite imagery (offline)</label>
</fieldset>
```

```css
.nds-fieldset { border: 0; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--nds-space-2); }
.nds-fieldset > legend { padding: 0; margin-bottom: var(--nds-space-2); }
.nds-check, .nds-radio { display: inline-flex; align-items: flex-start; gap: var(--nds-space-3); min-height: 48px; padding-block: 10px; margin-block: -10px; font-size: 16px; line-height: 24px; cursor: pointer; color: var(--nds-text); }
.nds-check input, .nds-radio input {
  appearance: none; -webkit-appearance: none; flex: none; margin: 2px 0 0; width: 20px; height: 20px;
  border: var(--nds-border-control) solid var(--nds-border); background: var(--nds-surface);
  display: grid; place-content: center; cursor: pointer;
  transition: background-color var(--nds-duration-fast) var(--nds-ease-standard), border-color var(--nds-duration-fast);
}
.nds-check input { border-radius: var(--nds-radius-xs); }
.nds-check input::before { content: ""; width: 12px; height: 12px; transform: scale(0); transition: transform var(--nds-duration-fast) var(--nds-ease-enter); background: var(--nds-on-primary); clip-path: polygon(14% 44%, 0 59%, 40% 100%, 100% 22%, 86% 8%, 40% 70%); }
.nds-check input:checked, .nds-check input:indeterminate { background: var(--nds-primary); border-color: var(--nds-primary); }
.nds-check input:checked::before { transform: scale(1); }
.nds-check input:indeterminate::before { transform: scale(1); clip-path: inset(40% 8% 40% 8%); }
.nds-check input:hover:not(:checked):not(:disabled), .nds-radio input:hover:not(:checked):not(:disabled) { border-color: var(--nds-border-strong); }
.nds-check:has(:disabled), .nds-radio:has(:disabled) { color: var(--nds-text-disabled); cursor: not-allowed; }
.nds-check input:disabled, .nds-radio input:disabled { background: var(--nds-disabled-bg); border-color: var(--nds-disabled-bg); }
.nds-check input[aria-invalid="true"], .nds-radio input[aria-invalid="true"] { border-color: var(--nds-danger-text); }
```

## Radio
<!-- meta: group="Inputs" height=200 -->
Chooses exactly one option from two to five that should all stay visible. Group radios in a fieldset with a legend.

```html preview
<fieldset class="nds-fieldset">
  <legend class="nds-field__label">Narration voice</legend>
  <label class="nds-radio"><input type="radio" name="voice" checked> Recorded by the community</label>
  <label class="nds-radio"><input type="radio" name="voice"> Text on screen only</label>
  <label class="nds-radio"><input type="radio" name="voice"> Both</label>
</fieldset>
```

```css
.nds-radio input { border-radius: 50%; }
.nds-radio input::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: var(--nds-on-primary); transform: scale(0); transition: transform var(--nds-duration-fast) var(--nds-ease-enter); }
.nds-radio input:checked { background: var(--nds-primary); border-color: var(--nds-primary); }
.nds-radio input:checked::before { transform: scale(1); }
```

## Switch
<!-- meta: group="Inputs" height=200 -->
Turns a setting on or off immediately, with no save step. The label says what is on, never "Enable".

**Consumer provides**: `<label class="nds-switch">` with `<input type="checkbox" role="switch">`, the label text first, and an optional description. Add `data-nds-haptic="select"` for a tick on touch devices.

```html preview
<div class="nds-stack" style="max-width: 440px;">
  <label class="nds-switch"><span class="nds-switch__text"><span>Follow time of day</span><span class="nds-switch__desc">Switch to Evening at sunset and Night after nine.</span></span><input type="checkbox" role="switch" checked data-nds-haptic="select"></label>
  <label class="nds-switch"><span class="nds-switch__text"><span>Haptic feedback</span></span><input type="checkbox" role="switch" checked data-nds-haptic="select"></label>
  <label class="nds-switch"><span class="nds-switch__text"><span>Share location with the team</span></span><input type="checkbox" role="switch" data-nds-haptic="select"></label>
  <label class="nds-switch"><span class="nds-switch__text"><span>Offline maps (needs storage)</span></span><input type="checkbox" role="switch" disabled></label>
</div>
```

```css
.nds-switch { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--nds-space-4); cursor: pointer; font-size: 16px; line-height: 24px; }
.nds-switch__text { display: flex; flex-direction: column; }
.nds-switch__desc { font-size: 14px; line-height: 22px; color: var(--nds-text-muted); }
.nds-switch input {
  appearance: none; -webkit-appearance: none; flex: none; position: relative; margin: 0; width: 44px; height: 24px; border-radius: var(--nds-radius-full);
  background: var(--nds-surface-sunken); border: var(--nds-border-control) solid var(--nds-border); cursor: pointer;
  transition: background-color var(--nds-duration-quick) var(--nds-ease-standard), border-color var(--nds-duration-quick);
}
.nds-switch input::before { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: var(--nds-text-muted); transition: transform var(--nds-duration-quick) var(--nds-ease-standard), background-color var(--nds-duration-quick); }
.nds-switch input:checked { background: var(--nds-primary); border-color: var(--nds-primary); }
.nds-switch input:checked::before { transform: translateX(20px); background: var(--nds-on-primary); }
.nds-switch:has(:disabled) { color: var(--nds-text-disabled); cursor: not-allowed; }
.nds-switch input:disabled { background: var(--nds-disabled-bg); border-color: var(--nds-disabled-bg); }
```

## Slider
<!-- meta: group="Inputs" height=200 -->
Picks a value from a continuous or stepped range where the exact number matters less than the feel: volume, trigger radius, opacity of an AR overlay. Always show the current value.

**Consumer provides**: `<input type="range" class="nds-slider" data-nds-slider>` with min, max, step and an `<output>` that `NDS.init` keeps in sync. Steps tick with `nds-haptic-select`.

```html preview
<div class="nds-stack" style="max-width: 420px;">
  <div class="nds-field">
    <div class="nds-spread"><label class="nds-field__label" for="sl1">Trigger radius</label><output for="sl1" class="nds-label nds-tabular" data-unit=" m">20 m</output></div>
    <input type="range" class="nds-slider" id="sl1" min="5" max="100" step="5" value="20" data-nds-slider>
  </div>
  <div class="nds-field">
    <div class="nds-spread"><label class="nds-field__label" for="sl2">Overlay opacity</label><output for="sl2" class="nds-label nds-tabular" data-unit="%">70%</output></div>
    <input type="range" class="nds-slider" id="sl2" min="0" max="100" value="70" data-nds-slider>
  </div>
</div>
```

```css
.nds-slider { --nds-fill: 50%; appearance: none; -webkit-appearance: none; width: 100%; height: 44px; background: transparent; cursor: pointer; margin: -8px 0; }
.nds-slider::-webkit-slider-runnable-track { height: 6px; border-radius: var(--nds-radius-full); background: linear-gradient(to right, var(--nds-primary) var(--nds-fill), var(--nds-surface-sunken) var(--nds-fill)); box-shadow: inset 0 0 0 1px var(--nds-border-subtle); }
.nds-slider::-moz-range-track { height: 6px; border-radius: var(--nds-radius-full); background: var(--nds-surface-sunken); }
.nds-slider::-moz-range-progress { height: 6px; border-radius: var(--nds-radius-full); background: var(--nds-primary); }
.nds-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; margin-top: -8px; border-radius: 50%; background: var(--nds-surface); border: 3px solid var(--nds-primary); box-shadow: var(--nds-shadow-1); }
.nds-slider::-moz-range-thumb { width: 16px; height: 16px; border-radius: 50%; background: var(--nds-surface); border: 3px solid var(--nds-primary); }
.nds-slider:focus-visible { outline: none; }
.nds-slider:focus-visible::-webkit-slider-thumb { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: 2px; }
.nds-slider:focus-visible::-moz-range-thumb { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: 2px; }
```

## SegmentedControl
<!-- meta: group="Inputs" height=170 -->
Switches between two to five views or modes of the same content: Map, List, AR. Acts at once, like tabs, but sits inline with other controls.

**Consumer provides**: `.nds-segmented` with `role="radiogroup"` and either native radios inside labels or buttons with `role="radio"` and `aria-checked` (arrow keys move the choice; `NDS.init` wires this). Use a unique native radio name for each group. Choices wrap within narrow containers, including long labels; their order and single-choice behavior stay the same. Use native `disabled` for unavailable inputs or buttons (or `aria-disabled="true"` on button-based radios); arrow keys skip unavailable choices.

```html preview
<div class="nds-segmented" role="radiogroup" aria-label="View">
  <label><input type="radio" name="view" checked><i data-nds-icon="map"></i>Map</label>
  <label><input type="radio" name="view"><i data-nds-icon="table"></i>List</label>
  <label><input type="radio" name="view"><i data-nds-icon="scan"></i>AR</label>
</div>
<div class="nds-segmented nds-segmented--sm" role="radiogroup" aria-label="Units">
  <label><input type="radio" name="units" checked>Metres</label>
  <label><input type="radio" name="units">Feet</label>
</div>
```

```css
.nds-segmented { display: inline-flex; width: fit-content; padding: 3px; gap: 2px; border-radius: var(--nds-radius-md); background: var(--nds-surface-sunken); border: var(--nds-border-hairline) solid var(--nds-border-subtle); max-width: 100%; min-inline-size: 0; flex-wrap: wrap; }
.nds-segmented > label, .nds-segmented > button {
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: var(--nds-space-2);
  min-height: calc(var(--nds-size-control-md) - 8px); padding: 0 var(--nds-space-4); border: 0; border-radius: calc(var(--nds-radius-md) - 2px);
  background: transparent; color: var(--nds-text-muted); font-size: 14px; line-height: 20px; font-weight: 600; cursor: pointer; white-space: normal; overflow-wrap: anywhere; text-align: center; min-inline-size: 0; max-inline-size: 100%;
  transition: background-color var(--nds-duration-quick) var(--nds-ease-standard), color var(--nds-duration-quick);
}
.nds-segmented > label > .nds-icon, .nds-segmented > button > .nds-icon { flex: none; }
.nds-segmented > label > input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.nds-segmented > label:hover, .nds-segmented > button:hover { color: var(--nds-text); }
.nds-segmented > label:has(:checked), .nds-segmented > button[aria-checked="true"] { background: var(--nds-surface); color: var(--nds-text); box-shadow: var(--nds-shadow-1), inset 0 0 0 var(--nds-border-control) var(--nds-panel-edge); }
.nds-segmented > label:has(:focus-visible), .nds-segmented > button:focus-visible { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: 1px; z-index: 1; }
.nds-segmented > label:has(input:disabled), .nds-segmented > button:is(:disabled, [aria-disabled="true"]) { color: var(--nds-text-disabled); cursor: not-allowed; }
.nds-segmented > label > input:disabled { cursor: not-allowed; }
.nds-segmented--sm > label, .nds-segmented--sm > button { min-height: calc(var(--nds-size-control-sm) - 8px); padding: 0 var(--nds-space-3); font-size: 13px; }
@media (forced-colors: active) {
  .nds-segmented[role="radiogroup"] { border-color: CanvasText; }
  .nds-segmented[role="radiogroup"] > label:has(input:checked),
  .nds-segmented[role="radiogroup"] > button[aria-checked="true"] { forced-color-adjust: none; background: Highlight; color: HighlightText; box-shadow: none; }
  .nds-segmented[role="radiogroup"] > label:has(input:disabled),
  .nds-segmented[role="radiogroup"] > button:is(:disabled, [aria-disabled="true"]) { color: GrayText; }
  .nds-segmented[role="radiogroup"] > label:has(:focus-visible), .nds-segmented[role="radiogroup"] > button:focus-visible { outline-color: CanvasText; }
}
```

## ColorField
<!-- meta: group="Inputs" height=180 -->
Choose a custom color, for example for an annotation or export. The swatch shows the chosen color, not a theme token. Keep the readable label and value outside the swatch, and use the native picker for keyboard and platform support.

**Consumer provides**: a labeled native color input and a visible hex value updated on input. Keep the value semantically associated with the input if it adds information beyond the native control. Use ordinary field help and error text for product-specific constraints.

```html preview
<label class="nds-field" style="max-width: 300px">
  <span class="nds-field__label">Ink color</span>
  <span class="nds-color-field">
    <input class="nds-color-field__input" type="color" value="#234638">
    <span class="nds-color-field__value" aria-hidden="true">Initial: #234638</span>
  </span>
</label>
```

```css
.nds-color-field { display: flex; align-items: center; gap: var(--nds-space-3); padding: var(--nds-space-2); background: var(--nds-surface); color: var(--nds-text); border: var(--nds-border-control) solid var(--nds-border-strong); border-radius: var(--nds-radius-md); }
.nds-color-field__input { inline-size: max(44px, var(--nds-size-control-md)); block-size: max(44px, var(--nds-size-control-md)); flex: none; padding: var(--nds-space-1); border: var(--nds-border-control) solid var(--nds-border-strong); border-radius: var(--nds-radius-sm); background: var(--nds-surface); cursor: pointer; }
.nds-color-field__input:focus-visible { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
.nds-color-field__value { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
```

## Search
<!-- meta: group="Inputs" height=180 -->
Finds stories, places and people. A field with a search icon, a clear button once there is text, and an optional keyboard hint. Results update as people type after 250ms, or on Enter for expensive searches.

**Consumer provides**: `<div class="nds-search" data-nds-search>` with a labelled `<input type="search">` and a clear button. Put results in a listbox below.

```html preview
<div class="nds-search" data-nds-search style="max-width: 480px;">
  <label for="sr1" class="nds-visually-hidden">Search stories and places</label>
  <i data-nds-icon="search"></i>
  <input id="sr1" type="search" placeholder="Search stories and places" value="Patan courtyard">
  <button type="button" class="nds-search__clear" aria-label="Clear search"><i data-nds-icon="close" class="nds-icon--sm"></i></button>
  <kbd class="nds-kbd">/</kbd>
</div>
```

```css
.nds-search { display: flex; align-items: center; gap: var(--nds-space-2); min-height: var(--nds-size-control-md); padding: 0 var(--nds-space-2) 0 var(--nds-space-3); border-radius: var(--nds-radius-full); background: var(--nds-surface); border: var(--nds-border-control) solid var(--nds-border); color: var(--nds-text-muted); }
.nds-search:focus-within { border-color: var(--nds-primary); outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
.nds-search input { flex: 1; min-width: 0; border: 0; background: transparent; color: var(--nds-text); font-size: 16px; line-height: 22px; padding: 8px 0; }
.nds-search input:focus { outline: none; }
.nds-search input::-webkit-search-cancel-button { display: none; }
.nds-search input::placeholder { color: var(--nds-text-muted); opacity: 1; }
.nds-search__clear::after { content: ""; position: absolute; width: 44px; height: 44px; }
.nds-search__clear { position: relative; display: grid; place-items: center; width: 28px; height: 28px; border: 0; border-radius: 50%; background: transparent; color: var(--nds-text-muted); cursor: pointer; }
.nds-search__clear:hover { background: color-mix(in srgb, var(--nds-text) 8%, transparent); color: var(--nds-text); }
.nds-search:not(:has(input:not(:placeholder-shown))) .nds-search__clear { display: none; }
.nds-kbd { font-family: var(--font-mono); font-size: 12px; line-height: 16px; padding: 2px 6px; border-radius: var(--nds-radius-xs); border: var(--nds-border-hairline) solid var(--nds-border); color: var(--nds-text-muted); background: var(--nds-bg-subtle); }
```

## DatePicker
<!-- meta: group="Inputs" height=460 -->
Picks a date for a walk, an event or a field visit. A text field accepts typed dates; the calendar is a convenience, never the only way in. Weeks start on Sunday (Nepal and Japan); set `data-week-start="1"` for Monday.

**Content**: show dates as "15 Dec 2026" in English and use Devanagari digits only when the whole interface is in Nepali. Mention Bikram Sambat dates next to Gregorian ones where the audience expects them.

**Consumer provides**: `.nds-field` with the date input, and `<div class="nds-calendar" data-nds-calendar data-value="2026-12-15">`. Selection fires an `nds:change` event with the ISO date.

```html preview
<div class="nds-stack" style="max-width: 320px;">
  <div class="nds-field">
    <label class="nds-field__label" for="dp1">Walk date</label>
    <div class="nds-field__control"><i data-nds-icon="calendar"></i><input class="nds-field__input" id="dp1" value="15 Dec 2026" data-nds-date-input></div>
  </div>
  <div class="nds-calendar" data-nds-calendar data-value="2026-12-15" data-for="dp1" aria-label="Choose walk date"></div>
</div>
```

```css
.nds-calendar { width: 100%; max-width: 320px; padding: var(--nds-space-3); background: var(--nds-surface-raised); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); box-shadow: var(--nds-shadow-2); }
.nds-calendar__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--nds-space-2); font-weight: 700; font-size: 15px; }
.nds-calendar__grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; }
.nds-calendar__dow { font-family: var(--font-mono); font-size: 11px; line-height: 28px; color: var(--nds-text-muted); text-transform: uppercase; }
.nds-calendar__day { height: 38px; border: 0; border-radius: var(--nds-radius-md); background: transparent; color: var(--nds-text); font-size: 14px; cursor: pointer; font-variant-numeric: tabular-nums; }
.nds-calendar__day:hover { background: color-mix(in srgb, var(--nds-text) 8%, transparent); }
.nds-calendar__day[aria-current="date"] { box-shadow: inset 0 0 0 2px var(--nds-border-strong); font-weight: 700; }
.nds-calendar__day[aria-pressed="true"], .nds-calendar__day[aria-selected="true"] { background: var(--nds-primary); color: var(--nds-on-primary); font-weight: 700; }
.nds-calendar__day--out { color: var(--nds-text-disabled); }
```

## FileUpload
<!-- meta: group="Inputs" height=330 -->
Adds photos, audio and 3D files to a story. A drop zone with a real file input inside, a clear list of accepted types and sizes, and per-file progress.

**States**: idle, drag-over (primary dashed edge), uploading (progress per file), done, failed (danger text and a retry button).

**Consumer provides**: `<label class="nds-dropzone" data-nds-dropzone>` with `<input type="file" multiple>`, and a `.nds-filelist` that the app fills.

```html preview
<div class="nds-stack" style="max-width: 520px;">
  <label class="nds-dropzone" data-nds-dropzone>
    <input type="file" multiple accept="image/*,audio/*,.glb,.usdz">
    <span data-nds-illicon="upload" class="nds-dropzone__art"></span>
    <span class="nds-label-lg">Drop photos, audio or 3D models</span>
    <span class="nds-body-sm nds-text-muted">or <u>browse your files</u>. JPG, PNG, MP3, GLB, USDZ up to 50 MB each.</span>
  </label>
  <ul class="nds-filelist">
    <li><i data-nds-icon="image"></i><span class="nds-filelist__name">courtyard-dawn.jpg</span><span class="nds-caption nds-text-muted">2.4 MB</span><i data-nds-icon="success" style="color: var(--nds-success-text)"></i></li>
    <li><i data-nds-icon="cube"></i><span class="nds-filelist__name">stone-well.glb<span class="nds-progress nds-progress--inline" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" aria-label="Uploading stone-well.glb" style="--nds-value: 64%"></span></span><span class="nds-caption nds-text-muted">64%</span></li>
    <li class="is-error"><i data-nds-icon="file"></i><span class="nds-filelist__name">narration.wav<span class="nds-field__error">Too large: 82 MB. Export as MP3.</span></span><button class="nds-btn nds-btn--ghost nds-btn--sm">Retry</button></li>
  </ul>
</div>
```

```css
.nds-dropzone { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: var(--nds-space-1); padding: var(--nds-space-6); border: 2px dashed var(--nds-border); border-radius: var(--nds-radius-lg); background: var(--nds-surface); cursor: pointer; transition: border-color var(--nds-duration-fast), background-color var(--nds-duration-fast); }
.nds-dropzone input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.nds-dropzone:hover, .nds-dropzone.is-dragover { border-color: var(--nds-primary); background: var(--nds-primary-subtle); }
.nds-dropzone:focus-within { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
.nds-dropzone__art svg { width: 56px; height: 56px; }
.nds-filelist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border: var(--nds-border-hairline) solid var(--nds-border-subtle); border-radius: var(--nds-radius-md); background: var(--nds-surface); }
.nds-filelist li { display: flex; align-items: center; gap: var(--nds-space-3); padding: var(--nds-space-3); font-size: 14px; }
.nds-filelist li + li { border-top: var(--nds-border-hairline) solid var(--nds-border-subtle); }
.nds-filelist__name { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: var(--nds-space-1); font-weight: 600; overflow-wrap: anywhere; }
```
