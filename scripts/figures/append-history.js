#!/usr/bin/env node
// Yield Tracker history: for every row whose rate changed (or that was dropped) since <base-ref>, append the old
// { d: <old checkedOn>, r: <old rate> } to data/yields/history.json under the row id, so the sparkline keeps it.
// Run it after editing data/yields/*.json and before node scripts/yields/build.js. Safe to re-run (no duplicates).
//   node scripts/figures/append-history.js [base-ref]   (default origin/main)
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const base = process.argv[2] || 'origin/main';
const FILES = ['digital.json', 'traditional.json', 'usd.json', 'cex.json']; // same order as scripts/yields/build.js
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

function rowsById(readFile) {
  const ids = new Set();
  const out = new Map();
  for (const f of FILES) {
    for (const r of readFile(f) || []) {
      let id = slug(`${r.provider}-${r.product}`);
      while (ids.has(id)) id += '-x';
      ids.add(id);
      out.set(id, r);
    }
  }
  return out;
}
const atBase = (f) => {
  try { return JSON.parse(execFileSync('git', ['show', `${base}:data/yields/${f}`], { cwd: ROOT, encoding: 'utf8' })); } catch { return null; }
};
const now = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'yields', f), 'utf8'));

const before = rowsById(atBase);
const after = rowsById(now);
const HP = path.join(ROOT, 'data', 'yields', 'history.json');
const history = JSON.parse(fs.readFileSync(HP, 'utf8'));
let added = 0;
for (const [id, old] of before) {
  if (old.rate == null || !old.checkedOn) continue;
  const cur = after.get(id);
  if (cur && cur.rate === old.rate) continue; // unchanged rate: nothing to keep
  if (cur && cur.checkedOn === old.checkedOn) continue; // same-day correction: the old reading was superseded, not a point in time
  const list = history[id] || (history[id] = []);
  if (list.some((p) => p.d === old.checkedOn)) continue;
  list.push({ d: old.checkedOn, r: old.rate });
  list.sort((a, b) => (a.d < b.d ? -1 : 1));
  added++;
  console.log(`${id}: kept ${old.rate} (${old.checkedOn})${cur ? ` → ${cur.rate}` : ' (row dropped)'}`);
}
fs.writeFileSync(HP, JSON.stringify(history, null, 1) + '\n');
console.log(`history.json: ${added} point(s) added`);
