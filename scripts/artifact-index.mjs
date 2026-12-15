#!/usr/bin/env node
// Writes build/artifact/<theme>/project/design-system.json, the Design System artifact's index,
// from the theme and the asset upload records (build/artifact/<theme>.blobs.jsonl: [group, name, blobId, size] per line).
//   node scripts/artifact-index.mjs ichimatsu [existing-index.json]
// With an existing index (read from the artifact right before publishing), every key it holds is kept
// and only title, groups, assetGroups and lastChange are rewritten.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJSON, write } from './lib.mjs';

const [id, existingPath] = process.argv.slice(2);
if (!id) throw new Error('usage: artifact-index.mjs <theme> [existing-index.json]');
const T = readJSON(`src/themes/${id}.json`);
const blobs = fs.readFileSync(path.join(ROOT, `build/artifact/${id}.blobs.jsonl`), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const GROUPS = [['Logos', 'l'], ['Icons', 's'], ['Illicons', 'm'], ['Illustrations', 'l'], ['Patterns', 'm']];
const key = (n) => n.replace(/[^A-Za-z0-9_./-]/g, (c) => '~' + c.charCodeAt(0).toString(16).padStart(2, '0'));

const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const base = existingPath ? JSON.parse(fs.readFileSync(existingPath, 'utf8')) : {
  v: 3, layout: 'files', createdOnFiles: { v: 1, at: now }, title: T.title, namespace: 'NDS', libraries: [],
  sections: {}, groups: [], assetGroups: {}, blobs: {}, docs: { readme: 'project/README.md', sections: [] },
};
const assetGroups = { ...(base.assetGroups || {}) };
for (const [g, tile] of GROUPS) {
  const files = {};
  const order = [];
  for (const [bg, name, blob, size] of blobs) if (bg === g) { files[key(name)] = { name, blob, size, type: 'image/svg+xml' }; order.push(name); }
  if (order.length) assetGroups[g] = { name: g, tile: (base.assetGroups?.[g]?.tile) || tile, order, files };
}
const index = {
  ...base,
  title: base.title || T.title,
  groups: [...new Set([...GROUPS.map(([g]) => g).filter((g) => assetGroups[g]), ...(base.groups || [])])],
  assetGroups,
  lastChange: { by: 'Nirmal Adhikari', at: now, via: 'Claude Code', note: process.env.NOTE || `${T.title}: tokens, foundations, components and assets from nirmalbrj7/NirmalDesignSystem.` },
};
write(`build/artifact/${id}/project/design-system.json`, JSON.stringify(index, null, 2) + '\n');
console.log(`index: ${Object.values(assetGroups).reduce((n, g) => n + g.order.length, 0)} assets in ${index.groups.length} groups`);
