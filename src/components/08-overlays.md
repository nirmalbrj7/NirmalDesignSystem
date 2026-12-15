# Overlays

## Dialog
<!-- meta: group="Overlays" height=360 -->
Interrupts to ask for a decision or show something that must be dealt with before going on. Built on the native `<dialog>` element, so focus is trapped, Escape closes, and the page behind is inert.

**Use**: confirm destructive actions, short forms (one to four fields), consent. Never stack dialogs. On phones a dialog with a form becomes a Sheet.

**Content**: the title asks or states ("Delete this story?"), the body says the consequence, buttons say the action ("Delete story", "Keep it"). The destructive button sits on the right with the danger fill; the safe choice gets initial focus.

**Consumer provides**: `<dialog class="nds-dialog" id>` with `.nds-dialog__head`, body and `.nds-dialog__foot`; a trigger with `data-nds-open="<id>"`; close buttons with `data-nds-close`.

```html preview
<button class="nds-btn nds-btn--danger" data-nds-open="dlg-demo"><i data-nds-icon="trash"></i>Delete story</button>
<div class="nds-dialog nds-dialog--static" role="dialog" aria-modal="false" aria-labelledby="dlg-static-t">
  <div class="nds-dialog__head"><h2 class="nds-h4" id="dlg-static-t">Delete "Patan at dusk"?</h2><button class="nds-icon-btn nds-icon-btn--sm" aria-label="Close"><i data-nds-icon="close"></i></button></div>
  <p class="nds-dialog__body">The story, its 6 beats and 42 anchors will be removed for everyone. Recordings stay in your library.</p>
  <div class="nds-dialog__foot"><button class="nds-btn nds-btn--ghost">Keep it</button><button class="nds-btn nds-btn--danger">Delete story</button></div>
</div>
<dialog class="nds-dialog" id="dlg-demo" aria-labelledby="dlg-demo-t">
  <div class="nds-dialog__head"><h2 class="nds-h4" id="dlg-demo-t">Delete "Patan at dusk"?</h2><button class="nds-icon-btn nds-icon-btn--sm" aria-label="Close" data-nds-close><i data-nds-icon="close"></i></button></div>
  <p class="nds-dialog__body">The story, its 6 beats and 42 anchors will be removed for everyone. Recordings stay in your library.</p>
  <div class="nds-dialog__foot"><button class="nds-btn nds-btn--ghost" data-nds-close autofocus>Keep it</button><button class="nds-btn nds-btn--danger" data-nds-close data-nds-haptic="confirm">Delete story</button></div>
</dialog>
```

```css
.nds-dialog { width: min(var(--nds-size-dialog-sm), calc(100vw - 32px)); max-height: calc(100vh - 64px); padding: 0; border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-xl); background: var(--nds-surface-raised); color: var(--nds-text); box-shadow: var(--nds-shadow-4); overflow: auto; }
.nds-dialog[open] { animation: nds-scale-in var(--nds-duration-base) var(--nds-ease-enter); }
.nds-dialog::backdrop { background: var(--nds-scrim); -webkit-backdrop-filter: blur(var(--nds-blur-scrim)); backdrop-filter: blur(var(--nds-blur-scrim)); animation: nds-fade-in var(--nds-duration-base) var(--nds-ease-standard); }
.nds-dialog--md { width: min(var(--nds-size-dialog-md), calc(100vw - 32px)); }
.nds-dialog--lg { width: min(var(--nds-size-dialog-lg), calc(100vw - 32px)); }
.nds-dialog__head { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--nds-space-4); padding: var(--nds-space-6) var(--nds-space-6) var(--nds-space-2); }
.nds-dialog__body { padding: 0 var(--nds-space-6); color: var(--nds-text-muted); font-size: 15px; line-height: 24px; }
.nds-dialog__foot { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: var(--nds-space-2); padding: var(--nds-space-6); }
.nds-dialog--static { position: static; display: block; margin: 0; }
```

## Sheet
<!-- meta: group="Overlays" height=380 -->
A panel that slides in from the bottom on phones or from the side on wide screens: filters, details of a map pin, settings. Keeps context visible behind it. Drag the handle down, press Escape or tap the scrim to close.

**Consumer provides**: `<dialog class="nds-sheet">` (add `nds-sheet--side` for the side panel) with a handle, head, scrollable body and optional sticky footer; a trigger with `data-nds-open`.

```html preview
<button class="nds-btn nds-btn--secondary" data-nds-open="sheet-demo"><i data-nds-icon="filter"></i>Open filters</button>
<div class="nds-sheet nds-sheet--static" role="dialog" aria-labelledby="sheet-static-t">
  <span class="nds-sheet__handle" aria-hidden="true"></span>
  <div class="nds-dialog__head"><h2 class="nds-h4" id="sheet-static-t">Courtyard well</h2><span class="nds-badge nds-badge--success">Anchored</span></div>
  <div class="nds-sheet__body"><p class="nds-body-sm nds-text-muted">Chapter 2 · 120 m away · 4 min audio</p><div class="nds-row"><button class="nds-btn nds-btn--primary"><i data-nds-icon="navigation"></i>Walk there</button><button class="nds-btn nds-btn--ghost"><i data-nds-icon="play"></i>Listen now</button></div></div>
</div>
<dialog class="nds-sheet" id="sheet-demo" aria-labelledby="sheet-demo-t">
  <span class="nds-sheet__handle" aria-hidden="true"></span>
  <div class="nds-dialog__head"><h2 class="nds-h4" id="sheet-demo-t">Filters</h2><button class="nds-icon-btn nds-icon-btn--sm" aria-label="Close" data-nds-close><i data-nds-icon="close"></i></button></div>
  <div class="nds-sheet__body"><fieldset class="nds-fieldset"><legend class="nds-field__label">Topics</legend><label class="nds-check"><input type="checkbox" checked> History</label><label class="nds-check"><input type="checkbox"> Architecture</label><label class="nds-check"><input type="checkbox"> Food</label></fieldset></div>
  <div class="nds-dialog__foot"><button class="nds-btn nds-btn--ghost" data-nds-close>Reset</button><button class="nds-btn nds-btn--primary" data-nds-close>Show 18 stories</button></div>
</dialog>
```

```css
.nds-sheet { position: fixed; inset: auto 0 0 0; width: 100%; max-width: 640px; max-height: 85vh; margin: auto auto 0; padding: 0 0 env(safe-area-inset-bottom, 0); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-bottom: 0; border-radius: var(--nds-radius-xl) var(--nds-radius-xl) 0 0; background: var(--nds-surface-raised); color: var(--nds-text); box-shadow: var(--nds-shadow-4); overflow: auto; }
.nds-sheet[open] { animation: nds-slide-up var(--nds-duration-base) var(--nds-ease-enter); }
.nds-sheet::backdrop { background: var(--nds-scrim); animation: nds-fade-in var(--nds-duration-base); }
.nds-sheet__handle { display: block; width: 40px; height: 5px; margin: var(--nds-space-2) auto 0; border-radius: var(--nds-radius-full); background: var(--nds-border); }
.nds-sheet__body { padding: 0 var(--nds-space-6) var(--nds-space-4); display: flex; flex-direction: column; gap: var(--nds-space-3); }
.nds-sheet--side { inset: 0 0 0 auto; margin: 0 0 0 auto; height: 100vh; max-height: none; max-width: 420px; border-radius: var(--nds-radius-xl) 0 0 var(--nds-radius-xl); border-bottom: var(--nds-border-panel) solid var(--nds-panel-edge); }
.nds-sheet--side[open] { animation-name: nds-slide-left; }
.nds-sheet--static { position: relative; inset: auto; margin: 0; max-width: 480px; display: block; }
```

## Menu
<!-- meta: group="Overlays" height=330 -->
A short list of actions or options that opens from a button. Up to seven items, grouped with separators; destructive items last, in danger text.

**Keyboard**: Enter, Space or Down opens and focuses the first item; arrows move; Escape closes and returns focus; typing a letter jumps.

**Consumer provides**: `data-nds-menu` on a wrapper with a trigger (`aria-haspopup="menu"`, `aria-expanded`) and a `role="menu"` list of `role="menuitem"` buttons.

```html preview
<div class="nds-row" style="align-items: flex-start; --nds-gap: 32px;">
  <div class="nds-menu" data-nds-menu>
    <button class="nds-btn nds-btn--secondary" aria-haspopup="menu" aria-expanded="false">Story actions<i data-nds-icon="chevron-down"></i></button>
    <div class="nds-menu__list" role="menu" hidden>
      <button role="menuitem"><i data-nds-icon="edit"></i>Edit</button>
      <button role="menuitem"><i data-nds-icon="copy"></i>Duplicate<kbd class="nds-kbd">D</kbd></button>
      <button role="menuitem"><i data-nds-icon="share"></i>Share link</button>
      <hr role="separator">
      <button role="menuitem" class="is-danger"><i data-nds-icon="trash"></i>Delete</button>
    </div>
  </div>
  <div class="nds-menu__list nds-menu__list--static" role="menu" aria-label="Example, open">
    <button role="menuitem"><i data-nds-icon="edit"></i>Edit</button>
    <button role="menuitemcheckbox" aria-checked="true"><i data-nds-icon="check"></i>Show route</button>
    <button role="menuitem"><i data-nds-icon="download"></i>Download offline</button>
    <hr role="separator">
    <button role="menuitem" class="is-danger"><i data-nds-icon="trash"></i>Delete</button>
  </div>
</div>
```

```css
.nds-menu { position: relative; display: inline-block; }
.nds-menu__list { position: absolute; top: calc(100% + 6px); left: 0; z-index: var(--nds-z-dropdown); min-width: 220px; padding: var(--nds-space-1); background: var(--nds-surface-raised); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-md); box-shadow: var(--nds-shadow-2); animation: nds-scale-in var(--nds-duration-quick) var(--nds-ease-enter); transform-origin: top left; }
.nds-menu__list[hidden] { display: none; }
.nds-menu__list--static { position: static; animation: none; }
.nds-menu__list [role^="menuitem"] { display: flex; align-items: center; gap: var(--nds-space-3); width: 100%; min-height: 44px; padding: 0 var(--nds-space-3); border: 0; border-radius: var(--nds-radius-sm); background: transparent; color: var(--nds-text); font-size: 14px; font-weight: 500; text-align: left; cursor: pointer; }
.nds-menu__list [role^="menuitem"] .nds-icon { color: var(--nds-text-muted); }
.nds-menu__list [role^="menuitem"] .nds-kbd { margin-left: auto; }
.nds-menu__list [role^="menuitem"]:hover, .nds-menu__list [role^="menuitem"]:focus-visible { background: color-mix(in srgb, var(--nds-text) 7%, transparent); outline: none; }
.nds-menu__list .is-danger, .nds-menu__list .is-danger .nds-icon { color: var(--nds-danger-text); }
.nds-menu__list hr { margin: var(--nds-space-1) 0; border-top-color: var(--nds-border-subtle); }
```

## Popover
<!-- meta: group="Overlays" height=280 -->
Rich, non-modal content anchored to a trigger: a map pin's summary, a colour picker, help with a link. Uses the native `popover` attribute: light dismiss, Escape, and top-layer placement come free.

**Consumer provides**: a button with `popovertarget="<id>"` and `<div popover id class="nds-popover">`. Keep it under 320px wide; put a heading first.

```html preview
<div class="nds-row" style="align-items: flex-start; --nds-gap: 32px;">
  <button class="nds-btn nds-btn--secondary" popovertarget="pop-demo"><i data-nds-icon="help"></i>What is an anchor?</button>
  <div class="nds-popover nds-popover--static">
    <p class="nds-label">What is an anchor?</p>
    <p class="nds-body-sm nds-text-muted">A saved point in the real world. Content placed on it stays there for everyone who visits.</p>
    <a href="#" class="nds-link nds-link--standalone">Anchor guide<i data-nds-icon="arrow-right" class="nds-icon--sm"></i></a>
  </div>
</div>
<div popover id="pop-demo" class="nds-popover">
  <p class="nds-label">What is an anchor?</p>
  <p class="nds-body-sm nds-text-muted">A saved point in the real world. Content placed on it stays there for everyone who visits.</p>
</div>
```

```css
.nds-popover { width: max-content; max-width: 320px; margin: 0; padding: var(--nds-space-4); display: flex; flex-direction: column; gap: var(--nds-space-2); background: var(--nds-surface-raised); color: var(--nds-text); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-md); box-shadow: var(--nds-shadow-2); }
.nds-popover[popover] { inset: auto; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); }
.nds-popover[popover]:not(:popover-open) { display: none; }
.nds-popover:popover-open { animation: nds-scale-in var(--nds-duration-quick) var(--nds-ease-enter); }
.nds-popover--static { position: static; }
```
