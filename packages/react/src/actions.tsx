'use client';
import * as React from 'react';
import { buttonClass, cx, haptic, iconButtonClass, linkClass, type ButtonSize, type ButtonVariant, type ControlSize, type HapticName, type IconButtonVariant } from '@nirmal/design-system-core';
import { Icon, renderIcon, type IconLike } from './icon.js';

type ButtonBase = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  /** Swaps the label for a spinner and keeps the width; sets aria-busy. */
  loading?: boolean;
  iconStart?: IconLike;
  iconEnd?: IconLike;
  /** A haptic pattern to play on press, for example "confirm" where a press commits something. */
  haptic?: HapticName;
};
export type ButtonProps = ButtonBase & (
  | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
);
/** Starts an action. Give it an href to render a link that looks like a button. */
export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(props, ref) {
  const { variant, size, block, loading, iconStart, iconEnd, haptic: h, className, children, onClick, ...rest } = props as ButtonBase & React.HTMLAttributes<HTMLElement> & { href?: string };
  const cls = cx(buttonClass({ variant, size, block }), className);
  const click = (e: React.MouseEvent<HTMLElement>) => { if (h) haptic(h); (onClick as ((e: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e); };
  const body = <>{renderIcon(iconStart)}{children}{renderIcon(iconEnd)}</>;
  if ((rest as { href?: string }).href !== undefined) {
    return <a {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)} ref={ref as React.Ref<HTMLAnchorElement>} className={cls} onClick={click} aria-busy={loading || undefined}>{body}</a>;
  }
  const b = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return <button type="button" {...b} ref={ref as React.Ref<HTMLButtonElement>} className={cls} onClick={click} aria-busy={loading || undefined}>{body}</button>;
});

export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconLike;
  /** Required: names the action for screen readers. */
  label: string;
  variant?: IconButtonVariant;
  size?: ControlSize;
  /** Makes it a toggle button (aria-pressed). */
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  haptic?: HapticName;
}
/** An action shown as an icon alone. The hit area is never smaller than 44px. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ icon, label, variant, size, pressed, onPressedChange, haptic: h, className, onClick, ...rest }, ref) {
  return (
    <button type="button" {...rest} ref={ref} className={cx(iconButtonClass({ variant, size }), className)} aria-label={label} aria-pressed={pressed}
      onClick={(e) => { if (h) haptic(h); if (pressed !== undefined) onPressedChange?.(!pressed); onClick?.(e); }}>
      {renderIcon(icon)}
    </button>
  );
});

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** A link on its own line: bold, no underline until hover, usually with an arrow. */
  standalone?: boolean;
  /** Opens in a new tab with rel="noopener noreferrer" and the external icon. */
  external?: boolean;
  icon?: IconLike;
}
/** Moves to another place. Name the destination, never "click here". */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link({ standalone, external, icon, className, children, ...rest }, ref) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const trailing = icon ?? (external ? 'external' : standalone ? 'arrow-right' : undefined);
  const iconEl = renderIcon(trailing, 'sm');
  let body: React.ReactNode = <>{children}{iconEl}</>;
  // keep the icon on the last word's line
  if (iconEl && typeof children === 'string' && !standalone) {
    const i = children.lastIndexOf(' ');
    body = <>{children.slice(0, i + 1)}<span className="nds-nowrap">{children.slice(i + 1)}{iconEl}</span></>;
  }
  return <a {...ext} {...rest} ref={ref} className={cx(linkClass(standalone), className)}>{body}{external && <span className="nds-visually-hidden"> (opens in a new tab)</span>}</a>;
});
