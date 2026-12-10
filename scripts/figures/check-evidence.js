#!/usr/bin/env node
// Figures evidence check: every figure a run changes must be traceable, so nobody has to re-check the run by hand.
//   node scripts/figures/check-evidence.js [base-ref] [--today YYYY-MM-DD]   (default origin/main, today in Manila)
// Fails when, compared with <base-ref>:
//   Yield rows (data/yields/{digital,traditional,usd,cex}.json)
//   - a rate changed but checkedOn did not move forward (a new number needs a new read date), unless the row was already
//     read today and is corrected today (same-day re-read: no history point, the note still lists it);
//   - checkedOn is in the future or not a YYYY-MM-DD date; source is not an https URL;
//   - a changed or dropped rate's old value { d: old checkedOn, r: old rate } is missing from data/yields/history.json;
//   - a rate goes above 30 % and the row is not a capped promo (that needs a person's judgement: post BLOCKED instead);
//   - the run's evidence note does not name the row (provider and product) and the new rate.
//   TR Score (data/tr-score/YYYY-MM.json, new or changed edition)
//   - reviewedOn / nextUpdate / every stat checkedOn not a real date, or in the future;
//   - a factor score changed but its factorNotes entry did not change or has no https source;
//   - a stat value changed without an https source and a checkedOn on or after the previous edition's reviewedOn;
//   - the evidence note does not name the edition (e.g. 2027-01).
//   Evidence note: a figures run that changes any data file adds exactly one docs/figures/runs/<job>.md.
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const args = process.argv.slice(2);
const ti = args.indexOf('--today');
const todayArg = ti >= 0 ? args.splice(ti, 2)[1] : null;
const base = args[0] || 'origin/main';
const today = todayArg || new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10); // Asia/Manila
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
const mergeBase = git('merge-base', base, 'HEAD').trim();
const atBase = (p) => { try { return JSON.parse(git('show', `${mergeBase}:${p}`)); } catch { return null; } };
const atHead = (p) => { const f = path.join(ROOT, p); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; };

const errors = [];
const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s + 'T00:00:00Z'));
const https = (s) => typeof s === 'string' && /^https:\/\/\S+$/.test(s.trim());
const hasHttps = (s) => typeof s === 'string' && /https:\/\/\S+/.test(s);

const changed = git('diff', '--name-only', mergeBase).split('\n').filter(Boolean);
const untracked = git('ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean);
const touched = [...new Set([...changed, ...untracked])];
const dataTouched = touched.filter((f) => /^data\/(yields|tr-score)\//.test(f));

// ---- evidence note ----
const notes = touched.filter((f) => /^docs\/figures\/runs\/[\w.-]+\.md$/.test(f) && fs.existsSync(path.join(ROOT, f)));
let note = '';
if (dataTouched.length) {
  if (notes.length !== 1) errors.push(`evidence note: expected exactly 1 new docs/figures/runs/<job>.md, found ${notes.length}${notes.length ? ' (' + notes.join(', ') + ')' : ''}`);
  note = notes.map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
}
const low = (s) => String(s).toLowerCase().replace(/\s+/g, ' ');
const noteLow = low(note);
// Rate as written in a note: 3.2 matches "3.2", "3.20", "3.2%"; 15 matches "15", "15.0".
const rateIn = (r) => {
  const s = String(Number(r)).replace('.', '\\.');
  const tail = s.includes('.') ? '0*' : '(\\.0+)?';
  return new RegExp(`(^|[^0-9.])${s}${tail}(?![0-9])`).test(note);
};

// ---- yield rows ----
const FILES = ['digital.json', 'traditional.json', 'usd.json', 'cex.json']; // same order as scripts/yields/build.js
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
function rowsById(read) {
  const ids = new Set(), out = new Map();
  for (const f of FILES) for (const r of read(`data/yields/${f}`) || []) {
    let id = slug(`${r.provider}-${r.product}`);
    while (ids.has(id)) id += '-x';
    ids.add(id);
    out.set(id, { ...r, _file: f });
  }
  return out;
}
const before = rowsById(atBase);
const after = rowsById(atHead);
const history = atHead('data/yields/history.json') || {};
const inHistory = (id, d, r) => (history[id] || []).some((p) => p.d === d && Number(p.r) === Number(r));
const named = (r) => noteLow.includes(low(r.product)) || noteLow.includes(low(`${r.provider} · ${r.product}`));
let rowsChanged = 0;

for (const [id, r] of after) {
  const o = before.get(id);
  const rateChanged = !o || Number(o.rate) !== Number(r.rate) || (o.rate == null) !== (r.rate == null);
  const reRead = !o || o.checkedOn !== r.checkedOn;
  if (reRead) {
    if (!isDate(r.checkedOn)) errors.push(`${id}: checkedOn "${r.checkedOn}" is not YYYY-MM-DD`);
    else if (r.checkedOn > today) errors.push(`${id}: checkedOn ${r.checkedOn} is in the future (today ${today})`);
    if (!https(r.source)) errors.push(`${id}: source is not an https URL`);
  }
  if (!rateChanged) continue;
  rowsChanged++;
  // Same-day correction (row already read today, re-read again today): allowed, and history keeps one point per date.
  const sameDay = o && !reRead && r.checkedOn === today;
  if (o && !reRead && !sameDay) errors.push(`${id}: rate ${o.rate} -> ${r.rate} but checkedOn stayed ${r.checkedOn} (re-read date required)`);
  if (o && isDate(o.checkedOn) && r.checkedOn < o.checkedOn) errors.push(`${id}: checkedOn went backwards (${o.checkedOn} -> ${r.checkedOn})`);
  // Over 30 %: only a capped promo (new-user fixed terms) is normal; anything else needs a person.
  const cappedPromo = r.kind === 'promo' && (r.cap != null || String(r.capText || '').trim() !== '');
  if (r.rate != null && r.rate > 30 && !cappedPromo && !(o && Number(o.rate) === Number(r.rate))) errors.push(`${id}: new rate ${r.rate}% is over 30% and not a capped promo (needs a person: post BLOCKED)`);
  if (o && !sameDay && o.rate != null && o.checkedOn && !inHistory(id, o.checkedOn, o.rate)) errors.push(`${id}: old value {d:${o.checkedOn}, r:${o.rate}} missing from history.json (run scripts/figures/append-history.js)`);
  if (note && !named(r)) errors.push(`${id}: evidence note does not name "${r.provider} · ${r.product}"`);
  else if (note && r.rate != null && !rateIn(r.rate)) errors.push(`${id}: evidence note does not show the new rate ${r.rate}`);
}
// History holds past readings only: one point per date, never a new point on the row's own current read date (build.js
// hides it now, and it would show a superseded value once the row moves on).
const baseHistory = atBase('data/yields/history.json') || {};
for (const [id, pts] of Object.entries(history)) {
  const ds = (pts || []).map((p) => p.d);
  if (new Set(ds).size !== ds.length) errors.push(`history.json ${id}: two points on the same date`);
  const r = after.get(id);
  const had = new Set((baseHistory[id] || []).map((p) => p.d));
  if (r && ds.includes(r.checkedOn) && !had.has(r.checkedOn)) errors.push(`history.json ${id}: new point dated ${r.checkedOn}, the row's own read date (same-day correction: add no history point)`);
}
for (const [id, o] of before) {
  if (after.has(id)) continue;
  rowsChanged++;
  if (o.rate != null && o.checkedOn && !inHistory(id, o.checkedOn, o.rate)) errors.push(`${id}: dropped row's last value {d:${o.checkedOn}, r:${o.rate}} missing from history.json`);
  if (note && !named(o)) errors.push(`${id}: dropped row not listed in the evidence note`);
}

// ---- TR Score ----
let scoreFigures = 0;
const scoreFiles = touched.filter((f) => /^data\/tr-score\/\d{4}-\d{2}\.json$/.test(f) && fs.existsSync(path.join(ROOT, f)));
for (const f of scoreFiles) {
  const s = atHead(f);
  const ed = path.basename(f, '.json');
  let prev = atBase(f);
  if (!prev) {
    const all = fs.readdirSync(path.join(ROOT, 'data/tr-score')).filter((x) => /^\d{4}-\d{2}\.json$/.test(x) && x < ed + '.json').sort();
    prev = all.length ? atHead(`data/tr-score/${all[all.length - 1]}`) : null;
  }
  if (s.edition !== ed) errors.push(`${f}: edition "${s.edition}" does not match the file name`);
  for (const k of ['reviewedOn', 'nextUpdate']) if (!isDate(s[k])) errors.push(`${f}: ${k} "${s[k]}" is not YYYY-MM-DD`);
  if (isDate(s.reviewedOn) && s.reviewedOn > today) errors.push(`${f}: reviewedOn ${s.reviewedOn} is in the future`);
  if (note && !note.includes(ed)) errors.push(`${f}: evidence note does not name edition ${ed}`);
  const since = prev && isDate(prev.reviewedOn) ? prev.reviewedOn : '0000-00-00';
  for (const x of s.exchanges || []) {
    const p = prev && (prev.exchanges || []).find((y) => y.id === x.id);
    for (const [k, v] of Object.entries(x.factors || {})) {
      const pv = p && p.factors ? p.factors[k] : undefined;
      if (pv === undefined || pv === v) continue;
      scoreFigures++;
      const n = (x.factorNotes || {})[k];
      const pn = p && p.factorNotes ? p.factorNotes[k] : undefined;
      if (!n || n === pn) errors.push(`${x.id}.${k}: score ${pv} -> ${v} without a new factorNotes.${k}`);
      else if (!hasHttps(n)) errors.push(`${x.id}.${k}: factorNotes.${k} has no https source`);
      if (note && !noteLow.includes(low(x.name))) errors.push(`${x.id}.${k}: evidence note does not name ${x.name}`);
    }
    for (const st of x.stats || []) {
      const ps = p && (p.stats || []).find((y) => y.label === st.label);
      if (st.checkedOn !== undefined && !isDate(st.checkedOn)) errors.push(`${x.id} stat "${st.label}": checkedOn "${st.checkedOn}" is not YYYY-MM-DD`);
      else if (st.checkedOn && st.checkedOn > today) errors.push(`${x.id} stat "${st.label}": checkedOn ${st.checkedOn} is in the future`);
      if (!ps || ps.value === st.value) continue;
      scoreFigures++;
      if (!https(st.source)) errors.push(`${x.id} stat "${st.label}": ${ps.value} -> ${st.value} without an https source`);
      if (!st.checkedOn || st.checkedOn < since) errors.push(`${x.id} stat "${st.label}": changed but checkedOn ${st.checkedOn} is before the last edition (${since})`);
      if (st.carried === true) errors.push(`${x.id} stat "${st.label}": value changed but marked carried`);
    }
    if (note && p && typeof p.score === 'number' && typeof x.score === 'number' && p.score !== x.score) {
      scoreFigures++;
      const a = p.score.toFixed(1), b = x.score.toFixed(1);
      const shown = note.split('\n').some((l) => l.includes(x.name) && new RegExp(`${a.replace('.', '\\.')}\\s*(→|->)\\s*${b.replace('.', '\\.')}`).test(l));
      if (!shown) errors.push(`${x.id}: score ${a} -> ${b} not shown in the evidence note as "${x.name} … ${a} → ${b}"`);
    }
    if (x.newsDate && (!isDate(x.newsDate) || x.newsDate > today)) errors.push(`${x.id}: newsDate "${x.newsDate}" is not a past YYYY-MM-DD date`);
    if (x.news && p && x.news !== p.news && !https(x.newsSource)) errors.push(`${x.id}: news changed without an https newsSource`);
  }
}

if (errors.length) {
  console.error(`Figures evidence check: FAIL (${errors.length}) vs ${base} (today ${today})`);
  errors.slice(0, 80).forEach((e) => console.error('- ' + e));
  if (errors.length > 80) console.error(`- … ${errors.length - 80} more`);
  process.exit(1);
}
console.log(`Figures evidence check: PASS (${rowsChanged} yield row(s) changed, ${scoreFigures} TR Score figure(s) changed, note: ${notes[0] || 'none needed'})`);
