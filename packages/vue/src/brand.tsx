import { defineComponent, onBeforeUnmount, onMounted, ref, type PropType } from 'vue';
import { logoMarkup, onModeChange, rovingIndex, segmentedClass, setMode, storedMode, type ModeChoice } from '@nirmal/design-system-core';
import { renderIcon } from './icon.js';

export { Icon, renderIcon, iconNode, type IconLike } from './icon.js';

function useThemeTick() {
  const tick = ref(0);
  let off: (() => void) | undefined;
  onMounted(() => { tick.value++; off = onModeChange(() => tick.value++); });
  onBeforeUnmount(() => off?.());
  return tick;
}

/** The Nirmal mark, drawn from the active theme's tokens. */
export const Logo = defineComponent({
  name: 'NdsLogo',
  props: { size: { type: Number, default: 40 }, lockup: Boolean, label: { type: String, default: 'Nirmal' } },
  setup(props) {
    const tick = useThemeTick();
    // reading tick re-renders the mark once the theme script has loaded and on every mode change
    return () => <span role="img" aria-label={props.label} class="nds-logo" style={{ '--nds-logo-size': props.size + 'px' }}
      innerHTML={tick.value >= 0 ? logoMarkup(props.size, props.lockup) : ''} />;
  },
});

/** The theme's pattern as a band or block. Decoration only. */
export const Pattern = defineComponent({
  name: 'NdsPattern',
  props: { size: Number, height: { type: [Number, String], default: 40 } },
  setup(props) {
    return () => <div aria-hidden="true" class="nds-pattern"
      style={{ ...(props.size ? { '--nds-pattern-size': props.size + 'px' } : {}), height: typeof props.height === 'number' ? props.height + 'px' : props.height }} />;
  },
});

const MODE_OPTIONS: Array<{ value: ModeChoice; label: string; icon: string }> = [
  { value: 'auto', label: 'Auto', icon: 'contrast' }, { value: 'day', label: 'Day', icon: 'sun' },
  { value: 'evening', label: 'Evening', icon: 'sunset' }, { value: 'night', label: 'Night', icon: 'moon' },
  { value: 'bright', label: 'Bright sun', icon: 'eye' },
];

/** Day, Evening, Night, Bright sun or Auto. Applies the mode and remembers it per device. */
export const ModeSwitch = defineComponent({
  name: 'NdsModeSwitch',
  props: {
    modelValue: String as PropType<ModeChoice>,
    modes: Array as PropType<ModeChoice[]>,
    size: String as PropType<'sm' | 'md'>,
    label: { type: String, default: 'Display mode' },
    /** Apply the choice to the page (default) or only report it. */
    apply: { type: Boolean, default: true },
  },
  emits: { 'update:modelValue': (_m: ModeChoice) => true },
  setup(props, { emit }) {
    const inner = ref<ModeChoice>('auto');
    onMounted(() => { const s = storedMode(); if (s) inner.value = s; });
    const refs: Array<HTMLButtonElement | null> = [];
    const pick = (m: ModeChoice, focus?: number) => {
      inner.value = m;
      if (props.apply) setMode(m);
      emit('update:modelValue', m);
      if (focus != null) refs[focus]?.focus();
    };
    return () => {
      const current = props.modelValue ?? inner.value;
      const options = MODE_OPTIONS.filter((o) => !props.modes || props.modes.includes(o.value));
      return (
        <div class={segmentedClass(props.size)} role="radiogroup" aria-label={props.label} data-nds-mode-switch="">
          {options.map((o, i) => (
            <button key={o.value} ref={(el) => { refs[i] = el as HTMLButtonElement | null; }} type="button" role="radio" data-mode={o.value}
              aria-checked={current === o.value} tabindex={current === o.value ? 0 : -1} onClick={() => pick(o.value)}
              onKeydown={(e: KeyboardEvent) => { const j = rovingIndex(e.key, i, options.length); if (j != null) { e.preventDefault(); pick(options[j].value, j); } }}>
              {renderIcon(o.icon)}{o.label}
            </button>))}
        </div>
      );
    };
  },
});

/** The current mode choice, kept in step with every ModeSwitch and NDS.mode. */
export function useMode() {
  const mode = ref<ModeChoice>('auto');
  let off: (() => void) | undefined;
  onMounted(() => { mode.value = storedMode() || 'auto'; off = onModeChange((d) => { mode.value = d.choice; }); });
  onBeforeUnmount(() => off?.());
  return { mode, setMode: (m: ModeChoice) => { setMode(m); mode.value = m; } };
}
