#!/bin/bash
# Fun-style ink check: share of each icon's painted pixels that are navy outline ink,
# averaged over three sizes around SIZE (SIZE-2, SIZE, SIZE+2) so pixel alignment luck
# does not decide. Needs `kerincing serve` on :5177 and Google Chrome.
# usage: tools/ink/run.sh [style=fun] [size=32] [only=name1,name2]   (ALL=1 lists every icon)
set -e
D=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
ST=${1:-fun}; SZ=${2:-32}; ONLY=${3:+&only=$3}
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$C" --headless --disable-gpu --user-data-dir="$T/n" --virtual-time-budget=8000 --dump-dom "http://127.0.0.1:5177/studio/ink.html?style=$ST&size=$SZ$ONLY" 2>/dev/null | sed -n '/<pre id="names">/,/<\/pre>/p' | sed 's/<[^>]*>//g' > "$T/names.txt"
N=$(wc -w < "$T/names.txt"); H=$(( (N+9)/10*64 ))
SHOTS=()
for s in $((SZ-2)) $SZ $((SZ+2)); do
  "$C" --headless --disable-gpu --user-data-dir="$T/p$s" --virtual-time-budget=8000 --force-device-scale-factor=1 --hide-scrollbars --window-size=640,$H --screenshot="$T/ink$s.png" "http://127.0.0.1:5177/studio/ink.html?style=$ST&size=$s$ONLY" 2>/dev/null
  SHOTS+=("$T/ink$s.png")
done
go run "$D/main.go" "$T/names.txt" "${SHOTS[@]}"
