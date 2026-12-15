import {
  ChangeDetectionStrategy, Component, Directive, ElementRef, PLATFORM_ID, afterNextRender, booleanAttribute, computed, effect, inject, input, model,
  numberAttribute, output, signal, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  calendarMonth, calendarStep, fieldControlClass, formatDate, haptic, isoDate, parseDateInput, parseIso, pct, segmentedClass, type HapticName,
} from '@nirmal/design-system-core';
import { NdsIcon, useTrusted } from './icon.js';
import { NdsControl, describedBy, ndsId, valueAccessor } from './util.js';


/** Shared field chrome: label, help and error with ids that the control points at. */
@Directive()
abstract class FieldBase<T> extends NdsControl<T> {
  readonly label = input.required<string>();
  readonly help = input<string>();
  readonly error = input<string>();
  /** Shown after the label, for example "optional". */
  readonly optional = input<string>();
  readonly id = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  protected auto = ndsId();
  protected fid = computed(() => this.id() || this.auto);
  protected helpId = computed(() => this.fid() + '-h');
  protected errorId = computed(() => this.fid() + '-e');
  protected isDisabled = computed(() => this.disabled() || this.formDisabledSig());
  protected formDisabledSig = signal(false);
  override setDisabledState(d: boolean) { this.formDisabledSig.set(d); }
}
const LABEL = `<label class="nds-field__label" [attr.for]="fid()">{{ label() }}@if (optional()) { <span class="nds-field__optional">{{ optional() }}</span>}</label>`;
const HELP_ERROR = `@if (help()) {<p class="nds-field__help" [id]="helpId()">{{ help() }}</p>}
  @if (error()) {<p class="nds-field__error" [id]="errorId()"><svg ndsIcon="error" size="sm"></svg>{{ error() }}</p>}`;

/** Single-line text entry with a visible label, help text and an error message. Works with [(value)], ngModel and reactive forms. */
@Component({
  selector: 'nds-text-field',
  imports: [NdsIcon],
  providers: [valueAccessor(() => NdsTextField)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-field' },
  template: `${LABEL}
    <div [class]="control">
      @if (icon()) {<svg [ndsIcon]="icon()!"></svg>}
      <input [id]="fid()" class="nds-field__input" [attr.type]="type() === 'text' ? null : type()" [value]="value()" [attr.placeholder]="placeholder() || null"
        [attr.name]="name() || null" [attr.autocomplete]="autocomplete() || null" [attr.inputmode]="inputmode() || null" [required]="required()"
        [disabled]="isDisabled()" [readOnly]="readonly()" [attr.maxlength]="maxlength() ?? null"
        [attr.aria-invalid]="error() ? true : null" [attr.aria-describedby]="describedBy(!!help() && helpId(), !!error() && errorId())"
        (input)="commit($any($event.target).value)" (blur)="onTouched()" />
      @if (affix() != null) {<span class="nds-field__affix">{{ affix() }}</span>}
    </div>
    ${HELP_ERROR}`,
})
export class NdsTextField extends FieldBase<string> {
  readonly value = model('');
  readonly type = input('text');
  readonly placeholder = input<string>();
  readonly name = input<string>();
  readonly autocomplete = input<string>();
  readonly inputmode = input<string>();
  readonly required = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly maxlength = input<number | undefined, unknown>(undefined, { transform: numberAttribute });
  /** Leading icon name. */
  readonly icon = input<string>();
  /** Trailing unit, for example "m". */
  readonly affix = input<string>();
  protected control = fieldControlClass();
  protected describedBy = describedBy;
  writeValue(v: string) { this.value.set(v ?? ''); }
  protected commit(v: string) { this.value.set(v); this.onChange(v); }
}

/** Multi-line text with an optional character count. */
@Component({
  selector: 'nds-text-area',
  providers: [valueAccessor(() => NdsTextArea)],
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-field' },
  template: `${LABEL}
    <div [class]="control">
      <textarea [id]="fid()" class="nds-field__textarea" [rows]="rows()" [value]="value()" [attr.maxlength]="maxlength() ?? null"
        [attr.name]="name() || null" [attr.placeholder]="placeholder() || null" [required]="required()" [disabled]="isDisabled()"
        [attr.aria-invalid]="error() ? true : null"
        [attr.aria-describedby]="describedBy(counted() && fid() + '-c', !counted() && !!help() && helpId(), !!error() && errorId())"
        (input)="commit($any($event.target).value)" (blur)="onTouched()"></textarea>
    </div>
    @if (counted()) {
      <p class="nds-field__help nds-spread"><span>{{ help() }}</span><span [id]="fid() + '-c'" class="nds-tabular">{{ value().length }} / {{ maxlength() }}</span></p>
    } @else if (help()) {<p class="nds-field__help" [id]="helpId()">{{ help() }}</p>}
    @if (error()) {<p class="nds-field__error" [id]="errorId()"><svg ndsIcon="error" size="sm"></svg>{{ error() }}</p>}`,
})
export class NdsTextArea extends FieldBase<string> {
  readonly value = model('');
  readonly rows = input(4, { transform: numberAttribute });
  readonly maxlength = input<number | undefined, unknown>(undefined, { transform: numberAttribute });
  readonly name = input<string>();
  readonly placeholder = input<string>();
  readonly required = input(false, { transform: booleanAttribute });
  /** Show "n / maxlength" under the box. */
  readonly showCount = input(false, { transform: booleanAttribute });
  protected counted = computed(() => this.showCount() && this.maxlength() != null);
  protected control = fieldControlClass({ multiline: true });
  protected describedBy = describedBy;
  writeValue(v: string) { this.value.set(v ?? ''); }
  protected commit(v: string) { this.value.set(v); this.onChange(v); }
}

export type SelectOption = string | { value: string; label: string; disabled?: boolean };
const optionOf = (o: SelectOption) => (typeof o === 'string' ? { value: o, label: o, disabled: false } : { disabled: false, ...o });

/** One choice from five to fifteen, on the native select. */
@Component({
  selector: 'nds-select',
  imports: [NdsIcon],
  providers: [valueAccessor(() => NdsSelect)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-field' },
  template: `${LABEL}
    <div [class]="control">
      @if (icon()) {<svg [ndsIcon]="icon()!"></svg>}
      <select [id]="fid()" class="nds-field__select" [attr.name]="name() || null" [required]="required()" [disabled]="isDisabled()"
        [attr.aria-invalid]="error() ? true : null" [attr.aria-describedby]="describedBy(!!help() && helpId(), !!error() && errorId())"
        (change)="commit($any($event.target).value)" (blur)="onTouched()">
        @for (o of opts(); track o.value) {<option [value]="o.value" [disabled]="o.disabled" [selected]="o.value === value()">{{ o.label }}</option>}
      </select>
      <svg ndsIcon="chevron-down"></svg>
    </div>
    ${HELP_ERROR}`,
})
export class NdsSelect extends FieldBase<string> {
  readonly value = model('');
  readonly options = input.required<SelectOption[]>();
  readonly icon = input<string>();
  readonly name = input<string>();
  readonly required = input(false, { transform: booleanAttribute });
  protected opts = computed(() => this.options().map(optionOf));
  protected control = fieldControlClass({ select: true });
  protected describedBy = describedBy;
  writeValue(v: string) { this.value.set(v ?? ''); }
  protected commit(v: string) { this.value.set(v); this.onChange(v); }
}

/** An option that is on or off inside a form. The whole row is the hit area. */
@Component({
  selector: 'nds-checkbox',
  providers: [valueAccessor(() => NdsCheckbox)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display:contents' },
  template: `<label class="nds-check"><input #box type="checkbox" [checked]="checked()" [indeterminate]="indeterminate()" [disabled]="disabled() || formOff()"
    [attr.name]="name() || null" [attr.value]="value() ?? null" (change)="commit($any($event.target).checked)" (blur)="onTouched()" /> {{ label() }}<ng-content /></label>`,
})
export class NdsCheckbox extends NdsControl<boolean> {
  readonly label = input('');
  readonly checked = model(false);
  /** The mixed state, for "select all". */
  readonly indeterminate = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly name = input<string>();
  readonly value = input<string>();
  protected formOff = signal(false);
  override setDisabledState(d: boolean) { this.formOff.set(d); }
  writeValue(v: boolean) { this.checked.set(!!v); }
  protected commit(v: boolean) { this.checked.set(v); this.onChange(v); }
}

/** One radio button, for custom layouts. Most forms want NdsRadioGroup. */
@Component({
  selector: 'nds-radio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display:contents' },
  template: `<label class="nds-radio"><input type="radio" [checked]="checked()" [disabled]="disabled()" [attr.name]="name() || null" [attr.value]="value()"
    (change)="checked.set(true); selected.emit(value())" /> {{ label() }}<ng-content /></label>`,
})
export class NdsRadio {
  readonly label = input('');
  readonly name = input<string>();
  readonly value = input.required<string>();
  readonly checked = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly selected = output<string>();
}

/** Groups checkboxes or radios under a legend. */
@Component({
  selector: 'fieldset[ndsFieldset]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-fieldset' },
  template: `<legend class="nds-field__label">{{ legend() }}</legend><ng-content />`,
})
export class NdsFieldset { readonly legend = input.required<string>(); }

/** Exactly one of two to five visible options. */
@Component({
  selector: 'nds-radio-group',
  providers: [valueAccessor(() => NdsRadioGroup)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display:contents' },
  template: `<fieldset class="nds-fieldset"><legend class="nds-field__label">{{ legend() }}</legend>
    @for (o of opts(); track o.value) {
      <label class="nds-radio"><input type="radio" [name]="name() || auto" [value]="o.value" [disabled]="o.disabled || formOff()"
        [checked]="value() === o.value" (change)="commit(o.value)" (blur)="onTouched()" /> {{ o.label }}</label>
    }</fieldset>`,
})
export class NdsRadioGroup extends NdsControl<string> {
  readonly legend = input.required<string>();
  readonly options = input.required<SelectOption[]>();
  readonly value = model('');
  readonly name = input<string>();
  protected auto = ndsId();
  protected formOff = signal(false);
  protected opts = computed(() => this.options().map(optionOf));
  override setDisabledState(d: boolean) { this.formOff.set(d); }
  writeValue(v: string) { this.value.set(v ?? ''); }
  protected commit(v: string) { this.value.set(v); this.onChange(v); }
}

/** A setting that changes at once. The label says what is on. */
@Component({
  selector: 'nds-switch',
  providers: [valueAccessor(() => NdsSwitch)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display:contents' },
  template: `<label class="nds-switch">
    @if (hideLabel()) {<span class="nds-visually-hidden">{{ label() }}</span>}
    @else {<span class="nds-switch__text"><span>{{ label() }}</span>@if (description()) {<span class="nds-switch__desc">{{ description() }}</span>}</span>}
    <input type="checkbox" role="switch" [checked]="checked()" [disabled]="disabled() || formOff()" [attr.name]="name() || null"
      (change)="commit($any($event.target).checked)" (blur)="onTouched()" /></label>`,
})
export class NdsSwitch extends NdsControl<boolean> {
  readonly label = input.required<string>();
  readonly description = input<string>();
  /** Keep the label for screen readers only. */
  readonly hideLabel = input(false, { transform: booleanAttribute });
  readonly checked = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly name = input<string>();
  readonly haptic = input<HapticName | false>('select');
  protected formOff = signal(false);
  override setDisabledState(d: boolean) { this.formOff.set(d); }
  writeValue(v: boolean) { this.checked.set(!!v); }
  protected commit(v: boolean) { const h = this.haptic(); if (h) haptic(h); this.checked.set(v); this.onChange(v); }
}

/** A value from a range, always shown next to its label. Steps tick on touch devices. */
@Component({
  selector: 'nds-slider',
  providers: [valueAccessor(() => NdsSlider)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-field' },
  template: `<div class="nds-spread"><label class="nds-field__label" [attr.for]="fid()">{{ label() }}</label><output [attr.for]="fid()" class="nds-label nds-tabular">{{ value() }}{{ unit() }}</output></div>
    <input type="range" class="nds-slider" [id]="fid()" [min]="min()" [max]="max()" [step]="step()" [value]="value()" [disabled]="disabled() || formOff()"
      [attr.aria-valuetext]="unit() ? value() + unit() : null" [style.--nds-fill]="fill()" (input)="commit(+$any($event.target).value)" (blur)="onTouched()" />`,
})
export class NdsSlider extends NdsControl<number> {
  readonly label = input.required<string>();
  readonly id = input<string>();
  readonly value = model(0);
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly step = input(1, { transform: numberAttribute });
  /** Appended to the shown value, for example " m" or "%". */
  readonly unit = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  protected auto = ndsId();
  protected fid = computed(() => this.id() || this.auto);
  protected fill = computed(() => pct(this.value() - this.min(), this.max() - this.min()));
  protected formOff = signal(false);
  override setDisabledState(d: boolean) { this.formOff.set(d); }
  writeValue(v: number) { this.value.set(v ?? this.min()); }
  protected commit(n: number) { if (n !== this.value()) haptic('select'); this.value.set(n); this.onChange(n); }
}

export interface SegmentOption { value: string; label: string; icon?: string }
/** Two to five views of the same content. Native radios, so arrow keys and forms just work. */
@Component({
  selector: 'nds-segmented-control',
  imports: [NdsIcon],
  providers: [valueAccessor(() => NdsSegmentedControl)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display:contents' },
  template: `<div [class]="cls()" role="radiogroup" [attr.aria-label]="label()">
    @for (o of opts(); track o.value) {
      <label><input type="radio" [name]="name() || auto" [value]="o.value" [checked]="current() === o.value" (change)="commit(o.value)" />@if (o.icon) {<svg [ndsIcon]="o.icon"></svg>}{{ o.label }}</label>
    }</div>`,
})
export class NdsSegmentedControl extends NdsControl<string> {
  /** Names the group for screen readers. */
  readonly label = input.required<string>();
  readonly options = input.required<Array<SegmentOption | string>>();
  readonly value = model<string>();
  readonly size = input<'sm' | 'md'>();
  readonly name = input<string>();
  protected auto = ndsId();
  protected opts = computed(() => this.options().map((o) => (typeof o === 'string' ? { value: o, label: o, icon: undefined } : o)));
  protected current = computed(() => this.value() ?? this.opts()[0]?.value);
  protected cls = computed(() => segmentedClass(this.size()));
  writeValue(v: string) { this.value.set(v); }
  protected commit(v: string) { haptic('select'); this.value.set(v); this.onChange(v); }
}

/** A search field with a clear button and an optional "/" shortcut. */
@Component({
  selector: 'nds-search',
  imports: [NdsIcon],
  providers: [valueAccessor(() => NdsSearch)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-search', '(document:keydown)': 'slash($event)' },
  template: `<label [attr.for]="fid()" class="nds-visually-hidden">{{ label() }}</label>
    <svg ndsIcon="search"></svg>
    <input #box [id]="fid()" type="search" [attr.placeholder]="placeholder() || ' '" [value]="value()" [attr.name]="name() || null"
      (input)="commit($any($event.target).value)" (blur)="onTouched()" />
    <button type="button" class="nds-search__clear" aria-label="Clear search" (click)="clear(box)"><svg ndsIcon="close" size="sm"></svg></button>
    @if (shortcut()) {<kbd class="nds-kbd" aria-hidden="true">/</kbd>}`,
})
export class NdsSearch extends NdsControl<string> {
  /** Visually hidden label. */
  readonly label = input.required<string>();
  readonly id = input<string>();
  readonly value = model('');
  readonly placeholder = input<string>();
  readonly name = input<string>();
  /** Focus the field when "/" is pressed outside other fields, and show the hint. */
  readonly shortcut = input(true, { transform: booleanAttribute });
  readonly cleared = output<void>();
  private box = viewChild<ElementRef<HTMLInputElement>>('box');
  protected auto = ndsId();
  protected fid = computed(() => this.id() || this.auto);
  writeValue(v: string) { this.value.set(v ?? ''); }
  protected commit(v: string) { this.value.set(v); this.onChange(v); }
  protected clear(box: HTMLInputElement) { this.commit(''); this.cleared.emit(); box.focus(); }
  protected slash(e: KeyboardEvent) {
    const a = document.activeElement as HTMLElement | null;
    if (this.shortcut() && e.key === '/' && !/input|textarea|select/i.test(a?.tagName || '') && !a?.isContentEditable) { e.preventDefault(); this.box()?.nativeElement.focus(); }
  }
}

/** A month grid. Arrow keys move by day and week; the month follows. */
@Component({
  selector: 'nds-calendar',
  imports: [NdsIcon],
  providers: [valueAccessor(() => NdsCalendar)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-calendar', 'role': 'group', '[attr.aria-label]': 'label()' },
  template: `<div class="nds-calendar__head">
      <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label="Previous month" (click)="stepMonth(-1)"><svg ndsIcon="chevron-left"></svg></button>
      <span aria-live="polite">{{ month().title }}</span>
      <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label="Next month" (click)="stepMonth(1)"><svg ndsIcon="chevron-right"></svg></button>
    </div>
    <div class="nds-calendar__grid" #grid>
      @for (d of month().weekdays; track d) {<span class="nds-calendar__dow" aria-hidden="true">{{ d }}</span>}
      @for (b of blanks(); track $index) {<span></span>}
      @for (d of month().days; track d.iso) {
        <button type="button" class="nds-calendar__day" [attr.data-date]="d.iso" [attr.aria-label]="d.label" [attr.aria-pressed]="d.iso === value()"
          [attr.aria-current]="d.iso === today ? 'date' : null" [attr.tabindex]="d.iso === tabbable() ? 0 : -1"
          (click)="choose(d.iso)" (keydown)="key($event, d.iso)">{{ d.day }}</button>
      }
    </div>`,
})
export class NdsCalendar extends NdsControl<string> {
  /** ISO date, for example "2026-12-15". */
  readonly value = model(isoDate(new Date()));
  /** 0 for Sunday (Nepal and Japan), 1 for Monday. */
  readonly weekStart = input(0, { transform: numberAttribute });
  readonly label = input('Choose date');
  private grid = viewChild<ElementRef<HTMLDivElement>>('grid');
  protected today = isoDate(new Date());
  protected view = signal({ y: 0, m: 0 });
  protected focusIso = signal<string | null>(null);
  protected month = computed(() => calendarMonth(this.view().y, this.view().m, this.weekStart()));
  protected blanks = computed(() => Array.from({ length: this.month().blanks }));
  protected tabbable = computed(() => { const want = this.focusIso() || this.value(); return this.month().days.some((d) => d.iso === want) ? want : this.month().days[0].iso; });
  constructor() {
    super();
    effect(() => { const d = parseIso(this.value()); this.view.set({ y: d.getFullYear(), m: d.getMonth() }); });
  }
  writeValue(v: string) { if (v) this.value.set(v); }
  protected stepMonth(n: number) { const d = new Date(this.view().y, this.view().m + n, 1); this.view.set({ y: d.getFullYear(), m: d.getMonth() }); }
  protected choose(iso: string) { haptic('select'); this.value.set(iso); this.onChange(iso); this.focus(iso); }
  protected key(e: KeyboardEvent, iso: string) {
    const n = calendarStep(iso, e.key); if (!n) return;
    e.preventDefault(); const nd = parseIso(n); this.view.set({ y: nd.getFullYear(), m: nd.getMonth() }); this.focus(n);
  }
  private focus(iso: string) {
    this.focusIso.set(iso);
    setTimeout(() => this.grid()?.nativeElement.querySelector<HTMLButtonElement>(`[data-date="${iso}"]`)?.focus());
  }
}

/** A typed date field with a calendar beside it. Typing is always allowed. */
@Component({
  selector: 'nds-date-picker',
  imports: [NdsIcon, NdsCalendar],
  providers: [valueAccessor(() => NdsDatePicker)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-stack' },
  template: `<div class="nds-field">
      ${LABEL}
      <div [class]="control">
        <svg ndsIcon="calendar"></svg>
        <input [id]="fid()" class="nds-field__input" [value]="text()" [attr.aria-invalid]="bad() || null"
          [attr.aria-describedby]="describedBy(!!help() && helpId(), bad() && errorId())"
          (input)="text.set($any($event.target).value)" (blur)="commitText()" (keydown.enter)="commitText()" />
      </div>
      @if (help()) {<p class="nds-field__help" [id]="helpId()">{{ help() }}</p>}
      @if (bad()) {<p class="nds-field__error" [id]="errorId()"><svg ndsIcon="error" size="sm"></svg>{{ invalidMessage() }}</p>}
    </div>
    <nds-calendar [value]="value()" (valueChange)="set($event)" [weekStart]="weekStart()" [label]="calendarLabel() || 'Choose ' + label().toLowerCase()" />`,
})
export class NdsDatePicker extends FieldBase<string> {
  readonly value = model(isoDate(new Date()));
  readonly weekStart = input(0, { transform: numberAttribute });
  readonly calendarLabel = input<string>();
  /** Shown when a typed date cannot be read. */
  readonly invalidMessage = input('Enter a date like 15 Dec 2026');
  protected text = signal('');
  protected bad = signal(false);
  protected control = fieldControlClass();
  protected describedBy = describedBy;
  constructor() { super(); effect(() => { this.text.set(formatDate(parseIso(this.value()))); this.bad.set(false); }); }
  writeValue(v: string) { if (v) this.value.set(v); }
  protected set(iso: string) { this.value.set(iso); this.onChange(iso); }
  protected commitText() { const iso = parseDateInput(this.text()); if (iso) this.set(iso); else this.bad.set(true); this.onTouched(); }
}

/** A drop zone with a real file input inside: click, keyboard and drag all work. */
@Component({
  selector: 'nds-file-upload',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display:contents' },
  template: `<label class="nds-dropzone" [class.is-dragover]="over()" (dragenter)="over.set(true)" (dragover)="over.set(true)" (dragleave)="over.set(false)" (drop)="over.set(false)">
    <input type="file" [multiple]="multiple()" [attr.accept]="accept() || null" [attr.name]="name() || null" (change)="pick($event)" />
    <span class="nds-dropzone__art" aria-hidden="true" [innerHTML]="art()"></span>
    <span class="nds-label-lg">{{ title() }}</span>
    @if (hint()) {<span class="nds-body-sm nds-text-muted">{{ hint() }}</span>}
  </label>`,
})
export class NdsFileUpload {
  private t = useTrusted();
  readonly title = input('Drop files here');
  readonly hint = input<string>();
  readonly illicon = input('upload');
  readonly multiple = input(true, { transform: booleanAttribute });
  readonly accept = input<string>();
  readonly name = input<string>();
  readonly files = output<File[]>();
  protected over = signal(false);
  protected art = signal<unknown>('');
  constructor() { if (isPlatformBrowser(inject(PLATFORM_ID))) afterNextRender(() => this.art.set(this.t.illicon(this.illicon()))); }
  protected pick(e: Event) { this.files.emit(Array.from((e.target as HTMLInputElement).files || [])); }
}

export interface FileItem { name: string; icon?: string; size?: string; progress?: number; error?: string; done?: boolean; onRetry?: () => void }
/** Per-file progress, success and failure under a FileUpload. */
@Component({
  selector: 'ul[ndsFileList]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-filelist' },
  template: `@for (f of files(); track f.name + $index) {
    <li [class.is-error]="!!f.error">
      <svg [ndsIcon]="f.icon || 'file'"></svg>
      <span class="nds-filelist__name">{{ f.name }}
        @if (f.progress != null && !f.done && !f.error) {<span class="nds-progress nds-progress--inline" role="progressbar" [attr.aria-valuenow]="f.progress" aria-valuemin="0" aria-valuemax="100" [attr.aria-label]="'Uploading ' + f.name" [style.--nds-value]="f.progress + '%'"></span>}
        @if (f.error) {<span class="nds-field__error">{{ f.error }}</span>}
      </span>
      @if (f.error) {@if (f.onRetry || retryable()) {<button type="button" class="nds-btn nds-btn--ghost nds-btn--sm" (click)="f.onRetry?.(); retry.emit(f)">Retry</button>}}
      @else {<span class="nds-caption nds-text-muted">{{ f.progress != null && !f.done ? f.progress + '%' : f.size }}</span>}
      @if (f.done) {<svg ndsIcon="success" label="Uploaded" style="color: var(--nds-success-text)"></svg>}
    </li>
  }`,
})
export class NdsFileList {
  readonly files = input.required<FileItem[]>();
  /** Show Retry on failed files and emit (retry); or give a file its own onRetry. */
  readonly retryable = input(false, { transform: booleanAttribute });
  readonly retry = output<FileItem>();
}
