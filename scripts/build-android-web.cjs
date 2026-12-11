#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
const files = [
  'index.html',
  'bank.js',
  'stories.js',
  'theme.css',
  'manifest.webmanifest',
  'sw.js',
  'assets/verde-avatar.svg',
  'icons/icon.svg'
];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const file of files) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) throw new Error('Missing Android web asset: ' + file);
  const target = path.join(out, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
}
console.log(JSON.stringify({ staged: files, output: 'www', count: files.length }, null, 2));
