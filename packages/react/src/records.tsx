'use client';
import * as React from 'react';
import { badgeClass, buttonClass, cx, DAMAGE_LEVELS, formatCoords, geoQuality, SYNC_STATES, wireSignature, type BadgeTone, type SeverityLevel, type SyncState } from '@nirmal/design-system-core';
import { Icon } from './icon.js';

// Records: components for field data collection, case management and form building.
// Each one draws the same markup and classes as src/components/12-records.md.

const useRid = () => 'nds' + React.useId().replace(/:/g, '');

export interface SyncStatusProps extends React.HTMLAttributes<HTMLSpanElement> {
  state: SyncState;
  /** Words that say where the record is. Defaults to the state's standard words. */
  label?: React.ReactNode;
  /** Announce changes politely. Turn off inside lists. */
  live?: boolean;
}
/** Where a record is: on this device, waiting, sending, synced, in conflict, offline or needing a fix. */
export function SyncStatus({ state, label, live = true, className, ...rest }: SyncStatusProps) {
  const s = SYNC_STATES[state];
  return <span {...rest} className={cx('nds-sync', className)} data-state={state} role={live ? 'status' : undefined}><Icon name={s.icon} size="sm" />{label ?? s.label}</span>;
}

export interface SyncItem { id: string; title: string; meta?: string; state: SyncState; label?: string; }
export interface SyncQueueProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title?: string;
  items: SyncItem[];
  sendLabel?: string;
  onSendNow?: () => void;
}
/** The records waiting to leave this device, with a way to send them now. */
export function SyncQueue({ title = 'Waiting to send', items, sendLabel = 'Send now', onSendNow, className, ...rest }: SyncQueueProps) {
  const id = useRid();
  return (
    <section {...rest} className={cx('nds-syncqueue', className)} aria-labelledby={id}>
      <header className="nds-syncqueue__head"><h3 id={id} className="nds-h4">{title}</h3>
        {items.length > 0 && <button type="button" className={buttonClass({ variant: 'primary', size: 'sm' })} onClick={onSendNow}><Icon name="sync" />{sendLabel}</button>}</header>
      <ul className="nds-syncqueue__list">
        {items.map((it) => <li key={it.id} className="nds-syncqueue__item"><span className="nds-syncqueue__title">{it.title}</span>{it.meta && <span className="nds-syncqueue__meta">{it.meta}</span>}<SyncStatus state={it.state} label={it.label} live={false} /></li>)}
      </ul>
    </section>
  );
}

export interface ConflictVersion { who: string; value: string; }
export interface ConflictField { key: string; label: string; mine: ConflictVersion; theirs: ConflictVersion; }
export type ConflictChoice = 'mine' | 'theirs';
export interface ConflictResolverProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'title' | 'onChange' | 'onSubmit'> {
  title: string;
  fields: ConflictField[];
  value?: Record<string, ConflictChoice>;
  onChange?: (value: Record<string, ConflictChoice>) => void;
  onSubmit?: (value: Record<string, ConflictChoice>) => void;
  /** Prefix for the radio group names. */
  name?: string;
  submitLabel?: string;
}
/** Two people changed the same fields: show both versions, who made each and when, and let a person choose. */
export function ConflictResolver({ title, fields, value, onChange, onSubmit, name = 'conflict', submitLabel = 'Save choices', className, ...rest }: ConflictResolverProps) {
  const id = useRid();
  const [inner, setInner] = React.useState<Record<string, ConflictChoice>>(value ?? {});
  const v = value ?? inner;
  const choose = (key: string, c: ConflictChoice) => { const next = { ...v, [key]: c }; setInner(next); onChange?.(next); };
  const done = fields.every((f) => v[f.key]);
  return (
    <form {...rest} className={cx('nds-conflict', className)} aria-labelledby={id} onSubmit={(e) => { e.preventDefault(); if (done) onSubmit?.(v); }}>
      <h3 id={id} className="nds-h4">{title}</h3>
      {fields.map((f) => (
        <fieldset key={f.key} className="nds-conflict__field">
          <legend>{f.label}</legend>
          {(['mine', 'theirs'] as const).map((c) => (
            <label key={c} className="nds-conflict__option"><input type="radio" name={`${name}-${f.key}`} value={c} checked={v[f.key] === c} onChange={() => choose(f.key, c)} />
              <span className="nds-conflict__who">{f[c].who}</span><span className="nds-conflict__value">{f[c].value}</span></label>
          ))}
        </fieldset>
      ))}
      <div className="nds-row" style={{ justifyContent: 'flex-end' }}><button type="submit" className={buttonClass({ variant: 'primary' })} disabled={!done}>{submitLabel}</button></div>
    </form>
  );
}

/** A table cell: plain text, or text with a link, a second line, a badge tone or a severity grade. */
export type RecordCell = string | number | { text: string; href?: string; sub?: string; tone?: BadgeTone; level?: 0 | 1 | 2 | 3 | 4 };
export interface RecordColumn { key: string; label: string; }
export type RecordRow = { id: string } & Record<string, RecordCell>;

export function CellContent({ cell }: { cell: RecordCell | undefined }) {
  if (cell == null) return null;
  if (typeof cell !== 'object') return <>{String(cell)}</>;
  const main = cell.href != null ? <a href={cell.href}>{cell.text}</a>
    : cell.level != null ? <span className="nds-severity-tag" data-level={cell.level}>{cell.text}</span>
    : cell.tone ? <span className={badgeClass({ tone: cell.tone })}>{cell.text}</span> : <>{cell.text}</>;
  return <>{main}{cell.sub && <span className="nds-datatable__sub">{cell.sub}</span>}</>;
}
const cellText = (c: RecordCell | undefined) => (c == null ? '' : typeof c === 'object' ? c.text : String(c));

export interface DataTableProps extends React.HTMLAttributes<HTMLDivElement> {
  caption: string;
  columns: RecordColumn[];
  rows: RecordRow[];
  /** Show a checkbox on every row. */
  selectable?: boolean;
  selected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** The column whose text names a row, for checkbox labels. Defaults to the first column. */
  labelKey?: string;
  /** Plural word for the rows, used in "Select all households". */
  noun?: string;
  /** "Showing 3 of 128 households". */
  count?: React.ReactNode;
  /** Search and filter controls above the table. */
  toolbar?: React.ReactNode;
  /** Actions for the selected rows, shown once something is selected. */
  bulk?: React.ReactNode;
}
/** A table of records with search, selection, bulk actions and a count. */
export function DataTable({ caption, columns, rows, selectable, selected, onSelectionChange, labelKey, noun = 'rows', count, toolbar, bulk, className, ...rest }: DataTableProps) {
  const [inner, setInner] = React.useState<string[]>(selected ?? []);
  const sel = selected ?? inner;
  const set = (ids: string[]) => { setInner(ids); onSelectionChange?.(ids); };
  const all = rows.length > 0 && rows.every((r) => sel.includes(r.id));
  const some = !all && rows.some((r) => sel.includes(r.id));
  const allRef = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => { if (allRef.current) allRef.current.indeterminate = some; }, [some]);
  const key = labelKey ?? columns[0]?.key;
  return (
    <div {...rest} className={cx('nds-datatable', className)}>
      {toolbar && <div className="nds-datatable__toolbar">{toolbar}</div>}
      {selectable && sel.length > 0 && <div className="nds-datatable__bulk" role="status"><span>{`${sel.length} selected`}</span>{bulk}</div>}
      <div className="nds-table-wrap">
        <table className="nds-table">
          <caption className="nds-visually-hidden">{caption}</caption>
          <thead><tr>
            {selectable && <th scope="col" className="nds-datatable__select"><input ref={allRef} type="checkbox" aria-label={`Select all ${noun}`} checked={all} onChange={() => set(all ? [] : rows.map((r) => r.id))} /></th>}
            {columns.map((c) => <th key={c.key} scope="col">{c.label}</th>)}
          </tr></thead>
          <tbody>
            {rows.map((r) => {
              const on = sel.includes(r.id);
              return (
                <tr key={r.id} aria-selected={selectable ? on : undefined}>
                  {selectable && <td className="nds-datatable__select"><input type="checkbox" aria-label={`Select ${cellText(r[key])}`} checked={on} onChange={() => set(on ? sel.filter((x) => x !== r.id) : [...sel, r.id])} /></td>}
                  {columns.map((c) => <td key={c.key}><CellContent cell={r[c.key]} /></td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {count && <p className="nds-datatable__count">{count}</p>}
    </div>
  );
}

/** A grade on a damage or condition scale, shown with its number shape and word. */
export function SeverityTag({ level, className, children, ...rest }: React.HTMLAttributes<HTMLSpanElement> & { level: 0 | 1 | 2 | 3 | 4 }) {
  return <span {...rest} className={cx('nds-severity-tag', className)} data-level={level}>{children ?? DAMAGE_LEVELS[level]?.label}</span>;
}

export interface FilterItem { id: string; label: string; }
export interface FilterBarProps extends React.HTMLAttributes<HTMLDivElement> {
  filters: FilterItem[];
  label?: string;
  /** "42 households", announced when filters change. */
  count?: React.ReactNode;
  onRemove?: (id: string) => void;
  onClear?: () => void;
}
/** The filters in use, each removable, with the number of results. */
export function FilterBar({ filters, label = 'Filters', count, onRemove, onClear, className, ...rest }: FilterBarProps) {
  return (
    <div {...rest} className={cx('nds-filterbar', className)} role="group" aria-label="Active filters">
      <span className="nds-filterbar__label">{label}</span>
      {filters.map((f) => <span key={f.id} className="nds-chip nds-chip--input">{f.label}<button type="button" className="nds-chip__remove" aria-label={`Remove filter: ${f.label}`} onClick={() => onRemove?.(f.id)}><Icon name="close" size="xs" /></button></span>)}
      {filters.length > 0 && <button type="button" className={buttonClass({ variant: 'ghost', size: 'sm' })} onClick={onClear}>Clear all</button>}
      {count != null && <span className="nds-filterbar__count" role="status">{count}</span>}
    </div>
  );
}

export interface FieldType { id: string; label: string; icon: string; }
export const FIELD_TYPES: FieldType[] = [
  { id: 'text', label: 'Short text', icon: 'type' }, { id: 'longtext', label: 'Long text', icon: 'notebook' },
  { id: 'number', label: 'Number', icon: 'ruler' }, { id: 'choice', label: 'Choices', icon: 'checklist' },
  { id: 'date', label: 'Date', icon: 'calendar' }, { id: 'photo', label: 'Photo', icon: 'camera' },
  { id: 'location', label: 'Location', icon: 'gps-fix' }, { id: 'signature', label: 'Signature', icon: 'signature' },
];
export interface FieldPaletteProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { title?: string; types?: FieldType[]; onAdd?: (id: string) => void; }
/** The kinds of field a form builder can add, as large buttons. */
export function FieldPalette({ title = 'Add a field', types = FIELD_TYPES, onAdd, className, ...rest }: FieldPaletteProps) {
  const id = useRid();
  return (
    <section {...rest} className={cx('nds-fieldpalette', className)} aria-labelledby={id}>
      <h3 id={id} className="nds-overline">{title}</h3>
      <div className="nds-fieldpalette__grid">{types.map((t) => <button key={t.id} type="button" className="nds-fieldpalette__item" onClick={() => onAdd?.(t.id)}><Icon name={t.icon} />{t.label}</button>)}</div>
    </section>
  );
}

export interface BuilderField { id: string; label: string; type: string; required?: boolean; logic?: string; }
export interface FormCanvasProps extends Omit<React.HTMLAttributes<HTMLOListElement>, 'onSelect'> {
  label: string;
  fields: BuilderField[];
  selected?: string;
  onSelect?: (id: string) => void;
  /** Move a field one place up (-1) or down (1). */
  onMove?: (id: string, by: -1 | 1) => void;
}
/** The form being built: fields in order, one selected, each movable without dragging. */
export function FormCanvas({ label, fields, selected, onSelect, onMove, className, ...rest }: FormCanvasProps) {
  return (
    <ol {...rest} className={cx('nds-formcanvas', className)} aria-label={label}>
      {fields.map((f, i) => {
        const on = f.id === selected;
        return (
          <li key={f.id} className="nds-builderfield" aria-current={on ? 'true' : undefined}>
            <span className="nds-builderfield__handle" aria-hidden="true"><Icon name="drag" /></span>
            <button type="button" className="nds-builderfield__body" aria-pressed={on} onClick={() => onSelect?.(f.id)}>
              <span className="nds-builderfield__label">{f.label}{f.required && <> <span className="nds-builderfield__req" aria-hidden="true">*</span><span className="nds-visually-hidden">(required)</span></>}</span>
              <span className="nds-builderfield__type">{f.type}</span>
            </button>
            {f.logic && <span className="nds-builderfield__logic"><Icon name="route" size="sm" />{f.logic}</span>}
            {on && <span className={badgeClass({ tone: 'primary' })}>Selected</span>}
            <span className="nds-builderfield__moves">
              <button type="button" className="nds-icon-btn nds-icon-btn--sm" aria-label={`Move ${f.label} up`} disabled={i === 0} onClick={() => onMove?.(f.id, -1)}><Icon name="chevron-up" /></button>
              <button type="button" className="nds-icon-btn nds-icon-btn--sm" aria-label={`Move ${f.label} down`} disabled={i === fields.length - 1} onClick={() => onMove?.(f.id, 1)}><Icon name="chevron-down" /></button>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export interface FieldInspectorProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> { kind: string; title: string; }
/** The settings of the selected field: put fields, a required checkbox and LogicRules inside. */
export function FieldInspector({ kind, title, className, children, ...rest }: FieldInspectorProps) {
  const id = useRid();
  return (
    <aside {...rest} className={cx('nds-inspector', className)} aria-labelledby={id}>
      <header className="nds-inspector__head"><p className="nds-overline">{kind}</p><h3 id={id} className="nds-h4">{title}</h3></header>
      {children}
    </aside>
  );
}
export interface LogicRulesProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> { legend?: string; addLabel?: string; onAdd?: () => void; }
/** A group of show-when rules with a button to add another. */
export function LogicRules({ legend = 'Show this field when', addLabel = 'Add a rule', onAdd, className, children, ...rest }: LogicRulesProps) {
  return <fieldset {...rest} className={cx('nds-inspector__logic', className)}><legend>{legend}</legend>{children}<button type="button" className={buttonClass({ variant: 'ghost', size: 'sm' })} onClick={onAdd}><Icon name="plus" />{addLabel}</button></fieldset>;
}
export interface LogicRuleProps extends React.HTMLAttributes<HTMLDivElement> { when: string; op?: string; value: string; removeLabel?: string; onRemove?: () => void; }
/** One show-when rule, written as a sentence: "Is anyone living in the house? is Yes". */
export function LogicRule({ when, op = 'is', value, removeLabel = 'Remove rule', onRemove, className, ...rest }: LogicRuleProps) {
  return <div {...rest} className={cx('nds-rule', className)}><span className="nds-rule__part">{when}</span><span className="nds-rule__op">{op}</span><span className="nds-rule__part">{value}</span><button type="button" className="nds-icon-btn nds-icon-btn--sm" aria-label={removeLabel} onClick={onRemove}><Icon name="close" /></button></div>;
}

export interface SeverityScaleProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> {
  legend: string;
  name: string;
  levels?: SeverityLevel[];
  value?: string;
  onChange?: (value: string) => void;
}
/** Choose one grade on a damage or condition scale. Each grade has a number, a word and a description. */
export function SeverityScale({ legend, name, levels = DAMAGE_LEVELS, value, onChange, className, ...rest }: SeverityScaleProps) {
  const [inner, setInner] = React.useState(value);
  const v = value ?? inner;
  return (
    <fieldset {...rest} className={cx('nds-severity', className)}>
      <legend>{legend}</legend>
      {levels.map((l) => (
        <label key={l.value} className="nds-severity__option" data-level={l.level}>
          <input type="radio" name={name} value={l.value} checked={v === l.value} onChange={() => { setInner(l.value); onChange?.(l.value); }} />
          <span className="nds-severity__mark" aria-hidden="true">{l.level}</span>
          <span className="nds-severity__text"><strong>{l.label}</strong>{l.description && <> {l.description}</>}</span>
        </label>
      ))}
    </fieldset>
  );
}

export interface GeoCaptureProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  lat?: number;
  lng?: number;
  /** Accuracy in metres. */
  accuracy?: number;
  help?: React.ReactNode;
  onCapture?: () => void;
  onSetOnMap?: () => void;
}
/** A captured location with its accuracy in words, and ways to capture again or set it on a map. */
export function GeoCapture({ label, lat, lng, accuracy, help, onCapture, onSetOnMap, className, ...rest }: GeoCaptureProps) {
  const id = useRid();
  const q = geoQuality(accuracy);
  const has = lat != null && lng != null;
  return (
    <div {...rest} className={cx('nds-geocapture', className)} role="group" aria-labelledby={id}>
      <div className="nds-geocapture__head"><span id={id} className="nds-field__label">{label}</span><span className={badgeClass({ tone: q.tone })}>{accuracy != null ? `${q.word} · ± ${Math.round(accuracy)} m` : q.word}</span></div>
      <p className="nds-geocapture__coords">{has ? formatCoords(lat, lng) : 'No location yet'}</p>
      <div className="nds-geocapture__meter" aria-hidden="true"><span style={{ ['--nds-fill' as string]: `${q.fill}%` }} /></div>
      {help && <p className="nds-field__help">{help}</p>}
      <div className="nds-row">
        <button type="button" className={buttonClass({ variant: 'secondary' })} onClick={onCapture}><Icon name="gps-fix" />{has ? 'Capture again' : 'Capture location'}</button>
        <button type="button" className={buttonClass({ variant: 'ghost' })} onClick={onSetOnMap}><Icon name="map-pin" />Set on map</button>
      </div>
    </div>
  );
}

export interface PhotoSlot { id: string; label: string; /** The photo, once taken. */ src?: string; }
export interface PhotoCaptureProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend: string;
  slots: PhotoSlot[];
  onTake?: (id: string, file: File) => void;
  onRetake?: (id: string) => void;
}
/** Named photo slots: each says what to photograph, opens the camera, and can be retaken. */
export function PhotoCapture({ legend, slots, onTake, onRetake, className, ...rest }: PhotoCaptureProps) {
  const done = slots.filter((s) => s.src).length;
  return (
    <fieldset {...rest} className={cx('nds-photocapture', className)}>
      <legend>{legend} <span className="nds-text-muted">{`· ${done} of ${slots.length} taken`}</span></legend>
      <div className="nds-photocapture__grid">
        {slots.map((s) => s.src
          ? <figure key={s.id} className="nds-photoslot is-done"><div className="nds-photoslot__img"><img src={s.src} alt={s.label} loading="lazy" decoding="async" /></div><figcaption>{s.label}</figcaption>
              <button type="button" className={buttonClass({ variant: 'ghost', size: 'sm' })} aria-label={`Retake ${s.label}`} onClick={() => onRetake?.(s.id)}>Retake</button></figure>
          : <label key={s.id} className="nds-photoslot"><input type="file" accept="image/*" capture="environment" className="nds-visually-hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onTake?.(s.id, f); }} />
              <span className="nds-photoslot__add"><Icon name="camera" />{s.label}</span></label>)}
      </div>
    </fieldset>
  );
}

export interface SignatureValue { drawn: boolean; typed: string; }
export interface SignatureCaptureProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** What the person agrees to, in plain words, above the pad. */
  consent: React.ReactNode;
  /** When it is being signed, shown under the pad. */
  date?: string;
  typedLabel?: string;
  onChange?: (value: SignatureValue) => void;
}
/** A consent statement with a signature pad and a typed-name alternative. */
export function SignatureCapture({ consent, date, typedLabel = 'Or type your full name', onChange, className, ...rest }: SignatureCaptureProps) {
  const id = useRid();
  const pad = React.useRef<HTMLCanvasElement>(null);
  const api = React.useRef<{ clear(): void; destroy(): void } | null>(null);
  const state = React.useRef<SignatureValue>({ drawn: false, typed: '' });
  const emit = (p: Partial<SignatureValue>) => { state.current = { ...state.current, ...p }; onChange?.(state.current); };
  React.useEffect(() => {
    if (!pad.current) return;
    api.current = wireSignature(pad.current, (drawn) => emit({ drawn }));
    return () => api.current?.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div {...rest} className={cx('nds-signature', className)}>
      <p className="nds-signature__consent">{consent}</p>
      <canvas ref={pad} className="nds-signature__pad" width={560} height={160} role="img" aria-label="Signature area. Draw with your finger, or type your name below." />
      <div className="nds-signature__line" aria-hidden="true"><Icon name="signature" size="sm" />Sign above the line</div>
      <div className="nds-row" style={{ justifyContent: 'space-between' }}><button type="button" className={buttonClass({ variant: 'ghost', size: 'sm' })} onClick={() => api.current?.clear()}>Clear</button>{date && <span className="nds-caption nds-text-muted">{date}</span>}</div>
      <div className="nds-field"><label className="nds-field__label" htmlFor={id}>{typedLabel}</label><input className="nds-field__control" id={id} autoComplete="name" onChange={(e) => emit({ typed: e.target.value })} /></div>
    </div>
  );
}

export interface CaseEvent { id: string; title: string; detail?: string; when: string; datetime?: string; icon?: string; tone?: 'success' | 'info' | 'warning' | 'danger'; }
export interface CaseTimelineProps extends React.HTMLAttributes<HTMLOListElement> { label?: string; items: CaseEvent[]; }
/** A record's history, newest first: what happened, who did it and when. */
export function CaseTimeline({ label = 'Case history', items, className, ...rest }: CaseTimelineProps) {
  return (
    <ol {...rest} className={cx('nds-casetimeline', className)} aria-label={label}>
      {items.map((e) => (
        <li key={e.id} className="nds-casetimeline__item" data-tone={e.tone}>
          <span className="nds-casetimeline__dot"><Icon name={e.icon ?? 'check'} size="xs" /></span>
          <p className="nds-casetimeline__what"><strong>{e.title}</strong>{e.detail && <> {e.detail}</>}</p>
          <time className="nds-casetimeline__when" dateTime={e.datetime}>{e.when}</time>
        </li>
      ))}
    </ol>
  );
}

export interface MapMarker { id: string; x: number; y: number; title: string; level?: 0 | 1 | 2 | 3 | 4; count?: number; }
export interface MapPanelProps extends React.HTMLAttributes<HTMLElement> {
  label: string;
  /** Describes the map for screen readers, for example "Map of ward 4 with 42 households". */
  mapLabel: string;
  markers?: MapMarker[];
  /** Severity grades to list in the legend. */
  legend?: SeverityLevel[];
  onZoomIn?: () => void; onZoomOut?: () => void; onLocate?: () => void; onLayers?: () => void;
}
/** A map with markers, map controls and a legend. Put the map library's element inside; always offer the same records as a list too. */
export function MapPanel({ label, mapLabel, markers = [], legend = DAMAGE_LEVELS.slice(1), onZoomIn, onZoomOut, onLocate, onLayers, className, children, ...rest }: MapPanelProps) {
  const tool = (icon: string, name: string, fn?: () => void) => <button type="button" className="nds-icon-btn" aria-label={name} onClick={fn}><Icon name={icon} /></button>;
  return (
    <section {...rest} className={cx('nds-mappanel', className)} aria-label={label}>
      <div className="nds-mappanel__map" role="group" aria-label={mapLabel}>
        {children}
        {markers.map((m) => <span key={m.id} className={cx('nds-mapmarker', m.count != null && 'nds-mapmarker--cluster')} data-level={m.level} style={{ left: `${m.x}%`, top: `${m.y}%` }} title={m.title}>{m.count}</span>)}
        <div className="nds-mappanel__tools nds-glass">{tool('plus', 'Zoom in', onZoomIn)}{tool('minus', 'Zoom out', onZoomOut)}{tool('locate', 'Show my location', onLocate)}{tool('layers', 'Map layers', onLayers)}</div>
      </div>
      {legend.length > 0 && <ul className="nds-mappanel__legend" aria-label="Legend">{legend.map((l) => <li key={l.value}><span className="nds-severity-tag" data-level={l.level}>{l.label}</span></li>)}</ul>}
    </section>
  );
}

export interface PermissionRole { id: string; label: string; }
export interface PermissionMatrixProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  caption: string;
  roles: PermissionRole[];
  actions: PermissionRole[];
  /** The actions each role may take, by role id. */
  value?: Record<string, string[]>;
  /** Actions a role always has and cannot lose. */
  locked?: Record<string, string[]>;
  onChange?: (value: Record<string, string[]>) => void;
}
/** Roles down the side, actions across the top, a checkbox for each. */
export function PermissionMatrix({ caption, roles, actions, value, locked = {}, onChange, className, ...rest }: PermissionMatrixProps) {
  const [inner, setInner] = React.useState<Record<string, string[]>>(value ?? {});
  const v = value ?? inner;
  const toggle = (r: string, a: string) => { const cur = v[r] ?? []; const next = { ...v, [r]: cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a] }; setInner(next); onChange?.(next); };
  return (
    <div {...rest} className={cx('nds-table-wrap', className)}>
      <table className="nds-table nds-permissions">
        <caption>{caption}</caption>
        <thead><tr><th scope="col">Role</th>{actions.map((a) => <th key={a.id} scope="col">{a.label}</th>)}</tr></thead>
        <tbody>
          {roles.map((r) => (
            <tr key={r.id}><th scope="row">{r.label}</th>
              {actions.map((a) => {
                const fixed = (locked[r.id] ?? []).includes(a.id);
                return <td key={a.id}><input type="checkbox" checked={fixed || (v[r.id] ?? []).includes(a.id)} disabled={fixed} aria-label={`${r.label}: ${a.label.toLowerCase()}${fixed ? ' (always)' : ''}`} onChange={() => toggle(r.id, a.id)} /></td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface SecretFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string;
  help?: React.ReactNode;
  /** The result of the last test. */
  status?: { tone: 'success' | 'error'; text: string };
  testLabel?: string;
  onChange?: (value: string) => void;
  onTest?: () => void;
}
/** A field for an API key or other secret: hidden by default, with show, test and a status line. */
export function SecretField({ label, help = 'Stored encrypted on the server. Saved keys show only their last 4 characters.', status, testLabel = 'Test', onChange, onTest, id: given, className, ...rest }: SecretFieldProps) {
  const auto = useRid();
  const id = given || auto;
  const [shown, setShown] = React.useState(false);
  return (
    <div className={cx('nds-field nds-secret', className)}>
      <label className="nds-field__label" htmlFor={id}>{label}</label>
      <div className="nds-secret__row">
        <input {...rest} className="nds-field__control nds-secret__input" id={id} type={shown ? 'text' : 'password'} autoComplete="off" spellCheck={false} aria-describedby={id + '-h'} onChange={(e) => onChange?.(e.target.value)} />
        <button type="button" className="nds-icon-btn nds-icon-btn--outline" aria-label={shown ? 'Hide key' : 'Show key'} aria-pressed={shown} aria-controls={id} onClick={() => setShown(!shown)}><Icon name={shown ? 'eye-off' : 'eye'} /></button>
        <button type="button" className={buttonClass({ variant: 'secondary' })} onClick={onTest}><Icon name="activity" />{testLabel}</button>
      </div>
      <p className="nds-field__help" id={id + '-h'}><Icon name="lock" size="xs" /> {help}</p>
      {status && <p className={cx('nds-secret__status', status.tone === 'error' && 'is-error')} role="status"><Icon name={status.tone === 'error' ? 'error' : 'success'} size="sm" />{status.text}</p>}
    </div>
  );
}

export interface AiSuggestionProps extends React.HTMLAttributes<HTMLElement> {
  label?: string;
  /** Where the suggestion came from and who must check it. */
  source: React.ReactNode;
  onAccept?: () => void; onEdit?: () => void; onDismiss?: () => void;
}
/** A machine suggestion, clearly marked as not saved, with its source and accept, edit and dismiss. */
export function AiSuggestion({ label = 'Suggestion · not saved', source, onAccept, onEdit, onDismiss, className, children, ...rest }: AiSuggestionProps) {
  const id = useRid();
  return (
    <aside {...rest} className={cx('nds-aisuggest', className)} aria-labelledby={id}>
      <p className="nds-aisuggest__label" id={id}><Icon name="sparkle" size="sm" />{label}</p>
      <p className="nds-aisuggest__value">{children}</p>
      <p className="nds-aisuggest__source">{source}</p>
      <div className="nds-row">
        <button type="button" className={buttonClass({ variant: 'primary', size: 'sm' })} onClick={onAccept}><Icon name="check" />Accept</button>
        <button type="button" className={buttonClass({ variant: 'secondary', size: 'sm' })} onClick={onEdit}><Icon name="edit" />Edit</button>
        <button type="button" className={buttonClass({ variant: 'ghost', size: 'sm' })} onClick={onDismiss}>Dismiss</button>
      </div>
    </aside>
  );
}
