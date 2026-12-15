import { defineComponent, nextTick, onBeforeUnmount, onMounted, ref, watch, type PropType, type VNodeChild } from 'vue';
import {
  calendarMonth, calendarStep, cx, fieldControlClass, formatDate, haptic, illiconMarkup, isoDate, parseDateInput, parseIso, pct, segmentedClass,
  type HapticName,
} from '@nirmal/design-system-core';
import { iconNode, renderIcon, type IconLike } from './icon.js';
import { describedBy, ndsId, splitAttrs, useModel } from './util.js';

const iconProp = [String, Object] as PropType<IconLike>;
const fieldProps = {
  label: { type: String, required: true as const },
  help: String,
  error: String,
  optional: String,
  id: String,
};
type Ids = { id: string; help: string; error: string };
const idsFor = (id: string): Ids => ({ id, help: id + '-h', error: id + '-e' });

function shell(ids: Ids, p: { label: string; help?: string; error?: string; optional?: string }, outer: Record<string, unknown>, control: VNodeChild) {
  return (
    <div {...outer} class={cx('nds-field', outer.class as string)}>
      <label class="nds-field__label" for={ids.id}>{p.label}{p.optional && [' ', <span class="nds-field__optional">{p.optional}</span>]}</label>
      {control}
      {p.help && <p class="nds-field__help" id={ids.help}>{p.help}</p>}
      {p.error && <p class="nds-field__error" id={ids.error}>{iconNode('error', 'sm')}{p.error}</p>}
    </div>
  );
}

/** Single-line text entry with a visible label, help text and an error message. Use v-model. */
export const TextField = defineComponent({
  name: 'NdsTextField',
  inheritAttrs: false,
  props: { ...fieldProps, modelValue: String, icon: iconProp, /** Trailing unit, for example "m". */ affix: String },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit, attrs }) {
    const ids = idsFor(ndsId(props.id));
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      return shell(ids, props, outer,
        <div class={fieldControlClass()}>
          {renderIcon(props.icon)}
          <input {...inner} id={ids.id} class="nds-field__input" value={props.modelValue} aria-invalid={props.error ? true : undefined}
            aria-describedby={describedBy(!!props.help && ids.help, !!props.error && ids.error)}
            onInput={(e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).value)} />
          {props.affix != null && <span class="nds-field__affix">{props.affix}</span>}
        </div>);
    };
  },
});

/** Multi-line text with an optional character count. */
export const TextArea = defineComponent({
  name: 'NdsTextArea',
  inheritAttrs: false,
  props: { ...fieldProps, modelValue: String, rows: { type: Number, default: 4 }, maxlength: Number, /** Show "n / maxlength". */ showCount: Boolean },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit, attrs }) {
    const ids = idsFor(ndsId(props.id));
    const text = useModel(props, emit, '');
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      const counted = props.showCount && props.maxlength != null;
      return (
        <div {...outer} class={cx('nds-field', outer.class as string)}>
          <label class="nds-field__label" for={ids.id}>{props.label}{props.optional && [' ', <span class="nds-field__optional">{props.optional}</span>]}</label>
          <div class={fieldControlClass({ multiline: true })}>
            <textarea {...inner} id={ids.id} rows={props.rows} maxlength={props.maxlength} class="nds-field__textarea" value={text.value}
              aria-invalid={props.error ? true : undefined}
              aria-describedby={describedBy(counted && ids.id + '-c', !counted && !!props.help && ids.help, !!props.error && ids.error)}
              onInput={(e: Event) => { text.value = (e.target as HTMLTextAreaElement).value; }} />
          </div>
          {counted
            ? <p class="nds-field__help nds-spread"><span>{props.help}</span><span id={ids.id + '-c'} class="nds-tabular">{text.value.length} / {props.maxlength}</span></p>
            : props.help && <p class="nds-field__help" id={ids.help}>{props.help}</p>}
          {props.error && <p class="nds-field__error" id={ids.error}>{iconNode('error', 'sm')}{props.error}</p>}
        </div>
      );
    };
  },
});

export type SelectOption = string | { value: string; label: string; disabled?: boolean };
const optionOf = (o: SelectOption) => (typeof o === 'string' ? { value: o, label: o, disabled: undefined } : o);

/** One choice from five to fifteen, on the native select. */
export const Select = defineComponent({
  name: 'NdsSelect',
  inheritAttrs: false,
  props: { ...fieldProps, modelValue: String, options: { type: Array as PropType<SelectOption[]>, required: true }, icon: iconProp },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit, attrs }) {
    const ids = idsFor(ndsId(props.id));
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      return shell(ids, props, outer,
        <div class={fieldControlClass({ select: true })}>
          {renderIcon(props.icon)}
          <select {...inner} id={ids.id} class="nds-field__select" value={props.modelValue} aria-invalid={props.error ? true : undefined}
            aria-describedby={describedBy(!!props.help && ids.help, !!props.error && ids.error)}
            onChange={(e: Event) => emit('update:modelValue', (e.target as HTMLSelectElement).value)}>
            {props.options.map((o) => { const x = optionOf(o); return <option key={x.value} value={x.value} disabled={x.disabled} selected={x.value === props.modelValue}>{x.label}</option>; })}
          </select>
          {iconNode('chevron-down')}
        </div>);
    };
  },
});

/** An option that is on or off inside a form. The whole row is the hit area. */
export const Checkbox = defineComponent({
  name: 'NdsCheckbox',
  inheritAttrs: false,
  props: { label: { type: String, required: true }, modelValue: { type: Boolean, default: undefined }, /** The mixed state, for "select all". */ indeterminate: Boolean },
  emits: { 'update:modelValue': (_v: boolean) => true },
  setup(props, { emit, attrs, slots }) {
    const el = ref<HTMLInputElement | null>(null);
    const sync = () => { if (el.value) el.value.indeterminate = props.indeterminate; };
    onMounted(sync); watch(() => props.indeterminate, sync);
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      return <label {...outer} class={cx('nds-check', outer.class as string)}>
        <input {...inner} ref={el} type="checkbox" checked={props.modelValue} onChange={(e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).checked)} /> {slots.default?.() ?? props.label}
      </label>;
    };
  },
});

/** Groups checkboxes or radios under a legend. */
export const Fieldset = defineComponent({
  name: 'NdsFieldset',
  props: { legend: { type: String, required: true } },
  setup(props, { slots }) {
    return () => <fieldset class="nds-fieldset"><legend class="nds-field__label">{props.legend}</legend>{slots.default?.()}</fieldset>;
  },
});

/** One radio with its label. Prefer RadioGroup. */
export const Radio = defineComponent({
  name: 'NdsRadio',
  inheritAttrs: false,
  props: { label: { type: String, required: true }, value: { type: String, required: true }, modelValue: String, name: String },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit, attrs }) {
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      return <label {...outer} class={cx('nds-radio', outer.class as string)}>
        <input {...inner} type="radio" name={props.name} value={props.value} checked={props.modelValue === props.value} onChange={() => emit('update:modelValue', props.value)} /> {props.label}
      </label>;
    };
  },
});

/** Exactly one of two to five visible options. */
export const RadioGroup = defineComponent({
  name: 'NdsRadioGroup',
  props: { legend: { type: String, required: true }, options: { type: Array as PropType<SelectOption[]>, required: true }, modelValue: String, name: String },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit }) {
    const auto = ndsId();
    const v = useModel(props, emit, '');
    return () => (
      <fieldset class="nds-fieldset"><legend class="nds-field__label">{props.legend}</legend>
        {props.options.map((o) => { const x = optionOf(o); return (
          <label key={x.value} class="nds-radio"><input type="radio" name={props.name || auto} value={x.value} disabled={x.disabled}
            checked={v.value === x.value} onChange={() => { v.value = x.value; }} /> {x.label}</label>); })}
      </fieldset>
    );
  },
});

/** A setting that changes at once. The label says what is on. */
export const Switch = defineComponent({
  name: 'NdsSwitch',
  inheritAttrs: false,
  props: {
    label: { type: String, required: true }, description: String, modelValue: { type: Boolean, default: undefined },
    /** Keep the label for screen readers only. */ hideLabel: Boolean,
    haptic: { type: [String, Boolean] as PropType<HapticName | false>, default: 'select' },
  },
  emits: { 'update:modelValue': (_v: boolean) => true },
  setup(props, { emit, attrs }) {
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      return (
        <label {...outer} class={cx('nds-switch', outer.class as string)}>
          {props.hideLabel ? <span class="nds-visually-hidden">{props.label}</span>
            : <span class="nds-switch__text"><span>{props.label}</span>{props.description && <span class="nds-switch__desc">{props.description}</span>}</span>}
          <input {...inner} type="checkbox" role="switch" checked={props.modelValue}
            onChange={(e: Event) => { if (props.haptic) haptic(props.haptic); emit('update:modelValue', (e.target as HTMLInputElement).checked); }} />
        </label>
      );
    };
  },
});

/** A value from a range, always shown next to its label. Steps tick on touch devices. */
export const Slider = defineComponent({
  name: 'NdsSlider',
  inheritAttrs: false,
  props: {
    label: { type: String, required: true }, id: String, modelValue: Number,
    min: { type: Number, default: 0 }, max: { type: Number, default: 100 }, step: { type: Number, default: 1 },
    /** Appended to the shown value, for example " m" or "%". */ unit: { type: String, default: '' },
  },
  emits: { 'update:modelValue': (_v: number) => true },
  setup(props, { emit, attrs }) {
    const id = ndsId(props.id);
    const v = useModel(props, emit, props.min);
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      return (
        <div {...outer} class={cx('nds-field', outer.class as string)}>
          <div class="nds-spread"><label class="nds-field__label" for={id}>{props.label}</label><output for={id} class="nds-label nds-tabular">{v.value}{props.unit}</output></div>
          <input {...inner} type="range" class="nds-slider" id={id} min={props.min} max={props.max} step={props.step} value={v.value}
            aria-valuetext={props.unit ? `${v.value}${props.unit}` : undefined} style={{ '--nds-fill': pct(v.value - props.min, props.max - props.min) }}
            onInput={(e: Event) => { const n = Number((e.target as HTMLInputElement).value); if (n !== v.value) haptic('select'); v.value = n; }} />
        </div>
      );
    };
  },
});

export interface SegmentOption { value: string; label: string; icon?: IconLike }
/** Two to five views of the same content. Native radios, so arrow keys and forms just work. */
export const SegmentedControl = defineComponent({
  name: 'NdsSegmentedControl',
  props: {
    /** Names the group for screen readers. */ label: { type: String, required: true },
    options: { type: Array as PropType<Array<SegmentOption | string>>, required: true },
    modelValue: String, size: String as PropType<'sm' | 'md'>, name: String,
  },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit }) {
    const auto = ndsId();
    const opts = () => props.options.map((o) => (typeof o === 'string' ? { value: o, label: o, icon: undefined } : o));
    const v = useModel(props, emit, opts()[0]?.value ?? '');
    return () => (
      <div class={segmentedClass(props.size)} role="radiogroup" aria-label={props.label}>
        {opts().map((o) => (
          <label key={o.value}><input type="radio" name={props.name || auto} value={o.value} checked={v.value === o.value}
            onChange={() => { haptic('select'); v.value = o.value; }} />{renderIcon(o.icon)}{o.label}</label>))}
      </div>
    );
  },
});

/** A search field with a clear button and an optional "/" shortcut. */
export const Search = defineComponent({
  name: 'NdsSearch',
  inheritAttrs: false,
  props: { /** Visually hidden label. */ label: { type: String, required: true }, id: String, modelValue: String, placeholder: String, shortcut: { type: Boolean, default: true } },
  emits: { 'update:modelValue': (_v: string) => true, clear: () => true },
  setup(props, { emit, attrs }) {
    const id = ndsId(props.id);
    const v = useModel(props, emit, '');
    const input = ref<HTMLInputElement | null>(null);
    const onKey = (e: KeyboardEvent) => {
      const a = document.activeElement as HTMLElement | null;
      if (props.shortcut && e.key === '/' && !/input|textarea|select/i.test(a?.tagName || '') && !a?.isContentEditable) { e.preventDefault(); input.value?.focus(); }
    };
    onMounted(() => document.addEventListener('keydown', onKey));
    onBeforeUnmount(() => document.removeEventListener('keydown', onKey));
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      return (
        <div {...outer} class={cx('nds-search', outer.class as string)}>
          <label for={id} class="nds-visually-hidden">{props.label}</label>
          {iconNode('search')}
          <input {...inner} ref={input} id={id} type="search" placeholder={props.placeholder || ' '} value={v.value} onInput={(e: Event) => { v.value = (e.target as HTMLInputElement).value; }} />
          <button type="button" class="nds-search__clear" aria-label="Clear search" onClick={() => { v.value = ''; emit('clear'); input.value?.focus(); }}>{iconNode('close', 'sm')}</button>
          {props.shortcut && <kbd class="nds-kbd" aria-hidden="true">/</kbd>}
        </div>
      );
    };
  },
});

/** A month grid. Arrow keys move by day and week; the month follows. */
export const Calendar = defineComponent({
  name: 'NdsCalendar',
  props: {
    /** ISO date, for example "2026-12-15". */ modelValue: String,
    /** 0 for Sunday (Nepal and Japan), 1 for Monday. */ weekStart: { type: Number, default: 0 },
    label: { type: String, default: 'Choose date' },
  },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit }) {
    const v = useModel(props, emit, isoDate(new Date()));
    const start = parseIso(v.value);
    const view = ref({ y: start.getFullYear(), m: start.getMonth() });
    const focusIso = ref<string | null>(null);
    const grid = ref<HTMLDivElement | null>(null);
    watch(v, (iso) => { const d = parseIso(iso); view.value = { y: d.getFullYear(), m: d.getMonth() }; });
    const focus = (iso: string) => { focusIso.value = iso; nextTick(() => grid.value?.querySelector<HTMLButtonElement>(`[data-date="${iso}"]`)?.focus()); };
    const step = (n: number) => { const d = new Date(view.value.y, view.value.m + n, 1); view.value = { y: d.getFullYear(), m: d.getMonth() }; };
    return () => {
      const today = isoDate(new Date());
      const month = calendarMonth(view.value.y, view.value.m, props.weekStart);
      const want = focusIso.value || v.value;
      const tabbable = month.days.some((d) => d.iso === want) ? want : month.days[0].iso;
      return (
        <div class="nds-calendar" role="group" aria-label={props.label}>
          <div class="nds-calendar__head">
            <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label="Previous month" onClick={() => step(-1)}>{iconNode('chevron-left')}</button>
            <span aria-live="polite">{month.title}</span>
            <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label="Next month" onClick={() => step(1)}>{iconNode('chevron-right')}</button>
          </div>
          <div class="nds-calendar__grid" ref={grid}>
            {month.weekdays.map((d) => <span key={d} class="nds-calendar__dow" aria-hidden="true">{d}</span>)}
            {Array.from({ length: month.blanks }, (_, i) => <span key={'b' + i} />)}
            {month.days.map((d) => (
              <button key={d.iso} type="button" class="nds-calendar__day" data-date={d.iso} aria-label={d.label} aria-pressed={d.iso === v.value}
                aria-current={d.iso === today ? 'date' : undefined} tabindex={d.iso === tabbable ? 0 : -1}
                onClick={() => { haptic('select'); v.value = d.iso; focus(d.iso); }}
                onKeydown={(e: KeyboardEvent) => { const n = calendarStep(d.iso, e.key); if (!n) return; e.preventDefault(); const nd = parseIso(n); view.value = { y: nd.getFullYear(), m: nd.getMonth() }; focus(n); }}>
                {d.day}
              </button>))}
          </div>
        </div>
      );
    };
  },
});

/** A typed date field with a calendar beside it. Typing is always allowed. */
export const DatePicker = defineComponent({
  name: 'NdsDatePicker',
  props: {
    label: { type: String, required: true }, help: String, optional: String, id: String, modelValue: String,
    weekStart: { type: Number, default: 0 }, calendarLabel: String,
    /** Shown when a typed date cannot be read. */ invalidMessage: { type: String, default: 'Enter a date like 15 Dec 2026' },
  },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit }) {
    const ids = idsFor(ndsId(props.id));
    const v = useModel(props, emit, isoDate(new Date()));
    const text = ref(formatDate(parseIso(v.value)));
    const bad = ref(false);
    watch(v, (iso) => { text.value = formatDate(parseIso(iso)); bad.value = false; });
    const commit = () => { const iso = parseDateInput(text.value); if (iso) { bad.value = false; v.value = iso; text.value = formatDate(parseIso(iso)); } else bad.value = true; };
    return () => (
      <div class="nds-stack">
        {shell(ids, { label: props.label, help: props.help, optional: props.optional, error: bad.value ? props.invalidMessage : undefined }, {},
          <div class={fieldControlClass()}>
            {iconNode('calendar')}
            <input id={ids.id} class="nds-field__input" value={text.value} aria-invalid={bad.value || undefined}
              aria-describedby={describedBy(!!props.help && ids.help, bad.value && ids.error)}
              onInput={(e: Event) => { text.value = (e.target as HTMLInputElement).value; }} onBlur={commit}
              onKeydown={(e: KeyboardEvent) => { if (e.key === 'Enter') commit(); }} />
          </div>)}
        <Calendar modelValue={v.value} {...{ 'onUpdate:modelValue': (iso: string) => { v.value = iso; } }} weekStart={props.weekStart}
          label={props.calendarLabel || 'Choose ' + props.label.toLowerCase()} />
      </div>
    );
  },
});

/** A drop zone with a real file input inside: click, keyboard and drag all work. */
export const FileUpload = defineComponent({
  name: 'NdsFileUpload',
  inheritAttrs: false,
  props: { title: { type: String, default: 'Drop files here' }, hint: String, illicon: { type: String, default: 'upload' }, multiple: { type: Boolean, default: true } },
  emits: { files: (_f: File[]) => true },
  setup(props, { emit, attrs }) {
    const over = ref(false);
    const art = ref('');
    onMounted(() => { art.value = illiconMarkup(props.illicon); });
    return () => {
      const { outer, inner } = splitAttrs(attrs);
      return (
        <label {...outer} class={cx('nds-dropzone', over.value && 'is-dragover', outer.class as string)}
          onDragenter={() => { over.value = true; }} onDragover={() => { over.value = true; }} onDragleave={() => { over.value = false; }} onDrop={() => { over.value = false; }}>
          <input {...inner} type="file" multiple={props.multiple} onChange={(e: Event) => emit('files', Array.from((e.target as HTMLInputElement).files || []))} />
          <span class="nds-dropzone__art" aria-hidden="true" innerHTML={art.value} />
          <span class="nds-label-lg">{props.title}</span>
          {props.hint && <span class="nds-body-sm nds-text-muted">{props.hint}</span>}
        </label>
      );
    };
  },
});

export interface FileItem { name: string; icon?: string; size?: string; progress?: number; error?: string; done?: boolean; onRetry?: () => void }
/** Per-file progress, success and failure under a FileUpload. */
export const FileList = defineComponent({
  name: 'NdsFileList',
  props: { files: { type: Array as PropType<FileItem[]>, required: true } },
  setup(props) {
    return () => (
      <ul class="nds-filelist">
        {props.files.map((f, i) => (
          <li key={f.name + i} class={f.error ? 'is-error' : undefined}>
            {iconNode(f.icon || 'file')}
            <span class="nds-filelist__name">{f.name}
              {f.progress != null && !f.done && !f.error && <span class="nds-progress nds-progress--inline" role="progressbar" aria-valuenow={f.progress} aria-valuemin={0} aria-valuemax={100} aria-label={'Uploading ' + f.name} style={{ '--nds-value': f.progress + '%' }} />}
              {f.error && <span class="nds-field__error">{f.error}</span>}
            </span>
            {f.error ? (f.onRetry && <button type="button" class="nds-btn nds-btn--ghost nds-btn--sm" onClick={f.onRetry}>Retry</button>)
              : <span class="nds-caption nds-text-muted">{f.progress != null && !f.done ? f.progress + '%' : f.size}</span>}
            {f.done && iconNode('success', undefined, undefined, 'Uploaded', { style: { color: 'var(--nds-success-text)' } })}
          </li>))}
      </ul>
    );
  },
});
