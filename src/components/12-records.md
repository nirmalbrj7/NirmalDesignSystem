# Records

## SyncStatus
<!-- meta: group="Records" height=200 -->
Tells people where a record lives right now. Use it in the app bar, on every record header and on each row of a sync queue. It is honest: a record is never shown as sent before the server has it.

**States**: `device` (saved on this device only), `queued` (waiting for a connection), `syncing`, `synced`, `conflict` (someone else changed it), `offline` (no connection), `error` (the server refused it). Each state has its own icon shape and words; colour is never the only signal.

**Content**: say where the data is and what happens next: "Saved on this phone · sends when online", "Synced 2 min ago".

```html preview
<div class="nds-stack" style="--nds-stack-gap: var(--nds-space-3); align-items: flex-start;">
  <span class="nds-sync" data-state="device" role="status"><i data-nds-icon="smartphone" class="nds-icon--sm"></i>Saved on this phone</span>
  <span class="nds-sync" data-state="queued" role="status"><i data-nds-icon="clock" class="nds-icon--sm"></i>3 waiting to send</span>
  <span class="nds-sync" data-state="syncing" role="status"><i data-nds-icon="sync" class="nds-icon--sm"></i>Sending 2 of 3</span>
  <span class="nds-sync" data-state="synced" role="status"><i data-nds-icon="success" class="nds-icon--sm"></i>Synced 2 min ago</span>
  <span class="nds-sync" data-state="conflict" role="status"><i data-nds-icon="warning" class="nds-icon--sm"></i>Changed by someone else</span>
  <span class="nds-sync" data-state="offline" role="status"><i data-nds-icon="cloud-off" class="nds-icon--sm"></i>Offline · your work is safe</span>
</div>
```

```css
.nds-sync { display: inline-flex; align-items: center; gap: var(--nds-space-2); min-height: 32px; padding: 0 var(--nds-space-3) 0 var(--nds-space-2); border-radius: var(--nds-radius-full); font-size: 14px; line-height: 20px; font-weight: 700; background: var(--nds-bg-subtle); color: var(--nds-text); border: 1px solid var(--nds-border-subtle); white-space: nowrap; }
.nds-sync[data-state="device"], .nds-sync[data-state="queued"], .nds-sync[data-state="offline"] { background: var(--nds-warning-subtle); color: var(--nds-warning-text); border-color: transparent; }
.nds-sync[data-state="syncing"] { background: var(--nds-info-subtle); color: var(--nds-info-text); border-color: transparent; }
.nds-sync[data-state="syncing"] .nds-icon { animation: nds-spin 1600ms linear infinite; }
.nds-sync[data-state="synced"] { background: var(--nds-success-subtle); color: var(--nds-success-text); border-color: transparent; }
.nds-sync[data-state="conflict"], .nds-sync[data-state="error"] { background: var(--nds-danger-subtle); color: var(--nds-danger-text); border-color: transparent; }
@media (prefers-reduced-motion: reduce) { .nds-sync[data-state="syncing"] .nds-icon { animation: none; } }
@media (forced-colors: active) { .nds-sync { border: 1px solid CanvasText; } }
```

## SyncQueue
<!-- meta: group="Records" height=320 -->
The list of records waiting on this device, with what each is waiting for and one button to send them now. Show it from the SyncStatus pill and on the settings screen.

**Behaviour**: "Send now" tries every record; failures stay in the list with the reason. Never delete a queued record without a confirmation that names it.

```html preview
<section class="nds-syncqueue" aria-labelledby="sq-title">
  <header class="nds-syncqueue__head"><h3 id="sq-title" class="nds-h4">Waiting to send</h3><button class="nds-btn nds-btn--primary nds-btn--sm" type="button"><i data-nds-icon="sync"></i>Send now</button></header>
  <ul class="nds-syncqueue__list">
    <li class="nds-syncqueue__item"><span class="nds-syncqueue__title">Household RT-0412 · damage survey</span><span class="nds-syncqueue__meta">12 photos · 8.4 MB</span><span class="nds-sync" data-state="queued"><i data-nds-icon="clock" class="nds-icon--sm"></i>Waiting</span></li>
    <li class="nds-syncqueue__item"><span class="nds-syncqueue__title">Household RT-0415 · retrofit plan</span><span class="nds-syncqueue__meta">Edited 09:42</span><span class="nds-sync" data-state="syncing"><i data-nds-icon="sync" class="nds-icon--sm"></i>Sending</span></li>
    <li class="nds-syncqueue__item"><span class="nds-syncqueue__title">Household RT-0398 · follow-up</span><span class="nds-syncqueue__meta">The server says a required photo is missing</span><span class="nds-sync" data-state="error"><i data-nds-icon="error" class="nds-icon--sm"></i>Needs a fix</span></li>
  </ul>
</section>
```

```css
.nds-syncqueue { background: var(--nds-surface); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); overflow: hidden; }
.nds-syncqueue__head { display: flex; align-items: center; justify-content: space-between; gap: var(--nds-space-3); padding: var(--nds-space-4) var(--nds-space-5); border-bottom: 1px solid var(--nds-border-subtle); }
.nds-syncqueue__list { list-style: none; margin: 0; padding: 0; }
.nds-syncqueue__item { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "title state" "meta state"; column-gap: var(--nds-space-3); align-items: center; padding: var(--nds-space-3) var(--nds-space-5); border-bottom: 1px solid var(--nds-border-subtle); }
.nds-syncqueue__item:last-child { border-bottom: 0; }
.nds-syncqueue__title { grid-area: title; font-weight: 700; min-width: 0; overflow-wrap: anywhere; }
.nds-syncqueue__meta { grid-area: meta; font-size: 14px; line-height: 20px; color: var(--nds-text-muted); }
.nds-syncqueue__item .nds-sync { grid-area: state; }
```

## ConflictResolver
<!-- meta: group="Records" height=380 -->
When two people changed the same record offline, show each changed field side by side and let the person keep one value per field. Unchanged fields are not shown.

**Content**: name who made each change and when. Default to neither: the person must choose for every field before saving.

```html preview
<form class="nds-conflict" aria-labelledby="cf-title">
  <h3 id="cf-title" class="nds-h4">2 fields were changed by someone else</h3>
  <fieldset class="nds-conflict__field">
    <legend>Roof condition</legend>
    <label class="nds-conflict__option"><input type="radio" name="cf-roof" value="mine"><span class="nds-conflict__who">Your change · 09:41</span><span class="nds-conflict__value">Partial collapse</span></label>
    <label class="nds-conflict__option"><input type="radio" name="cf-roof" value="theirs"><span class="nds-conflict__who">Sita Rai · 10:05</span><span class="nds-conflict__value">Cracked, standing</span></label>
  </fieldset>
  <fieldset class="nds-conflict__field">
    <legend>People living here</legend>
    <label class="nds-conflict__option"><input type="radio" name="cf-people" value="mine"><span class="nds-conflict__who">Your change · 09:41</span><span class="nds-conflict__value">5</span></label>
    <label class="nds-conflict__option"><input type="radio" name="cf-people" value="theirs"><span class="nds-conflict__who">Sita Rai · 10:05</span><span class="nds-conflict__value">6</span></label>
  </fieldset>
  <div class="nds-row" style="justify-content: flex-end;"><button class="nds-btn nds-btn--primary" type="submit">Save choices</button></div>
</form>
```

```css
.nds-conflict { display: grid; gap: var(--nds-space-4); padding: var(--nds-space-5); background: var(--nds-surface); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); }
.nds-conflict__field { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: var(--nds-space-3); margin: 0; padding: 0; border: 0; }
.nds-conflict__field legend { grid-column: 1 / -1; padding: 0; margin-bottom: var(--nds-space-2); font-weight: 700; }
.nds-conflict__option { position: relative; display: grid; gap: var(--nds-space-1); padding: var(--nds-space-3) var(--nds-space-4) var(--nds-space-3) calc(var(--nds-space-4) + 28px); border: var(--nds-border-control) solid var(--nds-border); border-radius: var(--nds-radius-md); cursor: pointer; background: var(--nds-surface); }
.nds-conflict__option input { position: absolute; left: var(--nds-space-4); top: var(--nds-space-4); width: 20px; height: 20px; margin: 0; accent-color: var(--nds-primary); }
.nds-conflict__option:has(input:checked) { border-color: var(--nds-primary); background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); }
.nds-conflict__option:has(input:focus-visible) { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
.nds-conflict__who { font-size: 14px; line-height: 20px; color: var(--nds-text-muted); }
.nds-conflict__option:has(input:checked) .nds-conflict__who { color: inherit; }
.nds-conflict__value { font-size: 17px; line-height: 24px; font-weight: 700; }
```

## DataTable
<!-- meta: group="Records" height=460 -->
A Table with a toolbar for search, filters and bulk actions, row selection and a result count. Use it for case lists, household registers and assessment queues.

**Behaviour**: the select-all box (`data-nds-select-all`) checks every visible row and becomes mixed when some are checked; the bulk bar shows how many are selected. On phones, keep the first column and the status, and move the rest into the row's detail view.

**Consumer provides**: the rows, a real `<table>` with a `<caption>`, a label on every row checkbox that names the row.

```html preview
<div class="nds-datatable">
  <div class="nds-datatable__toolbar">
    <div class="nds-search" data-nds-search style="flex: 1 1 16rem;"><i data-nds-icon="search" class="nds-search__icon"></i><input class="nds-search__input" type="search" aria-label="Search households" placeholder="Search by name, ward or case id"></div>
    <button class="nds-btn nds-btn--secondary" type="button"><i data-nds-icon="filter"></i>Filters</button>
  </div>
  <div class="nds-datatable__bulk" role="status"><span>2 selected</span><button class="nds-btn nds-btn--ghost nds-btn--sm" type="button"><i data-nds-icon="user"></i>Assign</button><button class="nds-btn nds-btn--ghost nds-btn--sm" type="button"><i data-nds-icon="download"></i>Export</button></div>
  <div class="nds-table-wrap">
    <table class="nds-table">
      <caption class="nds-visually-hidden">Households in ward 4</caption>
      <thead><tr><th scope="col" class="nds-datatable__select"><input type="checkbox" aria-label="Select all households" data-nds-select-all></th><th scope="col">Household</th><th scope="col">Ward</th><th scope="col">Damage</th><th scope="col">Status</th></tr></thead>
      <tbody>
        <tr aria-selected="true"><td class="nds-datatable__select"><input type="checkbox" checked aria-label="Select Gurung household"></td><td><a href="#">Gurung household</a><span class="nds-datatable__sub">RT-0412</span></td><td>4</td><td><span class="nds-severity-tag" data-level="3">Severe</span></td><td><span class="nds-badge nds-badge--warning">Needs visit</span></td></tr>
        <tr aria-selected="true"><td class="nds-datatable__select"><input type="checkbox" checked aria-label="Select Tamang household"></td><td><a href="#">Tamang household</a><span class="nds-datatable__sub">RT-0415</span></td><td>4</td><td><span class="nds-severity-tag" data-level="2">Moderate</span></td><td><span class="nds-badge nds-badge--info">Plan drafted</span></td></tr>
        <tr><td class="nds-datatable__select"><input type="checkbox" aria-label="Select Shrestha household"></td><td><a href="#">Shrestha household</a><span class="nds-datatable__sub">RT-0398</span></td><td>4</td><td><span class="nds-severity-tag" data-level="1">Minor</span></td><td><span class="nds-badge nds-badge--success">Complete</span></td></tr>
      </tbody>
    </table>
  </div>
  <p class="nds-datatable__count">Showing 3 of 128 households</p>
</div>
```

```css
.nds-datatable { display: grid; gap: var(--nds-space-3); min-width: 0; }
.nds-datatable__toolbar { display: flex; flex-wrap: wrap; gap: var(--nds-space-2); align-items: center; }
.nds-datatable__bulk { display: flex; flex-wrap: wrap; align-items: center; gap: var(--nds-space-2); padding: var(--nds-space-2) var(--nds-space-3); border-radius: var(--nds-radius-md); background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); font-weight: 700; }
.nds-datatable__bulk > span { margin-right: auto; }
.nds-datatable__bulk .nds-btn--ghost { color: inherit; }
.nds-datatable__select { width: 48px; text-align: center; }
.nds-datatable__select input { width: 20px; height: 20px; margin: 0; accent-color: var(--nds-primary); vertical-align: middle; }
.nds-datatable tr[aria-selected="true"] > td { background: var(--nds-primary-subtle); }
.nds-datatable__sub { display: block; font-family: var(--font-mono); font-size: 13px; line-height: 18px; color: var(--nds-text-muted); }
.nds-datatable__count { margin: 0; font-size: 14px; line-height: 20px; color: var(--nds-text-muted); }
.nds-severity-tag { display: inline-flex; align-items: center; gap: var(--nds-space-1); font-weight: 700; font-size: 14px; line-height: 20px; }
.nds-severity-tag::before { content: ""; width: 12px; height: 12px; flex: none; background: currentColor; }
.nds-severity-tag[data-level="0"] { color: var(--nds-text-muted); }
.nds-severity-tag[data-level="0"]::before { border-radius: 50%; background: transparent; border: 2px solid currentColor; width: 8px; height: 8px; }
.nds-severity-tag[data-level="1"] { color: var(--nds-success-text); }
.nds-severity-tag[data-level="1"]::before { border-radius: 50%; }
.nds-severity-tag[data-level="2"] { color: var(--nds-warning-text); }
.nds-severity-tag[data-level="2"]::before { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.nds-severity-tag[data-level="3"], .nds-severity-tag[data-level="4"] { color: var(--nds-danger-text); }
.nds-severity-tag[data-level="3"]::before { transform: rotate(45deg) scale(0.85); }
.nds-severity-tag[data-level="4"]::before { clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%); }
@media (forced-colors: active) { .nds-severity-tag::before { background: CanvasText; } .nds-datatable tr[aria-selected="true"] > td { outline: 2px solid Highlight; outline-offset: -2px; } }
```

## FilterBar
<!-- meta: group="Records" height=150 -->
The filters that are on, as removable chips, with the result count and one way to clear them all. Put it under a DataTable's toolbar or above a map.

```html preview
<div class="nds-filterbar" role="group" aria-label="Active filters">
  <span class="nds-filterbar__label">Filters</span>
  <span class="nds-chip nds-chip--input">Ward 4<button class="nds-chip__remove" type="button" aria-label="Remove filter: Ward 4"><i data-nds-icon="close" class="nds-icon--xs"></i></button></span>
  <span class="nds-chip nds-chip--input">Severe or unsafe<button class="nds-chip__remove" type="button" aria-label="Remove filter: Severe or unsafe"><i data-nds-icon="close" class="nds-icon--xs"></i></button></span>
  <span class="nds-chip nds-chip--input">Not visited<button class="nds-chip__remove" type="button" aria-label="Remove filter: Not visited"><i data-nds-icon="close" class="nds-icon--xs"></i></button></span>
  <button class="nds-btn nds-btn--ghost nds-btn--sm" type="button">Clear all</button>
  <span class="nds-filterbar__count" role="status">42 households</span>
</div>
```

```css
.nds-filterbar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--nds-space-2); }
.nds-filterbar__label { font-size: 14px; line-height: 20px; font-weight: 700; color: var(--nds-text-muted); }
.nds-filterbar__count { margin-left: auto; font-size: 14px; line-height: 20px; font-weight: 700; }
```

## FieldPalette
<!-- meta: group="Records" height=300 -->
The field types an administrator can add to a form in the form builder. Each is a button that adds the field at the end of the form, or where the focus is in the canvas; dragging is a shortcut, never the only way.

```html preview
<section class="nds-fieldpalette" aria-labelledby="fp-title">
  <h3 id="fp-title" class="nds-overline">Add a field</h3>
  <div class="nds-fieldpalette__grid">
    <button class="nds-fieldpalette__item" type="button"><i data-nds-icon="type"></i>Short text</button>
    <button class="nds-fieldpalette__item" type="button"><i data-nds-icon="notebook"></i>Long text</button>
    <button class="nds-fieldpalette__item" type="button"><i data-nds-icon="ruler"></i>Number</button>
    <button class="nds-fieldpalette__item" type="button"><i data-nds-icon="checklist"></i>Choices</button>
    <button class="nds-fieldpalette__item" type="button"><i data-nds-icon="calendar"></i>Date</button>
    <button class="nds-fieldpalette__item" type="button"><i data-nds-icon="camera"></i>Photo</button>
    <button class="nds-fieldpalette__item" type="button"><i data-nds-icon="gps-fix"></i>Location</button>
    <button class="nds-fieldpalette__item" type="button"><i data-nds-icon="signature"></i>Signature</button>
  </div>
</section>
```

```css
.nds-fieldpalette { display: grid; gap: var(--nds-space-3); }
.nds-fieldpalette h3 { margin: 0; color: var(--nds-text-muted); }
.nds-fieldpalette__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr)); gap: var(--nds-space-2); }
.nds-fieldpalette__item { display: flex; align-items: center; gap: var(--nds-space-2); min-height: var(--nds-size-control-md); padding: 0 var(--nds-space-3); border: 1px solid var(--nds-border-subtle); border-radius: var(--nds-radius-md); background: var(--nds-surface); color: var(--nds-text); font: inherit; font-size: 15px; font-weight: 700; text-align: left; cursor: pointer; transition: border-color var(--nds-duration-fast) var(--nds-ease-standard), background var(--nds-duration-fast) var(--nds-ease-standard); }
.nds-fieldpalette__item:hover { border-color: var(--nds-primary); background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); }
.nds-fieldpalette__item .nds-icon { color: var(--nds-primary); }
.nds-fieldpalette__item:hover .nds-icon { color: inherit; }
```

## FormCanvas
<!-- meta: group="Records" height=460 -->
The form being built: an ordered list of fields, each showing its label, type, whether it is required and whether it has show-when logic. One field is selected and edited in the FieldInspector.

**Behaviour**: pressing a field selects it (`aria-pressed` on its button, `aria-current="true"` on the row). The grip is for dragging with a mouse or finger; every field also has Move up and Move down buttons, so the order can be changed by keyboard and screen reader without dragging. After a move, keep focus on the moved field's button and announce its new position.

```html preview
<ol class="nds-formcanvas" aria-label="Form fields: Damage survey">
  <li class="nds-builderfield"><span class="nds-builderfield__handle" aria-hidden="true"><i data-nds-icon="drag"></i></span><button class="nds-builderfield__body" type="button" aria-pressed="false"><span class="nds-builderfield__label">Owner's name <span class="nds-builderfield__req" aria-hidden="true">*</span><span class="nds-visually-hidden">(required)</span></span><span class="nds-builderfield__type">Short text</span></button><span class="nds-builderfield__moves"><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Move Owner's name up" disabled><i data-nds-icon="chevron-up"></i></button><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Move Owner's name down"><i data-nds-icon="chevron-down"></i></button></span></li>
  <li class="nds-builderfield" aria-current="true"><span class="nds-builderfield__handle" aria-hidden="true"><i data-nds-icon="drag"></i></span><button class="nds-builderfield__body" type="button" aria-pressed="true"><span class="nds-builderfield__label">Is anyone living in the house? <span class="nds-builderfield__req" aria-hidden="true">*</span><span class="nds-visually-hidden">(required)</span></span><span class="nds-builderfield__type">Choices · Yes, No</span></button><span class="nds-badge nds-badge--primary">Selected</span><span class="nds-builderfield__moves"><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Move Is anyone living in the house? up"><i data-nds-icon="chevron-up"></i></button><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Move Is anyone living in the house? down"><i data-nds-icon="chevron-down"></i></button></span></li>
  <li class="nds-builderfield"><span class="nds-builderfield__handle" aria-hidden="true"><i data-nds-icon="drag"></i></span><button class="nds-builderfield__body" type="button" aria-pressed="false"><span class="nds-builderfield__label">How many people live here?</span><span class="nds-builderfield__type">Number</span></button><span class="nds-builderfield__logic"><i data-nds-icon="route" class="nds-icon--sm"></i>Shown when lived in = Yes</span><span class="nds-builderfield__moves"><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Move How many people live here? up"><i data-nds-icon="chevron-up"></i></button><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Move How many people live here? down"><i data-nds-icon="chevron-down"></i></button></span></li>
  <li class="nds-builderfield"><span class="nds-builderfield__handle" aria-hidden="true"><i data-nds-icon="drag"></i></span><button class="nds-builderfield__body" type="button" aria-pressed="false"><span class="nds-builderfield__label">Photo of the front wall <span class="nds-builderfield__req" aria-hidden="true">*</span><span class="nds-visually-hidden">(required)</span></span><span class="nds-builderfield__type">Photo · at least 1</span></button><span class="nds-builderfield__moves"><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Move Photo of the front wall up"><i data-nds-icon="chevron-up"></i></button><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Move Photo of the front wall down" disabled><i data-nds-icon="chevron-down"></i></button></span></li>
</ol>
```

```css
.nds-formcanvas { list-style: none; margin: 0; padding: var(--nds-space-4); display: grid; gap: var(--nds-space-2); background: var(--nds-surface-sunken); border-radius: var(--nds-radius-lg); counter-reset: nds-field; }
.nds-builderfield { counter-increment: nds-field; display: flex; align-items: center; gap: var(--nds-space-3); min-height: 64px; padding: var(--nds-space-2) var(--nds-space-2) var(--nds-space-2) var(--nds-space-1); background: var(--nds-surface); border: 1px solid var(--nds-border-subtle); border-radius: var(--nds-radius-md); }
.nds-builderfield[aria-current="true"] { border: 2px solid var(--nds-primary); box-shadow: 0 0 0 3px var(--nds-primary-subtle); }
.nds-builderfield__handle { display: inline-grid; place-items: center; width: 32px; height: 40px; flex: none; color: var(--nds-text-muted); cursor: grab; }
.nds-builderfield__body { display: grid; gap: 2px; min-width: 0; flex: 1; padding: var(--nds-space-1) var(--nds-space-2); margin: 0; border: 0; border-radius: var(--nds-radius-sm); background: transparent; color: inherit; font: inherit; text-align: start; cursor: pointer; }
.nds-builderfield__body:hover { background: var(--nds-bg-subtle); }
.nds-builderfield__label { font-weight: 700; overflow-wrap: anywhere; }
.nds-builderfield__label::before { content: counter(nds-field) ". "; color: var(--nds-text-muted); font-weight: 400; }
.nds-builderfield__req { color: var(--nds-danger-text); }
.nds-builderfield__type { font-size: 14px; line-height: 20px; color: var(--nds-text-muted); }
.nds-builderfield__logic { display: inline-flex; align-items: center; gap: var(--nds-space-1); font-size: 13px; line-height: 18px; font-weight: 700; color: var(--nds-info-text); background: var(--nds-info-subtle); padding: 2px var(--nds-space-2); border-radius: var(--nds-radius-sm); }
.nds-builderfield__moves { display: inline-flex; gap: 2px; flex: none; }
@media (max-width: 479px) { .nds-builderfield { flex-wrap: wrap; } .nds-builderfield__moves { margin-inline-start: auto; } }
@media (forced-colors: active) { .nds-builderfield[aria-current="true"] { outline: 2px solid Highlight; } }
```

## FieldInspector
<!-- meta: group="Records" height=520 -->
Edits the selected field: its question, help text, whether it is required, and show-when rules that hide it until earlier answers make it relevant. Write rules as sentences, not code.

```html preview
<aside class="nds-inspector" aria-labelledby="fi-title">
  <header class="nds-inspector__head"><p class="nds-overline">Number field</p><h3 id="fi-title" class="nds-h4">How many people live here?</h3></header>
  <div class="nds-field"><label class="nds-field__label" for="fi-q">Question</label><input class="nds-field__control" id="fi-q" value="How many people live here?"></div>
  <div class="nds-field"><label class="nds-field__label" for="fi-h">Help text</label><input class="nds-field__control" id="fi-h" value="Count everyone who sleeps here most nights."></div>
  <label class="nds-check"><input type="checkbox">Answer required</label>
  <fieldset class="nds-inspector__logic">
    <legend>Show this field when</legend>
    <div class="nds-rule"><span class="nds-rule__part">Is anyone living in the house?</span><span class="nds-rule__op">is</span><span class="nds-rule__part">Yes</span><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Remove rule"><i data-nds-icon="close"></i></button></div>
    <button class="nds-btn nds-btn--ghost nds-btn--sm" type="button"><i data-nds-icon="plus"></i>Add a rule</button>
  </fieldset>
</aside>
```

```css
.nds-inspector { display: grid; gap: var(--nds-space-4); align-content: start; padding: var(--nds-space-5); background: var(--nds-surface); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); }
.nds-inspector__head { display: grid; gap: var(--nds-space-1); padding-bottom: var(--nds-space-3); border-bottom: 1px solid var(--nds-border-subtle); }
.nds-inspector__head .nds-overline { color: var(--nds-text-muted); margin: 0; }
.nds-inspector__head h3 { margin: 0; }
.nds-inspector__logic { display: grid; gap: var(--nds-space-2); margin: 0; padding: var(--nds-space-3); border: 1px dashed var(--nds-border); border-radius: var(--nds-radius-md); }
.nds-inspector__logic legend { padding: 0 var(--nds-space-1); font-weight: 700; }
.nds-rule { display: flex; flex-wrap: wrap; align-items: center; gap: var(--nds-space-2); }
.nds-rule__part { padding: var(--nds-space-1) var(--nds-space-2); border-radius: var(--nds-radius-sm); background: var(--nds-info-subtle); color: var(--nds-info-text); font-weight: 700; font-size: 14px; line-height: 20px; }
.nds-rule__op { font-size: 14px; color: var(--nds-text-muted); }
```

## SeverityScale
<!-- meta: group="Records" height=320 -->
A radio group for a graded judgement such as building damage, with a shape, a number and words for each grade so it reads the same in greyscale and to colour-blind assessors. Big targets for gloved hands.

**Content**: each grade names what the assessor sees, not a code: "Severe: walls cracked through, unsafe to sleep in".

```html preview
<fieldset class="nds-severity">
  <legend>Overall damage</legend>
  <label class="nds-severity__option" data-level="0"><input type="radio" name="sev"><span class="nds-severity__mark" aria-hidden="true">0</span><span class="nds-severity__text"><strong>None</strong> No visible damage</span></label>
  <label class="nds-severity__option" data-level="1"><input type="radio" name="sev"><span class="nds-severity__mark" aria-hidden="true">1</span><span class="nds-severity__text"><strong>Minor</strong> Hairline cracks, plaster fallen</span></label>
  <label class="nds-severity__option" data-level="2"><input type="radio" name="sev" checked><span class="nds-severity__mark" aria-hidden="true">2</span><span class="nds-severity__text"><strong>Moderate</strong> Wide cracks, safe to enter</span></label>
  <label class="nds-severity__option" data-level="3"><input type="radio" name="sev"><span class="nds-severity__mark" aria-hidden="true">3</span><span class="nds-severity__text"><strong>Severe</strong> Walls cracked through, unsafe to sleep in</span></label>
  <label class="nds-severity__option" data-level="4"><input type="radio" name="sev"><span class="nds-severity__mark" aria-hidden="true">4</span><span class="nds-severity__text"><strong>Collapsed</strong> Do not enter</span></label>
</fieldset>
```

```css
.nds-severity { display: grid; gap: var(--nds-space-2); margin: 0; padding: 0; border: 0; }
.nds-severity legend { padding: 0; margin-bottom: var(--nds-space-2); font-weight: 700; }
.nds-severity__option { position: relative; display: flex; align-items: center; gap: var(--nds-space-3); min-height: 56px; padding: var(--nds-space-2) var(--nds-space-4); border: var(--nds-border-control) solid var(--nds-border); border-radius: var(--nds-radius-md); background: var(--nds-surface); cursor: pointer; }
.nds-severity__option input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.nds-severity__mark { display: inline-grid; place-items: center; width: 32px; height: 32px; flex: none; font-weight: 800; font-size: 15px; color: var(--_on, var(--nds-text)); background: var(--_fill, transparent); border: 2px solid var(--_fill, var(--nds-border)); }
.nds-severity__option[data-level="0"] .nds-severity__mark { border-radius: 50%; }
.nds-severity__option[data-level="1"] { --_fill: var(--nds-success); --_on: var(--nds-on-success); }
.nds-severity__option[data-level="1"] .nds-severity__mark { border-radius: 50%; }
.nds-severity__option[data-level="2"] { --_fill: var(--nds-warning); --_on: var(--nds-on-warning); }
.nds-severity__option[data-level="2"] .nds-severity__mark { clip-path: polygon(50% 0, 100% 100%, 0 100%); padding-top: 8px; border: 0; }
.nds-severity__option[data-level="3"] { --_fill: var(--nds-danger); --_on: var(--nds-on-danger); }
.nds-severity__option[data-level="3"] .nds-severity__mark { border-radius: var(--nds-radius-xs); transform: rotate(45deg) scale(0.86); }
.nds-severity__option[data-level="3"] .nds-severity__mark { text-indent: 0; }
.nds-severity__option[data-level="4"] { --_fill: var(--nds-danger); --_on: var(--nds-on-danger); }
.nds-severity__option[data-level="4"] .nds-severity__mark { clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%); border: 0; }
.nds-severity__text { display: flex; flex-wrap: wrap; column-gap: var(--nds-space-2); color: var(--nds-text-muted); }
.nds-severity__text strong { color: var(--nds-text); }
.nds-severity__option:has(input:checked) { border-color: var(--nds-primary); background: var(--nds-primary-subtle); box-shadow: inset 0 0 0 1px var(--nds-primary); }
.nds-severity__option:has(input:focus-visible) { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
@media (forced-colors: active) { .nds-severity__mark { border: 2px solid CanvasText; } .nds-severity__option:has(input:checked) { outline: 3px solid Highlight; } }
```

## GeoCapture
<!-- meta: group="Records" height=260 -->
Records the device's location for a record, with its accuracy in plain words, and lets the person retry or set the point on a map. Works offline: GPS needs no connection.

**Content**: show accuracy as metres and a word ("Good · ± 6 m"). Say why location is asked and who will see it.

```html preview
<div class="nds-geocapture" role="group" aria-labelledby="gc-l">
  <div class="nds-geocapture__head"><span id="gc-l" class="nds-field__label">House location</span><span class="nds-badge nds-badge--success">Good · ± 6 m</span></div>
  <p class="nds-geocapture__coords">27.67102° N, 85.42981° E</p>
  <div class="nds-geocapture__meter" aria-hidden="true"><span style="--nds-fill: 82%"></span></div>
  <p class="nds-field__help">Stand at the front door. Only your team and the household can see this point.</p>
  <div class="nds-row"><button class="nds-btn nds-btn--secondary" type="button"><i data-nds-icon="gps-fix"></i>Capture again</button><button class="nds-btn nds-btn--ghost" type="button"><i data-nds-icon="map-pin"></i>Set on map</button></div>
</div>
```

```css
.nds-geocapture { display: grid; gap: var(--nds-space-2); padding: var(--nds-space-4); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); background: var(--nds-surface); }
.nds-geocapture__head { display: flex; align-items: center; justify-content: space-between; gap: var(--nds-space-2); }
.nds-geocapture__coords { margin: 0; font-family: var(--font-mono); font-size: 18px; line-height: 26px; font-variant-numeric: tabular-nums; }
.nds-geocapture__meter { height: 8px; border-radius: var(--nds-radius-full); background: var(--nds-surface-sunken); overflow: hidden; }
.nds-geocapture__meter span { display: block; height: 100%; width: var(--nds-fill, 0%); background: var(--nds-success); border-radius: inherit; }
.nds-geocapture .nds-field__help { margin: 0; }
```

## PhotoCapture
<!-- meta: group="Records" height=320 -->
Guided photo slots for the views an assessment needs (front, each side, roof, cracks). Each slot says what to photograph; taken photos show a thumbnail with retake and remove.

**Behaviour**: the slot is a real file input with `accept="image/*" capture="environment"`. Photos are kept on the device until the record syncs.

```html preview
<fieldset class="nds-photocapture">
  <legend>Photos of the house <span class="nds-text-muted">· 2 of 4 taken</span></legend>
  <div class="nds-photocapture__grid">
    <figure class="nds-photoslot is-done"><div class="nds-photoslot__img" style="background: var(--nds-pattern-b);"><i data-nds-icon="image"></i></div><figcaption>Front wall</figcaption><button class="nds-btn nds-btn--ghost nds-btn--sm" type="button">Retake</button></figure>
    <figure class="nds-photoslot is-done"><div class="nds-photoslot__img" style="background: var(--nds-pattern-b);"><i data-nds-icon="image"></i></div><figcaption>Left side</figcaption><button class="nds-btn nds-btn--ghost nds-btn--sm" type="button">Retake</button></figure>
    <label class="nds-photoslot"><input type="file" accept="image/*" capture="environment" class="nds-visually-hidden"><span class="nds-photoslot__add"><i data-nds-icon="camera"></i>Right side</span></label>
    <label class="nds-photoslot"><input type="file" accept="image/*" capture="environment" class="nds-visually-hidden"><span class="nds-photoslot__add"><i data-nds-icon="camera"></i>Biggest crack</span></label>
  </div>
</fieldset>
```

```css
.nds-photocapture { margin: 0; padding: 0; border: 0; display: grid; gap: var(--nds-space-3); }
.nds-photocapture legend { padding: 0; margin-bottom: var(--nds-space-2); font-weight: 700; }
.nds-photocapture__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr)); gap: var(--nds-space-3); }
.nds-photoslot { display: grid; gap: var(--nds-space-1); margin: 0; align-content: start; justify-items: start; }
.nds-photoslot__img { display: grid; place-items: center; width: 100%; aspect-ratio: 4 / 3; border-radius: var(--nds-radius-md); color: var(--nds-text-muted); overflow: hidden; }
.nds-photoslot__img img { width: 100%; height: 100%; object-fit: cover; }
.nds-photoslot figcaption { font-size: 14px; line-height: 20px; font-weight: 700; }
.nds-photoslot__add { display: grid; place-items: center; align-content: center; gap: var(--nds-space-1); width: 100%; aspect-ratio: 4 / 3; border: 2px dashed var(--nds-border); border-radius: var(--nds-radius-md); color: var(--nds-link); font-weight: 700; font-size: 15px; text-align: center; cursor: pointer; background: var(--nds-surface); }
.nds-photoslot:hover .nds-photoslot__add { background: var(--nds-primary-subtle); border-color: var(--nds-primary); }
.nds-photoslot:has(input:focus-visible) .nds-photoslot__add { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
```

## SignatureCapture
<!-- meta: group="Records" height=340 -->
Collects a household's consent signature with a finger or stylus, and always offers a typed-name alternative for people who cannot or would rather not draw. Show the consent words right above it.

**Behaviour**: `data-nds-signature` on the wrapper draws on the canvas with pointer events and wires the Clear button. Never sign on someone's behalf.

```html preview
<div class="nds-signature" data-nds-signature>
  <p class="nds-signature__consent">I agree that this information can be shared with the retrofit team and the ward office.</p>
  <canvas class="nds-signature__pad" width="560" height="160" role="img" aria-label="Signature area. Draw with your finger, or type your name below."></canvas>
  <div class="nds-signature__line" aria-hidden="true"><i data-nds-icon="signature" class="nds-icon--sm"></i>Sign above the line</div>
  <div class="nds-row" style="justify-content: space-between;"><button class="nds-btn nds-btn--ghost nds-btn--sm" type="button" data-nds-signature-clear>Clear</button><span class="nds-caption nds-text-muted">16 Dec 2026, 10:14</span></div>
  <div class="nds-field"><label class="nds-field__label" for="sig-typed">Or type your full name</label><input class="nds-field__control" id="sig-typed" autocomplete="name"></div>
</div>
```

```css
.nds-signature { display: grid; gap: var(--nds-space-2); }
.nds-signature__consent { margin: 0; padding: var(--nds-space-3) var(--nds-space-4); border-radius: var(--nds-radius-md); background: var(--nds-bg-subtle); }
.nds-signature__pad { display: block; width: 100%; height: 160px; border: var(--nds-border-control) solid var(--nds-border); border-radius: var(--nds-radius-md); background: var(--nds-surface); touch-action: none; cursor: crosshair; }
.nds-signature__line { display: flex; align-items: center; gap: var(--nds-space-1); margin-top: -48px; margin-inline: var(--nds-space-4); padding-top: var(--nds-space-1); border-top: 1px solid var(--nds-border); font-size: 13px; line-height: 18px; color: var(--nds-text-muted); pointer-events: none; margin-bottom: 28px; }
```

## CaseTimeline
<!-- meta: group="Records" height=360 -->
The history of a record: visits, changes, approvals and messages, newest first, each with who, what and when. Use it on a case's detail screen and in audits.

```html preview
<ol class="nds-casetimeline" aria-label="Case history">
  <li class="nds-casetimeline__item" data-tone="success"><span class="nds-casetimeline__dot"><i data-nds-icon="check" class="nds-icon--xs"></i></span><p class="nds-casetimeline__what"><strong>Retrofit plan approved</strong> by Er. Anil Karki</p><time class="nds-casetimeline__when" datetime="2026-12-14T15:20">14 Dec, 15:20</time></li>
  <li class="nds-casetimeline__item" data-tone="info"><span class="nds-casetimeline__dot"><i data-nds-icon="edit" class="nds-icon--xs"></i></span><p class="nds-casetimeline__what"><strong>Plan drafted</strong> by Sita Rai · 3 fields changed</p><time class="nds-casetimeline__when" datetime="2026-12-12T11:02">12 Dec, 11:02</time></li>
  <li class="nds-casetimeline__item" data-tone="warning"><span class="nds-casetimeline__dot"><i data-nds-icon="house-crack" class="nds-icon--xs"></i></span><p class="nds-casetimeline__what"><strong>Damage survey</strong> by Sita Rai · Severe, 12 photos</p><time class="nds-casetimeline__when" datetime="2026-12-09T09:41">9 Dec, 09:41</time></li>
  <li class="nds-casetimeline__item"><span class="nds-casetimeline__dot"><i data-nds-icon="plus" class="nds-icon--xs"></i></span><p class="nds-casetimeline__what"><strong>Household registered</strong> from the ward list</p><time class="nds-casetimeline__when" datetime="2026-12-02T08:00">2 Dec, 08:00</time></li>
</ol>
```

```css
.nds-casetimeline { list-style: none; margin: 0; padding: 0; display: grid; }
.nds-casetimeline__item { position: relative; display: grid; grid-template-columns: 32px minmax(0, 1fr); column-gap: var(--nds-space-3); padding-bottom: var(--nds-space-5); }
.nds-casetimeline__item::before { content: ""; position: absolute; left: 15px; top: 32px; bottom: 0; width: 2px; background: var(--nds-border-subtle); }
.nds-casetimeline__item:last-child::before { display: none; }
.nds-casetimeline__dot { grid-row: span 2; display: inline-grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--nds-bg-subtle); color: var(--nds-text-muted); border: 2px solid var(--nds-border-subtle); }
.nds-casetimeline__item[data-tone="success"] .nds-casetimeline__dot { background: var(--nds-success-subtle); color: var(--nds-success-text); border-color: transparent; }
.nds-casetimeline__item[data-tone="info"] .nds-casetimeline__dot { background: var(--nds-info-subtle); color: var(--nds-info-text); border-color: transparent; }
.nds-casetimeline__item[data-tone="warning"] .nds-casetimeline__dot { background: var(--nds-warning-subtle); color: var(--nds-warning-text); border-color: transparent; }
.nds-casetimeline__item[data-tone="danger"] .nds-casetimeline__dot { background: var(--nds-danger-subtle); color: var(--nds-danger-text); border-color: transparent; }
.nds-casetimeline__what { margin: 4px 0 0; }
.nds-casetimeline__when { font-family: var(--font-mono); font-size: 13px; line-height: 18px; color: var(--nds-text-muted); }
```

## MapPanel
<!-- meta: group="Records" height=380 -->
A map with records as markers, a legend that uses shape and colour together, and layer toggles. The map itself (tiles, offline tile packs) comes from the app's map library; this component frames it and gives the overlays.

**Accessibility**: a map is never the only way to reach a record. Pair it with a list or DataTable showing the same records, and link the two.

```html preview
<section class="nds-mappanel" aria-label="Households on the map">
  <div class="nds-mappanel__map" role="group" aria-label="Map of ward 4 with 42 households">
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="300" style="fill:var(--nds-bg-subtle)"/><path d="M0 210C120 180 200 240 320 200S520 120 600 150" style="fill:none;stroke:var(--nds-info);stroke-width:10;opacity:.35"/><path d="M80 0V300M260 0V300M440 0V300M0 90H600M0 240H600" style="stroke:var(--nds-border-subtle);stroke-width:6"/></svg>
    <span class="nds-mapmarker" data-level="3" style="left: 30%; top: 40%;" title="Gurung household, severe"></span>
    <span class="nds-mapmarker" data-level="2" style="left: 52%; top: 28%;" title="Tamang household, moderate"></span>
    <span class="nds-mapmarker" data-level="1" style="left: 64%; top: 62%;" title="Shrestha household, minor"></span>
    <span class="nds-mapmarker nds-mapmarker--cluster" style="left: 80%; top: 36%;">12</span>
    <div class="nds-mappanel__tools nds-glass"><button class="nds-icon-btn" type="button" aria-label="Zoom in"><i data-nds-icon="plus"></i></button><button class="nds-icon-btn" type="button" aria-label="Zoom out"><i data-nds-icon="minus"></i></button><button class="nds-icon-btn" type="button" aria-label="Show my location"><i data-nds-icon="locate"></i></button><button class="nds-icon-btn" type="button" aria-label="Map layers"><i data-nds-icon="layers"></i></button></div>
  </div>
  <ul class="nds-mappanel__legend" aria-label="Legend">
    <li><span class="nds-severity-tag" data-level="1">Minor</span></li>
    <li><span class="nds-severity-tag" data-level="2">Moderate</span></li>
    <li><span class="nds-severity-tag" data-level="3">Severe</span></li>
    <li><span class="nds-severity-tag" data-level="4">Collapsed</span></li>
  </ul>
</section>
```

```css
.nds-mappanel { display: grid; gap: var(--nds-space-2); }
.nds-mappanel__map { position: relative; min-height: 260px; border-radius: var(--nds-radius-lg); overflow: hidden; border: var(--nds-border-panel) solid var(--nds-panel-edge); background: var(--nds-bg-subtle); }
.nds-mappanel__map > svg, .nds-mappanel__map > .nds-mappanel__canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.nds-mappanel__tools { position: absolute; right: var(--nds-space-3); top: var(--nds-space-3); display: grid; gap: var(--nds-space-1); padding: var(--nds-space-1); border-radius: var(--nds-radius-md); box-shadow: var(--nds-shadow-2); }
.nds-mappanel__legend { display: flex; flex-wrap: wrap; gap: var(--nds-space-4); list-style: none; margin: 0; padding: 0; }
.nds-mapmarker { position: absolute; width: 22px; height: 22px; transform: translate(-50%, -50%); background: var(--_c, var(--nds-primary)); border: 2px solid var(--nds-surface); box-shadow: var(--nds-shadow-1); }
.nds-mapmarker[data-level="1"] { --_c: var(--nds-success); border-radius: 50%; }
.nds-mapmarker[data-level="2"] { --_c: var(--nds-warning); clip-path: polygon(50% 0, 100% 100%, 0 100%); border: 0; }
.nds-mapmarker[data-level="3"] { --_c: var(--nds-danger); transform: translate(-50%, -50%) rotate(45deg) scale(0.85); }
.nds-mapmarker[data-level="4"] { --_c: var(--nds-danger); clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%); border: 0; }
.nds-mapmarker--cluster { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--nds-primary); color: var(--nds-on-primary); font-weight: 800; font-size: 14px; }
@media (forced-colors: active) { .nds-mapmarker { background: CanvasText; forced-color-adjust: none; } }
```

## PermissionMatrix
<!-- meta: group="Records" height=380 -->
Who can do what: roles down the side, actions across the top, a checkbox in each cell. Use it in admin settings for teams and data sharing.

**Accessibility**: a real table with row and column headers; each checkbox is labelled with both, so "Engineer: approve plans" is read in full.

```html preview
<div class="nds-table-wrap">
  <table class="nds-table nds-permissions">
    <caption>What each role can do</caption>
    <thead><tr><th scope="col">Role</th><th scope="col">View records</th><th scope="col">Edit records</th><th scope="col">Approve plans</th><th scope="col">Export data</th></tr></thead>
    <tbody>
      <tr><th scope="row">Field assessor</th><td><input type="checkbox" checked aria-label="Field assessor: view records"></td><td><input type="checkbox" checked aria-label="Field assessor: edit records"></td><td><input type="checkbox" aria-label="Field assessor: approve plans"></td><td><input type="checkbox" aria-label="Field assessor: export data"></td></tr>
      <tr><th scope="row">Engineer</th><td><input type="checkbox" checked aria-label="Engineer: view records"></td><td><input type="checkbox" checked aria-label="Engineer: edit records"></td><td><input type="checkbox" checked aria-label="Engineer: approve plans"></td><td><input type="checkbox" aria-label="Engineer: export data"></td></tr>
      <tr><th scope="row">Administrator</th><td><input type="checkbox" checked disabled aria-label="Administrator: view records (always)"></td><td><input type="checkbox" checked disabled aria-label="Administrator: edit records (always)"></td><td><input type="checkbox" checked aria-label="Administrator: approve plans"></td><td><input type="checkbox" checked aria-label="Administrator: export data"></td></tr>
    </tbody>
  </table>
</div>
```

```css
.nds-permissions td { text-align: center; }
.nds-permissions th[scope="row"] { font-weight: 700; text-align: left; white-space: nowrap; }
.nds-permissions input { width: 22px; height: 22px; margin: 0; accent-color: var(--nds-primary); vertical-align: middle; }
```

## SecretField
<!-- meta: group="Records" height=240 -->
Stores an API key or token for an integration, such as an AI provider. The value is hidden after saving; people can replace it, reveal it while typing, and test the connection. Never show a saved key in full again.

**Behaviour**: `data-nds-reveal` on the eye button toggles the input between hidden and visible and updates its pressed state.

```html preview
<div class="nds-field nds-secret">
  <label class="nds-field__label" for="sec-key">AI provider API key</label>
  <div class="nds-secret__row">
    <input class="nds-field__control nds-secret__input" id="sec-key" type="password" value="sk-example-not-a-real-key" autocomplete="off" spellcheck="false" aria-describedby="sec-help">
    <button class="nds-icon-btn nds-icon-btn--outline" type="button" aria-label="Show key" aria-pressed="false" aria-controls="sec-key" data-nds-reveal><i data-nds-icon="eye"></i></button>
    <button class="nds-btn nds-btn--secondary" type="button"><i data-nds-icon="activity"></i>Test</button>
  </div>
  <p class="nds-field__help" id="sec-help"><i data-nds-icon="lock" class="nds-icon--xs"></i> Stored encrypted on the server. Saved keys show only their last 4 characters.</p>
  <p class="nds-secret__status" role="status"><i data-nds-icon="success" class="nds-icon--sm"></i>Connected · tested 10:02</p>
</div>
```

```css
.nds-secret__row { display: flex; gap: var(--nds-space-2); align-items: center; }
.nds-secret__input { flex: 1; min-width: 0; font-family: var(--font-mono); letter-spacing: 0.04em; }
.nds-secret__status { display: inline-flex; align-items: center; gap: var(--nds-space-1); margin: 0; font-size: 14px; line-height: 20px; font-weight: 700; color: var(--nds-success-text); }
.nds-secret__status.is-error { color: var(--nds-danger-text); }
```

## AiSuggestion
<!-- meta: group="Records" height=300 -->
A value suggested by an AI model, shown beside the field it would fill, clearly marked as a suggestion with where it came from. Nothing is saved until a person accepts or edits it. Use it for photo-based damage hints, translations and summaries.

**Content**: say what the model looked at and that a person decides: "Suggested from 4 photos. Check before accepting." Never present a suggestion as a finding.

```html preview
<aside class="nds-aisuggest" aria-labelledby="ai-t">
  <p class="nds-aisuggest__label" id="ai-t"><i data-nds-icon="sparkle" class="nds-icon--sm"></i>Suggestion · not saved</p>
  <p class="nds-aisuggest__value">Damage: <strong>Severe</strong>. Diagonal cracks through both side walls.</p>
  <p class="nds-aisuggest__source">Suggested from 4 photos by the assessment model. An engineer must check before accepting.</p>
  <div class="nds-row"><button class="nds-btn nds-btn--primary nds-btn--sm" type="button"><i data-nds-icon="check"></i>Accept</button><button class="nds-btn nds-btn--secondary nds-btn--sm" type="button"><i data-nds-icon="edit"></i>Edit</button><button class="nds-btn nds-btn--ghost nds-btn--sm" type="button">Dismiss</button></div>
</aside>
```

```css
.nds-aisuggest { display: grid; gap: var(--nds-space-2); padding: var(--nds-space-4); border: 1px dashed var(--nds-info); border-radius: var(--nds-radius-lg); background: var(--nds-info-subtle); }
.nds-aisuggest__label { display: inline-flex; align-items: center; gap: var(--nds-space-1); margin: 0; font-size: 13px; line-height: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--nds-info-text); }
.nds-aisuggest__value { margin: 0; font-size: 17px; line-height: 26px; }
.nds-aisuggest__source { margin: 0; font-size: 14px; line-height: 20px; color: var(--nds-text-muted); }
@media (forced-colors: active) { .nds-aisuggest { border: 2px dashed CanvasText; } }
```

## ChoiceOther
<!-- meta: group="Records" height=260 -->
A single or multiple choice question whose last option is "Other". Choosing it reveals a text box for the person's own answer, directly under the option, so the answer stays tied to the choice.

**States**: "Other" not chosen (text box hidden), chosen (text box shown and focused), chosen but empty (error on submit: "Write your own answer, or choose another option").

**Behaviour**: the text box is shown with `hidden` toggled by the radio or checkbox, and is linked to it with `aria-controls`. Its value is saved with the choice, never as a separate question.

```html preview
<fieldset class="nds-fieldset nds-choiceother">
  <legend class="nds-field__label">Main wall material</legend>
  <label class="nds-radio"><input type="radio" name="wall"> Stone in mud mortar</label>
  <label class="nds-radio"><input type="radio" name="wall"> Brick in cement mortar</label>
  <label class="nds-radio"><input type="radio" name="wall" checked aria-controls="wall-other"> Other</label>
  <div class="nds-field nds-choiceother__own" id="wall-other">
    <label class="nds-field__label" for="wall-other-t">Your own answer</label>
    <div class="nds-field__control"><input class="nds-field__input" id="wall-other-t" value="Rammed earth"></div>
  </div>
</fieldset>
```

```css
.nds-choiceother__own { margin: calc(-1 * var(--nds-space-1)) 0 0 calc(24px + var(--nds-space-3)); padding-left: var(--nds-space-3); border-left: var(--nds-border-control) solid var(--nds-primary); }
.nds-choiceother__own[hidden] { display: none; }
@media (prefers-reduced-motion: no-preference) { .nds-choiceother__own { animation: nds-choiceother-in var(--nds-duration-quick) var(--nds-ease-enter); } }
@keyframes nds-choiceother-in { from { opacity: 0; transform: translateY(-4px); } }
@media (forced-colors: active) { .nds-choiceother__own { border-left-color: Highlight; } }
```

## ImageChoice
<!-- meta: group="Records" height=280 -->
A choice question answered by picking a picture, such as a roof shape or a crack pattern. Each option is a card with the picture above its label; the label is always shown, so the choice never depends on the picture alone.

**States**: rest, hover, focus (ring around the card), chosen (primary edge and a tick), picture missing (the card shows the label only, never a broken image).

**Behaviour**: each card is a real radio (or checkbox for several answers) inside a `<label>`. Pictures load lazily and are hidden if they fail.

```html preview
<fieldset class="nds-fieldset">
  <legend class="nds-field__label">Roof shape</legend>
  <div class="nds-imagechoice">
    <label class="nds-imagechoice__card"><input type="radio" name="roof" class="nds-visually-hidden" checked><span class="nds-imagechoice__img" style="background: var(--nds-pattern-b);"><i data-nds-icon="home"></i></span><span class="nds-imagechoice__label">Gable</span></label>
    <label class="nds-imagechoice__card"><input type="radio" name="roof" class="nds-visually-hidden"><span class="nds-imagechoice__img" style="background: var(--nds-pattern-b);"><i data-nds-icon="home"></i></span><span class="nds-imagechoice__label">Hip</span></label>
    <label class="nds-imagechoice__card"><input type="radio" name="roof" class="nds-visually-hidden"><span class="nds-imagechoice__label">Flat (no picture)</span></label>
  </div>
</fieldset>
```

```css
.nds-imagechoice { display: grid; grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr)); gap: var(--nds-space-3); }
.nds-imagechoice__card { position: relative; display: grid; align-content: start; gap: var(--nds-space-2); padding: var(--nds-space-2); border: var(--nds-border-control) solid var(--nds-border-subtle); border-radius: var(--nds-radius-lg); background: var(--nds-surface); cursor: pointer; transition: border-color var(--nds-duration-fast) var(--nds-ease-standard), background var(--nds-duration-fast) var(--nds-ease-standard); }
.nds-imagechoice__card:hover { border-color: var(--nds-border); }
.nds-imagechoice__card:has(input:checked) { border-color: var(--nds-primary); background: var(--nds-primary-subtle); }
.nds-imagechoice__card:has(input:checked)::after { content: "✓"; position: absolute; top: var(--nds-space-2); right: var(--nds-space-2); display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--nds-primary); color: var(--nds-on-primary); font-weight: 700; font-size: 14px; }
.nds-imagechoice__card:has(input:focus-visible) { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
.nds-imagechoice__img { display: grid; place-items: center; aspect-ratio: 4 / 3; border-radius: var(--nds-radius-md); overflow: hidden; color: var(--nds-text-muted); }
.nds-imagechoice__img img { width: 100%; height: 100%; object-fit: cover; }
.nds-imagechoice__label { font-weight: 600; font-size: 15px; line-height: 22px; }
.nds-imagechoice__card:has(input:checked) .nds-imagechoice__label { color: var(--nds-on-primary-subtle); }
@media (forced-colors: active) { .nds-imagechoice__card:has(input:checked) { border: 3px solid Highlight; } }
```

## LocationFallback
<!-- meta: group="Records" height=300 -->
Shown when a question requires a location but some photos were taken without one, for example with GPS off. It says how many photos lack a location and offers two ways to add one: the device's location now, or coordinates typed in.

**Content**: count the photos ("Photos without a location: 2") and say why it matters: the form cannot be sent until every photo has a place.

**Behaviour**: "Use my location" asks the device once and fills both boxes; "Use these coordinates" applies them to every photo without a location. Latitude must be between -90 and 90, longitude between -180 and 180.

```html preview
<section class="nds-locfallback" aria-labelledby="lf-t">
  <p class="nds-locfallback__title" id="lf-t"><i data-nds-icon="map-pin"></i>Photos without a location: 2</p>
  <p class="nds-locfallback__help">This question needs a location for every photo. Add one before you send the form.</p>
  <div class="nds-locfallback__row">
    <button class="nds-btn nds-btn--secondary nds-btn--sm" type="button"><i data-nds-icon="gps-fix"></i>Use my location</button>
    <div class="nds-field"><label class="nds-field__label" for="lf-lat">Latitude</label><div class="nds-field__control"><input class="nds-field__input" id="lf-lat" inputmode="decimal" value="28.0925"></div></div>
    <div class="nds-field"><label class="nds-field__label" for="lf-lng">Longitude</label><div class="nds-field__control"><input class="nds-field__input" id="lf-lng" inputmode="decimal" value="84.56"></div></div>
    <button class="nds-btn nds-btn--primary nds-btn--sm" type="button">Use these coordinates</button>
  </div>
</section>
```

```css
.nds-locfallback { display: grid; gap: var(--nds-space-2); padding: var(--nds-space-4); border: var(--nds-border-control) solid var(--nds-warning); border-radius: var(--nds-radius-lg); background: var(--nds-warning-subtle); }
.nds-locfallback__title { display: inline-flex; align-items: center; gap: var(--nds-space-2); margin: 0; font-weight: 700; color: var(--nds-warning-text); }
.nds-locfallback__help { margin: 0; font-size: 14px; line-height: 20px; color: var(--nds-text); }
.nds-locfallback__row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: var(--nds-space-3); }
.nds-locfallback__row .nds-field { width: 9rem; }
@media (forced-colors: active) { .nds-locfallback { border-color: CanvasText; } }
```

## ExpressionField
<!-- meta: group="Records" height=260 -->
A one-line formula box for form logic: "show this question when…", calculations and checks. It uses the monospaced face, lists the question names it can use, and warns about words it does not know, such as a misspelt function, before the form is published.

**States**: rest, valid, warning (an unknown function or question name: the form can still be saved, but the word is named), error (the formula cannot be read: "Missing closing bracket").

**Content**: name the word and offer the nearest known one: "Unknown function `cont`. Did you mean `count`?"

```html preview
<div class="nds-field nds-exprfield">
  <label class="nds-field__label" for="ex1">Show this question when</label>
  <div class="nds-field__control"><input class="nds-field__input" id="ex1" spellcheck="false" value="cont(rooms) > 2 and storeys >= 2" aria-describedby="ex1-w"></div>
  <p class="nds-exprfield__warning" id="ex1-w"><i data-nds-icon="warning" class="nds-icon--sm"></i>Unknown function <code>cont</code>. Did you mean <code>count</code>?</p>
  <p class="nds-field__help">Questions: <code>rooms</code>, <code>storeys</code>, <code>wall_material</code></p>
</div>
```

```css
.nds-exprfield .nds-field__input { font-family: var(--font-mono); font-size: 15px; }
.nds-exprfield:has(.nds-exprfield__warning) .nds-field__control { border-color: var(--nds-warning); }
.nds-exprfield__warning { display: flex; align-items: center; gap: var(--nds-space-1); margin: 0; font-size: 14px; line-height: 20px; color: var(--nds-warning-text); }
.nds-exprfield code { font-family: var(--font-mono); padding: 0 4px; border-radius: var(--nds-radius-xs); background: var(--nds-bg-subtle); }
@media (forced-colors: active) { .nds-exprfield:has(.nds-exprfield__warning) .nds-field__control { border: 2px dashed CanvasText; } }
```

## RevisionHistory
<!-- meta: group="Records" height=320 -->
The earlier versions of a submitted record, newest first. Each entry says who changed it, when, why, and which answers changed, with a link to see the answers as they were. Nothing is ever overwritten.

**Content**: the reason is the person's own words and is required for every correction. List changed questions by their label, not their key.

**Behaviour**: a list (`<ol>`) in reverse order. The current version is marked and is not a link.

```html preview
<section class="nds-revisions" aria-labelledby="rev-t">
  <h3 class="nds-h4" id="rev-t">Earlier versions</h3>
  <ol class="nds-revisions__list">
    <li class="nds-revisions__item is-current"><p class="nds-revisions__meta"><span class="nds-badge nds-badge--primary">Version 3 · current</span> Asha Shrestha · 12 Dec, 10:42</p><p class="nds-revisions__reason">"Reopened to add the second crack photo."</p><p class="nds-revisions__changed">Changed: Photos of cracks</p></li>
    <li class="nds-revisions__item"><p class="nds-revisions__meta"><span class="nds-badge">Version 2</span> Ram Thapa · 9 Dec, 16:05</p><p class="nds-revisions__reason">"The attic was counted as a storey."</p><p class="nds-revisions__changed">Changed: Number of storeys</p><a class="nds-link" href="#">View earlier answers</a></li>
    <li class="nds-revisions__item"><p class="nds-revisions__meta"><span class="nds-badge">Version 1</span> Ram Thapa · 8 Dec, 11:20</p><p class="nds-revisions__reason">First submitted.</p><a class="nds-link" href="#">View earlier answers</a></li>
  </ol>
</section>
```

```css
.nds-revisions { display: grid; gap: var(--nds-space-3); }
.nds-revisions h3 { margin: 0; }
.nds-revisions__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
.nds-revisions__item { position: relative; display: grid; gap: var(--nds-space-1); padding: 0 0 var(--nds-space-4) var(--nds-space-6); border-left: var(--nds-border-control) solid var(--nds-border-subtle); margin-left: 6px; }
.nds-revisions__item:last-child { border-left-color: transparent; padding-bottom: 0; }
.nds-revisions__item::before { content: ""; position: absolute; left: -8px; top: 4px; width: 14px; height: 14px; border-radius: 50%; background: var(--nds-surface); border: var(--nds-border-control) solid var(--nds-border); }
.nds-revisions__item.is-current::before { background: var(--nds-primary); border-color: var(--nds-primary); }
.nds-revisions__item p { margin: 0; }
.nds-revisions__meta { display: flex; flex-wrap: wrap; align-items: center; gap: var(--nds-space-2); font-size: 14px; line-height: 20px; color: var(--nds-text-muted); }
.nds-revisions__reason { font-size: 15px; line-height: 22px; }
.nds-revisions__changed { font-size: 14px; line-height: 20px; color: var(--nds-text-muted); }
.nds-revisions__item > .nds-link { justify-self: start; font-size: 14px; }
@media (forced-colors: active) { .nds-revisions__item.is-current::before { background: Highlight; } }
```

## ReasonDialog
<!-- meta: group="Records" height=320 -->
A dialog that asks why before a change that others rely on: correcting or reopening a submitted form, sending a decision back. The reason is required and is kept in the record's history.

**States**: reason empty (the confirm button is enabled but submitting shows "Say why you are making this change"), filled, saving.

**Content**: the title names the action and the record; the help text says where the reason will be shown.

```html preview
<div class="nds-dialog nds-dialog--static nds-reasondialog" role="dialog" aria-modal="false" aria-labelledby="rd-t">
  <div class="nds-dialog__head"><h2 class="nds-h4" id="rd-t">Reopen "House registration"?</h2><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Close"><i data-nds-icon="close"></i></button></div>
  <div class="nds-dialog__body">
    <p>The form goes back to the field team as a draft. The version sent now is kept.</p>
    <div class="nds-field">
      <label class="nds-field__label" for="rd-r">Reason</label>
      <div class="nds-field__control nds-field__control--multiline"><textarea class="nds-field__textarea" id="rd-r" rows="3" aria-describedby="rd-h">Add the second crack photo.</textarea></div>
      <p class="nds-field__help" id="rd-h">Shown to everyone in the form's history.</p>
    </div>
  </div>
  <div class="nds-dialog__foot"><button class="nds-btn nds-btn--ghost" type="button">Cancel</button><button class="nds-btn nds-btn--primary" type="button">Reopen form</button></div>
</div>
```

```css
.nds-reasondialog .nds-dialog__body { display: grid; gap: var(--nds-space-3); }
.nds-reasondialog .nds-dialog__body > p { margin: 0; }
```

## EditableTable
<!-- meta: group="Records" height=340 -->
A table whose cells are inputs, for lists that are edited as a whole, such as a price list. Rows can be added and removed; a row with a problem is marked and the problem is written in the row.

**States**: rest, editing (focus ring on the cell), row with error (danger edge and message), new row (empty, first cell focused).

**Behaviour**: every input has an accessible name from its column and row (`aria-label="Unit price, Cement"`). Removing a row is undoable until the list is saved. Numbers are right-aligned and use tabular figures.

```html preview
<div class="nds-table-wrap nds-edittable">
  <table class="nds-table">
    <thead><tr><th scope="col">Item</th><th scope="col">Unit</th><th scope="col" class="is-num">Unit price</th><th scope="col"><span class="nds-visually-hidden">Remove</span></th></tr></thead>
    <tbody>
      <tr><td><input class="nds-edittable__input" aria-label="Item, row 1" value="Cement (50 kg bag)"></td><td><input class="nds-edittable__input" aria-label="Unit, row 1" value="bag"></td><td class="is-num"><input class="nds-edittable__input" aria-label="Unit price, row 1" inputmode="decimal" value="950"></td><td><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Remove row 1"><i data-nds-icon="trash"></i></button></td></tr>
      <tr class="is-invalid"><td><input class="nds-edittable__input" aria-label="Item, row 2" value="Rebar 12 mm"></td><td><input class="nds-edittable__input" aria-label="Unit, row 2" value="kg"></td><td class="is-num"><input class="nds-edittable__input" aria-label="Unit price, row 2" value="" aria-invalid="true" aria-describedby="et-e2"></td><td><button class="nds-icon-btn nds-icon-btn--sm" type="button" aria-label="Remove row 2"><i data-nds-icon="trash"></i></button></td></tr>
      <tr class="nds-edittable__error"><td colspan="4" id="et-e2"><i data-nds-icon="error" class="nds-icon--sm"></i>Row 2: enter a unit price.</td></tr>
    </tbody>
  </table>
  <button class="nds-btn nds-btn--ghost nds-btn--sm" type="button"><i data-nds-icon="plus"></i>Add a row</button>
</div>
```

```css
.nds-edittable { display: grid; justify-items: start; gap: var(--nds-space-2); }
.nds-edittable .nds-table td { padding: var(--nds-space-1) var(--nds-space-2); }
.nds-edittable__input { width: 100%; min-width: 5rem; min-height: 40px; padding: 0 var(--nds-space-2); border: var(--nds-border-hairline) solid transparent; border-radius: var(--nds-radius-sm); background: transparent; color: var(--nds-text); font: inherit; }
.nds-edittable .is-num .nds-edittable__input { text-align: right; font-variant-numeric: tabular-nums; }
.nds-edittable__input:hover { border-color: var(--nds-border-subtle); }
.nds-edittable__input:focus { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: 0; background: var(--nds-surface); }
.nds-edittable__input[aria-invalid="true"] { border: var(--nds-border-control) solid var(--nds-danger); }
.nds-edittable tr.is-invalid > td:first-child { box-shadow: inset 4px 0 0 var(--nds-danger); }
.nds-edittable__error td { padding: var(--nds-space-1) var(--nds-space-4) var(--nds-space-2); color: var(--nds-danger-text); font-size: 14px; }
.nds-edittable__error .nds-icon { vertical-align: -3px; margin-right: var(--nds-space-1); }
@media (forced-colors: active) { .nds-edittable__input { border-color: CanvasText; } .nds-edittable__input[aria-invalid="true"] { border-style: dashed; } }
```

## ImportReport
<!-- meta: group="Records" height=300 -->
The result of checking a spreadsheet before it is imported: how many rows can be imported, the problems that stop a row (with the row number), and warnings that do not. Nothing is imported until the person confirms.

**Content**: give the totals first, then each problem as "Row 7: unit price is not a number". Group more than ten problems of one kind ("Rows 12–30: unit missing").

```html preview
<section class="nds-importreport" aria-labelledby="ir-t">
  <p class="nds-importreport__title" id="ir-t"><i data-nds-icon="file"></i>prices-gorkha-2026.xlsx · 46 rows read</p>
  <ul class="nds-importreport__totals"><li><span class="nds-badge nds-badge--success">44 ready</span></li><li><span class="nds-badge nds-badge--danger">2 problems</span></li><li><span class="nds-badge nds-badge--warning">1 warning</span></li></ul>
  <div class="nds-banner nds-banner--danger" role="alert"><i data-nds-icon="error"></i><div class="nds-banner__body"><p class="nds-banner__title">These rows will not be imported</p><ul class="nds-importreport__list"><li>Row 7: unit price is not a number ("nine fifty").</li><li>Row 31: item name is missing.</li></ul></div></div>
  <div class="nds-banner nds-banner--warning"><i data-nds-icon="warning"></i><div class="nds-banner__body"><ul class="nds-importreport__list"><li>Row 12: "Rebar 12mm" is already in the list and will be replaced.</li></ul></div></div>
  <div class="nds-row"><button class="nds-btn nds-btn--primary" type="button">Import 44 rows</button><button class="nds-btn nds-btn--ghost" type="button">Cancel</button></div>
</section>
```

```css
.nds-importreport { display: grid; gap: var(--nds-space-3); }
.nds-importreport__title { display: inline-flex; align-items: center; gap: var(--nds-space-2); margin: 0; font-weight: 700; }
.nds-importreport__totals { display: flex; flex-wrap: wrap; gap: var(--nds-space-2); margin: 0; padding: 0; list-style: none; }
.nds-importreport__list { margin: var(--nds-space-1) 0 0; padding-left: var(--nds-space-5); font-size: 14px; line-height: 20px; }
.nds-importreport__list li + li { margin-top: 2px; }
```
