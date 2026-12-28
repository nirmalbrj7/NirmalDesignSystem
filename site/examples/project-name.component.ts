import {
  Component, ElementRef, Injector, afterNextRender, inject, input, signal, viewChild,
} from '@angular/core';

@Component({
  selector: 'app-project-name',
  standalone: true,
  styles: [':host { display: block; min-width: 0; }', '.preview-text { min-width: 0; overflow-wrap: anywhere; }'],
  template: `
    <form class="nds-stack" novalidate (submit)="previewName($event)">
      <div class="nds-field">
        <label class="nds-field__label" [for]="idPrefix() + '-name'">Project name (required)</label>
        <div class="nds-field__control">
          <input
            #field
            [id]="idPrefix() + '-name'"
            class="nds-field__input"
            type="text"
            required
            maxlength="60"
            [attr.aria-invalid]="error() ? 'true' : null"
            [attr.aria-describedby]="error()
              ? idPrefix() + '-error ' + idPrefix() + '-help'
              : idPrefix() + '-help'"
            (input)="clearFeedback()"
          />
        </div>
        <p class="nds-field__help" [id]="idPrefix() + '-help'">Use up to 60 characters.</p>
        @if (error()) {
          <p class="nds-field__error" [id]="idPrefix() + '-error'" role="alert">{{ error() }}</p>
        }
      </div>
      <div>
        <button class="nds-btn nds-btn--primary" type="submit">Preview name</button>
      </div>
      <div role="status">
        @if (preview()) {
          <p class="nds-banner nds-banner--success"><span class="preview-text">Preview: {{ preview() }}</span></p>
        }
      </div>
    </form>
  `,
})
export class ProjectNameComponent {
  // Supply a unique, stable prefix for each rendered instance (including in SSR).
  readonly idPrefix = input.required<string>();
  readonly error = signal('');
  readonly preview = signal('');
  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly injector = inject(Injector);

  previewName(event: Event) {
    event.preventDefault();
    const value = this.field().nativeElement.value.trim();
    if (!value) {
      this.preview.set('');
      this.error.set('Enter a project name.');
      afterNextRender({
        write: () => {
          if (this.error()) this.field().nativeElement.focus();
        },
      }, { injector: this.injector });
      return;
    }
    this.error.set('');
    this.preview.set(value);
  }

  clearFeedback() {
    this.error.set('');
    this.preview.set('');
  }
}
