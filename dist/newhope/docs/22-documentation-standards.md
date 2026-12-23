# Documentation standards

How Nirmal documents themes, tokens and components, so every page reads the same and stays true to the code. Theme: NewHope, release 0.8.0.

## Where documentation lives

- **Tokens and foundations**: generated from `src/themes/<theme>.json`, `src/themes/<theme>.md` and `src/foundations.json` into `dist/<theme>/docs/`. Never edit generated files; edit the source and run `npm run build`.
- **Components**: one section per component in `src/components/NN-group.md`, with prose, a live `html preview` and its `css`. The site, the Figma file and the framework packages all read from these.
- **Framework packages**: TSDoc comments on every exported component and prop in `packages/react`, `packages/vue` and `packages/angular`. The same fixture renders in all three and is checked by `npm run check` in `packages/`.
- **Changes**: every release adds an entry to `CHANGELOG.md` that says what was added, changed or removed, and what people must do.

## Every component section has

1. **One-sentence purpose**: what it is for and when to use it, starting with a noun phrase ("A single headline number…").
2. **When not to use it**, if a nearby component is easily confused with it.
3. **Variants and states**, each named by its class or prop.
4. **Content rules**: the words it should hold, with a real example in the product's voice.
5. **Behaviour**: keyboard, focus, live regions and what the script layer (`data-nds-*`) adds.
6. **Accessibility**: what the consumer must provide (labels, captions, alt text).
7. **A live preview** with realistic content, never lorem ipsum, and readable in every mode.
8. **CSS** that uses only semantic tokens: no raw colours, no pixel values that a token covers.

## Writing documentation

- Write for a designer or developer who is new to the system and short on time. Lead with the rule, then the reason.
- Use sentence case, active voice, "you" for the reader, and numerals with units.
- Show, then tell: a working example beats a paragraph.
- Name tokens in code style (`nds-primary`) and components by their name (SyncStatus).
- Keep examples realistic and respectful. In NewHope that means: roof lines, brick courses, the beacon disc and plain shapes in art, and real tasks in copy.
- Document a decision once, where it is made, and link to it elsewhere.

## Review checklist for a documentation change

- [ ] Generated docs rebuilt with `npm run build`; contrast check passes with `npm test`.
- [ ] Every new token has a usage line; every new component has a preview and CSS.
- [ ] Previews checked in Day, Night, Evening and Bright sun, at 320px and at 200 percent zoom.
- [ ] Framework fixtures added and `npm run check` passes in `packages/`.
- [ ] CHANGELOG entry written.
