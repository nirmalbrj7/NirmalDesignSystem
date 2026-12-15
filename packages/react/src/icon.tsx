'use client';
import * as React from 'react';
import { iconBody, iconClass, type IconSize } from '@nirmal/design-system-core';

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'name'> {
  /** Icon name from the Nirmal set, for example "anchor". */
  name: string;
  size?: IconSize;
  /** Give a label only when the icon carries meaning on its own; otherwise it is hidden from assistive technology. */
  label?: string;
}

/** A line icon that inherits currentColor and the theme's stroke. */
export function Icon({ name, size, label, className, ...rest }: IconProps) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const, focusable: 'false' as const };
  return <svg {...rest} {...a11y} className={iconClass(size, className)} data-nds-i={name} viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: iconBody(name) }} />;
}

/** An icon given as a name or as any node. */
export type IconLike = string | React.ReactElement;
export function renderIcon(icon: IconLike | undefined | null, size?: IconSize, className?: string): React.ReactNode {
  if (icon == null || icon === '') return null;
  return typeof icon === 'string' ? <Icon name={icon} size={size} className={className} /> : icon;
}
