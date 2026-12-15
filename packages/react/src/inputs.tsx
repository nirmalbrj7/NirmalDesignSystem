'use client';
import * as React from 'react';
import {
  calendarMonth, calendarStep, cx, fieldControlClass, formatDate, haptic, illiconMarkup, isoDate, parseDateInput, parseIso, pct, segmentedClass,
  type HapticName,
} from '@nirmal/design-system-core';
import { Icon, renderIcon, type IconLike } from './icon.js';

/** Controlled or uncontrolled value. */
function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  return [current, (v: T) => { if (value === undefined) setInner(v); onChange?.(v); }];
}
const describedBy = (...ids: Array<string | false | undefined>) => ids.filter(Boolean).join(' ') || undefined;

interface FieldShell { label: React.ReactNode; help?: React.ReactNode; error?: React.ReactNode; optional?: React.ReactNode; id?: string; className?: string; style?: React.CSSProperties; }
function useFieldIds(id?: string) { const auto = React.useId(); const base = id || 'nds' + auto.replace(/:/g, ''); return { id: base, help: base + '-h', error: base + '-e' }; }
function Shell({ ids, label, help, error, optional, className, style, children }: FieldShell & { ids: ReturnType<typeof useFieldIds>; children: React.ReactNode }) {
  return (
    <div className={cx('nds-field', className)} style={style}>
      <label className="nds-field__label" htmlFor={ids.id}>{label}{optional && <> <span className="nds-field__optional">{optional}</span></>}</label>
      {children}
      {help && <p className="nds-field__help" id={ids.help}>{help}</p>}
      {error && <p className="nds-field__error" id={ids.error}><Icon name="error" size="sm" />{error}</p>}
    </div>
  );
}

export interface TextFieldProps extends FieldShell, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue' | 'className' | 'style'> {
  value?: string; defaultValue?: string;
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Leading icon inside the box. */
  icon?: IconLike;
  /** Trailing unit, for example "m". */
  affix?: React.ReactNode;
}
/** Single-line text entry with a visible label, help text and an error message. */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField({ label, help, error, optional, id, className, style, icon, affix, onChange, ...input }, ref) {
  const ids = useFieldIds(id);
  return (
    <Shell ids={ids} label={label} help={help} error={error} optional={optional} className={className} style={style}>
      <div className={fieldControlClass()}>
        {renderIcon(icon)}
        <input {...input} ref={ref} id={ids.id} className="nds-field__input" aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(!!help && ids.help, !!error && ids.error)} onChange={(e) => onChange?.(e.target.value, e)} />
        {affix != null && <span className="nds-field__affix">{affix}</span>}
      </div>
    </Shell>
  );
});

export interface TextAreaProps extends FieldShell, Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value' | 'defaultValue' | 'className' | 'style'> {
  value?: string; defaultValue?: string;
  onChange?: (value: string, event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  /** Show "n / maxLength" under the box. Needs maxLength. */
  showCount?: boolean;
}
/** Multi-line text with an optional character count. */
export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea({ label, help, error, optional, id, className, style, showCount, onChange, value, defaultValue = '', rows = 4, ...rest }, ref) {
  const ids = useFieldIds(id);
  const [text, setText] = useControllable(value, defaultValue);
  const counted = showCount && rest.maxLength != null;
  return (
    <div className={cx('nds-field', className)} style={style}>
      <label className="nds-field__label" htmlFor={ids.id}>{label}{optional && <> <span className="nds-field__optional">{optional}</span></>}</label>
      <div className={fieldControlClass({ multiline: true })}>
        <textarea {...rest} ref={ref} id={ids.id} rows={rows} className="nds-field__textarea" value={text} aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(counted && ids.id + '-c', !counted && !!help && ids.help, !!error && ids.error)}
          onChange={(e) => { setText(e.target.value); onChange?.(e.target.value, e); }} />
      </div>
      {counted
        ? <p className="nds-field__help nds-spread"><span>{help}</span><span id={ids.id + '-c'} className="nds-tabular">{text.length} / {rest.maxLength}</span></p>
        : help && <p className="nds-field__help" id={ids.help}>{help}</p>}
      {error && <p className="nds-field__error" id={ids.error}><Icon name="error" size="sm" />{error}</p>}
    </div>
  );
});

export type SelectOption = string | { value: string; label: string; disabled?: boolean };
export interface SelectProps extends FieldShell, Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'className' | 'style'> {
  options: SelectOption[];
  onChange?: (value: string, event: React.ChangeEvent<HTMLSelectElement>) => void;
  icon?: IconLike;
}
/** One choice from five to fifteen, on the native select. */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select({ label, help, error, optional, id, className, style, options, icon, onChange, ...rest }, ref) {
  const ids = useFieldIds(id);
  return (
    <Shell ids={ids} label={label} help={help} error={error} optional={optional} className={className} style={style}>
      <div className={fieldControlClass({ select: true })}>
        {renderIcon(icon)}
        <select {...rest} ref={ref} id={ids.id} className="nds-field__select" aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(!!help && ids.help, !!error && ids.error)} onChange={(e) => onChange?.(e.target.value, e)}>
          {options.map((o) => typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
        </select>
        <Icon name="chevron-down" />
      </div>
    </Shell>
  );
});

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type'> {
  label: React.ReactNode;
  /** The mixed state, for "select all". */
  indeterminate?: boolean;
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
}
/** An option that is on or off inside a form. The whole row is the hit area. */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, indeterminate, onChange, className, style, ...rest }, ref) {
  const inner = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  React.useEffect(() => { if (inner.current) inner.current.indeterminate = !!indeterminate; }, [indeterminate]);
  return <label className={cx('nds-check', className)} style={style}><input {...rest} ref={inner} type="checkbox" onChange={(e) => onChange?.(e.target.checked, e)} /> {label}</label>;
});

export interface FieldsetProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> { legend: React.ReactNode; }
/** Groups checkboxes or radios under a legend. */
export function Fieldset({ legend, className, children, ...rest }: FieldsetProps) {
  return <fieldset {...rest} className={cx('nds-fieldset', className)}><legend className="nds-field__label">{legend}</legend>{children}</fieldset>;
}

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> { label: React.ReactNode; }
export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(function Radio({ label, className, style, ...rest }, ref) {
  return <label className={cx('nds-radio', className)} style={style}><input {...rest} ref={ref} type="radio" /> {label}</label>;
});

export interface RadioGroupProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange' | 'defaultValue'> {
  legend: React.ReactNode;
  options: SelectOption[];
  value?: string; defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
}
/** Exactly one of two to five visible options. */
export function RadioGroup({ legend, options, value, defaultValue = '', onChange, name, ...rest }: RadioGroupProps) {
  const auto = React.useId();
  const [v, setV] = useControllable(value, defaultValue, onChange);
  return (
    <Fieldset legend={legend} {...rest}>
      {options.map((o) => { const opt = typeof o === 'string' ? { value: o, label: o } : o; return (
        <Radio key={opt.value} name={name || auto} value={opt.value} label={opt.label} disabled={'disabled' in opt ? opt.disabled : undefined}
          checked={v === opt.value} onChange={() => setV(opt.value)} />); })}
    </Fieldset>
  );
}

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type'> {
  label: React.ReactNode;
  description?: React.ReactNode;
  /** Keep the label for screen readers only, for rows that show it elsewhere. */
  hideLabel?: boolean;
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  haptic?: HapticName | false;
}
/** A setting that changes at once. The label says what is on. */
export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, description, hideLabel, onChange, haptic: h = 'select', className, style, ...rest }, ref) {
  return (
    <label className={cx('nds-switch', className)} style={style}>
      {hideLabel ? <span className="nds-visually-hidden">{label}</span>
        : <span className="nds-switch__text"><span>{label}</span>{description && <span className="nds-switch__desc">{description}</span>}</span>}
      <input {...rest} ref={ref} type="checkbox" role="switch" onChange={(e) => { if (h) haptic(h); onChange?.(e.target.checked, e); }} />
    </label>
  );
});

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue' | 'type'> {
  label: React.ReactNode;
  value?: number; defaultValue?: number;
  min?: number; max?: number; step?: number;
  /** Appended to the shown value, for example " m" or "%". */
  unit?: string;
  onChange?: (value: number) => void;
}
/** A value from a range, always shown next to its label. Steps tick on touch devices. */
export function Slider({ label, value, defaultValue, min = 0, max = 100, step = 1, unit = '', onChange, id, className, style, ...rest }: SliderProps) {
  const ids = useFieldIds(id);
  const [v, setV] = useControllable(value, defaultValue ?? min, onChange);
  return (
    <div className={cx('nds-field', className)} style={style}>
      <div className="nds-spread"><label className="nds-field__label" htmlFor={ids.id}>{label}</label><output htmlFor={ids.id} className="nds-label nds-tabular">{v}{unit}</output></div>
      <input {...rest} type="range" className="nds-slider" id={ids.id} min={min} max={max} step={step} value={v}
        aria-valuetext={unit ? `${v}${unit}` : undefined} style={{ ['--nds-fill' as string]: pct(v - min, max - min) }}
        onChange={(e) => { const n = Number(e.target.value); if (n !== v) haptic('select'); setV(n); }} />
    </div>
  );
}

export interface SegmentOption { value: string; label: React.ReactNode; icon?: IconLike; }
export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Names the group for screen readers. */
  label: string;
  options: Array<SegmentOption | string>;
  value?: string; defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md';
  name?: string;
}
/** Two to five views of the same content. Native radios, so arrow keys and forms just work. */
export function SegmentedControl({ label, options, value, defaultValue, onChange, size, name, className, ...rest }: SegmentedControlProps) {
  const auto = React.useId();
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const [v, setV] = useControllable(value, defaultValue ?? opts[0]?.value ?? '', onChange);
  return (
    <div {...rest} className={cx(segmentedClass(size), className)} role="radiogroup" aria-label={label}>
      {opts.map((o) => (
        <label key={o.value}><input type="radio" name={name || auto} value={o.value} checked={v === o.value} onChange={() => { haptic('select'); setV(o.value); }} />{renderIcon(o.icon)}{o.label}</label>
      ))}
    </div>
  );
}

export interface SearchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'defaultValue' | 'type'> {
  /** Visually hidden label. */
  label: string;
  value?: string; defaultValue?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  /** Focus the field when "/" is pressed outside other fields, and show the hint. */
  shortcut?: boolean;
}
/** A search field with a clear button and an optional "/" shortcut. */
export function Search({ label, value, defaultValue = '', onChange, onClear, shortcut = true, id, className, style, placeholder, ...rest }: SearchProps) {
  const ids = useFieldIds(id);
  const [v, setV] = useControllable(value, defaultValue, onChange);
  const input = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (!shortcut) return;
    const fn = (e: KeyboardEvent) => {
      const a = document.activeElement as HTMLElement | null;
      if (e.key === '/' && !/input|textarea|select/i.test(a?.tagName || '') && !a?.isContentEditable) { e.preventDefault(); input.current?.focus(); }
    };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [shortcut]);
  return (
    <div className={cx('nds-search', className)} style={style}>
      <label htmlFor={ids.id} className="nds-visually-hidden">{label}</label>
      <Icon name="search" />
      <input {...rest} ref={input} id={ids.id} type="search" placeholder={placeholder || ' '} value={v} onChange={(e) => setV(e.target.value)} />
      <button type="button" className="nds-search__clear" aria-label="Clear search" onClick={() => { setV(''); onClear?.(); input.current?.focus(); }}><Icon name="close" size="sm" /></button>
      {shortcut && <kbd className="nds-kbd" aria-hidden="true">/</kbd>}
    </div>
  );
}

export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** ISO date, for example "2026-12-15". */
  value?: string; defaultValue?: string;
  onChange?: (iso: string) => void;
  /** 0 for Sunday (Nepal and Japan), 1 for Monday. */
  weekStart?: number;
  label?: string;
}
/** A month grid. Arrow keys move by day and week; the month follows. */
export function Calendar({ value, defaultValue, onChange, weekStart = 0, label = 'Choose date', className, ...rest }: CalendarProps) {
  const [v, setV] = useControllable(value, defaultValue ?? isoDate(new Date()), onChange);
  const sel = parseIso(v);
  const [view, setView] = React.useState({ y: sel.getFullYear(), m: sel.getMonth() });
  const [focusIso, setFocusIso] = React.useState<string | null>(null);
  const grid = React.useRef<HTMLDivElement>(null);
  const today = isoDate(new Date());
  React.useEffect(() => { const d = parseIso(v); setView({ y: d.getFullYear(), m: d.getMonth() }); }, [v]);
  React.useEffect(() => { if (focusIso) grid.current?.querySelector<HTMLButtonElement>(`[data-date="${focusIso}"]`)?.focus(); }, [focusIso, view]);
  const month = calendarMonth(view.y, view.m, weekStart);
  const tabbable = month.days.some((d) => d.iso === (focusIso || v)) ? (focusIso || v) : month.days[0].iso;
  const step = (n: number) => setView(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
  return (
    <div {...rest} className={cx('nds-calendar', className)} role="group" aria-label={label}>
      <div className="nds-calendar__head">
        <button type="button" className="nds-icon-btn nds-icon-btn--sm" aria-label="Previous month" onClick={() => step(-1)}><Icon name="chevron-left" /></button>
        <span aria-live="polite">{month.title}</span>
        <button type="button" className="nds-icon-btn nds-icon-btn--sm" aria-label="Next month" onClick={() => step(1)}><Icon name="chevron-right" /></button>
      </div>
      <div className="nds-calendar__grid" ref={grid}>
        {month.weekdays.map((d) => <span key={d} className="nds-calendar__dow" aria-hidden="true">{d}</span>)}
        {Array.from({ length: month.blanks }, (_, i) => <span key={'b' + i} />)}
        {month.days.map((d) => (
          <button key={d.iso} type="button" className="nds-calendar__day" data-date={d.iso} aria-label={d.label} aria-pressed={d.iso === v}
            aria-current={d.iso === today ? 'date' : undefined} tabIndex={d.iso === tabbable ? 0 : -1}
            onClick={() => { haptic('select'); setV(d.iso); setFocusIso(d.iso); }}
            onKeyDown={(e) => { const n = calendarStep(d.iso, e.key); if (!n) return; e.preventDefault(); const nd = parseIso(n); setView({ y: nd.getFullYear(), m: nd.getMonth() }); setFocusIso(n); }}>
            {d.day}
          </button>
        ))}
      </div>
    </div>
  );
}

export interface DatePickerProps extends Omit<FieldShell, 'error'> {
  value?: string; defaultValue?: string;
  onChange?: (iso: string) => void;
  weekStart?: number;
  calendarLabel?: string;
  /** Shown when a typed date cannot be read. */
  invalidMessage?: string;
}
/** A typed date field with a calendar beside it. Typing is always allowed. */
export function DatePicker({ label, help, optional, id, className, style, value, defaultValue, onChange, weekStart, calendarLabel, invalidMessage = 'Enter a date like 15 Dec 2026' }: DatePickerProps) {
  const ids = useFieldIds(id);
  const [v, setV] = useControllable(value, defaultValue ?? isoDate(new Date()), onChange);
  const [text, setText] = React.useState(formatDate(parseIso(v)));
  const [bad, setBad] = React.useState(false);
  React.useEffect(() => { setText(formatDate(parseIso(v))); setBad(false); }, [v]);
  const commit = () => { const iso = parseDateInput(text); if (iso) { setBad(false); setV(iso); setText(formatDate(parseIso(iso))); } else setBad(true); };
  return (
    <div className={cx('nds-stack', className)} style={style}>
      <Shell ids={ids} label={label} help={help} optional={optional} error={bad ? invalidMessage : undefined}>
        <div className={fieldControlClass()}>
          <Icon name="calendar" />
          <input id={ids.id} className="nds-field__input" value={text} aria-invalid={bad || undefined}
            aria-describedby={describedBy(!!help && ids.help, bad && ids.error)}
            onChange={(e) => setText(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === 'Enter') commit(); }} />
        </div>
      </Shell>
      <Calendar value={v} onChange={setV} weekStart={weekStart} label={calendarLabel || (typeof label === 'string' ? 'Choose ' + label.toLowerCase() : 'Choose date')} />
    </div>
  );
}

export interface FileUploadProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type' | 'title'> {
  title?: React.ReactNode;
  hint?: React.ReactNode;
  onFiles?: (files: File[]) => void;
  /** Illicon drawn above the title. */
  illicon?: string;
}
/** A drop zone with a real file input inside: click, keyboard and drag all work. */
export function FileUpload({ title = 'Drop files here', hint, onFiles, illicon = 'upload', className, style, multiple = true, ...rest }: FileUploadProps) {
  const [over, setOver] = React.useState(false);
  const [art, setArt] = React.useState('');
  React.useEffect(() => setArt(illiconMarkup(illicon)), [illicon]);
  return (
    <label className={cx('nds-dropzone', over && 'is-dragover', className)} style={style}
      onDragEnter={() => setOver(true)} onDragOver={() => setOver(true)} onDragLeave={() => setOver(false)} onDrop={() => setOver(false)}>
      <input {...rest} type="file" multiple={multiple} onChange={(e) => onFiles?.(Array.from(e.target.files || []))} />
      <span className="nds-dropzone__art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
      <span className="nds-label-lg">{title}</span>
      {hint && <span className="nds-body-sm nds-text-muted">{hint}</span>}
    </label>
  );
}

export interface FileItem { name: string; icon?: string; size?: string; progress?: number; error?: string; done?: boolean; onRetry?: () => void; }
export interface FileListProps extends React.HTMLAttributes<HTMLUListElement> { files: FileItem[]; }
/** Per-file progress, success and failure under a FileUpload. */
export function FileList({ files, className, ...rest }: FileListProps) {
  return (
    <ul {...rest} className={cx('nds-filelist', className)}>
      {files.map((f, i) => (
        <li key={f.name + i} className={f.error ? 'is-error' : undefined}>
          <Icon name={f.icon || 'file'} />
          <span className="nds-filelist__name">{f.name}
            {f.progress != null && !f.done && !f.error && <span className="nds-progress nds-progress--inline" role="progressbar" aria-valuenow={f.progress} aria-valuemin={0} aria-valuemax={100} aria-label={'Uploading ' + f.name} style={{ ['--nds-value' as string]: f.progress + '%' }} />}
            {f.error && <span className="nds-field__error">{f.error}</span>}
          </span>
          {f.error ? (f.onRetry && <button type="button" className="nds-btn nds-btn--ghost nds-btn--sm" onClick={f.onRetry}>Retry</button>)
            : <span className="nds-caption nds-text-muted">{f.progress != null && !f.done ? f.progress + '%' : f.size}</span>}
          {f.done && <Icon name="success" label="Uploaded" style={{ color: 'var(--nds-success-text)' }} />}
        </li>
      ))}
    </ul>
  );
}
