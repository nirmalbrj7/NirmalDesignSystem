import { cloneVNode, defineComponent, ref, type PropType } from 'vue';
import { bannerClass, pct, progressClass, spinnerClass, toast, toastClass, toneIcon, type SpinnerSize, type Tone, type ToastOptions } from '@nirmal/design-system-core';
import { iconNode } from './icon.js';
import { ndsId } from './util.js';

/** A page or section message that stays until the situation changes. Danger banners are alerts. Slots: default (body), action. */
export const Banner = defineComponent({
  name: 'NdsBanner',
  props: { tone: { type: String as PropType<Tone>, default: 'info' }, title: { type: String, required: true }, /** Shows a dismiss button. */ dismissible: Boolean },
  emits: { dismiss: () => true },
  setup(props, { slots, emit }) {
    return () => {
      const kids = slots.default?.();
      const plain = kids && kids.length === 1 && typeof kids[0].children === 'string' && typeof kids[0].type === 'symbol';
      return (
        <div role={props.tone === 'danger' ? 'alert' : 'status'} class={bannerClass(props.tone)}>
          {iconNode(toneIcon(props.tone))}
          <div class="nds-banner__body"><p class="nds-banner__title">{props.title}</p>{kids && (plain ? <p>{kids}</p> : kids)}</div>
          {slots.action?.()}
          {props.dismissible && <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label="Dismiss" onClick={() => emit('dismiss')}>{iconNode('close')}</button>}
        </div>
      );
    };
  },
});

/** A toast drawn in place, for layouts and documentation. To show one, call toast() or useToast(). */
export const Toast = defineComponent({
  name: 'NdsToast',
  props: { tone: { type: String as PropType<Tone>, default: 'neutral' }, title: { type: String, required: true }, body: String, action: String },
  emits: { action: () => true },
  setup(props, { emit }) {
    return () => (
      <div role="status" class={toastClass(props.tone, true)}>
        <span class="nds-toast__sun" aria-hidden="true" />
        <div class="nds-toast__body"><p class="nds-toast__title">{props.title}</p>{props.body && <p>{props.body}</p>}</div>
        {props.action && <button type="button" class="nds-toast__action" onClick={() => emit('action')}>{props.action}</button>}
      </div>
    );
  },
});
/** Returns toast(options): a brief confirmation that leaves after about five seconds. */
export function useToast() { return (o: ToastOptions | string) => toast(o); }
export { toast };

/** How far a task has come. */
export const ProgressBar = defineComponent({
  name: 'NdsProgressBar',
  props: {
    label: { type: String, required: true }, value: { type: Number, default: 0 }, max: { type: Number, default: 100 },
    /** Chapter-style segments: value counts steps, max is the number of steps. */ segmented: Boolean,
    indeterminate: Boolean, valueText: String,
  },
  setup(props) {
    const id = ndsId();
    return () => {
      const shown = props.valueText ?? (props.segmented ? `${props.value} of ${props.max}` : `${Math.round((props.value / props.max) * 100)}%`);
      if (props.indeterminate) return <div class="nds-field"><span class="nds-label" id={id}>{props.label}</span><div class={progressClass({ indeterminate: true })} role="progressbar" aria-labelledby={id} /></div>;
      return (
        <div class="nds-field">
          <div class="nds-spread"><span class="nds-label" id={id}>{props.label}</span><span class="nds-caption nds-tabular" aria-hidden="true">{shown}</span></div>
          <div class={progressClass({ segmented: props.segmented })} role="progressbar" aria-labelledby={id} aria-valuenow={props.value} aria-valuemin={0} aria-valuemax={props.max}
            aria-valuetext={shown} style={{ '--nds-value': pct(props.value, props.max), ...(props.segmented ? { '--nds-steps': props.max } : {}) }} />
        </div>
      );
    };
  },
});

/** A short wait of unknown length. */
export const Spinner = defineComponent({
  name: 'NdsSpinner',
  props: { size: String as PropType<SpinnerSize>, label: { type: String, default: 'Loading' }, /** Hide it when text beside it says what is happening. */ decorative: Boolean },
  setup(props) {
    return () => <span {...(props.decorative ? { 'aria-hidden': true } : { role: 'status', 'aria-label': props.label })} class={spinnerClass(props.size)} />;
  },
});

/** A placeholder shaped like the content that is loading. Put aria-busy on the region. */
export const Skeleton = defineComponent({
  name: 'NdsSkeleton',
  props: { width: [Number, String], height: { type: [Number, String], default: 14 }, radius: [Number, String] },
  setup(props) {
    const px = (v?: number | string) => (typeof v === 'number' ? v + 'px' : v);
    return () => <div aria-hidden="true" class="nds-skeleton" style={{ width: px(props.width), height: px(props.height), borderRadius: px(props.radius) }} />;
  },
});

/** A short label on hover and focus. Put one focusable trigger in the slot. Escape hides it until the pointer or focus leaves. */
export const Tooltip = defineComponent({
  name: 'NdsTooltip',
  props: { content: { type: String, required: true }, open: Boolean },
  setup(props, { slots }) {
    const id = ndsId();
    const hidden = ref(false);
    return () => {
      const [first, ...rest] = slots.default?.() ?? [];
      const trigger = first ? cloneVNode(first, { 'aria-describedby': id }) : null;
      return (
        <span class={['nds-tooltip', props.open && 'nds-tooltip--open']}
          onKeydown={(e: KeyboardEvent) => { if (e.key === 'Escape') hidden.value = true; }}
          onMouseleave={() => { hidden.value = false; }} onFocusout={() => { hidden.value = false; }}>
          {trigger}{rest}<span role="tooltip" id={id} style={hidden.value ? { display: 'none' } : undefined}>{props.content}</span>
        </span>
      );
    };
  },
});
