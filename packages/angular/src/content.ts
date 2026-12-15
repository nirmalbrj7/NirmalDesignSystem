import {
  ChangeDetectionStrategy, Component, Directive, PLATFORM_ID, TemplateRef, afterNextRender, booleanAttribute, computed, contentChildren, inject, input,
  numberAttribute, output, signal,
} from '@angular/core';
import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import { cardClass, type CardVariant } from '@nirmal/design-system-core';
import { NdsIcon, useTrusted } from './icon.js';

/** A framed group of content about one thing: <article ndsCard variant="interactive">. */
@Directive({ selector: '[ndsCard]', host: { '[class]': 'cls()' } })
export class NdsCard {
  readonly variant = input<CardVariant>();
  protected cls = computed(() => cardClass(this.variant()));
}
/** The card's top media; with pattern it shows the theme's pattern. */
@Directive({
  selector: '[ndsCardMedia]',
  host: { 'class': 'nds-card__media', '[class.nds-pattern]': 'pattern()', '[attr.aria-hidden]': 'pattern() ? "true" : null', '[style.--nds-pattern-size]': 'pattern() ? patternSize() + "px" : null' },
})
export class NdsCardMedia {
  readonly pattern = input(false, { transform: booleanAttribute });
  readonly patternSize = input(28, { transform: numberAttribute });
}
@Directive({ selector: '[ndsCardBody]', host: { 'class': 'nds-card__body' } })
export class NdsCardBody {}
@Directive({ selector: '[ndsCardFooter]', host: { 'class': 'nds-card__footer' } })
export class NdsCardFooter {}
/** The title link of an interactive card; it stretches over the whole card. */
@Directive({ selector: 'a[ndsCardLink]', host: { 'class': 'nds-card__link' } })
export class NdsCardLink {}

@Directive({ selector: 'ul[ndsList]', host: { 'class': 'nds-list' } })
export class NdsList {}

/** One row: <li ndsListItem title="..." sub="...">. Project a lead with [ndsListLead] and a trailing control with [ndsListTrailing]. */
@Component({
  selector: 'li[ndsListItem]',
  imports: [NdsIcon, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-list__item' },
  template: `<ng-template #inner>
      @if (lead() != null) {<span class="nds-list__lead nds-list__lead--num">{{ lead() }}</span>} @else {<ng-content select="[ndsListLead]" />}
      <span class="nds-list__text"><span class="nds-list__title">{{ title() }}</span>@if (sub()) {<span class="nds-list__sub">{{ sub() }}</span>}</span>
      @if (meta()) {<span class="nds-caption nds-text-muted">{{ meta() }}</span>}
      @if (trailing()) {<svg [ndsIcon]="trailing()!" [extraClass]="trailing() === 'lock' ? 'nds-text-muted' : undefined"></svg>} @else {<ng-content select="[ndsListTrailing]" />}
    </ng-template>
    @if (href() != null) {<a [attr.href]="href()" class="nds-list__action" [attr.aria-current]="current() || null" (click)="selected.emit()"><ng-container [ngTemplateOutlet]="inner" /></a>}
    @else if (action()) {<button type="button" class="nds-list__action" [attr.aria-current]="current() || null" (click)="selected.emit()"><ng-container [ngTemplateOutlet]="inner" /></button>}
    @else {<ng-container [ngTemplateOutlet]="inner" />}`,
})
export class NdsListItem {
  readonly title = input.required<string>();
  readonly sub = input<string>();
  /** A number in a box. */
  readonly lead = input<number>();
  readonly meta = input<string>();
  /** Trailing icon name. */
  readonly trailing = input<string>();
  /** Make the whole row a link. */
  readonly href = input<string>();
  /** Make the whole row a button; listen to (selected). */
  readonly action = input(false, { transform: booleanAttribute });
  readonly current = input(false, { transform: booleanAttribute });
  readonly selected = output<void>();
}

/** A custom cell for one Table column: <ng-template ndsCell="name" let-row>...</ng-template>. */
@Directive({ selector: 'ng-template[ndsCell]' })
export class NdsCellDef {
  readonly ndsCell = input.required<string>();
  readonly template = inject<TemplateRef<{ $implicit: Record<string, unknown>; index: number }>>(TemplateRef);
}
export interface TableColumn { key: string; label: string; numeric?: boolean; sortable?: boolean }
export interface TableSort { key: string; direction: 'ascending' | 'descending' }

/** Compares records across the same attributes. Numbers align right in tabular figures. */
@Component({
  selector: 'nds-table',
  imports: [NdsIcon, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-table-wrap' },
  template: `<table class="nds-table">
    <caption>{{ caption() }}</caption>
    <thead><tr>
      @for (c of columns(); track c.key) {
        <th scope="col" [class.is-num]="!!c.numeric" [attr.aria-sort]="dir(c) ?? null">
          @if (c.sortable) {<button type="button" class="nds-table__sort" (click)="toggle(c)">{{ c.label }}@if (dir(c)) {<svg [ndsIcon]="dir(c) === 'ascending' ? 'chevron-up' : 'chevron-down'" [size]="'sm'"></svg>}</button>}
          @else {{{ c.label }}}
        </th>
      }
    </tr></thead>
    <tbody>
      @for (r of rows(); track $index; let i = $index) {
        <tr [attr.aria-selected]="isSelected()?.(r, i) || null">
          @for (c of columns(); track c.key) {
            @if (c.key === headKey()) {<th scope="row" [class.is-num]="!!c.numeric"><ng-container [ngTemplateOutlet]="cell" [ngTemplateOutletContext]="{ c: c, r: r, i: i }" /></th>}
            @else {<td [class.is-num]="!!c.numeric"><ng-container [ngTemplateOutlet]="cell" [ngTemplateOutletContext]="{ c: c, r: r, i: i }" /></td>}
          }
        </tr>
      }
    </tbody>
  </table>
  <ng-template #cell let-c="c" let-r="r" let-i="i">@if (cellDef(c.key); as d) {<ng-container [ngTemplateOutlet]="d.template" [ngTemplateOutletContext]="{ $implicit: r, index: i }" />} @else {{{ r[c.key] }}}</ng-template>`,
})
export class NdsTable {
  readonly caption = input.required<string>();
  readonly columns = input.required<TableColumn[]>();
  readonly rows = input.required<Array<Record<string, unknown>>>();
  /** Column whose cells are row headers. Defaults to the first. */
  readonly rowHeader = input<string>();
  readonly sort = input<TableSort>();
  readonly sortChange = output<TableSort>();
  readonly isSelected = input<(row: Record<string, unknown>, index: number) => boolean>();
  private defs = contentChildren(NdsCellDef);
  protected headKey = computed(() => this.rowHeader() ?? this.columns()[0]?.key);
  protected cellDef(key: string) { return this.defs().find((d) => d.ndsCell() === key); }
  protected dir(c: TableColumn) { const s = this.sort(); return s?.key === c.key ? s.direction : undefined; }
  protected toggle(c: TableColumn) { this.sortChange.emit({ key: c.key, direction: this.dir(c) === 'ascending' ? 'descending' : 'ascending' }); }
}

@Directive({ selector: '[ndsAccordion]', host: { 'class': 'nds-accordion' } })
export class NdsAccordion {}

/** One section, on details and summary: <details ndsAccordionItem title="...">. Works without script and with find-in-page. */
@Component({
  selector: 'details[ndsAccordionItem]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-accordion__item' },
  template: `<summary>{{ title() }}<svg ndsIcon="chevron-down"></svg></summary><div class="nds-accordion__panel"><ng-content /></div>`,
})
export class NdsAccordionItem { readonly title = input.required<string>(); }

/** Explains why a place is empty and what to do next. Project text and an [ndsEmptyActions] row. */
@Component({
  selector: 'nds-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-empty' },
  template: `@if (illustration()) {<span class="nds-empty__art" aria-hidden="true" [innerHTML]="art()"></span>}
    @switch (headingLevel()) {
      @case (2) {<h2 class="nds-h3">{{ title() }}</h2>}
      @case (4) {<h4 class="nds-h3">{{ title() }}</h4>}
      @default {<h3 class="nds-h3">{{ title() }}</h3>}
    }
    <p class="nds-body nds-text-muted"><ng-content /></p>
    <ng-content select="[ndsEmptyActions]" />`,
})
export class NdsEmptyState {
  private t = useTrusted();
  readonly title = input.required<string>();
  /** Spot illustration name, for example "empty-stories". */
  readonly illustration = input<string>();
  readonly headingLevel = input<2 | 3 | 4>(3);
  protected art = signal<unknown>('');
  constructor() { if (isPlatformBrowser(inject(PLATFORM_ID))) afterNextRender(() => { const n = this.illustration(); if (n) this.art.set(this.t.illustration(n)); }); }
}
/** The centred action row of an EmptyState. */
@Directive({ selector: '[ndsEmptyActions]', host: { 'class': 'nds-row', 'style': 'justify-content:center' } })
export class NdsEmptyActions {}
