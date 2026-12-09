#!/usr/bin/env node
// TR Score: apply the latest edition in data/tr-score/YYYY-MM.json to the #exchanges section of
// content/legacy-after-programs.html. It only rewrites text and numbers inside the existing markup
// (seal, eyebrow, dates, rank, tagline, news, score ring, label, pros, cons, stats) and the card order.
// The referral stubs (codes, links, rebates) are copied byte-for-byte. Nothing else in the file changes.
//
//   node scripts/tr-score/apply.js           # validate the edition and write the HTML
//   node scripts/tr-score/apply.js --check   # validate only; exit 1 if invalid or the HTML is out of date
//   --edition YYYY-MM                        # use that edition instead of the newest (round-trip tests)
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA_DIR = path.join(ROOT, 'data', 'tr-score');
const HTML = path.join(ROOT, 'content', 'legacy-after-programs.html');
const CHECK = process.argv.includes('--check');

const IDS = ['okx', 'binance', 'bybit', 'bitget', 'gate', 'mexc'];
const FACTORS = ['fees', 'liquidity', 'features', 'safety', 'platform'];
const LIMITS = { news: 44, pro: 34, con: 34, tagline: 40, statLabel: 12, statValue: 8 };
const errors = [];
const err = (m) => errors.push(m);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '');
const isUrl = (s) => /^https?:\/\/\S+$/.test(s || '');

function latestEdition() {
  const ai = process.argv.indexOf('--edition');
  const files = fs.readdirSync(DATA_DIR).filter((f) => /^\d{4}-\d{2}\.json$/.test(f)).sort();
  if (!files.length) throw new Error('No edition file in data/tr-score/');
  const file = ai > 0 ? `${process.argv[ai + 1]}.json` : files[files.length - 1];
  return { file, data: JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8')) };
}

function labelFor(rank, score) {
  if (rank === 1) return 'Top pick';
  if (score >= 4.0) return 'Excellent';
  if (score >= 3.5) return 'Good';
  return 'Fair';
}

function validate(ed, file) {
  if (ed.edition !== file.replace('.json', '')) err(`edition "${ed.edition}" must match the file name ${file}`);
  for (const k of ['editionLabel', 'sealMonth', 'sealYear', 'reviewedLabel', 'nextUpdateLabel']) if (!ed[k]) err(`missing ${k}`);
  if (!/^[A-Z]{3}$/.test(ed.sealMonth || '')) err('sealMonth must be 3 capital letters, e.g. DEC');
  if (!isDate(ed.reviewedOn) || !isDate(ed.nextUpdate)) err('reviewedOn and nextUpdate must be YYYY-MM-DD');
  if (ed.nextUpdate <= ed.reviewedOn) err('nextUpdate must be after reviewedOn');
  const list = ed.exchanges || [];
  const ids = list.map((x) => x.id).sort().join(',');
  if (ids !== [...IDS].sort().join(',')) err(`exchanges must be exactly: ${IDS.join(', ')}`);
  list.forEach((x, i) => {
    const at = `${x.id || '#' + i}`;
    if (x.rank !== i + 1) err(`${at}: rank ${x.rank} but listed at position ${i + 1}`);
    let sum = 0;
    if (ed.factorsRecorded === false) sum = Math.round(x.score * 10); // archived edition from before factor scores were stored
    else for (const f of FACTORS) {
      const v = x.factors && x.factors[f];
      if (typeof v !== 'number' || v < 0 || v > 10) err(`${at}: factor ${f} must be a number 0–10`);
      else sum += v;
    }
    const score = Math.round(sum) / 10;
    if (Math.abs(score - x.score) > 0.051) err(`${at}: score ${x.score} but factors give ${score.toFixed(1)}`);
    if (i > 0 && x.score > list[i - 1].score) err(`${at}: ranked below a lower score`);
    if (x.label !== labelFor(x.rank, x.score)) err(`${at}: label "${x.label}" should be "${labelFor(x.rank, x.score)}"`);
    if (!x.tagline || x.tagline.length > LIMITS.tagline) err(`${at}: tagline missing or over ${LIMITS.tagline} chars`);
    if (!x.news || x.news.length > LIMITS.news) err(`${at}: news missing or over ${LIMITS.news} chars`);
    if (/\.$/.test(x.news || '')) err(`${at}: news must not end with a period`);
    if (!isUrl(x.newsSource) || !isDate(x.newsDate)) err(`${at}: news needs newsSource (url) and newsDate (YYYY-MM-DD)`);
    if (!Array.isArray(x.pros) || x.pros.length !== 3) err(`${at}: exactly 3 pros`);
    if (!Array.isArray(x.cons) || x.cons.length !== 2) err(`${at}: exactly 2 cons`);
    (x.pros || []).forEach((p) => p.length > LIMITS.pro && err(`${at}: pro over ${LIMITS.pro} chars: ${p}`));
    (x.cons || []).forEach((c) => c.length > LIMITS.con && err(`${at}: con over ${LIMITS.con} chars: ${c}`));
    if (!Array.isArray(x.stats) || x.stats.length !== 3) err(`${at}: exactly 3 stats`);
    (x.stats || []).forEach((s) => {
      if (!s.label || s.label.length > LIMITS.statLabel) err(`${at}: stat label missing/too long: ${s.label}`);
      if (!s.value || s.value.length > LIMITS.statValue) err(`${at}: stat value missing/too long: ${s.value}`);
      if (!isUrl(s.source) || !isDate(s.checkedOn)) err(`${at}: stat ${s.label} needs source (url) and checkedOn`);
    });
  });
}

function sectionBounds(html) {
  const start = html.indexOf('<section class="section section-darker" id="exchanges">');
  if (start < 0) throw new Error('exchanges section not found');
  const end = html.indexOf('</section>', start);
  return [start, end + '</section>'.length];
}

function articleBlocks(sec) {
  const out = {};
  for (const id of IDS) {
    const re = new RegExp(`<article class="tk[^"]*" id="tk-${id}">[\\s\\S]*?</article>`);
    const m = sec.match(re);
    if (!m) throw new Error(`card tk-${id} not found`);
    out[id] = m[0];
  }
  return out;
}

function one(block, re, fn, what) {
  if (!re.test(block)) throw new Error(`pattern not found: ${what}`);
  return block.replace(re, fn);
}

function renderCard(block, x) {
  let b = block;
  b = one(b, /<article class="tk[^"]*" id="tk-([a-z]+)">(<span class="tk-badge">[^<]*<\/span>)?/, (_m, id) =>
    x.rank === 1 ? `<article class="tk tk-top" id="tk-${id}"><span class="tk-badge">Our top pick</span>` : `<article class="tk" id="tk-${id}">`, 'article open');
  b = one(b, /<span class="tk-rank">#\d+<\/span>/, () => `<span class="tk-rank">#${x.rank}</span>`, 'rank');
  b = one(b, /(<\/h3><p>)[^<]*(<\/p>)/, (_m, a, c) => `${a}${esc(x.tagline)}${c}`, 'tagline');
  b = one(b, /(<p class="tk-news"><span aria-hidden="true">●<\/span> This month: )[^<]*(<\/p>)/, (_m, a, c) => `${a}${esc(x.news)}${c}`, 'news');
  const s = x.score.toFixed(1);
  b = one(b, /aria-label="TR rating [\d.]+ out of 5, [^"]*"/, () => `aria-label="TR rating ${s} out of 5, ${x.label}"`, 'aria');
  b = one(b, /<div class="ring" style="--v:\d+"><span>[\d.]+<small>of 5<\/small><\/span><\/div>\s*<b>[^<]*<\/b>/, (m) =>
    m.replace(/--v:\d+/, `--v:${Math.round(x.score * 20)}`).replace(/<span>[\d.]+</, `<span>${s}<`).replace(/<b>[^<]*<\/b>$/, `<b>${x.label}</b>`), 'ring');
  b = one(b, /(<div class="tk-pros"><h4>Good<\/h4><ul>)[\s\S]*?(<\/ul>)/, (_m, a, c) => `${a}${x.pros.map((p) => `<li>${esc(p)}</li>`).join('')}${c}`, 'pros');
  b = one(b, /(<div class="tk-cons"><h4>Watch out<\/h4><ul>)[\s\S]*?(<\/ul>)/, (_m, a, c) => `${a}${x.cons.map((p) => `<li>${esc(p)}</li>`).join('')}${c}`, 'cons');
  b = one(b, /(<div class="tk-stats">)[\s\S]*?(<\/div>)/, (_m, a, c) => `${a}${x.stats.map((st) => `<span>${esc(st.label)}<b>${esc(st.value)}</b></span>`).join('')}${c}`, 'stats');
  return b;
}

function render(html, ed) {
  const [a, z] = sectionBounds(html);
  let sec = html.slice(a, z);
  sec = one(sec, /aria-label="TR Score [A-Za-z]+ \d{4} seal"/, () => `aria-label="TR Score ${ed.editionLabel} seal"`, 'seal label');
  sec = one(sec, /(letter-spacing="3" fill="#FFE29A">)[A-Z]{3}(<\/text>)/, (_m, p, q) => `${p}${ed.sealMonth}${q}`, 'seal month');
  sec = one(sec, /(font-size="30" font-weight="800" fill="url\(#trs-g\)">)\d{4}(<\/text>)/, (_m, p, q) => `${p}${ed.sealYear}${q}`, 'seal year');
  sec = one(sec, /(<div class="eyebrow">TR Score · )[^<]*( edition<\/div>)/, (_m, p, q) => `${p}${ed.editionLabel}${q}`, 'eyebrow');
  sec = one(sec, /(<small>Reviewed<\/small><b>)[^<]*(<\/b>)/, (_m, p, q) => `${p}${ed.reviewedLabel}${q}`, 'reviewed');
  sec = one(sec, /(<small>Next update<\/small><b>)[^<]*(<\/b>)/, (_m, p, q) => `${p}${ed.nextUpdateLabel}${q}`, 'next update');

  const blocks = articleBlocks(sec);
  const listStart = sec.indexOf('<div class="tk-list">');
  const btn = sec.indexOf('<button type="button" class="tk-morebtn"');
  if (listStart < 0 || btn < 0) throw new Error('tk-list or tk-morebtn not found');
  const nl = sec.includes('\r\n') ? '\r\n' : '\n'; // keep the checkout's line endings (Windows checkouts use CRLF)
  const head = sec.slice(0, listStart) + '<div class="tk-list">' + nl;
  const cards = ed.exchanges.map((x) => '      ' + renderCard(blocks[x.id], x));
  const list = cards.slice(0, 3).join(nl) + nl + '      <div class="tk-more" id="tk-more">' + nl + cards.slice(3).join(nl) + nl + '      </div>' + nl + '      ';
  sec = head + list + sec.slice(btn);
  return html.slice(0, a) + sec + html.slice(z);
}

const { file, data } = latestEdition();
validate(data, file);
if (errors.length) {
  console.error(`TR Score ${file}: ${errors.length} error(s)`);
  errors.forEach((e) => console.error('ERROR ' + e));
  process.exit(1);
}
const before = fs.readFileSync(HTML, 'utf8');
const after = render(before, data);
const [a1] = sectionBounds(before);
const [a2] = sectionBounds(after);
if (before.slice(0, a1) !== after.slice(0, a2) || before.slice(sectionBounds(before)[1]) !== after.slice(sectionBounds(after)[1])) {
  console.error('ERROR apply would change text outside the #exchanges section');
  process.exit(1);
}
if (CHECK) {
  if (before !== after) { console.error(`ERROR content/legacy-after-programs.html is out of date with data/tr-score/${file}. Run: node scripts/tr-score/apply.js`); process.exit(1); }
  console.log(`TR Score ${data.edition}: valid, HTML in sync (${data.exchanges.map((x) => `${x.name} ${x.score.toFixed(1)}`).join(', ')})`);
} else {
  fs.writeFileSync(HTML, after);
  console.log(`TR Score ${data.edition} applied: ${data.exchanges.map((x) => `#${x.rank} ${x.name} ${x.score.toFixed(1)}`).join(', ')}`);
}
