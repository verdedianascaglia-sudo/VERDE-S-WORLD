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
const englishItalianTerms = new Set("mela cane scuola rosso rossa blu giallo acqua succo latte pane finestra porta sedia tavolo felice arrabbiato triste stanco insegnante cuoco pilota medico bello bella brutto brutta farfalla formica ape ragno sopra sotto davanti silenzioso rumoroso affamato assetato freddo figlia madre figlio sorella nuvola neve pioggia vento ponte strada fiume treno sempre ieri mai mattina sera pomeriggio notte perché".split(" "));
const hasItalianWord = value => String(value || "").toLocaleLowerCase().split(/[^a-zà-ÿ]+/i).some(word => englishItalianTerms.has(word));
for (const q of bank.en || []) for (const [field, value] of [["q",q.q],["a",q.a],["why",q.why],...(q.opts||[]).map((v,i)=>["option"+i,v])]) if (hasItalianWord(value)) failures.push("english-italian-content:" + q.id + ":" + field);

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
function checkExact(id, question, answer, expected) {
  counts.arithmeticChecks++;
  if (String(answer).trim() !== String(expected).trim()) {
    counts.arithmeticMismatches++;
    failures.push('logic-answer-mismatch:' + id + ':' + question + ':' + answer + ':expected-' + expected);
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
  if (q.id === 'brain-0101') { check(q.id, q.q, q.a, 47); continue; }
  if (q.id === 'brain-0104') { checkExact(q.id, q.q, q.a, '30'); continue; }
  if (q.id === 'brain-0107') { checkExact(q.id, q.q, q.a, 'They weigh the same'); continue; }
  m = q.q.match(/^A clock shows (\d{1,2}):(\d{2})\. What time will it show (\d+) minutes later\?/);
  if (m) {
    const total = Number(m[1]) * 60 + Number(m[2]) + Number(m[3]);
    const minutes = total % 60, hours = Math.floor(total / 60) % 12 || 12;
    checkExact(q.id, q.q, q.a, String(hours) + ':' + String(minutes).padStart(2, '0'));
    continue;
  }
  if (q.id === 'brain-0110') { checkExact(q.id, q.q, q.a, '18 + 21'); continue; }
  if (q.id === 'brain-0113') { checkExact(q.id, q.q, q.a, '8 + 9 = 17'); continue; }
  if (q.id === 'brain-0116') { checkExact(q.id, q.q, q.a, '247'); continue; }
  if (q.id === 'brain-0119') { checkExact(q.id, q.q, q.a, '9'); continue; }
  if (q.id === 'brain-0122') { checkExact(q.id, q.q, q.a, '5 tens'); continue; }
  m = q.q.match(/^A tray has (\d+) rows of (\d+) biscuits\. (\d+) biscuits are eaten\./);
  if (m) { check(q.id, q.q, q.a, Number(m[1]) * Number(m[2]) - Number(m[3])); continue; }
  m = q.q.match(/^Mila has (\d+) beads\. She uses (\d+) for a bracelet and (\d+) for a necklace/);
  if (m) { check(q.id, q.q, q.a, Number(m[1]) - Number(m[2]) - Number(m[3])); continue; }
  m = q.q.match(/^A class has (\d+) crayons\. They are shared equally among (\d+) tables/);
  if (m) { check(q.id, q.q, q.a, Number(m[1]) / Number(m[2])); continue; }
  m = q.q.match(/^A book has (\d+) pages\. Leo reads (\d+) pages on Monday and (\d+) on Tuesday/);
  if (m) { check(q.id, q.q, q.a, Number(m[1]) - Number(m[2]) - Number(m[3])); continue; }
  m = q.q.match(/^A train leaves at (\d{1,2}):(\d{2}) and arrives (\d+) minutes later/);
  if (m) {
    const total = Number(m[1]) * 60 + Number(m[2]) + Number(m[3]);
    const minutes = total % 60, hours = Math.floor(total / 60) % 24;
    checkExact(q.id, q.q, q.a, String(hours).padStart(2, '0') + ':' + String(minutes).padStart(2, '0'));
    continue;
  }
  if (q.id === 'brain-0211') { checkExact(q.id, q.q, q.a, '4 cm × 6 cm'); continue; }
  m = q.q.match(/^A jar has (\d+) buttons\. Nine are red and seven are blue/);
  if (m) { check(q.id, q.q, q.a, Number(m[1]) - 9 - 7); continue; }
  m = q.q.match(/^A ribbon is (\d+) centimetres long\. Sara cuts off (\d+) centimetres and then (\d+) centimetres/);
  if (m) { checkExact(q.id, q.q, q.a, (Number(m[1]) - Number(m[2]) - Number(m[3])) + ' cm'); continue; }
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
