# Selection and labels

## Chip
<!-- meta: group="Selection" height=200 -->
Compact choices and filters. Filter chips toggle (`aria-pressed`), input chips show a chosen value with a remove button, and assist chips start a small action.

**Use**: filters above a list or map; chosen tags in a form. A row scrolls horizontally on phones rather than wrapping to three lines.

**Consumer provides**: `<button class="nds-chip" aria-pressed="false" data-nds-toggle>` for filters; `<span class="nds-chip nds-chip--input">` with a remove `<button aria-label="Remove …">` for values.

```html preview
<div class="nds-row" role="group" aria-label="Filter stories">
  <button class="nds-chip" aria-pressed="true" data-nds-toggle data-nds-haptic="select"><i data-nds-icon="check" class="nds-icon--sm"></i>Near me</button>
  <button class="nds-chip" aria-pressed="false" data-nds-toggle data-nds-haptic="select">History</button>
  <button class="nds-chip" aria-pressed="false" data-nds-toggle data-nds-haptic="select">Architecture</button>
  <button class="nds-chip" aria-pressed="false" data-nds-toggle data-nds-haptic="select">Under 15 min</button>
</div>
<div class="nds-row">
  <span class="nds-chip nds-chip--input">Patan<button aria-label="Remove Patan"><i data-nds-icon="close" class="nds-icon--sm"></i></button></span>
  <span class="nds-chip nds-chip--input">Bhaktapur<button aria-label="Remove Bhaktapur"><i data-nds-icon="close" class="nds-icon--sm"></i></button></span>
  <button class="nds-chip nds-chip--assist"><i data-nds-icon="route" class="nds-icon--sm"></i>Plan route</button>
</div>
```

```css
.nds-chip { display: inline-flex; align-items: center; gap: var(--nds-space-1); min-height: var(--nds-size-control-sm); padding: 0 var(--nds-space-3); border-radius: var(--nds-radius-sm); border: var(--nds-border-hairline) solid var(--nds-border); background: var(--nds-surface); color: var(--nds-text); font-size: 13px; line-height: 18px; font-weight: 600; cursor: pointer; white-space: nowrap; transition: background-color var(--nds-duration-fast), border-color var(--nds-duration-fast); }
/* A 44px hit area round every chip that acts, and round the remove button. */
button.nds-chip, .nds-chip--input > button { position: relative; }
button.nds-chip::after, .nds-chip--input > button::after { content: ""; position: absolute; left: 50%; top: 50%; width: max(100%, 44px); height: max(100%, 44px); transform: translate(-50%, -50%); }
.nds-chip:hover { border-color: var(--nds-border-strong); }
.nds-chip[aria-pressed="true"] { background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); border-color: var(--nds-primary); }
.nds-chip[aria-pressed="false"] > .nds-icon:first-child { display: none; }
.nds-chip--input { cursor: default; padding-right: var(--nds-space-1); background: var(--nds-bg-subtle); }
.nds-chip--input button { display: grid; place-items: center; width: 24px; height: 24px; border: 0; border-radius: var(--nds-radius-xs); background: transparent; color: var(--nds-text-muted); cursor: pointer; }
.nds-chip--input button:hover { background: color-mix(in srgb, var(--nds-text) 10%, transparent); color: var(--nds-text); }
.nds-chip--assist { border-style: dashed; }
```

## Badge
<!-- meta: group="Selection" height=190 -->
A short status or count attached to something else. Status badges always pair colour with a word, so they read in greyscale and for people with colour-vision differences.

**Tones**: neutral, `--success`, `--warning`, `--danger`, `--info`, `--primary`, and `--sun` (the accent) for "Live" or "New" (one per screen). Add `--solid` for strong emphasis. The dot badge (`nds-badge--dot`) marks unread items on icons.

```html preview
<div class="nds-row">
  <span class="nds-badge">Draft</span>
  <span class="nds-badge nds-badge--primary">Published</span>
  <span class="nds-badge nds-badge--success"><i data-nds-icon="success" class="nds-icon--xs"></i>Anchored</span>
  <span class="nds-badge nds-badge--warning"><i data-nds-icon="warning" class="nds-icon--xs"></i>Weak GPS</span>
  <span class="nds-badge nds-badge--danger"><i data-nds-icon="error" class="nds-icon--xs"></i>Failed</span>
  <span class="nds-badge nds-badge--info">Beta</span>
</div>
<div class="nds-row">
  <span class="nds-badge nds-badge--sun nds-badge--solid">Live</span>
  <span class="nds-badge nds-badge--primary nds-badge--solid">12 stories</span>
  <span class="nds-badge-anchor"><button class="nds-icon-btn" aria-label="Notifications, 3 unread"><i data-nds-icon="bell"></i></button><span class="nds-badge nds-badge--sun nds-badge--solid nds-badge--count">3</span></span>
  <span class="nds-badge-anchor"><button class="nds-icon-btn" aria-label="Messages, unread"><i data-nds-icon="chat"></i></button><span class="nds-badge--dot"></span></span>
</div>
```

```css
.nds-badge { display: inline-flex; align-items: center; gap: 4px; min-height: 22px; padding: 0 8px; border-radius: var(--nds-radius-sm); font-size: 12px; line-height: 16px; font-weight: 600; letter-spacing: 0.01em; white-space: nowrap; background: var(--nds-bg-subtle); color: var(--nds-text); border: var(--nds-border-hairline) solid var(--nds-border-subtle); }
.nds-icon--xs { --nds-icon-size: var(--nds-icon-xs); }
.nds-badge--primary { background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); border-color: transparent; }
.nds-badge--success { background: var(--nds-success-subtle); color: var(--nds-success-text); border-color: transparent; }
.nds-badge--warning { background: var(--nds-warning-subtle); color: var(--nds-warning-text); border-color: transparent; }
.nds-badge--danger { background: var(--nds-danger-subtle); color: var(--nds-danger-text); border-color: transparent; }
.nds-badge--info { background: var(--nds-info-subtle); color: var(--nds-info-text); border-color: transparent; }
.nds-badge--sun { background: var(--nds-accent-subtle); color: var(--nds-on-accent-subtle); border-color: transparent; }
.nds-badge--solid.nds-badge--primary { background: var(--nds-primary); color: var(--nds-on-primary); }
.nds-badge--solid.nds-badge--sun { background: var(--nds-accent); color: var(--nds-on-accent); }
.nds-badge-anchor { position: relative; display: inline-flex; }
.nds-badge--count { position: absolute; top: 0; right: 0; transform: translate(30%, -20%); min-width: 20px; min-height: 20px; padding: 0 5px; justify-content: center; border-radius: var(--nds-radius-full); box-shadow: 0 0 0 2px var(--nds-bg); }
.nds-badge--dot { position: absolute; top: 8px; right: 8px; width: 10px; height: 10px; border-radius: 50%; background: var(--nds-accent); box-shadow: 0 0 0 2px var(--nds-bg); }
```

## Avatar
<!-- meta: group="Selection" height=170 -->
A person or team: photo, or initials on a tinted ground when there is no photo. Groups overlap and end with a count.

**Consumer provides**: `<span class="nds-avatar">` with an `<img alt>` or initials text, `role="img"` and `aria-label` (add ", online" to the name when it shows presence); size modifiers `--xs` 24, `--sm` 32, default 40, `--lg` 56, `--xl` 80. Presence uses `.nds-avatar__status`.

```html preview
<div class="nds-row" style="--nds-gap: 16px;">
  <span class="nds-avatar nds-avatar--xl" role="img" aria-label="Nirmal Adhikari">NA</span>
  <span class="nds-avatar nds-avatar--lg nds-avatar--alt" role="img" aria-label="Sita Rai, online">SR<span class="nds-avatar__status"></span></span>
  <span class="nds-avatar" role="img" aria-label="Kenji Mori">KM</span>
  <span class="nds-avatar nds-avatar--sm nds-avatar--alt" role="img" aria-label="Field team">FT</span>
  <span class="nds-avatar nds-avatar--xs" role="img" aria-label="Ana Lima">AL</span>
  <span class="nds-avatar-group" role="img" aria-label="5 collaborators">
    <span class="nds-avatar nds-avatar--sm">NA</span><span class="nds-avatar nds-avatar--sm nds-avatar--alt">SR</span><span class="nds-avatar nds-avatar--sm">KM</span><span class="nds-avatar nds-avatar--sm nds-avatar--more">+2</span>
  </span>
</div>
```

```css
.nds-avatar { --_s: var(--nds-size-avatar-md); position: relative; display: inline-grid; place-items: center; flex: none; width: var(--_s); height: var(--_s); border-radius: var(--nds-radius-full); background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); font-weight: 700; font-size: calc(var(--_s) * 0.38); letter-spacing: 0.02em; overflow: visible; user-select: none; }
.nds-avatar img { width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
.nds-avatar--alt { background: var(--nds-accent-subtle); color: var(--nds-on-accent-subtle); }
.nds-avatar--more { background: var(--nds-bg-subtle); color: var(--nds-text); }
.nds-avatar--xs { --_s: var(--nds-size-avatar-xs); }
.nds-avatar--sm { --_s: var(--nds-size-avatar-sm); }
.nds-avatar--lg { --_s: var(--nds-size-avatar-lg); }
.nds-avatar--xl { --_s: var(--nds-size-avatar-xl); }
.nds-avatar__status { position: absolute; right: 0; bottom: 0; width: 28%; height: 28%; min-width: 10px; min-height: 10px; border-radius: 50%; background: var(--nds-success); box-shadow: 0 0 0 2px var(--nds-bg); }
.nds-avatar-group { display: inline-flex; }
.nds-avatar-group .nds-avatar { box-shadow: 0 0 0 2px var(--nds-bg); }
.nds-avatar-group .nds-avatar + .nds-avatar { margin-left: -8px; }
```
