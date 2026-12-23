# Page

## SkipLink
<!-- meta: group="Page" height=120 -->
The first focusable thing on every page. Hidden until it takes keyboard focus, then it jumps past the header to the main content.

**Consumer provides**: `<a class="nds-skip-link" href="#content">Skip to content</a>` as the first child of `body`, and `id="content"` on `main`. The preview shows it focused (`is-visible`).

```html preview
<div style="position: relative; min-height: 64px;">
  <a class="nds-skip-link is-visible" href="#content">Skip to content</a>
</div>
```

```css
.nds-skip-link { position: absolute; left: var(--nds-space-4); top: var(--nds-space-2); z-index: var(--nds-z-toast); display: inline-flex; align-items: center; min-height: var(--nds-size-touch); padding: 0 var(--nds-space-4); border-radius: var(--nds-radius-md); background: var(--nds-primary); color: var(--nds-on-primary); font-weight: 700; text-decoration: none; transform: translateY(-200%); }
.nds-skip-link:focus, .nds-skip-link.is-visible { transform: none; }
@media (prefers-reduced-motion: no-preference) { .nds-skip-link { transition: transform var(--nds-duration-quick) var(--nds-ease-standard); } }
```

## PageHeader
<!-- meta: group="Page" height=360 -->
The top of a content page: what kind of page it is, the title, one or two lines that say what is here, up to two actions, and an aside for a portrait, a status or key facts. One per page; the title is the page's only `h1`.

**Consumer provides**: `<header class="nds-page-header">` with `nds-page-header__main` (overline, `h1.nds-h1`, `nds-page-header__lede`, `nds-page-header__actions`) and an optional `nds-page-header__aside`. The aside moves beside the title from the lg breakpoint.

```html preview
<header class="nds-page-header">
  <div class="nds-page-header__main">
    <p class="nds-overline nds-page-header__overline">Research</p>
    <h1 class="nds-h1">Stories you can stand inside</h1>
    <p class="nds-page-header__lede">Four projects on cultural heritage, disaster recovery and augmented reality, each with its people, methods and what came of it.</p>
    <div class="nds-page-header__actions"><a href="#" class="nds-btn nds-btn--primary">Read the case studies</a><a href="#" class="nds-btn nds-btn--secondary">Publications</a></div>
  </div>
  <aside class="nds-page-header__aside" aria-label="At a glance">
    <dl class="nds-dl"><div class="nds-dl__item"><dt>Projects</dt><dd>4</dd></div><div class="nds-dl__item"><dt>Countries</dt><dd>Nepal, Canada</dd></div></dl>
  </aside>
</header>
```

```css
.nds-page-header { display: grid; gap: var(--nds-space-8); padding: var(--nds-space-12) 0 var(--nds-space-8); border-bottom: var(--nds-border-panel) solid var(--nds-panel-edge); }
.nds-page-header__main { display: flex; flex-direction: column; align-items: flex-start; gap: var(--nds-space-3); min-width: 0; }
.nds-page-header__overline { color: var(--nds-text-muted); }
.nds-page-header__lede { max-width: var(--nds-size-measure); color: var(--nds-text-muted); font-size: 18px; line-height: 28px; }
.nds-page-header__actions { display: flex; flex-wrap: wrap; gap: var(--nds-space-2); margin-top: var(--nds-space-2); }
.nds-page-header__aside { min-width: 0; }
@media (min-width: 1024px) { .nds-page-header:has(> .nds-page-header__aside) { grid-template-columns: minmax(0, 1fr) minmax(16rem, 22rem); align-items: end; } }
```

## PageSection
<!-- meta: group="Page" height=320 -->
A titled part of a page. The heading sits in its own column from the md breakpoint, so a long page reads as a set of labelled shelves; on phones it stacks above the content.

**Consumer provides**: `<section class="nds-page-section" aria-labelledby>` with `nds-page-section__head` (an `h2`, an optional `nds-page-section__note`) and `nds-page-section__body`. Use `nds-page-section--stacked` to keep the heading above the content at every width, for wide tables and galleries.

```html preview
<section class="nds-page-section" aria-labelledby="ps-teach">
  <div class="nds-page-section__head"><h2 class="nds-h3" id="ps-teach">Teaching now</h2><p class="nds-page-section__note">Winter 2027</p></div>
  <div class="nds-page-section__body"><p class="nds-body">Two courses on interactive media at the undergraduate level, with studio sessions every week.</p></div>
</section>
<section class="nds-page-section" aria-labelledby="ps-serv">
  <div class="nds-page-section__head"><h2 class="nds-h3" id="ps-serv">Service</h2></div>
  <div class="nds-page-section__body"><p class="nds-body">Program committee and reviewing for HCI and heritage venues.</p></div>
</section>
```

```css
.nds-page-section { display: grid; gap: var(--nds-space-4); padding: var(--nds-space-10) 0; border-top: var(--nds-border-hairline) solid var(--nds-border); }
.nds-page-section__head { display: flex; flex-direction: column; gap: var(--nds-space-1); min-width: 0; }
.nds-page-section__note { color: var(--nds-text-muted); font-size: 14px; line-height: 20px; }
.nds-page-section__body { display: flex; flex-direction: column; gap: var(--nds-space-5); min-width: 0; }
@media (min-width: 768px) { .nds-page-section:not(.nds-page-section--stacked) { grid-template-columns: 13rem minmax(0, 1fr); gap: var(--nds-space-8); } }
```

## EntryList
<!-- meta: group="Page" height=380 -->
Dated items in a column: jobs, awards, talks, a project's timeline. The date or place sits in a narrow meta column so the eye can run down it; the entry itself has a title, a line under it and any detail. A milestone entry is marked.

**Consumer provides**: `<ol class="nds-entries">` (or `ul` when order does not matter) with `<li class="nds-entry">` holding `nds-entry__meta` and `nds-entry__body` (`nds-entry__title`, `nds-entry__sub`, then prose). Add `nds-entry--milestone` to mark one.

```html preview
<ol class="nds-entries">
  <li class="nds-entry"><p class="nds-entry__meta">2023 to now</p><div class="nds-entry__body"><h3 class="nds-entry__title">Postdoctoral fellow</h3><p class="nds-entry__sub">A university lab, Canada</p><p class="nds-body-sm">Leads a study of authoring tools for location-based stories.</p></div></li>
  <li class="nds-entry nds-entry--milestone"><p class="nds-entry__meta">2022</p><div class="nds-entry__body"><h3 class="nds-entry__title">PhD defended</h3><p class="nds-entry__sub">Computer science</p></div></li>
  <li class="nds-entry"><p class="nds-entry__meta">2016 to 2018</p><div class="nds-entry__body"><h3 class="nds-entry__title">Field engineer</h3><p class="nds-entry__sub">Housing reconstruction, Nepal</p></div></li>
</ol>
```

```css
.nds-entries { list-style: none; margin: 0; padding: 0; }
.nds-entry { display: grid; gap: var(--nds-space-1); padding: var(--nds-space-5) 0; }
.nds-entry + .nds-entry { border-top: var(--nds-border-hairline) solid var(--nds-border-subtle); }
.nds-entry:first-child { padding-top: 0; }
.nds-entry__meta { color: var(--nds-text-muted); font-size: 13px; line-height: 24px; font-weight: 600; font-variant-numeric: tabular-nums; }
.nds-entry__body { display: flex; flex-direction: column; gap: var(--nds-space-2); min-width: 0; }
.nds-entry__title { font-size: 17px; line-height: 24px; font-weight: 700; }
.nds-entry__title a { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.nds-entry__sub { color: var(--nds-text-muted); font-size: 15px; line-height: 22px; margin-top: calc(var(--nds-space-1) * -1); }
.nds-entry--milestone .nds-entry__meta { color: var(--nds-accent-hover); display: flex; align-items: center; gap: var(--nds-space-2); }
.nds-entry--milestone .nds-entry__meta::before { content: ""; flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--nds-accent); }
@media (min-width: 640px) { .nds-entry { grid-template-columns: 8.5rem minmax(0, 1fr); gap: var(--nds-space-6); } }
```

## SiteFooter
<!-- meta: group="Page" height=320 -->
The foot of every page: a short line about the site, columns of links (the site's pages, profiles elsewhere, contact), and a base row for the year and the source.

**Consumer provides**: `<footer class="nds-footer">` with `nds-footer__inner`, an optional `nds-footer__intro`, `nds-footer__cols` of `<nav class="nds-footer__col" aria-label>` (an `h2.nds-footer__heading` and a `ul.nds-footer__links`), and `nds-footer__base`.

```html preview
<footer class="nds-footer">
  <div class="nds-footer__inner">
    <div class="nds-footer__intro"><p class="nds-h4">Nirmal Adhikari</p><p class="nds-body-sm nds-text-muted">Research on cultural heritage, disaster recovery and augmented reality.</p></div>
    <div class="nds-footer__cols">
      <nav class="nds-footer__col" aria-label="This site"><h2 class="nds-footer__heading">This site</h2><ul class="nds-footer__links"><li><a href="#">Research</a></li><li><a href="#">Publications</a></li><li><a href="#">Teaching</a></li></ul></nav>
      <nav class="nds-footer__col" aria-label="Elsewhere"><h2 class="nds-footer__heading">Elsewhere</h2><ul class="nds-footer__links"><li><a href="#">Google Scholar</a></li><li><a href="#">GitHub</a></li></ul></nav>
    </div>
    <div class="nds-footer__base"><span>© 2026</span><a href="#">Source on GitHub</a></div>
  </div>
</footer>
```

```css
.nds-footer { margin-top: var(--nds-space-16); background: var(--nds-bg-subtle); border-top: var(--nds-border-panel) solid var(--nds-panel-edge); color: var(--nds-text); }
.nds-footer__inner { display: grid; gap: var(--nds-space-8); max-width: var(--nds-size-container); margin: 0 auto; padding: var(--nds-space-12) var(--nds-space-5) var(--nds-space-8); }
.nds-footer__intro { display: flex; flex-direction: column; gap: var(--nds-space-2); max-width: 28rem; }
.nds-footer__cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: var(--nds-space-6); }
.nds-footer__col { display: flex; flex-direction: column; gap: var(--nds-space-2); }
.nds-footer__heading { font-size: 13px; line-height: 20px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--nds-text-muted); }
.nds-footer__links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.nds-footer__links a, .nds-footer__base a { display: inline-flex; align-items: center; gap: var(--nds-space-1); min-height: 36px; color: var(--nds-text); text-decoration: none; font-size: 15px; }
.nds-footer__links a:hover, .nds-footer__base a:hover { color: var(--nds-link); text-decoration: underline; text-underline-offset: 3px; }
.nds-footer__base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--nds-space-3); padding-top: var(--nds-space-5); border-top: var(--nds-border-hairline) solid var(--nds-border); color: var(--nds-text-muted); font-size: 14px; }
.nds-footer__base a { min-height: var(--nds-size-touch); color: var(--nds-text-muted); font-size: 14px; }
@media (min-width: 1024px) { .nds-footer__inner { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); padding-left: var(--nds-space-8); padding-right: var(--nds-space-8); } .nds-footer__base { grid-column: 1 / -1; } }
```

## DescriptionList
<!-- meta: group="Content" height=300 -->
Named facts about one thing: role, dates, place, funding. Rows read as term then value. The grid variant turns each fact into a tile with the value large, for a few headline numbers with their sources. In a narrow space, such as a sidebar card under 24rem, each term sits above its value.

**Consumer provides**: `<dl class="nds-dl">` with `<div class="nds-dl__item">` around each `dt` and `dd`. Add `nds-dl--grid` for tiles; a second `dd.nds-dl__note` carries a source or a footnote.

```html preview
<div class="nds-stack" style="--nds-gap: 24px; max-width: 640px;">
  <dl class="nds-dl">
    <div class="nds-dl__item"><dt>Role</dt><dd>Research lead</dd></div>
    <div class="nds-dl__item"><dt>Years</dt><dd>2016 to 2019</dd></div>
    <div class="nds-dl__item"><dt>Partners</dt><dd>Two universities and a city office</dd></div>
  </dl>
  <dl class="nds-dl nds-dl--grid">
    <div class="nds-dl__item"><dt>Houses surveyed</dt><dd>1,200</dd><dd class="nds-dl__note">Field report, 2018</dd></div>
    <div class="nds-dl__item"><dt>Districts</dt><dd>4</dd></div>
    <div class="nds-dl__item"><dt>Citations</dt><dd>310</dd><dd class="nds-dl__note">Crossref</dd></div>
  </dl>
</div>
```

```css
.nds-dl { display: grid; margin: 0; container-type: inline-size; }
.nds-dl__item { display: grid; grid-template-columns: minmax(7rem, 11rem) minmax(0, 1fr); gap: var(--nds-space-4); padding: var(--nds-space-2) 0; border-top: var(--nds-border-hairline) solid var(--nds-border-subtle); }
.nds-dl__item:first-child { border-top: 0; }
.nds-dl dt { color: var(--nds-text-muted); font-size: 14px; line-height: 22px; font-weight: 600; }
.nds-dl dd { margin: 0; font-size: 15px; line-height: 22px; min-width: 0; }
.nds-dl dd.nds-dl__note { grid-column: 2; color: var(--nds-text-muted); font-size: 13px; line-height: 18px; }
.nds-dl--grid { grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: var(--nds-space-3); }
.nds-dl--grid .nds-dl__item { display: flex; flex-direction: column; justify-content: flex-start; gap: var(--nds-space-1); padding: var(--nds-space-4); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); background: var(--nds-surface); }
.nds-dl--grid dt { order: 2; font-size: 13px; line-height: 18px; }
.nds-dl--grid dd { order: 1; font-family: var(--font-display); font-size: 32px; line-height: 40px; font-weight: 700; font-variant-numeric: tabular-nums; }
@container (max-width: 24rem) { .nds-dl:not(.nds-dl--grid) .nds-dl__item { grid-template-columns: minmax(0, 1fr); gap: 0; } .nds-dl:not(.nds-dl--grid) dd.nds-dl__note { grid-column: 1; } }
.nds-dl--grid dd.nds-dl__note { order: 3; font-family: inherit; font-size: 12px; line-height: 16px; font-weight: 400; }
```

## StepList
<!-- meta: group="Content" height=340 -->
How something was done, in order: a method, a recipe, a setup guide. Each step is numbered and joined to the next by a line. Use Stepper instead for progress through a task in an app.

**Consumer provides**: `<ol class="nds-steplist">` with `<li>` holding an `h3.nds-steplist__title` (or a `strong`) and a line of prose.

```html preview
<ol class="nds-steplist" style="max-width: 560px;">
  <li><h3 class="nds-steplist__title">Walk the site with residents</h3><p class="nds-body-sm nds-text-muted">Record where each story is told and who tells it.</p></li>
  <li><h3 class="nds-steplist__title">Place anchors</h3><p class="nds-body-sm nds-text-muted">Tie each story to a wall, a spout or a doorway.</p></li>
  <li><h3 class="nds-steplist__title">Test on the street</h3><p class="nds-body-sm nds-text-muted">Watch three groups use it and fix what stops them.</p></li>
</ol>
```

```css
.nds-steplist { list-style: none; margin: 0; padding: 0; counter-reset: nds-step; }
.nds-steplist > li { position: relative; counter-increment: nds-step; padding: 0 0 var(--nds-space-5) 48px; min-height: 48px; }
.nds-steplist > li::before { content: counter(nds-step); position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 32px; height: 32px; border-radius: var(--nds-radius-sm); border: var(--nds-border-control) solid var(--nds-panel-edge); background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); font-weight: 700; font-size: 14px; font-variant-numeric: tabular-nums; }
.nds-steplist > li:not(:last-child)::after { content: ""; position: absolute; left: 15px; top: 36px; bottom: 4px; width: 2px; background: var(--nds-border); }
.nds-steplist__title { font-size: 16px; line-height: 32px; font-weight: 700; }
```

## Figure
<!-- meta: group="Content" height=420 -->
A photograph or diagram with its caption and credit. A zoom button on the corner opens it in the Lightbox; the caption says what the picture shows, the credit says who made it and under what licence.

**Consumer provides**: `<figure class="nds-figure">` with `nds-figure__media` (the `img` with real `alt`, then an optional `button.nds-figure__zoom` named for the picture) and `figcaption.nds-figure__caption` with an optional `nds-figure__credit`. Set `--nds-figure-ratio` for a fixed crop.

```html preview
<figure class="nds-figure" style="max-width: 420px; --nds-figure-ratio: 4 / 3;">
  <div class="nds-figure__media"><div class="nds-pattern" style="height: 100%;" role="img" aria-label="A courtyard with a stone water spout"></div>
    <button type="button" class="nds-figure__zoom" aria-label="View larger: courtyard with a stone water spout"><i data-nds-icon="expand"></i></button></div>
  <figcaption class="nds-figure__caption">The stone spout in the courtyard, where the first story is anchored. <span class="nds-figure__credit">Photo: Sita Rai, CC BY 4.0</span></figcaption>
</figure>
```

```css
.nds-figure { display: flex; flex-direction: column; gap: var(--nds-space-2); margin: 0; min-width: 0; }
.nds-figure__media { position: relative; overflow: hidden; aspect-ratio: var(--nds-figure-ratio, auto); border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); background: var(--nds-bg-subtle); }
.nds-figure__media > img, .nds-figure__media > picture > img, .nds-figure__media > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.nds-figure__zoom { position: absolute; right: var(--nds-space-2); bottom: var(--nds-space-2); display: grid; place-items: center; width: var(--nds-size-touch); height: var(--nds-size-touch); border: var(--nds-border-hairline) solid var(--nds-border); border-radius: var(--nds-radius-full); background: var(--nds-surface); color: var(--nds-text); box-shadow: var(--nds-shadow-2); cursor: zoom-in; opacity: 0.92; }
.nds-figure__zoom:hover { opacity: 1; background: var(--nds-surface-raised); }
.nds-figure__caption { color: var(--nds-text-muted); font-size: 14px; line-height: 20px; }
.nds-figure__credit { display: block; margin-top: 2px; font-size: 12px; line-height: 16px; }
.nds-figure__credit a { color: inherit; }
```

## Gallery
<!-- meta: group="Content" height=380 -->
A set of Figures. The grid fills the width in even columns; the strip scrolls sideways on phones with snap points, for long sets beside text.

**Consumer provides**: `<div class="nds-gallery">` (or `ul` with `li`s) of `nds-figure`s; `nds-gallery--strip` for the scrolling row; set `--nds-gallery-min` to change the column width (default 14rem). Give the strip `tabindex="0"`, `role="region"` and a label so it can be scrolled from the keyboard.

```html preview
<div class="nds-gallery" style="--nds-gallery-min: 9rem;">
  <figure class="nds-figure" style="--nds-figure-ratio: 1;"><div class="nds-figure__media"><div class="nds-pattern" style="height: 100%;" role="img" aria-label="Workshop"></div></div><figcaption class="nds-figure__caption">Workshop</figcaption></figure>
  <figure class="nds-figure" style="--nds-figure-ratio: 1;"><div class="nds-figure__media"><div class="nds-pattern" style="height: 100%; --nds-pattern-size: 18px;" role="img" aria-label="Survey"></div></div><figcaption class="nds-figure__caption">Survey</figcaption></figure>
  <figure class="nds-figure" style="--nds-figure-ratio: 1;"><div class="nds-figure__media"><div class="nds-pattern" style="height: 100%; --nds-pattern-size: 40px;" role="img" aria-label="Street test"></div></div><figcaption class="nds-figure__caption">Street test</figcaption></figure>
</div>
```

```css
.nds-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--nds-gallery-min, 14rem)), 1fr)); gap: var(--nds-space-4); list-style: none; margin: 0; padding: 0; }
.nds-gallery--strip { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: var(--nds-space-2); scrollbar-width: thin; }
.nds-gallery--strip > * { flex: 0 0 min(80%, var(--nds-gallery-min, 16rem)); scroll-snap-align: start; }
.nds-gallery--strip:focus-visible { outline-offset: 2px; }
```

## VideoEmbed
<!-- meta: group="Content" height=360 -->
A video from another site that loads nothing until someone asks for it: a poster, the title and a play button. Pressing play swaps in the player, so pages stay fast and no third-party cookies are set before then.

**Consumer provides**: `<div class="nds-video">` with a `button.nds-video__poster` (the poster `img` with empty `alt`, `nds-video__play`, and `nds-video__title`) named "Play: " followed by the visible title text, so the spoken name contains what is on screen; on press replace the button with the `iframe` (title set, `allow="autoplay; encrypted-media; picture-in-picture"`).

```html preview
<div class="nds-video" style="max-width: 520px;">
  <button type="button" class="nds-video__poster" aria-label="Play: Stories in the courtyard · 3 min"><span class="nds-pattern" style="position: absolute; inset: 0;" aria-hidden="true"></span><span class="nds-video__play"><i data-nds-icon="play"></i></span><span class="nds-video__title">Stories in the courtyard · 3 min</span></button>
</div>
```

```css
.nds-video { position: relative; aspect-ratio: 16 / 9; overflow: hidden; border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); background: var(--nds-surface-inverse); }
.nds-video > iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.nds-video__poster { position: absolute; inset: 0; display: flex; align-items: flex-end; width: 100%; padding: 0; border: 0; background: transparent; color: #FFFFFF; cursor: pointer; text-align: left; }
.nds-video__poster img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.nds-video__poster::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0.05) 60%); }
.nds-video__play { position: absolute; left: 50%; top: 50%; z-index: 1; display: grid; place-items: center; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; background: var(--nds-accent); color: var(--nds-on-accent); box-shadow: var(--nds-shadow-3); }
.nds-video__play .nds-icon { width: 28px; height: 28px; }
.nds-video__poster:hover .nds-video__play { transform: scale(1.06); }
.nds-video__poster:focus-visible { outline-offset: -4px; }
.nds-video__title { position: relative; z-index: 1; padding: var(--nds-space-4); font-weight: 700; font-size: 15px; line-height: 20px; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6); }
```

## CodeBlock
<!-- meta: group="Content" height=260 -->
Code or a citation to copy: a label for what it is, a copy button, and the text in mono with its line breaks kept. Long lines scroll sideways rather than wrap.

**Consumer provides**: `<div class="nds-code">` with `nds-codeblock__head` (`nds-codeblock__label` and a `button.nds-codeblock__copy` named for what it copies, its label switching to "Copied" for a moment) and a `pre` with a `code` inside. Give the `pre` `tabindex="0"` so it can be scrolled from the keyboard.

```html preview
<div class="nds-codeblock" style="max-width: 560px;">
  <div class="nds-codeblock__head"><span class="nds-codeblock__label">BibTeX</span><button type="button" class="nds-codeblock__copy"><i data-nds-icon="copy" class="nds-icon--sm"></i>Copy BibTeX</button></div>
  <pre tabindex="0"><code>@article{adhikari2024,
  title   = {Stories you can stand inside},
  year    = {2024}
}</code></pre>
</div>
```

```css
.nds-codeblock { overflow: hidden; border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-lg); background: var(--nds-surface-sunken); }
.nds-codeblock__head { display: flex; align-items: center; justify-content: space-between; gap: var(--nds-space-2); min-height: 44px; padding: 0 var(--nds-space-2) 0 var(--nds-space-4); border-bottom: var(--nds-border-hairline) solid var(--nds-border); background: var(--nds-surface); }
.nds-codeblock__label { color: var(--nds-text-muted); font-size: 13px; line-height: 20px; font-weight: 700; }
.nds-codeblock__copy { display: inline-flex; align-items: center; gap: var(--nds-space-1); min-height: 36px; padding: 0 var(--nds-space-3); border: 0; border-radius: var(--nds-radius-md); background: transparent; color: var(--nds-link); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; }
.nds-codeblock__copy:hover { background: color-mix(in srgb, var(--nds-text) 6%, transparent); }
.nds-codeblock__copy.is-copied { color: var(--nds-success-text); }
.nds-codeblock pre { margin: 0; padding: var(--nds-space-4); overflow-x: auto; color: var(--nds-text); font-size: 13px; line-height: 20px; tab-size: 2; }
.nds-codeblock pre:focus-visible { outline-offset: -3px; }
```

## Kbd
<!-- meta: group="Content" height=120 -->
A key to press, shown as a keycap: in hints beside a search field, in menus, and in help text. Join keys of a shortcut with a plus in text, not with markup.

**Consumer provides**: `<kbd class="nds-kbd">`. Hide decorative hints from screen readers with `aria-hidden="true"` when the same shortcut is in `aria-keyshortcuts`.

```html preview
<p class="nds-body">Press <kbd class="nds-kbd">Ctrl</kbd> + <kbd class="nds-kbd">K</kbd> to search, or <kbd class="nds-kbd">/</kbd> anywhere. <kbd class="nds-kbd">Esc</kbd> closes it.</p>
```

```css
.nds-kbd { display: inline-block; min-width: 1.6em; text-align: center; box-shadow: inset 0 -1px 0 var(--nds-border); white-space: nowrap; vertical-align: baseline; }
```

## Lightbox
<!-- meta: group="Overlays" height=520 -->
Looks at one picture of a set as large as the screen allows, with its caption and credit, and moves through the set with buttons, the arrow keys or the thumbnails. Escape or the close button returns focus to the picture that opened it. Always dark, whatever the mode, so pictures read true.

**Consumer provides**: `<dialog class="nds-lightbox" aria-label>` opened with `showModal()`, with `nds-lightbox__bar` (place or title, `nds-lightbox__count`, close), `nds-lightbox__stage` (the `img`, and `nds-lightbox__nav--prev` / `--next` buttons), and `nds-lightbox__foot` (caption, credit, `nds-lightbox__thumbs` with `aria-current` on the shown one). The preview shows it inline (`is-inline`).

```html preview
<dialog class="nds-lightbox is-inline" open aria-label="Courtyard, Patan, 2019">
  <div class="nds-lightbox__bar"><p class="nds-lightbox__title">Patan · 2019</p><span class="nds-lightbox__count">2 of 3</span><button type="button" class="nds-lightbox__btn" aria-label="Close"><i data-nds-icon="close"></i></button></div>
  <div class="nds-lightbox__stage"><div class="nds-pattern" style="width: 60%; aspect-ratio: 4 / 3;" role="img" aria-label="A courtyard with a stone water spout"></div>
    <button type="button" class="nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--prev" aria-label="Previous picture"><i data-nds-icon="chevron-left"></i></button>
    <button type="button" class="nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--next" aria-label="Next picture"><i data-nds-icon="chevron-right"></i></button></div>
  <div class="nds-lightbox__foot"><p class="nds-lightbox__caption">The stone spout, where the first story is anchored.</p><p class="nds-lightbox__credit">Photo: Sita Rai, CC BY 4.0</p>
    <div class="nds-lightbox__thumbs"><button type="button" aria-label="Show picture 1"><span class="nds-pattern" style="display: block; height: 100%;"></span></button><button type="button" aria-label="Show picture 2" aria-current="true"><span class="nds-pattern" style="display: block; height: 100%;"></span></button><button type="button" aria-label="Show picture 3"><span class="nds-pattern" style="display: block; height: 100%;"></span></button></div></div>
</dialog>
```

```css
.nds-lightbox { position: fixed; inset: 0; width: 100vw; max-width: 100vw; height: 100dvh; max-height: 100dvh; margin: 0; padding: 0; border: 0; display: none; flex-direction: column; background: rgba(12, 13, 14, 0.96); color: #F2F2F2; }
.nds-lightbox[open] { display: flex; animation: nds-fade-in var(--nds-duration-base) var(--nds-ease-standard); }
.nds-lightbox::backdrop { background: rgba(12, 13, 14, 0.9); }
.nds-lightbox.is-inline { position: relative; width: 100%; height: 480px; max-height: none; border-radius: var(--nds-radius-lg); }
.nds-lightbox__bar { display: flex; align-items: center; gap: var(--nds-space-3); padding: var(--nds-space-2) var(--nds-space-4); border-bottom: 1px solid rgba(255, 255, 255, 0.14); }
.nds-lightbox__title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; font-size: 15px; line-height: 22px; }
.nds-lightbox__count { color: #C9CCCF; font-size: 13px; font-variant-numeric: tabular-nums; }
.nds-lightbox__btn { display: grid; place-items: center; width: var(--nds-size-touch); height: var(--nds-size-touch); border: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.1); color: #FFFFFF; cursor: pointer; }
.nds-lightbox__btn:hover { background: rgba(255, 255, 255, 0.22); }
.nds-lightbox__btn:focus-visible, .nds-lightbox__thumbs button:focus-visible { outline: 3px solid #FFFFFF; outline-offset: 2px; }
.nds-lightbox__stage { position: relative; flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: var(--nds-space-4) var(--nds-space-16); }
.nds-lightbox__stage > img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: var(--nds-radius-sm); box-shadow: 0 24px 48px rgba(0, 0, 0, 0.5); }
.nds-lightbox__stage.is-zoomed { display: block; overflow: auto; padding: var(--nds-space-4); }
.nds-lightbox__stage.is-zoomed > img { max-width: none; max-height: none; width: min(1600px, 200%); margin: 0 auto; }
.nds-lightbox__nav { position: absolute; top: 50%; margin-top: -22px; }
.nds-lightbox__nav--prev { left: var(--nds-space-3); }
.nds-lightbox__nav--next { right: var(--nds-space-3); }
.nds-lightbox__foot { display: flex; flex-direction: column; gap: var(--nds-space-1); padding: var(--nds-space-3) var(--nds-space-4) var(--nds-space-4); border-top: 1px solid rgba(255, 255, 255, 0.14); }
.nds-lightbox__caption { max-width: 48rem; font-size: 15px; line-height: 22px; color: #F2F2F2; }
.nds-lightbox__credit { font-size: 13px; line-height: 18px; color: #C9CCCF; }
.nds-lightbox__credit a { color: inherit; }
.nds-lightbox__thumbs { display: flex; gap: var(--nds-space-2); overflow-x: auto; padding: var(--nds-space-2) 2px 2px; }
.nds-lightbox__thumbs button { flex: none; width: 72px; height: 52px; padding: 0; overflow: hidden; border: 2px solid transparent; border-radius: var(--nds-radius-sm); background: #2A2C2E; opacity: 0.6; cursor: pointer; }
.nds-lightbox__thumbs button img { display: block; width: 100%; height: 100%; object-fit: cover; }
.nds-lightbox__thumbs button:hover { opacity: 0.9; }
.nds-lightbox__thumbs button[aria-current="true"] { border-color: #FFFFFF; opacity: 1; }
@media (max-width: 639px) { .nds-lightbox__stage { padding: var(--nds-space-3); } .nds-lightbox__nav { top: auto; bottom: var(--nds-space-3); margin: 0; } }
```

## CommandPalette
<!-- meta: group="Overlays" height=480 -->
Search the whole site or app from one box and jump to a result with the keyboard: pages, papers, projects, links. Opens with Ctrl K (Cmd K on a Mac) or slash; arrow keys move through results, Enter opens one, Escape closes and returns focus.

**Consumer provides**: `<dialog class="nds-command" aria-label>` opened with `showModal()`, with `nds-command__field` (the search icon, an `input role="combobox" aria-controls aria-activedescendant aria-expanded`, and an Esc hint), `nds-command__list` (`role="listbox"`) holding `nds-command__group` labels and `nds-command__option` rows (`role="option"`, `aria-selected` on the active one), an empty line `nds-command__empty`, and a `nds-command__foot` of key hints. The preview shows it inline (`is-inline`).

```html preview
<dialog class="nds-command is-inline" open aria-label="Search the site">
  <div class="nds-command__field"><i data-nds-icon="search"></i><input type="text" role="combobox" aria-label="Search pages, papers and projects" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant="cmd-o2" value="court"><kbd class="nds-kbd" aria-hidden="true">Esc</kbd></div>
  <div class="nds-command__list" id="cmd-list" role="listbox" aria-label="Results">
    <p class="nds-command__group" role="presentation">Pages</p>
    <div class="nds-command__option" role="option" id="cmd-o1" aria-selected="false"><i data-nds-icon="file"></i><span class="nds-command__text"><span class="nds-command__title">Research</span><span class="nds-command__sub">Case studies</span></span></div>
    <p class="nds-command__group" role="presentation">Projects</p>
    <div class="nds-command__option" role="option" id="cmd-o2" aria-selected="true"><i data-nds-icon="map-pin"></i><span class="nds-command__text"><span class="nds-command__title">Courtyard stories</span><span class="nds-command__sub">AR narratives, Patan</span></span><i data-nds-icon="arrow-right" class="nds-command__go"></i></div>
  </div>
  <div class="nds-command__foot" aria-hidden="true"><span><kbd class="nds-kbd">↑</kbd> <kbd class="nds-kbd">↓</kbd> move</span><span><kbd class="nds-kbd">Enter</kbd> open</span><span><kbd class="nds-kbd">Esc</kbd> close</span></div>
</dialog>
```

```css
.nds-command { width: min(40rem, calc(100vw - 24px)); max-height: min(36rem, calc(100dvh - 96px)); margin: 10vh auto auto; padding: 0; display: none; flex-direction: column; overflow: hidden; border: var(--nds-border-panel) solid var(--nds-panel-edge); border-radius: var(--nds-radius-xl); background: var(--nds-surface-raised); color: var(--nds-text); box-shadow: var(--nds-shadow-4); }
.nds-command[open] { display: flex; animation: nds-scale-in var(--nds-duration-base) var(--nds-ease-enter); }
.nds-command::backdrop { background: var(--nds-scrim); -webkit-backdrop-filter: blur(var(--nds-blur-scrim)); backdrop-filter: blur(var(--nds-blur-scrim)); }
.nds-command.is-inline { position: relative; margin: 0; width: 100%; max-width: 40rem; }
.nds-command__field { display: flex; align-items: center; gap: var(--nds-space-3); min-height: 56px; padding: 0 var(--nds-space-4); border-bottom: var(--nds-border-hairline) solid var(--nds-border); color: var(--nds-text-muted); }
.nds-command__field input { flex: 1; min-width: 0; border: 0; background: transparent; color: var(--nds-text); font: inherit; font-size: 17px; line-height: 24px; padding: var(--nds-space-3) 0; }
.nds-command__field input:focus { outline: none; }
.nds-command__field:focus-within { box-shadow: inset 0 -2px 0 var(--nds-primary); }
.nds-command__list { flex: 1; min-height: 0; overflow-y: auto; padding: var(--nds-space-2); overscroll-behavior: contain; }
.nds-command__group { padding: var(--nds-space-3) var(--nds-space-3) var(--nds-space-1); color: var(--nds-text-muted); font-size: 12px; line-height: 16px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
.nds-command__option { display: flex; align-items: center; gap: var(--nds-space-3); min-height: 48px; padding: var(--nds-space-2) var(--nds-space-3); border-radius: var(--nds-radius-md); color: var(--nds-text); cursor: pointer; }
.nds-command__option > .nds-icon:first-child { color: var(--nds-text-muted); flex: none; }
.nds-command__option:hover { background: color-mix(in srgb, var(--nds-text) 5%, transparent); }
.nds-command__option[aria-selected="true"] { background: var(--nds-primary-subtle); color: var(--nds-on-primary-subtle); box-shadow: inset 3px 0 0 var(--nds-primary); }
.nds-command__option[aria-selected="true"] > .nds-icon { color: inherit; }
.nds-command__text { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.nds-command__title { font-weight: 600; font-size: 15px; line-height: 20px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nds-command__sub { color: var(--nds-text-muted); font-size: 13px; line-height: 18px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nds-command__option[aria-selected="true"] .nds-command__sub { color: inherit; }
.nds-command__go { visibility: hidden; }
.nds-command__option[aria-selected="true"] .nds-command__go { visibility: visible; }
.nds-command__empty { padding: var(--nds-space-8) var(--nds-space-4); text-align: center; color: var(--nds-text-muted); }
.nds-command__foot { display: flex; flex-wrap: wrap; gap: var(--nds-space-4); padding: var(--nds-space-2) var(--nds-space-4); border-top: var(--nds-border-hairline) solid var(--nds-border); color: var(--nds-text-muted); font-size: 12px; line-height: 20px; }
@media (max-width: 639px) { .nds-command { margin-top: var(--nds-space-4); max-height: calc(100dvh - 32px); } .nds-command__foot { display: none; } }
```
