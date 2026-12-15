import { ChangeDetectionStrategy, Component, ElementRef, booleanAttribute, computed, inject, input, model, numberAttribute, output } from '@angular/core';
import { avatarClass, badgeClass, chipClass, haptic, initials, type AvatarSize, type BadgeTone } from '@nirmal/design-system-core';
import { NdsIcon } from './icon.js';

/** A filter chip that toggles (aria-pressed) or an assist chip that starts a small action: <button ndsChip>. */
@Component({
  selector: 'button[ndsChip]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'type': 'button', '[class]': 'cls()', '[attr.aria-pressed]': 'variant() === "filter" ? pressed() : null', '(click)': 'press()' },
  template: `@if (lead()) {<svg [ndsIcon]="lead()!" [size]="'sm'"></svg>}<ng-content />`,
})
export class NdsChip {
  readonly variant = input<'filter' | 'assist'>('filter');
  readonly pressed = model(false);
  readonly icon = input<string>();
  protected cls = computed(() => chipClass(this.variant()));
  protected lead = computed(() => this.icon() ?? (this.variant() === 'filter' && this.pressed() ? 'check' : undefined));
  protected press() { if (this.variant() === 'filter') { haptic('select'); this.pressed.set(!this.pressed()); } }
}

/** A chosen value with a remove button: <span ndsInputChip (remove)="...">Lisbon</span>. */
@Component({
  selector: 'span[ndsInputChip]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-chip nds-chip--input' },
  template: `@if (icon()) {<svg [ndsIcon]="icon()!" [size]="'sm'"></svg>}<ng-content /><button type="button" [attr.aria-label]="removeLabel() || 'Remove ' + text()" [disabled]="disabled()" (click)="remove.emit()"><svg ndsIcon="close" [size]="'sm'"></svg></button>`,
})
export class NdsInputChip {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly icon = input<string>();
  readonly removeLabel = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly remove = output<void>();
  protected text() { return (this.el.nativeElement.textContent || '').trim(); }
}

/** A short status or count. Always pair the colour with a word: <span ndsBadge tone="success">. */
@Component({
  selector: '[ndsBadge]',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `@if (icon()) {<svg [ndsIcon]="icon()!" [size]="'xs'"></svg>}<ng-content />`,
})
export class NdsBadge {
  readonly tone = input<BadgeTone>();
  readonly solid = input(false, { transform: booleanAttribute });
  readonly icon = input<string>();
  protected cls = computed(() => badgeClass({ tone: this.tone(), solid: this.solid() }));
}

/** Puts a count or an unread dot on the corner of an icon button: <span ndsBadgeAnchor [count]="3">. */
@Component({
  selector: '[ndsBadgeAnchor]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-badge-anchor' },
  template: `<ng-content />@if (count() != null) {<span [class]="cls()" aria-hidden="true">{{ count() }}</span>} @else {<span class="nds-badge--dot" aria-hidden="true"></span>}`,
})
export class NdsBadgeAnchor {
  /** Leave out for a dot. Say the same in the trigger's label. */
  readonly count = input<number | string>();
  readonly tone = input<BadgeTone>('sun');
  protected cls = computed(() => badgeClass({ tone: this.tone(), solid: true, count: true }));
}

/** A photo, or initials on a tinted ground: <span ndsAvatar name="Asha Rai"></span>. */
@Component({
  selector: '[ndsAvatar]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.role]': 'decorative() ? null : "img"', '[attr.aria-label]': 'decorative() ? null : (online() ? name() + ", online" : name())', '[attr.aria-hidden]': 'decorative() ? "true" : null' },
  template: `@if (src()) {<img [src]="src()" alt="" />} @else {{{ initials() }}}@if (online()) {<span class="nds-avatar__status"></span>}`,
})
export class NdsAvatar {
  /** The accessible name and the source of the initials. */
  readonly name = input.required<string>();
  readonly src = input<string>();
  readonly size = input<AvatarSize>();
  /** The accent-tinted ground. */
  readonly alt = input(false, { transform: booleanAttribute });
  readonly online = input(false, { transform: booleanAttribute });
  readonly decorative = input(false, { transform: booleanAttribute });
  protected cls = computed(() => avatarClass({ size: this.size(), alt: this.alt() }));
  protected initials = computed(() => initials(this.name()));
}

/** Overlapping avatars ending with a count. */
@Component({
  selector: 'nds-avatar-group',
  imports: [NdsAvatar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-avatar-group', 'role': 'img', '[attr.aria-label]': 'label()' },
  template: `@for (p of shown(); track p.name + $index; let i = $index) {<span ndsAvatar [name]="p.name" [src]="p.src" [alt]="p.alt ?? i % 2 === 1" [size]="size()" decorative></span>}
    @if (more() > 0) {<span [class]="moreCls()" aria-hidden="true">+{{ more() }}</span>}`,
})
export class NdsAvatarGroup {
  /** For example "5 collaborators". */
  readonly label = input.required<string>();
  readonly people = input.required<Array<{ name: string; src?: string; alt?: boolean }>>();
  readonly max = input(3, { transform: numberAttribute });
  readonly size = input<AvatarSize>('sm');
  protected shown = computed(() => this.people().slice(0, this.max()));
  protected more = computed(() => this.people().length - this.shown().length);
  protected moreCls = computed(() => avatarClass({ size: this.size(), more: true }));
}
