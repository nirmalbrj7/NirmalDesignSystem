import { defineComponent, nextTick, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue';
import { buttonClass, type ButtonVariant } from '@nirmal/design-system-core';
import { iconNode, renderIcon, type IconLike } from './icon.js';
import { ndsId } from './util.js';

function useModal(props: { open: boolean }, emit: (e: 'update:open', v: boolean) => void) {
  const el = ref<HTMLDialogElement | null>(null);
  let back: Element | null = null;
  const sync = () => {
    const d = el.value; if (!d) return;
    if (props.open && !d.open) { back = document.activeElement; d.showModal?.(); }
    if (!props.open && d.open) d.close();
  };
  onMounted(() => {
    sync();
    el.value?.addEventListener('close', () => { emit('update:open', false); (back as HTMLElement | null)?.focus?.(); });
  });
  watch(() => props.open, sync);
  const onClick = (e: MouseEvent) => {
    const d = e.currentTarget as HTMLDialogElement;
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  };
  return { el, onClick, close: () => el.value?.close() };
}
const head = (id: string, title: string, closeLabel: string, close: () => void) =>
  <div class="nds-dialog__head"><h2 class="nds-h4" id={id}>{title}</h2>
    <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label={closeLabel} onClick={close}>{iconNode('close')}</button></div>;

const modalProps = { open: { type: Boolean, required: true as const }, title: { type: String, required: true as const }, closeLabel: { type: String, default: 'Close' } };

/** A decision that must be dealt with before going on. Native dialog; use v-model:open. Slots: default, footer. */
export const Dialog = defineComponent({
  name: 'NdsDialog',
  props: modalProps,
  emits: { 'update:open': (_v: boolean) => true },
  setup(props, { emit, slots }) {
    const id = ndsId();
    const m = useModal(props, emit);
    return () => (
      <dialog ref={m.el} class="nds-dialog" aria-labelledby={id} onClick={m.onClick}>
        {head(id, props.title, props.closeLabel, m.close)}
        <div class="nds-dialog__body">{slots.default?.()}</div>
        {slots.footer && <div class="nds-dialog__foot">{slots.footer()}</div>}
      </dialog>
    );
  },
});

/** A panel from the bottom (or side) that keeps context visible. Use v-model:open. */
export const Sheet = defineComponent({
  name: 'NdsSheet',
  props: { ...modalProps, /** Slide in from the side on wide screens. */ side: Boolean },
  emits: { 'update:open': (_v: boolean) => true },
  setup(props, { emit, slots }) {
    const id = ndsId();
    const m = useModal(props, emit);
    return () => (
      <dialog ref={m.el} class={['nds-sheet', props.side && 'nds-sheet--side']} aria-labelledby={id} onClick={m.onClick}>
        <span class="nds-sheet__handle" aria-hidden="true" />
        {head(id, props.title, props.closeLabel, m.close)}
        <div class="nds-sheet__body">{slots.default?.()}</div>
        {slots.footer && <div class="nds-dialog__foot">{slots.footer()}</div>}
      </dialog>
    );
  },
});

export type MenuEntry =
  | { label: string; icon?: IconLike; kbd?: string; danger?: boolean; disabled?: boolean; checked?: boolean; onSelect?: () => void }
  | { separator: true };
/** A short list of actions from a button. Arrows move, Escape closes, a letter jumps. */
export const Menu = defineComponent({
  name: 'NdsMenu',
  props: {
    label: { type: String, required: true }, items: { type: Array as PropType<MenuEntry[]>, required: true },
    triggerVariant: { type: String as PropType<ButtonVariant>, default: 'secondary' }, triggerIcon: [String, Object] as PropType<IconLike>,
  },
  emits: { select: (_label: string) => true },
  setup(props, { emit }) {
    const open = ref(false);
    const id = ndsId();
    const wrap = ref<HTMLDivElement | null>(null), btn = ref<HTMLButtonElement | null>(null), list = ref<HTMLDivElement | null>(null);
    const entries = () => Array.from(list.value?.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]:not(:disabled)') || []);
    const show = (where: 'first' | 'last' = 'first') => { open.value = true; nextTick(() => { const it = entries(); (where === 'last' ? it[it.length - 1] : it[0])?.focus(); }); };
    const hide = (focusBtn?: boolean) => { open.value = false; if (focusBtn) btn.value?.focus(); };
    const out = (e: MouseEvent) => { if (open.value && !wrap.value?.contains(e.target as Node)) open.value = false; };
    onMounted(() => document.addEventListener('click', out));
    onBeforeUnmount(() => document.removeEventListener('click', out));
    const onKey = (e: KeyboardEvent) => {
      const it = entries(), i = it.indexOf(document.activeElement as HTMLButtonElement);
      if (e.key === 'Escape') { e.preventDefault(); hide(true); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length]?.focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length]?.focus(); }
      else if (e.key === 'Home') { e.preventDefault(); it[0]?.focus(); }
      else if (e.key === 'End') { e.preventDefault(); it[it.length - 1]?.focus(); }
      else if (e.key === 'Tab') hide();
      else if (e.key.length === 1) it.find((x) => x.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()))?.focus();
    };
    return () => (
      <div ref={wrap} class="nds-menu">
        <button ref={btn} id={id} type="button" class={buttonClass({ variant: props.triggerVariant })} aria-haspopup="menu" aria-expanded={open.value}
          onClick={() => (open.value ? hide() : show())}
          onKeydown={(e: KeyboardEvent) => { if (e.key === 'ArrowDown') { e.preventDefault(); show(); } else if (e.key === 'ArrowUp') { e.preventDefault(); show('last'); } }}>
          {renderIcon(props.triggerIcon)}{props.label}{iconNode('chevron-down')}
        </button>
        <div ref={list} class="nds-menu__list" role="menu" aria-labelledby={id} hidden={!open.value} onKeydown={onKey}>
          {props.items.map((it, i) => 'separator' in it ? <hr key={i} role="separator" /> : (
            <button key={i} type="button" tabindex={-1} disabled={it.disabled}
              role={it.checked !== undefined ? 'menuitemcheckbox' : 'menuitem'} aria-checked={it.checked}
              class={it.danger ? 'is-danger' : undefined}
              onClick={() => { it.onSelect?.(); emit('select', it.label); hide(true); }}>
              {renderIcon(it.checked !== undefined ? (it.checked ? 'check' : it.icon) : it.icon)}{it.label}{it.kbd && <kbd class="nds-kbd">{it.kbd}</kbd>}
            </button>))}
        </div>
      </div>
    );
  },
});

/** Rich, non-modal content on a trigger, on the native popover: light dismiss and Escape come free. */
export const Popover = defineComponent({
  name: 'NdsPopover',
  props: { label: { type: String, required: true }, title: String, triggerVariant: { type: String as PropType<ButtonVariant>, default: 'secondary' }, triggerIcon: [String, Object] as PropType<IconLike> },
  setup(props, { slots }) {
    const id = ndsId();
    const pop = ref<HTMLDivElement | null>(null);
    const fallback = () => { if (typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype) return; const p = pop.value; if (p) p.style.display = p.style.display === 'flex' ? 'none' : 'flex'; };
    return () => [
      <button type="button" class={buttonClass({ variant: props.triggerVariant })} {...{ popovertarget: id }} onClick={fallback}>{renderIcon(props.triggerIcon)}{props.label}</button>,
      <div ref={pop} {...{ popover: 'auto' }} id={id} class="nds-popover">
        {props.title && <p class="nds-label">{props.title}</p>}
        {slots.default?.()}
      </div>,
    ];
  },
});
