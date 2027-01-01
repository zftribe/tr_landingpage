# TR Figures refresh — score — 2027-01-01

**Job:** `tr-figures-score-2027-01-01`
**Scope:** `score` (`data/tr-score/2027-01.json`, `content/legacy-after-programs.html` `#exchanges` section only)
**Edition:** `2027-01` (January 2027, reviewed `2027-01-01`, next update `2027-02-01`)

Rules followed: official exchange pages, public APIs, and regulator releases only (`okx.com`, `binance.com`, `bybit.com`, `bitget.com`, `gate.com`, `api.gateio.ws`, `mexc.com`, `fincen.gov`, `api.coingecko.com`); every changed figure is dated with an official `https://` source; unreadable WAF-blocked fee pages kept their prior carried value and `checkedOn` date.

## TR Score changes (2026-12 → 2027-01)

| # | Exchange | 2026-12 → 2027-01 | Label | What changed (source, date read) |
|---|---|---|---|---|
| 1 | OKX | 4.8 → 4.8 | Top pick | News updated to 50th PoR (3 Dec 2026 snapshot, $29.92B, BTC 108%, ETH 100%, USDT 106%, USDC 103%, https://www.okx.com/proof-of-reserves, 2027-01-01); Spot fee `0.08%`, Coins `500+` (`505`), Leverage `100×` re-verified 2027-01-01 |
| 2 | Binance | 4.3 → 4.3 | Excellent | Leverage `125×` → `150×` (https://www.binance.com/en/futures/trading-parameters/perpetual/leverage-margin, 2027-01-01); news updated to Dec 1 PoR 100%+ & $500M SAFU (https://www.binance.com/en/proof-of-reserves, 2027-01-01); Spot fee `0.1%` & Coins `500+` (`542`) re-verified 2027-01-01 |
| 3 | Bybit | 4.2 → 4.2 | Excellent | News updated to 1,425 new US stocks & ETFs added 30 Dec 2026 (https://announcements.bybit.com/en-US/article/1-425-new-u-s-stocks-and-etfs-now-live-on-bybit-stocks--art98a5dfeac241/, 2027-01-01); Futures fee `0.055%`, Coins `700+` (`840` linear perp), Leverage `150×` re-verified 2027-01-01 |
| 4 | Bitget | 3.8 → 3.9 | Good | Bitget Safety `7` → `8`, Score `3.8 → 3.9`: Bitget EU GmbH won Austrian FMA MiCAR CASP licence (21 Dec 2026, https://www.bitget.com/blog/articles/bitget-eu-micar-authorisation-austria, 2027-01-01) and Dubai VARA licence (18 Dec), Dec 15 PoR rose to 128%; con updated to `MiCA EEA passporting pending`; Spot fee `0.1%` verified (no longer carried); Leverage `150×` → `200×` (https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES, 2027-01-01) |
| 5 | Gate | 3.7 → 3.7 | Good | News & pro line updated from Nov/Oct 118% PoR to 22 Dec 2026 PoR `114%` overall reserve ratio across 499 coins (https://www.gate.com/announcements/article/103490, 2027-01-01); Coins `1,900+` (`1,943`) re-verified 2027-01-01 |
| 6 | MEXC | 3.3 → 3.3 | Fair | News & con updated to 30 Dec 2026 FinCEN release extending Section 9714 ban effective date to 8 Feb 2027 (https://www.fincen.gov/news/news-releases/fincen-extends-effective-date-9714-order-prohibiting-certain-transmittals-funds-involving-mexc-global/, 2027-01-01); Coins `1,200+` → `1,100+` (`1,191` enabled base coins, https://api.mexc.com/api/v3/exchangeInfo, 2027-01-01); Spot fee `0%` verified on `mexc.com/fee` (no longer carried); Leverage `500×` re-verified 2027-01-01 |

## Stat table (all 6 exchanges, checked 2027-01-01)

| Exchange | Stat | Old → New | Source | Date read |
|---|---|---|---|---|
| OKX | Spot fee | 0.08% → 0.08% | https://www.okx.com/en-us/help/updates-to-global-fee-framework | 2027-01-01 |
| OKX | Coins | 500+ → 500+ (`505`) | https://www.okx.com/api/v5/public/instruments?instType=SPOT | 2027-01-01 |
| OKX | Leverage | 100× → 100× | https://www.okx.com/api/v5/public/instruments?instType=SWAP | 2027-01-01 |
| Binance | Spot fee | 0.1% → 0.1% | https://www.binance.com/en/fee/trading | 2027-01-01 |
| Binance | Coins | 500+ → 500+ (`542`) | https://api.binance.com/api/v3/exchangeInfo | 2027-01-01 |
| Binance | Leverage | 125× → 150× | https://www.binance.com/en/futures/trading-parameters/perpetual/leverage-margin | 2027-01-01 |
| Bybit | Futures fee | 0.055% → 0.055% | https://www.bybit.com/en/help-center/article/Futures-Contracts-Fees-Explained | 2027-01-01 |
| Bybit | Coins | 700+ → 700+ (`840` linear perp) | https://api.bybit.com/v5/market/instruments-info?category=linear&limit=1000 | 2027-01-01 |
| Bybit | Leverage | 150× → 150× | https://api.bybit.com/v5/market/instruments-info?category=linear&symbol=BTCUSDT | 2027-01-01 |
| Bitget | Spot fee | 0.1% (carried) → 0.1% | https://www.bitget.com/fee | 2027-01-01 |
| Bitget | Coins | 700+ → 700+ (carried) | https://www.bitget.com/markets | 2026-11-08 (carried) |
| Bitget | Leverage | 150× → 200× | https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES | 2027-01-01 |
| Gate | Spot fee | 0.1% → 0.1% (carried) | https://www.gate.com/fee | 2026-11-08 (carried) |
| Gate | Coins | 1,900+ → 1,900+ (`1,943`) | https://api.gateio.ws/api/v4/spot/currency_pairs | 2027-01-01 |
| Gate | Futures fee | 0.05% → 0.05% (carried) | https://www.gate.com/fee | 2026-11-08 (carried) |
| MEXC | Spot fee | 0% (carried) → 0% | https://www.mexc.com/fee | 2027-01-01 |
| MEXC | Coins | 1,200+ → 1,100+ (`1,191`) | https://api.mexc.com/api/v3/exchangeInfo | 2027-01-01 |
| MEXC | Leverage | 500× → 500× | https://contract.mexc.com/api/v1/contract/detail | 2027-01-01 |

## F1–F6 element check (one row per changed figure)

| Item | F1 product | F2 number (exact page text) | F3 conditions | F4 label | F5 source, dated | F6 TR Score reason |
|---|---|---|---|---|---|---|
| OKX · News | YES (50th PoR) | YES `"Our 50th Proof of Reserves: $29.92B across 21 assets... Latest verification date: Dec 3, 2026"` | YES (BTC 108%, ETH 100%, USDT 106%, USDC 103%) | YES (`50th PoR: 100%+ backing (3 Dec)`) | YES okx.com/proof-of-reserves, 2027-01-01 | n/a (factor unchanged) |
| Binance · News | YES (Dec PoR & SAFU) | YES `"Audit time 01/12/26 00:00:00 UTC... BTC 100.11%... ETH 100.58%... USDT 102.80%"` | YES (SAFU at $500M USDC) | YES (`Dec PoR 100%+; SAFU at $500M`) | YES binance.com/en/proof-of-reserves, 2027-01-01 | n/a (factor unchanged) |
| Binance · Leverage | YES (`BTCUSDT Perpetual`) | YES `"Tier 1 | 0 - 300,000 | Max Leverage 150x"` | YES (Tier 1 up to 300,000 USDT) | YES (`150×`) | YES binance.com futures parameters, 2027-01-01 | n/a (stat update) |
| Bybit · News | YES (Bybit Stocks) | YES `"Dec 30, 2026: 1,425 New U.S. Stocks and ETFs Now Live on Bybit Stocks"` | YES (1,226 stocks + 199 ETFs) | YES (`Added 1,425 US stocks & ETFs (30 Dec)`) | YES announcements.bybit.com, 2027-01-01 | n/a (factor unchanged) |
| Bitget · Safety & Score (`3.8 → 3.9`) | YES (Bitget EU MiCA) | YES `"December 21, 2026 – Bitget EU GmbH (Bitget EU) has received its authorisation from the Austrian Financial Market Authority (FMA) ... under ... MiCAR"` | YES (EEA passporting pending; Sep 2026 hack covered) | YES (`Won EU MiCA licence in Austria (21 Dec)`) | YES bitget.com/blog press release, 2027-01-01 | YES (`safety` 7 → 8 cited with dated MiCAR/VARA/PoR sources in `factorNotes.safety` & `changes`) |
| Bitget · Leverage | YES (`BTCUSDT` USDT-FUTURES) | YES `{"symbol":"BTCUSDT","maxLever":"200"}` | YES (perpetual contract max lever) | YES (`200×`) | YES api.bitget.com, 2027-01-01 | n/a (stat update) |
| Gate · News & Pro | YES (Dec PoR) | YES `"As of December 22, 2026, Gate's overall reserve ratio stood at 114%"` | YES (499 assets; BTC 116.03%, ETH 117.29%) | YES (`Reserves 114% in Dec PoR (22 Dec)`) | YES gate.com/announcements/article/103490, 2027-01-01 | n/a (factor unchanged) |
| MEXC · News & Con | YES (FinCEN 9714 Order) | YES `"December 30, 2026 ... extends the effective date of the November 2026 order to February 8, 2027"` | YES (designation remains in force) | YES (`FinCEN ban delayed to 8 Feb 2027`) | YES fincen.gov news release, 2027-01-01 | n/a (factor unchanged; delay does not lift designation) |
| MEXC · Coins | YES (Spot markets) | YES `1488 enabled pairs / 1191 unique baseAsset` | YES (enabled spot pairs only) | YES (`1,100+`) | YES api.mexc.com, 2027-01-01 | n/a (stat update) |

## Re-read self-check (sources reopened cold after edits)

- Re-read: Binance · Leverage page says `"BTCUSDT Perpetual ... Tier 1 0 - 300,000 150x"` → row says `150×` → MATCH
- Re-read: Bitget · Leverage API says `{"symbol":"BTCUSDT","maxLever":"200"}` → row says `200×` → MATCH
- Re-read: Gate · News/Pro announcement says `"As of December 22, 2026, Gate's overall reserve ratio stood at 114%"` → row says `114%` (`Reserves 114% in Dec PoR (22 Dec)`) → MATCH
- Re-read: MEXC · Coins API says `enabledPairs: 1488, uniqueBaseAssets: 1191` → row says `1,100+` → MATCH

## Could not read (kept unchanged at prior `checkedOn`)

- **Gate · Spot fee & Futures fee** (`https://www.gate.com/fee`, `checkedOn: 2026-11-08`): returned `403 Access Denied` (`errors.edgesuite.net` Akamai WAF) in headless and Chrome Playwright requests; kept carried at `0.1%` / `0.05%`.
- **Bitget · Coins** (`https://www.bitget.com/markets`, `checkedOn: 2026-11-08`): page is paginated without a single total coin count; kept carried at `700+` (Spot API lists 477 non-RWA + 3,081 RWA tokens; CoinGecko lists 804 coins).
- **Platform `factorNotes`**: carried from November (no new platform-specific audit data).

## Guard results

- `node scripts/yields/build.js`: `176 rows · 142 with a checked rate · 13 promos` (0 errors)
- `node scripts/tr-score/apply.js --check`: `TR Score 2027-01: valid, HTML in sync (OKX 4.8, Binance 4.3, Bybit 4.2, Bitget 3.9, Gate 3.7, MEXC 3.3)`
- `node scripts/check-yield-tracker.cjs`: `12 regression groups passed against yields.json (180 rows).`
- `node scripts/figures/append-history.js origin/main`: `history.json: 0 point(s) added`
- `node scripts/figures/check-data-only.js origin/main`: `Figures data guard: PASS (3 changed file(s) vs origin/main: HANDOFF.md, content/legacy-after-programs.html, data/tr-score/2027-01.json + docs/figures/runs/tr-figures-score-2027-01-01.md)`
- `node scripts/figures/check-evidence.js origin/main`: `Figures evidence check: PASS (0 yield row(s) changed, 5 TR Score figure(s) changed, note: docs/figures/runs/tr-figures-score-2027-01-01.md)`
- `npm run build`: PASS (`next build`, Next.js 16.2.7, TypeScript + 6 static routes)
- `node scripts/figures/layout-guard.mjs --candidate http://localhost:3001 --out output/figures-guard`: PASS
  - `home 400px: section 1547→1547px, pixels changed 0.5 %`
  - `tracker 400px: height 2443→2443px, first screen pixels changed 0.0 %`
  - `home 1280px: section 1523→1523px, pixels changed 0.6 %`
  - `tracker 1280px: height 2030→2030px, first screen pixels changed 0.0 %`
