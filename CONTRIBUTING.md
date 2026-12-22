# Contributing

For a new component or change to shared tokens or behavior, [open an issue](https://github.com/nirmalbrj7/NirmalDesignSystem/issues/new) first. Describe the task and what existing patterns don't cover.

1. Fork the repository and branch from `main`.
2. At the root, run `npm ci`, `npm run build` and `npm test`.
3. Serve the checkout using `python3 -m http.server 8000` and open `http://localhost:8000/site/`. Edit source in `src/` and regenerate `dist/` and `site/`.
4. For adapter changes, also run `npm ci`, `npm run build` and `npm test` from `packages/`.

Use shared semantic tokens and check all five themes and four appearance modes. Test keyboard and visible focus, narrow and wide layouts, and applicable error and disabled states. Check reduced motion and forced colors where relevant. Update the playground as needed.

In the PR, explain the user problem and report the checks you ran. Include before-and-after screenshots for visual changes, using only synthetic or public data. Contributions are offered under [Apache 2.0](LICENSE); disclose any third-party material and its license. See the [code of conduct](CODE_OF_CONDUCT.md).
