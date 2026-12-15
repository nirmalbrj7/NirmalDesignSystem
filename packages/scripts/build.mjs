// Builds the core, React, Vue and Angular packages into each package's dist/.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, symlinkSync, lstatSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = (name) => path.join(root, 'node_modules/.bin', name);
const run = (cmd, args) => { console.log('>', path.basename(cmd), args.join(' ')); execFileSync(cmd, args, { cwd: root, stdio: 'inherit' }); };

// Let the packages import each other by name (npm install removes these links).
mkdirSync(path.join(root, 'node_modules/@nirmal'), { recursive: true });
for (const p of ['core', 'react', 'vue', 'angular']) {
  const link = path.join(root, `node_modules/@nirmal/design-system-${p}`);
  try { lstatSync(link); rmSync(link, { recursive: true, force: true }); } catch {}
  symlinkSync(`../../${p}`, link);
}

run(process.execPath, ['scripts/gen-icons.mjs']);
for (const p of ['core', 'react', 'vue', 'angular']) rmSync(path.join(root, p, 'dist'), { recursive: true, force: true });
run(bin('tsc'), ['-p', 'core']);
run(bin('tsc'), ['-p', 'react']);
run(bin('tsc'), ['-p', 'vue']);
run(bin('ngc'), ['-p', 'angular']);
console.log('Built core, React, Vue and Angular into packages/*/dist');
