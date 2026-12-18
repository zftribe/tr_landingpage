# TR Figures refresh — crypto — 2026-12-15 (refreshed 2026-12-18)

**Job:** `tr-figures-crypto-2026-12-15`
**Scope:** `crypto` (`data/yields/cex.json`, `data/yields/cex-regions.json`, `data/yields/history.json`, `public/yield-tracker/yields.json`)
**Run date (Asia/Manila):** `2026-12-15` (Antigravity cloud run, left as draft: `npm run build` / `layout-guard.mjs` could not run in the cloud VM)
**Refresh:** `2026-12-18`, Claude on george-pc. Branch merged with `origin/main` (c3fa393, F1–F6 element list). Bybit Easy Earn
re-read in the built-in browser (read only, no sign-in); OKX Simple Earn FAQ table and the OKX Hold to Earn announcement re-read.
The 15 Dec Bybit readings were superseded by the 18 Dec readings before going live, so they are not history points; the history
points are the last live values (10 Dec).

Rules followed: official exchange pages and announcements only; every changed or re-read figure is dated with its official
`https://` source; old live values for changed and dropped rates are kept in `data/yields/history.json`
(`node scripts/figures/append-history.js origin/main`); unreadable pages kept their previous rate and `checkedOn` unchanged.

## Changed / new / dropped yield rows (vs live `main`)

| Row | Old → New | Source | Date read |
|---|---|---|---|
| Bybit · Easy Earn - USDT flexible (first 100 USDT boost) | 6.32% → 6.47% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-18 |
| Bybit · Easy Earn - USDC flexible (first 100 USDC boost) | 4.69% → 4.62% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-18 |
| Bybit · Easy Earn - USDT Fixed 60 days (VIP only) | 2.35% → 2.2% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-18 |
| Bybit · Easy Earn - USDT Fixed 90 days (VIP only) | 2.4% → 2.3% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-18 |
| Bybit · Easy Earn - USDT Fixed 120 days (VIP only) | 2.5% → 2.4% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-18 |
| Bybit · Easy Earn - USDT Fixed 180 days (VIP only) | 2.58% → 2.5% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-18 |
| Bybit · Easy Earn - USDT 180 days fixed-rate loan | 5.0% → 3.5% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-18 |
| OKX · Flash Earn Hold to Earn - USDC (VIP only) | new → 8% (max APR, promo 2026-12-07 to 2027-01-06, $10k–$100k USDC, VIP + >= $1,000 USDC volume) | https://www.okx.com/help/hold-to-earn-usdc-to-share-438000-usdc | 2026-12-18 |
| Gate · Simple Earn Fixed - USDT 14 days (Winter Warm-Up, 6% APR) | 6% → removed (promo ended 2026-12-13) | https://www.gate.com/announcements/article/103221 | 2026-12-15 |
| Gate · Simple Earn Fixed - USDT 3 days (new-user 100% APR) | 100% → removed (promo ended 2026-12-13) | https://www.gate.com/announcements/article/103221 | 2026-12-15 |

### Cap / condition updates (rate unchanged)

| Row | Change | Source | Date read |
|---|---|---|---|
| OKX · Simple Earn - USDT flexible new-user bonus | Cap 1,000 → 500 USDT (rate stays 10%) | https://www.okx.com/earn/simple-earn | 2026-12-18 |
| OKX · Simple Earn - USDC flexible new-user bonus | Cap 1,000 → 500 USDC (rate stays 10%) | https://www.okx.com/earn/simple-earn | 2026-12-18 |

## F1–F6 element check (one row per changed figure)

F6 (TR Score reason) does not apply: no TR Score figure changed in this run (edition 2026-12 untouched).

| Row | F1 product | F2 number (exact page text) | F3 conditions | F4 label | F5 source, dated | F6 |
|---|---|---|---|---|---|---|
| Bybit · USDT flexible (first 100 USDT boost) | YES | YES "USDT Flexible 6.47%" | YES (cap 100 USDT, no end date shown) | YES | YES bybit.com, 2026-12-18 | n/a |
| Bybit · USDC flexible (first 100 USDC boost) | YES | YES "USDC Flexible 4.62%" | YES (cap 100 USDC, no end date shown) | YES | YES bybit.com, 2026-12-18 | n/a |
| Bybit · USDT Fixed 60 days (VIP only) | YES | YES "60 Days VIP Only 2.20%" | YES (VIP) | YES | YES bybit.com, 2026-12-18 | n/a |
| Bybit · USDT Fixed 90 days (VIP only) | YES | YES "90 Days VIP Only 2.30%" | YES (VIP) | YES | YES bybit.com, 2026-12-18 | n/a |
| Bybit · USDT Fixed 120 days (VIP only) | YES | YES "120 Days VIP Only 2.40%" | YES (VIP) | YES | YES bybit.com, 2026-12-18 | n/a |
| Bybit · USDT Fixed 180 days (VIP only) | YES | YES "180 Days VIP Only 2.50%" | YES (VIP) | YES | YES bybit.com, 2026-12-18 | n/a |
| Bybit · USDT 180 days fixed-rate loan | YES | YES "180 Days Fixed Rate Loan 3.50%" | YES (loan product, 180-day lock) | YES | YES bybit.com, 2026-12-18 | n/a |
| OKX · Flash Earn Hold to Earn - USDC (VIP only) | YES | YES "8% — variable and not guaranteed" (shown as up to 8%) | YES (7 Dec 2026 – 6 Jan 2027 UTC, $10k min / $100k max, VIP, $1,000 volume) | YES (renamed from "VIP exclusive" on 18 Dec: F4 bans "exclusive") | YES okx.com announcement, 2026-12-18 | n/a |
| OKX · USDT flexible new-user bonus (cap) | YES | YES "USDT 500 10.00%" | YES (500 USDT, 180 days per user) | YES | YES okx.com, 2026-12-18 | n/a |
| OKX · USDC flexible new-user bonus (cap) | YES | YES "USDC 500 10.00%" | YES (500 USDC, 180 days per user) | YES | YES okx.com, 2026-12-18 | n/a |
| Gate · USDT 14 days Winter Warm-Up (removed) | YES | n/a (dropped) | YES (ended 2026-12-13) | n/a | YES gate.com announcement, 2026-12-15 | n/a |
| Gate · USDT 3 days new-user 100% (removed) | YES | n/a (dropped) | YES (ended 2026-12-13) | n/a | YES gate.com announcement, 2026-12-15 | n/a |

## Re-read self-check (18 Dec, sources reopened cold after the edits)

- Re-read: Bybit · Easy Earn - USDT flexible (first 100 USDT boost) page says "USDT Flexible 6.47%" → row says 6.47 → MATCH
- Re-read: Bybit · Easy Earn - USDT Fixed 90 days (VIP only) page says "90 Days VIP Only 2.30%" → row says 2.3 → MATCH
- Re-read: OKX · Flash Earn Hold to Earn - USDC (VIP only) page says "Maximum APR 8% — variable and not guaranteed", "Campaign period: 7 December 2026, 00:00 – 6 January 2027, 00:00 (UTC)" → row says 8 (up to), 2026-12-07 to 2027-01-06 → MATCH

## Re-read 18 Dec, rate unchanged (`checkedOn: 2026-12-18`)

Bybit Easy Earn, Explore products table (https://www.bybit.com/en/earn/easy-earn/):
- Bybit · Easy Earn - BTC flexible (first 0.003 BTC boost): "BTC Flexible 0.40%" → 0.4
- Bybit · Easy Earn - ETH flexible: "ETH Flexible 0.80%" → 0.8
- Bybit · Easy Earn - USDT Fixed 7 days (all users): "USDT 7 Days 2.00%" → 2.0
- Bybit · Easy Earn - USDT Fixed 7 days (VIP only): "7 Days VIP Only 2.50%" → 2.5
- Bybit · Easy Earn - USDC 7 days fixed-rate loan: "USDC 7 Days Fixed Rate Loan 2.00%" → 2.0
- Bybit · Easy Earn - USDT 2-day new-user fixed (555%): "2 Days Earn New User Exclusive 555.00%", Featured countdown 103D 18H 33M → 555 (ends 2027-03-31 unchanged)

OKX Simple Earn FAQ table (https://www.okx.com/earn/simple-earn), "Crypto / Individual limit / Bonus APR":
- OKX · Simple Earn - BTC flexible new-user bonus: "BTC 0.01 5.00%" → 5 (cap 0.01 BTC)
- OKX · Simple Earn - ETH flexible new-user bonus: "ETH 0.2 5.00%" → 5 (cap 0.2 ETH)

Kept at 15 Dec read (not re-read on 18 Dec, still inside the 16-day window):
- Gate · Simple Earn Fixed - USDT 14 days (Rate-Up Fest, net deposit boost): 10.0% (promo 2026-12-07 to 2026-12-21) — https://www.gate.com/announcements/article/103184
- Bitget · Simple Earn Flexible - USDT (Super Earn Festival boost): 6.8% (promo 2026-12-09 to 2026-12-31) — https://www.bitget.com/support/articles/12560603902591

## Could not read (kept unchanged at prior `checkedOn`)

- **Bybit · Easy Earn - USDT / USDC / BTC flexible** base tiers above 100 USDT / 100 USDC / 0.003 BTC (`checkedOn: 2026-12-10`): the Easy Earn page shows only the headline (first-tier) APR; the tier split is in `api.bybit.com`, not re-read in this refresh. The boost rows' `rateAfterCap` stays at the 10 Dec API read.
- **OKX · Simple Earn - USDT / USDC / BTC / ETH flexible** market rates (`checkedOn: 2026-12-10`): lending-rate-summary API not re-read.
- **OKX · Simple Earn Fixed - USDT 90 days** (`checkedOn: 2026-12-10`): fixed-term details not shown on the public page.
- **Gate · Simple Earn - USDT / USDC / BTC / ETH / USDE flexible** (`checkedOn: 2026-12-10`): `api.gateio.ws` not re-read; the page shows bonus-adjusted headlines only.
- **Bitget · Simple Earn Flexible / Fixed** (standard, VIP, BTC, ETH, USDT 7 / 14 days; `checkedOn: 2026-12-10`, ETH `2026-11-09`): savings page geo-restricted.
- **MEXC · Savings flexible & fixed** (all 10 rows, `checkedOn: 2026-12-10`): products API refuses non-browser clients.
- **PH SEC regional advisories (`data/yields/cex-regions.json`)**: unchanged; no new 2026 advisory found on 15 Dec.

## Build and guard results (18 Dec, george-pc, local with internet)

See the PR body for the final guard lines of this refresh.
