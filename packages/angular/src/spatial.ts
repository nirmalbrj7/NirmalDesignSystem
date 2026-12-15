import { ChangeDetectionStrategy, Component, Directive, booleanAttribute, computed, input, output } from '@angular/core';
import { anchorLabelClass, pct, reticleClass, rovingIndex, waypointClass, waypointIcon, type AnchorState, type ReticleState, type WaypointState } from '@nirmal/design-system-core';
import { NdsIcon } from './icon.js';

/** A backdrop for spatial components on flat screens (documentation, previews). */
@Directive({ selector: '[ndsSpatialScene]', host: { 'class': 'nds-spatial-scene' } })
export class NdsSpatialScene {}

/** A floating glass panel for headsets and AR, laid out like a 2D card. */
@Component({
  selector: 'nds-spatial-window',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'style': 'display: contents' },
  template: `<div class="nds-spatial-window" role="region" [attr.aria-label]="label()">
      @if (overline() || closable()) {<div class="nds-spatial-window__head"><span class="nds-overline nds-text-muted">{{ overline() }}</span>
        @if (closable()) {<button type="button" class="nds-icon-btn nds-icon-btn--sm" [attr.aria-label]="closeLabel()" (click)="closed.emit()"><svg ndsIcon="close"></svg></button>}</div>}
      @if (title()) {<h3 class="nds-h3">{{ title() }}</h3>}
      <ng-content />
    </div>
    @if (bar()) {<span class="nds-spatial-window__bar" aria-hidden="true"></span>}`,
})
export class NdsSpatialWindow {
  /** Names the region for screen readers. */
  readonly label = input.required<string>();
  readonly overline = input<string>();
  readonly title = input<string>();
  readonly closable = input(false, { transform: booleanAttribute });
  readonly closeLabel = input('Close window');
  /** Draw the grab bar below the window. */
  readonly bar = input(true, { transform: booleanAttribute });
  readonly closed = output<void>();
}

/** A toolbar hanging off a spatial window. Arrow keys move between its controls. */
@Directive({
  selector: '[ndsOrnament]',
  host: { 'class': 'nds-ornament', 'role': 'toolbar', '[attr.aria-label]': 'ndsOrnament()', '(keydown)': 'key($event)' },
})
export class NdsOrnament {
  /** The toolbar's accessible name. */
  readonly ndsOrnament = input.required<string>();
  protected key(e: KeyboardEvent) {
    const items = Array.from((e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('button:not(:disabled)'));
    const j = rovingIndex(e.key, items.indexOf(document.activeElement as HTMLElement), items.length, { vertical: false, homeEnd: true });
    if (j != null) { e.preventDefault(); items[j].focus(); }
  }
}
@Directive({ selector: '[ndsOrnamentSeparator]', host: { 'class': 'nds-ornament__sep', 'aria-hidden': 'true' } })
export class NdsOrnamentSeparator {}

/** A label pinned to a place in the world, with a leader line to its anchor. */
@Component({
  selector: 'nds-anchor-label',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<span class="nds-anchor-label__card"><b>{{ title() }}</b>@if (subtitle()) {<span>{{ subtitle() }}</span>}</span>
    <span class="nds-anchor-label__leader"></span><span class="nds-anchor-label__dot"></span>`,
})
export class NdsAnchorLabel {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly state = input<AnchorState>();
  protected cls = computed(() => anchorLabelClass(this.state()));
}

/** The gaze or pointer cursor in a headset or AR view: <span ndsReticle state="dwell" [value]="60"></span>. */
@Component({
  selector: '[ndsReticle]',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', 'aria-hidden': 'true', '[style.--nds-value]': 'value() != null ? fill() : null' },
})
export class NdsReticle {
  readonly state = input<ReticleState>();
  /** Dwell progress, 0 to 100. */
  readonly value = input<number>();
  protected cls = computed(() => reticleClass(this.state()));
  protected fill = computed(() => pct(this.value() ?? 0));
}

/** A numbered story point whose state shows done, next, live, locked or a cluster. */
@Component({
  selector: 'nds-waypoint',
  imports: [NdsIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', 'role': 'img', '[attr.aria-label]': 'label()' },
  template: `<span class="nds-waypoint__pin">@if (icon(); as ic) {<svg [ndsIcon]="ic" [size]="'sm'"></svg>} @else {<span>{{ number() }}</span>}</span>`,
})
export class NdsWaypoint {
  readonly state = input<WaypointState>();
  /** Accessible name, for example "Chapter 2, next". */
  readonly label = input.required<string>();
  /** The chapter number, or the count for a cluster. */
  readonly number = input<number>();
  protected cls = computed(() => waypointClass(this.state()));
  protected icon = computed(() => waypointIcon(this.state()));
}
