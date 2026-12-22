'use client';
import * as React from 'react';
import { copyText, cx, dlClass, entryClass, galleryClass, pageSectionClass, wrapIndex } from '@nirmal/design-system-core';
import { Icon, renderIcon, type IconLike } from './icon.js';

type Level = 1 | 2 | 3 | 4;
const Heading = ({ level, ...rest }: { level: Level } & React.HTMLAttributes<HTMLHeadingElement>) => React.createElement('h' + level, rest);
const useNdsId = (given?: string) => { const auto = 'nds' + React.useId().replace(/:/g, ''); return given || auto; };

/* ---------------------------------------------------------------- page */

export interface SkipLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {}
/** The first focusable thing on the page: jumps past the header to main#content. */
export function SkipLink({ href = '#content', className, children = 'Skip to content', ...rest }: SkipLinkProps) {
  return <a {...rest} href={href} className={cx('nds-skip-link', className)}>{children}</a>;
}

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  overline?: React.ReactNode;
  /** The page's only h1. */
  title: React.ReactNode;
  /** One or two lines that say what is on the page. */
  lede?: React.ReactNode;
  /** Up to two Buttons. */
  actions?: React.ReactNode;
  /** A portrait, a status or key facts; sits beside the title from the lg breakpoint. */
  aside?: React.ReactNode;
  asideLabel?: string;
}
/** The top of a content page. Extra children go under the lede. */
export function PageHeader({ overline, title, lede, actions, aside, asideLabel, className, children, ...rest }: PageHeaderProps) {
  return (
    <header {...rest} className={cx('nds-page-header', className)}>
      <div className="nds-page-header__main">
        {overline != null && <p className="nds-overline nds-page-header__overline">{overline}</p>}
        <h1 className="nds-h1">{title}</h1>
        {lede != null && <div className="nds-page-header__lede">{lede}</div>}
        {children}
        {actions != null && <div className="nds-page-header__actions">{actions}</div>}
      </div>
      {aside != null && <aside className="nds-page-header__aside" aria-label={asideLabel}>{aside}</aside>}
    </header>
  );
}

export interface PageSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title: React.ReactNode;
  /** A short line under the heading: a term, a count, a date. */
  note?: React.ReactNode;
  /** Heading level, 2 by default. */
  level?: Level;
  /** Keep the heading above the content at every width. */
  stacked?: boolean;
}
/** A titled part of a page with the heading in its own column. */
export function PageSection({ title, note, level = 2, stacked, id, className, children, ...rest }: PageSectionProps) {
  const hid = useNdsId(id ? id + '-title' : undefined);
  return (
    <section {...rest} id={id} className={cx(pageSectionClass(stacked), className)} aria-labelledby={hid}>
      <div className="nds-page-section__head">
        <Heading level={level} id={hid} className="nds-h3">{title}</Heading>
        {note != null && <p className="nds-page-section__note">{note}</p>}
      </div>
      <div className="nds-page-section__body">{children}</div>
    </section>
  );
}

export interface EntryListProps extends React.HTMLAttributes<HTMLOListElement> { ordered?: boolean; }
/** Dated items in a column: jobs, awards, talks, a timeline. */
export function EntryList({ ordered = true, className, ...rest }: EntryListProps) {
  return React.createElement(ordered ? 'ol' : 'ul', { ...rest, className: cx('nds-entries', className) });
}
export interface EntryProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** The date, range or place in the narrow column. */
  meta?: React.ReactNode;
  title?: React.ReactNode;
  sub?: React.ReactNode;
  /** Make the title a link. */
  href?: string;
  milestone?: boolean;
  level?: Level;
}
export function Entry({ meta, title, sub, href, milestone, level = 3, className, children, ...rest }: EntryProps) {
  return (
    <li {...rest} className={cx(entryClass(milestone), className)}>
      {meta != null && <p className="nds-entry__meta">{meta}</p>}
      <div className="nds-entry__body">
        {title != null && <Heading level={level} className="nds-entry__title">{href ? <a href={href}>{title}</a> : title}</Heading>}
        {sub != null && <p className="nds-entry__sub">{sub}</p>}
        {children}
      </div>
    </li>
  );
}

export interface FooterLink { label: string; href: string; external?: boolean; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void; }
export interface FooterColumn { label: string; links: FooterLink[]; }
export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
  intro?: React.ReactNode;
  columns: FooterColumn[];
  /** The base row: the year, the source. */
  base?: React.ReactNode;
}
function FooterCol({ col }: { col: FooterColumn }) {
  const hid = useNdsId();
  return (
    <nav className="nds-footer__col" aria-labelledby={hid}>
      <h2 className="nds-footer__heading" id={hid}>{col.label}</h2>
      <ul className="nds-footer__links">
        {col.links.map((l) => (
          <li key={l.href + l.label}>
            <a href={l.href} onClick={l.onClick} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {l.label}{l.external && <Icon name="external" size="sm" />}{l.external && <span className="nds-visually-hidden"> (opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
/** The foot of every page: a line about the site, columns of links and a base row. */
export function SiteFooter({ intro, columns, base, className, children, ...rest }: SiteFooterProps) {
  return (
    <footer {...rest} className={cx('nds-footer', className)}>
      <div className="nds-footer__inner">
        {intro != null && <div className="nds-footer__intro">{intro}</div>}
        <div className="nds-footer__cols">{columns.map((c) => <FooterCol key={c.label} col={c} />)}</div>
        {children}
        {base != null && <div className="nds-footer__base">{base}</div>}
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------- content */

export interface DescriptionItem { term: React.ReactNode; value: React.ReactNode; note?: React.ReactNode; }
export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  items?: DescriptionItem[];
  /** Tiles with the value large. */
  grid?: boolean;
}
/** Named facts about one thing. Pass items, or DescriptionItem children. */
export function DescriptionList({ items, grid, className, children, ...rest }: DescriptionListProps) {
  return (
    <dl {...rest} className={cx(dlClass(grid), className)}>
      {items?.map((it, i) => <DescriptionRow key={i} term={it.term} note={it.note}>{it.value}</DescriptionRow>)}
      {children}
    </dl>
  );
}
export function DescriptionRow({ term, note, children }: { term: React.ReactNode; note?: React.ReactNode; children?: React.ReactNode }) {
  return <div className="nds-dl__item"><dt>{term}</dt><dd>{children}</dd>{note != null && <dd className="nds-dl__note">{note}</dd>}</div>;
}

/** How something was done, in order. Children are Steps. */
export function StepList({ className, ...rest }: React.OlHTMLAttributes<HTMLOListElement>) {
  return <ol {...rest} className={cx('nds-steplist', className)} />;
}
export function Step({ title, level = 3, children, ...rest }: Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> & { title: React.ReactNode; level?: Level }) {
  return <li {...rest}><Heading level={level} className="nds-steplist__title">{title}</Heading>{children}</li>;
}

export interface FigureProps extends React.HTMLAttributes<HTMLElement> {
  src?: string;
  /** What the picture shows. Required with src. */
  alt?: string;
  caption?: React.ReactNode;
  /** Who made it and under what licence. */
  credit?: React.ReactNode;
  /** A fixed crop, for example "4 / 3". */
  ratio?: string;
  width?: number;
  height?: number;
  /** Load straight away (above the fold) instead of lazily. */
  eager?: boolean;
  /** Shows the zoom button; open a Lightbox here. */
  onZoom?: () => void;
  zoomLabel?: string;
}
/** A picture with its caption and credit. Children replace the img. */
export function Figure({ src, alt = '', caption, credit, ratio, width, height, eager, onZoom, zoomLabel, className, style, children, ...rest }: FigureProps) {
  return (
    <figure {...rest} className={cx('nds-figure', className)} style={ratio ? { ['--nds-figure-ratio' as string]: ratio, ...style } : style}>
      <div className="nds-figure__media">
        {children ?? <img src={src} alt={alt} width={width} height={height} loading={eager ? undefined : 'lazy'} decoding="async" onClick={onZoom} style={onZoom ? { cursor: 'zoom-in' } : undefined} />}
        {onZoom && <button type="button" className="nds-figure__zoom" aria-label={zoomLabel ?? `View larger: ${alt}`} onClick={onZoom}><Icon name="expand" /></button>}
      </div>
      {(caption != null || credit != null) && <figcaption className="nds-figure__caption">{caption}{credit != null && <span className="nds-figure__credit">{credit}</span>}</figcaption>}
    </figure>
  );
}

export interface GalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** A sideways-scrolling row. Needs a label. */
  strip?: boolean;
  label?: string;
  /** The narrowest column, for example "12rem". */
  min?: string;
  as?: 'div' | 'ul';
}
/** A set of Figures in even columns, or a scrolling strip. */
export function Gallery({ strip, label, min, as = 'div', className, style, ...rest }: GalleryProps) {
  return React.createElement(as, {
    ...rest,
    className: cx(galleryClass(strip), className),
    style: min ? { ['--nds-gallery-min' as string]: min, ...style } : style,
    ...(strip ? { role: 'region', tabIndex: 0, 'aria-label': label } : label ? { 'aria-label': label } : {}),
  });
}

export interface VideoEmbedProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The video's title; also names the player. */
  title: string;
  /** The player address, loaded only after play is pressed. */
  src: string;
  poster?: string;
  /** A short note after the title, such as the length. */
  meta?: string;
}
/** A video from another site that loads nothing until play is pressed. */
export function VideoEmbed({ title, src, poster, meta, className, ...rest }: VideoEmbedProps) {
  const [playing, setPlaying] = React.useState(false);
  return (
    <div {...rest} className={cx('nds-video', className)}>
      {playing
        ? <iframe src={src} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <button type="button" className="nds-video__poster" aria-label={`Play: ${meta ? `${title} · ${meta}` : title}`} onClick={() => setPlaying(true)}>
            {poster && <img src={poster} alt="" loading="lazy" decoding="async" />}
            <span className="nds-video__play"><Icon name="play" /></span>
            <span className="nds-video__title">{meta ? `${title} · ${meta}` : title}</span>
          </button>}
    </div>
  );
}

export interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What the code is: "BibTeX", "Install". */
  label: string;
  code: string;
  copyLabel?: string;
  copiedLabel?: string;
  onCopied?: (ok: boolean) => void;
}
/** Code or a citation to copy, with a copy button. */
export function CodeBlock({ label, code, copyLabel, copiedLabel = 'Copied', onCopied, className, ...rest }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    const ok = await copyText(code);
    onCopied?.(ok);
    if (!ok) return;
    setCopied(true); clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div {...rest} className={cx('nds-codeblock', className)}>
      <div className="nds-codeblock__head">
        <span className="nds-codeblock__label">{label}</span>
        <button type="button" className={cx('nds-codeblock__copy', copied && 'is-copied')} onClick={copy}><Icon name={copied ? 'check' : 'copy'} size="sm" />{copied ? copiedLabel : (copyLabel ?? `Copy ${label}`)}</button>
      </div>
      <pre tabIndex={0}><code>{code}</code></pre>
      <span className="nds-visually-hidden" role="status">{copied ? copiedLabel : ''}</span>
    </div>
  );
}

/** A key to press. */
export function Kbd({ className, ...rest }: React.HTMLAttributes<HTMLElement>) {
  return <kbd {...rest} className={cx('nds-kbd', className)} />;
}

/* ---------------------------------------------------------------- overlays */

function useNativeModal(open: boolean, onClose: () => void) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const back = React.useRef<Element | null>(null);
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;
  React.useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { back.current = document.activeElement; d.showModal?.(); }
    if (!open && d.open) d.close();
  }, [open]);
  React.useEffect(() => {
    const d = ref.current; if (!d) return;
    const onC = () => { closeRef.current(); (back.current as HTMLElement | null)?.focus?.(); };
    d.addEventListener('close', onC);
    return () => d.removeEventListener('close', onC);
  }, []);
  React.useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const root = document.documentElement; const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => { root.style.overflow = prev; };
  }, [open]);
  return ref;
}

export interface LightboxItem { src: string; alt: string; thumb?: string; title?: React.ReactNode; caption?: React.ReactNode; credit?: React.ReactNode; }
export interface LightboxProps extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'open'> {
  open: boolean;
  onClose: () => void;
  items: LightboxItem[];
  index: number;
  onIndexChange: (i: number) => void;
  closeLabel?: string;
}
/** One picture of a set as large as the screen allows. Arrow keys move, Z zooms, Escape closes. */
export function Lightbox({ open, onClose, items, index, onIndexChange, closeLabel = 'Close', className, ...rest }: LightboxProps) {
  const ref = useNativeModal(open, onClose);
  const [zoomed, setZoomed] = React.useState(false);
  const n = items.length;
  const item = items[wrapIndex(index, n)];
  const go = (i: number) => { setZoomed(false); onIndexChange(wrapIndex(i, n)); };
  React.useEffect(() => { if (!open) setZoomed(false); }, [open]);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === 'ArrowRight' && n > 1) { e.preventDefault(); go(index + 1); }
    else if (e.key === 'ArrowLeft' && n > 1) { e.preventDefault(); go(index - 1); }
    else if (e.key.toLowerCase() === 'z' && !e.metaKey && !e.ctrlKey) setZoomed((z) => !z);
  };
  return (
    <dialog {...rest} ref={ref} className={cx('nds-lightbox', className)} aria-label={item?.alt || 'Picture'} onKeyDown={onKey}>
      <div className="nds-lightbox__bar">
        <p className="nds-lightbox__title">{item?.title}</p>
        {n > 1 && <span className="nds-lightbox__count">{wrapIndex(index, n) + 1} of {n}</span>}
        <button type="button" className="nds-lightbox__btn" aria-label={zoomed ? 'Fit to screen' : 'Zoom to full size'} aria-pressed={zoomed} onClick={() => setZoomed((z) => !z)}><Icon name={zoomed ? 'collapse' : 'expand'} /></button>
        <button type="button" className="nds-lightbox__btn" aria-label={closeLabel} onClick={() => ref.current?.close()}><Icon name="close" /></button>
      </div>
      <div className={cx('nds-lightbox__stage', zoomed && 'is-zoomed')} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}>
        {open && item && <img key={item.src} src={item.src} alt={item.alt} onClick={() => setZoomed((z) => !z)} style={{ cursor: zoomed ? 'zoom-out' : 'zoom-in' }} />}
        {n > 1 && <>
          <button type="button" className="nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--prev" aria-label="Previous picture" onClick={() => go(index - 1)}><Icon name="chevron-left" /></button>
          <button type="button" className="nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--next" aria-label="Next picture" onClick={() => go(index + 1)}><Icon name="chevron-right" /></button>
        </>}
      </div>
      <div className="nds-lightbox__foot">
        {item?.caption != null && <p className="nds-lightbox__caption">{item.caption}</p>}
        {item?.credit != null && <p className="nds-lightbox__credit">{item.credit}</p>}
        {n > 1 && <div className="nds-lightbox__thumbs">
          {items.map((it, i) => <button key={it.src + i} type="button" aria-label={`Show picture ${i + 1}`} aria-current={i === wrapIndex(index, n) || undefined} onClick={() => go(i)}>{open && <img src={it.thumb ?? it.src} alt="" loading="lazy" />}</button>)}
        </div>}
      </div>
    </dialog>
  );
}

export interface CommandItem { id: string; title: string; sub?: string; icon?: IconLike; href?: string; }
export interface CommandGroup { label: string; items: CommandItem[]; }
export interface CommandPaletteProps extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'onSelect'> {
  open: boolean;
  onClose: () => void;
  /** Names the dialog. */
  label?: string;
  inputLabel?: string;
  placeholder?: string;
  query: string;
  onQueryChange: (q: string) => void;
  /** Already filtered for the query. */
  groups: CommandGroup[];
  onSelect: (item: CommandItem) => void;
  emptyText?: React.ReactNode;
  /** Show the key hints along the bottom. */
  hints?: boolean;
}
/** Search everything from one box and jump to a result with the keyboard. */
export function CommandPalette({ open, onClose, label = 'Search', inputLabel = 'Search', placeholder, query, onQueryChange, groups, onSelect, emptyText = 'Nothing matches that search.', hints = true, className, ...rest }: CommandPaletteProps) {
  const ref = useNativeModal(open, onClose);
  const base = useNdsId();
  const flat = groups.flatMap((g) => g.items);
  const [active, setActive] = React.useState(0);
  React.useEffect(() => { setActive(0); }, [query, flat.length]);
  const cur = flat.length ? wrapIndex(active, flat.length) : -1;
  const optId = (i: number) => `${base}-o${i}`;
  React.useEffect(() => { if (cur >= 0 && open) document.getElementById(optId(cur))?.scrollIntoView?.({ block: 'nearest' }); }, [cur, open]); // eslint-disable-line react-hooks/exhaustive-deps
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(cur + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(cur - 1); }
    else if (e.key === 'Enter' && cur >= 0) { e.preventDefault(); onSelect(flat[cur]); }
  };
  let k = -1;
  return (
    <dialog {...rest} ref={ref} className={cx('nds-command', className)} aria-label={label} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}>
      <div className="nds-command__field">
        <Icon name="search" />
        <input type="text" role="combobox" aria-label={inputLabel} aria-expanded={flat.length > 0} aria-controls={`${base}-list`} aria-autocomplete="list"
          aria-activedescendant={cur >= 0 ? optId(cur) : undefined} value={query} placeholder={placeholder} autoComplete="off" spellCheck={false}
          onChange={(e) => onQueryChange(e.target.value)} onKeyDown={onKey} />
        <kbd className="nds-kbd" aria-hidden="true">Esc</kbd>
      </div>
      <div className="nds-command__list" id={`${base}-list`} role="listbox" aria-label="Results">
        {groups.map((g, gi) => g.items.length > 0 && (
          <div key={g.label} role="group" aria-labelledby={`${base}-g${gi}`}>
            <p className="nds-command__group" id={`${base}-g${gi}`}>{g.label}</p>
            {g.items.map((it) => { k += 1; const i = k; return (
              <div key={it.id} id={optId(i)} role="option" aria-selected={i === cur} className="nds-command__option" onMouseMove={() => i !== cur && setActive(i)} onClick={() => onSelect(it)}>
                {renderIcon(it.icon ?? 'file')}
                <span className="nds-command__text"><span className="nds-command__title">{it.title}</span>{it.sub && <span className="nds-command__sub">{it.sub}</span>}</span>
                <Icon name="arrow-right" className="nds-command__go" />
              </div>
            ); })}
          </div>
        ))}
      </div>
      {flat.length === 0 && <p className="nds-command__empty" role="status">{emptyText}</p>}
      {hints && <div className="nds-command__foot" aria-hidden="true"><span><kbd className="nds-kbd">↑</kbd> <kbd className="nds-kbd">↓</kbd> move</span><span><kbd className="nds-kbd">Enter</kbd> open</span><span><kbd className="nds-kbd">Esc</kbd> close</span></div>}
    </dialog>
  );
}
