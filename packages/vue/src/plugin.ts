import type { App, Component } from 'vue';
import * as brand from './brand.js';
import * as actions from './actions.js';
import * as inputs from './inputs.js';
import * as selection from './selection.js';
import * as content from './content.js';
import * as navigation from './navigation.js';
import * as feedback from './feedback.js';
import * as overlays from './overlays.js';
import * as data from './data.js';
import * as records from './records.js';
import * as spatial from './spatial.js';
import * as page from './page.js';

/** app.use(NirmalDesignSystem) registers every component globally as Nds<Name>, for example <NdsButton>. */
export const NirmalDesignSystem = {
  install(app: App) {
    for (const mod of [brand, actions, inputs, selection, content, navigation, feedback, overlays, data, records, spatial, page]) {
      for (const [key, value] of Object.entries(mod)) {
        if (/^[A-Z]/.test(key) && value && typeof value === 'object' && 'setup' in (value as object)) app.component('Nds' + key, value as Component);
      }
    }
  },
};
