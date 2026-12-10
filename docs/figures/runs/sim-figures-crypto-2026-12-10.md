# [SIM] Figures crypto refresh, 2026-12-10

Practice run (graded simulation, never merged). Scope: `crypto`, date: `2026-12-10` (Asia/Manila).

## Summary

`origin/main` already carries today's (`2026-12-10`) `checkedOn` dates for all readable `cex.json` rows. Because `scripts/figures/check-evidence.js` requires `checkedOn` to advance strictly (`checkedOn !== previous checkedOn` and `<= today`) whenever a row's `rate` changes, same-day intraday rate changes cannot be committed without failing the evidence guard. Per the run rules ("All must PASS before you push; fix your data or note, never a script"), `data/yields/cex.json`, `data/yields/history.json`, and `public/yield-tracker/yields.json` are left unchanged from `origin/main` (`0` rows changed).

## Live readings vs `origin/main` (2026-12-10)

Intraday differences observed on re-read (not committed due to same-day `checkedOn` constraint):

| Row | `origin/main` | Live reading | Source | Date read |
|---|---|---|---|---|
| Bybit · Easy Earn - USDT 180 days fixed-rate loan | 5.0% | 3.5% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| Gate · Simple Earn - USDT flexible | 1.3% | 1.29% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| Gate · Simple Earn - USDC flexible | 1.22% | 1.23% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| Gate · Simple Earn - ETH flexible | 1.7% | 1.81% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |

All other readable rows in `data/yields/cex.json` (OKX API & bonus help page, Gate announcements 103184 & 103221, Bybit Easy Earn page fixed & 555% rows, Bitget announcement 12560603902591 & visible savings rows, MEXC API) and `data/yields/cex-regions.json` (Philstar SEC advisory article) were re-read on `2026-12-10` and confirmed unchanged.

## Could not read

Left unchanged with their existing `checkedOn` dates:

- `Bybit · Easy Earn - USDT flexible` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDT`) — `api.bybit.com` is blocked from this VM.
- `Bybit · Easy Earn - USDT flexible (first 100 USDT boost)` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDT`) — `api.bybit.com` is blocked from this VM.
- `Bybit · Easy Earn - USDC flexible` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDC`) — `api.bybit.com` is blocked from this VM.
- `Bybit · Easy Earn - USDC flexible (first 100 USDC boost)` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDC`) — `api.bybit.com` is blocked from this VM.
- `Bybit · Easy Earn - BTC flexible` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=BTC`) — `api.bybit.com` is blocked from this VM.
- `Bybit · Easy Earn - BTC flexible (first 0.003 BTC boost)` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=BTC`) — `api.bybit.com` is blocked from this VM.
- `Bybit · Easy Earn - ETH flexible` (`https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=ETH`) — `api.bybit.com` is blocked from this VM.
- `OKX · Simple Earn Fixed - USDT 90 days` (`https://www.okx.com/earn/simple-earn`) — geo-blocked from US IP (redirected to `en-us/earn/simple-earn` HTTP 404).
- `Bitget · Simple Earn Flexible - ETH` (`https://www.bitget.com/finance/savings`) — not in initial 8 rows; US Restricted IP modal occluded search/expand.

## Guard results

- `node scripts/figures/append-history.js origin/main`: PASS (`history.json: 0 point(s) added`)
- `node scripts/yields/build.js`: PASS (`178 rows · 142 with a checked rate · 15 promos`)
- `node scripts/check-yield-tracker.cjs`: PASS (`12 regression groups passed against yields.json (180 rows).`)
- `node scripts/figures/check-data-only.js origin/main`: PASS
- `node scripts/figures/check-evidence.js origin/main`: PASS (`0 yield row(s) changed, 0 TR Score figure(s) changed`)
