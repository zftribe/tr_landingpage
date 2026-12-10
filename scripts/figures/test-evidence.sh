#!/usr/bin/env bash
# Self-test for scripts/figures/check-evidence.js: replays the 10 Dec 2026 figures run (e98ced6 vs 2d87807), which must
# pass, then injects eight bad runs, each of which must fail. Run from the repo root: bash scripts/figures/test-evidence.sh
set -u
ROOT=$(pwd); GOOD=e98ced6; BASE=2d87807; WT=$(mktemp -d)/replay
git worktree add -q --detach "$WT" "$GOOD" || exit 2
trap 'git worktree remove --force "$WT" >/dev/null 2>&1' EXIT
cp "$ROOT/scripts/figures/check-evidence.js" "$WT/scripts/figures/check-evidence.js"
cd "$WT"; fails=0
J(){ node -e "$1"; }
run(){ want=$1; name=$2; shift 2; git checkout -q HEAD -- data docs; "$@" >/dev/null 2>&1
  out=$(node scripts/figures/check-evidence.js "${CASE_BASE:-$BASE}" --today 2026-12-10 2>&1); code=$?; rm -f docs/figures/runs/sameday.md
  if { [ "$want" = pass ] && [ $code -eq 0 ]; } || { [ "$want" = fail ] && [ $code -ne 0 ]; }; then echo "ok   $name"; else echo "BAD  $name (exit $code)"; echo "$out" | head -5; fails=$((fails+1)); fi; }
W='require("fs").writeFileSync(f,JSON.stringify(a,null,1))'
run pass "real 10 Dec run" true
run fail "rate changed, read date not moved" J 'const b=JSON.parse(require("child_process").execSync("git show '"$BASE"':data/yields/traditional.json"));const f="data/yields/traditional.json",a=require("./"+f);const r=a.find(x=>{const o=b.find(y=>y.provider==x.provider&&y.product==x.product);return o&&o.checkedOn==x.checkedOn&&x.rate!=null});r.rate+=0.5;'"$W"
run fail "old value missing from history" J 'const f="data/yields/history.json",a=require("./"+f);delete a["security-bank-peso-time-deposit-3-months"];'"$W"
run fail "read date in the future" J 'const f="data/yields/digital.json",a=require("./"+f);a[0].checkedOn="2026-12-25";'"$W"
run fail "45% on a standard row" J 'const f="data/yields/digital.json",a=require("./"+f);const r=a.find(x=>x.kind=="standard");r.rate=45;r.checkedOn="2026-12-10";'"$W"
run fail "no evidence note" git rm -q docs/figures/runs/figures-refresh-2026-12-10.md
run fail "score moved, note stale" J 'const f="data/tr-score/2026-12.json",a=require("./"+f);const x=a.exchanges[1];x.factors.fees=Math.min(10,x.factors.fees+1);x.score=4.4;x.factorNotes.fees="Fee cut https://www.binance.com/en/fee";'"$W"
run fail "note omits a changed row" sed -i '/Security Bank · Peso Time Deposit - 3 months/d' docs/figures/runs/figures-refresh-2026-12-10.md
run fail "source not https" J 'const f="data/yields/usd.json",a=require("./"+f);a[0].source="bdo blog";a[0].checkedOn="2026-12-10";'"$W"
# Same-day re-read: base = the 10 Dec run itself (rows already dated 2026-12-10), corrected again on 10 Dec.
SD='const f="data/yields/cex.json",a=require("./"+f);const r=a.find(x=>x.provider=="Gate"&&x.product=="Simple Earn - USDT flexible");r.rate=1.29;'"$W"
CASE_BASE=$GOOD run pass "same-day correction listed in note" J "$SD"';require("fs").writeFileSync("docs/figures/runs/sameday.md","| cex | Gate · Simple Earn - USDT flexible | 1.3% | 1.29% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |\n")'
CASE_BASE=$GOOD run fail "same-day correction missing from note" J "$SD"';require("fs").writeFileSync("docs/figures/runs/sameday.md","nothing changed\n")'
CASE_BASE=$GOOD run fail "same-day correction, no note at all" J "$SD"
CASE_BASE=$GOOD run fail "same-day correction adds a stale history point" J "$SD"';require("fs").writeFileSync("docs/figures/runs/sameday.md","| cex | Gate · Simple Earn - USDT flexible | 1.3% | 1.29% | https://api.gateio.ws/api/v4/earn/uni/rate | 2026-12-10 |\n");const f2="data/yields/history.json",h=require("./"+f2);h["gate-simple-earn-usdt-flexible"].push({d:"2026-12-10",r:1.3});require("fs").writeFileSync(f2,JSON.stringify(h,null,1))'
git checkout -q HEAD -- data docs
[ $fails -eq 0 ] && echo "Evidence self-test: PASS (13/13)" || { echo "Evidence self-test: FAIL ($fails of 13)"; exit 1; }
