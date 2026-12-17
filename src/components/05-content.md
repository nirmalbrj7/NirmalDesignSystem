# Content

## Card
<!-- meta: group="Content" height=430 -->
A framed group of content about one thing: a story, a place, a dataset. Cards wear the theme's panel edge (Ichimatsu's 2px ink frame, Fuji's 1px rim, Asanoha's ink outline, Homura's 3px print border); at night the edge steps back so the text leads.

**Variants**: default, `nds-card--interactive` (the whole card is one link: put the link on the title and stretch it), `nds-card--featured` (the hard frame shadow, one per view), `nds-card--flat` (no frame, for nesting inside panels). Media sits at the top edge without padding; a pattern strip may close the card.

**Content**: overline for the type, title in `nds-h3`, one or two lines of body, metadata in `nds-caption`, at most two actions.

```html preview
<div class="nds-grid" style="--nds-grid-columns-sm: 3; --nds-grid-columns-md: 3; --nds-grid-columns-lg: 3; align-items: start;">
  <article class="nds-card nds-card--interactive">
    <div class="nds-card__media nds-pattern" style="--nds-pattern-size: 28px; height: 96px;"></div>
    <div class="nds-card__body">
      <p class="nds-overline nds-text-muted">Chapter 03</p>
      <h3 class="nds-h4"><a href="#" class="nds-card__link">The courtyard well</a></h3>
      <p class="nds-body-sm nds-text-muted">Stand at the well to hear the people who built it.</p>
    </div>
    <div class="nds-card__footer"><span class="nds-caption nds-text-muted">12 min · 400 m</span><span class="nds-badge nds-badge--success">Anchored</span></div>
  </article>
  <article class="nds-card nds-card--featured">
    <div class="nds-card__body">
      <p class="nds-overline" style="color: var(--nds-accent-hover)">Featured walk</p>
      <h3 class="nds-h3">Patan at dusk</h3>
      <p class="nds-body-sm nds-text-muted">Six story points, best after 5 pm.</p>
    </div>
    <div class="nds-card__footer"><button class="nds-btn nds-btn--sun nds-btn--sm">Start walk</button><button class="nds-btn nds-btn--ghost nds-btn--sm">Save</button></div>
  </article>
  <article class="nds-card">
    <div class="nds-card__body">
      <div class="nds-spread"><p class="nds-label nds-text-muted">Anchors placed</p><i data-nds-icon="anchor" class="nds-text-muted"></i></div>
      <p class="nds-display nds-tabular" style="font-size: 44px; line-height: 48px;">128</p>
      <p class="nds-body-sm" style="color: var(--nds-success-text)">+18 this week</p>
    </div>
  </article>
</div>
```

```css
.nds-card { position: relative; display: flex; flex-direction: column; min-width: 0; overflow: hidden; background: var(--nds-surface); color: var(--nds-text); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); box-shadow: var(--nds-shadow-1); }
.nds-card__media { display: block; width: 100%; object-fit: cover; border-bottom: var(--nds-border-panel) solid var(--nds-panel-edge); }
.nds-card__body { display: flex; flex-direction: column; gap: var(--nds-space-2); padding: var(--nds-space-5); }
.nds-card__footer { display: flex; align-items: center; justify-content: space-between; gap: var(--nds-space-2); padding: var(--nds-space-3) var(--nds-space-5); border-top: var(--nds-border-hairline) solid var(--nds-border-subtle); margin-top: auto; }
.nds-card__link { color: inherit; text-decoration: none; }
.nds-card__link::after { content: ""; position: absolute; inset: 0; }
.nds-card--interactive { transition: transform var(--nds-duration-quick) var(--nds-ease-standard), box-shadow var(--nds-duration-quick) var(--nds-ease-standard); }
.nds-card--interactive:hover { transform: translateY(-2px); box-shadow: var(--nds-shadow-2); }
.nds-card--interactive:has(.nds-card__link:focus-visible) { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
.nds-card--interactive .nds-card__link:focus-visible { outline: none; }
.nds-card--featured { box-shadow: var(--nds-shadow-frame); }
.nds-card--flat { border: 0; box-shadow: none; background: var(--nds-bg-subtle); }
```

## PromptCard
<!-- meta: group="Content" height=360 -->
A framed prompt that is itself a single action, such as choosing an answer or drawing another card. The default treatment matches Card; the quiet treatment uses the sunken surface. Use the same emphasis for equally weighted choices.

**Consumer provides**: a native button with the prompt in its accessible name. Never nest another control inside. If the action replaces the prompt in place, announce the new prompt in a separate polite status region and keep focus on the invoking control. Do not rely on hover, animation or color alone.

```html preview
<div class="nds-row" style="gap: var(--nds-space-4); flex-wrap: wrap;">
  <button class="nds-card nds-prompt-card" type="button">
    <span class="nds-overline nds-text-muted">Option A</span>
    <span class="nds-h3">Take the river path</span>
  </button>
  <button class="nds-card nds-prompt-card" type="button">
    <span class="nds-overline nds-text-muted">Option B</span>
    <span class="nds-h3">Cross the bridge</span>
  </button>
</div>
```

```css
.nds-prompt-card { appearance: none; min-block-size: 11rem; min-inline-size: 0; padding: var(--nds-space-5); align-items: center; justify-content: center; gap: var(--nds-space-3); font-family: inherit; text-align: center; overflow-wrap: anywhere; cursor: pointer; }
.nds-prompt-card--quiet { background: var(--nds-surface-sunken); }
.nds-prompt-card:hover { border-color: var(--nds-border-strong); text-decoration: underline; text-underline-offset: 0.15em; }
.nds-prompt-card:focus-visible { outline: var(--nds-focus-width) solid var(--nds-focus); outline-offset: var(--nds-focus-offset); }
.nds-prompt-card:disabled { cursor: not-allowed; opacity: var(--nds-opacity-disabled, .5); }
```

## List
<!-- meta: group="Content" height=380 -->
Rows of related items with a leading visual, text in up to three lines, and trailing metadata or a control. Rows are at least 56px tall for touch.

**Consumer provides**: `<ul class="nds-list">` with `<li class="nds-list__item">`; make the row a link or button when the whole row acts (`nds-list__action`). Selected rows use `aria-current` or `aria-selected`.

```html preview
<ul class="nds-list" style="max-width: 560px;">
  <li class="nds-list__item"><a href="#" class="nds-list__action" aria-current="true"><span class="nds-list__lead nds-list__lead--num">1</span><span class="nds-list__text"><span class="nds-list__title">Dhunge dhara: the stone spout</span><span class="nds-list__sub">Water, ritual, 6th century</span></span><span class="nds-caption nds-text-muted">2 min</span><i data-nds-icon="chevron-right"></i></a></li>
  <li class="nds-list__item"><a href="#" class="nds-list__action"><span class="nds-list__lead nds-list__lead--num">2</span><span class="nds-list__text"><span class="nds-list__title">The courtyard well</span><span class="nds-list__sub">Recorded with 14 residents</span></span><span class="nds-caption nds-text-muted">4 min</span><i data-nds-icon="chevron-right"></i></a></li>
  <li class="nds-list__item"><a href="#" class="nds-list__action"><span class="nds-list__lead nds-list__lead--num">3</span><span class="nds-list__text"><span class="nds-list__title">Carvers' lane</span><span class="nds-list__sub">Locked: walk closer to open</span></span><i data-nds-icon="lock" class="nds-text-muted"></i></a></li>
  <li class="nds-list__item"><span class="nds-avatar nds-avatar--sm">SR</span><span class="nds-list__text"><span class="nds-list__title">Sita Rai</span><span class="nds-list__sub">Editor</span></span><label class="nds-switch"><span class="nds-visually-hidden">Can publish</span><input type="checkbox" role="switch" checked></label></li>
</ul>
```

```css
.nds-list { list-style: none; margin: 0; padding: 0; background: var(--nds-surface); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); overflow: hidden; }
.nds-list__item { display: flex; align-items: center; gap: var(--nds-space-3); min-height: 56px; padding: var(--nds-space-2) var(--nds-space-4); }
.nds-list__item + .nds-list__item { border-top: var(--nds-border-hairline) solid var(--nds-border-subtle); }
.nds-list__item:has(> .nds-list__action) { padding: 0; }
.nds-list__action { display: flex; align-items: center; gap: var(--nds-space-3); flex: 1; min-height: 56px; padding: var(--nds-space-2) var(--nds-space-4); color: inherit; text-decoration: none; }
.nds-list__action:hover { background: color-mix(in srgb, var(--nds-text) 5%, transparent); }
.nds-list__action:focus-visible { outline-offset: -3px; }
.nds-list__action[aria-current="true"], .nds-list__action[aria-selected="true"] { background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); box-shadow: inset 4px 0 0 var(--nds-primary); }
.nds-list__action[aria-current="true"] .nds-list__sub { color: var(--nds-on-primary-subtle); }
.nds-list__action > .nds-icon:last-child { color: var(--nds-text-muted); }
.nds-list__text { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.nds-list__title { font-weight: 600; font-size: 16px; line-height: 24px; }
.nds-list__sub { font-size: 14px; line-height: 20px; color: var(--nds-text-muted); }
.nds-list__lead--num { display: grid; place-items: center; width: 32px; height: 32px; flex: none; border: var(--nds-border-control) solid var(--nds-border-strong); border-radius: var(--nds-radius-sm); font-family: var(--font-mono); font-size: 13px; font-weight: 600; }
```

## Table
<!-- meta: group="Content" height=400 -->
Compares records across the same attributes. Numbers align right in tabular figures; text aligns left; headers stick while scrolling and can sort.

**Use**: research data, anchor logs, participant lists. On phones, keep three columns and move the rest into a row's detail view, or let the table scroll inside `.nds-table-wrap` with the first column sticky.

**Consumer provides**: a real `<table class="nds-table">` with `<caption>`, `<th scope>`, sortable headers as buttons with `aria-sort` on the `th`.

```html preview
<div class="nds-table-wrap">
  <table class="nds-table">
    <caption>Anchor accuracy by site, December field week</caption>
    <thead><tr><th scope="col" aria-sort="ascending"><button class="nds-table__sort">Site<i data-nds-icon="chevron-up" class="nds-icon--sm"></i></button></th><th scope="col">Method</th><th scope="col" class="is-num">Anchors</th><th scope="col" class="is-num">Median error</th><th scope="col">Status</th></tr></thead>
    <tbody>
      <tr><th scope="row">Patan Durbar Square</th><td>Geospatial</td><td class="is-num">42</td><td class="is-num">0.8 m</td><td><span class="nds-badge nds-badge--success">Stable</span></td></tr>
      <tr aria-selected="true"><th scope="row">Bhaktapur, Taumadhi</th><td>Image target</td><td class="is-num">31</td><td class="is-num">0.3 m</td><td><span class="nds-badge nds-badge--success">Stable</span></td></tr>
      <tr><th scope="row">Kirtipur hill</th><td>Geospatial</td><td class="is-num">18</td><td class="is-num">2.6 m</td><td><span class="nds-badge nds-badge--warning">Drifting</span></td></tr>
      <tr><th scope="row">Halifax waterfront</th><td>Plane</td><td class="is-num">37</td><td class="is-num">0.5 m</td><td><span class="nds-badge">Testing</span></td></tr>
    </tbody>
  </table>
</div>
```

```css
.nds-table-wrap { overflow-x: auto; border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); background: var(--nds-surface); }
.nds-table { width: 100%; border-collapse: collapse; font-size: 14px; line-height: 22px; }
.nds-table caption { text-align: left; padding: var(--nds-space-3) var(--nds-space-4); font-weight: 700; font-size: 15px; border-bottom: var(--nds-border-hairline) solid var(--nds-border-subtle); }
.nds-table th, .nds-table td { padding: var(--nds-space-3) var(--nds-space-4); text-align: left; border-bottom: var(--nds-border-hairline) solid var(--nds-border-subtle); white-space: nowrap; }
.nds-table thead th { position: sticky; top: 0; background: var(--nds-bg-subtle); font-size: 12px; line-height: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--nds-text-muted); font-family: var(--font-mono); }
.nds-table tbody th { font-weight: 600; }
.nds-table tbody tr:last-child > * { border-bottom: 0; }
.nds-table tbody tr:hover { background: color-mix(in srgb, var(--nds-text) 4%, transparent); }
.nds-table tbody tr[aria-selected="true"] { background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); }
.nds-table .is-num { text-align: right; font-variant-numeric: tabular-nums; }
.nds-table__sort { display: inline-flex; align-items: center; gap: 4px; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-transform: inherit; letter-spacing: inherit; cursor: pointer; }
.nds-table th[aria-sort] { color: var(--nds-text); }
```

## Accordion
<!-- meta: group="Content" height=330 -->
Lets people open one section at a time in long, scannable content: FAQs, consent details, method notes. Built on `<details>` so it works without script and with find-in-page.

**Use**: never hide the only copy of something people must read before acting. Titles are questions or clear nouns.

```html preview
<div class="nds-accordion" style="max-width: 600px;">
  <details class="nds-accordion__item" open>
    <summary>What does the app record while I walk?<i data-nds-icon="chevron-down"></i></summary>
    <div class="nds-accordion__panel"><p>Only your position near story points, to open chapters. Positions are kept on your phone and deleted after the walk unless you choose to share them with the research team.</p></div>
  </details>
  <details class="nds-accordion__item">
    <summary>Can I use it without a headset?<i data-nds-icon="chevron-down"></i></summary>
    <div class="nds-accordion__panel"><p>Yes. Every story works on a phone. A headset adds windows that stay in place around you.</p></div>
  </details>
  <details class="nds-accordion__item">
    <summary>Is it available in Nepali?<i data-nds-icon="chevron-down"></i></summary>
    <div class="nds-accordion__panel"><p lang="ne">हो। सबै कथाहरू नेपाली र अंग्रेजी दुवैमा उपलब्ध छन्।</p></div>
  </details>
</div>
```

```css
.nds-accordion { border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); background: var(--nds-surface); overflow: hidden; }
.nds-accordion__item + .nds-accordion__item { border-top: var(--nds-border-hairline) solid var(--nds-border-subtle); }
.nds-accordion__item > summary { list-style: none; display: flex; align-items: center; justify-content: space-between; gap: var(--nds-space-4); min-height: 56px; padding: var(--nds-space-3) var(--nds-space-5); font-weight: 600; font-size: 16px; line-height: 24px; cursor: pointer; }
.nds-accordion__item > summary::-webkit-details-marker { display: none; }
.nds-accordion__item > summary:hover { background: color-mix(in srgb, var(--nds-text) 4%, transparent); }
.nds-accordion__item > summary:focus-visible { outline-offset: -3px; }
.nds-accordion__item > summary .nds-icon { transition: transform var(--nds-duration-base) var(--nds-ease-standard); color: var(--nds-text-muted); }
.nds-accordion__item[open] > summary .nds-icon { transform: rotate(180deg); }
.nds-accordion__panel { padding: 0 var(--nds-space-5) var(--nds-space-5); color: var(--nds-text-muted); animation: nds-rise var(--nds-duration-base) var(--nds-ease-enter); }
```

## EmptyState
<!-- meta: group="Content" height=380 -->
Explains why a place is empty and what to do next: first use, no results, offline, or an error. Pair an illustration with a one-line title, one or two sentences, and one action.

**Content**: say what is missing and the next step. "No stories near you yet. Widen the radius or start a new story here." Never blame the person.

**Consumer provides**: `.nds-empty` with an illustration (`data-nds-illustration="empty-stories"`), title, text and an action.

```html preview
<div class="nds-empty">
  <span class="nds-empty__art" data-nds-illustration="empty-stories"></span>
  <h3 class="nds-h3">No stories near you yet</h3>
  <p class="nds-body nds-text-muted">Widen the search radius, or be the first to start a story at this spot.</p>
  <div class="nds-row" style="justify-content: center;"><button class="nds-btn nds-btn--primary"><i data-nds-icon="plus"></i>Start a story here</button><button class="nds-btn nds-btn--ghost">Widen to 2 km</button></div>
</div>
```

```css
.nds-empty { display: flex; flex-direction: column; align-items: center; text-align: center; gap: var(--nds-space-3); padding: var(--nds-space-8) var(--nds-space-6); max-width: 520px; margin-inline: auto; }
.nds-empty__art svg { width: 220px; height: auto; }
.nds-empty .nds-body { max-width: 44ch; }
```
