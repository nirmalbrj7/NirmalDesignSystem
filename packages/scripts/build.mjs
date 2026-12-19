// Builds the core, React, Vue and Angular packages into each package's dist/.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, symlinkSync, lstatSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The compilers are started through Node itself: the shims in node_modules/.bin do not run this way on Windows.
const BIN = { tsc: 'typescript/bin/tsc', ngc: '@angular/compiler-cli/bundles/src/bin/ngc.js' };
const run = (args) => { console.log('>', args.join(' ')); execFileSync(process.execPath, args, { cwd: root, stdio: 'inherit' }); };
const compile = (name, pkg) => run([path.join('node_modules', BIN[name]), '-p', pkg]);

// Let the packages import each other by name (npm install removes these links).
mkdirSync(path.join(root, 'node_modules/@nirmal'), { recursive: true });
for (const p of ['core', 'react', 'vue', 'angular']) {
  const link = path.join(root, `node_modules/@nirmal/design-system-${p}`);
  try { lstatSync(link); rmSync(link, { recursive: true, force: true }); } catch {}
  // A junction needs no administrator rights on Windows; other systems ignore the type.
  symlinkSync(process.platform === 'win32' ? path.join(root, p) : `../../${p}`, link, 'junction');
}

run(['scripts/gen-icons.mjs']);
for (const p of ['core', 'react', 'vue', 'angular']) rmSync(path.join(root, p, 'dist'), { recursive: true, force: true });
compile('tsc', 'core');
compile('tsc', 'react');
compile('tsc', 'vue');
compile('ngc', 'angular');
console.log('Built core, React, Vue and Angular into packages/*/dist');
