import { defineComponent, type PropType } from 'vue';
import { anchorLabelClass, pct, reticleClass, rovingIndex, waypointClass, waypointIcon, type AnchorState, type ReticleState, type WaypointState } from '@nirmal/design-system-core';
import { iconNode } from './icon.js';

/** A backdrop for spatial components on flat screens (documentation, previews). */
export const SpatialScene = defineComponent({ name: 'NdsSpatialScene', setup(_, { slots }) { return () => <div class="nds-spatial-scene">{slots.default?.()}</div>; } });

/** A floating glass panel for headsets and AR, laid out like a 2D card. */
export const SpatialWindow = defineComponent({
  name: 'NdsSpatialWindow',
  props: {
    /** Names the region for screen readers. */ label: { type: String, required: true },
    overline: String, title: String, closable: Boolean, closeLabel: { type: String, default: 'Close window' },
    /** Draw the grab bar below the window. */ bar: { type: Boolean, default: true },
  },
  emits: { close: () => true },
  setup(props, { slots, emit }) {
    return () => [
      <div class="nds-spatial-window" role="region" aria-label={props.label}>
        {(props.overline || props.closable) && <div class="nds-spatial-window__head"><span class="nds-overline nds-text-muted">{props.overline}</span>
          {props.closable && <button type="button" class="nds-icon-btn nds-icon-btn--sm" aria-label={props.closeLabel} onClick={() => emit('close')}>{iconNode('close')}</button>}</div>}
        {props.title && <h3 class="nds-h3">{props.title}</h3>}
        {slots.default?.()}
      </div>,
      props.bar && <span class="nds-spatial-window__bar" aria-hidden="true" />,
    ];
  },
});

/** A toolbar hanging off a spatial window. Arrow keys move between its controls. */
export const Ornament = defineComponent({
  name: 'NdsOrnament',
  props: { label: { type: String, required: true } },
  setup(props, { slots }) {
    return () => (
      <div class="nds-ornament" role="toolbar" aria-label={props.label}
        onKeydown={(e: KeyboardEvent) => {
          const items = Array.from((e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('button:not(:disabled)'));
          const j = rovingIndex(e.key, items.indexOf(document.activeElement as HTMLElement), items.length, { vertical: false, homeEnd: true });
          if (j != null) { e.preventDefault(); items[j].focus(); }
        }}>{slots.default?.()}</div>
    );
  },
});
export const OrnamentSeparator = defineComponent({ name: 'NdsOrnamentSeparator', setup() { return () => <span class="nds-ornament__sep" aria-hidden="true" />; } });

/** A label pinned to a place in the world, with a leader line to its anchor. */
export const AnchorLabel = defineComponent({
  name: 'NdsAnchorLabel',
  props: { title: { type: String, required: true }, subtitle: String, state: String as PropType<AnchorState> },
  setup(props) {
    return () => (
      <div class={anchorLabelClass(props.state)}>
        <span class="nds-anchor-label__card"><b>{props.title}</b>{props.subtitle && <span>{props.subtitle}</span>}</span>
        <span class="nds-anchor-label__leader" /><span class="nds-anchor-label__dot" />
      </div>
    );
  },
});

/** The gaze or pointer cursor in a headset or AR view. */
export const Reticle = defineComponent({
  name: 'NdsReticle',
  props: { state: String as PropType<ReticleState>, /** Dwell progress, 0 to 100. */ value: Number },
  setup(props) {
    return () => <span aria-hidden="true" class={reticleClass(props.state)} style={props.value != null ? { '--nds-value': pct(props.value) } : undefined} />;
  },
});

/** A numbered story point whose state shows done, next, live, locked or a cluster. */
export const Waypoint = defineComponent({
  name: 'NdsWaypoint',
  props: { state: String as PropType<WaypointState>, /** Accessible name, for example "Chapter 2, next". */ label: { type: String, required: true }, number: Number },
  setup(props) {
    return () => {
      const icon = waypointIcon(props.state);
      return (
        <span class={waypointClass(props.state)} role="img" aria-label={props.label}>
          <span class="nds-waypoint__pin">{icon ? iconNode(icon, 'sm') : <span>{props.number}</span>}</span>
        </span>
      );
    };
  },
});
