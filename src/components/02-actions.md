# Actions

## Button
<!-- meta: group="Actions" height=300 -->
Starts an action. One primary button per view; the accent button (`--sun`) is reserved for the single moment that matters most (start the walk, place the anchor).

**Variants**
- `nds-btn--primary`: the main action, in the primary fill.
- `nds-btn--secondary`: a framed alternative, drawn in `nds-border-strong`.
- `nds-btn--ghost`: low emphasis, toolbars, "Cancel".
- `nds-btn--sun`: the accent fill. At most one per screen, never next to a primary.
- `nds-btn--danger`: destroys data. Always confirm, and name the object: "Delete story".

**Sizes**: `--sm` 32px (pointer only), default 40px, `--lg` 48px (touch), `--xl` 56px (field and Bright sun). Add `nds-btn--block` for full width on phones.

**States**: hover, pressed, focus ring, disabled (`disabled` attribute, never only a class), loading (`aria-busy="true"` swaps the label for a spinner and keeps the width).

**Content**: verb first, sentence case, two or three words: "Save draft", "Start walk". No full stops. Icons lead for direction-free actions and trail for "next" movement.

**Consumer provides**: a `<button>` (or `<a>` for navigation) with classes, a label, optional `<i data-nds-icon>`, and `data-nds-haptic="confirm"` where a press commits something.

```html preview
<div class="nds-row">
  <button class="nds-btn nds-btn--primary" data-nds-haptic="tap"><i data-nds-icon="plus"></i>New story</button>
  <button class="nds-btn nds-btn--secondary">Preview</button>
  <button class="nds-btn nds-btn--ghost">Cancel</button>
  <button class="nds-btn nds-btn--danger"><i data-nds-icon="trash"></i>Delete</button>
</div>
<div class="nds-row">
  <button class="nds-btn nds-btn--sun nds-btn--lg" data-nds-haptic="confirm">Start walk<i data-nds-icon="arrow-right"></i></button>
  <button class="nds-btn nds-btn--primary nds-btn--lg" aria-busy="true">Saving</button>
  <button class="nds-btn nds-btn--primary" disabled>Publish</button>
</div>
<div class="nds-row">
  <button class="nds-btn nds-btn--primary nds-btn--sm">Small</button>
  <button class="nds-btn nds-btn--primary">Medium</button>
  <button class="nds-btn nds-btn--primary nds-btn--lg">Large</button>
  <button class="nds-btn nds-btn--primary nds-btn--xl">Field</button>
</div>
```

```css
.nds-btn { width: fit-content;
  --_h: var(--nds-size-control-md); --_px: var(--nds-space-5);
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: var(--nds-space-2);
  min-height: var(--_h); padding: 0 var(--_px); min-width: var(--_h);
  border: var(--nds-border-control) solid transparent; border-radius: var(--nds-radius-md);
  font-family: var(--font-sans); font-size: 14px; line-height: 20px; font-weight: 600; letter-spacing: 0.01em;
  text-decoration: none; white-space: nowrap; cursor: pointer; user-select: none;
  background: transparent; color: var(--nds-text);
  transition: background-color var(--nds-duration-fast) var(--nds-ease-standard), border-color var(--nds-duration-fast) var(--nds-ease-standard), transform var(--nds-duration-fast) var(--nds-ease-standard), box-shadow var(--nds-duration-fast) var(--nds-ease-standard);
}
.nds-btn::after { content: ""; position: absolute; inset: 50% auto auto 50%; width: var(--nds-size-touch); height: var(--nds-size-touch); transform: translate(-50%, -50%); min-width: 100%; min-height: 100%; }
.nds-btn .nds-icon { --nds-icon-size: var(--nds-icon-md); }
.nds-btn:active:not(:disabled) { transform: translateY(1px); }
.nds-btn--primary { background: var(--nds-primary); color: var(--nds-on-primary); }
.nds-btn--primary:hover { background: var(--nds-primary-hover); }
.nds-btn--primary:active { background: var(--nds-primary-active); }
.nds-btn--secondary { border-color: var(--nds-border-strong); color: var(--nds-text); background: var(--nds-surface); }
.nds-btn--secondary:hover { background: var(--nds-bg-subtle); }
.nds-btn--secondary:active { box-shadow: inset 0 2px 0 var(--nds-border-subtle); }
.nds-btn--ghost { color: var(--nds-text); }
.nds-btn--ghost:hover { background: color-mix(in srgb, var(--nds-text) 8%, transparent); }
.nds-btn--ghost:active { background: color-mix(in srgb, var(--nds-text) 14%, transparent); }
.nds-btn--sun { background: var(--nds-accent); color: var(--nds-on-accent); }
.nds-btn--sun:hover { background: var(--nds-accent-hover); }
.nds-btn--danger { background: var(--nds-danger); color: var(--nds-on-danger); }
.nds-btn--danger:hover { background: color-mix(in srgb, var(--nds-danger) 86%, var(--nds-text)); }
.nds-btn--sm { --_h: var(--nds-size-control-sm); --_px: var(--nds-space-3); font-size: 13px; }
.nds-btn--lg { --_h: var(--nds-size-control-lg); --_px: var(--nds-space-6); font-size: 16px; line-height: 24px; }
.nds-btn--xl { --_h: var(--nds-size-control-xl); --_px: var(--nds-space-8); font-size: 17px; line-height: 24px; }
.nds-btn--block { display: flex; width: 100%; }
.nds-btn:disabled, .nds-btn[aria-disabled="true"] { background: var(--nds-disabled-bg); color: var(--nds-text-disabled); border-color: transparent; cursor: not-allowed; transform: none; }
.nds-btn[aria-busy="true"] { color: transparent !important; pointer-events: none; }
.nds-btn[aria-busy="true"]::before { content: ""; position: absolute; width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--_spin, currentColor); border-right-color: transparent; animation: nds-spin 700ms linear infinite; }
.nds-btn--primary[aria-busy="true"]::before { --_spin: var(--nds-on-primary); }
.nds-btn--sun[aria-busy="true"]::before { --_spin: var(--nds-on-accent); }
[data-theme="bright"] .nds-btn--primary, [data-theme="bright"] .nds-btn--sun, [data-theme="bright"] .nds-btn--danger { box-shadow: 0 0 0 2px var(--nds-border-strong); }
```

## IconButton
<!-- meta: group="Actions" height=150 -->
An action shown as an icon alone, for toolbars, app bars and dense rows. The hit area is never smaller than 44px even when the visible button is 32px.

**Use**: only for actions people recognise without a word (close, search, more, back). Always set `aria-label`; add a tooltip on pointer devices.

**Variants**: default (ghost), `nds-icon-btn--filled` (primary fill), `nds-icon-btn--outline` (ink frame). Sizes `--sm` 32, default 40, `--lg` 48. Toggle buttons use `aria-pressed`.

```html preview
<div class="nds-row">
  <button class="nds-icon-btn" aria-label="Back"><i data-nds-icon="arrow-left"></i></button>
  <button class="nds-icon-btn" aria-label="Search"><i data-nds-icon="search"></i></button>
  <button class="nds-icon-btn" aria-label="Bookmark" aria-pressed="true" data-nds-toggle><i data-nds-icon="bookmark"></i></button>
  <button class="nds-icon-btn nds-icon-btn--outline" aria-label="Recenter"><i data-nds-icon="recenter"></i></button>
  <button class="nds-icon-btn nds-icon-btn--filled nds-icon-btn--lg" aria-label="Add anchor" data-nds-haptic="confirm"><i data-nds-icon="plus"></i></button>
  <button class="nds-icon-btn nds-icon-btn--sm" aria-label="More options"><i data-nds-icon="more-horizontal"></i></button>
  <button class="nds-icon-btn" aria-label="Close" disabled><i data-nds-icon="close"></i></button>
</div>
```

```css
.nds-icon-btn {
  --_s: var(--nds-size-control-md);
  position: relative; display: inline-grid; place-items: center; width: var(--_s); height: var(--_s); padding: 0;
  border: var(--nds-border-control) solid transparent; border-radius: var(--nds-radius-md);
  background: transparent; color: var(--nds-text); cursor: pointer;
  transition: background-color var(--nds-duration-fast) var(--nds-ease-standard), color var(--nds-duration-fast);
}
.nds-icon-btn::after { content: ""; position: absolute; width: max(100%, var(--nds-size-touch)); height: max(100%, var(--nds-size-touch)); }
.nds-icon-btn:hover { background: color-mix(in srgb, var(--nds-text) 8%, transparent); }
.nds-icon-btn:active { background: color-mix(in srgb, var(--nds-text) 14%, transparent); }
.nds-icon-btn[aria-pressed="true"] { background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); }
.nds-icon-btn--outline { border-color: var(--nds-border-strong); }
.nds-icon-btn--filled { background: var(--nds-primary); color: var(--nds-on-primary); }
.nds-icon-btn--filled:hover { background: var(--nds-primary-hover); }
.nds-icon-btn--sm { --_s: var(--nds-size-control-sm); }
.nds-icon-btn--lg { --_s: var(--nds-size-control-lg); }
.nds-icon-btn--lg .nds-icon { --nds-icon-size: var(--nds-icon-lg); }
.nds-icon-btn:disabled { color: var(--nds-text-disabled); background: transparent; cursor: not-allowed; }
```

## Link
<!-- meta: group="Actions" height=150 -->
Moves to another place. Links are always underlined inside text; standalone links may drop the underline only when they carry an arrow icon.

**Use**: inline in sentences, "View all" at the end of a list, external references (add the external icon and `rel="noopener noreferrer"`, and wrap the last word with the icon in `.nds-nowrap` so the icon never starts a line alone).

**Content**: name the destination, not the gesture. "Read the field report", never "Click here".

```html preview
<p class="nds-body nds-measure">Anchors were placed using the <a href="#" class="nds-link">courtyard survey method</a> described in the <a href="#" class="nds-link" target="_blank" rel="noopener noreferrer">field <span class="nds-nowrap">report<i data-nds-icon="external" class="nds-icon--sm"></i></span></a>.</p>
<a href="#" class="nds-link nds-link--standalone">View all chapters<i data-nds-icon="arrow-right" class="nds-icon--sm"></i></a>
```

```css
.nds-link { color: var(--nds-link); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.18em; border-radius: var(--nds-radius-xs); }
.nds-link:hover { text-decoration-thickness: 2px; }
.nds-link .nds-icon { margin-left: 0.15em; vertical-align: -0.12em; }
.nds-nowrap { white-space: nowrap; }
.nds-link--standalone { display: inline-flex; align-items: center; gap: var(--nds-space-1); font-weight: 600; font-size: 14px; line-height: 20px; text-decoration: none; }
.nds-link--standalone:hover { text-decoration: underline; }
```
