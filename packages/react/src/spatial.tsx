'use client';
import * as React from 'react';
import { anchorLabelClass, cx, pct, reticleClass, rovingIndex, waypointClass, waypointIcon, type AnchorState, type ReticleState, type WaypointState } from '@nirmal/design-system-core';
import { Icon } from './icon.js';

/** A backdrop for spatial components on flat screens (documentation, previews). */
export const SpatialScene = ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => <div {...rest} className={cx('nds-spatial-scene', className)} />;

export interface SpatialWindowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Names the region for screen readers. */
  label: string;
  overline?: React.ReactNode;
  title?: React.ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  /** Draw the grab bar below the window. */
  bar?: boolean;
}
/** A floating glass panel for headsets and AR, laid out like a 2D card. */
export function SpatialWindow({ label, overline, title, onClose, closeLabel = 'Close window', bar = true, className, children, ...rest }: SpatialWindowProps) {
  return <>
    <div {...rest} className={cx('nds-spatial-window', className)} role="region" aria-label={label}>
      {(overline || onClose) && <div className="nds-spatial-window__head"><span className="nds-overline nds-text-muted">{overline}</span>
        {onClose && <button type="button" className="nds-icon-btn nds-icon-btn--sm" aria-label={closeLabel} onClick={onClose}><Icon name="close" /></button>}</div>}
      {title && <h3 className="nds-h3">{title}</h3>}
      {children}
    </div>
    {bar && <span className="nds-spatial-window__bar" aria-hidden="true" />}
  </>;
}

export interface OrnamentProps extends React.HTMLAttributes<HTMLDivElement> { label: string; }
/** A toolbar hanging off a spatial window. Arrow keys move between its controls. */
export function Ornament({ label, className, onKeyDown, ...rest }: OrnamentProps) {
  return <div {...rest} className={cx('nds-ornament', className)} role="toolbar" aria-label={label}
    onKeyDown={(e) => {
      const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled)'));
      const j = rovingIndex(e.key, items.indexOf(document.activeElement as HTMLElement), items.length, { vertical: false, homeEnd: true });
      if (j != null) { e.preventDefault(); items[j].focus(); }
      onKeyDown?.(e);
    }} />;
}
export const OrnamentSeparator = () => <span className="nds-ornament__sep" aria-hidden="true" />;

export interface AnchorLabelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> { title: React.ReactNode; subtitle?: React.ReactNode; state?: AnchorState; }
/** A label pinned to a place in the world, with a leader line to its anchor. */
export function AnchorLabel({ title, subtitle, state, className, ...rest }: AnchorLabelProps) {
  return (
    <div {...rest} className={cx(anchorLabelClass(state), className)}>
      <span className="nds-anchor-label__card"><b>{title}</b>{subtitle && <span>{subtitle}</span>}</span>
      <span className="nds-anchor-label__leader" /><span className="nds-anchor-label__dot" />
    </div>
  );
}

export interface ReticleProps extends React.HTMLAttributes<HTMLSpanElement> { state?: ReticleState; /** Dwell progress, 0 to 100. */ value?: number; }
/** The gaze or pointer cursor in a headset or AR view. */
export function Reticle({ state, value, className, style, ...rest }: ReticleProps) {
  return <span aria-hidden="true" {...rest} className={cx(reticleClass(state), className)} style={{ ...(value != null ? { ['--nds-value' as string]: pct(value) } : {}), ...style }} />;
}

export interface WaypointProps extends React.HTMLAttributes<HTMLSpanElement> {
  state?: WaypointState;
  /** Accessible name, for example "Chapter 2, next". */
  label: string;
  /** The chapter number, or the count for a cluster. */
  number?: number;
}
/** A numbered story point whose state shows done, next, live, locked or a cluster. */
export function Waypoint({ state, label, number, className, ...rest }: WaypointProps) {
  const icon = waypointIcon(state);
  return (
    <span {...rest} className={cx(waypointClass(state), className)} role="img" aria-label={label}>
      <span className="nds-waypoint__pin">{icon ? <Icon name={icon} size="sm" /> : <span>{number}</span>}</span>
    </span>
  );
}
