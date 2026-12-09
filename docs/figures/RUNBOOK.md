# TR figures runbook (Exchanges TR Score + Yield Tracker)

Set up 10 Dec 2026 on George's ask: Antigravity owns keeping these figures current, on schedule, without breaking the look.

## The pieces
| Piece | Where | What it does |
|---|---|---|
| Schedule (cloud) | ZFT-Zeefreaks/zeefreaks-hq `.github/workflows/tr-figures-schedule.yml` (GitHub Actions) | On the dates below posts the job line on the standing HQ issue. Also checks the live pages every day and posts `[OVERDUE]` if a figure is older than its window. Runs in GitHub's cloud, so it fires even when the PC is off. |
| Worker | Antigravity on George's PC, started by `hq-watcher.ps1` (sidecar `zf-hq-watcher`) | Pulls the sources, edits data files only, runs the guard, opens the PR, posts READY or BLOCKED on HQ. Brief: `docs/figures/ANTIGRAVITY-JOB.md`. |
| Guard (cloud) | zftribe/tr_landingpage `.github/workflows/figures-guard.yml` | Data job: TR Score schema + sync, yields build, maths regression, data-only file check. Layout job: builds the PR and compares it with the live site at 400 and 1280 px (layout metrics + pixel diff). Captures are a downloadable artifact. |
| Publish | Same workflow, `automerge` job | An `agy/figures-*` PR that passes both guard jobs squash-merges itself; Vercel deploys `main`. A failed guard leaves it open and Antigravity posts BLOCKED. |
| Check | Claude (CEO/keeper) | Reads the READY/BLOCKED/OVERDUE lines on HQ, spot-checks the evidence note, confirms Vercel deployed. Kael's taste check only if a run was allowed to change anything visual (the guard normally prevents that). |

## Schedule (Asia/Manila)
| Figures | When | Freshness window (OVERDUE after) |
|---|---|---|
| Exchange Earn rates (Yield Tracker crypto rows) | 1st and 15th, 09:00 | 17 days |
| TR Score monthly edition (Home #exchanges) | 1st, 09:00 (new month's edition) | edition month ≠ current month after the 3rd |
| PH banks, digital banks, USD deposits, FX, inflation, rules | 28th, 09:00 | 36 days |

## Data
- Yield Tracker: `data/yields/*.json` → `node scripts/yields/build.js` → `public/yield-tracker/yields.json` (see `docs/yield-tracker.md`).
- TR Score: one file per edition, `data/tr-score/YYYY-MM.json` → `node scripts/tr-score/apply.js` rewrites the text and numbers
  in the `#exchanges` section of `content/legacy-after-programs.html` (seal, edition, dates, ranks, scores, labels, news, pros,
  cons, stats, card order). Referral stubs are copied byte-for-byte. Each edition stores the five factor scores, every stat's
  source and date, and what changed. `2026-11.json` is the archived November edition (factor scores were not stored then).

## Health checks
- Watcher alive: `D:\Media\Claude Renders\_antigravity\hq-watcher-heartbeat.txt` updated within ~3 minutes. If it is old,
  Antigravity is closed or the sidecar stopped: George opens Antigravity (the sidecar starts with it) or pastes
  `D:\Zeefreaks Files\_tools\antigravity-desk\ONBOARD-PROMPT.txt`.
- A due job with no `[ACK]` within 30 minutes, or an `[OVERDUE]` line: the keeper re-posts the job line by hand
  (`[CLAUDE → ANTIGRAVITY] job=tr-figures-<scope>-<date> model=flash` from the owner account), or runs the job itself and says so.
- After a merge, check Vercel deployed `main` (team tr-lms-vercel → tr-landingpage → Deployments). If it missed the merge,
  Create Deployment → main → Deploy to Production.

## Rules
Official sources only; every figure has a source and a date; never invent; unreadable stays unchanged. Data files only.
No secrets, money, production database, DNS or Vercel settings. Guard thresholds and scripts change only in a separate,
reviewed PR, never inside a figures run.
