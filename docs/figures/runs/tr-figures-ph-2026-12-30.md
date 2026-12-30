# TR Figures refresh — ph — 2026-12-30

**Job:** `tr-figures-ph-2026-12-30`
**Scope:** `ph` (`data/yields/digital.json`, `data/yields/traditional.json`, `data/yields/usd.json`, `data/yields/fx-board.json`, `data/yields/history.json`, `public/yield-tracker/yields.json`)
**Run date (Asia/Manila):** `2026-12-30`

Rules followed: official bank, fund, and government pages/APIs/PDFs only; every re-read or changed figure is dated with its `https://` source and `checkedOn: 2026-12-30`; old live values for changed and dropped rates are preserved in `data/yields/history.json` (`node scripts/figures/append-history.js origin/main`); pages blocked by WAF or unreachable without an interactive Hub browser kept their previous rate and `checkedOn` unchanged.

## Rules, FX, inflation

| Figure | Old | New | Source | Status |
|---|---|---|---|---|
| PH headline inflation | 7.4 % (Nov 2026) | 7.4 % (unchanged; Dec 2026 releases Jan 5, 2027) | https://www.bsp.gov.ph/SitePages/Default.aspx | BSP returned 403 (`checkedOn: 2026-12-10` kept) |
| BSP Target RRP | 5.50 % (9 Dec) | unchanged in data | https://www.bsp.gov.ph/SitePages/Default.aspx | BSP returned 403 (`webview_browser` unavailable in headless watcher); web search notes Dec 17 hike to 5.75% pending direct BSP read |
| BSP peso per US dollar (`fx.json`) | 64.138 (9 Dec) | unchanged in data | https://www.bsp.gov.ph/SitePages/Statistics/ExchangeRate.aspx | BSP returned 403 (`webview_browser` unavailable in headless watcher); `fx-board.json` `bspReference` kept equal |
| Tax (20 % final tax) | 20 % | 20 % (unchanged) | RA 12214 (Lawphil), BIR RR 21-2025 PDF, DOF CMEPA | Re-read 2026-12-30 (HTTP 200) |
| PDIC cover | ₱1,000,000 | unchanged | https://www.pdic.gov.ph/mdic | PDIC returned 403 |

## Changed / new / dropped yield rows (vs live `main`)

| File | Row | Old → New | Source | Date read |
|---|---|---|---|---|
| digital | Maya Bank · Maya Savings - boosted (Dec 2026 promo) | 15% → removed (replaced by Jan–Feb 2027 promo) | https://www.mayabank.ph/highinterestsavings/ | 2026-12-30 |
| digital | Maya Bank · Maya Savings - boosted (Jan–Feb 2027 promo) | new → 15% (promo 2027-01-01 to 2027-02-28, cap ₱100,000) | https://www.mayabank.ph/highinterestsavings/ | 2026-12-30 |
| traditional | LANDBANK · GreenGrowth Deposit - 1 year | 4.25% → 4% (tier top at ₱5M+; 2.00% / 3.00% / 4.00%) | https://www.landbank.com/storage/uploads/files/library/dai-a4-poster-fa080426/dai-a4-poster-fa080426-2026-08-04-45aadac2.pdf | 2026-12-30 |
| usd | BDO · BDO Dollar Money Market Fund (UITF) | null → 3.26% (1-yr cumulative net return to 28 Aug 2026) | https://www.bdo.com.ph/content/dam/bdounibank/en-ph/investments/files/foreign-denominated/dollar-money-market-fund/Dollar-Money-Market-Fund-082826.pdf | 2026-12-30 |
| usd | BPI · BPI Philippine Dollar Bond Index Fund (UITF) | null → 2.3% (1-yr net return to 31 Jul 2026) | https://www.bpi.com.ph/content/dam/bpi-wealth/investment-funds-pdfs/2026/bpi-philippine-dollar-bond-fund/BPI%20Philippine%20Dollar%20Bond%20Index%20Fund%20-%20July%202026v2.pdf | 2026-12-30 |

### Condition / date updates (rate unchanged)

| File | Row | Change | Source | Date read |
|---|---|---|---|---|
| digital | UNO Digital Bank · #UNOready Savings | Confirmed tier table (3.00% <₱5k, 3.50% ₱5k–4.99M, 1.00% ₱5M+, eff. 5 Jul 2026); rate stays 3.5% | https://www.uno.bank/savings-account/ | 2026-12-30 |
| traditional | EastWest · Peso Time Deposit (30d, 90d, 180d, 360d) & Online Peso Time Deposit (360d) | Weekly board header updated to Dec 15–21, 2026; rates unchanged | https://www.eastwestbanker.com/help-and-support-center/deposit/interest-rates | 2026-12-30 |

## FX board updates (`data/yields/fx-board.json`)

| Provider | Old (buy / sell or mid) | New (buy / sell or mid) | As of | Source |
|---|---|---|---|---|
| BDO Unibank | 63.80 / 64.30 | 63.95 / 64.45 | Dec 29, 2026, 4:28 pm | https://www.bdo.com.ph/forex |
| BPI | 63.85 / 64.35 | 63.90 / 64.40 | As of 04:44 PM, December 29, 2026 | https://www.bpi.com.ph/personal/bank/forex/rates |
| Metrobank | 63.90 / 64.40 | 64.15 / 64.65 | December 29, 2026 09:11 AM | https://metrobank.com.ph/forex |
| RCBC | 63.88 / 64.38 | 64.03 / 64.53 | As of 12/29/2026 04:00 PM | https://www.rcbc.com/online-fx |
| Maybank PH | 63.70 / 64.40 | 63.93 / 64.63 | Forex Rates as of 12/29/2026 | https://www.maybank.com.ph/en/personal/investment/Forex.page |
| Wise | 64.15 (mid) | 64.41 (mid) | 2026-12-30 (time of check) | https://wise.com/gb/currency-converter/usd-to-php-rate |

## F1–F6 element check (one row per changed figure)

F6 (TR Score reason) does not apply: `ph` scope leaves `data/tr-score/2026-12.json` untouched.

| Row | F1 product | F2 number (exact page text) | F3 conditions | F4 label | F5 source, dated | F6 |
|---|---|---|---|---|---|---|
| Maya Bank · Maya Savings - boosted (Dec 2026 promo) (removed) | YES | n/a (dropped) | YES (ended 2026-12-31) | n/a | YES mayabank.ph, 2026-12-30 | n/a |
| Maya Bank · Maya Savings - boosted (Jan–Feb 2027 promo) | YES | YES "Earn up to 15% interest p.a. daily" / "3% p.a. Open Maya Savings" | YES (Promo Period: January 1- February 28, 2027; ₱100k cap; select-user tiers noted) | YES | YES mayabank.ph, 2026-12-30 | n/a |
| LANDBANK · GreenGrowth Deposit - 1 year | YES | YES "P50K - below P500K 2.00% · P500K - below P5M 3.00% · P5M and above 4.00%" | YES (min ₱50k, 1 year, 2-day cooling-off, early-exit penalty) | YES | YES landbank.com DAI PDF (As of Aug 1, 2026), 2026-12-30 | n/a |
| BDO · BDO Dollar Money Market Fund (UITF) | YES | YES "Fund - DMMF1 1 yr 3.26%" (Benchmark 2.97%) | YES (USD 500 min, dealing to 11:30 AM, not PDIC insured, past return) | YES | YES bdo.com.ph KIIDS PDF (Aug 28, 2026), 2026-12-30 | n/a |
| BPI · BPI Philippine Dollar Bond Index Fund (UITF) | YES | YES "Fund (Net%) ... 1Y 2.30" (Benchmark 2.75%) | YES (USD 100 min, aggressive 5+ yr horizon, not PDIC insured, past return) | YES | YES bpi.com.ph KIIDS PDF (Jul 31, 2026), 2026-12-30 | n/a |
| BDO Unibank · USD FX board | YES | YES `"buyingRate":"63.9500","sellingRate":"64.4500"` | YES (cash notes, Dec 29, 2026, 4:28 pm) | YES | YES bdo.com.ph JSON, 2026-12-30 | n/a |
| BPI · USD FX board | YES | YES "(USD) US Dollar 63.90 64.40" | YES (As of 04:44 PM, Dec 29, 2026) | YES | YES bpi.com.ph, 2026-12-30 | n/a |
| Metrobank · USD FX board | YES | YES "US Dollar (USD),64.15,64.15,64.15,64.65" | YES (Dec 29, 2026 09:11 AM, cash notes / DD/TT/IB) | YES | YES metrobank.com.ph CSV, 2026-12-30 | n/a |
| RCBC · USD FX board | YES | YES "USD 64.03 64.53" | YES (account conversion, As of 12/29/2026 04:00 PM) | YES | YES rcbc.com, 2026-12-30 | n/a |
| Maybank PH · USD FX board | YES | YES "USD 63.930 64.630" | YES (indicative, as of 12/29/2026) | YES | YES maybank.com.ph, 2026-12-30 | n/a |
| Wise · USD FX board | YES | YES "$1 USD = 64.41 PHP" | YES (mid-market rate, separate fee) | YES | YES wise.com, 2026-12-30 | n/a |

## Re-read self-check (sources reopened cold after edits)

- Re-read: Maya Bank · Maya Savings - boosted (Jan–Feb 2027 promo) page says "Promo Period: January 1- February 28, 2027" and "up to 15% p.a." → row says 15, promoEnds 2027-02-28 → MATCH
- Re-read: LANDBANK · GreenGrowth Deposit - 1 year page says "As of August 1, 2026 ... P5M and above 4.00%" → row says 4 → MATCH
- Re-read: BDO · BDO Dollar Money Market Fund (UITF) page says "Month Ended August 28, 2026 ... Fund - DMMF1 ... 1 yr 3.26%" → row says 3.26 → MATCH
- Re-read: BDO Unibank · USD FX board endpoint says `Dec 29, 2026, 4:28 pm`, `buyingRate: 63.9500`, `sellingRate: 64.4500` → row says 63.95 / 64.45 → MATCH

## Re-read 2026-12-30, rate unchanged (`checkedOn: 2026-12-30`)

- **Digital (`digital.json`):** MariBank Savings (`3.25%` / `3.75%`), GoTyme GoalSave (`3.0%`), Maya Savings base (`3.0%`), Maya Personal Goals (`8.0%`), Maya Time Deposit Plus 3m (`5.5%`), 6m (`6.0%`), 12m (`5.75%`), OwnBank Own It (`3.8%`), OwnBank TD 360d (`5.2%`), UNO #UNOready (`3.5%`), UNO #UNOearn (`6.0%`), Tonik Solo Stash (`3.25%`), Group Stash (`3.75%`), Time Deposit 6m (`5.0%`), plus OFBank, Netbank, DiskarTech (no published rates on official pages).
- **Traditional (`traditional.json`):** BPI (8 rows), Metrobank (3 rows), LANDBANK (6 remaining rows updated to Aug 1, 2026 DAI poster), BDO (2 rows), RCBC (8 rows), EastWest (9 rows), AUB (4 rows).
- **USD (`usd.json`):** BPI (2 deposit rows + USD Short Term Fund `2.97%` + USD TD `null`), BDO (2 deposit rows), Metrobank (MetroDollar `0.05%` + USD TD `null`), LANDBANK (2 rows), RCBC (2 rows), AUB (2 rows), EastWest (15 rows).

## Could not read (kept unchanged at prior `checkedOn`)

- **BSP (`bsp.gov.ph`, `fx.json`, `rules.json` policyRate/inflation):** HTTP 403 Access Denied (Akamai) and built-in `webview_browser` unavailable in headless watcher conversation. Inflation (`7.4%`, Nov 2026) remains current until Jan 5, 2027 PSA release; Target RRP (`5.5%`) and BSP USD/PHP (`64.138`) kept unchanged (web search suggests Dec 17 hike to 5.75% and ~64.24–64.30 FX, pending direct BSP read).
- **PDIC (`pdic.gov.ph/mdic`):** HTTP 403; `rules.json` `pdic` unchanged.
- **CIMB Bank PH (4 digital rows + FX):** HTTP 403 WAF; kept at `2026-12-10`.
- **Security Bank (12 traditional + 2 USD + FX):** HTTP 403 WAF; kept at `2026-12-10` / `2026-11-09`. Note: existing advisory states All Access Savings stops earning interest on `2027-01-01`.
- **China Bank (6 traditional + 3 USD + FX):** HTTP 403 WAF; kept at `2026-12-10`.
- **PSBank (6 traditional + 1 USD + FX):** HTTP 403 Cloudflare; kept at `2026-12-10`.
- **PNB (2 traditional + 2 USD + FX):** HTTP 403 / JS challenge; kept at `2026-12-10` / `2026-11-10`.
- **UnionBank (3 traditional + 2 USD + FX):** HTTP 403 / JS challenge; kept at `2026-12-10` / `2026-11-09`.
- **DBP (5 traditional + 1 USD):** connection failed (`fetch failed` / curl `000`); kept at `2026-12-10`.
- **Pag-IBIG MP2 (`pagibigfund.gov.ph`):** behind reCAPTCHA; kept at `2026-11-09` (`verified: false`).
- **UnionDigital Bank:** `uniondigitalbank.io` returned "Page Not Found"; kept at `2026-11-09`.
- **Komo (EastWest Rural Bank):** `eastwestbanker.com` interest rates page still has no Komo row; kept at `2026-11-09`.
- **GoTyme USD time deposit:** article still dated 18 Jun 2024; kept at `2026-11-10`.

## Guard results

- `node scripts/yields/build.js`: `177 rows · 143 with a checked rate · 14 promos` (0 errors)
- `node scripts/tr-score/apply.js --check`: `TR Score 2026-12: valid, HTML in sync (OKX 4.8, Binance 4.3, Bybit 4.2, Bitget 3.8, Gate 3.7, MEXC 3.3)`
- `node scripts/check-yield-tracker.cjs`: `12 regression groups passed against yields.json (180 rows).`
- `node scripts/figures/check-data-only.js origin/main`: `Figures data guard: PASS (7 changed file(s) vs origin/main: HANDOFF.md, data/yields/digital.json, data/yields/fx-board.json, data/yields/history.json, data/yields/traditional.json, data/yields/usd.json, public/yield-tracker/yields.json)`
- `node scripts/figures/check-evidence.js origin/main`: `Figures evidence check: PASS (5 yield row(s) changed, 0 TR Score figure(s) changed, note: docs/figures/runs/tr-figures-ph-2026-12-30.md)`
- `npm run build`: PASS (`next build`, Next.js 16.2.7, TypeScript + 6 static routes)
- `node scripts/figures/layout-guard.mjs --candidate http://localhost:3001 --out output/figures-guard`: PASS
  - `home 400px: section 1547→1547px, pixels changed 0.0 %`
  - `tracker 400px: height 2443→2443px, first screen pixels changed 0.4 %`
  - `home 1280px: section 1523→1523px, pixels changed 0.0 %`
  - `tracker 1280px: height 2030→2030px, first screen pixels changed 0.2 %`
