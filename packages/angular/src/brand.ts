import { ChangeDetectionStrategy, Component, DestroyRef, PLATFORM_ID, afterNextRender, booleanAttribute, numberAttribute, computed, inject, input, model, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { onModeChange, rovingIndex, segmentedClass, setMode, storedMode, type ModeChoice } from '@nirmal/design-system-core';
import { NdsIcon, useTrusted } from './icon.js';

/** Re-render when a theme script loads late or the mode changes. */
function themeTick() {
  const tick = signal(0);
  const destroy = inject(DestroyRef);
  afterNextRender(() => { tick.update((t) => t + 1); const off = onModeChange(() => tick.update((t) => t + 1)); destroy.onDestroy(off); });
  return tick;
}

/** The Nirmal mark, drawn from the active theme's tokens: <span ndsLogo></span>. */
@Component({
  selector: '[ndsLogo]',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-logo', 'role': 'img', '[attr.aria-label]': 'label()', '[style.--nds-logo-size]': 'size() + "px"', '[innerHTML]': 'html()' },
})
export class NdsLogo {
  private t = useTrusted();
  private tick = themeTick();
  /** Mark size in px. */
  readonly size = input(40, { transform: numberAttribute });
  /** Add the wordmark. */
  readonly lockup = input(false, { transform: booleanAttribute });
  readonly label = input('Nirmal');
  protected html = computed(() => (this.tick(), this.t.logo(this.size(), this.lockup())));
}

/** The theme's pattern as a band or block. Decoration only: <div ndsPattern></div>. */
@Component({
  selector: '[ndsPattern]',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-pattern', 'aria-hidden': 'true', '[style.--nds-pattern-size]': 'size() ? size() + "px" : null', '[style.height]': 'h()' },
})
export class NdsPattern {
  readonly size = input<number>();
  readonly height = input<number | string>(40);
  protected h = computed(() => { const v = this.height(); return typeof v === 'number' ? v + 'px' : v; });
}

const MODE_OPTIONS: Array<{ value: ModeChoice; label: string; icon: string }> = [
  { value: 'auto', label: 'Auto', icon: 'contrast' }, { value: 'day', label: 'Day', icon: 'sun' },
  { value: 'evening', label: 'Evening', icon: 'sunset' }, { value: 'night', label: 'Night', icon: 'moon' },
  { value: 'bright', label: 'Bright sun', icon: 'eye' },
];

/** Day, Evening, Night, Bright sun or Auto. Applies the mode and remembers it per device. */
@Component({
  selector: 'nds-mode-switch',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display:contents' },
  template: `
    <div [class]="cls()" role="radiogroup" [attr.aria-label]="label()" data-nds-mode-switch="">
      @for (o of options(); track o.value; let i = $index) {
        <button #b type="button" role="radio" [attr.data-mode]="o.value" [attr.aria-checked]="value() === o.value"
          [attr.tabindex]="value() === o.value ? 0 : -1" (click)="pick(o.value)" (keydown)="key($event, i)">
          <svg [ndsIcon]="o.icon"></svg>{{ o.label }}</button>
      }
    </div>`,
})
export class NdsModeSwitch {
  readonly value = model<ModeChoice>('auto');
  /** Which modes to offer, in order. */
  readonly modes = input<ModeChoice[]>();
  readonly size = input<'sm' | 'md'>();
  readonly label = input('Display mode');
  /** Apply the choice to the page (default) or only report it. */
  readonly apply = input(true, { transform: booleanAttribute });
  protected options = computed(() => MODE_OPTIONS.filter((o) => !this.modes() || this.modes()!.includes(o.value)));
  protected cls = computed(() => segmentedClass(this.size()));
  constructor() {
    if (isPlatformBrowser(inject(PLATFORM_ID))) afterNextRender(() => { const s = storedMode(); if (s) this.value.set(s); });
  }
  protected pick(m: ModeChoice) { this.value.set(m); if (this.apply()) setMode(m); }
  protected key(e: KeyboardEvent, i: number) {
    const opts = this.options(), j = rovingIndex(e.key, i, opts.length);
    if (j == null) return;
    e.preventDefault(); this.pick(opts[j].value);
    ((e.currentTarget as HTMLElement).parentElement?.children[j] as HTMLElement | undefined)?.focus();
  }
}
