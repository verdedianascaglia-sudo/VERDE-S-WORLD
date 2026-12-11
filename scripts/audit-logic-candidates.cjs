#!/usr/bin/env node
// Heuristic review queue only. A matching template and answer is not proof of a semantic duplicate.
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(new URL('../bank.js', `file://${__filename}`), 'utf8');
const sandbox = {};
vm.runInNewContext(source + '\n;globalThis.__BANK = BANK;', sandbox);
const bank = sandbox.__BANK;
const normalize = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase()
  .replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim();
const template = value => normalize(value).replace(/\d+(?:[.,]\d+)?/g, '#');
const groups = new Map();
for (const q of bank.brain || []) {
  const key = template(q.q) + ' || ' + normalize(q.a);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(q);
}
const candidates = [...groups.values()].filter(group => group.length > 1)
  .sort((a, b) => b.length - a.length || a[0].id.localeCompare(b[0].id));
const byTemplate = {};
for (const group of candidates) {
  const key = template(group[0].q);
  byTemplate[key] ||= { groups: 0, records: 0 };
  byTemplate[key].groups++;
  byTemplate[key].records += group.length;
}
const report = {
  areaRecords: (bank.brain || []).length,
  candidateGroups: candidates.length,
  candidateRecords: candidates.reduce((sum, group) => sum + group.length, 0),
  byTemplate,
  groups: candidates.map(group => ({
    template: template(group[0].q),
    answer: group[0].a,
    ids: group.map(q => q.id),
    questions: group.map(q => q.q)
  })),
  note: 'Triage only: distinct operands can make these legitimate arithmetic practice items. Human pedagogical review is required.'
};
console.log(JSON.stringify(report, null, 2));
