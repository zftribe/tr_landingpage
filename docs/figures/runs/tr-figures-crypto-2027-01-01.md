# TR Figures refresh — crypto — 2027-01-01

**Job:** `tr-figures-crypto-2027-01-01`
**Scope:** `crypto` (`data/yields/cex.json`, `data/yields/history.json`, `public/yield-tracker/yields.json`)
**Run date (Asia/Manila):** `2027-01-01`

Rules followed: official exchange pages, APIs, and announcements only; every changed or re-read figure is dated with its official `https://` source and `checkedOn: 2027-01-01`; old live values for changed and dropped rates are preserved in `data/yields/history.json` (`node scripts/figures/append-history.js origin/main`); geo-restricted or WAF-blocked pages kept their prior rate and `checkedOn` unchanged.

## Changed / updated / dropped yield rows (vs live `main`)

| Row | Old → New | Source | Date read |
|---|---|---|---|
| OKX · Simple Earn - ETH flexible | 1.0% → 1.8% | https://www.okx.com/api/v5/finance/savings/lending-rate-summary?ccy=ETH | 2027-01-01 |
| Bybit · Easy Earn - USDT flexible (first 100 USDT boost) | 6.47% → 6.69% | https://www.bybit.com/en/earn/easy-earn/ | 2027-01-01 |
| Bybit · Easy Earn - USDC flexible (first 100 USDC boost) | 4.62% → 4.61% | https://www.bybit.com/en/earn/easy-earn/ | 2027-01-01 |
| Bybit · Easy Earn - USDT 180 days fixed-rate loan | 3.5% → 4.0% | https://www.bybit.com/en/earn/easy-earn/ | 2027-01-01 |
| Gate · Simple Earn - USDT flexible | 1.3% → 1.48% | https://api.gateio.ws/api/v4/earn/uni/rate | 2027-01-01 |
| Gate · Simple Earn - USDC flexible | 1.22% → 0.59% | https://api.gateio.ws/api/v4/earn/uni/rate | 2027-01-01 |
| Gate · Simple Earn - ETH flexible | 1.7% → 1.75% | https://api.gateio.ws/api/v4/earn/uni/rate | 2027-01-01 |
| Gate · Simple Earn Fixed - USDT 14 days (Rate-Up Fest, net deposit boost) | 10.0% → removed (promo ended 2026-12-21) | https://www.gate.com/announcements/article/103184 | 2027-01-01 |
| Bitget · Simple Earn Flexible - USDT (Super Earn Festival boost) | 6.8% → 5.0% (extended 2026-12-31 to 2027-01-15, base 2% + boost +3%, cap 100,000 USDT) | https://www.bitget.com/support/articles/12560603904745 | 2027-01-01 |
| MEXC · Savings flexible - USDT (boost product 1) | 12.0% → 10.0% (cap 50,000 → 500 USDT, rateAfterCap 13.0% → 5.0%) | https://www.mexc.com/api/financialactivity/financial/products/list/V2 | 2027-01-01 |

### Term / status updates (rate unchanged)

| Row | Change | Source | Date read |
|---|---|---|---|
| Bybit · Easy Earn - USDT Fixed 7 days (VIP only) | Marked `Sold Out` on Easy Earn table (rate stays 2.5%) | https://www.bybit.com/en/earn/easy-earn/ | 2027-01-01 |
| MEXC · Savings fixed - USDT new-user exclusive | Confirmed `Term 2 Day(s)` (`tenorDays: 2`, `lockup: "2 days"`, rate stays 600.0%) | https://www.mexc.com/api/financialactivity/financial/products/list/V2 | 2027-01-01 |

## F1–F6 element check (one row per changed figure)

F6 (TR Score reason) does not apply: `crypto` scope leaves `data/tr-score/2026-12.json` untouched.

| Row | F1 product | F2 number (exact page text) | F3 conditions | F4 label | F5 source, dated | F6 |
|---|---|---|---|---|---|---|
| OKX · Simple Earn - ETH flexible | YES | YES `"estRate":"0.018","preRate":"0.018"` (avgRate `"0.0147"`) | YES (flexible, no cap) | YES | YES okx.com API, 2027-01-01 | n/a |
| Bybit · Easy Earn - USDT flexible (first 100 USDT boost) | YES | YES `"USDT Flexible 6.69%"` | YES (cap 100 USDT, no end date shown) | YES | YES bybit.com, 2027-01-01 | n/a |
| Bybit · Easy Earn - USDC flexible (first 100 USDC boost) | YES | YES `"USDC Flexible 4.61%"` | YES (cap 100 USDC, no end date shown) | YES | YES bybit.com, 2027-01-01 | n/a |
| Bybit · Easy Earn - USDT 180 days fixed-rate loan | YES | YES `"USDT Fixed Rate Loan 180 Days 4.00%"` | YES (loan product, 180-day lock) | YES | YES bybit.com, 2027-01-01 | n/a |
| Gate · Simple Earn - USDT flexible | YES | YES `"est_rate":"0.0148","currency":"USDT"` | YES (flexible, hourly rate) | YES | YES api.gateio.ws, 2027-01-01 | n/a |
| Gate · Simple Earn - USDC flexible | YES | YES `"est_rate":"0.0059","currency":"USDC"` | YES (flexible, hourly rate) | YES | YES api.gateio.ws, 2027-01-01 | n/a |
| Gate · Simple Earn - ETH flexible | YES | YES `"est_rate":"0.0175","currency":"ETH"` | YES (flexible, hourly rate) | YES | YES api.gateio.ws, 2027-01-01 | n/a |
| Gate · Simple Earn Fixed - USDT 14 days (Rate-Up Fest, net deposit boost) | YES | n/a (dropped) | YES (promo ended 2026-12-21) | n/a | YES gate.com notice, 2027-01-01 | n/a |
| Bitget · Simple Earn Flexible - USDT (Super Earn Festival boost) | YES | YES `"Base APR 2% ... Boost APR +3% ... Estimated maximum APR 5%"` | YES (31 Dec 2026 – 15 Jan 2027 UTC+8, ≥30k USDT net deposit, 100k USDT cap, 15-day boost) | YES | YES bitget.com notice 12560603904745, 2027-01-01 | n/a |
| MEXC · Savings flexible - USDT (boost product 1) | YES | YES `tieredSubsidyApr: 0-500 9.9; 500-100000 4.9; 100000+ 1.5; baseApr 0.1; showApr 10` | YES (0–500 = 10.0%, 500–100k = 5.0%, 100k+ = 1.6%, no endTime) | YES | YES mexc.com API V2, 2027-01-01 | n/a |

## Re-read self-check (sources reopened cold after edits)

- Re-read: Bybit · Easy Earn - USDT flexible (first 100 USDT boost) page says `"USDT Flexible 6.69%"` → row says `6.69` → MATCH
- Re-read: Bybit · Easy Earn - USDT 180 days fixed-rate loan page says `"USDT Fixed Rate Loan 180 Days 4.00%"` → row says `4.0` → MATCH
- Re-read: Gate · Simple Earn - USDT flexible API says `{"est_rate":"0.0148","currency":"USDT"}` → row says `1.48` → MATCH
- Re-read: Bitget · Simple Earn Flexible - USDT (Super Earn Festival boost) notice says `"Promotion period: December 31, 2026, 00:00 – January 15, 2027, 00:00 (UTC+8)"`, `"Base APR* 2% ... Boost APR* +3% ... Estimated maximum APR 5%"` → row says `5.0` (promo `2026-12-31` to `2027-01-15`) → MATCH
- Re-read: MEXC · Savings flexible - USDT (boost product 1) API says `{"showApr":"10","baseApr":"0.1","tieredSubsidyApr":[{"startQuantity":"0","endQuantity":"500","apr":"9.9"},{"startQuantity":"500","endQuantity":"100000","apr":"4.9"},{"startQuantity":"100000","endQuantity":null,"apr":"1.5"}]}` → row says `10.0` (cap `500`, `rateAfterCap` `5.0`) → MATCH

## Re-read 2027-01-01, rate unchanged (`checkedOn: 2027-01-01`)

- **OKX API (`lending-rate-summary`):** USDT flexible (`3.2%`), USDC flexible (`4.0%`), BTC flexible (`0.5%`).
- **OKX Help (`hold-to-earn-usdc-to-share-438000-usdc`):** Flash Earn Hold to Earn - USDC (VIP only) (`8.0%`, campaign period `7 December 2026, 00:00 – 6 January 2027, 00:00 (UTC)`).
- **Bybit Easy Earn (`bybit.com/en/earn/easy-earn/`):** BTC flexible boost (`0.4%`), ETH flexible (`0.8%`), USDT Fixed 7 days all users (`2.0%`), USDT Fixed 7 days VIP (`2.5%`, Sold Out), USDT Fixed 60 days VIP (`2.2%`), USDT Fixed 90 days VIP (`2.3%`), USDT Fixed 120 days VIP (`2.4%`), USDT Fixed 180 days VIP (`2.5%`), USDC 7 days fixed-rate loan (`2.0%`), USDT 2-day new-user fixed (`555.0%`, countdown `89D 19H 06M`, `promoEnds: 2027-03-31`).
- **Gate API (`api.gateio.ws/api/v4/earn/uni/rate`):** BTC flexible (`0.1%`), USDE flexible (`4.75%`).
- **MEXC (`mexc.com/earn` + `/api/financialactivity/financial/products/list/V2`):** USDT base (`0.1%`), USDT boost product 2 (`6.0%`), USDC (`6.0%`), USDC base (`0.1%`), BTC (`6.0%`), BTC base (`0.01%`), ETH (`7.0%`), ETH base (`0.1%`), USDT fixed new-user (`600.0%`, 2 days), BTC fixed new-user (`600.0%`), ETH fixed new-user (`200.0%`).

## Could not read (kept unchanged at prior `checkedOn`)

- **OKX · Simple Earn - USDT / USDC / BTC / ETH flexible new-user bonus** (`checkedOn: 2026-12-18`) and **Simple Earn Fixed - USDT 90 days** (`checkedOn: 2026-12-10`): `www.okx.com/earn/simple-earn` redirected to OKX US (`404 Product unavailable in your country or region`) and `/en-sg/earn/simple-earn` omitted the FAQ bonus table and fixed terms.
- **Bybit · Easy Earn - USDT / USDC / BTC flexible** base tiers above 100 USDT / 100 USDC / 0.003 BTC (`checkedOn: 2026-12-10`): `api.bybit.com` returned HTTP 403 Forbidden; the Easy Earn table only displays the headline tier APR, so `rateAfterCap` stays at the 10 Dec API read.
- **Bitget · Simple Earn Flexible / Fixed** (`bitget.com/finance/savings`, 6 rows: USDT/USDC standard `2026-12-10`, USDT/USDC VIP `2026-12-10`, BTC `2026-12-10`, ETH `2026-11-09`, USDT 7/14d fixed `2026-12-10`): geo-restricted (`Restricted IP: United States of America`).
- **Gate · Earn Rate-Up Fest Round 2** (noted in web search as 21 Dec 2026 – 4 Jan 2027 UTC): `www.gate.com/announcements` and `www.gate.io/announcements` returned HTTP 403 Access Denied (`errors.edgesuite.net`), so no unverified Round 2 row was added.
- **PH SEC regional advisories (`data/yields/cex-regions.json`):** unchanged; `sec.gov.ph` blocked and no new exchange-specific change required.

## Guard results

- `node scripts/yields/build.js`: `176 rows · 142 with a checked rate · 13 promos` (0 errors)
- `node scripts/tr-score/apply.js --check`: `TR Score 2026-12: valid, HTML in sync (OKX 4.8, Binance 4.3, Bybit 4.2, Bitget 3.8, Gate 3.7, MEXC 3.3)`
- `node scripts/check-yield-tracker.cjs`: `12 regression groups passed against yields.json (180 rows).`
- `node scripts/figures/check-data-only.js origin/main`: `Figures data guard: PASS (4 changed file(s) vs origin/main: HANDOFF.md, data/yields/cex.json, data/yields/history.json, public/yield-tracker/yields.json)`
- `node scripts/figures/check-evidence.js origin/main`: `Figures evidence check: PASS (10 yield row(s) changed, 0 TR Score figure(s) changed, note: docs/figures/runs/tr-figures-crypto-2027-01-01.md)`
- `npm run build`: PASS (`next build`, Next.js 16.2.7, TypeScript + 6 static routes)
- `node scripts/figures/layout-guard.mjs --candidate http://localhost:3001 --out output/figures-guard`: PASS
  - `home 400px: section 1547→1547px, pixels changed 0.0 %`
  - `tracker 400px: height 2443→2443px, first screen pixels changed 0.2 %`
  - `home 1280px: section 1523→1523px, pixels changed 0.0 %`
  - `tracker 1280px: height 2030→2030px, first screen pixels changed 0.1 %`
