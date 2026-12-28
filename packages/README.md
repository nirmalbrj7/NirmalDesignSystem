# React, Vue and Angular components

Every component of the HTML library (81 documented, including the 14 page parts added in 0.6.0 and the 17 Records parts added in 0.7.0), written natively for each framework. They render the same classes, roles and ARIA as the documented markup, so every theme (Ichimatsu, Fuji, Asanoha, Homura, NewHope) and every mode (Day, Night, Evening, Bright sun) works unchanged.

| Package | For | Version |
|---|---|---|
| `@nirmal/design-system-react` | React 18 and 19, server rendering included | 0.8.0 |
| `@nirmal/design-system-vue` | Vue 3.5 | 0.8.0 |
| `@nirmal/design-system-angular` | Angular 19 and 20, standalone and signals | 0.8.0 |
| `@nirmal/design-system-core` | Shared helpers: icons, class names, modes, haptics, toasts, charts, calendar maths, Records helpers | 0.8.0 |

## Page parts (0.6.0)

Content sites get the pieces a page is built from: `SkipLink`, `PageHeader`, `PageSection`, `EntryList` with `Entry`, `SiteFooter`, `DescriptionList` with `DescriptionRow`, `StepList` with `Step`, `Figure`, `Gallery`, `VideoEmbed`, `CodeBlock`, `Kbd`, `Lightbox` and `CommandPalette`. Lightbox and CommandPalette use a native `<dialog>`, return focus on close and lock page scroll while open. VideoEmbed loads nothing from the video site until play is pressed. In Angular they are `NdsPageHeader` (`<header ndsPageHeader>`), `NdsPageSection`, `NdsEntry`, `NdsSiteFooter`, `NdsFigure`, `NdsLightbox`, `NdsCommandPalette` and so on.

## Records (0.7.0)

Parts for field data collection, case management and form builders, made with the NewHope theme and styled in every theme: `SyncStatus`, `SyncQueue`, `ConflictResolver`, `DataTable` (with `SeverityTag` and rich cells), `FilterBar`, `FieldPalette`, `FormCanvas`, `FieldInspector` with `LogicRules` and `LogicRule`, `SeverityScale`, `GeoCapture`, `PhotoCapture`, `SignatureCapture`, `CaseTimeline`, `MapPanel`, `PermissionMatrix`, `SecretField` and `AiSuggestion`. Core adds `SYNC_STATES`, `DAMAGE_LEVELS`, `geoQuality`, `formatCoords` and `wireSignature`.

```tsx
<SyncStatus state="queued" label="3 waiting to send" />
<SeverityScale legend="Overall damage" name="damage" value={damage} onChange={setDamage} />
<FormCanvas label="Form fields: Damage survey" fields={fields} selected={id} onSelect={setId} onMove={move} />
```

In Vue the same parts use `v-model` and emit events (`@send-now`, `@move`, `@take`); in Angular they are `nds-` elements with signal inputs and `[(value)]`, and a `DataTable` takes projected `[ndsToolbar]` and `[ndsBulk]` content.

## Load a theme first

Each package draws markup only. The look comes from a theme, loaded once on the page:

```html
<link rel="stylesheet" href="/dist/fuji/fuji.css">
<script src="/dist/fuji/fuji.js" defer></script>
```

Swap `fuji` for `ichimatsu`, `asanoha`, `homura` or `newhope`. The theme script gives icons their theme drawings and runs charts, toasts and haptics. Importing any package sets `NDS.manual = true`, so the theme script no longer rewrites the page: the framework owns the DOM.

## React

Start with [ProjectName.tsx](examples/react/ProjectName.tsx), a complete React
18/19 example with a required field, keyboard submit, inline validation, and
preview status. You can also copy it from the
[playground](https://design-system.nirmalad.com.np/#react-example).

1. In the design-system checkout, run `npm ci` and `npm run build`.
2. Copy `dist/ichimatsu/ichimatsu.css` to your React app's `src/` folder and
   import `./ichimatsu.css` once from your app entry point. To use another
   theme, copy that theme's full CSS instead. Do not load both theme files.
3. Copy `ProjectName.tsx` beside your app entry point and render
   `<ProjectName />` after importing `ProjectName` from `./ProjectName`.

This example uses the system's semantic HTML and CSS classes directly. React
owns the form behavior, so the theme JavaScript and framework wrapper are not
required. Set `data-theme="day"`, `"night"`, `"evening"`, or `"bright"` on
`<html>` to change the appearance. The form does not send or save the name.

Apps already using the React wrapper can use its `TextField` and `Button`
components instead of writing the field and button markup. Controlled and
uncontrolled props follow React habits: `value` with `onChange`, or
`defaultValue`. Every component forwards extra props to its root element.

## Vue

Start with [ProjectName.vue](examples/vue/ProjectName.vue), a complete Vue
3.5 single-file component with a required field, keyboard submit, inline
validation and a local preview. Copy or download it from the
[playground](https://design-system.nirmalad.com.np/#vue-example).

1. In the design-system checkout, run `npm ci` and `npm run build`.
2. Copy `dist/ichimatsu/ichimatsu.css` to your Vue app's `src/` folder and
   import `./ichimatsu.css` once from `src/main.ts`. To use another theme,
   copy its full CSS instead; load only one theme stylesheet.
3. Copy `ProjectName.vue` into `src/`. In `App.vue`, import it in
   `<script setup lang="ts">` and render `<ProjectName />` in the template:

```vue
<script setup lang="ts">
import ProjectName from './ProjectName.vue';
</script>
<template>
  <ProjectName />
</template>
```

Vue owns this form's behavior; the theme JavaScript and framework wrapper are
not required. Set `data-theme="day"`, `"night"`, `"evening"` or `"bright"`
on `<html>` for the four modes. The form does not send or save the name.

Apps already using the Vue wrapper can use its `TextField`, `Button` and
other components. For example:

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button, TextField, Dialog } from '@nirmal/design-system-vue';
const name = ref(''), open = ref(false);
</script>
<template>
  <TextField v-model="name" label="Name" help="Your full name" />
  <Button variant="primary" icon-start="plus" @click="open = true">Add</Button>
  <Dialog v-model:open="open" title="Saved">Your story is safe.</Dialog>
</template>
```

Or register every component as `Nds<Name>` with `app.use(NirmalDesignSystem)`. Inputs use `v-model`; toggles also take `v-model:pressed`, dialogs `v-model:open`, pagination `v-model:page` and tables `v-model:sort`. Slots replace React's node props (`#actions`, `#footer`, `#lead`, `#cell-<key>`, one slot per tab id). `class` and `style` go on the wrapper, other attributes on the native control.

## Angular

Start with [project-name.component.ts](examples/angular/project-name.component.ts),
a complete Angular 20 standalone component with a required field, keyboard
submit, inline validation and a local preview. Copy or download it from the
[playground](https://design-system.nirmalad.com.np/#angular-example).

1. In the design-system checkout (for example, [revision 36811c4](https://github.com/nirmalbrj7/NirmalDesignSystem/tree/36811c443fa4777e0b52adc354e52e876ec7e98b)
   for the tested styles), run `npm ci` and `npm run build`.
2. Copy the full `dist/ichimatsu/ichimatsu.css` into your Angular app's
   `src/` folder. Add `@import './ichimatsu.css';` to the start of your
   app's global `src/styles.css`. To use a different theme, copy and import
   that theme's full stylesheet instead; load only one.
3. Copy `project-name.component.ts` beside your standalone parent component.
   Import it and add it to the parent's `imports`, as in this example:

```ts
import { Component } from '@angular/core';
import { ProjectNameComponent } from './project-name.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProjectNameComponent],
  template: `<app-project-name idPrefix="project"></app-project-name>`,
})
export class AppComponent {}
```

For repeated forms, assign each a different, stable ID prefix without spaces
(e.g. `project-a` and `project-b`), including in server-rendered markup.
Angular owns this form's behavior; no theme JavaScript or wrapper package is
needed. Set `data-theme="day"`, `"night"`, `"evening"` or `"bright"` on
`<html>` to change appearance. The form does not send or save the name.

Apps already using the Angular wrapper can use its components instead:

```ts
import { NdsButton, NdsTextField, NdsDialog } from '@nirmal/design-system-angular';

@Component({
  imports: [NdsButton, NdsTextField, NdsDialog, ReactiveFormsModule],
  template: `
    <nds-text-field label="Name" help="Your full name" [formControl]="name" />
    <button ndsButton variant="primary" iconStart="plus" (click)="open.set(true)">Add</button>
    <nds-dialog [(open)]="open" title="Saved">Your story is safe.</nds-dialog>`,
})
export class Signup { name = new FormControl(''); open = signal(false); }
```

Native elements keep their tag and take an attribute (`button[ndsButton]`, `a[ndsLink]`, `svg[ndsIcon]`, `nav[ndsPagination]`, `li[ndsListItem]`); composite controls are elements (`nds-text-field`, `nds-calendar`, `nds-menu`). Every form control works with `ngModel` and reactive forms, and exposes a signal model too (`[(value)]`, `[(checked)]`). Content goes in by projection: `[ndsNavActions]`, `[ndsDialogFoot]`, `ng-template[ndsTabPanel]`, `ng-template[ndsCell]`. A string child is not wrapped in a paragraph as in React and Vue, so write `<p>` where the docs show one.

## What is checked

From this folder, `npm install`, then:

- `npm run build` builds all four packages into their `dist/`.
- `npm test` renders 49 shared fixtures in React, Vue and Angular on the server and checks that:
  - all three give the same elements, classes, roles and ARIA;
  - every class exists in the theme CSS or the documented markup;
  - ids are unique and every `for`, `aria-labelledby`, `aria-describedby`, `aria-controls` and `popovertarget` points at an element;
  - every field has a label and every button, link and named role has an accessible name;
  - ARIA attributes and roles are valid, no tabindex is positive, and decorative SVGs are hidden.

The colour contrast check stays in the root: `npm test` there checks 228 pairs in each theme.
