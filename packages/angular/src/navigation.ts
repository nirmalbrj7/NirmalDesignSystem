import { ChangeDetectionStrategy, Component, Directive, TemplateRef, booleanAttribute, computed, contentChildren, inject, input, model, numberAttribute, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { pageItems, rovingIndex } from '@nirmal/design-system-core';
import { NdsIcon } from './icon.js';
import { NdsLogo } from './brand.js';
import { ndsId } from './util.js';

export interface NavLink { label: string; href: string; current?: boolean; icon?: string; badge?: string | number; primary?: boolean }

/** The top app bar: <header ndsNavBar title="..." [links]="...">. Project [ndsNavStart] and [ndsNavActions]. */
@Component({
  selector: 'header[ndsNavBar]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-navbar', '[class.nds-navbar--glass]': 'glass()' },
  template: `<ng-content select="[ndsNavStart]" />
    @if (title()) {<span class="nds-navbar__title">{{ title() }}</span>}
    @if (links()) {<nav class="nds-navbar__nav" [attr.aria-label]="navLabel()">
      @for (l of links(); track l.href + l.label) {<a [attr.href]="l.href" [attr.aria-current]="l.current ? 'page' : null" (click)="navigate.emit({ link: l, event: $event })">{{ l.label }}</a>}
    </nav>}
    <ng-content select="[ndsNavActions]" />`,
})
export class NdsNavBar {
  readonly title = input<string>();
  readonly links = input<NavLink[]>();
  /** Glass material, for bars over scrolling content or maps. */
  readonly glass = input(false, { transform: booleanAttribute });
  readonly navLabel = input('Main');
  readonly navigate = output<{ link: NavLink; event: MouseEvent }>();
}
/** The right-hand action group of a NavBar. */
@Directive({ selector: '[ndsNavActions]', host: { 'class': 'nds-navbar__actions' } })
export class NdsNavActions {}

/** The logo lockup as a home link, for the NavBar's start: <a ndsNavBarBrand ndsNavStart href="/">. */
@Component({
  selector: 'a[ndsNavBarBrand]',
  imports: [NdsLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-logo', '[style.--nds-logo-size]': 'size() + "px"', '[attr.aria-label]': 'label()' },
  template: `<span ndsLogo [size]="size()" aria-hidden="true"></span><span class="nds-logo__word">Nirmal</span>`,
})
export class NdsNavBarBrand {
  readonly label = input('Nirmal home');
  readonly size = input(32, { transform: numberAttribute });
}

/** Side navigation for five or more destinations. */
@Component({
  selector: 'nav[ndsSidebar]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-sidebar', '[class.nds-sidebar--rail]': 'rail()', '[attr.aria-label]': 'label()' },
  template: `@for (g of groups(); track $index) {
    @if (g.label && !rail()) {<p class="nds-sidebar__group">{{ g.label }}</p>}
    @for (it of g.items; track it.href + it.label) {
      <a [attr.href]="it.href" [attr.aria-current]="it.current ? 'page' : null" [attr.aria-label]="rail() ? it.label : null" (click)="navigate.emit({ link: it, event: $event })">@if (it.icon) {<svg [ndsIcon]="it.icon"></svg>}@if (!rail()) {{{ it.label }}@if (it.badge != null) {<span class="nds-badge nds-badge--primary">{{ it.badge }}</span>}}</a>
    }
  }`,
})
export class NdsSidebar {
  readonly label = input.required<string>();
  readonly groups = input.required<Array<{ label?: string; items: NavLink[] }>>();
  /** The 72px icon rail. Labels become aria-labels. */
  readonly rail = input(false, { transform: booleanAttribute });
  readonly navigate = output<{ link: NavLink; event: MouseEvent }>();
}

/** Three to five destinations on phones, always icon and label. */
@Component({
  selector: 'nav[ndsBottomNav]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-bottomnav', '[attr.aria-label]': 'label()' },
  template: `@for (it of items(); track it.href + it.label) {<a [attr.href]="it.href" [class.nds-bottomnav__primary]="!!it.primary" [attr.aria-current]="it.current ? 'page' : null" (click)="navigate.emit({ link: it, event: $event })">@if (it.icon) {<svg [ndsIcon]="it.icon"></svg>}<span>{{ it.label }}</span></a>}`,
})
export class NdsBottomNav {
  readonly label = input('Main');
  readonly items = input.required<NavLink[]>();
  readonly navigate = output<{ link: NavLink; event: MouseEvent }>();
}

/** One tab's panel content: <ng-template ndsTabPanel="overview">...</ng-template>. */
@Directive({ selector: 'ng-template[ndsTabPanel]' })
export class NdsTabPanel {
  readonly ndsTabPanel = input.required<string>();
  readonly template = inject(TemplateRef);
}
export interface TabItem { id: string; label: string; badge?: string | number; content?: string }

/** Related views of one object. Arrow keys move between tabs; Home and End jump. */
@Component({
  selector: 'nds-tabs',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-tabs' },
  template: `<div class="nds-tabs__list" role="tablist" [attr.aria-label]="label()">
      @for (t of tabs(); track t.id; let i = $index) {
        <button type="button" role="tab" [id]="base + '-t-' + t.id" [attr.aria-controls]="base + '-p-' + t.id" [attr.aria-selected]="current() === t.id"
          [attr.tabindex]="current() === t.id ? 0 : -1" (click)="value.set(t.id)" (keydown)="key($event, i)">{{ t.label }}@if (t.badge != null) { <span class="nds-badge">{{ t.badge }}</span>}</button>
      }
    </div>
    @for (t of tabs(); track t.id) {
      <div class="nds-tabs__panel" role="tabpanel" [id]="base + '-p-' + t.id" [attr.aria-labelledby]="base + '-t-' + t.id" [hidden]="current() !== t.id" tabindex="0">
        @if (panel(t.id); as p) {<ng-container [ngTemplateOutlet]="p.template" />} @else {<p class="nds-body">{{ t.content }}</p>}
      </div>
    }`,
})
export class NdsTabs {
  readonly label = input.required<string>();
  readonly tabs = input.required<TabItem[]>();
  readonly value = model<string>();
  private panels = contentChildren(NdsTabPanel);
  protected base = ndsId();
  protected current = computed(() => this.value() ?? this.tabs()[0]?.id);
  protected panel(id: string) { return this.panels().find((p) => p.ndsTabPanel() === id); }
  protected key(e: KeyboardEvent, i: number) {
    const tabs = this.tabs(), j = rovingIndex(e.key, i, tabs.length, { vertical: false, homeEnd: true });
    if (j == null) return;
    e.preventDefault(); this.value.set(tabs[j].id);
    ((e.currentTarget as HTMLElement).parentElement?.children[j] as HTMLElement | undefined)?.focus();
  }
}

/** Where a page sits. The last item is the current page and is not a link. */
@Component({
  selector: 'nav[ndsBreadcrumbs]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-breadcrumbs', '[attr.aria-label]': 'label()' },
  template: `<ol>@for (it of items(); track $index; let last = $last) {@if (last) {<li aria-current="page">{{ it.label }}</li>} @else {<li><a [attr.href]="it.href">{{ it.label }}</a></li>}}</ol>`,
})
export class NdsBreadcrumbs {
  readonly items = input.required<Array<{ label: string; href?: string }>>();
  readonly label = input('Breadcrumb');
}

/** Page links with the first, last, current and neighbouring pages. Use [(page)]; links keep real addresses. */
@Component({
  selector: 'nav[ndsPagination]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-pagination', '[attr.aria-label]': 'label()' },
  template: `@if (page() <= 1) {<a class="nds-icon-btn" aria-label="Previous page" aria-disabled="true" role="link"><svg ndsIcon="chevron-left"></svg></a>}
    @else {<a [attr.href]="hrefFor()(page() - 1)" class="nds-icon-btn" aria-label="Previous page" (click)="go($event, page() - 1)"><svg ndsIcon="chevron-left"></svg></a>}
    @for (p of items(); track $index) {
      @if (p === 'gap') {<span aria-hidden="true">…</span>}
      @else {<a [attr.href]="hrefFor()(p)" [attr.aria-current]="p === page() ? 'page' : null" (click)="go($event, p)">{{ p }}</a>}
    }
    @if (page() >= count()) {<a class="nds-icon-btn" aria-label="Next page" aria-disabled="true" role="link"><svg ndsIcon="chevron-right"></svg></a>}
    @else {<a [attr.href]="hrefFor()(page() + 1)" class="nds-icon-btn" aria-label="Next page" (click)="go($event, page() + 1)"><svg ndsIcon="chevron-right"></svg></a>}`,
})
export class NdsPagination {
  readonly page = model.required<number>();
  readonly count = input.required<number, unknown>({ transform: numberAttribute });
  readonly hrefFor = input<(p: number) => string>((p) => `?page=${p}`);
  readonly label = input('Results pages');
  /** Handle page changes in the app instead of following the link. */
  readonly spa = input(false, { transform: booleanAttribute });
  protected items = computed(() => pageItems(this.page(), this.count()));
  protected go(e: MouseEvent, p: number) { this.page.set(p); if (this.spa()) e.preventDefault(); }
}

/** Progress through a fixed sequence: done, current and upcoming steps. */
@Component({
  selector: 'ol[ndsStepper]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-stepper', '[attr.aria-label]': 'label()' },
  template: `@for (s of steps(); track $index; let i = $index) {
    <li [class.is-done]="i < current()" [attr.aria-current]="i === current() ? 'step' : null">
      <span class="nds-stepper__dot">@if (i < current()) {<svg ndsIcon="check" [size]="'sm'"></svg>} @else {{{ i + 1 }}}</span>
      <span class="nds-stepper__label">{{ s }}@if (i < current()) {<span class="nds-visually-hidden">, done</span>}</span>
    </li>
  }`,
})
export class NdsStepper {
  readonly label = input.required<string>();
  readonly steps = input.required<string[]>();
  /** Index of the current step, from 0. */
  readonly current = input.required<number, unknown>({ transform: numberAttribute });
}
