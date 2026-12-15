import { defineComponent, Fragment, type PropType } from 'vue';
import { cx, pageItems, rovingIndex } from '@nirmal/design-system-core';
import { iconNode, renderIcon, type IconLike } from './icon.js';
import { Logo } from './brand.js';
import { ndsId, useModel } from './util.js';

export interface NavLink { label: string; href: string; current?: boolean; icon?: IconLike; badge?: string | number; primary?: boolean }

/** The top app bar. Slots: start (a NavBarBrand or a back button), actions. */
export const NavBar = defineComponent({
  name: 'NdsNavBar',
  props: { title: String, links: Array as PropType<NavLink[]>, glass: Boolean, navLabel: { type: String, default: 'Main' } },
  emits: { navigate: (_l: NavLink, _e: MouseEvent) => true },
  setup(props, { slots, emit }) {
    return () => (
      <header class={cx('nds-navbar', props.glass && 'nds-navbar--glass')}>
        {slots.start?.()}
        {props.title && <span class="nds-navbar__title">{props.title}</span>}
        {props.links && <nav class="nds-navbar__nav" aria-label={props.navLabel}>{props.links.map((l) =>
          <a key={l.href + l.label} href={l.href} aria-current={l.current ? 'page' : undefined} onClick={(e: MouseEvent) => emit('navigate', l, e)}>{l.label}</a>)}</nav>}
        {slots.actions && <div class="nds-navbar__actions">{slots.actions()}</div>}
      </header>
    );
  },
});

/** The logo lockup as a home link, for NavBar's start slot. */
export const NavBarBrand = defineComponent({
  name: 'NdsNavBarBrand',
  props: { href: { type: String, default: '/' }, label: { type: String, default: 'Nirmal home' }, size: { type: Number, default: 32 } },
  setup(props) {
    return () => <a href={props.href} class="nds-logo" style={{ '--nds-logo-size': props.size + 'px' }} aria-label={props.label}>
      <Logo size={props.size} aria-hidden="true" /><span class="nds-logo__word">Nirmal</span></a>;
  },
});

/** Side navigation for five or more destinations. */
export const Sidebar = defineComponent({
  name: 'NdsSidebar',
  props: { label: { type: String, required: true }, groups: { type: Array as PropType<Array<{ label?: string; items: NavLink[] }>>, required: true }, /** The 72px icon rail. */ rail: Boolean },
  emits: { navigate: (_l: NavLink, _e: MouseEvent) => true },
  setup(props, { emit }) {
    return () => (
      <nav class={cx('nds-sidebar', props.rail && 'nds-sidebar--rail')} aria-label={props.label}>
        {props.groups.map((g, gi) => <Fragment key={gi}>
          {g.label && !props.rail && <p class="nds-sidebar__group">{g.label}</p>}
          {g.items.map((it) => (
            <a key={it.href + it.label} href={it.href} aria-current={it.current ? 'page' : undefined} aria-label={props.rail ? it.label : undefined} onClick={(e: MouseEvent) => emit('navigate', it, e)}>
              {renderIcon(it.icon)}{!props.rail && it.label}{!props.rail && it.badge != null && <span class="nds-badge nds-badge--primary">{it.badge}</span>}
            </a>))}
        </Fragment>)}
      </nav>
    );
  },
});

/** Three to five destinations on phones, always icon and label. */
export const BottomNav = defineComponent({
  name: 'NdsBottomNav',
  props: { label: { type: String, default: 'Main' }, items: { type: Array as PropType<NavLink[]>, required: true } },
  emits: { navigate: (_l: NavLink, _e: MouseEvent) => true },
  setup(props, { emit }) {
    return () => (
      <nav class="nds-bottomnav" aria-label={props.label}>
        {props.items.map((it) => <a key={it.href + it.label} href={it.href} class={it.primary ? 'nds-bottomnav__primary' : undefined} aria-current={it.current ? 'page' : undefined}
          onClick={(e: MouseEvent) => emit('navigate', it, e)}>{renderIcon(it.icon)}<span>{it.label}</span></a>)}
      </nav>
    );
  },
});

export interface TabItem { id: string; label: string; badge?: string | number; content?: string }
/** Related views of one object. Panel content: a slot named after each tab id, or the tab's content text. */
export const Tabs = defineComponent({
  name: 'NdsTabs',
  props: { label: { type: String, required: true }, tabs: { type: Array as PropType<TabItem[]>, required: true }, modelValue: String },
  emits: { 'update:modelValue': (_id: string) => true },
  setup(props, { emit, slots }) {
    const base = ndsId();
    const current = useModel(props, emit, props.tabs[0]?.id ?? '');
    const refs: Array<HTMLButtonElement | null> = [];
    const select = (id: string, focus?: number) => { current.value = id; if (focus != null) refs[focus]?.focus(); };
    return () => (
      <div class="nds-tabs">
        <div class="nds-tabs__list" role="tablist" aria-label={props.label}>
          {props.tabs.map((t, i) => (
            <button key={t.id} ref={(el) => { refs[i] = el as HTMLButtonElement | null; }} type="button" role="tab" id={`${base}-t-${t.id}`} aria-controls={`${base}-p-${t.id}`}
              aria-selected={current.value === t.id} tabindex={current.value === t.id ? 0 : -1} onClick={() => select(t.id)}
              onKeydown={(e: KeyboardEvent) => { const j = rovingIndex(e.key, i, props.tabs.length, { vertical: false, homeEnd: true }); if (j != null) { e.preventDefault(); select(props.tabs[j].id, j); } }}>
              {t.label}{t.badge != null && [' ', <span class="nds-badge">{t.badge}</span>]}
            </button>))}
        </div>
        {props.tabs.map((t) => (
          <div key={t.id} class="nds-tabs__panel" role="tabpanel" id={`${base}-p-${t.id}`} aria-labelledby={`${base}-t-${t.id}`} hidden={current.value !== t.id} tabindex={0}>
            {slots[t.id] ? slots[t.id]!() : <p class="nds-body">{t.content}</p>}
          </div>))}
      </div>
    );
  },
});

/** Where a page sits. The last item is the current page and is not a link. */
export const Breadcrumbs = defineComponent({
  name: 'NdsBreadcrumbs',
  props: { items: { type: Array as PropType<Array<{ label: string; href?: string }>>, required: true }, label: { type: String, default: 'Breadcrumb' } },
  setup(props) {
    return () => (
      <nav class="nds-breadcrumbs" aria-label={props.label}>
        <ol>{props.items.map((it, i) => i === props.items.length - 1
          ? <li key={i} aria-current="page">{it.label}</li>
          : <li key={i}><a href={it.href}>{it.label}</a></li>)}</ol>
      </nav>
    );
  },
});

/** Page links with the first, last, current and neighbouring pages. Use v-model:page; links keep real addresses. */
export const Pagination = defineComponent({
  name: 'NdsPagination',
  props: {
    page: { type: Number, required: true }, count: { type: Number, required: true },
    hrefFor: { type: Function as PropType<(p: number) => string>, default: (p: number) => `?page=${p}` },
    label: { type: String, default: 'Results pages' },
    /** Handle page changes in the app instead of following the link. */ spa: Boolean,
  },
  emits: { 'update:page': (_p: number) => true },
  setup(props, { emit }) {
    const go = (p: number) => (e: MouseEvent) => { emit('update:page', p); if (props.spa) e.preventDefault(); };
    const edge = (p: number, lbl: string, icon: string, off: boolean) => off
      ? <a class="nds-icon-btn" aria-label={lbl} aria-disabled="true" role="link">{iconNode(icon)}</a>
      : <a href={props.hrefFor(p)} class="nds-icon-btn" aria-label={lbl} onClick={go(p)}>{iconNode(icon)}</a>;
    return () => (
      <nav class="nds-pagination" aria-label={props.label}>
        {edge(props.page - 1, 'Previous page', 'chevron-left', props.page <= 1)}
        {pageItems(props.page, props.count).map((p, i) => p === 'gap' ? <span key={'g' + i} aria-hidden="true">…</span>
          : <a key={p} href={props.hrefFor(p)} aria-current={p === props.page ? 'page' : undefined} onClick={go(p)}>{p}</a>)}
        {edge(props.page + 1, 'Next page', 'chevron-right', props.page >= props.count)}
      </nav>
    );
  },
});

/** Progress through a fixed sequence: done, current and upcoming steps. */
export const Stepper = defineComponent({
  name: 'NdsStepper',
  props: { label: { type: String, required: true }, steps: { type: Array as PropType<string[]>, required: true }, /** Index of the current step, from 0. */ current: { type: Number, required: true } },
  setup(props) {
    return () => (
      <ol class="nds-stepper" aria-label={props.label}>
        {props.steps.map((s, i) => (
          <li key={i} class={i < props.current ? 'is-done' : undefined} aria-current={i === props.current ? 'step' : undefined}>
            <span class="nds-stepper__dot">{i < props.current ? iconNode('check', 'sm') : i + 1}</span>
            <span class="nds-stepper__label">{s}{i < props.current && <span class="nds-visually-hidden">, done</span>}</span>
          </li>))}
      </ol>
    );
  },
});
