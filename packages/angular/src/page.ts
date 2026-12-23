import {
  ChangeDetectionStrategy, Component, Directive, ElementRef, PLATFORM_ID, booleanAttribute, computed, effect, inject, input, model, numberAttribute, output, signal, viewChild,
} from '@angular/core';
import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { copyText, dlClass, entryClass, galleryClass, pageSectionClass, wrapIndex } from '@nirmal/design-system-core';
import { NdsIcon } from './icon.js';
import { ndsId } from './util.js';

/* ---------------------------------------------------------------- page */

/** The first focusable thing on the page: <a ndsSkipLink href="#content">Skip to content</a>. */
@Directive({ selector: 'a[ndsSkipLink]', host: { 'class': 'nds-skip-link' } })
export class NdsSkipLink {}

/** The page header's action row: <div ndsPageHeaderActions>. */
@Directive({ selector: '[ndsPageHeaderActions]', host: { 'class': 'nds-page-header__actions' } })
export class NdsPageHeaderActions {}
/** The page header's aside: <aside ndsPageHeaderAside aria-label="At a glance">. */
@Directive({ selector: '[ndsPageHeaderAside]', host: { 'class': 'nds-page-header__aside' } })
export class NdsPageHeaderAside {}

/** The top of a content page: <header ndsPageHeader title="..." lede="...">. Project [ndsPageHeaderActions] and [ndsPageHeaderAside]. */
@Component({
  selector: 'header[ndsPageHeader]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-page-header' },
  template: `<div class="nds-page-header__main">
      @if (overline()) {<p class="nds-overline nds-page-header__overline">{{ overline() }}</p>}
      <h1 class="nds-h1">{{ title() }}</h1>
      @if (lede()) {<div class="nds-page-header__lede">{{ lede() }}</div>}
      <ng-content />
      <ng-content select="[ndsPageHeaderActions]" />
    </div>
    <ng-content select="[ndsPageHeaderAside]" />`,
})
export class NdsPageHeader {
  readonly overline = input<string>();
  readonly title = input.required<string>();
  readonly lede = input<string>();
}

/** A titled part of a page: <section ndsPageSection title="Teaching" note="Winter 2027">. */
@Component({
  selector: 'section[ndsPageSection]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.aria-labelledby]': 'hid()', '[attr.id]': 'sectionId() ?? null' },
  template: `<div class="nds-page-section__head">
      @switch (level()) {
        @case (3) {<h3 class="nds-h3" [id]="hid()">{{ title() }}</h3>}
        @case (4) {<h4 class="nds-h3" [id]="hid()">{{ title() }}</h4>}
        @default {<h2 class="nds-h3" [id]="hid()">{{ title() }}</h2>}
      }
      @if (note()) {<p class="nds-page-section__note">{{ note() }}</p>}
    </div>
    <div class="nds-page-section__body"><ng-content /></div>`,
})
export class NdsPageSection {
  readonly title = input.required<string>();
  readonly note = input<string>();
  readonly level = input(2, { transform: numberAttribute });
  readonly stacked = input(false, { transform: booleanAttribute });
  /** The section's own id, if it has one; the heading's id is derived from it. */
  readonly sectionId = input<string>();
  private auto = ndsId();
  protected hid = computed(() => (this.sectionId() ? this.sectionId() + '-title' : this.auto));
  protected cls = computed(() => pageSectionClass(this.stacked()));
}

/** Dated items in a column: <ol ndsEntryList>. */
@Directive({ selector: 'ol[ndsEntryList], ul[ndsEntryList]', host: { 'class': 'nds-entries' } })
export class NdsEntryList {}

/** One dated item: <li ndsEntry meta="2022" title="PhD defended" [milestone]="true">. */
@Component({
  selector: 'li[ndsEntry]',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<ng-template #t>@if (href()) {<a [attr.href]="href()">{{ title() }}</a>} @else {{{ title() }}}</ng-template>
    @if (meta()) {<p class="nds-entry__meta">{{ meta() }}</p>}
    <div class="nds-entry__body">
      @if (title()) {
        @switch (level()) {
          @case (2) {<h2 class="nds-entry__title"><ng-container [ngTemplateOutlet]="t" /></h2>}
          @case (4) {<h4 class="nds-entry__title"><ng-container [ngTemplateOutlet]="t" /></h4>}
          @default {<h3 class="nds-entry__title"><ng-container [ngTemplateOutlet]="t" /></h3>}
        }
      }
      @if (sub()) {<p class="nds-entry__sub">{{ sub() }}</p>}
      <ng-content />
    </div>`,
})
export class NdsEntry {
  readonly meta = input<string>();
  readonly title = input<string>();
  readonly sub = input<string>();
  readonly href = input<string>();
  readonly milestone = input(false, { transform: booleanAttribute });
  readonly level = input(3, { transform: numberAttribute });
  protected cls = computed(() => entryClass(this.milestone()));
}

export interface FooterLink { label: string; href: string; external?: boolean }
export interface FooterColumn { label: string; links: FooterLink[] }
/** The footer's intro block: <div ndsFooterIntro>. */
@Directive({ selector: '[ndsFooterIntro]', host: { 'class': 'nds-footer__intro' } })
export class NdsFooterIntro {}
/** The footer's base row: <div ndsFooterBase>. */
@Directive({ selector: '[ndsFooterBase]', host: { 'class': 'nds-footer__base' } })
export class NdsFooterBase {}
/** The foot of every page: <footer ndsSiteFooter [columns]="...">. Project [ndsFooterIntro] and [ndsFooterBase]. */
@Component({
  selector: 'footer[ndsSiteFooter]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-footer' },
  template: `<div class="nds-footer__inner">
    <ng-content select="[ndsFooterIntro]" />
    <div class="nds-footer__cols">
      @for (c of columns(); track c.label; let ci = $index) {
        <nav class="nds-footer__col" [attr.aria-labelledby]="id + '-' + ci">
          <h2 class="nds-footer__heading" [id]="id + '-' + ci">{{ c.label }}</h2>
          <ul class="nds-footer__links">
            @for (l of c.links; track l.href + l.label) {
              <li>@if (l.external) {<a [attr.href]="l.href" target="_blank" rel="noopener noreferrer">{{ l.label }}<svg ndsIcon="external" [size]="'sm'"></svg><span class="nds-visually-hidden"> (opens in a new tab)</span></a>}
                @else {<a [attr.href]="l.href" (click)="navigate.emit({ link: l, event: $event })">{{ l.label }}</a>}</li>
            }
          </ul>
        </nav>
      }
    </div>
    <ng-content />
    <ng-content select="[ndsFooterBase]" />
  </div>`,
})
export class NdsSiteFooter {
  readonly columns = input.required<FooterColumn[]>();
  readonly navigate = output<{ link: FooterLink; event: MouseEvent }>();
  protected id = ndsId();
}

/* ---------------------------------------------------------------- content */

export interface DescriptionItem { term: string; value: string; note?: string }
/** Named facts about one thing: <dl ndsDescriptionList [items]="..." [grid]="true">, or project <div ndsDescriptionRow> rows. */
@Component({
  selector: 'dl[ndsDescriptionList]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `@for (it of items() ?? []; track $index) {<div class="nds-dl__item"><dt>{{ it.term }}</dt><dd>{{ it.value }}</dd>@if (it.note) {<dd class="nds-dl__note">{{ it.note }}</dd>}</div>}<ng-content />`,
})
export class NdsDescriptionList {
  readonly items = input<DescriptionItem[]>();
  readonly grid = input(false, { transform: booleanAttribute });
  protected cls = computed(() => dlClass(this.grid()));
}
/** One fact: <div ndsDescriptionRow term="Role">Research lead</div>. */
@Component({
  selector: 'div[ndsDescriptionRow]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-dl__item' },
  template: `<dt>{{ term() }}</dt><dd><ng-content /></dd>@if (note()) {<dd class="nds-dl__note">{{ note() }}</dd>}`,
})
export class NdsDescriptionRow {
  readonly term = input.required<string>();
  readonly note = input<string>();
}

/** How something was done, in order: <ol ndsStepList><li ndsStep title="...">...</li></ol>. */
@Directive({ selector: 'ol[ndsStepList]', host: { 'class': 'nds-steplist' } })
export class NdsStepList {}
@Component({
  selector: 'li[ndsStep]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@switch (level()) {
      @case (2) {<h2 class="nds-steplist__title">{{ title() }}</h2>}
      @case (4) {<h4 class="nds-steplist__title">{{ title() }}</h4>}
      @default {<h3 class="nds-steplist__title">{{ title() }}</h3>}
    }<ng-content />`,
})
export class NdsStep {
  readonly title = input.required<string>();
  readonly level = input(3, { transform: numberAttribute });
}

/** A picture with its caption and credit: <figure ndsFigure src="..." alt="..." caption="..." [zoomable]="true" (zoom)="...">. Project [ndsFigureMedia] to replace the img. */
@Component({
  selector: 'figure[ndsFigure]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-figure', '[style.--nds-figure-ratio]': 'ratio() ?? null' },
  template: `<div class="nds-figure__media">
      @if (src()) {<img [attr.src]="src()" [attr.alt]="alt()" [attr.width]="width() ?? null" [attr.height]="height() ?? null" [attr.loading]="eager() ? null : 'lazy'" decoding="async" [style.cursor]="zoomable() ? 'zoom-in' : null" (click)="zoomable() && zoom.emit()" />}
      @else {<ng-content select="[ndsFigureMedia]" />}
      @if (zoomable()) {<button type="button" class="nds-figure__zoom" [attr.aria-label]="zoomLabel() ?? 'View larger: ' + alt()" (click)="zoom.emit()"><svg ndsIcon="expand"></svg></button>}
    </div>
    @if (caption() || credit()) {<figcaption class="nds-figure__caption">{{ caption() }}@if (credit()) {<span class="nds-figure__credit">{{ credit() }}</span>}</figcaption>}`,
})
export class NdsFigure {
  readonly src = input<string>();
  readonly alt = input('');
  readonly caption = input<string>();
  readonly credit = input<string>();
  readonly ratio = input<string>();
  readonly width = input<number>();
  readonly height = input<number>();
  readonly eager = input(false, { transform: booleanAttribute });
  readonly zoomable = input(false, { transform: booleanAttribute });
  readonly zoomLabel = input<string>();
  readonly zoom = output<void>();
}

/** A set of Figures: <div ndsGallery>, or <div ndsGallery [strip]="true" label="Photos">. */
@Directive({
  selector: '[ndsGallery]',
  host: { '[class]': 'cls()', '[attr.role]': 'strip() ? "region" : null', '[attr.tabindex]': 'strip() ? 0 : null', '[attr.aria-label]': 'label() ?? null', '[style.--nds-gallery-min]': 'min() ?? null' },
})
export class NdsGallery {
  readonly strip = input(false, { transform: booleanAttribute });
  readonly label = input<string>();
  readonly min = input<string>();
  protected cls = computed(() => galleryClass(this.strip()));
}

/** A video from another site that loads nothing until play is pressed: <div ndsVideoEmbed title="..." src="...">. */
@Component({
  selector: 'div[ndsVideoEmbed]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-video' },
  template: `@if (playing()) {<iframe [src]="trusted()" [title]="title()" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>}
    @else {<button type="button" class="nds-video__poster" [attr.aria-label]="'Play: ' + (meta() ? title() + ' · ' + meta() : title())" (click)="playing.set(true)">
      @if (poster()) {<img [attr.src]="poster()" alt="" loading="lazy" decoding="async" />}
      <span class="nds-video__play"><svg ndsIcon="play"></svg></span>
      <span class="nds-video__title">{{ meta() ? title() + ' · ' + meta() : title() }}</span>
    </button>}`,
})
export class NdsVideoEmbed {
  readonly title = input.required<string>();
  /** The player address; it must be an address you trust, since it is loaded as given. */
  readonly src = input.required<string>();
  readonly poster = input<string>();
  readonly meta = input<string>();
  protected playing = signal(false);
  private sanitizer = inject(DomSanitizer);
  protected trusted = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.src()));
}

/** Code or a citation to copy: <div ndsCodeBlock label="BibTeX" [code]="bib">. */
@Component({
  selector: 'div[ndsCodeBlock]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-codeblock' },
  template: `<div class="nds-codeblock__head">
      <span class="nds-codeblock__label">{{ label() }}</span>
      <button type="button" class="nds-codeblock__copy" [class.is-copied]="copied()" (click)="copy()"><svg [ndsIcon]="copied() ? 'check' : 'copy'" [size]="'sm'"></svg>{{ copied() ? copiedLabel() : (copyLabel() ?? 'Copy ' + label()) }}</button>
    </div>
    <pre tabindex="0"><code>{{ code() }}</code></pre>
    <span class="nds-visually-hidden" role="status">{{ copied() ? copiedLabel() : '' }}</span>`,
})
export class NdsCodeBlock {
  readonly label = input.required<string>();
  readonly code = input.required<string>();
  readonly copyLabel = input<string>();
  readonly copiedLabel = input('Copied');
  readonly copiedChange = output<boolean>();
  protected copied = signal(false);
  private timer: ReturnType<typeof setTimeout> | undefined;
  async copy() {
    const ok = await copyText(this.code());
    this.copiedChange.emit(ok);
    if (!ok) return;
    this.copied.set(true); clearTimeout(this.timer);
    this.timer = setTimeout(() => this.copied.set(false), 2000);
  }
}

/** A key to press: <kbd ndsKbd>K</kbd>. */
@Directive({ selector: 'kbd[ndsKbd]', host: { 'class': 'nds-kbd' } })
export class NdsKbd {}

/* ---------------------------------------------------------------- overlays */

@Directive()
abstract class NativeModal {
  protected browser = isPlatformBrowser(inject(PLATFORM_ID));
  /** Two-way: [(open)]. */
  readonly open = model(false);
  readonly closed = output<void>();
  protected dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');
  private back: Element | null = null;
  private prevOverflow = '';
  constructor() {
    effect(() => {
      const open = this.open();
      if (!this.browser) return;
      const d = this.dlg().nativeElement;
      if (open && !d.open) { this.back = document.activeElement; d.showModal?.(); this.prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; }
      if (!open && d.open) d.close();
    });
  }
  protected onClose() { document.documentElement.style.overflow = this.prevOverflow; this.open.set(false); this.closed.emit(); (this.back as HTMLElement | null)?.focus?.(); }
  protected close() { this.dlg().nativeElement.close(); }
}

export interface LightboxItem { src: string; alt: string; thumb?: string; title?: string; caption?: string; credit?: string }
/** One picture of a set as large as the screen allows: <nds-lightbox [(open)]="o" [items]="photos" [(index)]="i" />. */
@Component({
  selector: 'nds-lightbox',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display: contents' },
  template: `<dialog #dlg class="nds-lightbox" [attr.aria-label]="item()?.alt || 'Picture'" (close)="onClose()" (keydown)="key($event)">
    <div class="nds-lightbox__bar">
      <p class="nds-lightbox__title">{{ item()?.title }}</p>
      @if (items().length > 1) {<span class="nds-lightbox__count">{{ at() + 1 }} of {{ items().length }}</span>}
      <button type="button" class="nds-lightbox__btn" [attr.aria-label]="zoomed() ? 'Fit to screen' : 'Zoom to full size'" [attr.aria-pressed]="zoomed()" (click)="zoomed.set(!zoomed())"><svg [ndsIcon]="zoomed() ? 'collapse' : 'expand'"></svg></button>
      <button type="button" class="nds-lightbox__btn" [attr.aria-label]="closeLabel()" (click)="close()"><svg ndsIcon="close"></svg></button>
    </div>
    <div class="nds-lightbox__stage" [class.is-zoomed]="zoomed()" (click)="$event.target === $event.currentTarget && close()">
      @if (open() && item(); as it) {<img [attr.src]="it.src" [attr.alt]="it.alt" [style.cursor]="zoomed() ? 'zoom-out' : 'zoom-in'" (click)="zoomed.set(!zoomed())" />}
      @if (items().length > 1) {
        <button type="button" class="nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--prev" aria-label="Previous picture" (click)="go(index() - 1)"><svg ndsIcon="chevron-left"></svg></button>
        <button type="button" class="nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--next" aria-label="Next picture" (click)="go(index() + 1)"><svg ndsIcon="chevron-right"></svg></button>
      }
    </div>
    <div class="nds-lightbox__foot">
      @if (item()?.caption) {<p class="nds-lightbox__caption">{{ item()?.caption }}</p>}
      @if (item()?.credit) {<p class="nds-lightbox__credit">{{ item()?.credit }}</p>}
      @if (items().length > 1) {<div class="nds-lightbox__thumbs">
        @for (it of items(); track it.src + $index; let i = $index) {<button type="button" [attr.aria-label]="'Show picture ' + (i + 1)" [attr.aria-current]="i === at() ? 'true' : null" (click)="go(i)">@if (open()) {<img [attr.src]="it.thumb ?? it.src" alt="" loading="lazy" />}</button>}
      </div>}
    </div>
  </dialog>`,
})
export class NdsLightbox extends NativeModal {
  readonly items = input.required<LightboxItem[]>();
  /** Two-way: [(index)]. */
  readonly index = model(0);
  readonly closeLabel = input('Close');
  protected zoomed = signal(false);
  protected at = computed(() => wrapIndex(this.index(), this.items().length));
  protected item = computed<LightboxItem | undefined>(() => this.items()[this.at()]);
  protected go(i: number) { this.zoomed.set(false); this.index.set(wrapIndex(i, this.items().length)); }
  protected override onClose() { this.zoomed.set(false); super.onClose(); }
  protected key(e: KeyboardEvent) {
    const n = this.items().length;
    if (e.key === 'ArrowRight' && n > 1) { e.preventDefault(); this.go(this.index() + 1); }
    else if (e.key === 'ArrowLeft' && n > 1) { e.preventDefault(); this.go(this.index() - 1); }
    else if (e.key.toLowerCase() === 'z' && !e.metaKey && !e.ctrlKey) this.zoomed.set(!this.zoomed());
  }
}

export interface CommandItem { id: string; title: string; sub?: string; icon?: string; href?: string }
export interface CommandGroup { label: string; items: CommandItem[] }
/** Search everything from one box: <nds-command-palette [(open)]="o" [(query)]="q" [groups]="results" (selected)="go($event)" />. */
@Component({
  selector: 'nds-command-palette',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display: contents' },
  template: `<dialog #dlg class="nds-command" [attr.aria-label]="label()" (close)="onClose()" (click)="$event.target === $event.currentTarget && close()">
    <div class="nds-command__field">
      <svg ndsIcon="search"></svg>
      <input type="text" role="combobox" [attr.aria-label]="inputLabel()" [attr.aria-expanded]="flat().length > 0" [attr.aria-controls]="id + '-list'" aria-autocomplete="list"
        [attr.aria-activedescendant]="cur() >= 0 ? id + '-o' + cur() : null" [value]="query()" [attr.placeholder]="placeholder() ?? null" autocomplete="off" spellcheck="false"
        (input)="setQuery($event)" (keydown)="key($event)" />
      <kbd class="nds-kbd" aria-hidden="true">Esc</kbd>
    </div>
    <div class="nds-command__list" [id]="id + '-list'" role="listbox" aria-label="Results">
      @for (g of numbered(); track g.label; let gi = $index) {
        @if (g.items.length) {<div role="group" [attr.aria-labelledby]="id + '-g' + gi">
          <p class="nds-command__group" [id]="id + '-g' + gi">{{ g.label }}</p>
          @for (o of g.items; track o.item.id) {
            <div [id]="id + '-o' + o.i" role="option" [attr.aria-selected]="o.i === cur()" class="nds-command__option" (mousemove)="o.i !== cur() && active.set(o.i)" (click)="selected.emit(o.item)">
              <svg [ndsIcon]="o.item.icon ?? 'file'"></svg>
              <span class="nds-command__text"><span class="nds-command__title">{{ o.item.title }}</span>@if (o.item.sub) {<span class="nds-command__sub">{{ o.item.sub }}</span>}</span>
              <svg ndsIcon="arrow-right" [extraClass]="'nds-command__go'"></svg>
            </div>
          }
        </div>}
      }
    </div>
    @if (!flat().length) {<p class="nds-command__empty" role="status">{{ emptyText() }}</p>}
    @if (hints()) {<div class="nds-command__foot" aria-hidden="true"><span><kbd class="nds-kbd">↑</kbd> <kbd class="nds-kbd">↓</kbd> move</span><span><kbd class="nds-kbd">Enter</kbd> open</span><span><kbd class="nds-kbd">Esc</kbd> close</span></div>}
  </dialog>`,
})
export class NdsCommandPalette extends NativeModal {
  readonly label = input('Search');
  readonly inputLabel = input('Search');
  readonly placeholder = input<string>();
  /** Two-way: [(query)]. */
  readonly query = model('');
  /** Already filtered for the query. */
  readonly groups = input.required<CommandGroup[]>();
  readonly emptyText = input('Nothing matches that search.');
  readonly hints = input(true, { transform: booleanAttribute });
  readonly selected = output<CommandItem>();
  protected id = ndsId();
  protected active = signal(0);
  protected flat = computed(() => this.groups().flatMap((g) => g.items));
  protected cur = computed(() => (this.flat().length ? wrapIndex(this.active(), this.flat().length) : -1));
  protected numbered = computed(() => { let k = -1; return this.groups().map((g) => ({ label: g.label, items: g.items.map((item) => ({ item, i: ++k })) })); });
  constructor() {
    super();
    effect(() => { this.query(); this.flat(); this.active.set(0); });
    effect(() => { const c = this.cur(); if (this.browser && c >= 0) queueMicrotask(() => document.getElementById(this.id + '-o' + c)?.scrollIntoView?.({ block: 'nearest' })); });
  }
  protected setQuery(e: Event) { this.query.set((e.target as HTMLInputElement).value); }
  protected key(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') { e.preventDefault(); this.active.set(this.cur() + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.active.set(this.cur() - 1); }
    else if (e.key === 'Enter' && this.cur() >= 0) { e.preventDefault(); this.selected.emit(this.flat()[this.cur()]); }
  }
}
