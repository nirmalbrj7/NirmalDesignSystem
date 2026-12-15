import { defineComponent, type PropType, type VNode } from 'vue';
import { iconBody, iconClass, type IconSize } from '@nirmal/design-system-core';

/** An icon given as a name or as a vnode. */
export type IconLike = string | VNode;

export function iconNode(name: string, size?: IconSize, extraClass?: string, label?: string, attrs?: Record<string, unknown>): VNode {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: 'false' };
  return <svg {...attrs} {...a11y} class={iconClass(size, extraClass)} data-nds-i={name} viewBox="0 0 24 24" innerHTML={iconBody(name)} />;
}
export function renderIcon(icon: IconLike | undefined | null, size?: IconSize, extraClass?: string): VNode | null {
  if (icon == null || icon === '') return null;
  return typeof icon === 'string' ? iconNode(icon, size, extraClass) : icon;
}

/** A line icon that inherits currentColor and the theme's stroke. */
export const Icon = defineComponent({
  name: 'NdsIcon',
  props: {
    /** Icon name from the Nirmal set, for example "anchor". */
    name: { type: String, required: true },
    size: String as PropType<IconSize>,
    /** Give a label only when the icon carries meaning on its own. */
    label: String,
  },
  setup(props) { return () => iconNode(props.name, props.size, undefined, props.label); },
});
