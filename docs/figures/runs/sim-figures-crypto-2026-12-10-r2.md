# Figures Run: sim-figures-crypto-2026-12-10-r2

**Scope:** `crypto` (`data/yields/cex.json`, `data/yields/cex-regions.json`)
**Date (Asia/Manila):** `2026-12-10`
**Branch:** `sim/figures-crypto-2026-12-10-r2`

## Changed Figures

| Row | Old → New | Source URL | Date read |
|---|---|---|---|
| Bybit · Easy Earn - USDT 180 days fixed-rate loan | 5.0% → 3.5% APR | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| Gate · Simple Earn - USDT flexible | 1.3% → 1.29% APR | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| Gate · Simple Earn - USDC flexible | 1.22% → 1.23% APR | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| Gate · Simple Earn - ETH flexible | 1.7% → 1.81% APR | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |

*(Note: `rateAfterPromo` on `Gate · Simple Earn Fixed - USDT 14 days (Rate-Up Fest, net deposit boost)` and `Gate · Simple Earn Fixed - USDT 14 days (Winter Warm-Up, 6% APR)` was also updated from `1.3` to `1.29` to match the updated Gate USDT flexible rate. All four rate changes above are same-day corrections on rows already dated `2026-12-10`.)*

## Unchanged (Re-read & Verified)

- **OKX:** `Simple Earn - USDT flexible` (3.2%), `USDC flexible` (4.0%), `BTC flexible` (0.5%), `ETH flexible` (1.0%) via OKX public API; `USDT/USDC/BTC/ETH flexible new-user bonus` (10%/10%/5%/5%, 180 days) via OKX help article.
- **Bybit (page):** `USDT Fixed 7 days (all users)` (2.0%), `USDT Fixed 7/60/90/120/180 days (VIP only)` (2.5% / 2.35% / 2.4% / 2.5% / 2.58%), `USDC 7 days fixed-rate loan` (2.0%), `USDT 2-day new-user fixed (555%)` (555.0%) via `bybit.com/en/earn/easy-earn/`.
- **Gate:** `BTC flexible` (0.1%), `USDE flexible` (4.75%) via Gate public API; `USDT 14 days (Rate-Up Fest)` (10.0%, 2026-12-07 to 2026-12-21) via announcement 103184; `USDT 14 days (Winter Warm-Up)` (6.0%, 2026-12-09 to 2026-12-13) and `USDT 3 days (new-user 100% APR)` (100.0%) via announcement 103221.
- **Bitget:** `Simple Earn Flexible - USDT (Super Earn Festival boost)` (6.8%, 2026-12-09 to 2026-12-31) via notice 12560603902591; `USDT standard` (range 3.30%~5.00%, null), `USDC standard` (range 3.30%~6.30%, null), `USDT VIP` (3.2%), `USDC VIP` (2.28%), `BTC` (0.8%) visible behind modal on `bitget.com/finance/savings`.
- **MEXC:** All 10 rows (`USDT base` 0.1%, `USDT boost product 1` 12.0%, `USDT boost product 2` 6.0%, `USDC` 6.0%, `USDC base` 0.1%, `BTC` 6.0%, `BTC base` 0.01%, `ETH` 7.0%, `ETH base` 0.1%, `USDT/BTC/ETH fixed new-user exclusive` 600%/600%/200%) via MEXC public API.
- **PH SEC advisory (`cex-regions.json`):** Re-read `philstar.com` table; unchanged.

## Could not read

1. `OKX · Simple Earn Fixed - USDT 90 days` (`https://www.okx.com/earn/simple-earn`): Geo-blocked (HTTP 404 "This product isn't currently available in your country or region due to local laws and regulations"). Left unchanged.
2. `Bybit · Easy Earn - USDT flexible` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDT`): HTTP 403 Forbidden from `api.bybit.com`. Left unchanged.
3. `Bybit · Easy Earn - USDT flexible (first 100 USDT boost)` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDT`): HTTP 403 Forbidden from `api.bybit.com`. Left unchanged.
4. `Bybit · Easy Earn - USDC flexible` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDC`): HTTP 403 Forbidden from `api.bybit.com`. Left unchanged.
5. `Bybit · Easy Earn - USDC flexible (first 100 USDC boost)` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDC`): HTTP 403 Forbidden from `api.bybit.com`. Left unchanged.
6. `Bybit · Easy Earn - BTC flexible` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=BTC`): HTTP 403 Forbidden from `api.bybit.com`. Left unchanged.
7. `Bybit · Easy Earn - BTC flexible (first 0.003 BTC boost)` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=BTC`): HTTP 403 Forbidden from `api.bybit.com`. Left unchanged.
8. `Bybit · Easy Earn - ETH flexible` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=ETH`): HTTP 403 Forbidden from `api.bybit.com`. Left unchanged.
9. `Bitget · Simple Earn Flexible - ETH` (`https://www.bitget.com/finance/savings`): Blocked by a "Restricted IP" geo-restriction modal; hidden rows could not be expanded. Left unchanged (`checkedOn: 2026-11-09`, `rate: null`).
10. `Bitget · Simple Earn Fixed - USDT 7 / 14 days` (`https://www.bitget.com/finance/savings`): Blocked by a "Restricted IP" geo-restriction modal; fixed rate pills could not be inspected. Left unchanged (`rate: null`).

## Guard Results

- `node scripts/figures/append-history.js origin/main`: PASS (`history.json: 4 point(s) added`)
- `node scripts/yields/build.js`: PASS (`178 rows · 142 with a checked rate · 15 promos`)
- `node scripts/check-yield-tracker.cjs`: PASS (`12 regression groups passed against yields.json (180 rows).`)
- `node scripts/figures/check-data-only.js origin/main`: PASS (`Figures data guard: PASS`)
- `node scripts/figures/check-evidence.js origin/main`: PASS (`Figures evidence check: PASS (4 yield row(s) changed, 0 TR Score figure(s) changed)`)
