'use client';
import * as React from 'react';
import { buttonClass, cx, type ButtonVariant } from '@nirmal/design-system-core';
import { Icon, renderIcon, type IconLike } from './icon.js';

interface ModalBase extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'title' | 'open'> {
  open: boolean;
  /** Called on Escape, the close button, a scrim click or form method="dialog". */
  onClose: () => void;
  title: React.ReactNode;
  footer?: React.ReactNode;
  closeLabel?: string;
}
function useModal(open: boolean, onClose: () => void) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const back = React.useRef<Element | null>(null);
  React.useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { back.current = document.activeElement; d.showModal?.(); }
    if (!open && d.open) d.close();
  }, [open]);
  React.useEffect(() => {
    const d = ref.current; if (!d) return;
    const onC = () => { onClose(); (back.current as HTMLElement | null)?.focus?.(); };
    d.addEventListener('close', onC);
    return () => d.removeEventListener('close', onC);
  }, [onClose]);
  const onClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close();
  };
  return { ref, onClick };
}
function Head({ id, title, closeLabel, onClose }: { id: string; title: React.ReactNode; closeLabel: string; onClose: () => void }) {
  return <div className="nds-dialog__head"><h2 className="nds-h4" id={id}>{title}</h2>
    <button type="button" className="nds-icon-btn nds-icon-btn--sm" aria-label={closeLabel} onClick={onClose}><Icon name="close" /></button></div>;
}

export type DialogProps = ModalBase;
/** A decision that must be dealt with before going on. Native dialog: focus is trapped and the page behind is inert. */
export function Dialog({ open, onClose, title, footer, closeLabel = 'Close', className, children, ...rest }: DialogProps) {
  const id = 'nds' + React.useId().replace(/:/g, '');
  const { ref, onClick } = useModal(open, onClose);
  return (
    <dialog {...rest} ref={ref} className={cx('nds-dialog', className)} aria-labelledby={id} onClick={onClick}>
      <Head id={id} title={title} closeLabel={closeLabel} onClose={() => ref.current?.close()} />
      <div className="nds-dialog__body">{children}</div>
      {footer && <div className="nds-dialog__foot">{footer}</div>}
    </dialog>
  );
}

export interface SheetProps extends ModalBase { /** Slide in from the side on wide screens. */ side?: boolean; }
/** A panel from the bottom (or side) that keeps context visible. */
export function Sheet({ open, onClose, title, footer, side, closeLabel = 'Close', className, children, ...rest }: SheetProps) {
  const id = 'nds' + React.useId().replace(/:/g, '');
  const { ref, onClick } = useModal(open, onClose);
  return (
    <dialog {...rest} ref={ref} className={cx('nds-sheet', side && 'nds-sheet--side', className)} aria-labelledby={id} onClick={onClick}>
      <span className="nds-sheet__handle" aria-hidden="true" />
      <Head id={id} title={title} closeLabel={closeLabel} onClose={() => ref.current?.close()} />
      <div className="nds-sheet__body">{children}</div>
      {footer && <div className="nds-dialog__foot">{footer}</div>}
    </dialog>
  );
}

export type MenuEntry =
  | { label: string; icon?: IconLike; kbd?: string; danger?: boolean; disabled?: boolean; onSelect?: () => void; checked?: undefined }
  | { label: string; icon?: IconLike; checked: boolean; onSelect?: () => void; disabled?: boolean }
  | { separator: true };
export interface MenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The trigger's text. */
  label: React.ReactNode;
  items: MenuEntry[];
  triggerVariant?: ButtonVariant;
  triggerIcon?: IconLike;
}
/** A short list of actions from a button. Arrows move, Escape closes, a letter jumps. */
export function Menu({ label, items, triggerVariant = 'secondary', triggerIcon, className, ...rest }: MenuProps) {
  const [open, setOpen] = React.useState(false);
  const id = 'nds' + React.useId().replace(/:/g, '');
  const wrap = React.useRef<HTMLDivElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  const list = React.useRef<HTMLDivElement>(null);
  const pending = React.useRef<'first' | 'last' | null>(null);
  const entries = () => Array.from(list.current?.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]:not(:disabled)') || []);
  const show = (where: 'first' | 'last' = 'first') => { pending.current = where; setOpen(true); };
  const hide = (focusBtn?: boolean) => { setOpen(false); if (focusBtn) btn.current?.focus(); };
  React.useEffect(() => {
    if (!open) return;
    const it = entries(); if (pending.current && it.length) (pending.current === 'last' ? it[it.length - 1] : it[0]).focus();
    const out = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('click', out);
    return () => document.removeEventListener('click', out);
  }, [open]);
  const onKey = (e: React.KeyboardEvent) => {
    const it = entries(), i = it.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'Escape') { e.preventDefault(); hide(true); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); it[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); it[it.length - 1]?.focus(); }
    else if (e.key === 'Tab') hide();
    else if (e.key.length === 1) it.find((x) => x.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()))?.focus();
  };
  return (
    <div {...rest} ref={wrap} className={cx('nds-menu', className)}>
      <button ref={btn} id={id} type="button" className={buttonClass({ variant: triggerVariant })} aria-haspopup="menu" aria-expanded={open}
        onClick={() => (open ? hide() : show())} onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); show(); } else if (e.key === 'ArrowUp') { e.preventDefault(); show('last'); } }}>
        {renderIcon(triggerIcon)}{label}<Icon name="chevron-down" />
      </button>
      <div ref={list} className="nds-menu__list" role="menu" aria-labelledby={id} hidden={!open} onKeyDown={onKey}>
        {items.map((it, i) => 'separator' in it ? <hr key={i} role="separator" /> : (
          <button key={i} type="button" tabIndex={-1} disabled={it.disabled}
            role={it.checked !== undefined ? 'menuitemcheckbox' : 'menuitem'} aria-checked={it.checked}
            className={'danger' in it && it.danger ? 'is-danger' : undefined}
            onClick={() => { it.onSelect?.(); hide(true); }}>
            {renderIcon(it.checked !== undefined ? (it.checked ? 'check' : it.icon) : it.icon)}{it.label}{'kbd' in it && it.kbd && <kbd className="nds-kbd">{it.kbd}</kbd>}
          </button>))}
      </div>
    </div>
  );
}

export interface PopoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The trigger's text. */
  label: React.ReactNode;
  title?: React.ReactNode;
  triggerVariant?: ButtonVariant;
  triggerIcon?: IconLike;
}
/** Rich, non-modal content on a trigger, on the native popover: light dismiss and Escape come free. */
export function Popover({ label, title, triggerVariant = 'secondary', triggerIcon, className, children, ...rest }: PopoverProps) {
  const id = 'nds' + React.useId().replace(/:/g, '');
  const pop = React.useRef<HTMLDivElement>(null);
  const fallback = () => { if (typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype) return; const p = pop.current; if (p) p.style.display = p.style.display === 'flex' ? 'none' : 'flex'; };
  return (
    <>
      <button type="button" className={buttonClass({ variant: triggerVariant })} popoverTarget={id} onClick={fallback}>{renderIcon(triggerIcon)}{label}</button>
      <div {...rest} ref={pop} {...{ popover: 'auto' }} id={id} className={cx('nds-popover', className)}>
        {title && <p className="nds-label">{title}</p>}
        {children}
      </div>
    </>
  );
}
