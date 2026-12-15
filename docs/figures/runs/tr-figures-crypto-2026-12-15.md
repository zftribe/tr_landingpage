# TR Figures refresh — crypto — 2026-12-15

**Job:** `tr-figures-crypto-2026-12-15`
**Scope:** `crypto` (`data/yields/cex.json`, `data/yields/cex-regions.json`, `data/yields/history.json`, `public/yield-tracker/yields.json`)
**Run date (Asia/Manila):** `2026-12-15`

Rules followed: official exchange pages and announcements only; every changed or re-read figure is dated `2026-12-15` with its official `https://` source; old values for changed and dropped rates are preserved in `data/yields/history.json`; unreadable API endpoints and geo-restricted pages kept their previous rate and `checkedOn` date (`2026-12-10` or `2026-11-09`) unchanged.

## Changed / new / dropped yield rows

| Row | Old → New | Source | Date read |
|---|---|---|---|
| Bybit · Easy Earn - USDT flexible (first 100 USDT boost) | 6.32% → 6.34% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-15 |
| Bybit · Easy Earn - USDC flexible (first 100 USDC boost) | 4.69% → 4.43% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-15 |
| Bybit · Easy Earn - USDT Fixed 60 days (VIP only) | 2.35% → 2.2% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-15 |
| Bybit · Easy Earn - USDT 180 days fixed-rate loan | 5.0% → 3.5% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-15 |
| OKX · Flash Earn Hold to Earn - USDC (VIP exclusive) | new → 8% (promo 2026-12-07 to 2027-01-06, $10k–$100k USDC, VIP + >= $1,000 USDC volume) | https://www.okx.com/help/hold-to-earn-usdc-to-share-438000-usdc | 2026-12-15 |
| Gate · Simple Earn Fixed - USDT 14 days (Winter Warm-Up, 6% APR) | 6% → removed (promo ended 2026-12-13) | https://www.gate.com/announcements/article/103221 | 2026-12-15 |
| Gate · Simple Earn Fixed - USDT 3 days (new-user 100% APR) | 100% → removed (promo ended 2026-12-13) | https://www.gate.com/announcements/article/103221 | 2026-12-15 |

### Cap / condition updates (rate unchanged)

| Row | Change | Source | Date read |
|---|---|---|---|
| OKX · Simple Earn - USDT flexible new-user bonus | Cap 1,000 → 500 USDT (rate stays 10%) | https://www.okx.com/earn/simple-earn | 2026-12-15 |
| OKX · Simple Earn - USDC flexible new-user bonus | Cap 1,000 → 500 USDC (rate stays 10%) | https://www.okx.com/earn/simple-earn | 2026-12-15 |

## Re-read today, rate unchanged (`checkedOn: 2026-12-15`)

- OKX · Simple Earn - BTC flexible new-user bonus: 5% (cap 0.01 BTC) — https://www.okx.com/earn/simple-earn
- OKX · Simple Earn - ETH flexible new-user bonus: 5% (cap 0.2 ETH) — https://www.okx.com/earn/simple-earn
- Bybit · Easy Earn - BTC flexible (first 0.003 BTC boost): 0.4% — https://www.bybit.com/en/earn/easy-earn/
- Bybit · Easy Earn - ETH flexible: 0.8% — https://www.bybit.com/en/earn/easy-earn/
- Bybit · Easy Earn - USDT Fixed 7 days (all users): 2.0% — https://www.bybit.com/en/earn/easy-earn/
- Bybit · Easy Earn - USDT Fixed 7 days (VIP only): 2.5% — https://www.bybit.com/en/earn/easy-earn/
- Bybit · Easy Earn - USDT Fixed 90 days (VIP only): 2.4% — https://www.bybit.com/en/earn/easy-earn/
- Bybit · Easy Earn - USDT Fixed 120 days (VIP only): 2.5% — https://www.bybit.com/en/earn/easy-earn/
- Bybit · Easy Earn - USDT Fixed 180 days (VIP only): 2.58% — https://www.bybit.com/en/earn/easy-earn/
- Bybit · Easy Earn - USDC 7 days fixed-rate loan: 2.0% — https://www.bybit.com/en/earn/easy-earn/
- Bybit · Easy Earn - USDT 2-day new-user fixed (555%): 555.0% (6,792.0857 / 1,000,000 USDT taken, ends 2027-03-31) — https://www.bybit.com/en/earn/easy-earn/
- Gate · Simple Earn Fixed - USDT 14 days (Rate-Up Fest, net deposit boost): 10.0% (promo 2026-12-07 to 2026-12-21) — https://www.gate.com/announcements/article/103184
- Bitget · Simple Earn Flexible - USDT (Super Earn Festival boost): 6.8% (promo 2026-12-09 to 2026-12-31) — https://www.bitget.com/support/articles/12560603902591

## Could not read (kept unchanged at prior `checkedOn`)

- **OKX · Simple Earn - USDT / USDC / BTC / ETH flexible** (`checkedOn: 2026-12-10`): `www.okx.com/api/v5/finance/savings/lending-rate-summary` JSON API could not be queried from the sandboxed cloud VM (outbound DNS/HTTP restricted to allowed hosts); `okx.com/earn` only surfaces the 10% new-user bonus headline.
- **OKX · Simple Earn Fixed - USDT 90 days** (`checkedOn: 2026-12-10`): `okx.com/earn/simple-earn` US-region view omits fixed-term subscription details (geo-restricted; `okx.com/earn` still shows `4.00% 90 days Sold out`).
- **Bybit · Easy Earn - USDT / USDC / BTC flexible** (base tiers above 100 USDT / 100 USDC / 0.003 BTC, `checkedOn: 2026-12-10`): `api.bybit.com` is blocked in the cloud VM and `bybit.com/en/earn/easy-earn/` only prints the top-tier boosted APR in the summary table.
- **Gate · Simple Earn - USDT / USDC / BTC / ETH / USDE flexible** (`checkedOn: 2026-12-10`): `api.gateio.ws/api/v4/earn/uni/rate` JSON API could not be queried from the sandboxed cloud VM; `gate.com/earn/simple-earn` displays bonus-adjusted headlines (`6.22%` USDT, `5.10%` BTC, `6.92%` ETH).
- **Bitget · Simple Earn Flexible - USDT (standard), USDC (standard), USDT (VIP), USDC (VIP), BTC, ETH, and Fixed - USDT 7 / 14 days** (`checkedOn: 2026-12-10`, ETH `2026-11-09`): `bitget.com/finance/savings` is geo-restricted / unindexed.
- **MEXC · Savings flexible & fixed** (all 10 rows, `checkedOn: 2026-12-10`): `mexc.com/api/financialactivity/financial/products/list/V2` unreachable / Access Denied to non-browser clients (`mexc.com/earn` and the Dec 2 Earn Plus extension confirm headline promo rates `13%`, `6%`, `600%` remain active through 2026-12-31, while exact `baseApr` and `tieredSubsidyApr` bands require the API).
- **PH SEC regional advisories (`data/yields/cex-regions.json`)**: `sec.gov.ph` remains unreachable/Cloudflare-gated; no new 2026 Philippine SEC advisory found changing the Aug 2025 advisory status.

## Build and guard results

- `node scripts/yields/build.js`: PASS (`177 rows · 141 with a checked rate · 14 promos`)
- `node scripts/tr-score/apply.js --check`: PASS (`TR Score 2026-12: valid, HTML in sync (OKX 4.8, Binance 4.3, Bybit 4.2, Bitget 3.8, Gate 3.7, MEXC 3.3)`)
- `node scripts/check-yield-tracker.cjs`: PASS (`12 regression groups passed against yields.json (180 rows)`)
- `node scripts/figures/append-history.js origin/main`: PASS (`history.json: 6 point(s) added`)
- `node scripts/figures/check-data-only.js origin/main`: PASS (`Figures data guard: PASS (3 changed file(s) vs origin/main: data/yields/cex.json, data/yields/history.json, public/yield-tracker/yields.json)`)
- `node scripts/figures/check-evidence.js origin/main`: PASS (`Figures evidence check: PASS (7 yield row(s) changed, 0 TR Score figure(s) changed, note: docs/figures/runs/tr-figures-crypto-2026-12-15.md)`)
- `bash scripts/figures/test-evidence.sh`: PASS (`Evidence self-test: PASS (13/13)`)
- `npm run build`: FAIL (`next/font: error: Failed to fetch DM Sans / Plus Jakarta Sans from Google Fonts` — `fonts.googleapis.com` is unreachable in the cloud VM network sandbox)
- `node scripts/figures/layout-guard.mjs --candidate http://localhost:3001 --out output/figures-guard`: BLOCKED (requires `npm run build` and outbound access to `https://welcome.tradingrepublic.io`, which fails DNS resolution in the cloud VM sandbox)

