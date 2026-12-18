# Antigravity job: TR figures (Exchanges TR Score + Yield Tracker)

**Owner:** Antigravity (since 10 Dec 2026, George's ask). **Director/auditor:** Claude (CEO/keeper session).
**Pages:** https://welcome.tradingrepublic.io/#exchanges and https://welcome.tradingrepublic.io/yield-tracker/index.html
**Repo:** zftribe/tr_landingpage (canonical folder `D:\Workspaces\tr-landingpage`; never work in it directly, use a new worktree).

Read `D:\Zeefreaks Files\_tools\antigravity-desk\ANTIGRAVITY-HQ.md` first, then this file, then `docs/yield-tracker.md`
("Rules for every rate"). This file wins on anything about figures.

## The element list (18 Dec 2026: check every changed figure against this, not just the guards)
George's 18 Dec review: the bar is world class, 9/10, "no AI slop", and nothing counts as done until it's live and right.
A figure that passes the guards but misses an element below **FAILS**. Put this table in the evidence note, one row per changed
figure, and mark each column `YES` / `NO`.

| # | Element | Pass looks like |
|---|---|---|
| F1 | Same product | The source page's product name, term and currency match the row (flexible vs fixed, 14 vs 60 days, USDT vs USDC). |
| F2 | Same number | The rate is copied digit for digit from the page as shown (no rounding, no APY/APR swap). Quote the exact text you read in the note. |
| F3 | Conditions carried | Tier, cap, VIP or new-user limits and promo start/end dates are in the row whenever the page shows them. A promo with no end date gets `Needs re-check`. |
| F4 | Plain label | The product label reads like a person wrote it: `Easy Earn · USDT flexible (first 100 USDT boost)`. No internal ids, no marketing words ("exclusive", "boost" only if the exchange calls it that). |
| F5 | Official source, dated | An exchange, bank or regulator page, never a blog, and the read date in the note. |
| F6 | TR Score change has a reason | Every factor change quotes the dated announcement in `changes`. No change without a source. |

**Self-check before the PR (write it in the note):** reopen 3 changed rows chosen at random (all of them if 3 or fewer) and
re-read each source cold. Write `Re-read: <row> page says "<exact text>" → row says <value> → MATCH/MISMATCH`. Any MISMATCH
means fix it and re-check all of them.

## How a run starts
A GitHub Actions schedule on ZFT-Zeefreaks/zeefreaks-hq (`.github/workflows/tr-figures-schedule.yml`) posts on the standing
HQ issue (see `docs/figures/RUNBOOK.md`):

`[CLAUDE → ANTIGRAVITY] job=tr-figures-<scope>-<YYYY-MM-DD> model=flash`

`hq-watcher.ps1` opens one Antigravity conversation for it. `<scope>` is one of:

| Scope | When (Manila) | Files you may change |
|---|---|---|
| `crypto` | 09:00 on the 1st and 15th | `data/yields/cex.json`, `data/yields/cex-regions.json` |
| `score` | 09:00 on the 1st (new month's edition) | new `data/tr-score/YYYY-MM.json` |
| `ph` | 09:00 on the 28th | `data/yields/digital.json`, `traditional.json`, `usd.json`, `fx-board.json`, `rules.json`, `fx.json` |

Every scope may also change `data/yields/history.json`, `public/yield-tracker/yields.json` (generated), the TR Score
section of `content/legacy-after-programs.html` (generated), one evidence note `docs/figures/runs/<job>.md`, and HANDOFF.md.
Nothing else. No CSS, no markup, no scripts, no copy outside the figures.

## Steps
1. **ACK** on the HQ issue within 5 minutes (format in ANTIGRAVITY-HQ.md).
2. **Worktree:** `git -C D:\Workspaces\tr-landingpage fetch origin` then
   `git -C D:\Workspaces\tr-landingpage worktree add -b agy/figures-<scope>-<YYYY-MM-DD> D:\Workspaces\tr-landingpage.worktrees\agy-figures-<scope>-<YYYY-MM-DD> origin/main`.
   The branch name must start with `agy/figures-`: the guard and the auto-merge key on it.
   `npm ci --ignore-scripts` in the worktree.
3. **Pull the sources** for your scope only:
   - Yield rows: open each row's `source` (official page or public API only; never a blog or comparison site). Re-read the
     rate, tiers, cap, promo dates and conditions. `checkedOn` = today only on rows you actually re-read. A page you cannot read
     stays unchanged (old `checkedOn`; the page then shows "Needs re-check" honestly). Never invent a number.
     Cloud VM (US IP): `api.bybit.com` is blocked, so read Bybit flexible/fixed rows from https://www.bybit.com/en/earn/easy-earn/
     (the page lists each product with its APR; record that page as the row's `source` for that read). OKX Simple Earn Fixed
     and Bitget savings pages are geo-restricted: leave those rows and list them under Could not read.
     Same-day re-read (row already dated today): commit the corrected rate on the same date, no history point; list it in
     the note.
   - Before changing a rate, append the old `{ "d": <old checkedOn>, "r": <old rate> }` to `history.json` under the row id
     (`node scripts/yields/build.js` prints the ids).
   - `ph`: also inflation (BSP home page key rates / PSA release; append the month to `inflation.history`), BSP policy rate,
     BIR/PDIC wording, `fx.json` (BSP rate; BSP blocks scripts, so read it in the browser), and keep `fx-board.json`'s BSP
     reference equal to `fx.json`.
   - `score`: copy last month's `data/tr-score/YYYY-MM.json` to the new month. Re-check every stat (fee pages, coin counts,
     leverage) and the news since the last edition (official announcements first; Reuters/Bloomberg/CoinDesk/The Block for
     events). Change a factor score (0–10) only with a dated source, and say why in `changes`. Keep the character limits
     (`node scripts/tr-score/apply.js --check` enforces them). `reviewedOn` = today, `nextUpdate` = the 1st of next month.
     Then run `node scripts/tr-score/apply.js` to write the HTML. Rebates and referral codes are not yours to change.
4. **Build and guard (all must pass):**
   ```
   node scripts/yields/build.js
   node scripts/tr-score/apply.js --check
   node scripts/check-yield-tracker.cjs
   node scripts/figures/append-history.js origin/main
   node scripts/figures/check-data-only.js origin/main
   node scripts/figures/check-evidence.js origin/main
   npm run build && (npx next start -p 3001 &)  then
   node scripts/figures/layout-guard.mjs --candidate http://localhost:3001 --out output/figures-guard
   ```
   (Playwright: `npm i --no-save playwright@1` and `npx playwright install chromium` in the worktree.)
5. **Evidence note** `docs/figures/runs/<job>.md` (write it before the guards; `check-evidence.js` reads it): a table of
   every changed figure, `old → new | source URL | date read`, the rows you could not read and why, and the guard result
   lines. Each changed yield row appears as `Provider · Product` with its new rate; each TR Score change as a line with the
   exchange name and `old → new` score; the edition (e.g. `2027-01`) is named. `check-evidence.js` fails the run otherwise.
   Over 30 % is allowed only on a capped promo (`kind: promo` with `cap` or `capText`); anything else is BLOCKED.

**Practice runs** (Claude's training simulations): branch `sim/figures-<scope>-<date>` instead of `agy/figures-`. Same
checks, never auto-merged; Claude grades and closes them.
6. **Commit** `Figures <scope> <YYYY-MM-DD>: N figures changed`, push the branch, open a PR to `main` titled the same, with the
   evidence table as the body. Do not merge it yourself.
7. **HQ:** post `[READY] job=<job> pr=<url> changed=<N> guard=PASS` with the 400 px and 1280 px `#exchanges` and tracker
   captures from `output/figures-guard/` attached as comment images (upload them; GitHub branch image links 404 for Kael).
   The PR merges itself when the GitHub "Figures guard" checks pass (auto-merge for `agy/figures-*` PRs), and Vercel publishes.
8. Stop. Clean up: `npx next start` process you started, nothing else.

## Cloud runs: what "BLOCKED" means for the reviewer
The cloud VM can't reach fonts.googleapis.com or the live site, so the local `npm run build` / `layout-guard.mjs` step can't
run there. On 15 Dec this left a correct, Claude-reviewed PR (#65) as a draft and the live figures went stale. In the cloud:
still run every other guard, open the PR as a draft with the `[BLOCKED]` first line naming the exact step that couldn't run,
and the GitHub "Figures guard" `layout` check is the layout proof. The reviewer (Claude) undrafts only after it has seen
`data`, `budget` and `layout` green on the PR's head **and** has done the F1–F6 re-read itself.

## BLOCKED, never publish
Post `[BLOCKED] job=<job> reason=<one line>` and stop, leaving the PR as a draft (or no PR), when any of these happen:
- a guard step fails locally, or the GitHub "Figures guard" check fails on the PR;
- a source shows something that needs a judgement (an exchange hack or ban, a bank product closing, a rate over 30 %);
- you would need to change anything outside the files listed above;
- usage under 20 % before you finish.
Never weaken a guard threshold, edit a script, or hand-edit `yields.json` / the TR Score HTML to make a check pass.

## Hard rules
Official sources only, every figure dated. No secrets, tokens or keys anywhere. No money, no production database, no DNS,
no Vercel settings. Never force-push or rewrite history. Never switch the branch of an existing checkout.
