import { computed, ref, useId, watch, type Ref } from 'vue';

/** A stable id safe for HTML and CSS selectors. */
export function ndsId(given?: string): string { return given || 'nds-' + useId().replace(/[^a-zA-Z0-9_-]/g, ''); }

/** v-model that also works without a bound value. */
export function useModel<T>(props: { modelValue?: T }, emit: (e: 'update:modelValue', v: T) => void, fallback: T): Ref<T> {
  const inner = ref(props.modelValue ?? fallback) as Ref<T>;
  watch(() => props.modelValue, (v) => { if (v !== undefined) inner.value = v; });
  return computed({
    get: () => (props.modelValue !== undefined ? props.modelValue : inner.value),
    set: (v: T) => { inner.value = v; emit('update:modelValue', v); },
  }) as Ref<T>;
}

export const describedBy = (...ids: Array<string | false | undefined | null>) => ids.filter(Boolean).join(' ') || undefined;

/** Split fallthrough attrs: class and style go on the wrapper, the rest on the native control. */
export function splitAttrs(attrs: Record<string, unknown>) {
  const { class: cls, style, ...rest } = attrs;
  return { outer: { class: cls, style } as Record<string, unknown>, inner: rest };
}
