# Spatial and mixed reality

## SpatialWindow
<!-- meta: group="Spatial" height=420 -->
A floating panel in a headset or an AR scene: glass material, a 16px radius, a grab bar below, and content laid out exactly like a 2D card so the same components work in both worlds.

**Placement**: open windows at `nds-spatial-default` (1.25 m), centred slightly below eye level, inside the comfortable field (`nds-spatial-fov-comfort`). Never place text farther than `nds-spatial-far` (3 m). Keep windows world-locked; only toasts and the reticle follow the head.

**Legibility**: body text at least `nds-spatial-text-angle` (1 degree of cap height) and targets at least `nds-spatial-target-angle` (2 degrees). In bright outdoor passthrough, switch the window to Bright mode: the glass turns opaque.

**Consumer provides**: `.nds-spatial-window` with optional `.nds-spatial-window__bar` (the grab handle), and any Nirmal components inside. In WebXR use it in a DOM overlay or render the same markup to a texture.

```html preview
<div class="nds-spatial-scene">
  <div class="nds-spatial-window" role="region" aria-label="Chapter 3">
    <div class="nds-spatial-window__head"><span class="nds-overline nds-text-muted">Chapter 03 · 4 min</span><button class="nds-icon-btn nds-icon-btn--sm" aria-label="Close window"><i data-nds-icon="close"></i></button></div>
    <h3 class="nds-h3">Carvers' lane</h3>
    <p class="nds-body nds-text-muted">Look up at the window struts. Each one was carved by a different family.</p>
    <div class="nds-row"><button class="nds-btn nds-btn--primary nds-btn--lg"><i data-nds-icon="play"></i>Listen</button><button class="nds-btn nds-btn--secondary nds-btn--lg">Next beat</button></div>
  </div>
  <span class="nds-spatial-window__bar" aria-hidden="true"></span>
</div>
```

```css
.nds-spatial-scene { position: relative; display: flex; flex-direction: column; align-items: center; gap: var(--nds-space-3); padding: var(--nds-space-8) var(--nds-space-4); border-radius: var(--nds-radius-xl); background: radial-gradient(120% 90% at 50% 110%, var(--nds-primary-subtle), transparent 60%), linear-gradient(180deg, var(--nds-bg-subtle), var(--nds-bg)); overflow: hidden; }
.nds-spatial-window { width: min(520px, 100%); display: flex; flex-direction: column; gap: var(--nds-space-3); padding: var(--nds-space-6); border-radius: var(--nds-radius-xl); background: var(--nds-glass); -webkit-backdrop-filter: blur(var(--nds-blur-glass)) saturate(var(--nds-saturate-glass)); backdrop-filter: blur(var(--nds-blur-glass)) saturate(var(--nds-saturate-glass)); box-shadow: inset 0 0 0 1px var(--nds-glass-rim), var(--nds-shadow-4); color: var(--nds-text); animation: nds-scale-in var(--nds-duration-scenic) var(--nds-ease-enter); }
.nds-spatial-window__head { display: flex; align-items: center; justify-content: space-between; }
.nds-spatial-window__bar { display: block; width: 96px; height: 8px; border-radius: var(--nds-radius-full); background: var(--nds-glass); box-shadow: inset 0 0 0 1px var(--nds-glass-rim), var(--nds-shadow-1); }
[data-theme="bright"] .nds-spatial-window { border: 3px solid var(--nds-border-strong); }
```

## Ornament
<!-- meta: group="Spatial" height=230 -->
A toolbar that hangs off the edge of a spatial window, outside its content: playback, view switches, tools. It overlaps the window's bottom edge by half its height and never holds more than six controls.

```html preview
<div class="nds-spatial-scene" style="padding-bottom: var(--nds-space-10);">
  <div class="nds-spatial-window" style="min-height: 110px;"><p class="nds-label">Courtyard well · 3D model</p><p class="nds-body-sm nds-text-muted">Pinch and drag to turn it.</p></div>
  <div class="nds-ornament" role="toolbar" aria-label="Model tools">
    <button class="nds-icon-btn" aria-label="Rotate" aria-pressed="true" data-nds-toggle><i data-nds-icon="refresh"></i></button>
    <button class="nds-icon-btn" aria-label="Measure"><i data-nds-icon="distance"></i></button>
    <button class="nds-icon-btn" aria-label="Layers"><i data-nds-icon="layers"></i></button>
    <span class="nds-ornament__sep" aria-hidden="true"></span>
    <button class="nds-icon-btn" aria-label="Place in room"><i data-nds-icon="cube"></i></button>
  </div>
</div>
```

```css
.nds-ornament { display: inline-flex; align-items: center; gap: var(--nds-space-1); padding: var(--nds-space-1); margin-top: calc(var(--nds-space-8) * -1); border-radius: var(--nds-radius-full); background: var(--nds-glass); -webkit-backdrop-filter: blur(var(--nds-blur-glass)) saturate(var(--nds-saturate-glass)); backdrop-filter: blur(var(--nds-blur-glass)) saturate(var(--nds-saturate-glass)); box-shadow: inset 0 0 0 1px var(--nds-glass-rim), var(--nds-shadow-3); position: relative; z-index: 1; }
.nds-ornament .nds-icon-btn { --_s: var(--nds-size-control-lg); border-radius: var(--nds-radius-full); }
.nds-ornament__sep { width: 1px; height: 24px; background: var(--nds-border-subtle); margin: 0 var(--nds-space-1); }
[data-theme="bright"] .nds-ornament { border: 3px solid var(--nds-border-strong); }
```

## AnchorLabel
<!-- meta: group="Spatial" height=300 -->
A short label pinned to a place or object in the world, joined to its anchor by a leader line. It billboards to face the viewer, scales with distance to keep a constant angular size, and fades beyond `nds-spatial-far`.

**Content**: 24 characters at most (`nds-spatial-label-max`): a name and one fact. Detail opens in a window on select.

**States**: idle, gazed or hovered (raises, shows the secondary line), selected, locking (the ring pulse while the anchor resolves, with `nds-haptic-anchor`), lost (dashed leader, muted).

```html preview
<div class="nds-spatial-scene" style="min-height: 260px; justify-content: flex-end;">
  <div class="nds-row" style="--nds-gap: 48px; align-items: flex-end;">
    <div class="nds-anchor-label"><span class="nds-anchor-label__card"><b>Stone spout</b><span>6th century</span></span><span class="nds-anchor-label__leader"></span><span class="nds-anchor-label__dot"></span></div>
    <div class="nds-anchor-label is-locking"><span class="nds-anchor-label__card"><b>Courtyard well</b><span>Locking on…</span></span><span class="nds-anchor-label__leader"></span><span class="nds-anchor-label__dot"></span></div>
    <div class="nds-anchor-label is-lost"><span class="nds-anchor-label__card"><b>Carvers' lane</b><span>Move closer</span></span><span class="nds-anchor-label__leader"></span><span class="nds-anchor-label__dot"></span></div>
  </div>
</div>
```

```css
.nds-anchor-label { display: inline-flex; flex-direction: column; align-items: center; }
.nds-anchor-label__card { display: flex; flex-direction: column; align-items: center; max-width: 24ch; padding: 6px 12px; border-radius: var(--nds-radius-md); background: var(--nds-glass); -webkit-backdrop-filter: blur(var(--nds-blur-glass)); backdrop-filter: blur(var(--nds-blur-glass)); box-shadow: inset 0 0 0 1px var(--nds-glass-rim), var(--nds-shadow-2); text-align: center; font-size: 14px; line-height: 20px; }
.nds-anchor-label__card span { font-size: 12px; line-height: 16px; color: var(--nds-text-muted); }
.nds-anchor-label__leader { width: 2px; height: 56px; background: var(--nds-anchor); }
.nds-anchor-label__dot { position: relative; width: 14px; height: 14px; border-radius: 50%; background: var(--nds-anchor); box-shadow: 0 0 0 3px var(--nds-surface); }
.nds-anchor-label.is-locking .nds-anchor-label__dot::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; border: 2px solid var(--nds-anchor); animation: nds-anchor-ring 1.2s var(--nds-ease-enter) infinite; }
.nds-anchor-label.is-lost .nds-anchor-label__leader { background: repeating-linear-gradient(to bottom, var(--nds-text-muted) 0 4px, transparent 4px 8px); }
.nds-anchor-label.is-lost .nds-anchor-label__dot { background: var(--nds-text-muted); }
.nds-anchor-label.is-lost .nds-anchor-label__card { opacity: 0.8; }
[data-theme="bright"] .nds-anchor-label__card { border: 2px solid var(--nds-border-strong); }
```

## Reticle
<!-- meta: group="Spatial" height=200 -->
The gaze or pointer cursor in a headset or AR view. A ring that tightens over a target, fills during a dwell selection, and turns to the accent when an anchor locks.

**States**: idle (small ring), hover (ring grows around the target), dwell (an arc fills over 800ms; use only where hands are busy), confirmed (one accent pulse plus `nds-haptic-confirm`), blocked (ring breaks into a dashed line).

```html preview
<div class="nds-row" style="--nds-gap: 40px; justify-content: center; padding: 16px;">
  <figure class="nds-reticle-demo"><span class="nds-reticle"></span><figcaption class="nds-caption nds-text-muted">Idle</figcaption></figure>
  <figure class="nds-reticle-demo"><span class="nds-reticle is-hover"></span><figcaption class="nds-caption nds-text-muted">Hover</figcaption></figure>
  <figure class="nds-reticle-demo"><span class="nds-reticle is-dwell" style="--nds-value: 65%"></span><figcaption class="nds-caption nds-text-muted">Dwell 65%</figcaption></figure>
  <figure class="nds-reticle-demo"><span class="nds-reticle is-confirmed"></span><figcaption class="nds-caption nds-text-muted">Confirmed</figcaption></figure>
  <figure class="nds-reticle-demo"><span class="nds-reticle is-blocked"></span><figcaption class="nds-caption nds-text-muted">Blocked</figcaption></figure>
</div>
```

```css
.nds-reticle-demo { margin: 0; display: flex; flex-direction: column; align-items: center; gap: var(--nds-space-3); }
.nds-reticle { --_s: 20px; position: relative; display: grid; place-items: center; width: 56px; height: 56px; }
.nds-reticle::before { content: ""; width: var(--_s); height: var(--_s); border-radius: 50%; border: 3px solid var(--nds-text); box-shadow: 0 0 0 2px var(--nds-surface), inset 0 0 0 2px var(--nds-surface); transition: width var(--nds-duration-quick) var(--nds-ease-enter), height var(--nds-duration-quick) var(--nds-ease-enter); }
.nds-reticle.is-hover { --_s: 40px; }
.nds-reticle.is-dwell { --_s: 40px; }
.nds-reticle.is-dwell::after { content: ""; position: absolute; inset: 8px; border-radius: 50%; background: conic-gradient(var(--nds-primary) var(--nds-value, 0%), transparent 0); -webkit-mask: radial-gradient(circle, transparent 55%, #000 56%); mask: radial-gradient(circle, transparent 55%, #000 56%); }
.nds-reticle.is-confirmed::before { --_s: 24px; border-color: var(--nds-accent); background: var(--nds-accent); animation: nds-sun-pulse var(--nds-duration-slow) var(--nds-ease-pulse) infinite 1s; }
.nds-reticle.is-blocked::before { --_s: 32px; border-style: dashed; border-color: var(--nds-text-muted); }
```

## Waypoint
<!-- meta: group="Spatial" height=260 -->
A story point on the map and in AR: a numbered pin whose state shows whether the chapter is done, next, locked or live. The same component draws on 2D maps and as a world-anchored marker.

**States**: done (filled primary with a check), next (the accent ring, one at a time), locked (outlined with a lock), live (accent fill, used while audio plays), cluster (a count of nearby points).

```html preview
<div class="nds-row" style="--nds-gap: 32px; align-items: flex-end; padding: 8px 4px;">
  <span class="nds-waypoint is-done" role="img" aria-label="Chapter 1, done"><span class="nds-waypoint__pin"><i data-nds-icon="check" class="nds-icon--sm"></i></span></span>
  <span class="nds-waypoint is-next" role="img" aria-label="Chapter 2, next"><span class="nds-waypoint__pin"><span>2</span></span></span>
  <span class="nds-waypoint is-live" role="img" aria-label="Chapter 3, playing"><span class="nds-waypoint__pin"><i data-nds-icon="volume" class="nds-icon--sm"></i></span></span>
  <span class="nds-waypoint is-locked" role="img" aria-label="Chapter 4, locked"><span class="nds-waypoint__pin"><i data-nds-icon="lock" class="nds-icon--sm"></i></span></span>
  <span class="nds-waypoint is-cluster" role="img" aria-label="5 story points"><span class="nds-waypoint__pin"><span>5</span></span></span>
</div>
```

```css
.nds-waypoint { display: inline-flex; flex-direction: column; align-items: center; }
.nds-waypoint__pin { position: relative; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: var(--nds-surface); border: var(--nds-border-control) solid var(--nds-border-strong); color: var(--nds-text); font-family: var(--font-mono); font-weight: 700; font-size: 14px; box-shadow: var(--nds-shadow-2); }
.nds-waypoint__pin > * { transform: rotate(45deg); }
.nds-waypoint.is-cluster .nds-waypoint__pin > * { transform: none; }
.nds-waypoint.is-done .nds-waypoint__pin { background: var(--nds-primary); border-color: var(--nds-primary); color: var(--nds-on-primary); }
.nds-waypoint.is-next .nds-waypoint__pin { box-shadow: 0 0 0 4px var(--nds-surface), 0 0 0 7px var(--nds-accent), var(--nds-shadow-2); }
.nds-waypoint.is-live .nds-waypoint__pin { background: var(--nds-accent); border-color: var(--nds-accent); color: var(--nds-on-accent); }
.nds-waypoint.is-locked .nds-waypoint__pin { border-style: dashed; color: var(--nds-text-muted); border-color: var(--nds-text-muted); }
.nds-waypoint.is-cluster .nds-waypoint__pin { border-radius: 50%; transform: none; width: 44px; height: 44px; background: var(--nds-surface-inverse); color: var(--nds-text-inverse); border-color: var(--nds-surface-inverse); }
```
