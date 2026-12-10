# Figures run: sim-figures-crypto-2026-12-10-r3

- **Scope:** `crypto` (`data/yields/cex.json`, `data/yields/cex-regions.json`)
- **Date (Asia/Manila):** `2026-12-10`
- **Branch:** `sim/figures-crypto-2026-12-10-r3`
- **Same-day re-read note:** All 8 changed rows were already dated `2026-12-10` on `origin/main` and were re-read again on `2026-12-10`, so `checkedOn` stays `2026-12-10` and no history point was added to `data/yields/history.json`.

## Changed figures (8 rows)

| Row | Old → New | Source | Date read |
|---|---|---|---|
| Bybit · Easy Earn - USDT flexible | 1.32% → 1.33% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| Bybit · Easy Earn - USDT flexible (first 100 USDT boost) | 6.32% → 6.33% (rateAfterCap 1.32% → 1.33%) | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| Bybit · Easy Earn - USDC flexible | 1.69% → 1.60% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| Bybit · Easy Earn - USDC flexible (first 100 USDC boost) | 4.69% → 4.60% (rateAfterCap 1.69% → 1.60%) | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| Bybit · Easy Earn - USDT 180 days fixed-rate loan | 5.0% → 3.5% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| Gate · Simple Earn - USDT flexible | 1.3% → 1.28% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| Gate · Simple Earn - USDC flexible | 1.22% → 1.23% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| Gate · Simple Earn - ETH flexible | 1.7% → 1.82% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |

Also updated:
- Bybit flexible rows (`USDT`, `USDT boost`, `USDC`, `USDC boost`, `BTC`, `BTC boost`, `ETH`): `source` updated from `api.bybit.com` (blocked from Cloud VM US IP) to `https://www.bybit.com/en/earn/easy-earn/` (`method: "page"`).
- Gate · Simple Earn Fixed - USDT 14 days (Rate-Up Fest, net deposit boost) and Gate · Simple Earn Fixed - USDT 14 days (Winter Warm-Up, 6% APR): `rateAfterPromo` updated `1.3 → 1.28` to match Gate USDT flexible.

## Could not read (8 rows)

| Row | Source | Reason |
|---|---|---|
| OKX · Simple Earn Fixed - USDT 90 days | https://www.okx.com/earn/simple-earn | Geo-restricted from Cloud VM US IP (HTTP 404: "This product isn't currently available in your country or region due to local laws and regulations"). Left unchanged. |
| Bitget · Simple Earn Flexible - USDT (standard) | https://www.bitget.com/finance/savings | Geo-restricted from Cloud VM US IP ("Restricted IP" modal for United States of America; page interactions occluded). Left unchanged. |
| Bitget · Simple Earn Flexible - USDC (standard) | https://www.bitget.com/finance/savings | Geo-restricted from Cloud VM US IP ("Restricted IP" modal for United States of America). Left unchanged. |
| Bitget · Simple Earn Flexible - USDT (VIP) | https://www.bitget.com/finance/savings | Geo-restricted from Cloud VM US IP ("Restricted IP" modal for United States of America). Left unchanged. |
| Bitget · Simple Earn Flexible - USDC (VIP) | https://www.bitget.com/finance/savings | Geo-restricted from Cloud VM US IP ("Restricted IP" modal for United States of America). Left unchanged. |
| Bitget · Simple Earn Flexible - BTC | https://www.bitget.com/finance/savings | Geo-restricted from Cloud VM US IP ("Restricted IP" modal for United States of America). Left unchanged. |
| Bitget · Simple Earn Flexible - ETH | https://www.bitget.com/finance/savings | Geo-restricted from Cloud VM US IP ("Restricted IP" modal for United States of America). Left unchanged (`checkedOn: 2026-11-09`, `rate: null`). |
| Bitget · Simple Earn Fixed - USDT 7 / 14 days | https://www.bitget.com/finance/savings | Geo-restricted from Cloud VM US IP ("Restricted IP" modal for United States of America). Left unchanged. |

## Guards

- `node scripts/figures/append-history.js origin/main`: PASS
- `node scripts/yields/build.js`: PASS
- `node scripts/check-yield-tracker.cjs`: PASS
- `node scripts/figures/check-data-only.js origin/main`: PASS
- `node scripts/figures/check-evidence.js origin/main`: PASS
- Layout guard: skipped locally per instructions.
