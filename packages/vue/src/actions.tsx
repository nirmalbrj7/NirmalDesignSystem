import { defineComponent, type PropType } from 'vue';
import { buttonClass, haptic, iconButtonClass, linkClass, type ButtonSize, type ButtonVariant, type ControlSize, type HapticName, type IconButtonVariant } from '@nirmal/design-system-core';
import { renderIcon, type IconLike } from './icon.js';

const iconProp = [String, Object] as PropType<IconLike>;

/** Starts an action. Give it an href to render a link that looks like a button. */
export const Button = defineComponent({
  name: 'NdsButton',
  props: {
    variant: String as PropType<ButtonVariant>,
    size: String as PropType<ButtonSize>,
    block: Boolean,
    /** Swaps the label for a spinner and keeps the width; sets aria-busy. */
    loading: Boolean,
    iconStart: iconProp,
    iconEnd: iconProp,
    href: String,
    type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: 'button' },
    /** A haptic pattern to play on press. */
    haptic: String as PropType<HapticName>,
  },
  setup(props, { slots }) {
    return () => {
      const cls = buttonClass({ variant: props.variant, size: props.size, block: props.block });
      const click = () => { if (props.haptic) haptic(props.haptic); };
      const body = [renderIcon(props.iconStart), slots.default?.(), renderIcon(props.iconEnd)];
      return props.href !== undefined
        ? <a href={props.href} class={cls} onClick={click} aria-busy={props.loading || undefined}>{body}</a>
        : <button type={props.type} class={cls} onClick={click} aria-busy={props.loading || undefined}>{body}</button>;
    };
  },
});

/** An action shown as an icon alone. The hit area is never smaller than 44px. */
export const IconButton = defineComponent({
  name: 'NdsIconButton',
  props: {
    icon: { type: iconProp, required: true },
    /** Required: names the action for screen readers. */
    label: { type: String, required: true },
    variant: String as PropType<IconButtonVariant>,
    size: String as PropType<ControlSize>,
    /** Makes it a toggle button (aria-pressed); use v-model:pressed. */
    pressed: { type: Boolean, default: undefined },
    haptic: String as PropType<HapticName>,
  },
  emits: { 'update:pressed': (_p: boolean) => true },
  setup(props, { emit }) {
    return () => (
      <button type="button" class={iconButtonClass({ variant: props.variant, size: props.size })} aria-label={props.label} aria-pressed={props.pressed}
        onClick={() => { if (props.haptic) haptic(props.haptic); if (props.pressed !== undefined) emit('update:pressed', !props.pressed); }}>
        {renderIcon(props.icon)}
      </button>
    );
  },
});

/** Moves to another place. Name the destination, never "click here". */
export const Link = defineComponent({
  name: 'NdsLink',
  props: { href: String, standalone: Boolean, external: Boolean, icon: iconProp },
  setup(props, { slots }) {
    return () => {
      const trailing = props.icon ?? (props.external ? 'external' : props.standalone ? 'arrow-right' : undefined);
      const iconEl = renderIcon(trailing, 'sm');
      const kids = slots.default?.() ?? [];
      // keep the icon on the last word's line
      const only = kids.length === 1 && typeof kids[0].children === 'string' && typeof kids[0].type === 'symbol' ? (kids[0].children as string) : null;
      let body;
      if (iconEl && only != null && !props.standalone) {
        const i = only.lastIndexOf(' ');
        body = [only.slice(0, i + 1), <span class="nds-nowrap">{only.slice(i + 1)}{iconEl}</span>];
      } else body = [kids, iconEl];
      return (
        <a href={props.href} target={props.external ? '_blank' : undefined} rel={props.external ? 'noopener noreferrer' : undefined} class={linkClass(props.standalone)}>
          {body}{props.external && <span class="nds-visually-hidden"> (opens in a new tab)</span>}
        </a>
      );
    };
  },
});
