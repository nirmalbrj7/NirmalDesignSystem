import { AfterContentInit, ChangeDetectionStrategy, Component, ElementRef, Injectable, booleanAttribute, computed, inject, input, numberAttribute, output, signal } from '@angular/core';
import { bannerClass, pct, progressClass, spinnerClass, toast, toastClass, toneIcon, type SpinnerSize, type Tone, type ToastOptions } from '@nirmal/design-system-core';
import { NdsIcon } from './icon.js';
import { ndsId } from './util.js';

/** A page or section message that stays until the situation changes. Danger banners are alerts. Project an [ndsBannerAction]. */
@Component({
  selector: 'nds-banner',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.role]': 'tone() === "danger" ? "alert" : "status"' },
  template: `<svg [ndsIcon]="icon()"></svg>
    <div class="nds-banner__body"><p class="nds-banner__title">{{ title() }}</p><ng-content /></div>
    <ng-content select="[ndsBannerAction]" />
    @if (dismissible()) {<button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label="Dismiss" (click)="dismiss.emit()"><svg ndsIcon="close"></svg></button>}`,
})
export class NdsBanner {
  readonly tone = input<Tone>('info');
  readonly title = input.required<string>();
  readonly dismissible = input(false, { transform: booleanAttribute });
  readonly dismiss = output<void>();
  protected cls = computed(() => bannerClass(this.tone()));
  protected icon = computed(() => toneIcon(this.tone()));
}

/** A toast drawn in place, for layouts and documentation. To show one, inject NdsToaster. */
@Component({
  selector: 'nds-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', 'role': 'status' },
  template: `<span class="nds-toast__sun" aria-hidden="true"></span>
    <div class="nds-toast__body"><p class="nds-toast__title">{{ title() }}</p>@if (body()) {<p>{{ body() }}</p>}</div>
    @if (action()) {<button type="button" class="nds-toast__action" (click)="acted.emit()">{{ action() }}</button>}`,
})
export class NdsToast {
  readonly tone = input<Tone>('neutral');
  readonly title = input.required<string>();
  readonly body = input<string>();
  readonly action = input<string>();
  readonly acted = output<void>();
  protected cls = computed(() => toastClass(this.tone(), true));
}
/** Shows a brief confirmation that leaves after about five seconds. */
@Injectable({ providedIn: 'root' })
export class NdsToaster { show(options: ToastOptions | string) { return toast(options); } }

/** How far a task has come. */
@Component({
  selector: 'nds-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-field' },
  template: `@if (indeterminate()) {<span class="nds-label" [id]="id">{{ label() }}</span><div [class]="cls()" role="progressbar" [attr.aria-labelledby]="id"></div>}
    @else {<div class="nds-spread"><span class="nds-label" [id]="id">{{ label() }}</span><span class="nds-caption nds-tabular" aria-hidden="true">{{ shown() }}</span></div>
      <div [class]="cls()" role="progressbar" [attr.aria-labelledby]="id" [attr.aria-valuenow]="value()" aria-valuemin="0" [attr.aria-valuemax]="max()"
        [attr.aria-valuetext]="shown()" [style.--nds-value]="fill()" [style.--nds-steps]="segmented() ? max() : null"></div>}`,
})
export class NdsProgressBar {
  readonly label = input.required<string>();
  readonly value = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  /** Chapter-style segments: value counts steps, max is the number of steps. */
  readonly segmented = input(false, { transform: booleanAttribute });
  readonly indeterminate = input(false, { transform: booleanAttribute });
  readonly valueText = input<string>();
  protected id = ndsId();
  protected cls = computed(() => progressClass({ segmented: this.segmented(), indeterminate: this.indeterminate() }));
  protected fill = computed(() => pct(this.value(), this.max()));
  protected shown = computed(() => this.valueText() ?? (this.segmented() ? `${this.value()} of ${this.max()}` : `${Math.round((this.value() / this.max()) * 100)}%`));
}

/** A short wait of unknown length: <span ndsSpinner></span>. */
@Component({
  selector: '[ndsSpinner]',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.role]': 'decorative() ? null : "status"', '[attr.aria-label]': 'decorative() ? null : label()', '[attr.aria-hidden]': 'decorative() ? "true" : null' },
})
export class NdsSpinner {
  readonly size = input<SpinnerSize>();
  readonly label = input('Loading');
  /** Hide it when text beside it says what is happening. */
  readonly decorative = input(false, { transform: booleanAttribute });
  protected cls = computed(() => spinnerClass(this.size()));
}

/** A placeholder shaped like the content that is loading: <div ndsSkeleton [width]="120"></div>. */
@Component({
  selector: '[ndsSkeleton]',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-skeleton', 'aria-hidden': 'true', '[style.width]': 'px(width())', '[style.height]': 'px(height())', '[style.border-radius]': 'px(radius())' },
})
export class NdsSkeleton {
  readonly width = input<number | string>();
  readonly height = input<number | string>(14);
  readonly radius = input<number | string>();
  protected px(v?: number | string) { return typeof v === 'number' ? v + 'px' : v ?? null; }
}

/** A short label on hover and focus. Project one focusable trigger. Escape hides it until the pointer or focus leaves. */
@Component({
  selector: 'nds-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-tooltip', '[class.nds-tooltip--open]': 'open()', '(keydown.escape)': 'hidden.set(true)', '(mouseleave)': 'hidden.set(false)', '(focusout)': 'hidden.set(false)' },
  template: `<ng-content /><span role="tooltip" [id]="id" [style.display]="hidden() ? 'none' : null">{{ content() }}</span>`,
})
export class NdsTooltip implements AfterContentInit {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly content = input.required<string>();
  readonly open = input(false, { transform: booleanAttribute });
  protected id = ndsId();
  protected hidden = signal(false);
  ngAfterContentInit() {
    const trigger = this.el.nativeElement.firstElementChild;
    if (trigger && trigger.getAttribute('role') !== 'tooltip') {
      const had = trigger.getAttribute('aria-describedby');
      trigger.setAttribute('aria-describedby', had ? had + ' ' + this.id : this.id);
    }
  }
}
