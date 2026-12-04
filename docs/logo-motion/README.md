# Welcome course logo motion

HQ [#209](https://github.com/ZFT-Zeefreaks/zeefreaks-hq/issues/209), matching the locked families in LMS [#554](https://github.com/zftribe/LMS/pull/554) at `5ad4a083252abccb2044e7f26131a3d5de8dd5e4`.

**BLOCKED draft. No deploy, production configuration change, or merge.** Base: `950574daf123477892d0d543ce1100efc19a146a`. The existing `NEXT_PUBLIC_LOGO_MOTION` opt-in is unchanged. Production defaults off; preview defaults on. Local build was invoked with the flag set to `1` in that command only. No .env files were read.

## Mark / asset table

| Mark | Family | Existing Welcome assets |
| --- | --- | --- |
| Blueprint | B Strike | `public/logos/motion/blueprint.{webm,mp4}`, `blueprint-end.webp` |
| Technical Intensive | A Draft | `public/logos/motion/ti.{webm,mp4}`, `ti-end.webp` |
| Pathfinders | A Assemble | `public/logos/motion/pathfinders.{webm,mp4}`, `pathfinders-end.webp` |
| Liquidity Pool | B Spread | `LP_SVG` in `components/logo-motion/product-shapes.tsx` |
| Wealth Builder | A Draft | `WB_SVG` in the same file |
| Web3 | B Stack | `W3_SVG` in the same file |

All assets are unchanged from Welcome main. The three SVG strings were compared to LMS #554 and match exactly. The LMS raster assets have different Git blob hashes (its documentation describes re-encoding); this job explicitly reuses Welcome clips and stills. No claim of raster byte equality with LMS is made.

## Behavior and removed gates

Existing hover, touch/pen and keyboard focus triggers remain. A trigger during a play is ignored. Marks rest on the still end frame, play once and restore the still. No rail caller uses the shared `on-open` option. No autoplay, loop, pause or Replay control was added.

Removed rules, with line references on the **base revision**:

- `components/logo-motion/motion.css:51-54`: reduced-motion media query disabling course animations.
- `components/logo-motion/play.tsx:40-41,51,80,88,98`: matchMedia, early return, start guard, preference-change settle and listener registration/cleanup.
- `components/logo-motion/raster-mark.tsx:26,33,53-57,64,72`: matchMedia, start guard and preference-change pause/settle/listeners.
- `lib/logo-motion.ts:9`: replaced the obsolete blanket reduced-motion comment with the header/course distinction. There was no executable preference gate in this file.

The budget guard now rejects a reduced-motion gate in those three course-player files. Its separate header reduced-motion checks remain.

## Checks

- `npm ci --ignore-scripts`: completed (28 packages). Existing dependency audit reports 2 high and 1 critical; no dependency changes made.
- `node --experimental-strip-types scripts/logo-motion-budget.mts`: PASS. SVG marks including shared CSS/player: 3,805 / 3,174 / 3,265 bytes gzipped. Each raster clip plus poster is below 30,720 bytes (largest 20,845).
- `node node_modules/typescript/bin/tsc --noEmit`: PASS after installation completed.
- `node scripts/check-yield-tracker.cjs`: PASS, all 12 regression groups against 180 data rows.
- `git diff --check`: PASS.
- `git diff --exit-code origin/main -- app components/ProductRail.tsx components/Programs.tsx content public components/HeaderLogoMotion.tsx components/Assessment.tsx`: PASS, confirming byte-identical unrelated page source and all assets.
- Production build with local motion flag: compilation PASS (18.3s), full build BLOCKED at TypeScript worker creation with `spawn EPERM`.
- Existing `scripts/logo-motion-slide.mts`: BLOCKED because its expected Playwright Chromium executable is absent. Attempted browser installation and launch of installed Edge both fail with `spawn EPERM`.
- This repo defines no `test` or `lint` package scripts and contains no ESLint configuration. Its existing CI runs the budget and browser slide guards. No lint or generic test pass is claimed.
- Independent read-only reviewer: no new source defect; course triggers, settling, duplicate suppression and unrelated source scope preserved. Visual approval withheld pending artifacts.

## Required evidence still open

No 360/1280 rest, mid-play or settled captures, reduced-motion ON/OFF pixel comparisons, or six-mark WebM were produced. Browser launch is denied in this sandbox. No placeholders or prior screenshots are substituted.

Next operator/run: permit the normal build/browser worker execution, rerun the full production build and slide guard, capture the actual `/#programs` rail at 360 and 1280 for both motion preferences, exercise hover/tap/keyboard for every mark, verify rest equals settled, and commit the captures plus short one-play-per-mark WebM here. Then request Kael's taste check alongside LMS #554. This draft must not be reported READY before that evidence exists.

## Unrelated reduced-motion handling retained

Every entry below is unchanged from base:

- `app/page.tsx:46`, `public/motion/motion.js:2`: page entrance/count/reveal motion gate.
- `app/motion.css:59`: card hover lift (including programs cards), separate from the logo animation.
- `components/HeaderLogoMotion.tsx:16`, `app/tr-click.css:45`: header Click mark still and trigger guard.
- `components/ProductRail.tsx:118`: rail arrow scrolling uses immediate movement.
- `components/Assessment.tsx:125`: assessment scrolling preference.
- `public/intro/candle-intro.js:16`: candle intro preference.
- `public/legacy.js:19`: legacy reveal/count/animation handling; `:173`: ticket claim particles; `:206`: webinar rail scrolling.
- `app/legacy.css:623,633`: partner drift/control; `:957`: testimonial strip; `:964`: smooth scrolling, hero/gradient/glow/float/marquee, reveal and carousel transitions; `:1033`: ticket transitions; `:1096`: YouTube cards; `:1178`: score explanation panels.
- `public/yield-tracker/index.html:6`, `tracker-motion.css:99`, `tracker-motion.js:5,11`, `tracker.css:563`, `tracker.js:57,842`: separate Yield Tracker entrance/hover, preference listener, static fallback, scroll and count handling.
- `brand/poster-maker/src/studio.html:164`: poster studio progress transition.
- `brand/sticker-sheet/index.html:54`, `brand/sticker-sheet/img/citizen-anim.svg:22`, `guild-leader-anim.svg:22`, `lp-anim.svg:3`: separate sticker sheet animation preferences.

## Scope and rollback

No page content, pricing, layout, link, rail markup, assets or unrelated application files changed. Runtime changes are confined to the three course-player files; `lib/logo-motion.ts` changes only a comment. Other changes are this evidence report, HANDOFF and the existing guard. Rollback: revert the feature commit. Production remains unchanged.
