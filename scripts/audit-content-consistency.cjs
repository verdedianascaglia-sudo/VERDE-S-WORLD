#!/usr/bin/env node
// Lightweight language-contamination and arithmetic consistency guard.
// It is not a native-speaker review or a complete semantic validator.
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(new URL('../bank.js', `file://${__filename}`), 'utf8');
const sandbox = {};
vm.runInNewContext(source + '\n;globalThis.__BANK = BANK;', sandbox);
const bank = sandbox.__BANK;
const forbidden = {
  pl: /\b(?:perché|quindi|diciamo|articolo|femminile|maschile|nome|verbo|frase|risposta|scegli|completa|quale|sono|della|delle|degli)\b/i,
  en: /\b(?:ponieważ|dlatego|mówimy|artykuł|rodzaj|rzeczownik|czasownik|zdanie|odpowiedź|wybierz|uzupełnij|który|która|jest|są|tego|też)\b/i
};
const failures = [];
const counts = { plScanned: 0, enScanned: 0, languageMarkerHits: 0, arithmeticChecks: 0, arithmeticMismatches: 0 };
for (const area of ['pl', 'en']) {
  for (const q of bank[area] || []) {
    counts[area + 'Scanned']++;
    const values = [q.q, q.a, q.why, ...(q.opts || [])];
    for (const value of values) {
      if (forbidden[area].test(String(value ?? ''))) {
        counts.languageMarkerHits++;
        failures.push(area + '-foreign-language-marker:' + q.id);
        break;
      }
    }
  }
}
function check(id, question, answer, expected) {
  counts.arithmeticChecks++;
  if (!Number.isFinite(expected) || Number(answer) !== expected) {
    counts.arithmeticMismatches++;
    failures.push('logic-arithmetic-mismatch:' + id + ':' + question + ':' + answer + ':expected-' + expected);
  }
}
for (const q of bank.brain || []) {
  let m = q.q.match(/^What is (\d+) ([+−×x÷]) (\d+)\?$/);
  if (m) {
    const x = Number(m[1]), y = Number(m[3]);
    const expected = m[2] === '+' ? x + y : m[2] === '−' ? x - y : m[2] === '÷' ? x / y : x * y;
    check(q.id, q.q, q.a, expected);
    continue;
  }
  m = q.q.match(/^There are (\d+) bags with (\d+) marbles in each bag/);
  if (m) { check(q.id, q.q, q.a, Number(m[1]) * Number(m[2])); continue; }
  m = q.q.match(/^You have (\d+) stickers and share them equally among (\d+) friends/);
  if (m) { check(q.id, q.q, q.a, Number(m[1]) / Number(m[2])); continue; }
  m = q.q.match(/^What number comes next\? (.+?)(?:,?\s*…|,?\s*\.\.\.)$/);
  if (m) {
    const values = m[1].match(/\d+/g)?.map(Number) || [];
    if (values.length >= 3) {
      const differences = values.slice(1).map((v, i) => v - values[i]);
      if (differences.every(v => v === differences[0])) check(q.id, q.q, q.a, values.at(-1) + differences[0]);
      else {
        const ratios = values.slice(1).map((v, i) => v / values[i]);
        if (ratios.every(v => v === ratios[0]) && Number.isInteger(values.at(-1) * ratios[0])) check(q.id, q.q, q.a, values.at(-1) * ratios[0]);
      }
    }
  }
}
console.log(JSON.stringify({ ...counts, passed: failures.length === 0, failures }, null, 2));
if (failures.length) process.exitCode = 1;
