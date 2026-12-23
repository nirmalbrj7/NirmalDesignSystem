import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType, type VNodeChild } from 'vue';
import { copyText, cx, dlClass, entryClass, galleryClass, pageSectionClass, wrapIndex } from '@nirmal/design-system-core';
import { iconNode, renderIcon, type IconLike } from './icon.js';
import { ndsId } from './util.js';

type Level = 1 | 2 | 3 | 4;

/* ---------------------------------------------------------------- page */

/** The first focusable thing on the page: jumps past the header to main#content. */
export const SkipLink = defineComponent({
  name: 'NdsSkipLink',
  props: { href: { type: String, default: '#content' } },
  setup(props, { slots }) { return () => <a href={props.href} class="nds-skip-link">{slots.default?.() ?? 'Skip to content'}</a>; },
});

/** The top of a content page. Slots: default (under the lede), actions, aside. */
export const PageHeader = defineComponent({
  name: 'NdsPageHeader',
  props: { overline: String, title: { type: String, required: true }, lede: String, asideLabel: String },
  setup(props, { slots }) {
    return () => (
      <header class="nds-page-header">
        <div class="nds-page-header__main">
          {props.overline && <p class="nds-overline nds-page-header__overline">{props.overline}</p>}
          <h1 class="nds-h1">{slots.title?.() ?? props.title}</h1>
          {(props.lede || slots.lede) && <div class="nds-page-header__lede">{slots.lede?.() ?? props.lede}</div>}
          {slots.default?.()}
          {slots.actions && <div class="nds-page-header__actions">{slots.actions()}</div>}
        </div>
        {slots.aside && <aside class="nds-page-header__aside" aria-label={props.asideLabel}>{slots.aside()}</aside>}
      </header>
    );
  },
});

/** A titled part of a page with the heading in its own column. */
export const PageSection = defineComponent({
  name: 'NdsPageSection',
  props: { title: { type: String, required: true }, note: String, level: { type: Number as PropType<Level>, default: 2 }, stacked: Boolean, id: String },
  setup(props, { slots }) {
    const auto = ndsId();
    return () => {
      const hid = props.id ? props.id + '-title' : auto;
      return (
        <section id={props.id} class={pageSectionClass(props.stacked)} aria-labelledby={hid}>
          <div class="nds-page-section__head">
            {h('h' + props.level, { id: hid, class: 'nds-h3' }, slots.title?.() ?? props.title)}
            {props.note && <p class="nds-page-section__note">{props.note}</p>}
          </div>
          <div class="nds-page-section__body">{slots.default?.()}</div>
        </section>
      );
    };
  },
});

/** Dated items in a column: jobs, awards, talks, a timeline. */
export const EntryList = defineComponent({
  name: 'NdsEntryList',
  props: { ordered: { type: Boolean, default: true } },
  setup(props, { slots }) { return () => h(props.ordered ? 'ol' : 'ul', { class: 'nds-entries' }, slots.default?.()); },
});
export const Entry = defineComponent({
  name: 'NdsEntry',
  props: { meta: String, title: String, sub: String, href: String, milestone: Boolean, level: { type: Number as PropType<Level>, default: 3 } },
  setup(props, { slots }) {
    return () => (
      <li class={entryClass(props.milestone)}>
        {props.meta && <p class="nds-entry__meta">{props.meta}</p>}
        <div class="nds-entry__body">
          {props.title && h('h' + props.level, { class: 'nds-entry__title' }, props.href ? <a href={props.href}>{props.title}</a> : props.title)}
          {props.sub && <p class="nds-entry__sub">{props.sub}</p>}
          {slots.default?.()}
        </div>
      </li>
    );
  },
});

export interface FooterLink { label: string; href: string; external?: boolean; onClick?: (e: MouseEvent) => void; }
export interface FooterColumn { label: string; links: FooterLink[]; }
const FooterCol = defineComponent({
  name: 'NdsFooterCol',
  props: { col: { type: Object as PropType<FooterColumn>, required: true } },
  setup(props) {
    const hid = ndsId();
    return () => (
      <nav class="nds-footer__col" aria-labelledby={hid}>
        <h2 class="nds-footer__heading" id={hid}>{props.col.label}</h2>
        <ul class="nds-footer__links">
          {props.col.links.map((l) => (
            <li key={l.href + l.label}>
              <a href={l.href} onClick={l.onClick} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {l.label}{l.external && iconNode('external', 'sm')}{l.external && <span class="nds-visually-hidden"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  },
});
/** The foot of every page. Slots: intro, base, default. */
export const SiteFooter = defineComponent({
  name: 'NdsSiteFooter',
  props: { columns: { type: Array as PropType<FooterColumn[]>, required: true } },
  setup(props, { slots }) {
    return () => (
      <footer class="nds-footer">
        <div class="nds-footer__inner">
          {slots.intro && <div class="nds-footer__intro">{slots.intro()}</div>}
          <div class="nds-footer__cols">{props.columns.map((c) => <FooterCol key={c.label} col={c} />)}</div>
          {slots.default?.()}
          {slots.base && <div class="nds-footer__base">{slots.base()}</div>}
        </div>
      </footer>
    );
  },
});

/* ---------------------------------------------------------------- content */

export interface DescriptionItem { term: string; value: string; note?: string; }
const row = (term: VNodeChild, value: VNodeChild, note?: VNodeChild) =>
  <div class="nds-dl__item"><dt>{term}</dt><dd>{value}</dd>{note != null && note !== '' && <dd class="nds-dl__note">{note}</dd>}</div>;
/** Named facts about one thing. Pass items, or DescriptionRow children. */
export const DescriptionList = defineComponent({
  name: 'NdsDescriptionList',
  props: { items: Array as PropType<DescriptionItem[]>, grid: Boolean },
  setup(props, { slots }) { return () => <dl class={dlClass(props.grid)}>{props.items?.map((it) => row(it.term, it.value, it.note))}{slots.default?.()}</dl>; },
});
export const DescriptionRow = defineComponent({
  name: 'NdsDescriptionRow',
  props: { term: { type: String, required: true }, note: String },
  setup(props, { slots }) { return () => row(props.term, slots.default?.(), props.note); },
});

/** How something was done, in order. Children are Steps. */
export const StepList = defineComponent({ name: 'NdsStepList', setup(_, { slots }) { return () => <ol class="nds-steplist">{slots.default?.()}</ol>; } });
export const Step = defineComponent({
  name: 'NdsStep',
  props: { title: { type: String, required: true }, level: { type: Number as PropType<Level>, default: 3 } },
  setup(props, { slots }) { return () => <li>{h('h' + props.level, { class: 'nds-steplist__title' }, props.title)}{slots.default?.()}</li>; },
});

/** A picture with its caption and credit. Slots: default (replaces the img), caption, credit. Emits zoom when zoomable. */
export const Figure = defineComponent({
  name: 'NdsFigure',
  props: { src: String, alt: { type: String, default: '' }, caption: String, credit: String, ratio: String, width: Number, height: Number, eager: Boolean, zoomable: Boolean, zoomLabel: String },
  emits: { zoom: () => true },
  setup(props, { slots, emit }) {
    return () => {
      const cap = slots.caption?.() ?? props.caption;
      const cred = slots.credit?.() ?? props.credit;
      return (
        <figure class="nds-figure" style={props.ratio ? { '--nds-figure-ratio': props.ratio } : undefined}>
          <div class="nds-figure__media">
            {slots.default?.() ?? <img src={props.src} alt={props.alt} width={props.width} height={props.height} loading={props.eager ? undefined : 'lazy'} decoding="async"
              onClick={props.zoomable ? () => emit('zoom') : undefined} style={props.zoomable ? { cursor: 'zoom-in' } : undefined} />}
            {props.zoomable && <button type="button" class="nds-figure__zoom" aria-label={props.zoomLabel ?? `View larger: ${props.alt}`} onClick={() => emit('zoom')}>{iconNode('expand')}</button>}
          </div>
          {(cap || cred) && <figcaption class="nds-figure__caption">{cap}{cred && <span class="nds-figure__credit">{cred}</span>}</figcaption>}
        </figure>
      );
    };
  },
});

/** A set of Figures in even columns, or a scrolling strip. */
export const Gallery = defineComponent({
  name: 'NdsGallery',
  props: { strip: Boolean, label: String, min: String, as: { type: String as PropType<'div' | 'ul'>, default: 'div' } },
  setup(props, { slots }) {
    return () => h(props.as, {
      class: galleryClass(props.strip),
      style: props.min ? { '--nds-gallery-min': props.min } : undefined,
      ...(props.strip ? { role: 'region', tabindex: 0, 'aria-label': props.label } : props.label ? { 'aria-label': props.label } : {}),
    }, slots.default?.());
  },
});

/** A video from another site that loads nothing until play is pressed. */
export const VideoEmbed = defineComponent({
  name: 'NdsVideoEmbed',
  props: { title: { type: String, required: true }, src: { type: String, required: true }, poster: String, meta: String },
  setup(props) {
    const playing = ref(false);
    return () => (
      <div class="nds-video">
        {playing.value
          ? <iframe src={props.src} title={props.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" />
          : <button type="button" class="nds-video__poster" aria-label={`Play: ${props.meta ? `${props.title} · ${props.meta}` : props.title}`} onClick={() => { playing.value = true; }}>
              {props.poster && <img src={props.poster} alt="" loading="lazy" decoding="async" />}
              <span class="nds-video__play">{iconNode('play')}</span>
              <span class="nds-video__title">{props.meta ? `${props.title} · ${props.meta}` : props.title}</span>
            </button>}
      </div>
    );
  },
});

/** Code or a citation to copy, with a copy button. Emits copy(ok). */
export const CodeBlock = defineComponent({
  name: 'NdsCodeBlock',
  props: { label: { type: String, required: true }, code: { type: String, required: true }, copyLabel: String, copiedLabel: { type: String, default: 'Copied' } },
  emits: { copy: (_ok: boolean) => true },
  setup(props, { emit }) {
    const copied = ref(false);
    let timer: ReturnType<typeof setTimeout> | undefined;
    onBeforeUnmount(() => clearTimeout(timer));
    const copy = async () => {
      const ok = await copyText(props.code); emit('copy', ok);
      if (!ok) return;
      copied.value = true; clearTimeout(timer); timer = setTimeout(() => { copied.value = false; }, 2000);
    };
    return () => (
      <div class="nds-codeblock">
        <div class="nds-codeblock__head">
          <span class="nds-codeblock__label">{props.label}</span>
          <button type="button" class={cx('nds-codeblock__copy', copied.value && 'is-copied')} onClick={copy}>{iconNode(copied.value ? 'check' : 'copy', 'sm')}{copied.value ? props.copiedLabel : (props.copyLabel ?? `Copy ${props.label}`)}</button>
        </div>
        <pre tabindex={0}><code>{props.code}</code></pre>
        <span class="nds-visually-hidden" role="status">{copied.value ? props.copiedLabel : ''}</span>
      </div>
    );
  },
});

/** A key to press. */
export const Kbd = defineComponent({ name: 'NdsKbd', setup(_, { slots }) { return () => <kbd class="nds-kbd">{slots.default?.()}</kbd>; } });

/* ---------------------------------------------------------------- overlays */

function useNativeModal(props: { open: boolean }, emit: (e: 'update:open', v: boolean) => void) {
  const el = ref<HTMLDialogElement | null>(null);
  let back: Element | null = null;
  let prevOverflow = '';
  const sync = () => {
    const d = el.value; if (!d) return;
    if (props.open && !d.open) { back = document.activeElement; d.showModal?.(); prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; }
    if (!props.open && d.open) d.close();
  };
  onMounted(() => {
    sync();
    el.value?.addEventListener('close', () => { document.documentElement.style.overflow = prevOverflow; emit('update:open', false); (back as HTMLElement | null)?.focus?.(); });
  });
  watch(() => props.open, sync);
  return { el, close: () => el.value?.close() };
}

export interface LightboxItem { src: string; alt: string; thumb?: string; title?: string; caption?: string; credit?: string; }
/** One picture of a set as large as the screen allows. v-model:open and v-model:index. Arrow keys move, Z zooms, Escape closes. */
export const Lightbox = defineComponent({
  name: 'NdsLightbox',
  props: { open: { type: Boolean, required: true }, items: { type: Array as PropType<LightboxItem[]>, required: true }, index: { type: Number, default: 0 }, closeLabel: { type: String, default: 'Close' } },
  emits: { 'update:open': (_v: boolean) => true, 'update:index': (_i: number) => true },
  setup(props, { emit }) {
    const m = useNativeModal(props, emit);
    const zoomed = ref(false);
    const n = computed(() => props.items.length);
    const at = computed(() => wrapIndex(props.index, n.value));
    const go = (i: number) => { zoomed.value = false; emit('update:index', wrapIndex(i, n.value)); };
    watch(() => props.open, (o) => { if (!o) zoomed.value = false; });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && n.value > 1) { e.preventDefault(); go(props.index + 1); }
      else if (e.key === 'ArrowLeft' && n.value > 1) { e.preventDefault(); go(props.index - 1); }
      else if (e.key.toLowerCase() === 'z' && !e.metaKey && !e.ctrlKey) zoomed.value = !zoomed.value;
    };
    return () => {
      const item = props.items[at.value];
      return (
        <dialog ref={m.el} class="nds-lightbox" aria-label={item?.alt || 'Picture'} onKeydown={onKey}>
          <div class="nds-lightbox__bar">
            <p class="nds-lightbox__title">{item?.title}</p>
            {n.value > 1 && <span class="nds-lightbox__count">{at.value + 1} of {n.value}</span>}
            <button type="button" class="nds-lightbox__btn" aria-label={zoomed.value ? 'Fit to screen' : 'Zoom to full size'} aria-pressed={zoomed.value} onClick={() => { zoomed.value = !zoomed.value; }}>{iconNode(zoomed.value ? 'collapse' : 'expand')}</button>
            <button type="button" class="nds-lightbox__btn" aria-label={props.closeLabel} onClick={m.close}>{iconNode('close')}</button>
          </div>
          <div class={cx('nds-lightbox__stage', zoomed.value && 'is-zoomed')} onClick={(e: MouseEvent) => { if (e.target === e.currentTarget) m.close(); }}>
            {props.open && item ? <img key={item.src} src={item.src} alt={item.alt} onClick={() => { zoomed.value = !zoomed.value; }} style={{ cursor: zoomed.value ? 'zoom-out' : 'zoom-in' }} /> : null}
            {n.value > 1 && [
              <button type="button" class="nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--prev" aria-label="Previous picture" onClick={() => go(props.index - 1)}>{iconNode('chevron-left')}</button>,
              <button type="button" class="nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--next" aria-label="Next picture" onClick={() => go(props.index + 1)}>{iconNode('chevron-right')}</button>,
            ]}
          </div>
          <div class="nds-lightbox__foot">
            {item?.caption && <p class="nds-lightbox__caption">{item.caption}</p>}
            {item?.credit && <p class="nds-lightbox__credit">{item.credit}</p>}
            {n.value > 1 && <div class="nds-lightbox__thumbs">
              {props.items.map((it, i) => <button key={it.src + i} type="button" aria-label={`Show picture ${i + 1}`} aria-current={i === at.value || undefined} onClick={() => go(i)}>{props.open ? <img src={it.thumb ?? it.src} alt="" loading="lazy" /> : null}</button>)}
            </div>}
          </div>
        </dialog>
      );
    };
  },
});

export interface CommandItem { id: string; title: string; sub?: string; icon?: IconLike; href?: string; }
export interface CommandGroup { label: string; items: CommandItem[]; }
/** Search everything from one box and jump to a result with the keyboard. v-model:open and v-model:query; emits select(item). */
export const CommandPalette = defineComponent({
  name: 'NdsCommandPalette',
  props: {
    open: { type: Boolean, required: true }, label: { type: String, default: 'Search' }, inputLabel: { type: String, default: 'Search' }, placeholder: String,
    query: { type: String, default: '' }, groups: { type: Array as PropType<CommandGroup[]>, required: true },
    emptyText: { type: String, default: 'Nothing matches that search.' }, hints: { type: Boolean, default: true },
  },
  emits: { 'update:open': (_v: boolean) => true, 'update:query': (_q: string) => true, select: (_i: CommandItem) => true },
  setup(props, { emit }) {
    const m = useNativeModal(props, emit);
    const base = ndsId();
    const active = ref(0);
    const flat = computed(() => props.groups.flatMap((g) => g.items));
    watch(() => [props.query, flat.value.length], () => { active.value = 0; });
    const cur = computed(() => (flat.value.length ? wrapIndex(active.value, flat.value.length) : -1));
    const optId = (i: number) => `${base}-o${i}`;
    watch(cur, (c) => { if (c >= 0) document.getElementById(optId(c))?.scrollIntoView?.({ block: 'nearest' }); }, { flush: 'post' });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); active.value = cur.value + 1; }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active.value = cur.value - 1; }
      else if (e.key === 'Enter' && cur.value >= 0) { e.preventDefault(); emit('select', flat.value[cur.value]); }
    };
    return () => {
      let k = -1;
      return (
        <dialog ref={m.el} class="nds-command" aria-label={props.label} onClick={(e: MouseEvent) => { if (e.target === e.currentTarget) m.close(); }}>
          <div class="nds-command__field">
            {iconNode('search')}
            <input type="text" role="combobox" aria-label={props.inputLabel} aria-expanded={flat.value.length > 0} aria-controls={`${base}-list`} aria-autocomplete="list"
              aria-activedescendant={cur.value >= 0 ? optId(cur.value) : undefined} value={props.query} placeholder={props.placeholder} autocomplete="off" spellcheck={false}
              onInput={(e: Event) => emit('update:query', (e.target as HTMLInputElement).value)} onKeydown={onKey} />
            <kbd class="nds-kbd" aria-hidden="true">Esc</kbd>
          </div>
          <div class="nds-command__list" id={`${base}-list`} role="listbox" aria-label="Results">
            {props.groups.map((g, gi) => g.items.length > 0 && (
              <div key={g.label} role="group" aria-labelledby={`${base}-g${gi}`}>
                <p class="nds-command__group" id={`${base}-g${gi}`}>{g.label}</p>
                {g.items.map((it) => { k += 1; const i = k; return (
                  <div key={it.id} id={optId(i)} role="option" aria-selected={i === cur.value} class="nds-command__option" onMousemove={() => { if (i !== cur.value) active.value = i; }} onClick={() => emit('select', it)}>
                    {renderIcon(it.icon ?? 'file')}
                    <span class="nds-command__text"><span class="nds-command__title">{it.title}</span>{it.sub && <span class="nds-command__sub">{it.sub}</span>}</span>
                    {iconNode('arrow-right', undefined, 'nds-command__go')}
                  </div>
                ); })}
              </div>
            ))}
          </div>
          {flat.value.length === 0 && <p class="nds-command__empty" role="status">{props.emptyText}</p>}
          {props.hints && <div class="nds-command__foot" aria-hidden="true"><span><kbd class="nds-kbd">↑</kbd> <kbd class="nds-kbd">↓</kbd> move</span><span><kbd class="nds-kbd">Enter</kbd> open</span><span><kbd class="nds-kbd">Esc</kbd> close</span></div>}
        </dialog>
      );
    };
  },
});
