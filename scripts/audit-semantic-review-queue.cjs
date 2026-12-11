#!/usr/bin/env node
// Non-blocking triage: flags repeated question templates after replacing numeric tokens.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'bank.js'), 'utf8');
const sandbox = {};
vm.runInNewContext(source + String.fromCharCode(10) + ';globalThis.__BANK = BANK;', sandbox);
const bank = sandbox.__BANK;
const normalize = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase()
  .replace(/[’‘`]/g, "'").replace(/[0-9]+(?:[.,][0-9]+)?/g, '#').replace(/\s+/g, ' ').trim();
const groups = new Map();
for (const q of bank.brain || []) {
  const key = normalize(q.q);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(q);
}
const candidates = [...groups.values()].filter(g => g.length > 1);
const ids = candidates.flat().map(q => q.id).sort();
const queue = fs.readFileSync(path.join(root, 'docs', 'SEMANTIC-REVIEW-QUEUE.csv'), 'utf8');
const queuedIds = [...queue.matchAll(/"(brain-[0-9]{4})"/g)].map(m => m[1]).sort();
const uniqueQueue = [...new Set(queuedIds)].sort();
const missing = ids.filter(id => !uniqueQueue.includes(id));
const stale = uniqueQueue.filter(id => !ids.includes(id));
const report = {
  areaRecords: (bank.brain || []).length,
  candidateFamilies: candidates.length,
  candidateRecords: ids.length,
  queueUniqueIds: uniqueQueue.length,
  familySizes: candidates.map(g => g.length).sort((a,b) => b-a),
  missingFromQueue: missing,
  staleQueueIds: stale,
  passed: ids.length === uniqueQueue.length && missing.length === 0 && stale.length === 0,
  note: 'Triage only. Repeated numeric templates are not automatically semantic duplicates; human review is required.'
};
console.log(JSON.stringify(report, null, 2));
if (!report.passed) process.exitCode = 1;
