// Class names for every component, shared by the React, Vue and Angular packages so the three
// render exactly the markup the CSS in @nirmal/design-system expects.

export type ClassValue = string | false | null | undefined | 0 | ClassValue[] | Record<string, unknown>;

export function cx(...parts: ClassValue[]): string {
  const out: string[] = [];
  const walk = (p: ClassValue): void => {
    if (!p) return;
    if (typeof p === 'string') { out.push(p); return; }
    if (Array.isArray(p)) { p.forEach(walk); return; }
    for (const k of Object.keys(p)) if ((p as Record<string, unknown>)[k]) out.push(k);
  };
  parts.forEach(walk);
  return out.join(' ');
}

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'sun' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';
export type IconButtonVariant = 'ghost' | 'filled' | 'outline';
export type ControlSize = 'sm' | 'md' | 'lg';
export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'sun';
export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type CardVariant = 'default' | 'interactive' | 'featured' | 'flat';
export type SpinnerSize = 'sm' | 'md' | 'lg';
export type AnchorState = 'default' | 'locking' | 'lost';
export type ReticleState = 'idle' | 'hover' | 'dwell' | 'confirmed' | 'blocked';
export type WaypointState = 'done' | 'next' | 'live' | 'locked' | 'cluster' | 'default';

const mod = (base: string, v: string | undefined, skip?: string) => (v && v !== skip ? `${base}--${v}` : '');

export const iconClass = (size?: IconSize, extra?: string) => cx('nds-icon', mod('nds-icon', size, 'md'), extra);
export const buttonClass = (o: { variant?: ButtonVariant; size?: ButtonSize; block?: boolean } = {}) =>
  cx('nds-btn', mod('nds-btn', o.variant ?? 'primary'), mod('nds-btn', o.size, 'md'), o.block && 'nds-btn--block');
export const iconButtonClass = (o: { variant?: IconButtonVariant; size?: ControlSize } = {}) =>
  cx('nds-icon-btn', mod('nds-icon-btn', o.variant, 'ghost'), mod('nds-icon-btn', o.size, 'md'));
export const linkClass = (standalone?: boolean) => cx('nds-link', standalone && 'nds-link--standalone');
export const segmentedClass = (size?: 'sm' | 'md') => cx('nds-segmented', size === 'sm' && 'nds-segmented--sm');
export const chipClass = (variant?: 'filter' | 'input' | 'assist') => cx('nds-chip', variant && variant !== 'filter' && `nds-chip--${variant}`);
export const badgeClass = (o: { tone?: BadgeTone; solid?: boolean; count?: boolean } = {}) =>
  cx('nds-badge', mod('nds-badge', o.tone, 'neutral'), o.solid && 'nds-badge--solid', o.count && 'nds-badge--count');
export const avatarClass = (o: { size?: AvatarSize; alt?: boolean; more?: boolean } = {}) =>
  cx('nds-avatar', mod('nds-avatar', o.size, 'md'), o.alt && 'nds-avatar--alt', o.more && 'nds-avatar--more');
export const cardClass = (variant?: CardVariant) => cx('nds-card', mod('nds-card', variant, 'default'));
export const bannerClass = (tone: Tone = 'info') => cx('nds-banner', `nds-banner--${tone}`);
export const toastClass = (tone: Tone = 'neutral', isStatic = true) => cx('nds-toast', `nds-toast--${tone}`, isStatic && 'nds-toast--static');
export const progressClass = (o: { segmented?: boolean; indeterminate?: boolean; inline?: boolean } = {}) =>
  cx('nds-progress', o.segmented && 'nds-progress--segmented', o.indeterminate && 'nds-progress--indeterminate', o.inline && 'nds-progress--inline');
export const spinnerClass = (size?: SpinnerSize) => cx('nds-spinner', mod('nds-spinner', size, 'md'));
export const anchorLabelClass = (state?: AnchorState) => cx('nds-anchor-label', state && state !== 'default' && `is-${state}`);
export const reticleClass = (state?: ReticleState) => cx('nds-reticle', state && state !== 'idle' && `is-${state}`);
export const waypointClass = (state?: WaypointState) => cx('nds-waypoint', state && state !== 'default' && `is-${state}`);
export const fieldControlClass = (o: { multiline?: boolean; select?: boolean } = {}) =>
  cx('nds-field__control', o.multiline && 'nds-field__control--multiline', o.select && 'nds-field__control--select');

/** Inline style values that the CSS reads as custom properties. */
export const pct = (value: number, max = 100) => `${Math.max(0, Math.min(100, (value / (max || 1)) * 100))}%`;

/* ---------- page parts ---------- */
export const pageSectionClass = (stacked?: boolean) => cx('nds-page-section', stacked && 'nds-page-section--stacked');
export const entryClass = (milestone?: boolean) => cx('nds-entry', milestone && 'nds-entry--milestone');
export const dlClass = (grid?: boolean) => cx('nds-dl', grid && 'nds-dl--grid');
export const galleryClass = (strip?: boolean) => cx('nds-gallery', strip && 'nds-gallery--strip');
