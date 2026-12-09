#!/usr/bin/env node
// Figures format guard: compares a candidate build of the Welcome site with the last good capture
// (the live site by default) at 400 px and 1280 px, for the two pages whose figures change on a schedule:
//   1. Home #exchanges (TR Score cards)
//   2. /yield-tracker/index.html (Yield Tracker)
// It fails (exit 1) if the layout moved: horizontal overflow, a TR Score card or the section changed size
// beyond tolerance, a card is missing, the tracker lost its hero, a page error appeared, or the pixel
// difference is above the threshold (a broken stylesheet or layout shows up as a large difference).
// Figures changing (numbers, dates, ranks) stay well under the thresholds.
//
//   node scripts/figures/layout-guard.mjs --candidate http://localhost:3001 [--baseline https://welcome.tradingrepublic.io] [--out output/figures-guard]
// Needs the playwright package (CI: npm i --no-save playwright && npx playwright install chromium).
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CANDIDATE = arg('--candidate', 'http://localhost:3001').replace(/\/$/, '');
const BASELINE = arg('--baseline', 'https://welcome.tradingrepublic.io').replace(/\/$/, '');
const OUT = path.resolve(arg('--out', 'output/figures-guard'));
const WIDTHS = [400, 1280];
const T = {
  cardHeightPx: 28,          // a TR Score card may grow or shrink by at most this much
  sectionHeightRatio: 0.06,  // #exchanges section height within ±6 %
  exchangesPixelDiff: 0.22,  // share of pixels that may differ in the #exchanges section capture
  trackerPixelDiff: 0.45,    // share of pixels that may differ in the tracker's first screen (rates and order change)
  trackerHeightRatio: 0.30,  // tracker document height within ±30 % (rows can be added or dropped)
};
const IGNORE_CONSOLE = /ethereum|phantom|extension|favicon|ERR_BLOCKED_BY_CLIENT|llama\.fi|google|gtag|analytics|vercel-insights|_vercel/i;

fs.mkdirSync(OUT, { recursive: true });
const failures = [];
const notes = [];
const fail = (m) => failures.push(m);

async function openPage(browser, url, width) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, colorScheme: 'dark', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message || e)));
  page.on('console', (m) => { if (m.type() === 'error' && !IGNORE_CONSOLE.test(m.text())) errors.push(m.text()); });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' });
  await page.waitForTimeout(800);
  return { ctx, page, errors };
}

async function exchangesMetrics(page) {
  await page.evaluate(() => { document.querySelector('#exchanges')?.scrollIntoView(); });
  await page.waitForTimeout(500);
  return page.evaluate(() => {
    const sec = document.querySelector('#exchanges');
    if (!sec) return null;
    const cards = [...sec.querySelectorAll('article.tk')].filter((a) => a.offsetParent !== null).map((a, i) => ({ i, h: Math.round(a.getBoundingClientRect().height) }));
    return {
      sectionH: Math.round(sec.getBoundingClientRect().height),
      visibleCards: cards.length,
      allCards: sec.querySelectorAll('article.tk').length,
      cards,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
  });
}

async function trackerMetrics(page) {
  return page.evaluate(() => ({
    docH: document.documentElement.scrollHeight,
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    hasHero: !!document.querySelector('h1'),
    bodyText: (document.body.innerText || '').length,
  }));
}

// Pixel difference between two PNGs, computed in the browser (no extra npm packages).
async function pixelDiff(browser, a, b) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const r = await page.evaluate(async ([pa, pb]) => {
    const load = (src) => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
    const [ia, ib] = await Promise.all([load(pa), load(pb)]);
    const w = Math.min(ia.width, ib.width), h = Math.min(ia.height, ib.height);
    const grab = (im) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(0, 0, w, h).data; };
    const da = grab(ia), db = grab(ib);
    let diff = 0;
    for (let i = 0; i < da.length; i += 4) {
      if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 48) diff++;
    }
    const total = Math.max(ia.width, ib.width) * Math.max(ia.height, ib.height);
    return { ratio: (diff + (total - w * h)) / total, sizeA: [ia.width, ia.height], sizeB: [ib.width, ib.height] };
  }, [`data:image/png;base64,${fs.readFileSync(a).toString('base64')}`, `data:image/png;base64,${fs.readFileSync(b).toString('base64')}`]);
  await ctx.close();
  return r;
}

const report = { candidate: CANDIDATE, baseline: BASELINE, at: new Date().toISOString(), thresholds: T, checks: [] };
const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}); // PW_CHANNEL=chrome uses the installed Chrome
try {
  for (const w of WIDTHS) {
    // 1. Home #exchanges
    const shots = {};
    const m = {};
    for (const [which, base] of [['baseline', BASELINE], ['candidate', CANDIDATE]]) {
      const { ctx, page, errors } = await openPage(browser, `${base}/`, w);
      m[which] = await exchangesMetrics(page);
      if (m[which]) {
        shots[which] = path.join(OUT, `exchanges-${w}-${which}.png`);
        await page.locator('#exchanges').screenshot({ path: shots[which] });
      }
      if (which === 'candidate' && errors.length) fail(`home ${w}px: page errors: ${errors.slice(0, 3).join(' | ')}`);
      await ctx.close();
    }
    const c = m.candidate, b = m.baseline;
    if (!c) { fail(`home ${w}px: #exchanges section missing in the candidate`); continue; }
    if (c.overflow && !(b && b.overflow)) fail(`home ${w}px: new horizontal overflow`);
    if (c.allCards !== 6) fail(`home ${w}px: ${c.allCards} TR Score cards, expected 6`);
    if (b) {
      if (c.visibleCards !== b.visibleCards) fail(`home ${w}px: ${c.visibleCards} visible cards vs ${b.visibleCards} before`);
      c.cards.forEach((card, i) => {
        const was = b.cards[i];
        if (was && Math.abs(card.h - was.h) > T.cardHeightPx) fail(`home ${w}px: card ${i + 1} height ${card.h}px vs ${was.h}px before (limit ±${T.cardHeightPx})`);
      });
      const ratio = Math.abs(c.sectionH - b.sectionH) / b.sectionH;
      if (ratio > T.sectionHeightRatio) fail(`home ${w}px: #exchanges height ${c.sectionH}px vs ${b.sectionH}px before (${(ratio * 100).toFixed(1)} %)`);
      const d = await pixelDiff(browser, shots.baseline, shots.candidate);
      report.checks.push({ page: 'home#exchanges', width: w, baseline: b, candidate: c, pixelDiff: d.ratio });
      if (d.ratio > T.exchangesPixelDiff) fail(`home ${w}px: #exchanges pixel difference ${(d.ratio * 100).toFixed(1)} % (limit ${T.exchangesPixelDiff * 100} %)`);
      notes.push(`home ${w}px: section ${b.sectionH}→${c.sectionH}px, pixels changed ${(d.ratio * 100).toFixed(1)} %`);
    } else notes.push(`home ${w}px: no baseline #exchanges (first run?)`);

    // 2. Yield Tracker
    const tm = {}; const tshots = {};
    for (const [which, base] of [['baseline', BASELINE], ['candidate', CANDIDATE]]) {
      const { ctx, page, errors } = await openPage(browser, `${base}/yield-tracker/index.html`, w);
      tm[which] = await trackerMetrics(page);
      tshots[which] = path.join(OUT, `tracker-${w}-${which}.png`);
      await page.screenshot({ path: tshots[which] });
      await page.screenshot({ path: path.join(OUT, `tracker-${w}-${which}-full.png`), fullPage: true });
      if (which === 'candidate' && errors.length) fail(`tracker ${w}px: page errors: ${errors.slice(0, 3).join(' | ')}`);
      await ctx.close();
    }
    const tc = tm.candidate, tb = tm.baseline;
    if (tc.overflow && !tb.overflow) fail(`tracker ${w}px: new horizontal overflow`); // live already overflows: only a new overflow fails
    if (!tc.hasHero) fail(`tracker ${w}px: heading missing`);
    if (tc.bodyText < 0.5 * tb.bodyText) fail(`tracker ${w}px: page text dropped to ${tc.bodyText} chars from ${tb.bodyText}`);
    const hr = Math.abs(tc.docH - tb.docH) / tb.docH;
    if (hr > T.trackerHeightRatio) fail(`tracker ${w}px: page height ${tc.docH}px vs ${tb.docH}px before (${(hr * 100).toFixed(1)} %)`);
    const td = await pixelDiff(browser, tshots.baseline, tshots.candidate);
    report.checks.push({ page: 'yield-tracker', width: w, baseline: tb, candidate: tc, pixelDiff: td.ratio });
    if (td.ratio > T.trackerPixelDiff) fail(`tracker ${w}px: first-screen pixel difference ${(td.ratio * 100).toFixed(1)} % (limit ${T.trackerPixelDiff * 100} %)`);
    notes.push(`tracker ${w}px: height ${tb.docH}→${tc.docH}px, first screen pixels changed ${(td.ratio * 100).toFixed(1)} %`);
  }
} finally {
  await browser.close();
}

report.failures = failures;
report.notes = notes;
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
const md = [`# Figures format guard: ${failures.length ? 'FAIL' : 'PASS'}`, '', `Candidate ${CANDIDATE} vs last good capture ${BASELINE}, widths ${WIDTHS.join(' and ')} px.`, '',
  ...notes.map((n) => `- ${n}`), '', ...(failures.length ? ['## Failures', ...failures.map((f) => `- ${f}`)] : ['No layout or format change found.'])].join('\n');
fs.writeFileSync(path.join(OUT, 'report.md'), md + '\n');
console.log(md);
process.exit(failures.length ? 1 : 0);
