'use client';
import * as React from 'react';
import { bannerClass, cx, pct, progressClass, spinnerClass, toast, toastClass, toneIcon, type SpinnerSize, type Tone, type ToastOptions } from '@nirmal/design-system-core';
import { Icon } from './icon.js';

export interface BannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: Tone;
  title: React.ReactNode;
  /** A button or link on the right, for example "Retry". */
  action?: React.ReactNode;
  /** Shows a dismiss button. */
  onDismiss?: () => void;
}
/** A page or section message that stays until the situation changes. Danger banners are alerts. */
export function Banner({ tone = 'info', title, action, onDismiss, className, children, ...rest }: BannerProps) {
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} {...rest} className={cx(bannerClass(tone), className)}>
      <Icon name={toneIcon(tone)} />
      <div className="nds-banner__body"><p className="nds-banner__title">{title}</p>{children && (typeof children === 'string' ? <p>{children}</p> : children)}</div>
      {action}
      {onDismiss && <button type="button" className="nds-icon-btn nds-icon-btn--sm" aria-label="Dismiss" onClick={onDismiss}><Icon name="close" /></button>}
    </div>
  );
}

export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: Tone; title: React.ReactNode; body?: React.ReactNode; action?: string; onAction?: () => void;
}
/** A toast drawn in place, for layouts and documentation. To show one, call toast() or useToast(). */
export function Toast({ tone = 'neutral', title, body, action, onAction, className, ...rest }: ToastProps) {
  return (
    <div role="status" {...rest} className={cx(toastClass(tone, true), className)}>
      <span className="nds-toast__sun" aria-hidden="true" />
      <div className="nds-toast__body"><p className="nds-toast__title">{title}</p>{body && <p>{body}</p>}</div>
      {action && <button type="button" className="nds-toast__action" onClick={onAction}>{action}</button>}
    </div>
  );
}
/** Returns toast(options): a brief confirmation that leaves after about five seconds. */
export function useToast(): (options: ToastOptions | string) => ReturnType<typeof toast> { return React.useCallback((o: ToastOptions | string) => toast(o), []); }
export { toast };

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value?: number;
  max?: number;
  /** Chapter-style segments: value counts steps, max is the number of steps. */
  segmented?: boolean;
  /** Unknown length and short. */
  indeterminate?: boolean;
  /** Text on the right; defaults to the percentage, or "3 of 6" when segmented. */
  valueText?: React.ReactNode;
}
/** How far a task has come. */
export function ProgressBar({ label, value = 0, max = 100, segmented, indeterminate, valueText, className, ...rest }: ProgressBarProps) {
  const id = 'nds' + React.useId().replace(/:/g, '');
  const shown = valueText ?? (segmented ? `${value} of ${max}` : `${Math.round((value / max) * 100)}%`);
  const bar = indeterminate
    ? <div className={progressClass({ indeterminate: true })} role="progressbar" aria-labelledby={id} />
    : <div className={progressClass({ segmented })} role="progressbar" aria-labelledby={id} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}
        aria-valuetext={typeof shown === 'string' ? shown : undefined}
        style={{ ['--nds-value' as string]: pct(value, max), ...(segmented ? { ['--nds-steps' as string]: max } : {}) }} />;
  return (
    <div {...rest} className={cx('nds-field', className)}>
      {indeterminate ? <span className="nds-label" id={id}>{label}</span>
        : <div className="nds-spread"><span className="nds-label" id={id}>{label}</span><span className="nds-caption nds-tabular" aria-hidden="true">{shown}</span></div>}
      {bar}
    </div>
  );
}

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> { size?: SpinnerSize; label?: string; /** Hide from assistive technology when text beside it says what is happening. */ decorative?: boolean; }
/** A short wait of unknown length. */
export function Spinner({ size, label = 'Loading', decorative, className, ...rest }: SpinnerProps) {
  const a11y = decorative ? { 'aria-hidden': true as const } : { role: 'status', 'aria-label': label };
  return <span {...rest} {...a11y} className={cx(spinnerClass(size), className)} />;
}

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> { width?: number | string; height?: number | string; radius?: number | string; }
/** A placeholder shaped like the content that is loading. Put aria-busy on the region. */
export function Skeleton({ width, height = 14, radius, className, style, ...rest }: SkeletonProps) {
  return <div {...rest} aria-hidden="true" className={cx('nds-skeleton', className)} style={{ width, height, borderRadius: radius, ...style }} />;
}

export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'content'> {
  content: React.ReactNode;
  /** One focusable element: the trigger. It gets aria-describedby. */
  children: React.ReactElement<{ 'aria-describedby'?: string }>;
  open?: boolean;
}
/** A short label on hover and focus. Escape hides it until the pointer or focus leaves. */
export function Tooltip({ content, children, open, className, ...rest }: TooltipProps) {
  const id = 'nds' + React.useId().replace(/:/g, '');
  const [hidden, setHidden] = React.useState(false);
  const trigger = React.cloneElement(children, { 'aria-describedby': cx(children.props['aria-describedby'], id) });
  return (
    <span {...rest} className={cx('nds-tooltip', open && 'nds-tooltip--open', className)}
      onKeyDown={(e) => { if (e.key === 'Escape') setHidden(true); }} onMouseLeave={() => setHidden(false)} onBlur={() => setHidden(false)}>
      {trigger}<span role="tooltip" id={id} style={hidden ? { display: 'none' } : undefined}>{content}</span>
    </span>
  );
}
