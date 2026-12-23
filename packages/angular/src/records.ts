import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, PLATFORM_ID, afterNextRender, booleanAttribute, computed, inject, input, model, output, signal, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { badgeClass, buttonClass, cx, DAMAGE_LEVELS, formatCoords, geoQuality, SYNC_STATES, wireSignature, type BadgeTone, type SeverityLevel, type SyncState } from '@nirmal/design-system-core';
import { NdsIcon } from './icon.js';
import { ndsId } from './util.js';

// Records: components for field data collection, case management and form building.
// Each one draws the same markup and classes as src/components/12-records.md.

const CONTENTS = { 'style': 'display: contents' };

/** Where a record is: on this device, waiting, sending, synced, in conflict, offline or needing a fix. */
@Component({
  selector: 'nds-sync-status',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<span class="nds-sync" [attr.data-state]="state()" [attr.role]="live() ? 'status' : null"><svg [ndsIcon]="info().icon" size="sm"></svg>{{ label() ?? info().label }}</span>`,
})
export class NdsSyncStatus {
  readonly state = input.required<SyncState>();
  /** Words that say where the record is. Defaults to the state's standard words. */
  readonly label = input<string>();
  /** Announce changes politely. Turn off inside lists. */
  readonly live = input(true, { transform: booleanAttribute });
  protected info = computed(() => SYNC_STATES[this.state()]);
}

export interface SyncItem { id: string; title: string; meta?: string; state: SyncState; label?: string; }
/** The records waiting to leave this device, with a way to send them now. */
@Component({
  selector: 'nds-sync-queue',
  imports: [NdsIcon, NdsSyncStatus],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<section class="nds-syncqueue" [attr.aria-labelledby]="id">
    <header class="nds-syncqueue__head"><h3 [id]="id" class="nds-h4">{{ title() }}</h3>
      @if (items().length) {<button type="button" [class]="btn" (click)="sendNow.emit()"><svg ndsIcon="sync"></svg>{{ sendLabel() }}</button>}</header>
    <ul class="nds-syncqueue__list">
      @for (it of items(); track it.id) {<li class="nds-syncqueue__item"><span class="nds-syncqueue__title">{{ it.title }}</span>@if (it.meta) {<span class="nds-syncqueue__meta">{{ it.meta }}</span>}<nds-sync-status [state]="it.state" [label]="it.label" [live]="false" /></li>}
    </ul>
  </section>`,
})
export class NdsSyncQueue {
  readonly title = input('Waiting to send');
  readonly items = input.required<SyncItem[]>();
  readonly sendLabel = input('Send now');
  readonly sendNow = output<void>();
  protected id = ndsId();
  protected btn = buttonClass({ variant: 'primary', size: 'sm' });
}

export interface ConflictVersion { who: string; value: string; }
export interface ConflictField { key: string; label: string; mine: ConflictVersion; theirs: ConflictVersion; }
export type ConflictChoice = 'mine' | 'theirs';
/** Two people changed the same fields: show both versions, who made each and when, and let a person choose. */
@Component({
  selector: 'nds-conflict-resolver',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<form class="nds-conflict" [attr.aria-labelledby]="id" (submit)="$event.preventDefault(); done() && submitted.emit(value())">
    <h3 [id]="id" class="nds-h4">{{ title() }}</h3>
    @for (f of fields(); track f.key) {
      <fieldset class="nds-conflict__field">
        <legend>{{ f.label }}</legend>
        @for (c of choices; track c) {
          <label class="nds-conflict__option"><input type="radio" [attr.name]="name() + '-' + f.key" [value]="c" [checked]="value()[f.key] === c" (change)="choose(f.key, c)" /><span class="nds-conflict__who">{{ f[c].who }}</span><span class="nds-conflict__value">{{ f[c].value }}</span></label>
        }
      </fieldset>
    }
    <div class="nds-row" style="justify-content: flex-end;"><button type="submit" [class]="btn" [disabled]="!done()">{{ submitLabel() }}</button></div>
  </form>`,
})
export class NdsConflictResolver {
  readonly title = input.required<string>();
  readonly fields = input.required<ConflictField[]>();
  readonly value = model<Record<string, ConflictChoice>>({});
  /** Prefix for the radio group names. */
  readonly name = input('conflict');
  readonly submitLabel = input('Save choices');
  readonly submitted = output<Record<string, ConflictChoice>>();
  protected id = ndsId();
  protected choices = ['mine', 'theirs'] as const;
  protected btn = buttonClass({ variant: 'primary' });
  protected done = computed(() => this.fields().every((f) => this.value()[f.key]));
  protected choose(key: string, c: ConflictChoice) { this.value.set({ ...this.value(), [key]: c }); }
}

/** A table cell: plain text, or text with a link, a second line, a badge tone or a severity grade. */
export type RecordCell = string | number | { text: string; href?: string; sub?: string; tone?: BadgeTone; level?: 0 | 1 | 2 | 3 | 4 };
export interface RecordColumn { key: string; label: string; }
export type RecordRow = { id: string } & Record<string, RecordCell>;
type CellView = { text: string; href?: string; sub?: string; badge?: string; level?: number };
const view = (c: RecordCell | undefined): CellView => (c == null ? { text: '' } : typeof c === 'object'
  ? { text: c.text, href: c.href, sub: c.sub, level: c.level, badge: c.tone && c.level == null && c.href == null ? badgeClass({ tone: c.tone }) : undefined }
  : { text: String(c) });

/** A table of records with search, selection, bulk actions and a count. Put controls with [ndsToolbar] and bulk actions with [ndsBulk] inside. */
@Component({
  selector: 'nds-data-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<div class="nds-datatable">
    @if (toolbar()) {<div class="nds-datatable__toolbar"><ng-content select="[ndsToolbar]" /></div>}
    @if (selectable() && value().length) {<div class="nds-datatable__bulk" role="status"><span>{{ value().length + ' selected' }}</span><ng-content select="[ndsBulk]" /></div>}
    <div class="nds-table-wrap">
      <table class="nds-table">
        <caption class="nds-visually-hidden">{{ caption() }}</caption>
        <thead><tr>
          @if (selectable()) {<th scope="col" class="nds-datatable__select"><input #all type="checkbox" [attr.aria-label]="'Select all ' + noun()" [checked]="allOn()" [indeterminate]="someOn()" (change)="value.set(allOn() ? [] : ids())" /></th>}
          @for (c of columns(); track c.key) {<th scope="col">{{ c.label }}</th>}
        </tr></thead>
        <tbody>
          @for (r of rows(); track r.id) {
            <tr [attr.aria-selected]="selectable() ? (value().includes(r.id) ? 'true' : 'false') : null">
              @if (selectable()) {<td class="nds-datatable__select"><input type="checkbox" [attr.aria-label]="'Select ' + cell(r[labelCol()]).text" [checked]="value().includes(r.id)" (change)="toggle(r.id)" /></td>}
              @for (c of columns(); track c.key) {
                <td>@let v = cell(r[c.key]);@if (v.href != null) {<a [attr.href]="v.href">{{ v.text }}</a>} @else if (v.level != null) {<span class="nds-severity-tag" [attr.data-level]="v.level">{{ v.text }}</span>} @else if (v.badge) {<span [class]="v.badge">{{ v.text }}</span>} @else { {{ v.text }} }@if (v.sub) {<span class="nds-datatable__sub">{{ v.sub }}</span>}</td>
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
    @if (count()) {<p class="nds-datatable__count">{{ count() }}</p>}
  </div>`,
})
export class NdsDataTable {
  readonly caption = input.required<string>();
  readonly columns = input.required<RecordColumn[]>();
  readonly rows = input.required<RecordRow[]>();
  /** Show a checkbox on every row. */
  readonly selectable = input(false, { transform: booleanAttribute });
  /** Selected row ids. */
  readonly value = model<string[]>([]);
  /** The column whose text names a row, for checkbox labels. Defaults to the first column. */
  readonly labelKey = input<string>();
  /** Plural word for the rows, used in "Select all households". */
  readonly noun = input('rows');
  /** "Showing 3 of 128 households". */
  readonly count = input<string>();
  /** Draw the toolbar row for projected [ndsToolbar] content. */
  readonly toolbar = input(false, { transform: booleanAttribute });
  protected cell = view;
  protected labelCol = computed(() => this.labelKey() ?? this.columns()[0]?.key);
  protected ids = computed(() => this.rows().map((r) => r.id));
  protected allOn = computed(() => this.rows().length > 0 && this.rows().every((r) => this.value().includes(r.id)));
  protected someOn = computed(() => !this.allOn() && this.rows().some((r) => this.value().includes(r.id)));
  protected toggle(id: string) { const v = this.value(); this.value.set(v.includes(id) ? v.filter((x) => x !== id) : [...v, id]); }
}

/** A grade on a damage or condition scale, shown with its number shape and word: <span ndsSeverityTag [level]="3">Severe</span>. */
@Component({
  selector: '[ndsSeverityTag]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-severity-tag', '[attr.data-level]': 'level()' },
  template: `<ng-content />`,
})
export class NdsSeverityTag { readonly level = input.required<0 | 1 | 2 | 3 | 4>(); }

export interface FilterItem { id: string; label: string; }
/** The filters in use, each removable, with the number of results. */
@Component({
  selector: 'nds-filter-bar',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<div class="nds-filterbar" role="group" aria-label="Active filters">
    <span class="nds-filterbar__label">{{ label() }}</span>
    @for (f of filters(); track f.id) {<span class="nds-chip nds-chip--input">{{ f.label }}<button type="button" class="nds-chip__remove" [attr.aria-label]="'Remove filter: ' + f.label" (click)="removed.emit(f.id)"><svg ndsIcon="close" size="xs"></svg></button></span>}
    @if (filters().length) {<button type="button" [class]="ghost" (click)="cleared.emit()">Clear all</button>}
    @if (count() != null) {<span class="nds-filterbar__count" role="status">{{ count() }}</span>}
  </div>`,
})
export class NdsFilterBar {
  readonly filters = input.required<FilterItem[]>();
  readonly label = input('Filters');
  /** "42 households", announced when filters change. */
  readonly count = input<string>();
  readonly removed = output<string>();
  readonly cleared = output<void>();
  protected ghost = buttonClass({ variant: 'ghost', size: 'sm' });
}

export interface FieldType { id: string; label: string; icon: string; }
export const FIELD_TYPES: FieldType[] = [
  { id: 'text', label: 'Short text', icon: 'type' }, { id: 'longtext', label: 'Long text', icon: 'notebook' },
  { id: 'number', label: 'Number', icon: 'ruler' }, { id: 'choice', label: 'Choices', icon: 'checklist' },
  { id: 'date', label: 'Date', icon: 'calendar' }, { id: 'photo', label: 'Photo', icon: 'camera' },
  { id: 'location', label: 'Location', icon: 'gps-fix' }, { id: 'signature', label: 'Signature', icon: 'signature' },
];
/** The kinds of field a form builder can add, as large buttons. */
@Component({
  selector: 'nds-field-palette',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<section class="nds-fieldpalette" [attr.aria-labelledby]="id">
    <h3 [id]="id" class="nds-overline">{{ title() }}</h3>
    <div class="nds-fieldpalette__grid">@for (t of types(); track t.id) {<button type="button" class="nds-fieldpalette__item" (click)="added.emit(t.id)"><svg [ndsIcon]="t.icon"></svg>{{ t.label }}</button>}</div>
  </section>`,
})
export class NdsFieldPalette {
  readonly title = input('Add a field');
  readonly types = input<FieldType[]>(FIELD_TYPES);
  readonly added = output<string>();
  protected id = ndsId();
}

export interface BuilderField { id: string; label: string; type: string; required?: boolean; logic?: string; }
/** The form being built: fields in order, one selected, each movable without dragging. */
@Component({
  selector: 'nds-form-canvas',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<ol class="nds-formcanvas" [attr.aria-label]="label()">
    @for (f of fields(); track f.id; let i = $index, last = $last) {
      <li class="nds-builderfield" [attr.aria-current]="f.id === selected() ? 'true' : null">
        <span class="nds-builderfield__handle" aria-hidden="true"><svg ndsIcon="drag"></svg></span>
        <button type="button" class="nds-builderfield__body" [attr.aria-pressed]="f.id === selected() ? 'true' : 'false'" (click)="selected.set(f.id)">
          <span class="nds-builderfield__label">{{ f.label }}@if (f.required) { <span class="nds-builderfield__req" aria-hidden="true">*</span><span class="nds-visually-hidden">(required)</span>}</span>
          <span class="nds-builderfield__type">{{ f.type }}</span>
        </button>
        @if (f.logic) {<span class="nds-builderfield__logic"><svg ndsIcon="route" size="sm"></svg>{{ f.logic }}</span>}
        @if (f.id === selected()) {<span [class]="badge">Selected</span>}
        <span class="nds-builderfield__moves">
          <button type="button" class="nds-icon-btn nds-icon-btn--sm" [attr.aria-label]="'Move ' + f.label + ' up'" [disabled]="i === 0" (click)="moved.emit({ id: f.id, by: -1 })"><svg ndsIcon="chevron-up"></svg></button>
          <button type="button" class="nds-icon-btn nds-icon-btn--sm" [attr.aria-label]="'Move ' + f.label + ' down'" [disabled]="last" (click)="moved.emit({ id: f.id, by: 1 })"><svg ndsIcon="chevron-down"></svg></button>
        </span>
      </li>
    }
  </ol>`,
})
export class NdsFormCanvas {
  readonly label = input.required<string>();
  readonly fields = input.required<BuilderField[]>();
  /** The selected field's id. */
  readonly selected = model<string>();
  /** Move a field one place up (-1) or down (1). */
  readonly moved = output<{ id: string; by: -1 | 1 }>();
  protected badge = badgeClass({ tone: 'primary' });
}

/** The settings of the selected field: put fields, a required checkbox and nds-logic-rules inside. */
@Component({
  selector: 'nds-field-inspector',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<aside class="nds-inspector" [attr.aria-labelledby]="id">
    <header class="nds-inspector__head"><p class="nds-overline">{{ kind() }}</p><h3 [id]="id" class="nds-h4">{{ title() }}</h3></header>
    <ng-content />
  </aside>`,
})
export class NdsFieldInspector {
  readonly kind = input.required<string>();
  readonly title = input.required<string>();
  protected id = ndsId();
}
/** A group of show-when rules with a button to add another. */
@Component({
  selector: 'nds-logic-rules',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<fieldset class="nds-inspector__logic"><legend>{{ legend() }}</legend><ng-content /><button type="button" [class]="ghost" (click)="added.emit()"><svg ndsIcon="plus"></svg>{{ addLabel() }}</button></fieldset>`,
})
export class NdsLogicRules {
  readonly legend = input('Show this field when');
  readonly addLabel = input('Add a rule');
  readonly added = output<void>();
  protected ghost = buttonClass({ variant: 'ghost', size: 'sm' });
}
/** One show-when rule, written as a sentence: "Is anyone living in the house? is Yes". */
@Component({
  selector: 'nds-logic-rule',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<div class="nds-rule"><span class="nds-rule__part">{{ when() }}</span><span class="nds-rule__op">{{ op() }}</span><span class="nds-rule__part">{{ value() }}</span><button type="button" class="nds-icon-btn nds-icon-btn--sm" [attr.aria-label]="removeLabel()" (click)="removed.emit()"><svg ndsIcon="close"></svg></button></div>`,
})
export class NdsLogicRule {
  readonly when = input.required<string>();
  readonly op = input('is');
  readonly value = input.required<string>();
  readonly removeLabel = input('Remove rule');
  readonly removed = output<void>();
}

/** Choose one grade on a damage or condition scale. Each grade has a number, a word and a description. */
@Component({
  selector: 'nds-severity-scale',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<fieldset class="nds-severity">
    <legend>{{ legend() }}</legend>
    @for (l of levels(); track l.value) {
      <label class="nds-severity__option" [attr.data-level]="l.level"><input type="radio" [attr.name]="name()" [value]="l.value" [checked]="value() === l.value" (change)="value.set(l.value)" /><span class="nds-severity__mark" aria-hidden="true">{{ l.level }}</span><span class="nds-severity__text"><strong>{{ l.label }}</strong>@if (l.description) { {{ l.description }}}</span></label>
    }
  </fieldset>`,
})
export class NdsSeverityScale {
  readonly legend = input.required<string>();
  readonly name = input.required<string>();
  readonly levels = input<SeverityLevel[]>(DAMAGE_LEVELS);
  readonly value = model<string>();
}

/** A captured location with its accuracy in words, and ways to capture again or set it on a map. */
@Component({
  selector: 'nds-geo-capture',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<div class="nds-geocapture" role="group" [attr.aria-labelledby]="id">
    <div class="nds-geocapture__head"><span [id]="id" class="nds-field__label">{{ label() }}</span><span [class]="badge()">{{ quality() }}</span></div>
    <p class="nds-geocapture__coords">{{ coords() }}</p>
    <div class="nds-geocapture__meter" aria-hidden="true"><span [style.--nds-fill]="q().fill + '%'"></span></div>
    @if (help()) {<p class="nds-field__help">{{ help() }}</p>}
    <div class="nds-row">
      <button type="button" [class]="secondary" (click)="capture.emit()"><svg ndsIcon="gps-fix"></svg>{{ has() ? 'Capture again' : 'Capture location' }}</button>
      <button type="button" [class]="ghost" (click)="setOnMap.emit()"><svg ndsIcon="map-pin"></svg>Set on map</button>
    </div>
  </div>`,
})
export class NdsGeoCapture {
  readonly label = input.required<string>();
  readonly lat = input<number>();
  readonly lng = input<number>();
  /** Accuracy in metres. */
  readonly accuracy = input<number>();
  readonly help = input<string>();
  readonly capture = output<void>();
  readonly setOnMap = output<void>();
  protected id = ndsId();
  protected secondary = buttonClass({ variant: 'secondary' });
  protected ghost = buttonClass({ variant: 'ghost' });
  protected q = computed(() => geoQuality(this.accuracy()));
  protected badge = computed(() => badgeClass({ tone: this.q().tone }));
  protected has = computed(() => this.lat() != null && this.lng() != null);
  protected quality = computed(() => { const a = this.accuracy(); return a != null ? `${this.q().word} · ± ${Math.round(a)} m` : this.q().word; });
  protected coords = computed(() => (this.has() ? formatCoords(this.lat()!, this.lng()!) : 'No location yet'));
}

export interface PhotoSlot { id: string; label: string; /** The photo, once taken. */ src?: string; }
/** Named photo slots: each says what to photograph, opens the camera, and can be retaken. */
@Component({
  selector: 'nds-photo-capture',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<fieldset class="nds-photocapture">
    <legend>{{ legend() }} <span class="nds-text-muted">{{ countText() }}</span></legend>
    <div class="nds-photocapture__grid">
      @for (s of slots(); track s.id) {
        @if (s.src) {<figure class="nds-photoslot is-done"><div class="nds-photoslot__img"><img [src]="s.src" [alt]="s.label" loading="lazy" decoding="async" /></div><figcaption>{{ s.label }}</figcaption><button type="button" [class]="ghost" [attr.aria-label]="'Retake ' + s.label" (click)="retake.emit(s.id)">Retake</button></figure>}
        @else {<label class="nds-photoslot"><input type="file" accept="image/*" capture="environment" class="nds-visually-hidden" (change)="pick(s.id, $event)" /><span class="nds-photoslot__add"><svg ndsIcon="camera"></svg>{{ s.label }}</span></label>}
      }
    </div>
  </fieldset>`,
})
export class NdsPhotoCapture {
  readonly legend = input.required<string>();
  readonly slots = input.required<PhotoSlot[]>();
  readonly take = output<{ id: string; file: File }>();
  readonly retake = output<string>();
  protected ghost = buttonClass({ variant: 'ghost', size: 'sm' });
  protected countText = computed(() => `· ${this.slots().filter((s) => s.src).length} of ${this.slots().length} taken`);
  protected pick(id: string, e: Event) { const f = (e.target as HTMLInputElement).files?.[0]; if (f) this.take.emit({ id, file: f }); }
}

export interface SignatureValue { drawn: boolean; typed: string; }
/** A consent statement with a signature pad and a typed-name alternative. */
@Component({
  selector: 'nds-signature-capture',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<div class="nds-signature">
    <p class="nds-signature__consent">{{ consent() }}</p>
    <canvas #pad class="nds-signature__pad" width="560" height="160" role="img" aria-label="Signature area. Draw with your finger, or type your name below."></canvas>
    <div class="nds-signature__line" aria-hidden="true"><svg ndsIcon="signature" size="sm"></svg>Sign above the line</div>
    <div class="nds-row" style="justify-content: space-between;"><button type="button" [class]="ghost" (click)="clear()">Clear</button>@if (date()) {<span class="nds-caption nds-text-muted">{{ date() }}</span>}</div>
    <div class="nds-field"><label class="nds-field__label" [attr.for]="id">{{ typedLabel() }}</label><input class="nds-field__control" [id]="id" autocomplete="name" (input)="send({ typed: $any($event.target).value })" /></div>
  </div>`,
})
export class NdsSignatureCapture {
  /** What the person agrees to, in plain words. */
  readonly consent = input.required<string>();
  /** When it is being signed. */
  readonly date = input<string>();
  readonly typedLabel = input('Or type your full name');
  readonly changed = output<SignatureValue>();
  protected id = ndsId();
  protected ghost = buttonClass({ variant: 'ghost', size: 'sm' });
  private pad = viewChild<ElementRef<HTMLCanvasElement>>('pad');
  private api?: { clear(): void; destroy(): void };
  private state: SignatureValue = { drawn: false, typed: '' };
  constructor() {
    const destroy = inject(DestroyRef);
    if (isPlatformBrowser(inject(PLATFORM_ID))) afterNextRender(() => {
      const el = this.pad()?.nativeElement;
      if (el) { this.api = wireSignature(el, (drawn) => this.send({ drawn })); destroy.onDestroy(() => this.api?.destroy()); }
    });
  }
  protected clear() { this.api?.clear(); }
  protected send(p: Partial<SignatureValue>) { this.state = { ...this.state, ...p }; this.changed.emit(this.state); }
}

export interface CaseEvent { id: string; title: string; detail?: string; when: string; datetime?: string; icon?: string; tone?: 'success' | 'info' | 'warning' | 'danger'; }
/** A record's history, newest first: what happened, who did it and when. */
@Component({
  selector: 'nds-case-timeline',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<ol class="nds-casetimeline" [attr.aria-label]="label()">
    @for (e of items(); track e.id) {
      <li class="nds-casetimeline__item" [attr.data-tone]="e.tone ?? null"><span class="nds-casetimeline__dot"><svg [ndsIcon]="e.icon ?? 'check'" size="xs"></svg></span><p class="nds-casetimeline__what"><strong>{{ e.title }}</strong>@if (e.detail) { {{ e.detail }}}</p><time class="nds-casetimeline__when" [attr.datetime]="e.datetime ?? null">{{ e.when }}</time></li>
    }
  </ol>`,
})
export class NdsCaseTimeline {
  readonly label = input('Case history');
  readonly items = input.required<CaseEvent[]>();
}

export interface MapMarker { id: string; x: number; y: number; title: string; level?: 0 | 1 | 2 | 3 | 4; count?: number; }
/** A map with markers, map controls and a legend. Put the map library's element inside; always offer the same records as a list too. */
@Component({
  selector: 'nds-map-panel',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<section class="nds-mappanel" [attr.aria-label]="label()">
    <div class="nds-mappanel__map" role="group" [attr.aria-label]="mapLabel()">
      <ng-content />
      @for (m of markers(); track m.id) {<span [class]="markerClass(m)" [attr.data-level]="m.level ?? null" [style.left]="m.x + '%'" [style.top]="m.y + '%'" [attr.title]="m.title">{{ m.count }}</span>}
      <div class="nds-mappanel__tools nds-glass">
        <button type="button" class="nds-icon-btn" aria-label="Zoom in" (click)="zoomIn.emit()"><svg ndsIcon="plus"></svg></button><button type="button" class="nds-icon-btn" aria-label="Zoom out" (click)="zoomOut.emit()"><svg ndsIcon="minus"></svg></button><button type="button" class="nds-icon-btn" aria-label="Show my location" (click)="locate.emit()"><svg ndsIcon="locate"></svg></button><button type="button" class="nds-icon-btn" aria-label="Map layers" (click)="layers.emit()"><svg ndsIcon="layers"></svg></button>
      </div>
    </div>
    @if (legend().length) {<ul class="nds-mappanel__legend" aria-label="Legend">@for (l of legend(); track l.value) {<li><span class="nds-severity-tag" [attr.data-level]="l.level">{{ l.label }}</span></li>}</ul>}
  </section>`,
})
export class NdsMapPanel {
  readonly label = input.required<string>();
  /** Describes the map for screen readers, for example "Map of ward 4 with 42 households". */
  readonly mapLabel = input.required<string>();
  readonly markers = input<MapMarker[]>([]);
  /** Severity grades to list in the legend. */
  readonly legend = input<SeverityLevel[]>(DAMAGE_LEVELS.slice(1));
  readonly zoomIn = output<void>();
  readonly zoomOut = output<void>();
  readonly locate = output<void>();
  readonly layers = output<void>();
  protected markerClass = (m: MapMarker) => cx('nds-mapmarker', m.count != null && 'nds-mapmarker--cluster');
}

export interface PermissionRole { id: string; label: string; }
/** Roles down the side, actions across the top, a checkbox for each. */
@Component({
  selector: 'nds-permission-matrix',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<div class="nds-table-wrap">
    <table class="nds-table nds-permissions">
      <caption>{{ caption() }}</caption>
      <thead><tr><th scope="col">Role</th>@for (a of actions(); track a.id) {<th scope="col">{{ a.label }}</th>}</tr></thead>
      <tbody>
        @for (r of roles(); track r.id) {
          <tr><th scope="row">{{ r.label }}</th>
            @for (a of actions(); track a.id) {<td><input type="checkbox" [checked]="fixed(r.id, a.id) || has(r.id, a.id)" [disabled]="fixed(r.id, a.id)" [attr.aria-label]="r.label + ': ' + a.label.toLowerCase() + (fixed(r.id, a.id) ? ' (always)' : '')" (change)="toggle(r.id, a.id)" /></td>}
          </tr>
        }
      </tbody>
    </table>
  </div>`,
})
export class NdsPermissionMatrix {
  readonly caption = input.required<string>();
  readonly roles = input.required<PermissionRole[]>();
  readonly actions = input.required<PermissionRole[]>();
  /** The actions each role may take, by role id. */
  readonly value = model<Record<string, string[]>>({});
  /** Actions a role always has and cannot lose. */
  readonly locked = input<Record<string, string[]>>({});
  protected fixed(r: string, a: string) { return (this.locked()[r] ?? []).includes(a); }
  protected has(r: string, a: string) { return (this.value()[r] ?? []).includes(a); }
  protected toggle(r: string, a: string) { const cur = this.value()[r] ?? []; this.value.set({ ...this.value(), [r]: cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a] }); }
}

/** A field for an API key or other secret: hidden by default, with show, test and a status line. */
@Component({
  selector: 'nds-secret-field',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<div class="nds-field nds-secret">
    <label class="nds-field__label" [attr.for]="fid()">{{ label() }}</label>
    <div class="nds-secret__row">
      <input class="nds-field__control nds-secret__input" [id]="fid()" [attr.type]="shown() ? 'text' : 'password'" [value]="value()" autocomplete="off" spellcheck="false" [attr.aria-describedby]="fid() + '-h'" (input)="value.set($any($event.target).value)" />
      <button type="button" class="nds-icon-btn nds-icon-btn--outline" [attr.aria-label]="shown() ? 'Hide key' : 'Show key'" [attr.aria-pressed]="shown() ? 'true' : 'false'" [attr.aria-controls]="fid()" (click)="shown.set(!shown())"><svg [ndsIcon]="shown() ? 'eye-off' : 'eye'"></svg></button>
      <button type="button" [class]="secondary" (click)="test.emit()"><svg ndsIcon="activity"></svg>{{ testLabel() }}</button>
    </div>
    <p class="nds-field__help" [id]="fid() + '-h'"><svg ndsIcon="lock" size="xs"></svg> {{ help() }}</p>
    @if (status(); as s) {<p [class]="statusClass()" role="status"><svg [ndsIcon]="s.tone === 'error' ? 'error' : 'success'" size="sm"></svg>{{ s.text }}</p>}
  </div>`,
})
export class NdsSecretField {
  readonly label = input.required<string>();
  readonly value = model('');
  readonly help = input('Stored encrypted on the server. Saved keys show only their last 4 characters.');
  /** The result of the last test. */
  readonly status = input<{ tone: 'success' | 'error'; text: string }>();
  readonly testLabel = input('Test');
  readonly id = input<string>();
  readonly test = output<void>();
  protected auto = ndsId();
  protected fid = computed(() => this.id() || this.auto);
  protected shown = signal(false);
  protected secondary = buttonClass({ variant: 'secondary' });
  protected statusClass = computed(() => cx('nds-secret__status', this.status()?.tone === 'error' && 'is-error'));
}

/** A machine suggestion, clearly marked as not saved, with its source and accept, edit and dismiss. */
@Component({
  selector: 'nds-ai-suggestion',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: CONTENTS,
  template: `<aside class="nds-aisuggest" [attr.aria-labelledby]="id">
    <p class="nds-aisuggest__label" [id]="id"><svg ndsIcon="sparkle" size="sm"></svg>{{ label() }}</p>
    <p class="nds-aisuggest__value"><ng-content /></p>
    <p class="nds-aisuggest__source">{{ source() }}</p>
    <div class="nds-row">
      <button type="button" [class]="primary" (click)="accepted.emit()"><svg ndsIcon="check"></svg>Accept</button><button type="button" [class]="secondary" (click)="edited.emit()"><svg ndsIcon="edit"></svg>Edit</button><button type="button" [class]="ghost" (click)="dismissed.emit()">Dismiss</button>
    </div>
  </aside>`,
})
export class NdsAiSuggestion {
  readonly label = input('Suggestion · not saved');
  /** Where the suggestion came from and who must check it. */
  readonly source = input.required<string>();
  readonly accepted = output<void>();
  readonly edited = output<void>();
  readonly dismissed = output<void>();
  protected id = ndsId();
  protected primary = buttonClass({ variant: 'primary', size: 'sm' });
  protected secondary = buttonClass({ variant: 'secondary', size: 'sm' });
  protected ghost = buttonClass({ variant: 'ghost', size: 'sm' });
}

