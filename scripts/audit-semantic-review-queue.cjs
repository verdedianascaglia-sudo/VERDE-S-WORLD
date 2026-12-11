#!/usr/bin/env node
// Non-blocking triage: flags repeated question templates after replacing numeric tokens.
const fs = require('node:fs');
const vm = require('node:vm');
const root = new URL('..', `file://${__filename}`);
const source = fs.readFileSync(new URL('../bank.js', `file://${__filename}`), 'utf8');
const sandbox = {};
vm.runInNewContext(source + '\\n;globalThis.__BANK = BANK;', sandbox);
const bank = sandbox.__BANK;
const normalize = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase()
  .replace(/[’‘`]/g, "'").replace(/\\d+(?:[.,]\\d+)?/g, '#').replace(/\\s+/g, ' ').trim();
const groups = new Map();
for (const q of bank.brain || []) {
  const key = normalize(q.q);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(q);
}
const candidates = [...groups.values()].filter(g => g.length > 1);
const ids = candidates.flat().map(q => q.id).sort();
const queuePath = new URL('../docs/SEMANTIC-REVIEW-QUEUE.csv', `file://${__filename}`);
const queue = fs.readFileSync(queuePath, 'utf8');
const queuedIds = [...queue.matchAll(/"(brain-\\d{4})"/g)].map(m => m[1]).sort();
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
