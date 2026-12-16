import { ChangeDetectionStrategy, Component, ElementRef, booleanAttribute, computed, inject, input, model } from "@angular/core";
import { buttonClass, haptic, iconButtonClass, linkClass, type ButtonSize, type ButtonVariant, type ControlSize, type HapticName, type IconButtonVariant } from '@nirmal/design-system-core';
import { NdsIcon } from './icon.js';

/** Starts an action: <button ndsButton> or, for a link that looks like a button, <a ndsButton href>. */
@Component({
  selector: 'button[ndsButton], a[ndsButton]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.type]': 'btnType()', '[class]': 'cls()', '[attr.aria-busy]': 'loading() || null', '(click)': 'press()' },
  template: `@if (iconStart()) {<svg [ndsIcon]="iconStart()!"></svg>}<ng-content />@if (iconEnd()) {<svg [ndsIcon]="iconEnd()!"></svg>}`,
})
export class NdsButton {
  readonly variant = input<ButtonVariant>();
  readonly size = input<ButtonSize>();
  readonly block = input(false, { transform: booleanAttribute });
  /** Swaps the label for a spinner and keeps the width; sets aria-busy. */
  readonly loading = input(false, { transform: booleanAttribute });
  readonly iconStart = input<string>();
  readonly iconEnd = input<string>();
  /** A haptic pattern to play on press. */
  readonly haptic = input<HapticName>();
  /** The button's type; "button" unless set. Ignored on links. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  private isButton = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'button';
  protected btnType = computed(() => (this.isButton ? this.type() : null));
  protected cls = computed(() => buttonClass({ variant: this.variant(), size: this.size(), block: this.block() }));
  protected press() { const h = this.haptic(); if (h) haptic(h); }
}

/** An action shown as an icon alone: <button ndsIconButton icon="share" label="Share">. The hit area is never smaller than 44px. */
@Component({
  selector: 'button[ndsIconButton], a[ndsIconButton]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.type]': 'btnType()', '[class]': 'cls()', '[attr.aria-label]': 'label()', '[attr.aria-pressed]': 'pressed() ?? null', '(click)': 'press()' },
  template: `<svg [ndsIcon]="icon()"></svg>`,
})
export class NdsIconButton {
  readonly icon = input.required<string>();
  /** Required: names the action for screen readers. */
  readonly label = input.required<string>();
  readonly variant = input<IconButtonVariant>();
  readonly size = input<ControlSize>();
  /** Makes it a toggle button (aria-pressed); use [(pressed)]. */
  readonly pressed = model<boolean | undefined>(undefined);
  readonly haptic = input<HapticName>();
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  private isButton = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'button';
  protected btnType = computed(() => (this.isButton ? this.type() : null));
  protected cls = computed(() => iconButtonClass({ variant: this.variant(), size: this.size() }));
  protected press() { const h = this.haptic(); if (h) haptic(h); const p = this.pressed(); if (p !== undefined) this.pressed.set(!p); }
}

/** Moves to another place: <a ndsLink href>. Name the destination, never "click here". */
@Component({
  selector: 'a[ndsLink]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.target]': 'external() ? "_blank" : null', '[attr.rel]': 'external() ? "noopener noreferrer" : null' },
  template: `<ng-content />@if (trailing()) {<svg [ndsIcon]="trailing()!" size="sm"></svg>}@if (external()) {<span class="nds-visually-hidden"> (opens in a new tab)</span>}`,
})
export class NdsLink {
  /** A link on its own line: bold, no underline until hover, with an arrow. */
  readonly standalone = input(false, { transform: booleanAttribute });
  /** Opens in a new tab with rel="noopener noreferrer" and the external icon. */
  readonly external = input(false, { transform: booleanAttribute });
  readonly icon = input<string>();
  protected cls = computed(() => linkClass(this.standalone()));
  protected trailing = computed(() => this.icon() ?? (this.external() ? 'external' : this.standalone() ? 'arrow-right' : undefined));
}
