import { Directive, forwardRef, Provider, Type } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';
import { nextId } from '@nirmal/design-system-core';

/** A unique id safe for HTML and CSS selectors. */
export const ndsId = (prefix = 'nds-ng') => nextId(prefix);

export const describedBy = (...ids: Array<string | false | undefined | null>) => ids.filter(Boolean).join(' ') || null;

/** Lets a component work with ngModel and reactive forms. */
export function valueAccessor(type: () => Type<unknown>): Provider {
  return { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(type), multi: true };
}

/** Shared ControlValueAccessor plumbing: subclasses call commit(value) on user input and read writeValue. */
@Directive()
export abstract class NdsControl<T> implements ControlValueAccessor {
  protected onChange: (v: T) => void = () => {};
  protected onTouched: () => void = () => {};
  protected formDisabled = false;
  abstract writeValue(v: T): void;
  registerOnChange(fn: (v: T) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.formDisabled = d; }
}
