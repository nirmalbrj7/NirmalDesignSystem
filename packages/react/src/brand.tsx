'use client';
import * as React from 'react';
import { cx, logoMarkup, rovingIndex, segmentedClass, setMode, storedMode, onModeChange, type ModeChoice } from '@nirmal/design-system-core';
import { renderIcon } from './icon.js';

export { Icon, type IconProps } from './icon.js';

/** Re-render when a theme script loads late or the theme changes. */
function useThemeTick(): number {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    setTick((t) => t + 1);
    return onModeChange(() => setTick((t) => t + 1));
  }, []);
  return tick;
}

export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Mark size in px. Below 24px the accent mark enlarges. */
  size?: number;
  /** Add the wordmark "Nirmal". */
  lockup?: boolean;
  label?: string;
}
/** The Nirmal mark, drawn from the active theme's tokens. */
export function Logo({ size = 40, lockup, label = 'Nirmal', className, style, ...rest }: LogoProps) {
  useThemeTick();
  return <span {...rest} role="img" aria-label={label} className={cx('nds-logo', className)}
    style={{ ['--nds-logo-size' as string]: size + 'px', ...style }} dangerouslySetInnerHTML={{ __html: logoMarkup(size, lockup) }} suppressHydrationWarning />;
}

export interface PatternProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Width of one tile in px: about 40 by default, 14 to 20 for card strips, 80 for posters. */
  size?: number;
  height?: number | string;
}
/** The theme's pattern as a band or block. Decoration only: never put text on it. */
export function Pattern({ size, height = 40, className, style, ...rest }: PatternProps) {
  return <div {...rest} aria-hidden="true" className={cx('nds-pattern', className)}
    style={{ ...(size ? { ['--nds-pattern-size' as string]: size + 'px' } : {}), height, ...style }} />;
}

const MODE_OPTIONS: Array<{ value: ModeChoice; label: string; icon: string }> = [
  { value: 'auto', label: 'Auto', icon: 'contrast' }, { value: 'day', label: 'Day', icon: 'sun' },
  { value: 'evening', label: 'Evening', icon: 'sunset' }, { value: 'night', label: 'Night', icon: 'moon' },
  { value: 'bright', label: 'Bright sun', icon: 'eye' },
];
export interface ModeSwitchProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: ModeChoice;
  defaultValue?: ModeChoice;
  onChange?: (mode: ModeChoice) => void;
  /** Which modes to offer, in order. */
  modes?: ModeChoice[];
  size?: 'sm' | 'md';
  label?: string;
  /** Apply the choice to the page (default) or only report it. */
  apply?: boolean;
}
/** Day, Evening, Night, Bright sun or Auto. Applies the mode and remembers it per device. */
export function ModeSwitch({ value, defaultValue = 'auto', onChange, modes, size, label = 'Display mode', apply = true, className, ...rest }: ModeSwitchProps) {
  const [inner, setInner] = React.useState<ModeChoice>(defaultValue);
  React.useEffect(() => { const s = storedMode(); if (s && value === undefined) setInner(s); }, [value]);
  const current = value ?? inner;
  const options = MODE_OPTIONS.filter((o) => !modes || modes.includes(o.value));
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const pick = (m: ModeChoice, focus?: number) => {
    setInner(m);
    if (apply) setMode(m);
    onChange?.(m);
    if (focus != null) refs.current[focus]?.focus();
  };
  return (
    <div {...rest} className={cx(segmentedClass(size), className)} role="radiogroup" aria-label={label} data-nds-mode-switch="">
      {options.map((o, i) => (
        <button key={o.value} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" data-mode={o.value}
          aria-checked={current === o.value} tabIndex={current === o.value ? 0 : -1}
          onClick={() => pick(o.value)}
          onKeyDown={(e) => { const j = rovingIndex(e.key, i, options.length); if (j != null) { e.preventDefault(); pick(options[j].value, j); } }}>
          {renderIcon(o.icon)}{o.label}
        </button>
      ))}
    </div>
  );
}

/** The current mode choice, kept in step with every ModeSwitch and NDS.mode. */
export function useMode(): [ModeChoice, (m: ModeChoice) => void] {
  const [m, setM] = React.useState<ModeChoice>('auto');
  React.useEffect(() => { setM(storedMode() || 'auto'); return onModeChange((d) => setM(d.choice)); }, []);
  return [m, (next) => { setMode(next); setM(next); }];
}
