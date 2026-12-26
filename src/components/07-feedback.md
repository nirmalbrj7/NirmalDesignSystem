# Feedback

## Banner
<!-- meta: group="Feedback" height=420 -->
A message about the whole page or a section that stays until the situation changes or the person dismisses it. Every tone has an icon and a title word, so colour is never the only signal.

**Tones**: info, success, warning, danger. Use `role="status"` for info and success, `role="alert"` only for errors that block work.

**Content**: a short title that names the situation, one sentence on what to do, and at most one action. "Weak GPS. Step into the open or switch to image anchors."

```html preview
<div class="nds-banner nds-banner--info" role="status"><i data-nds-icon="info"></i><div class="nds-banner__body"><p class="nds-banner__title">New chapter available</p><p>Walk to Carvers' lane to unlock it.</p></div><button class="nds-icon-btn nds-icon-btn--sm" aria-label="Dismiss"><i data-nds-icon="close"></i></button></div>
<div class="nds-banner nds-banner--success" role="status"><i data-nds-icon="success"></i><div class="nds-banner__body"><p class="nds-banner__title">Anchor locked</p><p>It will appear here for everyone on this walk.</p></div></div>
<div class="nds-banner nds-banner--warning" role="status"><i data-nds-icon="warning"></i><div class="nds-banner__body"><p class="nds-banner__title">Weak GPS</p><p>Step into the open, or switch to image anchors.</p></div><button class="nds-btn nds-btn--secondary nds-btn--sm">Switch</button></div>
<div class="nds-banner nds-banner--danger" role="alert"><i data-nds-icon="error"></i><div class="nds-banner__body"><p class="nds-banner__title">Upload failed</p><p>3 recordings were not saved. They are kept on this device.</p></div><button class="nds-btn nds-btn--secondary nds-btn--sm">Retry</button></div>
```

```css
.nds-banner { display: flex; align-items: flex-start; gap: var(--nds-space-3); padding: var(--nds-space-3) var(--nds-space-4); border-radius: var(--nds-radius-md); border: var(--nds-border-hairline) solid transparent; font-size: 14px; line-height: 22px; }
.nds-banner > .nds-icon { margin-top: 1px; }
.nds-banner__body { flex: 1; min-width: 0; }
.nds-banner__title { font-weight: 700; font-size: 15px; }
.nds-banner > .nds-btn, .nds-banner > .nds-icon-btn { flex: none; align-self: center; }
.nds-banner--info { background: var(--nds-info-subtle); color: var(--nds-info-text); }
.nds-banner--success { background: var(--nds-success-subtle); color: var(--nds-success-text); }
.nds-banner--warning { background: var(--nds-warning-subtle); color: var(--nds-warning-text); }
.nds-banner--danger { background: var(--nds-danger-subtle); color: var(--nds-danger-text); }
.nds-banner .nds-icon-btn { color: inherit; }
[data-theme="bright"] .nds-banner { border: 2px solid currentColor; }
```

## Toast
<!-- meta: group="Feedback" height=260 -->
A brief confirmation that appears, waits about five seconds, and leaves. Use for results of the person's own actions. Never for errors that need a decision (use a dialog or banner).

**Behaviour**: stacks bottom-centre on phones, bottom-right on wide screens; pauses while hovered or focused; one action at most ("Undo"); announced politely through a live region; success toasts end with the accent pulse and `nds-haptic-success`.

**Consumer provides**: call `NDS.toast({ title, body, tone, action })`, or a button with `data-nds-toast='{"title":"Saved"}'`.

```html preview
<div class="nds-row">
  <button class="nds-btn nds-btn--secondary" data-nds-toast='{"title":"Story saved","body":"Draft synced to Studio.","tone":"success","action":"Undo"}'>Show success toast</button>
  <button class="nds-btn nds-btn--ghost" data-nds-toast='{"title":"Copied link","tone":"neutral"}'>Show neutral toast</button>
</div>
<div class="nds-toast nds-toast--success nds-toast--static" role="status"><span class="nds-toast__sun"></span><div class="nds-toast__body"><p class="nds-toast__title">Anchor placed</p><p>Visible to your team now.</p></div><button class="nds-toast__action">Undo</button></div>
```

```css
.nds-toast-region { position: fixed; z-index: var(--nds-z-toast); inset: auto var(--nds-space-4) calc(var(--nds-space-4) + env(safe-area-inset-bottom, 0)) var(--nds-space-4); display: flex; flex-direction: column; align-items: center; gap: var(--nds-space-2); pointer-events: none; }
@media (min-width: 768px) { .nds-toast-region { left: auto; align-items: flex-end; } }
.nds-toast { pointer-events: auto; display: flex; align-items: center; gap: var(--nds-space-3); width: min(420px, 100%); padding: var(--nds-space-3) var(--nds-space-3) var(--nds-space-3) var(--nds-space-4); border-radius: var(--nds-radius-md); background: var(--nds-surface-inverse); color: var(--nds-text-inverse); box-shadow: var(--nds-shadow-3); font-size: 14px; line-height: 20px; animation: nds-rise var(--nds-duration-base) var(--nds-ease-enter); }
.nds-toast.is-leaving { animation: nds-sink var(--nds-duration-quick) var(--nds-ease-exit) forwards; }
.nds-toast__body { flex: 1; min-width: 0; }
.nds-toast__title { font-weight: 700; }
.nds-toast__sun { flex: none; width: 12px; height: 12px; border-radius: 50%; background: var(--nds-accent); }
.nds-toast--success .nds-toast__sun { animation: nds-sun-pulse var(--nds-duration-slow) var(--nds-ease-pulse) var(--nds-duration-base) 1; }
.nds-toast--neutral .nds-toast__sun { display: none; }
.nds-toast__action { flex: none; min-height: 36px; padding: 0 var(--nds-space-3); border: 0; border-radius: var(--nds-radius-sm); background: transparent; color: var(--nds-text-inverse); font-weight: 700; text-decoration: underline; text-underline-offset: 0.2em; cursor: pointer; }
.nds-toast__action:hover { background: color-mix(in srgb, var(--nds-text-inverse) 14%, transparent); }
.nds-toast--static { animation: none; }
```

## ProgressBar
<!-- meta: group="Feedback" height=230 -->
Shows how far a task has come when the total is known (uploads, downloads of offline maps, a walk's chapters). Indeterminate only when the wait is short and unknown.

**Consumer provides**: `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, a label, and `--nds-value` as a percentage. Add `nds-progress--segmented` with `--nds-steps` for chapter progress.

```html preview
<div class="nds-stack" style="max-width: 480px;">
  <div class="nds-field"><div class="nds-spread"><span class="nds-label" id="pb1">Offline map, Patan</span><span class="nds-caption nds-tabular">72%</span></div><div class="nds-progress" role="progressbar" aria-labelledby="pb1" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" style="--nds-value: 72%"></div></div>
  <div class="nds-field"><div class="nds-spread"><span class="nds-label" id="pb2">Chapters</span><span class="nds-caption">3 of 6</span></div><div class="nds-progress nds-progress--segmented" role="progressbar" aria-labelledby="pb2" aria-valuenow="3" aria-valuemin="0" aria-valuemax="6" style="--nds-value: 50%; --nds-steps: 6"></div></div>
  <div class="nds-field"><span class="nds-label" id="pb3">Finding surfaces</span><div class="nds-progress nds-progress--indeterminate" role="progressbar" aria-labelledby="pb3"></div></div>
</div>
```

```css
.nds-progress { position: relative; height: 8px; border-radius: var(--nds-radius-xs); background: var(--nds-surface-sunken); box-shadow: inset 0 0 0 1px var(--nds-border-subtle); overflow: hidden; }
.nds-progress::before { content: ""; position: absolute; inset: 0 auto 0 0; width: var(--nds-value, 0%); background: var(--nds-primary); border-radius: inherit; transition: width var(--nds-duration-base) var(--nds-ease-standard); }
.nds-progress--inline { display: block; height: 4px; width: 100%; }
.nds-progress--segmented { background: repeating-linear-gradient(to right, transparent 0 calc(100% / var(--nds-steps) - 3px), var(--nds-bg) calc(100% / var(--nds-steps) - 3px) calc(100% / var(--nds-steps))), var(--nds-surface-sunken); }
.nds-progress--segmented::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(to right, transparent 0 calc(100% / var(--nds-steps) - 3px), var(--nds-bg) calc(100% / var(--nds-steps) - 3px) calc(100% / var(--nds-steps))); }
.nds-progress--indeterminate::before { width: 40%; animation: nds-indeterminate 1.4s var(--nds-ease-standard) infinite; }
```

## Spinner
<!-- meta: group="Feedback" height=140 -->
A short wait of unknown length, one to five seconds, inside a control or a small region. For longer waits show a progress bar or skeleton and say what is happening.

```html preview
<div class="nds-row" style="--nds-gap: 24px;">
  <span class="nds-spinner nds-spinner--sm" role="status" aria-label="Loading"></span>
  <span class="nds-spinner" role="status" aria-label="Loading"></span>
  <span class="nds-spinner nds-spinner--lg" role="status" aria-label="Loading"></span>
  <span class="nds-row" style="--nds-gap: 8px;"><span class="nds-spinner nds-spinner--sm" aria-hidden="true"></span><span class="nds-body-sm nds-text-muted">Syncing 4 recordings</span></span>
</div>
```

```css
.nds-spinner { --_s: 24px; display: inline-block; width: var(--_s); height: var(--_s); border-radius: 50%; border: 3px solid var(--nds-surface-sunken); border-top-color: var(--nds-primary); animation: nds-spin 800ms linear infinite; flex: none; }
.nds-spinner--sm { --_s: 16px; border-width: 2px; }
.nds-spinner--lg { --_s: 40px; border-width: 4px; }
@media (prefers-reduced-motion: reduce) { .nds-spinner { animation: nds-spin 2s linear infinite !important; animation-duration: 2s !important; } }
```

## Skeleton
<!-- meta: group="Feedback" height=230 -->
A placeholder shaped like the content that is loading, used for waits over 300ms on known layouts. A slow shimmer that stops under reduced motion.

```html preview
<div class="nds-card" style="max-width: 360px;" role="status" aria-busy="true" aria-label="Loading story">
  <div class="nds-skeleton" style="height: 96px; border-radius: 0;"></div>
  <div class="nds-card__body">
    <div class="nds-skeleton" style="width: 30%; height: 12px;"></div>
    <div class="nds-skeleton" style="width: 80%; height: 20px;"></div>
    <div class="nds-skeleton" style="width: 95%; height: 14px;"></div>
    <div class="nds-skeleton" style="width: 60%; height: 14px;"></div>
  </div>
</div>
```

```css
.nds-skeleton { display: block; height: 16px; border-radius: var(--nds-radius-xs); background: linear-gradient(90deg, var(--nds-surface-sunken) 30%, var(--nds-bg-subtle) 50%, var(--nds-surface-sunken) 70%); background-size: 300% 100%; animation: nds-shimmer 1.6s linear infinite; }
```

## Tooltip
<!-- meta: group="Feedback" height=180 -->
A short label that names an icon-only control or explains a term, shown on hover and keyboard focus. Never put essential information or interactive content in a tooltip. Touch-only users cannot rely on hover; provide an accessible name or visible label and keep essential instructions outside the tooltip.

**Consumer provides**: a wrapper `.nds-tooltip` around the trigger and a `role="tooltip"` element with an id that the trigger references through `aria-describedby`. Browsers with scoped CSS anchor positioning keep the bubble within the viewport and can place it below the trigger if space above is insufficient. Older browsers retain centered-above placement with wrapping text; allow sufficient room around triggers. The plain CSS tooltip is passive (not hoverable or Escape-dismissible); use a disclosure for information that needs persistent access.

```html preview
<div class="nds-row" style="--nds-gap: 40px; padding-top: 44px;">
  <span class="nds-tooltip"><button class="nds-icon-btn nds-icon-btn--outline" aria-label="Recenter" aria-describedby="tt1"><i data-nds-icon="recenter"></i></button><span role="tooltip" id="tt1">Recenter on you</span></span>
  <span class="nds-tooltip nds-tooltip--open"><button class="nds-icon-btn nds-icon-btn--outline" aria-label="Distance" aria-describedby="tt2"><i data-nds-icon="distance"></i></button><span role="tooltip" id="tt2">Measure distance</span></span>
  <p class="nds-body-sm">Median error is <span class="nds-tooltip"><abbr tabindex="0" aria-describedby="tt3" class="nds-term">0.8 m</abbr><span role="tooltip" id="tt3">Half of anchors were within 0.8 m of the surveyed point.</span></span></p>
</div>
```

```css
.nds-tooltip { position: relative; display: inline-flex; }
.nds-tooltip > [role="tooltip"] { position: absolute; bottom: calc(100% + 8px); left: 50%; z-index: var(--nds-z-tooltip); width: max-content; max-width: min(240px, calc(100vw - 16px)); overflow-wrap: anywhere; padding: 6px 10px; border-radius: var(--nds-radius-sm); background: var(--nds-surface-inverse); color: var(--nds-text-inverse); font-size: 13px; line-height: 18px; font-weight: 500; text-align: center; pointer-events: none; opacity: 0; transform: translate(-50%, 4px); transition: opacity var(--nds-duration-quick) var(--nds-ease-standard), transform var(--nds-duration-quick) var(--nds-ease-standard); }
.nds-tooltip:hover > [role="tooltip"], .nds-tooltip:focus-within > [role="tooltip"], .nds-tooltip--open > [role="tooltip"] { opacity: 1; transform: translate(-50%, 0); transition-delay: 300ms; }
.nds-tooltip--open > [role="tooltip"] { transition-delay: 0ms; }
/* Progressive enhancement: a scoped name keeps neighboring tooltips independent.
   Anchor-center safely shifts near the inline viewport edges; flip the block side near the top. */
@supports (anchor-scope: --nds-tooltip-anchor) and (position-area: top span-all) and (position-try-fallbacks: flip-block) {
  .nds-tooltip { anchor-name: --nds-tooltip-anchor; anchor-scope: --nds-tooltip-anchor; }
  .nds-tooltip > [role="tooltip"] { position: fixed; inset: auto; position-anchor: --nds-tooltip-anchor; position-area: top span-all; justify-self: anchor-center; position-try-fallbacks: flip-block; position-visibility: anchors-visible; margin: 8px; transform: translateY(4px); }
  .nds-tooltip:hover > [role="tooltip"], .nds-tooltip:focus-within > [role="tooltip"], .nds-tooltip--open > [role="tooltip"] { transform: translateY(0); }
}
@media (forced-colors: active) { .nds-tooltip > [role="tooltip"] { outline: 1px solid CanvasText; } }
@media (prefers-reduced-motion: reduce) { .nds-tooltip > [role="tooltip"], .nds-tooltip:hover > [role="tooltip"], .nds-tooltip:focus-within > [role="tooltip"], .nds-tooltip--open > [role="tooltip"] { transition: none; } }
.nds-term { text-decoration: underline dotted; text-underline-offset: 0.2em; cursor: help; }
```
