import { ChangeDetectionStrategy, Component, Directive, ElementRef, PLATFORM_ID, booleanAttribute, effect, inject, input, model, output, signal, viewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { buttonClass, type ButtonVariant } from '@nirmal/design-system-core';
import { NdsIcon } from './icon.js';
import { ndsId } from './util.js';

/** Footer actions for a dialog or sheet: <div ndsDialogFoot>...</div>. */
@Directive({ selector: '[ndsDialogFoot]', host: { 'class': 'nds-dialog__foot' } })
export class NdsDialogFoot {}

@Directive()
abstract class ModalBase {
  protected browser = isPlatformBrowser(inject(PLATFORM_ID));
  /** Two-way: [(open)]. Escape, the close button, a scrim click and form method="dialog" set it false. */
  readonly open = model(false);
  readonly title = input.required<string>();
  readonly closeLabel = input('Close');
  readonly closed = output<void>();
  protected id = ndsId();
  protected dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');
  private back: Element | null = null;
  constructor() {
    effect(() => {
      const open = this.open();
      if (!this.browser) return;
      const d = this.dlg().nativeElement;
      if (open && !d.open) { this.back = document.activeElement; d.showModal?.(); }
      if (!open && d.open) d.close();
    });
  }
  protected onClose() { this.open.set(false); this.closed.emit(); (this.back as HTMLElement | null)?.focus?.(); }
  protected close() { this.dlg().nativeElement.close(); }
  protected scrim(e: MouseEvent) {
    const d = e.currentTarget as HTMLDialogElement;
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  }
}
const HEAD = `<div class="nds-dialog__head"><h2 class="nds-h4" [id]="id">{{ title() }}</h2>
  <button type="button" class="nds-icon-btn nds-icon-btn--sm" [attr.aria-label]="closeLabel()" (click)="close()"><svg ndsIcon="close"></svg></button></div>`;

/** A decision that must be dealt with before going on. Native dialog: focus is trapped and the page behind is inert. */
@Component({
  selector: 'nds-dialog',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display: contents' },
  template: `<dialog #dlg class="nds-dialog" [attr.aria-labelledby]="id" (close)="onClose()" (click)="scrim($event)">${HEAD}
    <div class="nds-dialog__body"><ng-content /></div><ng-content select="[ndsDialogFoot]" /></dialog>`,
})
export class NdsDialog extends ModalBase {}

/** A panel from the bottom (or side) that keeps context visible. */
@Component({
  selector: 'nds-sheet',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display: contents' },
  template: `<dialog #dlg class="nds-sheet" [class.nds-sheet--side]="side()" [attr.aria-labelledby]="id" (close)="onClose()" (click)="scrim($event)">
    <span class="nds-sheet__handle" aria-hidden="true"></span>${HEAD}
    <div class="nds-sheet__body"><ng-content /></div><ng-content select="[ndsDialogFoot]" /></dialog>`,
})
export class NdsSheet extends ModalBase {
  /** Slide in from the side on wide screens. */
  readonly side = input(false, { transform: booleanAttribute });
}

export type MenuEntry =
  | { label: string; icon?: string; kbd?: string; danger?: boolean; disabled?: boolean; checked?: boolean; onSelect?: () => void; separator?: undefined }
  | { separator: true };

/** A short list of actions from a button. Arrows move, Escape closes, a letter jumps. */
@Component({
  selector: 'nds-menu',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'nds-menu', '(document:click)': 'outside($event)' },
  template: `<button #btn [id]="id" type="button" [class]="triggerClass()" aria-haspopup="menu" [attr.aria-expanded]="isOpen()"
      (click)="isOpen() ? hide() : show('first')" (keydown)="triggerKey($event)">@if (triggerIcon()) {<svg [ndsIcon]="triggerIcon()!"></svg>}{{ label() }}<svg ndsIcon="chevron-down"></svg></button>
    <div #list class="nds-menu__list" role="menu" [attr.aria-labelledby]="id" [hidden]="!isOpen()" (keydown)="key($event)">
      @for (it of items(); track $index) {
        @if (it.separator) {<hr role="separator">}
        @else {<button type="button" tabindex="-1" [disabled]="!!it.disabled" [attr.role]="it.checked !== undefined ? 'menuitemcheckbox' : 'menuitem'"
          [attr.aria-checked]="it.checked ?? null" [class.is-danger]="!!it.danger" (click)="pick(it)">@if (iconOf(it); as ic) {<svg [ndsIcon]="ic"></svg>}{{ it.label }}@if (it.kbd) {<kbd class="nds-kbd">{{ it.kbd }}</kbd>}</button>}
      }
    </div>`,
})
export class NdsMenu {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly label = input.required<string>();
  readonly items = input.required<MenuEntry[]>();
  readonly triggerVariant = input<ButtonVariant>('secondary');
  readonly triggerIcon = input<string>();
  readonly selected = output<MenuEntry>();
  protected isOpen = signal(false);
  protected id = ndsId();
  private btn = viewChild.required<ElementRef<HTMLButtonElement>>('btn');
  private list = viewChild.required<ElementRef<HTMLDivElement>>('list');
  protected triggerClass = () => buttonClass({ variant: this.triggerVariant() });
  protected iconOf(it: MenuEntry) { if (it.separator) return null; return it.checked !== undefined ? (it.checked ? 'check' : it.icon) : it.icon; }
  private entries() { return Array.from(this.list().nativeElement.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]:not(:disabled)')); }
  protected show(where: 'first' | 'last') {
    this.isOpen.set(true);
    setTimeout(() => { const it = this.entries(); (where === 'last' ? it[it.length - 1] : it[0])?.focus(); });
  }
  protected hide(focusBtn = false) { this.isOpen.set(false); if (focusBtn) this.btn().nativeElement.focus(); }
  protected pick(it: MenuEntry) { if (!it.separator) it.onSelect?.(); this.selected.emit(it); this.hide(true); }
  protected outside(e: MouseEvent) { if (this.isOpen() && !this.host.nativeElement.contains(e.target as Node)) this.isOpen.set(false); }
  protected triggerKey(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') { e.preventDefault(); this.show('first'); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.show('last'); }
  }
  protected key(e: KeyboardEvent) {
    const it = this.entries(), i = it.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'Escape') { e.preventDefault(); this.hide(true); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); it[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); it[it.length - 1]?.focus(); }
    else if (e.key === 'Tab') this.hide();
    else if (e.key.length === 1) it.find((x) => x.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()))?.focus();
  }
}

/** Rich, non-modal content on a trigger, on the native popover: light dismiss and Escape come free. */
@Component({
  selector: 'nds-popover',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display: contents' },
  template: `<button type="button" [class]="triggerClass()" [attr.popovertarget]="id" (click)="fallback(pop)">@if (triggerIcon()) {<svg [ndsIcon]="triggerIcon()!"></svg>}{{ label() }}</button>
    <div #pop popover="auto" [id]="id" class="nds-popover">@if (title()) {<p class="nds-label">{{ title() }}</p>}<ng-content /></div>`,
})
export class NdsPopover {
  readonly label = input.required<string>();
  readonly title = input<string>();
  readonly triggerVariant = input<ButtonVariant>('secondary');
  readonly triggerIcon = input<string>();
  protected id = ndsId();
  protected triggerClass = () => buttonClass({ variant: this.triggerVariant() });
  protected fallback(p: HTMLElement) {
    if ('popover' in HTMLElement.prototype) return;
    p.style.display = p.style.display === 'flex' ? 'none' : 'flex';
  }
}
