'use client';
import * as React from 'react';
import { cardClass, cx, illustrationMarkup, type CardVariant } from '@nirmal/design-system-core';
import { Icon, renderIcon } from './icon.js';

export interface CardProps extends React.HTMLAttributes<HTMLElement> { variant?: CardVariant; as?: 'article' | 'section' | 'div' | 'li'; }
/** A framed group of content about one thing. */
export function Card({ variant, as: Tag = 'article', className, ...rest }: CardProps) {
  return <Tag {...rest} className={cx(cardClass(variant), className)} />;
}
export interface CardMediaProps extends React.HTMLAttributes<HTMLDivElement> { pattern?: boolean; patternSize?: number; height?: number | string; }
export function CardMedia({ pattern, patternSize = 28, height, className, style, ...rest }: CardMediaProps) {
  return <div {...rest} aria-hidden={pattern || undefined} className={cx('nds-card__media', pattern && 'nds-pattern', className)}
    style={{ ...(pattern ? { ['--nds-pattern-size' as string]: patternSize + 'px' } : {}), height, ...style }} />;
}
export const CardBody = ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => <div {...rest} className={cx('nds-card__body', className)} />;
export const CardFooter = ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => <div {...rest} className={cx('nds-card__footer', className)} />;
/** The title link of an interactive card; it stretches over the whole card. */
export const CardLink = ({ className, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...rest} className={cx('nds-card__link', className)} />;

export const List = ({ className, ...rest }: React.HTMLAttributes<HTMLUListElement>) => <ul {...rest} className={cx('nds-list', className)} />;
export interface ListItemProps extends Omit<React.HTMLAttributes<HTMLLIElement>, 'title'> {
  title: React.ReactNode;
  sub?: React.ReactNode;
  /** A number in a box, or any node (an avatar, an icon). */
  lead?: React.ReactNode;
  /** Short metadata on the right, for example "2 min". */
  meta?: React.ReactNode;
  /** Trailing icon name, or any node (a switch). */
  trailing?: React.ReactNode;
  /** Make the whole row a link. */
  href?: string;
  /** Make the whole row a button. */
  onSelect?: () => void;
  current?: boolean;
}
/** One row: lead, two lines of text, metadata and a trailing control. Rows are at least 56px. */
export function ListItem({ title, sub, lead, meta, trailing, href, onSelect, current, className, ...rest }: ListItemProps) {
  const inner = <>
    {typeof lead === 'number' ? <span className="nds-list__lead nds-list__lead--num">{lead}</span> : lead}
    <span className="nds-list__text"><span className="nds-list__title">{title}</span>{sub && <span className="nds-list__sub">{sub}</span>}</span>
    {meta && <span className="nds-caption nds-text-muted">{meta}</span>}
    {typeof trailing === 'string' ? <Icon name={trailing} className={trailing === 'lock' ? 'nds-text-muted' : undefined} /> : trailing}
  </>;
  return (
    <li {...rest} className={cx('nds-list__item', className)}>
      {href != null ? <a href={href} className="nds-list__action" aria-current={current || undefined} onClick={onSelect}>{inner}</a>
        : onSelect ? <button type="button" className="nds-list__action" aria-current={current || undefined} onClick={onSelect}>{inner}</button> : inner}
    </li>
  );
}

export interface TableColumn<Row> { key: string; label: React.ReactNode; numeric?: boolean; sortable?: boolean; render?: (row: Row) => React.ReactNode; }
export interface TableSort { key: string; direction: 'ascending' | 'descending'; }
export interface TableProps<Row> extends Omit<React.TableHTMLAttributes<HTMLTableElement>, 'children'> {
  caption: React.ReactNode;
  columns: Array<TableColumn<Row>>;
  rows: Row[];
  /** Column whose cells are row headers. Defaults to the first. */
  rowHeader?: string;
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
  isSelected?: (row: Row, index: number) => boolean;
  rowKey?: (row: Row, index: number) => React.Key;
}
/** Compares records across the same attributes. Numbers align right in tabular figures. */
export function Table<Row extends Record<string, unknown>>({ caption, columns, rows, rowHeader, sort, onSortChange, isSelected, rowKey, className, ...rest }: TableProps<Row>) {
  const headKey = rowHeader ?? columns[0]?.key;
  const cell = (c: TableColumn<Row>, r: Row) => (c.render ? c.render(r) : (r[c.key] as React.ReactNode));
  return (
    <div className="nds-table-wrap">
      <table {...rest} className={cx('nds-table', className)}>
        <caption>{caption}</caption>
        <thead><tr>{columns.map((c) => {
          const dir = sort?.key === c.key ? sort.direction : undefined;
          return (
            <th key={c.key} scope="col" className={c.numeric ? 'is-num' : undefined} aria-sort={dir}>
              {c.sortable ? <button type="button" className="nds-table__sort" onClick={() => onSortChange?.({ key: c.key, direction: dir === 'ascending' ? 'descending' : 'ascending' })}>
                {c.label}{dir && <Icon name={dir === 'ascending' ? 'chevron-up' : 'chevron-down'} size="sm" />}</button> : c.label}
            </th>);
        })}</tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={rowKey ? rowKey(r, i) : i} aria-selected={isSelected?.(r, i) || undefined}>
            {columns.map((c) => c.key === headKey
              ? <th key={c.key} scope="row" className={c.numeric ? 'is-num' : undefined}>{cell(c, r)}</th>
              : <td key={c.key} className={c.numeric ? 'is-num' : undefined}>{cell(c, r)}</td>)}
          </tr>))}</tbody>
      </table>
    </div>
  );
}

export const Accordion = ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => <div {...rest} className={cx('nds-accordion', className)} />;
export interface AccordionItemProps extends Omit<React.DetailsHTMLAttributes<HTMLDetailsElement>, 'title'> { title: React.ReactNode; defaultOpen?: boolean; }
/** One section, built on details and summary: works without script and with find-in-page. */
export function AccordionItem({ title, defaultOpen, className, children, ...rest }: AccordionItemProps) {
  return (
    <details {...rest} open={rest.open ?? defaultOpen} className={cx('nds-accordion__item', className)}>
      <summary>{title}<Icon name="chevron-down" /></summary>
      <div className="nds-accordion__panel">{typeof children === 'string' ? <p>{children}</p> : children}</div>
    </details>
  );
}

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  /** Spot illustration name, for example "empty-stories". */
  illustration?: string;
  actions?: React.ReactNode;
  headingLevel?: 2 | 3 | 4;
}
/** Explains why a place is empty and what to do next. */
export function EmptyState({ title, illustration, actions, headingLevel = 3, className, children, ...rest }: EmptyStateProps) {
  const [art, setArt] = React.useState('');
  React.useEffect(() => setArt(illustration ? illustrationMarkup(illustration) : ''), [illustration]);
  const H = `h${headingLevel}` as 'h3';
  return (
    <div {...rest} className={cx('nds-empty', className)}>
      {illustration && <span className="nds-empty__art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />}
      <H className="nds-h3">{title}</H>
      {children && <p className="nds-body nds-text-muted">{children}</p>}
      {actions && <div className="nds-row" style={{ justifyContent: 'center' }}>{actions}</div>}
    </div>
  );
}
