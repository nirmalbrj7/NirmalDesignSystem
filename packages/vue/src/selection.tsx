import { defineComponent, type PropType } from 'vue';
import { avatarClass, badgeClass, chipClass, haptic, initials, type AvatarSize, type BadgeTone } from '@nirmal/design-system-core';
import { iconNode, renderIcon, type IconLike } from './icon.js';

const iconProp = [String, Object] as PropType<IconLike>;

/** Compact filters, chosen values and small actions. Use v-model:pressed on filter chips. */
export const Chip = defineComponent({
  name: 'NdsChip',
  props: {
    /** filter toggles (aria-pressed), input shows a chosen value with a remove button, assist starts a small action. */
    variant: { type: String as PropType<'filter' | 'input' | 'assist'>, default: 'filter' },
    pressed: Boolean, removeLabel: String, icon: iconProp, disabled: Boolean,
  },
  emits: { 'update:pressed': (_p: boolean) => true, remove: () => true },
  setup(props, { emit, slots }) {
    return () => {
      const cls = chipClass(props.variant);
      const kids = slots.default?.();
      if (props.variant === 'input') {
        const text = kids && kids.length === 1 && typeof kids[0].children === 'string' ? kids[0].children : '';
        return <span class={cls}>{renderIcon(props.icon, 'sm')}{kids}
          <button type="button" aria-label={props.removeLabel || `Remove ${text}`.trim()} disabled={props.disabled} onClick={() => emit('remove')}>{iconNode('close', 'sm')}</button></span>;
      }
      const lead = props.icon ?? (props.variant === 'filter' && props.pressed ? 'check' : undefined);
      return (
        <button type="button" class={cls} disabled={props.disabled} aria-pressed={props.variant === 'filter' ? props.pressed : undefined}
          onClick={() => { if (props.variant === 'filter') { haptic('select'); emit('update:pressed', !props.pressed); } }}>
          {renderIcon(lead, 'sm')}{kids}
        </button>
      );
    };
  },
});

/** A short status or count. Always pair the colour with a word. */
export const Badge = defineComponent({
  name: 'NdsBadge',
  props: { tone: String as PropType<BadgeTone>, solid: Boolean, icon: iconProp },
  setup(props, { slots }) {
    return () => <span class={badgeClass({ tone: props.tone, solid: props.solid })}>{renderIcon(props.icon, 'xs')}{slots.default?.()}</span>;
  },
});

/** Puts a count or an unread dot on the corner of an icon button. */
export const BadgeAnchor = defineComponent({
  name: 'NdsBadgeAnchor',
  props: { /** Leave out for a dot. Say the same in the trigger's label. */ count: [Number, String], tone: { type: String as PropType<BadgeTone>, default: 'sun' } },
  setup(props, { slots }) {
    return () => <span class="nds-badge-anchor">{slots.default?.()}
      {props.count != null ? <span class={badgeClass({ tone: props.tone, solid: true, count: true })} aria-hidden="true">{props.count}</span> : <span class="nds-badge--dot" aria-hidden="true" />}</span>;
  },
});

const avatarNode = (p: { name: string; src?: string; size?: AvatarSize; alt?: boolean; online?: boolean; decorative?: boolean }, key?: string) => {
  const a11y = p.decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': p.online ? `${p.name}, online` : p.name };
  return <span key={key} {...a11y} class={avatarClass({ size: p.size, alt: p.alt })}>
    {p.src ? <img src={p.src} alt="" /> : initials(p.name)}
    {p.online && <span class="nds-avatar__status" />}
  </span>;
};

/** A photo, or initials on a tinted ground. */
export const Avatar = defineComponent({
  name: 'NdsAvatar',
  props: {
    /** The accessible name and the source of the initials. */ name: { type: String, required: true },
    src: String, size: String as PropType<AvatarSize>, /** The accent-tinted ground. */ alt: Boolean,
    online: Boolean, decorative: Boolean,
  },
  setup(props) { return () => avatarNode(props); },
});

/** Overlapping avatars ending with a count. */
export const AvatarGroup = defineComponent({
  name: 'NdsAvatarGroup',
  props: {
    /** For example "5 collaborators". */ label: { type: String, required: true },
    people: { type: Array as PropType<Array<{ name: string; src?: string; alt?: boolean }>>, required: true },
    max: { type: Number, default: 3 }, size: { type: String as PropType<AvatarSize>, default: 'sm' },
  },
  setup(props) {
    return () => {
      const shown = props.people.slice(0, props.max), more = props.people.length - shown.length;
      return (
        <span class="nds-avatar-group" role="img" aria-label={props.label}>
          {shown.map((p, i) => avatarNode({ ...p, alt: p.alt ?? i % 2 === 1, size: props.size, decorative: true }, p.name + i))}
          {more > 0 && <span class={avatarClass({ size: props.size, more: true })} aria-hidden="true">+{more}</span>}
        </span>
      );
    };
  },
});
