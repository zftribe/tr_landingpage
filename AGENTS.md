# Agent instructions: Trading Republic welcome site

This file is read by Codex and any other coding agent working in this repo.

## Before you design anything

1. Read the private design guide, [`ZFT-Zeefreaks/taste`](https://github.com/ZFT-Zeefreaks/taste):
   `DESIGN-STANDARD.md` first, then `TASTE.md` and `PROPOSALS.md`. Use its
   `tokens/design-tokens.css` and `motion/motion.css`.
2. **If you cannot read that repo, stop and say so. Do not design from memory.**
3. Read `HANDOFF.md` (newest at the top) for what has already been done.

## How work ships

- Work on a branch named after the change, then open a **draft** pull request.
  One change per pull request.
- Never push to `main`. `main` is the live site (www.tradingrepublic.io).
- Before asking for review: `npm run build` passes, and you have checked the
  page at 360, 400 and 1280 px wide (phone and computer). Include before and
  after screenshots in the pull request.
- **Kael has the final say on how it looks.** Ask for his sign-off in the pull request.
- **Nothing is merged or released without a typed go from George and Steph**,
  given in the pull request or in Team Hub (zftribe/tr-team-hub PR #9).
- Add one line to the top of `HANDOFF.md` for every job: date, who, branch,
  what changed, what was checked, what is left.

## House rules

- **We teach; we never give personal financial advice.** Affiliate and referral
  links always stay on the page, and their destinations do not change without
  approval (see `docs/AFFILIATE-REVIEW.md`).
- The figures pages (`data/tr-score/`, the Yield Tracker data) follow
  `docs/figures/RUNBOOK.md`. A design PR does not change figures, and a
  figures PR does not change design.
- No passwords, keys or tokens in the repo, a pull request or a comment.
- Free tools only. Anything that costs money needs Steph's yes first.
- Keep text at 12 px or larger, tap targets at 44 px or larger, and respect
  reduced-motion settings.
