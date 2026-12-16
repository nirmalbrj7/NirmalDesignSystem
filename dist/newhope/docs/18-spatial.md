# Spatial and mixed reality

Nirmal is built for locative stories and mixed reality as much as for screens. The same tokens and components run in headset windows, AR overlays on phones and 2D apps.

## Space tokens

| Token | Value | Use |
| --- | --- | --- |
| `nds-spatial-near` | `0.5m` | Closest comfortable distance for direct-touch panels. |
| `nds-spatial-default` | `1.25m` | Default placement distance for windows. |
| `nds-spatial-far` | `3m` | Farthest distance for readable windows; beyond it use labels only. |
| `nds-spatial-target` | `32mm` | Minimum direct-touch target at arm's length. |
| `nds-spatial-target-angle` | `2deg` | Minimum visual angle of a gaze or ray target (about 44mm at 1.25m). |
| `nds-spatial-text-angle` | `1deg` | Minimum cap height angle for body text in a headset. |
| `nds-spatial-label-max` | `24ch` | Maximum length of a world-anchored label. |
| `nds-spatial-fov-comfort` | `60deg` | Horizontal field where primary content stays without head turning. |

## Placement

- Open the first window at `nds-spatial-default` (1.25 m), 10 to 15 degrees below eye level, centred in `nds-spatial-fov-comfort`.
- Direct-touch panels sit at `nds-spatial-near` (about arm's length). Ray and gaze targets can be farther, up to `nds-spatial-far`.
- Windows are world-locked. Only the reticle, toasts and urgent alerts are head-locked, and they stay in the lower third of view.
- Keep content off the floor and ceiling; never place anything behind the person without a cue that it is there.

## Sizing by angle

A target or text size in a headset is an angle. Size in metres = 2 × distance × tan(angle / 2).

| Element | Minimum angle | At 0.5 m | At 1.25 m | At 3 m |
| --- | --- | --- | --- | --- |
| Gaze or ray target | 2 degrees | 17 mm | 44 mm | 105 mm |
| Body text cap height | 1 degree | 9 mm | 22 mm | 52 mm |
| Title cap height | 1.6 degrees | 14 mm | 35 mm | 84 mm |

Direct-touch targets are physical: at least `nds-spatial-target` (32 mm). These are Nirmal's starting values for its studies; validate them with your own participants and devices.

## Components

- **SpatialWindow**: glass, `nds-radius-xl`, grab bar below. Holds ordinary Nirmal components.
- **Ornament**: toolbar hanging off a window's edge; six controls at most.
- **AnchorLabel**: world-anchored label with a leader line; idle, locking, lost states. 24 characters at most.
- **Reticle**: gaze or pointer cursor; idle, hover, dwell, confirmed, blocked.
- **Waypoint**: story point on maps and in AR; done, next, live, locked, cluster.

## Comfort and safety

- Never move the camera or the world without the person's action. No forced locomotion.
- Show the real floor and obstacles; never fill more than about 40 percent of view with opaque content while someone walks.
- Walking stories pause narration and visuals at road crossings, and ask people to stop before reading.
- Give an exit everywhere: a visible close on every window and a system gesture that always works.
- In bright outdoor passthrough, switch to Bright sun: glass turns opaque and text goes to 7:1.
- Audio carries the story while people walk; text is for when they stand still.

## Haptics and motion in space

Anchor lock-on plays `nds-haptic-anchor` with the expanding ring; selection uses `nds-haptic-select` on the controller or phone. Windows appear with the scenic duration at their final position: they scale in, they never fly in.
