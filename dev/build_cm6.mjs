#!/usr/bin/env node
// Maintainer script: build split ESM CodeMirror 6 bundle into static/cm6/ (single shared @codemirror/state).
import {execFileSync} from 'node:child_process';
import {mkdtempSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'static', 'cm6');
const deps = {
  '@codemirror/state': '6.5.2',
  '@codemirror/view': '6.36.5',
  '@codemirror/language': '6.11.0',
  '@codemirror/lang-python': '6.1.7',
  '@codemirror/commands': '6.8.1',
  '@codemirror/autocomplete': '6.18.6',
  '@codemirror/search': '6.5.10',
  '@codemirror/lang-markdown': '6.3.2',
  '@lezer/highlight': '1.2.5',
  '@lezer/common': '1.2.3',
  '@lezer/markdown': '1.8.1',
  '@codemirror/lang-javascript': '^6.2.0',
  '@codemirror/lang-html': '^6.4.0',
  '@codemirror/lang-css': '^6.3.0',
  '@codemirror/lang-json': '^6.0.1',
  '@codemirror/lang-sql': '^6.8.0',
  '@codemirror/lang-xml': '^6.1.0',
  '@codemirror/lang-yaml': '^6.1.0',
  '@codemirror/lang-rust': '^6.0.1',
  '@codemirror/lang-cpp': '^6.0.2',
  '@codemirror/legacy-modes': '6.5.1',
  esbuild: '^0.25.0',
};

const tmp = mkdtempSync(join(tmpdir(), 'craft-cm6-'));
try {
  const overrides = Object.fromEntries(['@codemirror/state', '@codemirror/view', '@codemirror/language', '@codemirror/autocomplete', '@lezer/highlight', '@lezer/common', '@lezer/markdown'].map(k => [k, deps[k]]));
  writeFileSync(join(tmp, 'package.json'), JSON.stringify({name: 'craft-cm6-build', private: true, type: 'module', dependencies: deps, overrides}, null, 2));
  execFileSync('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error'], {cwd: tmp, stdio: 'inherit'});

  const entryDir = join(tmp, 'entries');
  mkdirSync(entryDir, {recursive: true});
  writeFileSync(join(entryDir, 'core.js'), [
    "export * as state from '@codemirror/state';",
    "export * as view from '@codemirror/view';",
    "export * as lang from '@codemirror/language';",
    "export * as python from '@codemirror/lang-python';",
    "export * as cmds from '@codemirror/commands';",
    "export * as ac from '@codemirror/autocomplete';",
    "export * as search from '@codemirror/search';",
    "export * as hl from '@lezer/highlight';",
    "export * as md from '@codemirror/lang-markdown';",
    "export * as lezerMd from '@lezer/markdown';",
  ].join('\n') + '\n');

  const langs = {
    javascript: '@codemirror/lang-javascript',
    html: '@codemirror/lang-html',
    css: '@codemirror/lang-css',
    json: '@codemirror/lang-json',
    sql: '@codemirror/lang-sql',
    xml: '@codemirror/lang-xml',
    yaml: '@codemirror/lang-yaml',
    rust: '@codemirror/lang-rust',
    cpp: '@codemirror/lang-cpp',
    shell: '@codemirror/legacy-modes/mode/shell',
  };
  const entries = [join(entryDir, 'core.js')];
  for (const [k, pkg] of Object.entries(langs)) {
    const p = join(entryDir, `lang-${k}.js`);
    writeFileSync(p, `export * from '${pkg}';\n`);
    entries.push(p);
  }

  rmSync(outDir, {recursive: true, force: true});
  mkdirSync(outDir, {recursive: true});
  const esbuildBin = join(tmp, 'node_modules', '.bin', 'esbuild');
  execFileSync(esbuildBin, [
    ...entries,
    '--bundle', '--splitting', '--format=esm', '--target=es2022', '--minify',
    `--outdir=${outDir}`, '--chunk-names=chunk-[hash]',
  ], {cwd: tmp, stdio: 'inherit'});

  const files = readdirSync(outDir).sort();
  let total = 0;
  for (const f of files) {
    const sz = statSync(join(outDir, f)).size;
    total += sz;
    console.log(`  ${f.padEnd(28)} ${(sz / 1024).toFixed(1).padStart(7)} KB`);
  }
  console.log(`Built ${files.length} static/cm6/ ESM files (${(total / 1024).toFixed(1)} KB total)`);
} finally {
  rmSync(tmp, {recursive: true, force: true});
}
