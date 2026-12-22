import { defineComponent, onBeforeUnmount, onMounted, ref, watchEffect, type PropType } from 'vue';
import { badgeClass, buttonClass, cx, DAMAGE_LEVELS, formatCoords, geoQuality, SYNC_STATES, wireSignature, type BadgeTone, type SeverityLevel, type SyncState } from '@nirmal/design-system-core';
import { iconNode } from './icon.js';
import { ndsId, useModel } from './util.js';

// Records: components for field data collection, case management and form building.
// Each one draws the same markup and classes as src/components/12-records.md.

/** Where a record is: on this device, waiting, sending, synced, in conflict, offline or needing a fix. */
export const SyncStatus = defineComponent({
  name: 'NdsSyncStatus',
  props: {
    state: { type: String as PropType<SyncState>, required: true },
    /** Words that say where the record is. Defaults to the state's standard words. */ label: String,
    /** Announce changes politely. Turn off inside lists. */ live: { type: Boolean, default: true },
  },
  setup(props, { slots }) {
    return () => {
      const s = SYNC_STATES[props.state];
      return <span class="nds-sync" data-state={props.state} role={props.live ? 'status' : undefined}>{iconNode(s.icon, 'sm')}{slots.default?.() ?? props.label ?? s.label}</span>;
    };
  },
});

export interface SyncItem { id: string; title: string; meta?: string; state: SyncState; label?: string; }
/** The records waiting to leave this device, with a way to send them now. */
export const SyncQueue = defineComponent({
  name: 'NdsSyncQueue',
  props: { title: { type: String, default: 'Waiting to send' }, items: { type: Array as PropType<SyncItem[]>, required: true }, sendLabel: { type: String, default: 'Send now' } },
  emits: { sendNow: () => true },
  setup(props, { emit }) {
    const id = ndsId();
    return () => (
      <section class="nds-syncqueue" aria-labelledby={id}>
        <header class="nds-syncqueue__head"><h3 id={id} class="nds-h4">{props.title}</h3>
          {props.items.length > 0 && <button type="button" class={buttonClass({ variant: 'primary', size: 'sm' })} onClick={() => emit('sendNow')}>{iconNode('sync')}{props.sendLabel}</button>}</header>
        <ul class="nds-syncqueue__list">
          {props.items.map((it) => <li key={it.id} class="nds-syncqueue__item"><span class="nds-syncqueue__title">{it.title}</span>{it.meta && <span class="nds-syncqueue__meta">{it.meta}</span>}<SyncStatus state={it.state} label={it.label} live={false} /></li>)}
        </ul>
      </section>
    );
  },
});

export interface ConflictVersion { who: string; value: string; }
export interface ConflictField { key: string; label: string; mine: ConflictVersion; theirs: ConflictVersion; }
export type ConflictChoice = 'mine' | 'theirs';
/** Two people changed the same fields: show both versions, who made each and when, and let a person choose. */
export const ConflictResolver = defineComponent({
  name: 'NdsConflictResolver',
  props: {
    title: { type: String, required: true },
    fields: { type: Array as PropType<ConflictField[]>, required: true },
    modelValue: Object as PropType<Record<string, ConflictChoice>>,
    /** Prefix for the radio group names. */ name: { type: String, default: 'conflict' },
    submitLabel: { type: String, default: 'Save choices' },
  },
  emits: { 'update:modelValue': (_v: Record<string, ConflictChoice>) => true, submit: (_v: Record<string, ConflictChoice>) => true },
  setup(props, { emit }) {
    const id = ndsId();
    const v = useModel(props, emit, {} as Record<string, ConflictChoice>);
    return () => {
      const done = props.fields.every((f) => v.value[f.key]);
      return (
        <form class="nds-conflict" aria-labelledby={id} onSubmit={(e: Event) => { e.preventDefault(); if (done) emit('submit', v.value); }}>
          <h3 id={id} class="nds-h4">{props.title}</h3>
          {props.fields.map((f) => (
            <fieldset key={f.key} class="nds-conflict__field">
              <legend>{f.label}</legend>
              {(['mine', 'theirs'] as const).map((c) => (
                <label key={c} class="nds-conflict__option"><input type="radio" name={`${props.name}-${f.key}`} value={c} checked={v.value[f.key] === c} onChange={() => { v.value = { ...v.value, [f.key]: c }; }} />
                  <span class="nds-conflict__who">{f[c].who}</span><span class="nds-conflict__value">{f[c].value}</span></label>
              ))}
            </fieldset>
          ))}
          <div class="nds-row" style={{ justifyContent: 'flex-end' }}><button type="submit" class={buttonClass({ variant: 'primary' })} disabled={!done}>{props.submitLabel}</button></div>
        </form>
      );
    };
  },
});

/** A table cell: plain text, or text with a link, a second line, a badge tone or a severity grade. */
export type RecordCell = string | number | { text: string; href?: string; sub?: string; tone?: BadgeTone; level?: 0 | 1 | 2 | 3 | 4 };
export interface RecordColumn { key: string; label: string; }
export type RecordRow = { id: string } & Record<string, RecordCell>;

export function cellContent(cell: RecordCell | undefined) {
  if (cell == null) return null;
  if (typeof cell !== 'object') return String(cell);
  const main = cell.href != null ? <a href={cell.href}>{cell.text}</a>
    : cell.level != null ? <span class="nds-severity-tag" data-level={cell.level}>{cell.text}</span>
    : cell.tone ? <span class={badgeClass({ tone: cell.tone })}>{cell.text}</span> : cell.text;
  return [main, cell.sub && <span class="nds-datatable__sub">{cell.sub}</span>];
}
const cellText = (c: RecordCell | undefined) => (c == null ? '' : typeof c === 'object' ? c.text : String(c));

/** A table of records with search, selection, bulk actions and a count. Slots: toolbar, bulk. */
export const DataTable = defineComponent({
  name: 'NdsDataTable',
  props: {
    caption: { type: String, required: true },
    columns: { type: Array as PropType<RecordColumn[]>, required: true },
    rows: { type: Array as PropType<RecordRow[]>, required: true },
    /** Show a checkbox on every row. */ selectable: Boolean,
    /** Selected row ids (v-model). */ modelValue: Array as PropType<string[]>,
    /** The column whose text names a row, for checkbox labels. */ labelKey: String,
    /** Plural word for the rows, used in "Select all households". */ noun: { type: String, default: 'rows' },
    /** "Showing 3 of 128 households". */ count: String,
  },
  emits: { 'update:modelValue': (_ids: string[]) => true },
  setup(props, { emit, slots }) {
    const sel = useModel(props, emit, [] as string[]);
    const allEl = ref<HTMLInputElement>();
    const state = () => {
      const all = props.rows.length > 0 && props.rows.every((r) => sel.value.includes(r.id));
      return { all, some: !all && props.rows.some((r) => sel.value.includes(r.id)) };
    };
    watchEffect(() => { const s = state(); if (allEl.value) allEl.value.indeterminate = s.some; });
    return () => {
      const { all } = state();
      const key = props.labelKey ?? props.columns[0]?.key;
      const toolbar = slots.toolbar?.();
      return (
        <div class="nds-datatable">
          {toolbar && <div class="nds-datatable__toolbar">{toolbar}</div>}
          {props.selectable && sel.value.length > 0 && <div class="nds-datatable__bulk" role="status"><span>{`${sel.value.length} selected`}</span>{slots.bulk?.()}</div>}
          <div class="nds-table-wrap">
            <table class="nds-table">
              <caption class="nds-visually-hidden">{props.caption}</caption>
              <thead><tr>
                {props.selectable && <th scope="col" class="nds-datatable__select"><input ref={allEl} type="checkbox" aria-label={`Select all ${props.noun}`} checked={all} onChange={() => { sel.value = all ? [] : props.rows.map((r) => r.id); }} /></th>}
                {props.columns.map((c) => <th key={c.key} scope="col">{c.label}</th>)}
              </tr></thead>
              <tbody>
                {props.rows.map((r) => {
                  const on = sel.value.includes(r.id);
                  return (
                    <tr key={r.id} aria-selected={props.selectable ? on : undefined}>
                      {props.selectable && <td class="nds-datatable__select"><input type="checkbox" aria-label={`Select ${cellText(r[key])}`} checked={on} onChange={() => { sel.value = on ? sel.value.filter((x) => x !== r.id) : [...sel.value, r.id]; }} /></td>}
                      {props.columns.map((c) => <td key={c.key}>{cellContent(r[c.key])}</td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {props.count && <p class="nds-datatable__count">{props.count}</p>}
        </div>
      );
    };
  },
});

/** A grade on a damage or condition scale, shown with its number shape and word. */
export const SeverityTag = defineComponent({
  name: 'NdsSeverityTag',
  props: { level: { type: Number as PropType<0 | 1 | 2 | 3 | 4>, required: true } },
  setup(props, { slots }) { return () => <span class="nds-severity-tag" data-level={props.level}>{slots.default?.() ?? DAMAGE_LEVELS[props.level]?.label}</span>; },
});

export interface FilterItem { id: string; label: string; }
/** The filters in use, each removable, with the number of results. */
export const FilterBar = defineComponent({
  name: 'NdsFilterBar',
  props: { filters: { type: Array as PropType<FilterItem[]>, required: true }, label: { type: String, default: 'Filters' }, /** "42 households", announced when filters change. */ count: String },
  emits: { remove: (_id: string) => true, clear: () => true },
  setup(props, { emit }) {
    return () => (
      <div class="nds-filterbar" role="group" aria-label="Active filters">
        <span class="nds-filterbar__label">{props.label}</span>
        {props.filters.map((f) => <span key={f.id} class="nds-chip nds-chip--input">{f.label}<button type="button" class="nds-chip__remove" aria-label={`Remove filter: ${f.label}`} onClick={() => emit('remove', f.id)}>{iconNode('close', 'xs')}</button></span>)}
        {props.filters.length > 0 && <button type="button" class={buttonClass({ variant: 'ghost', size: 'sm' })} onClick={() => emit('clear')}>Clear all</button>}
        {props.count != null && <span class="nds-filterbar__count" role="status">{props.count}</span>}
      </div>
    );
  },
});

export interface FieldType { id: string; label: string; icon: string; }
export const FIELD_TYPES: FieldType[] = [
  { id: 'text', label: 'Short text', icon: 'type' }, { id: 'longtext', label: 'Long text', icon: 'notebook' },
  { id: 'number', label: 'Number', icon: 'ruler' }, { id: 'choice', label: 'Choices', icon: 'checklist' },
  { id: 'date', label: 'Date', icon: 'calendar' }, { id: 'photo', label: 'Photo', icon: 'camera' },
  { id: 'location', label: 'Location', icon: 'gps-fix' }, { id: 'signature', label: 'Signature', icon: 'signature' },
];
/** The kinds of field a form builder can add, as large buttons. */
export const FieldPalette = defineComponent({
  name: 'NdsFieldPalette',
  props: { title: { type: String, default: 'Add a field' }, types: { type: Array as PropType<FieldType[]>, default: () => FIELD_TYPES } },
  emits: { add: (_id: string) => true },
  setup(props, { emit }) {
    const id = ndsId();
    return () => (
      <section class="nds-fieldpalette" aria-labelledby={id}>
        <h3 id={id} class="nds-overline">{props.title}</h3>
        <div class="nds-fieldpalette__grid">{props.types.map((t) => <button key={t.id} type="button" class="nds-fieldpalette__item" onClick={() => emit('add', t.id)}>{iconNode(t.icon)}{t.label}</button>)}</div>
      </section>
    );
  },
});

export interface BuilderField { id: string; label: string; type: string; required?: boolean; logic?: string; }
/** The form being built: fields in order, one selected, each movable without dragging. */
export const FormCanvas = defineComponent({
  name: 'NdsFormCanvas',
  props: { label: { type: String, required: true }, fields: { type: Array as PropType<BuilderField[]>, required: true }, selected: String },
  emits: { select: (_id: string) => true, move: (_id: string, _by: -1 | 1) => true },
  setup(props, { emit }) {
    return () => (
      <ol class="nds-formcanvas" aria-label={props.label}>
        {props.fields.map((f, i) => {
          const on = f.id === props.selected;
          return (
            <li key={f.id} class="nds-builderfield" aria-current={on ? 'true' : undefined}>
              <span class="nds-builderfield__handle" aria-hidden="true">{iconNode('drag')}</span>
              <button type="button" class="nds-builderfield__body" aria-pressed={on} onClick={() => emit('select', f.id)}>
                <span class="nds-builderfield__label">{f.label}{f.required && [' ', <span class="nds-builderfield__req" aria-hidden="true">*</span>, <span class="nds-visually-hidden">(required)</span>]}</span>
                <span class="nds-builderfield__type">{f.type}</span>
              </button>
              {f.logic && <span class="nds-builderfield__logic">{iconNode('route', 'sm')}{f.logic}</span>}
              {on && <span class={badgeClass({ tone: 'primary' })}>Selected</span>}
              <span class="nds-builderfield__moves">
                <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label={`Move ${f.label} up`} disabled={i === 0} onClick={() => emit('move', f.id, -1)}>{iconNode('chevron-up')}</button>
                <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label={`Move ${f.label} down`} disabled={i === props.fields.length - 1} onClick={() => emit('move', f.id, 1)}>{iconNode('chevron-down')}</button>
              </span>
            </li>
          );
        })}
      </ol>
    );
  },
});

/** The settings of the selected field: put fields, a required checkbox and LogicRules inside. */
export const FieldInspector = defineComponent({
  name: 'NdsFieldInspector',
  props: { kind: { type: String, required: true }, title: { type: String, required: true } },
  setup(props, { slots }) {
    const id = ndsId();
    return () => (
      <aside class="nds-inspector" aria-labelledby={id}>
        <header class="nds-inspector__head"><p class="nds-overline">{props.kind}</p><h3 id={id} class="nds-h4">{props.title}</h3></header>
        {slots.default?.()}
      </aside>
    );
  },
});
/** A group of show-when rules with a button to add another. */
export const LogicRules = defineComponent({
  name: 'NdsLogicRules',
  props: { legend: { type: String, default: 'Show this field when' }, addLabel: { type: String, default: 'Add a rule' } },
  emits: { add: () => true },
  setup(props, { slots, emit }) {
    return () => <fieldset class="nds-inspector__logic"><legend>{props.legend}</legend>{slots.default?.()}<button type="button" class={buttonClass({ variant: 'ghost', size: 'sm' })} onClick={() => emit('add')}>{iconNode('plus')}{props.addLabel}</button></fieldset>;
  },
});
/** One show-when rule, written as a sentence: "Is anyone living in the house? is Yes". */
export const LogicRule = defineComponent({
  name: 'NdsLogicRule',
  props: { when: { type: String, required: true }, op: { type: String, default: 'is' }, value: { type: String, required: true }, removeLabel: { type: String, default: 'Remove rule' } },
  emits: { remove: () => true },
  setup(props, { emit }) {
    return () => <div class="nds-rule"><span class="nds-rule__part">{props.when}</span><span class="nds-rule__op">{props.op}</span><span class="nds-rule__part">{props.value}</span><button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label={props.removeLabel} onClick={() => emit('remove')}>{iconNode('close')}</button></div>;
  },
});

/** Choose one grade on a damage or condition scale. Each grade has a number, a word and a description. */
export const SeverityScale = defineComponent({
  name: 'NdsSeverityScale',
  props: { legend: { type: String, required: true }, name: { type: String, required: true }, levels: { type: Array as PropType<SeverityLevel[]>, default: () => DAMAGE_LEVELS }, modelValue: String },
  emits: { 'update:modelValue': (_v: string) => true },
  setup(props, { emit }) {
    const v = useModel(props, emit, undefined as unknown as string);
    return () => (
      <fieldset class="nds-severity">
        <legend>{props.legend}</legend>
        {props.levels.map((l) => (
          <label key={l.value} class="nds-severity__option" data-level={l.level}>
            <input type="radio" name={props.name} value={l.value} checked={v.value === l.value} onChange={() => { v.value = l.value; }} />
            <span class="nds-severity__mark" aria-hidden="true">{l.level}</span>
            <span class="nds-severity__text"><strong>{l.label}</strong>{l.description && ' ' + l.description}</span>
          </label>
        ))}
      </fieldset>
    );
  },
});

/** A captured location with its accuracy in words, and ways to capture again or set it on a map. */
export const GeoCapture = defineComponent({
  name: 'NdsGeoCapture',
  props: { label: { type: String, required: true }, lat: Number, lng: Number, /** Accuracy in metres. */ accuracy: Number, help: String },
  emits: { capture: () => true, setOnMap: () => true },
  setup(props, { emit }) {
    const id = ndsId();
    return () => {
      const q = geoQuality(props.accuracy);
      const has = props.lat != null && props.lng != null;
      return (
        <div class="nds-geocapture" role="group" aria-labelledby={id}>
          <div class="nds-geocapture__head"><span id={id} class="nds-field__label">{props.label}</span><span class={badgeClass({ tone: q.tone })}>{props.accuracy != null ? `${q.word} · ± ${Math.round(props.accuracy)} m` : q.word}</span></div>
          <p class="nds-geocapture__coords">{has ? formatCoords(props.lat!, props.lng!) : 'No location yet'}</p>
          <div class="nds-geocapture__meter" aria-hidden="true"><span style={{ '--nds-fill': `${q.fill}%` }} /></div>
          {props.help && <p class="nds-field__help">{props.help}</p>}
          <div class="nds-row">
            <button type="button" class={buttonClass({ variant: 'secondary' })} onClick={() => emit('capture')}>{iconNode('gps-fix')}{has ? 'Capture again' : 'Capture location'}</button>
            <button type="button" class={buttonClass({ variant: 'ghost' })} onClick={() => emit('setOnMap')}>{iconNode('map-pin')}Set on map</button>
          </div>
        </div>
      );
    };
  },
});

export interface PhotoSlot { id: string; label: string; /** The photo, once taken. */ src?: string; }
/** Named photo slots: each says what to photograph, opens the camera, and can be retaken. */
export const PhotoCapture = defineComponent({
  name: 'NdsPhotoCapture',
  props: { legend: { type: String, required: true }, slots: { type: Array as PropType<PhotoSlot[]>, required: true } },
  emits: { take: (_id: string, _file: File) => true, retake: (_id: string) => true },
  setup(props, { emit }) {
    return () => {
      const done = props.slots.filter((s) => s.src).length;
      return (
        <fieldset class="nds-photocapture">
          <legend>{props.legend} <span class="nds-text-muted">{`· ${done} of ${props.slots.length} taken`}</span></legend>
          <div class="nds-photocapture__grid">
            {props.slots.map((s) => s.src
              ? <figure key={s.id} class="nds-photoslot is-done"><div class="nds-photoslot__img"><img src={s.src} alt={s.label} loading="lazy" decoding="async" /></div><figcaption>{s.label}</figcaption>
                  <button type="button" class={buttonClass({ variant: 'ghost', size: 'sm' })} aria-label={`Retake ${s.label}`} onClick={() => emit('retake', s.id)}>Retake</button></figure>
              : <label key={s.id} class="nds-photoslot"><input type="file" accept="image/*" capture="environment" class="nds-visually-hidden" onChange={(e: Event) => { const f = (e.target as HTMLInputElement).files?.[0]; if (f) emit('take', s.id, f); }} />
                  <span class="nds-photoslot__add">{iconNode('camera')}{s.label}</span></label>)}
          </div>
        </fieldset>
      );
    };
  },
});

export interface SignatureValue { drawn: boolean; typed: string; }
/** A consent statement with a signature pad and a typed-name alternative. */
export const SignatureCapture = defineComponent({
  name: 'NdsSignatureCapture',
  props: { /** What the person agrees to, in plain words. */ consent: { type: String, required: true }, /** When it is being signed. */ date: String, typedLabel: { type: String, default: 'Or type your full name' } },
  emits: { change: (_v: SignatureValue) => true },
  setup(props, { emit }) {
    const id = ndsId();
    const pad = ref<HTMLCanvasElement>();
    let api: { clear(): void; destroy(): void } | undefined;
    let state: SignatureValue = { drawn: false, typed: '' };
    const send = (p: Partial<SignatureValue>) => { state = { ...state, ...p }; emit('change', state); };
    onMounted(() => { if (pad.value) api = wireSignature(pad.value, (drawn) => send({ drawn })); });
    onBeforeUnmount(() => api?.destroy());
    return () => (
      <div class="nds-signature">
        <p class="nds-signature__consent">{props.consent}</p>
        <canvas ref={pad} class="nds-signature__pad" width={560} height={160} role="img" aria-label="Signature area. Draw with your finger, or type your name below." />
        <div class="nds-signature__line" aria-hidden="true">{iconNode('signature', 'sm')}Sign above the line</div>
        <div class="nds-row" style={{ justifyContent: 'space-between' }}><button type="button" class={buttonClass({ variant: 'ghost', size: 'sm' })} onClick={() => api?.clear()}>Clear</button>{props.date && <span class="nds-caption nds-text-muted">{props.date}</span>}</div>
        <div class="nds-field"><label class="nds-field__label" for={id}>{props.typedLabel}</label><input class="nds-field__control" id={id} autocomplete="name" onInput={(e: Event) => send({ typed: (e.target as HTMLInputElement).value })} /></div>
      </div>
    );
  },
});

export interface CaseEvent { id: string; title: string; detail?: string; when: string; datetime?: string; icon?: string; tone?: 'success' | 'info' | 'warning' | 'danger'; }
/** A record's history, newest first: what happened, who did it and when. */
export const CaseTimeline = defineComponent({
  name: 'NdsCaseTimeline',
  props: { label: { type: String, default: 'Case history' }, items: { type: Array as PropType<CaseEvent[]>, required: true } },
  setup(props) {
    return () => (
      <ol class="nds-casetimeline" aria-label={props.label}>
        {props.items.map((e) => (
          <li key={e.id} class="nds-casetimeline__item" data-tone={e.tone}>
            <span class="nds-casetimeline__dot">{iconNode(e.icon ?? 'check', 'xs')}</span>
            <p class="nds-casetimeline__what"><strong>{e.title}</strong>{e.detail && ' ' + e.detail}</p>
            <time class="nds-casetimeline__when" datetime={e.datetime}>{e.when}</time>
          </li>
        ))}
      </ol>
    );
  },
});

export interface MapMarker { id: string; x: number; y: number; title: string; level?: 0 | 1 | 2 | 3 | 4; count?: number; }
/** A map with markers, map controls and a legend. Put the map library's element in the default slot; always offer the same records as a list too. */
export const MapPanel = defineComponent({
  name: 'NdsMapPanel',
  props: {
    label: { type: String, required: true },
    /** Describes the map for screen readers. */ mapLabel: { type: String, required: true },
    markers: { type: Array as PropType<MapMarker[]>, default: () => [] },
    legend: { type: Array as PropType<SeverityLevel[]>, default: () => DAMAGE_LEVELS.slice(1) },
  },
  emits: { zoomIn: () => true, zoomOut: () => true, locate: () => true, layers: () => true },
  setup(props, { slots, emit }) {
    const tool = (icon: string, name: string, ev: 'zoomIn' | 'zoomOut' | 'locate' | 'layers') => <button type="button" class="nds-icon-btn" aria-label={name} onClick={() => (emit as (e: string) => void)(ev)}>{iconNode(icon)}</button>;
    return () => (
      <section class="nds-mappanel" aria-label={props.label}>
        <div class="nds-mappanel__map" role="group" aria-label={props.mapLabel}>
          {slots.default?.()}
          {props.markers.map((m) => <span key={m.id} class={cx('nds-mapmarker', m.count != null && 'nds-mapmarker--cluster')} data-level={m.level} style={{ left: `${m.x}%`, top: `${m.y}%` }} title={m.title}>{m.count}</span>)}
          <div class="nds-mappanel__tools nds-glass">{tool('plus', 'Zoom in', 'zoomIn')}{tool('minus', 'Zoom out', 'zoomOut')}{tool('locate', 'Show my location', 'locate')}{tool('layers', 'Map layers', 'layers')}</div>
        </div>
        {props.legend.length > 0 && <ul class="nds-mappanel__legend" aria-label="Legend">{props.legend.map((l) => <li key={l.value}><span class="nds-severity-tag" data-level={l.level}>{l.label}</span></li>)}</ul>}
      </section>
    );
  },
});

export interface PermissionRole { id: string; label: string; }
/** Roles down the side, actions across the top, a checkbox for each. */
export const PermissionMatrix = defineComponent({
  name: 'NdsPermissionMatrix',
  props: {
    caption: { type: String, required: true },
    roles: { type: Array as PropType<PermissionRole[]>, required: true },
    actions: { type: Array as PropType<PermissionRole[]>, required: true },
    /** The actions each role may take, by role id (v-model). */ modelValue: Object as PropType<Record<string, string[]>>,
    /** Actions a role always has and cannot lose. */ locked: { type: Object as PropType<Record<string, string[]>>, default: () => ({}) },
  },
  emits: { 'update:modelValue': (_v: Record<string, string[]>) => true },
  setup(props, { emit }) {
    const v = useModel(props, emit, {} as Record<string, string[]>);
    const toggle = (r: string, a: string) => { const cur = v.value[r] ?? []; v.value = { ...v.value, [r]: cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a] }; };
    return () => (
      <div class="nds-table-wrap">
        <table class="nds-table nds-permissions">
          <caption>{props.caption}</caption>
          <thead><tr><th scope="col">Role</th>{props.actions.map((a) => <th key={a.id} scope="col">{a.label}</th>)}</tr></thead>
          <tbody>
            {props.roles.map((r) => (
              <tr key={r.id}><th scope="row">{r.label}</th>
                {props.actions.map((a) => {
                  const fixed = (props.locked[r.id] ?? []).includes(a.id);
                  return <td key={a.id}><input type="checkbox" checked={fixed || (v.value[r.id] ?? []).includes(a.id)} disabled={fixed} aria-label={`${r.label}: ${a.label.toLowerCase()}${fixed ? ' (always)' : ''}`} onChange={() => toggle(r.id, a.id)} /></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },
});

/** A field for an API key or other secret: hidden by default, with show, test and a status line. */
export const SecretField = defineComponent({
  name: 'NdsSecretField',
  inheritAttrs: false,
  props: {
    label: { type: String, required: true },
    modelValue: String,
    help: { type: String, default: 'Stored encrypted on the server. Saved keys show only their last 4 characters.' },
    /** The result of the last test. */ status: Object as PropType<{ tone: 'success' | 'error'; text: string }>,
    testLabel: { type: String, default: 'Test' },
    id: String,
  },
  emits: { 'update:modelValue': (_v: string) => true, test: () => true },
  setup(props, { emit, attrs }) {
    const id = ndsId(props.id);
    const shown = ref(false);
    return () => (
      <div class="nds-field nds-secret">
        <label class="nds-field__label" for={id}>{props.label}</label>
        <div class="nds-secret__row">
          <input {...attrs} class="nds-field__control nds-secret__input" id={id} type={shown.value ? 'text' : 'password'} value={props.modelValue} autocomplete="off" spellcheck={false} aria-describedby={id + '-h'} onInput={(e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).value)} />
          <button type="button" class="nds-icon-btn nds-icon-btn--outline" aria-label={shown.value ? 'Hide key' : 'Show key'} aria-pressed={shown.value} aria-controls={id} onClick={() => { shown.value = !shown.value; }}>{iconNode(shown.value ? 'eye-off' : 'eye')}</button>
          <button type="button" class={buttonClass({ variant: 'secondary' })} onClick={() => emit('test')}>{iconNode('activity')}{props.testLabel}</button>
        </div>
        <p class="nds-field__help" id={id + '-h'}>{iconNode('lock', 'xs')} {props.help}</p>
        {props.status && <p class={cx('nds-secret__status', props.status.tone === 'error' && 'is-error')} role="status">{iconNode(props.status.tone === 'error' ? 'error' : 'success', 'sm')}{props.status.text}</p>}
      </div>
    );
  },
});

/** A machine suggestion, clearly marked as not saved, with its source and accept, edit and dismiss. */
export const AiSuggestion = defineComponent({
  name: 'NdsAiSuggestion',
  props: { label: { type: String, default: 'Suggestion · not saved' }, /** Where the suggestion came from and who must check it. */ source: { type: String, required: true } },
  emits: { accept: () => true, edit: () => true, dismiss: () => true },
  setup(props, { slots, emit }) {
    const id = ndsId();
    return () => (
      <aside class="nds-aisuggest" aria-labelledby={id}>
        <p class="nds-aisuggest__label" id={id}>{iconNode('sparkle', 'sm')}{props.label}</p>
        <p class="nds-aisuggest__value">{slots.default?.()}</p>
        <p class="nds-aisuggest__source">{props.source}</p>
        <div class="nds-row">
          <button type="button" class={buttonClass({ variant: 'primary', size: 'sm' })} onClick={() => emit('accept')}>{iconNode('check')}Accept</button>
          <button type="button" class={buttonClass({ variant: 'secondary', size: 'sm' })} onClick={() => emit('edit')}>{iconNode('edit')}Edit</button>
          <button type="button" class={buttonClass({ variant: 'ghost', size: 'sm' })} onClick={() => emit('dismiss')}>Dismiss</button>
        </div>
      </aside>
    );
  },
});
