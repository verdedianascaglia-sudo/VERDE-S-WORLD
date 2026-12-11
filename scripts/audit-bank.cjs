#!/usr/bin/env node
// Run with: node scripts/audit-bank.cjs
// Structural QA only: this does not certify pedagogy or native-speaker quality.
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(new URL('../bank.js', `file://${__filename}`), 'utf8');
const sandbox = {};
vm.runInNewContext(source + '\n;globalThis.__BANK = BANK;', sandbox);
const bank = sandbox.__BANK;
const areas = ['it', 'pl', 'en', 'brain'];
const expected = 400;
const normalize = value => String(value ?? '')
  .normalize('NFKC').toLocaleLowerCase()
  .replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim();
const placeholder = value => /^opzione\s*\d+$/i.test(String(value ?? '').trim())
  || /^option\s*\d+$/i.test(String(value ?? '').trim())
  || /^odpowiedź\s*\d+$/i.test(String(value ?? '').trim());

let failed = false;
for (const area of areas) {
  const rows = Array.isArray(bank[area]) ? bank[area] : [];
  const questions = new Set();
  const ids = new Set();
  const issues = { duplicateQuestion: 0, duplicateId: 0, missingAnswer: 0, placeholder: 0, malformed: 0 };
  for (const q of rows) {
    if (!q || typeof q !== 'object' || !q.q || !q.a || !Array.isArray(q.opts) || !q.why) {
      issues.malformed++;
      continue;
    }
    const normalized = normalize(q.q);
    if (questions.has(normalized)) issues.duplicateQuestion++;
    questions.add(normalized);
    if (ids.has(q.id)) issues.duplicateId++;
    ids.add(q.id);
    if (!q.opts.some(option => normalize(option) === normalize(q.a))) issues.missingAnswer++;
    if (q.opts.some(placeholder)) issues.placeholder++;
  }
  const unique = questions.size;
  const ok = rows.length === expected && unique === expected &&
    Object.values(issues).every(value => value === 0);
  if (!ok) failed = true;
  console.log(JSON.stringify({ area, records: rows.length, uniqueQuestions: unique, issues, pass: ok }));
}
if (failed) process.exitCode = 1;
