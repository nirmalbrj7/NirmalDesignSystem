# Navigation

## NavBar
<!-- meta: group="Navigation" height=200 -->
The top app bar: logo or back button, the page or product name, primary destinations on wide screens, and up to three actions. 64px tall, sticky, glass when content scrolls under it.

**Use**: on phones show the title and at most two icon actions; move destinations to a bottom navigation. In camera and AR views use the glass variant so the world stays visible.

```html preview
<header class="nds-navbar">
  <a href="#" class="nds-logo" style="--nds-logo-size: 32px;" aria-label="Nirmal home"><span data-nds-logo data-size="32"></span><span class="nds-logo__word">Nirmal</span></a>
  <nav class="nds-navbar__nav" aria-label="Main"><a href="#" aria-current="page">Stories</a><a href="#">Map</a><a href="#">Research</a><a href="#">Studio</a></nav>
  <div class="nds-navbar__actions"><button class="nds-icon-btn" aria-label="Search"><i data-nds-icon="search"></i></button><span class="nds-badge-anchor"><button class="nds-icon-btn" aria-label="Notifications, unread"><i data-nds-icon="bell"></i></button><span class="nds-badge--dot"></span></span><span class="nds-avatar nds-avatar--sm">NA</span></div>
</header>
<header class="nds-navbar nds-navbar--glass">
  <button class="nds-icon-btn" aria-label="Back"><i data-nds-icon="arrow-left"></i></button>
  <span class="nds-navbar__title">Chapter 3 · Carvers' lane</span>
  <div class="nds-navbar__actions"><button class="nds-icon-btn" aria-label="Recenter"><i data-nds-icon="recenter"></i></button><button class="nds-icon-btn" aria-label="More"><i data-nds-icon="more-vertical"></i></button></div>
</header>
```

```css
.nds-navbar { position: sticky; top: 0; z-index: var(--nds-z-nav); display: flex; align-items: center; gap: var(--nds-space-4); min-height: var(--nds-size-nav); padding: 0 var(--nds-space-4); background: var(--nds-surface); border-bottom: var(--nds-border-panel) solid var(--nds-panel-edge); }
.nds-navbar--glass { background: var(--nds-glass); -webkit-backdrop-filter: blur(var(--nds-blur-glass)) saturate(var(--nds-saturate-glass)); backdrop-filter: blur(var(--nds-blur-glass)) saturate(var(--nds-saturate-glass)); border-bottom: var(--nds-border-hairline) solid var(--nds-glass-rim); border-radius: var(--nds-radius-lg); }
.nds-navbar__title { flex: 1; min-width: 0; font-weight: 700; font-size: 17px; line-height: 24px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nds-navbar__nav { display: flex; gap: var(--nds-space-1); flex: 1; }
.nds-navbar__nav a { position: relative; display: inline-flex; align-items: center; min-height: var(--nds-size-touch); padding: 0 var(--nds-space-3); border-radius: var(--nds-radius-md); color: var(--nds-text-muted); font-weight: 600; font-size: 15px; text-decoration: none; }
.nds-navbar__nav a:hover { color: var(--nds-text); background: color-mix(in srgb, var(--nds-text) 6%, transparent); }
.nds-navbar__nav a[aria-current="page"] { color: var(--nds-text); }
.nds-navbar__nav a[aria-current="page"]::after { content: ""; position: absolute; left: var(--nds-space-3); right: var(--nds-space-3); bottom: -12px; height: 3px; background: var(--nds-primary); }
.nds-navbar__actions { display: flex; align-items: center; gap: var(--nds-space-1); margin-left: auto; }
@media (max-width: 767px) { .nds-navbar__nav { display: none; } }
```

## Sidebar
<!-- meta: group="Navigation" height=440 -->
Side navigation for apps with five or more destinations: studio tools, dashboards, research consoles. Expanded at 272px from the lg breakpoint, a 72px rail at md, a sheet on phones.

**Consumer provides**: `<nav class="nds-sidebar" aria-label>` with grouped links; `aria-current="page"` on the active one; `nds-sidebar--rail` for the collapsed form.

```html preview
<div class="nds-row" style="align-items: stretch; --nds-gap: 24px;">
  <nav class="nds-sidebar" aria-label="Studio">
    <p class="nds-sidebar__group">Create</p>
    <a href="#" aria-current="page"><i data-nds-icon="story"></i>Stories<span class="nds-badge nds-badge--primary">12</span></a>
    <a href="#"><i data-nds-icon="map"></i>Map and routes</a>
    <a href="#"><i data-nds-icon="anchor"></i>Anchors</a>
    <a href="#"><i data-nds-icon="mic"></i>Recordings</a>
    <p class="nds-sidebar__group">Research</p>
    <a href="#"><i data-nds-icon="chart-line"></i>Sessions</a>
    <a href="#"><i data-nds-icon="users"></i>Participants</a>
    <a href="#"><i data-nds-icon="settings"></i>Settings</a>
  </nav>
  <nav class="nds-sidebar nds-sidebar--rail" aria-label="Studio, collapsed">
    <a href="#" aria-current="page" aria-label="Stories"><i data-nds-icon="story"></i></a>
    <a href="#" aria-label="Map"><i data-nds-icon="map"></i></a>
    <a href="#" aria-label="Anchors"><i data-nds-icon="anchor"></i></a>
    <a href="#" aria-label="Sessions"><i data-nds-icon="chart-line"></i></a>
  </nav>
</div>
```

```css
.nds-sidebar { display: flex; flex-direction: column; gap: 2px; width: var(--nds-size-sidebar); padding: var(--nds-space-3); background: var(--nds-bg-subtle); border-right: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); }
.nds-sidebar__group { margin: var(--nds-space-4) var(--nds-space-3) var(--nds-space-1); font-family: var(--font-mono); font-size: 11px; line-height: 16px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--nds-text-muted); }
.nds-sidebar__group:first-child { margin-top: var(--nds-space-1); }
.nds-sidebar a { display: flex; align-items: center; gap: var(--nds-space-3); min-height: 44px; padding: 0 var(--nds-space-3); border-radius: var(--nds-radius-md); color: var(--nds-text); font-weight: 500; font-size: 15px; text-decoration: none; }
.nds-sidebar a .nds-badge { margin-left: auto; }
.nds-sidebar a .nds-icon { color: var(--nds-text-muted); }
.nds-sidebar a:hover { background: color-mix(in srgb, var(--nds-text) 6%, transparent); }
.nds-sidebar a[aria-current="page"] { background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); font-weight: 700; }
.nds-sidebar a[aria-current="page"] .nds-icon { color: var(--nds-on-primary-subtle); }
.nds-sidebar--rail { width: var(--nds-size-sidebar-rail); align-items: center; }
.nds-sidebar--rail a { justify-content: center; width: 48px; padding: 0; }
```

## BottomNav
<!-- meta: group="Navigation" height=170 -->
Three to five top destinations on phones, always with icon and label. Sits above the home indicator; hides only in full-screen camera or AR. Keep labels short when possible: longer labels wrap without truncation, and destinations wrap onto another row only when the available space cannot fit their minimum touch targets. Keep natural link order and mark the current destination with `aria-current="page"`.

```html preview
<nav class="nds-bottomnav" aria-label="Main">
  <a href="#" aria-current="page"><i data-nds-icon="home"></i><span>Home</span></a>
  <a href="#"><i data-nds-icon="map"></i><span>Map</span></a>
  <a href="#" class="nds-bottomnav__primary"><i data-nds-icon="scan"></i><span>AR</span></a>
  <a href="#"><i data-nds-icon="bookmark"></i><span>Saved</span></a>
  <a href="#"><i data-nds-icon="user"></i><span>You</span></a>
</nav>
```

```css
.nds-bottomnav { display: flex; flex-wrap: wrap; justify-content: space-around; align-items: stretch; min-inline-size: 0; min-height: var(--nds-size-bottom-nav); padding-bottom: env(safe-area-inset-bottom, 0); background: var(--nds-surface); border-top: var(--nds-border-panel) solid var(--nds-panel-edge); }
.nds-bottomnav a { flex: 1 0 var(--nds-size-touch); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--nds-space-1); min-inline-size: min(var(--nds-size-touch), 100%); min-block-size: var(--nds-size-touch); padding-block: var(--nds-space-1); color: var(--nds-text-muted); font-size: 12px; line-height: 16px; font-weight: 600; text-decoration: none; text-align: center; }
.nds-bottomnav a > span { min-inline-size: 0; max-inline-size: 100%; overflow-wrap: anywhere; }
.nds-bottomnav a .nds-icon { --nds-icon-size: var(--nds-icon-lg); padding-block: 2px; padding-inline: min(var(--nds-space-4), max(0px, calc((100% - var(--nds-icon-lg)) / 2))); box-sizing: content-box; border-radius: var(--nds-radius-full); transition: background-color var(--nds-duration-quick); }
/* Reserve space for the primary icon’s optional theme frame. */
.nds-bottomnav a.nds-bottomnav__primary .nds-icon { padding-inline: min(var(--nds-space-4), max(0px, calc((100% - var(--nds-icon-lg) - 2 * var(--nds-space-1)) / 2))); }
.nds-bottomnav a:focus-visible { outline-offset: calc(-1 * var(--nds-focus-width)); }
.nds-bottomnav a[aria-current="page"] { color: var(--nds-text); }
.nds-bottomnav a[aria-current="page"] .nds-icon { background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); }
.nds-bottomnav__primary .nds-icon { background: var(--nds-primary); color: var(--nds-on-primary); }
@media (forced-colors: active) {
  .nds-bottomnav__primary .nds-icon { outline: 2px dashed CanvasText; outline-offset: -2px; }
  .nds-bottomnav a[aria-current="page"] .nds-icon { outline: 2px solid Highlight; outline-offset: -2px; }
  .nds-bottomnav a:focus-visible { outline-color: CanvasText; }
}
```

## Tabs
<!-- meta: group="Navigation" height=260 -->
Switches between related views of one object without leaving the page. Two to six tabs, short noun labels, the active one underlined in primary.

**Consumer provides**: `data-nds-tabs` on a wrapper with `role="tablist"` buttons (`role="tab"`, `aria-controls`, `aria-selected`) and `role="tabpanel"` panels. Arrow keys move between tabs; Home and End jump.

```html preview
<div class="nds-tabs" data-nds-tabs>
  <div class="nds-tabs__list" role="tablist" aria-label="Story">
    <button role="tab" id="t-1" aria-controls="p-1" aria-selected="true">Overview</button>
    <button role="tab" id="t-2" aria-controls="p-2" aria-selected="false">Beats <span class="nds-badge">6</span></button>
    <button role="tab" id="t-3" aria-controls="p-3" aria-selected="false">Anchors</button>
    <button role="tab" id="t-4" aria-controls="p-4" aria-selected="false">Analytics</button>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="p-1" aria-labelledby="t-1"><p class="nds-body">A walking story in six beats around Patan Durbar Square, recorded with residents in 2026.</p></div>
  <div class="nds-tabs__panel" role="tabpanel" id="p-2" aria-labelledby="t-2" hidden><p class="nds-body">Six beats, each opens within 20 m of its anchor.</p></div>
  <div class="nds-tabs__panel" role="tabpanel" id="p-3" aria-labelledby="t-3" hidden><p class="nds-body">42 anchors, median error 0.8 m.</p></div>
  <div class="nds-tabs__panel" role="tabpanel" id="p-4" aria-labelledby="t-4" hidden><p class="nds-body">318 walks completed this month.</p></div>
</div>
```

```css
.nds-tabs__list { display: flex; gap: var(--nds-space-1); border-bottom: var(--nds-border-hairline) solid var(--nds-border-subtle); overflow-x: auto; scrollbar-width: none; }
.nds-tabs__list [role="tab"] { position: relative; display: inline-flex; align-items: center; gap: var(--nds-space-2); min-height: var(--nds-size-control-lg); padding: 0 var(--nds-space-4); border: 0; background: transparent; color: var(--nds-text-muted); font-weight: 600; font-size: 15px; cursor: pointer; white-space: nowrap; border-radius: var(--nds-radius-md) var(--nds-radius-md) 0 0; }
.nds-tabs__list [role="tab"]:hover { color: var(--nds-text); background: color-mix(in srgb, var(--nds-text) 5%, transparent); }
.nds-tabs__list [role="tab"][aria-selected="true"] { color: var(--nds-text); }
.nds-tabs__list [role="tab"]::after { content: ""; position: absolute; left: var(--nds-space-2); right: var(--nds-space-2); bottom: -1px; height: 3px; background: var(--nds-primary); transform: scaleX(0); transition: transform var(--nds-duration-base) var(--nds-ease-standard); }
.nds-tabs__list [role="tab"][aria-selected="true"]::after { transform: scaleX(1); }
.nds-tabs__list [role="tab"]:focus-visible { outline-offset: -3px; }
.nds-tabs__panel { padding: var(--nds-space-5) 0; animation: nds-fade-in var(--nds-duration-base) var(--nds-ease-standard); }
```

## Breadcrumbs
<!-- meta: group="Navigation" height=120 -->
Shows where a page sits in a hierarchy and lets people step back up. Use for three or more levels; the last item is the current page and is not a link.

```html preview
<nav class="nds-breadcrumbs" aria-label="Breadcrumb">
  <ol><li><a href="#">Studio</a></li><li><a href="#">Patan at dusk</a></li><li><a href="#">Beats</a></li><li aria-current="page">The courtyard well</li></ol>
</nav>
```

```css
.nds-breadcrumbs ol { display: flex; flex-wrap: wrap; align-items: center; gap: var(--nds-space-1); margin: 0; padding: 0; list-style: none; font-size: 14px; line-height: 20px; }
.nds-breadcrumbs li { display: inline-flex; align-items: center; gap: var(--nds-space-1); color: var(--nds-text-muted); }
.nds-breadcrumbs li + li::before { content: "/"; color: var(--nds-border); padding: 0 var(--nds-space-1); }
.nds-breadcrumbs a { color: var(--nds-text-muted); text-decoration: underline; text-decoration-color: var(--nds-border-subtle); text-underline-offset: 0.2em; }
.nds-breadcrumbs a:hover { color: var(--nds-text); text-decoration-color: currentColor; }
.nds-breadcrumbs [aria-current="page"] { color: var(--nds-text); font-weight: 600; }
```

## Pagination
<!-- meta: group="Navigation" height=120 -->
Moves through long result sets page by page. Show the first, last, current and its neighbours. Links wrap in narrow containers without changing their source order or hiding page choices; keep each link keyboard accessible. Use real destinations and mark the current page with `aria-current="page"`.

```html preview
<nav class="nds-pagination" aria-label="Results pages">
  <a href="#" class="nds-icon-btn" aria-label="Previous page"><i data-nds-icon="chevron-left"></i></a>
  <a href="#">1</a><span aria-hidden="true">…</span><a href="#">4</a><a href="#" aria-current="page">5</a><a href="#">6</a><span aria-hidden="true">…</span><a href="#">12</a>
  <a href="#" class="nds-icon-btn" aria-label="Next page"><i data-nds-icon="chevron-right"></i></a>
</nav>
```

```css
.nds-pagination { display: flex; flex-wrap: wrap; align-items: center; min-inline-size: 0; gap: var(--nds-space-2) var(--nds-space-1); font-variant-numeric: tabular-nums; }
.nds-pagination > * { flex: none; }
.nds-pagination > a:not(.nds-icon-btn), .nds-pagination > span { display: inline-grid; place-items: center; min-width: var(--nds-size-touch); height: var(--nds-size-touch); padding: 0 var(--nds-space-2); border-radius: var(--nds-radius-md); color: var(--nds-text); font-weight: 600; font-size: 14px; text-decoration: none; }
.nds-pagination > span { color: var(--nds-text-muted); }
.nds-pagination > a:not(.nds-icon-btn):hover { background: color-mix(in srgb, var(--nds-text) 6%, transparent); }
.nds-pagination > a[aria-current="page"] { background: var(--nds-primary); color: var(--nds-on-primary); }
```

## Stepper
<!-- meta: group="Navigation" height=190 -->
Shows progress through a fixed sequence: onboarding, publishing a story, calibrating a space. Each step is done, current or upcoming; done steps can be revisited.

```html preview
<ol class="nds-stepper" aria-label="Publish a story">
  <li class="is-done"><span class="nds-stepper__dot"><i data-nds-icon="check" class="nds-icon--sm"></i></span><span class="nds-stepper__label">Write</span></li>
  <li class="is-done"><span class="nds-stepper__dot"><i data-nds-icon="check" class="nds-icon--sm"></i></span><span class="nds-stepper__label">Place anchors</span></li>
  <li aria-current="step"><span class="nds-stepper__dot">3</span><span class="nds-stepper__label">Test on site</span></li>
  <li><span class="nds-stepper__dot">4</span><span class="nds-stepper__label">Publish</span></li>
</ol>
```

```css
.nds-stepper { display: flex; margin: 0; padding: 0; list-style: none; counter-reset: s; }
.nds-stepper li { flex: 1; position: relative; display: flex; flex-direction: column; align-items: center; gap: var(--nds-space-2); text-align: center; min-width: 0; }
.nds-stepper li + li::before { content: ""; position: absolute; top: 15px; right: calc(50% + 20px); left: calc(-50% + 20px); height: 2px; background: var(--nds-border-subtle); }
.nds-stepper li.is-done + li::before { background: var(--nds-primary); }
.nds-stepper__dot { display: grid; place-items: center; width: 32px; height: 32px; border-radius: var(--nds-radius-sm); border: var(--nds-border-control) solid var(--nds-border); background: var(--nds-surface); font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--nds-text-muted); }
.nds-stepper .is-done .nds-stepper__dot { background: var(--nds-primary); border-color: var(--nds-primary); color: var(--nds-on-primary); }
.nds-stepper [aria-current="step"] .nds-stepper__dot { border-color: var(--nds-border-strong); color: var(--nds-text); box-shadow: 0 0 0 4px var(--nds-primary-subtle); }
.nds-stepper__label { font-size: 13px; line-height: 18px; font-weight: 600; color: var(--nds-text-muted); }
.nds-stepper [aria-current="step"] .nds-stepper__label, .nds-stepper .is-done .nds-stepper__label { color: var(--nds-text); }
```
