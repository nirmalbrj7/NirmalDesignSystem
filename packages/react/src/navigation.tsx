'use client';
import * as React from 'react';
import { cx, pageItems, rovingIndex } from '@nirmal/design-system-core';
import { Icon, renderIcon, type IconLike } from './icon.js';
import { Logo } from './brand.js';

export interface NavLink { label: string; href: string; current?: boolean; icon?: IconLike; badge?: React.ReactNode; primary?: boolean; onClick?: (e: React.MouseEvent) => void; }

export interface NavBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Left slot: a NavBarBrand or a back button. */
  start?: React.ReactNode;
  title?: React.ReactNode;
  links?: NavLink[];
  /** Up to three actions on the right. */
  actions?: React.ReactNode;
  /** Glass material, for bars over scrolling content or maps. */
  glass?: boolean;
  navLabel?: string;
}
/** The top app bar. */
export function NavBar({ start, title, links, actions, glass, navLabel = 'Main', className, ...rest }: NavBarProps) {
  return (
    <header {...rest} className={cx('nds-navbar', glass && 'nds-navbar--glass', className)}>
      {start}
      {title && <span className="nds-navbar__title">{title}</span>}
      {links && <nav className="nds-navbar__nav" aria-label={navLabel}>{links.map((l) => <a key={l.href + l.label} href={l.href} aria-current={l.current ? 'page' : undefined} onClick={l.onClick}>{l.label}</a>)}</nav>}
      {actions && <div className="nds-navbar__actions">{actions}</div>}
    </header>
  );
}
/** The logo lockup as a home link, for NavBar's start slot. */
export function NavBarBrand({ href = '/', label = 'Nirmal home', size = 32 }: { href?: string; label?: string; size?: number }) {
  return <a href={href} className="nds-logo" style={{ ['--nds-logo-size' as string]: size + 'px' }} aria-label={label}><Logo size={size} aria-hidden="true" /><span className="nds-logo__word">Nirmal</span></a>;
}

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  label: string;
  groups: Array<{ label?: string; items: NavLink[] }>;
  /** The 72px icon rail. Labels become aria-labels. */
  rail?: boolean;
}
/** Side navigation for five or more destinations. */
export function Sidebar({ label, groups, rail, className, ...rest }: SidebarProps) {
  return (
    <nav {...rest} className={cx('nds-sidebar', rail && 'nds-sidebar--rail', className)} aria-label={label}>
      {groups.map((g, gi) => <React.Fragment key={gi}>
        {g.label && !rail && <p className="nds-sidebar__group">{g.label}</p>}
        {g.items.map((it) => (
          <a key={it.href + it.label} href={it.href} aria-current={it.current ? 'page' : undefined} aria-label={rail ? it.label : undefined} onClick={it.onClick}>
            {renderIcon(it.icon)}{!rail && it.label}{!rail && it.badge != null && <span className="nds-badge nds-badge--primary">{it.badge}</span>}
          </a>))}
      </React.Fragment>)}
    </nav>
  );
}

export interface BottomNavProps extends React.HTMLAttributes<HTMLElement> { label?: string; items: NavLink[]; }
/** Three to five destinations on phones, always icon and label. */
export function BottomNav({ label = 'Main', items, className, ...rest }: BottomNavProps) {
  return (
    <nav {...rest} className={cx('nds-bottomnav', className)} aria-label={label}>
      {items.map((it) => <a key={it.href + it.label} href={it.href} className={it.primary ? 'nds-bottomnav__primary' : undefined} aria-current={it.current ? 'page' : undefined} onClick={it.onClick}>{renderIcon(it.icon)}<span>{it.label}</span></a>)}
    </nav>
  );
}

export interface TabItem { id: string; label: React.ReactNode; badge?: React.ReactNode; content: React.ReactNode; }
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  label: string;
  tabs: TabItem[];
  value?: string; defaultValue?: string;
  onChange?: (id: string) => void;
}
/** Related views of one object. Arrow keys move between tabs; Home and End jump. */
export function Tabs({ label, tabs, value, defaultValue, onChange, className, ...rest }: TabsProps) {
  const base = 'nds' + React.useId().replace(/:/g, '');
  const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.id);
  const current = value ?? inner;
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const select = (id: string, focus?: number) => { setInner(id); onChange?.(id); if (focus != null) refs.current[focus]?.focus(); };
  return (
    <div {...rest} className={cx('nds-tabs', className)}>
      <div className="nds-tabs__list" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`${base}-t-${t.id}`} aria-controls={`${base}-p-${t.id}`}
            aria-selected={current === t.id} tabIndex={current === t.id ? 0 : -1} onClick={() => select(t.id)}
            onKeyDown={(e) => { const j = rovingIndex(e.key, i, tabs.length, { vertical: false, homeEnd: true }); if (j != null) { e.preventDefault(); select(tabs[j].id, j); } }}>
            {t.label}{t.badge != null && <> <span className="nds-badge">{t.badge}</span></>}
          </button>))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} className="nds-tabs__panel" role="tabpanel" id={`${base}-p-${t.id}`} aria-labelledby={`${base}-t-${t.id}`} hidden={current !== t.id} tabIndex={0}>
          {typeof t.content === 'string' ? <p className="nds-body">{t.content}</p> : t.content}
        </div>))}
    </div>
  );
}

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> { items: Array<{ label: string; href?: string }>; label?: string; }
/** Where a page sits. The last item is the current page and is not a link. */
export function Breadcrumbs({ items, label = 'Breadcrumb', className, ...rest }: BreadcrumbsProps) {
  return (
    <nav {...rest} className={cx('nds-breadcrumbs', className)} aria-label={label}>
      <ol>{items.map((it, i) => i === items.length - 1
        ? <li key={i} aria-current="page">{it.label}</li>
        : <li key={i}><a href={it.href}>{it.label}</a></li>)}</ol>
    </nav>
  );
}

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  page: number;
  count: number;
  onChange?: (page: number) => void;
  /** Real addresses for each page; links still work without script. */
  hrefFor?: (page: number) => string;
  label?: string;
}
/** Page links with the first, last, current and neighbouring pages. */
export function Pagination({ page, count, onChange, hrefFor = (p) => `?page=${p}`, label = 'Results pages', className, ...rest }: PaginationProps) {
  const go = (p: number) => (e: React.MouseEvent) => { if (onChange) { e.preventDefault(); onChange(p); } };
  const edge = (p: number, lbl: string, icon: string, off: boolean) => off
    ? <a className="nds-icon-btn" aria-label={lbl} aria-disabled="true" role="link"><Icon name={icon} /></a>
    : <a href={hrefFor(p)} className="nds-icon-btn" aria-label={lbl} onClick={go(p)}><Icon name={icon} /></a>;
  return (
    <nav {...rest} className={cx('nds-pagination', className)} aria-label={label}>
      {edge(page - 1, 'Previous page', 'chevron-left', page <= 1)}
      {pageItems(page, count).map((p, i) => p === 'gap' ? <span key={'g' + i} aria-hidden="true">…</span>
        : <a key={p} href={hrefFor(p)} aria-current={p === page ? 'page' : undefined} onClick={go(p)}>{p}</a>)}
      {edge(page + 1, 'Next page', 'chevron-right', page >= count)}
    </nav>
  );
}

export interface StepperProps extends React.OlHTMLAttributes<HTMLOListElement> { label: string; steps: string[]; /** Index of the current step, from 0. */ current: number; }
/** Progress through a fixed sequence: done, current and upcoming steps. */
export function Stepper({ label, steps, current, className, ...rest }: StepperProps) {
  return (
    <ol {...rest} className={cx('nds-stepper', className)} aria-label={label}>
      {steps.map((s, i) => (
        <li key={i} className={i < current ? 'is-done' : undefined} aria-current={i === current ? 'step' : undefined}>
          <span className="nds-stepper__dot">{i < current ? <Icon name="check" size="sm" /> : i + 1}</span>
          <span className="nds-stepper__label">{s}{i < current && <span className="nds-visually-hidden">, done</span>}</span>
        </li>))}
    </ol>
  );
}
