# Figures refresh, 10 Dec 2026 (catch-up run)

Both pages were behind schedule: the Yield Tracker crypto rows were last checked 9 Nov (window 16 days), PH rows 9–10 Nov
(28 Nov refresh missed: the Claude scheduled tasks hit the weekly limit), and the TR Score still showed the November edition
("Next update 30 Nov"). This run was done by Claude (research in five parallel lanes) because Antigravity was not running;
from the next due date Antigravity owns it (HQ #259, `docs/figures/ANTIGRAVITY-JOB.md`).

Rules followed: official sources only (bank/exchange pages and public APIs, BSP); every changed figure has its source and
read date in the data file (`source`, `checkedOn`, `evidence`). Pages that could not be read kept their old figure and date.

## Rules, FX, inflation
| Figure | Old | New | Source | Read |
|---|---|---|---|---|
| PH headline inflation | 7.8 % (Oct 2026) | 7.4 % (Nov 2026) | BSP home page Key Rates | 2026-12-10 |
| BSP Target RRP | 5.50 % | 5.50 % (unchanged) | BSP home page Key Rates (9 Dec) | 2026-12-10 |
| BSP peso per US dollar | 63.06 (9 Nov) | 64.138 (9 Dec) | BSP home page Key Rates | 2026-12-10 |
| Tax (20 % final tax), PDIC (₱1M) | unchanged | unchanged | BIR RR digest, PDIC MDIC page | 2026-12-10 |

Bank USD buy/sell board (`fx-board.json`) re-read for BDO, BPI, Metrobank, PNB, RCBC, China Bank, PSBank, Maybank, Wise (9–10 Dec).
UnionBank, EastWest and Landbank boards could not be read and are unchanged.

## Yield rows that changed
Rows: 196; re-read on 10 Dec: 181; not re-read (old date kept, page shows Needs re-check when past its window): 15

| File | Row | Old | New | Source | Checked |
|---|---|---|---|---|---|
| digital | Maya Bank · Maya Savings - boosted (Dec 2026 promo) | new | 15% (promo to 2026-12-31) | https://www.mayabank.ph/highinterestsavings/ | 2026-12-10 |
| digital | UNO Digital Bank · #UNOready Savings | — | 3.5% | https://www.uno.bank/savings-account/ | 2026-12-10 |
| digital | UNO Digital Bank · #UNOearn Time Deposit | — | 6% | https://www.uno.bank/time-deposit/ | 2026-12-10 |
| digital | Maya Bank · Maya Savings - boosted (Nov 2026 promo) | 15% | removed (ended or replaced) | https://www.mayabank.ph/highinterestsavings/ | 2026-11-09 |
| traditional | Security Bank · Peso Time Deposit - 3 months | 1.97% | 2.2% | https://www.securitybank.com/personal/accounts/time-deposit/time-deposit-rates/ | 2026-12-10 |
| traditional | Security Bank · Peso Time Deposit - 6 months | 2.8% | 2.79% | https://www.securitybank.com/personal/accounts/time-deposit/time-deposit-rates/ | 2026-12-10 |
| traditional | Security Bank · Peso Time Deposit - 3 years | 4.54% | 4.4% | https://www.securitybank.com/personal/accounts/time-deposit/time-deposit-rates/ | 2026-12-10 |
| traditional | Security Bank · Peso Time Deposit - 7 years | 5.17% | 4.8% | https://www.securitybank.com/personal/accounts/time-deposit/time-deposit-rates/ | 2026-12-10 |
| traditional | PNB · Regular savings (peso) | — | 0.1% | https://www.pnb.com.ph/product/pnb-passbook-savingsaccount/ | 2026-12-10 |
| traditional | PNB · Regular Time Deposit (peso) | — | 0.375% | https://www.pnb.com.ph/product/pnb-regular-time-deposit-php | 2026-12-10 |
| traditional | BDO · Peso savings (Passbook / ATM / Prime Savers) | — | 0.0625% | https://www.bdo.com.ph/personal/accounts/savings/peso-savings/atm-savings | 2026-12-10 |
| traditional | BDO · Peso Time Deposit | — | 0.5% | https://www.bdo.com.ph/personal/accounts/time-deposit/peso-time-deposit | 2026-12-10 |
| traditional | UnionBank · Regular peso savings | — | 0.1% | https://www.unionbankph.com/accounts?id=186 | 2026-12-10 |
| traditional | UnionBank · Peso time deposit | — | 1.25% | https://www.unionbankph.com/accounts?id=192 | 2026-12-10 |
| usd | BDO · USD savings | — | 0.05% | https://www.bdo.com.ph/personal/accounts/savings/dollar-savings | 2026-12-10 |
| usd | BDO · USD time deposit | — | 0.15% | https://bdo.com.ph/personal/accounts/time-deposit/dollar-time-deposit | 2026-12-10 |
| usd | LANDBANK · USD savings | — | 0.025% | https://www.landbank.com/storage/uploads/files/library/dai-a4-poster-fa080426/dai-a4-poster-fa080426-2026-08-04-45aadac2.pdf | 2026-12-10 |
| usd | LANDBANK · USD time deposit (regular and High-Yield) | — | 0.4% | https://www.landbank.com/storage/uploads/files/library/dai-a4-poster-fa080426/dai-a4-poster-fa080426-2026-08-04-45aadac2.pdf | 2026-12-10 |
| usd | Security Bank · USD time deposit | — | 3.85% | https://www.securitybank.com/personal/accounts/time-deposit/dollar/ | 2026-12-10 |
| usd | PSBank · USD time deposit | — | 1.55% | https://www.psbank.com.ph/rates/ | 2026-12-10 |
| cex | OKX · Simple Earn - USDT flexible | 4% | 3.2% | https://www.okx.com/api/v5/finance/savings/lending-rate-summary?ccy=USDT | 2026-12-10 |
| cex | OKX · Simple Earn - USDC flexible | 4.5% | 4% | https://www.okx.com/api/v5/finance/savings/lending-rate-summary?ccy=USDC | 2026-12-10 |
| cex | Bybit · Easy Earn - USDT flexible | 2.27% | 1.32% | https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDT | 2026-12-10 |
| cex | Bybit · Easy Earn - USDT flexible (first 100 USDT boost) | 7.27% | 6.32% | https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDT | 2026-12-10 |
| cex | Bybit · Easy Earn - USDC flexible | 2.39% | 1.69% | https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDC | 2026-12-10 |
| cex | Bybit · Easy Earn - USDC flexible (first 100 USDC boost) | 5.39% | 4.69% | https://api.bybit.com/v5/earn/product?category=FlexibleSaving&coin=USDC | 2026-12-10 |
| cex | Bybit · Easy Earn - USDT Fixed 60 days (VIP only) | 2.42% | 2.35% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| cex | Bybit · Easy Earn - USDT Fixed 90 days (VIP only) | 2.47% | 2.4% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| cex | Bybit · Easy Earn - USDT Fixed 180 days (VIP only) | 2.6% | 2.58% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| cex | Bybit · Easy Earn - USDT 180 days fixed-rate loan | new | 5% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| cex | Bybit · Easy Earn - USDC 7 days fixed-rate loan | new | 2% | https://www.bybit.com/en/earn/easy-earn/ | 2026-12-10 |
| cex | Gate · Simple Earn - USDT flexible | 3.16% | 1.3% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| cex | Gate · Simple Earn - USDC flexible | 4.95% | 1.22% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| cex | Gate · Simple Earn - ETH flexible | 1.83% | 1.7% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| cex | Gate · Simple Earn - USDE flexible | 5.25% | 4.75% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |
| cex | Gate · Simple Earn Fixed - USDT 14 days (Rate-Up Fest, net deposit boost) | new | 10% (promo to 2026-12-21) | https://www.gate.com/announcements/article/103184 | 2026-12-10 |
| cex | Gate · Simple Earn Fixed - USDT 14 days (Winter Warm-Up, 6% APR) | new | 6% (promo to 2026-12-13) | https://www.gate.com/announcements/article/103221 | 2026-12-10 |
| cex | Gate · Simple Earn Fixed - USDT 3 days (new-user 100% APR) | new | 100% (promo to 2026-12-13) | https://www.gate.com/announcements/article/103221 | 2026-12-10 |
| cex | Bitget · Simple Earn Flexible - USDT (Super Earn Festival boost) | new | 6.8% (promo to 2026-12-31) | https://www.bitget.com/support/articles/12560603902591 | 2026-12-10 |
| cex | Bitget · Simple Earn Flexible - BTC | 1% | 0.8% | https://www.bitget.com/finance/savings | 2026-12-10 |
| cex | MEXC · Savings flexible - USDT (boost product 1) | 4% | 12% (cap 1000 → 50000) | https://www.mexc.com/api/financialactivity/financial/products/list/V2 | 2026-12-10 |
| cex | MEXC · Savings flexible - BTC | 7% | 6% (cap 0.002 → 0.001) | https://www.mexc.com/api/financialactivity/financial/products/list/V2 | 2026-12-10 |
| cex | OKX · Flash Earn Hold to Earn - USDC | 8% | removed (ended or replaced) | https://www.okx.com/help/hold-to-earn-usdc-to-share-400000-usdc | 2026-11-09 |
| cex | Bybit · Easy Earn - USDT 60 days fixed-rate loan | 4.49% | removed (ended or replaced) | https://www.bybit.com/en/earn/easy-earn/ | 2026-11-09 |
| cex | Bybit · Easy Earn - USDC 14 days fixed-rate loan | 2% | removed (ended or replaced) | https://www.bybit.com/en/earn/easy-earn/ | 2026-11-09 |
| cex | Gate · Simple Earn Fixed - USDT 7 days (VIP2-14 boost) | 9% | removed (ended or replaced) | https://www.gate.com/announcements/article/102547 | 2026-11-09 |
| cex | Gate · Simple Earn Fixed - USDT 30 days (VIP2-14 boost) | 6% | removed (ended or replaced) | https://www.gate.com/announcements/article/102547 | 2026-11-09 |
| cex | Gate · Idle Earn - USDT (net deposit boost, 50,000+ USDT tier) | 5% | removed (ended or replaced) | https://www.gate.com/announcements/article/102547 | 2026-11-09 |
| cex | Bitget · Simple Earn Flexible - USDT (promo) | 7% | removed (ended or replaced) | https://www.bitget.com/support/articles/12560603899243 | 2026-11-09 |
| cex | Bitget · Simple Earn Flexible - USDC (promo) | 11% | removed (ended or replaced) | https://www.bitget.com/support/articles/12560603899243 | 2026-11-09 |

Not re-read this run (old date kept; the page flags them "Needs re-check" when past their window): Security Bank Money Builder
middle tiers, UnionBank high-yield savings (no such product listed), Pag-IBIG MP2 (site behind reCAPTCHA), UnionDigital, Komo,
Metrobank USD time deposit, PNB USD rows, BDO and BPI USD UITF factsheets, GoTyme USD time deposit, Bitget ETH flexible.

Not added (for the next run to decide): OKX Onchain Earn Spark USDT bonus (no base rate published), OKX USDG holding rewards,
Metrobank "Boost Your Savings" (cash gift, not a rate).

## TR Score, December 2026 edition (reviewed 10 Dec 2026, next update 1 Jan 2027)

| # | Exchange | Nov → Dec | Label | This month (source, date) |
|---|---|---|---|---|
| 1 | OKX | 4.8 → 4.8 | Top pick | Reserves 100%+ in November ([source](https://www.crypto-reporter.com/press-releases/okx-publishes-its-49th-proof-of-reserves-report-marking-more-than-four-years-of-transparency-through-every-market-cycle-133033/), 2026-11-04) |
| 2 | Binance | 4.3 → 4.3 | Excellent | Hack covered; reserve fund at half ([source](https://en.cryptonomist.ch/2026/12/03/richard-teng-binance/), 2026-12-03) |
| 3 | Bybit | 4.2 → 4.2 | Excellent | Audited reserves 1:1 (24 Nov snapshot) ([source](https://www.bybit.com/common-static/cht-static/por/Bybit_PoR_Audit_2026_Dec_1.pdf), 2026-12-01) |
| 4 | Bitget | 3.8 → 3.8 | Good | Reserves 124% in November report ([source](https://www.coinedition.com/bitget-expands-proof-of-reserves-to-47-assets-reports-124-reserve-ratio/), 2026-12-07) |
| 5 | Gate | 3.6 → 3.7 | Good | SOC 2 Type II audit done (1 Dec) ([source](https://www.theblock.co/press-releases/gate-completes-independent-soc-2-type-ii-audit-advancing-its-global-security-and-compliance-framework-to-higher-international-standards-448252), 2026-12-01) |
| 6 | MEXC | 3.4 → 3.3 | Fair | US bank cut-off starts about 10 Dec ([source](https://www.coingabbar.com/en/mexc-news-today-fincen-order-us-banks-mx-token-price-watch), 2026-11-06) |

| Exchange | Stat | Value | Source | Read |
|---|---|---|---|---|
| OKX | Spot fee | 0.08% | https://www.okx.com/en-us/help/updates-to-global-fee-framework | 2026-12-10 |
| OKX | Coins | 500+ | https://www.okx.com/api/v5/public/instruments?instType=SPOT | 2026-12-10 |
| OKX | Leverage | 100× | https://www.okx.com/api/v5/public/instruments?instType=SWAP | 2026-12-10 |
| Binance | Spot fee | 0.1% | https://www.binance.com/en/support/faq/detail/115000583311 | 2026-12-10 |
| Binance | Coins | 500+ | https://api.binance.com/api/v3/exchangeInfo | 2026-12-10 |
| Binance | Leverage | 125× | https://www.binance.com/en/futures/trading-rules/perpetual/leverage-margin | 2026-11-08 (carried from November, not re-read) |
| Bybit | Futures fee | 0.055% | https://www.bybit.com/en/help-center/article/Perpetual-Futures-Contract-Fees-Explained | 2026-12-10 |
| Bybit | Coins | 700+ | https://api.bybit.com/v5/market/instruments-info?category=linear&limit=1000 | 2026-12-10 |
| Bybit | Leverage | 150× | https://api.bybit.com/v5/market/instruments-info?category=linear&symbol=BTCUSDT | 2026-12-10 |
| Bitget | Spot fee | 0.1% | https://www.bitget.com/fee | 2026-11-08 (carried from November, not re-read) |
| Bitget | Coins | 700+ | https://www.bitget.com/markets | 2026-11-08 (carried from November, not re-read) |
| Bitget | Leverage | 150× | https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES | 2026-12-10 |
| Gate | Spot fee | 0.1% | https://www.gate.com/fee | 2026-11-08 (carried from November, not re-read) |
| Gate | Coins | 1,900+ | https://api.gateio.ws/api/v4/spot/currency_pairs | 2026-12-10 |
| Gate | Futures fee | 0.05% | https://www.gate.com/fee | 2026-11-08 (carried from November, not re-read) |
| MEXC | Spot fee | 0% | https://www.mexc.com/fee | 2026-11-08 (carried from November, not re-read) |
| MEXC | Coins | 1,200+ | https://api.mexc.com/api/v3/exchangeInfo | 2026-12-10 |
| MEXC | Leverage | 500× | https://contract.mexc.com/api/v1/contract/detail | 2026-12-10 |

Factor changes:
- OKX: No factor changes; no big news since 8 Nov.
- OKX: News line moved from October to November reserves (49th report).
- OKX: Coins stat 340+ to 500+: OKX's own API lists about 500 spot base coins.
- Binance: No factor changes: the hack was already scored in November; December adds no new hack and no clear fix (SAFU still half-full).
- Binance: Con line reworded: 'pledged covered' to 'SAFU half-full' (SAFU $500M of $1B, 3 Dec).
- Binance: Leverage 125x carried: could not verify bracket limits without an account.
- Bybit: No factor changes.
- Bybit: Leverage stat 100x to 150x: Bybit's API shows BTCUSDT max 150x.
- Bybit: Pro 'Second-largest spot volume' replaced: CoinGecko now shows Gate, Bybit and OKX within 10% of each other.
- Bybit: News line moved from Dubai licence (Oct) to November audited reserves.
- Bitget: No factor changes: no new hack, licence or ban since 8 Nov.
- Bitget: News line moved from hack recovery to November reserves (124%, 7 Dec).
- Bitget: Leverage stat 125x to 150x: Bitget API shows BTCUSDT max 150x.
- Gate: Safety 7 to 8: SOC 2 Type II attestation (1 Dec) and cold-storage cover 104.58% (4 Nov). Company-reported, so only +1.
- Gate: Coins stat 2,000+ to 1,900+ (and pro line): Gate API lists about 1,965 tradable spot coins.
- Gate: Spot and futures fee stats carried; Gate API figures differ from the card and could not be reconciled.
- Gate: Score 3.6 to 3.7; label stays Good.
- MEXC: Safety 4 to 3: the FinCEN order moves from announced to in force around 10 Dec.
- MEXC: Score 3.4 to 3.3; label stays Fair.
- MEXC: Coins stat and pro line 2,000+ to 1,200+: MEXC API lists about 1,224 spot coins.
- MEXC: Leverage 200x to 500x: MEXC API shows BTC_USDT max 500x (some contracts 1000x).

Weaker sources, to firm up next edition: Binance and Bitget news lines cite crypto-news sites (cryptonomist, coinedition);
MEXC's FinCEN cut-off cites a news site, not the Federal Register; Gate's SOC 2 line is a company press release; the Gate
"Reserves around 118%" pro is carried from November. Carried stats are flagged `"carried": true` in `data/tr-score/2026-12.json`.
