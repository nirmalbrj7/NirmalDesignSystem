import { defineComponent, h, onMounted, ref, watch, type PropType, type VNodeChild } from 'vue';
import { cardClass, cx, illustrationMarkup, type CardVariant } from '@nirmal/design-system-core';
import { iconNode } from './icon.js';

const simple = (name: string, tag: string, cls: string) => defineComponent({ name, setup(_, { slots }) { return () => h(tag, { class: cls }, slots.default?.()); } });

/** A framed group of content about one thing. */
export const Card = defineComponent({
  name: 'NdsCard',
  props: { variant: String as PropType<CardVariant>, as: { type: String as PropType<'article' | 'section' | 'div' | 'li'>, default: 'article' } },
  setup(props, { slots }) { return () => h(props.as, { class: cardClass(props.variant) }, slots.default?.()); },
});
export const CardMedia = defineComponent({
  name: 'NdsCardMedia',
  props: { pattern: Boolean, patternSize: { type: Number, default: 28 }, height: [Number, String] },
  setup(props, { slots }) {
    return () => <div aria-hidden={props.pattern || undefined} class={cx('nds-card__media', props.pattern && 'nds-pattern')}
      style={{ ...(props.pattern ? { '--nds-pattern-size': props.patternSize + 'px' } : {}), height: typeof props.height === 'number' ? props.height + 'px' : props.height }}>{slots.default?.()}</div>;
  },
});
export const CardBody = simple('NdsCardBody', 'div', 'nds-card__body');
export const CardFooter = simple('NdsCardFooter', 'div', 'nds-card__footer');
/** The title link of an interactive card; it stretches over the whole card. */
export const CardLink = defineComponent({ name: 'NdsCardLink', props: { href: String }, setup(props, { slots }) { return () => <a href={props.href} class="nds-card__link">{slots.default?.()}</a>; } });

export const List = simple('NdsList', 'ul', 'nds-list');
/** One row: lead, two lines of text, metadata and a trailing control. Rows are at least 56px. Slots: lead, trailing. */
export const ListItem = defineComponent({
  name: 'NdsListItem',
  props: {
    title: { type: String, required: true }, sub: String,
    /** A number in a box; or use the lead slot. */ lead: Number,
    meta: String,
    /** Trailing icon name; or use the trailing slot. */ trailing: String,
    /** Make the whole row a link. */ href: String,
    /** Make the whole row a button (listen to @select). */ action: Boolean,
    current: Boolean,
  },
  emits: { select: () => true },
  setup(props, { slots, emit }) {
    return () => {
      const inner: VNodeChild = [
        props.lead != null ? <span class="nds-list__lead nds-list__lead--num">{props.lead}</span> : slots.lead?.(),
        <span class="nds-list__text"><span class="nds-list__title">{props.title}</span>{props.sub && <span class="nds-list__sub">{props.sub}</span>}</span>,
        props.meta && <span class="nds-caption nds-text-muted">{props.meta}</span>,
        props.trailing ? iconNode(props.trailing, undefined, props.trailing === 'lock' ? 'nds-text-muted' : undefined) : slots.trailing?.(),
      ];
      return (
        <li class="nds-list__item">
          {props.href != null ? <a href={props.href} class="nds-list__action" aria-current={props.current || undefined} onClick={() => emit('select')}>{inner}</a>
            : props.action ? <button type="button" class="nds-list__action" aria-current={props.current || undefined} onClick={() => emit('select')}>{inner}</button> : inner}
        </li>
      );
    };
  },
});

export interface TableColumn { key: string; label: string; numeric?: boolean; sortable?: boolean }
export interface TableSort { key: string; direction: 'ascending' | 'descending' }
/** Compares records across the same attributes. Custom cells: a slot named cell-<key> gets { row, index }. */
export const Table = defineComponent({
  name: 'NdsTable',
  props: {
    caption: { type: String, required: true },
    columns: { type: Array as PropType<TableColumn[]>, required: true },
    rows: { type: Array as PropType<Array<Record<string, unknown>>>, required: true },
    /** Column whose cells are row headers. Defaults to the first. */ rowHeader: String,
    sort: Object as PropType<TableSort>,
    isSelected: Function as PropType<(row: Record<string, unknown>, index: number) => boolean>,
    rowKey: Function as PropType<(row: Record<string, unknown>, index: number) => string | number>,
  },
  emits: { 'update:sort': (_s: TableSort) => true },
  setup(props, { slots, emit }) {
    return () => {
      const headKey = props.rowHeader ?? props.columns[0]?.key;
      const cell = (c: TableColumn, r: Record<string, unknown>, i: number) => slots['cell-' + c.key]?.({ row: r, index: i }) ?? (r[c.key] as VNodeChild);
      return (
        <div class="nds-table-wrap">
          <table class="nds-table">
            <caption>{props.caption}</caption>
            <thead><tr>{props.columns.map((c) => {
              const dir = props.sort?.key === c.key ? props.sort.direction : undefined;
              return (
                <th key={c.key} scope="col" class={c.numeric ? 'is-num' : undefined} aria-sort={dir}>
                  {c.sortable ? <button type="button" class="nds-table__sort" onClick={() => emit('update:sort', { key: c.key, direction: dir === 'ascending' ? 'descending' : 'ascending' })}>
                    {c.label}{dir && iconNode(dir === 'ascending' ? 'chevron-up' : 'chevron-down', 'sm')}</button> : c.label}
                </th>);
            })}</tr></thead>
            <tbody>{props.rows.map((r, i) => (
              <tr key={props.rowKey ? props.rowKey(r, i) : i} aria-selected={props.isSelected?.(r, i) || undefined}>
                {props.columns.map((c) => c.key === headKey
                  ? <th key={c.key} scope="row" class={c.numeric ? 'is-num' : undefined}>{cell(c, r, i)}</th>
                  : <td key={c.key} class={c.numeric ? 'is-num' : undefined}>{cell(c, r, i)}</td>)}
              </tr>))}</tbody>
          </table>
        </div>
      );
    };
  },
});

export const Accordion = simple('NdsAccordion', 'div', 'nds-accordion');
/** One section, built on details and summary: works without script and with find-in-page. */
export const AccordionItem = defineComponent({
  name: 'NdsAccordionItem',
  props: { title: { type: String, required: true }, open: Boolean },
  setup(props, { slots }) {
    return () => {
      const kids = slots.default?.();
      const plain = kids && kids.length === 1 && typeof kids[0].children === 'string' && typeof kids[0].type === 'symbol';
      return (
        <details open={props.open} class="nds-accordion__item">
          <summary>{props.title}{iconNode('chevron-down')}</summary>
          <div class="nds-accordion__panel">{plain ? <p>{kids}</p> : kids}</div>
        </details>
      );
    };
  },
});

/** Explains why a place is empty and what to do next. Slots: default (text), actions. */
export const EmptyState = defineComponent({
  name: 'NdsEmptyState',
  props: { title: { type: String, required: true }, /** Spot illustration name, for example "empty-stories". */ illustration: String, headingLevel: { type: Number as PropType<2 | 3 | 4>, default: 3 } },
  setup(props, { slots }) {
    const art = ref('');
    const draw = () => { art.value = props.illustration ? illustrationMarkup(props.illustration) : ''; };
    onMounted(draw); watch(() => props.illustration, draw);
    return () => (
      <div class="nds-empty">
        {props.illustration && <span class="nds-empty__art" aria-hidden="true" innerHTML={art.value} />}
        {h('h' + props.headingLevel, { class: 'nds-h3' }, props.title)}
        {slots.default && <p class="nds-body nds-text-muted">{slots.default()}</p>}
        {slots.actions && <div class="nds-row" style={{ justifyContent: 'center' }}>{slots.actions()}</div>}
      </div>
    );
  },
});
