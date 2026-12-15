'use client';
import * as React from 'react';
import { avatarClass, badgeClass, chipClass, cx, haptic, initials, type AvatarSize, type BadgeTone } from '@nirmal/design-system-core';
import { Icon, renderIcon, type IconLike } from './icon.js';

export interface ChipProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  /** filter toggles (aria-pressed), input shows a chosen value with a remove button, assist starts a small action. */
  variant?: 'filter' | 'input' | 'assist';
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** For input chips: called by the remove button. */
  onRemove?: () => void;
  removeLabel?: string;
  icon?: IconLike;
  disabled?: boolean;
}
/** Compact filters, chosen values and small actions. */
export function Chip({ variant = 'filter', pressed, onPressedChange, onRemove, removeLabel, icon, className, children, disabled, onClick, ...rest }: ChipProps) {
  const cls = cx(chipClass(variant), className);
  if (variant === 'input') {
    return <span {...rest} className={cls}>{renderIcon(icon, 'sm')}{children}
      <button type="button" aria-label={removeLabel || `Remove ${typeof children === 'string' ? children : ''}`.trim()} onClick={onRemove} disabled={disabled}><Icon name="close" size="sm" /></button></span>;
  }
  const lead = icon ?? (variant === 'filter' && pressed ? 'check' : undefined);
  return (
    <button type="button" {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)} className={cls} disabled={disabled}
      aria-pressed={variant === 'filter' ? !!pressed : undefined}
      onClick={(e) => { if (variant === 'filter') { haptic('select'); onPressedChange?.(!pressed); } onClick?.(e); }}>
      {renderIcon(lead, 'sm')}{children}
    </button>
  );
}

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> { tone?: BadgeTone; solid?: boolean; icon?: IconLike; }
/** A short status or count. Always pair the colour with a word. */
export function Badge({ tone, solid, icon, className, children, ...rest }: BadgeProps) {
  return <span {...rest} className={cx(badgeClass({ tone, solid }), className)}>{renderIcon(icon, 'xs')}{children}</span>;
}

export interface BadgeAnchorProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** A number to show; leave out for a dot. Say the same in the trigger's label ("Notifications, 3 unread"). */
  count?: number | string;
  tone?: BadgeTone;
}
/** Puts a count or an unread dot on the corner of an icon button. */
export function BadgeAnchor({ count, tone = 'sun', className, children, ...rest }: BadgeAnchorProps) {
  return <span {...rest} className={cx('nds-badge-anchor', className)}>{children}
    {count != null ? <span className={badgeClass({ tone, solid: true, count: true })} aria-hidden="true">{count}</span> : <span className="nds-badge--dot" aria-hidden="true" />}</span>;
}

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The person's or team's name: the accessible name and the source of the initials. */
  name: string;
  src?: string;
  size?: AvatarSize;
  /** The accent-tinted ground. */
  alt?: boolean;
  /** Shows the presence dot and adds "online" to the name. */
  online?: boolean;
  /** Inside an AvatarGroup the group carries the name. */
  decorative?: boolean;
}
/** A photo, or initials on a tinted ground. */
export function Avatar({ name, src, size, alt, online, decorative, className, ...rest }: AvatarProps) {
  const a11y = decorative ? { 'aria-hidden': true as const } : { role: 'img', 'aria-label': online ? `${name}, online` : name };
  return (
    <span {...rest} {...a11y} className={cx(avatarClass({ size, alt }), className)}>
      {src ? <img src={src} alt="" /> : initials(name)}
      {online && <span className="nds-avatar__status" />}
    </span>
  );
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** For example "5 collaborators". */
  label: string;
  people: Array<{ name: string; src?: string; alt?: boolean }>;
  /** Show at most this many, then "+n". */
  max?: number;
  size?: AvatarSize;
}
/** Overlapping avatars ending with a count. */
export function AvatarGroup({ label, people, max = 3, size = 'sm', className, ...rest }: AvatarGroupProps) {
  const shown = people.slice(0, max), more = people.length - shown.length;
  return (
    <span {...rest} className={cx('nds-avatar-group', className)} role="img" aria-label={label}>
      {shown.map((p, i) => <Avatar key={p.name + i} name={p.name} src={p.src} alt={p.alt ?? i % 2 === 1} size={size} decorative />)}
      {more > 0 && <span className={avatarClass({ size, more: true })} aria-hidden="true">+{more}</span>}
    </span>
  );
}
