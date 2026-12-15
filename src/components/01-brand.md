# Brand components

## Logo
<!-- meta: group="Brand" height=200 -->
The Nirmal mark: a rounded tile holding the theme's motif, the N, and one red sun. It is drawn inline from tokens, so it flips to a light tile in Night and Evening and never sinks into the ground.

**Use**
- Put it in the app bar (32px), favicon (16 to 32px, the sun enlarges automatically below 24px) and title screens (64px and up).
- Lockup: mark plus the wordmark "NIRMAL" in the display face at 85 percent width. Keep a clear space of half the mark's width on every side.

**Consumer provides**: an element `<span data-nds-logo></span>` with an optional `data-size` in px and `data-lockup` to add the wordmark. For `<img>` use the files in the Logos asset group.

**Don't**: recolour the tile, rotate it, set it on the checker pattern, or add effects.

```html preview
<div class="nds-row" style="--nds-gap: 32px; align-items: center;">
  <span data-nds-logo data-size="64" aria-label="Nirmal"></span>
  <span data-nds-logo data-size="40" data-lockup aria-label="Nirmal"></span>
  <span data-nds-logo data-size="24" aria-label="Nirmal"></span>
  <span data-nds-logo data-size="16" aria-label="Nirmal"></span>
</div>
<p class="nds-body-sm nds-text-muted">The tile flips light in Night and Evening. Switch modes to see it.</p>
```

```css
.nds-logo { display: inline-flex; align-items: center; gap: calc(var(--nds-logo-size, 40px) * 0.32); color: var(--nds-text); text-decoration: none; }
.nds-logo svg { width: var(--nds-logo-size, 40px); height: var(--nds-logo-size, 40px); flex: none; }
.nds-logo .tile { fill: var(--nds-logo-tile); }
.nds-logo .check { fill: var(--nds-logo-check); }
.nds-logo .ink { fill: var(--nds-logo-ink); }
.nds-logo .sun { fill: var(--nds-logo-sun); }
.nds-logo__word { font-family: var(--font-display); font-weight: 800; font-stretch: 85%; letter-spacing: 0.02em; font-size: calc(var(--nds-logo-size, 40px) * 0.62); line-height: 1; text-transform: uppercase; }
```

## Pattern
<!-- meta: group="Brand" height=220 -->
The theme's material: in Ichimatsu, the checker. Use it as a band, a header strip or a framed block. It is decoration, never a ground for text.

**Use**
- Bands of one or two rows of squares above a hero, on a title screen, or as the closing strip of a card.
- Keep pattern under 30 percent of any view. One patterned element per screen.
- `--nds-pattern-size` sets the square pair size (default 40px; use 14px for card strips, 80px for posters).

**Consumer provides**: an element with class `nds-pattern` and a height.

**Don't**: put text, icons or controls on it; animate it continuously; mix two patterns on one screen.

```html preview
<div class="nds-pattern" style="height: 40px; border-radius: var(--nds-radius-sm);"></div>
<div class="nds-row" style="--nds-gap: 16px;">
  <div class="nds-pattern" style="--nds-pattern-size: 14px; height: 14px; width: 220px;"></div>
  <div class="nds-pattern" style="--nds-pattern-size: 80px; height: 80px; width: 160px; border-radius: var(--nds-radius-lg);"></div>
</div>
```

## ModeSwitch
<!-- meta: group="Brand" height=170 -->
Lets a person pick Day, Night, Evening or Bright sun, or follow the device. Every Nirmal product offers it in settings; field apps also put it in the app bar.

**Use**
- Default to "Auto": follow the system colour scheme and contrast preference, and with time-following on, switch to Evening at sunset.
- Store the choice per device (`NDS.mode.set` does this).
- Bright sun is not a "light theme": it is the high-contrast mode for direct sunlight. Name it that way.

**Consumer provides**: `data-nds-mode-switch` on a group of buttons, each with `data-mode` (`auto`, `day`, `night`, `evening`, `bright`).

```html preview
<div class="nds-segmented" role="radiogroup" aria-label="Display mode" data-nds-mode-switch>
  <button type="button" role="radio" aria-checked="false" data-mode="auto"><i data-nds-icon="contrast"></i>Auto</button>
  <button type="button" role="radio" aria-checked="true" data-mode="day"><i data-nds-icon="sun"></i>Day</button>
  <button type="button" role="radio" aria-checked="false" data-mode="evening"><i data-nds-icon="sunset"></i>Evening</button>
  <button type="button" role="radio" aria-checked="false" data-mode="night"><i data-nds-icon="moon"></i>Night</button>
  <button type="button" role="radio" aria-checked="false" data-mode="bright"><i data-nds-icon="eye"></i>Bright sun</button>
</div>
```

## Icon
<!-- meta: group="Brand" height=260 -->
Line icons on a 24px grid. Stroke width, caps and joins come from the theme, so the same icon reads as square-cut in Ichimatsu and soft in Fuji.

**Use**
- Write `<i data-nds-icon="anchor"></i>`; `NDS.init()` swaps in an inline SVG that inherits `currentColor`. Or use the sprite: `<svg class="nds-icon"><use href="sprite.svg#nds-anchor"/></svg>`.
- Sizes: `nds-icon--sm` 16, default 20, `nds-icon--lg` 24, `nds-icon--xl` 32.
- Decorative icons get `aria-hidden` (added automatically). An icon that is the only content of a button needs an `aria-label` on the button.

**Don't**: fill icons, mix in another icon set, or use an icon without a label for actions people cannot guess.

```html preview
<div class="nds-row" style="--nds-gap: 18px; font-size: 0;">
  <i data-nds-icon="anchor" class="nds-icon--lg"></i><i data-nds-icon="headset" class="nds-icon--lg"></i><i data-nds-icon="hand" class="nds-icon--lg"></i><i data-nds-icon="gaze" class="nds-icon--lg"></i><i data-nds-icon="cube" class="nds-icon--lg"></i><i data-nds-icon="scan" class="nds-icon--lg"></i><i data-nds-icon="map-pin" class="nds-icon--lg"></i><i data-nds-icon="route" class="nds-icon--lg"></i><i data-nds-icon="walk" class="nds-icon--lg"></i><i data-nds-icon="story" class="nds-icon--lg"></i>
</div>
<div class="nds-row" style="--nds-gap: 18px; font-size: 0;">
  <i data-nds-icon="search" class="nds-icon--lg"></i><i data-nds-icon="settings" class="nds-icon--lg"></i><i data-nds-icon="bell" class="nds-icon--lg"></i><i data-nds-icon="user" class="nds-icon--lg"></i><i data-nds-icon="calendar" class="nds-icon--lg"></i><i data-nds-icon="chart-line" class="nds-icon--lg"></i><i data-nds-icon="sun" class="nds-icon--lg"></i><i data-nds-icon="moon" class="nds-icon--lg"></i><i data-nds-icon="language" class="nds-icon--lg"></i><i data-nds-icon="checker" class="nds-icon--lg"></i>
</div>
<div class="nds-row" style="--nds-gap: 16px; color: var(--nds-text-muted);">
  <i data-nds-icon="info" class="nds-icon--sm"></i><i data-nds-icon="info"></i><i data-nds-icon="info" class="nds-icon--lg"></i><i data-nds-icon="info" class="nds-icon--xl"></i>
  <span class="nds-caption">16 · 20 · 24 · 32</span>
</div>
```
