#!/usr/bin/env node
// Figures data guard: a figures PR may change figures only.
//   node scripts/figures/check-data-only.js [base-ref]     (default origin/main)
// Passes when every changed file is on the allowlist below, when content/legacy-after-programs.html
// changed only inside the #exchanges section, and when both generators are in sync with their data:
//   - public/yield-tracker/yields.json == output of scripts/yields/build.js
//   - #exchanges HTML == output of scripts/tr-score/apply.js
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const base = process.argv[2] || 'origin/main';
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' });
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

const ALLOW = [
  /^data\/yields\/[a-z-]+\.json$/,
  /^data\/tr-score\/\d{4}-\d{2}\.json$/,
  /^public\/yield-tracker\/yields\.json$/,
  /^content\/legacy-after-programs\.html$/, // #exchanges section only, checked below
  /^docs\/figures\/runs\/[\w.-]+\.md$/,      // the run's evidence note
  /^HANDOFF\.md$/,
];
const errors = [];
const mergeBase = git('merge-base', base, 'HEAD').trim();
const changed = git('diff', '--name-only', mergeBase).split('\n').filter(Boolean);
const untracked = git('ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean);
for (const f of [...changed, ...untracked]) {
  if (!ALLOW.some((re) => re.test(f))) errors.push(`not a figures file: ${f}`);
}

const HTML = 'content/legacy-after-programs.html';
if (changed.includes(HTML)) {
  const norm = (s) => s.replace(/\r\n/g, '\n');
  const before = norm(git('show', `${mergeBase}:${HTML}`));
  const after = norm(fs.readFileSync(path.join(ROOT, HTML), 'utf8'));
  const cut = (s) => {
    const a = s.indexOf('<section class="section section-darker" id="exchanges">');
    const z = s.indexOf('</section>', a);
    return a < 0 || z < 0 ? null : [s.slice(0, a), s.slice(z)];
  };
  const b = cut(before), c = cut(after);
  if (!b || !c) errors.push(`${HTML}: #exchanges section not found`);
  else if (b[0] !== c[0] || b[1] !== c[1]) errors.push(`${HTML}: changed outside the #exchanges section`);
}

try { run('node', ['scripts/tr-score/apply.js', '--check']); } catch (e) { errors.push('TR Score: ' + (e.stderr || e.stdout || e.message).trim()); }
try { run('node', ['scripts/yields/build.js', '--check']); } catch (e) { errors.push('Yield data: ' + (e.stderr || e.stdout || e.message).trim()); }
// yields.json must be the build's own output, not a hand edit
const Y = path.join(ROOT, 'public/yield-tracker/yields.json');
const was = fs.readFileSync(Y, 'utf8');
try {
  run('node', ['scripts/yields/build.js']);
  const now = fs.readFileSync(Y, 'utf8');
  const strip = (s) => s.replace(/"generated":\s*"[^"]*"/, '');
  if (strip(now) !== strip(was)) errors.push('public/yield-tracker/yields.json is not the output of scripts/yields/build.js (run it and commit)');
} finally { fs.writeFileSync(Y, was); }
try { run('node', ['scripts/check-yield-tracker.cjs']); } catch (e) { errors.push('Yield maths regression: ' + (e.stdout || e.message).trim().split('\n').slice(-5).join(' ')); }

if (errors.length) {
  console.error(`Figures data guard: FAIL (${errors.length})`);
  errors.forEach((e) => console.error('- ' + e));
  process.exit(1);
}
console.log(`Figures data guard: PASS (${changed.length} changed file(s) vs ${base}: ${changed.join(', ') || 'none'})`);
