#!/bin/bash
# Fun-style ink check: share of each icon's painted pixels that are navy outline ink,
# averaged over three sizes around SIZE (SIZE-2, SIZE, SIZE+2) so pixel alignment luck
# does not decide. Needs `kerincing serve` on :5177 and Google Chrome.
# usage: tools/ink/run.sh [style=fun] [size=32] [only=name1,name2]   (ALL=1 lists every icon)
set -e
D=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
ST=${1:-fun}; SZ=${2:-32}; ONLY=${3:+&only=$3}
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
URL="http://127.0.0.1:5177/studio/ink.html?style=$ST"

# chrome OUT MODE ARGS...: run headless Chrome, up to 3 tries. MODE "dom" saves the
# dumped page to OUT; MODE "shot" expects Chrome itself to write OUT (--screenshot).
# A busy machine can make Chrome hang on shutdown after its work is done, so a try
# counts as done when OUT is non-empty, whatever Chrome's exit code.
chrome() {
  local out=$1 mode=$2; shift 2
  for try in 1 2 3; do
    rm -rf "$T/prof" "$out"
    if [ "$mode" = dom ]; then
      timeout -k 3 45 "$C" --headless --disable-gpu --user-data-dir="$T/prof" --virtual-time-budget=8000 "$@" > "$out" 2>/dev/null || true
    else
      timeout -k 3 45 "$C" --headless --disable-gpu --user-data-dir="$T/prof" --virtual-time-budget=8000 "$@" > /dev/null 2>&1 || true
    fi
    [ -s "$out" ] && return 0
    echo "ink: chrome try $try gave no output, retrying" >&2
  done
  echo "ink: chrome failed 3 times for $out" >&2
  return 1
}

chrome "$T/dom.html" dom --dump-dom "$URL&size=$SZ$ONLY"
sed -n '/<pre id="names">/,/<\/pre>/p' "$T/dom.html" | sed 's/<[^>]*>//g' > "$T/names.txt"
N=$(wc -w < "$T/names.txt"); H=$(( (N+9)/10*64 ))
SHOTS=()
for s in $((SZ-2)) $SZ $((SZ+2)); do
  chrome "$T/ink$s.png" shot --force-device-scale-factor=1 --hide-scrollbars --window-size=640,$H --screenshot="$T/ink$s.png" "$URL&size=$s$ONLY"
  SHOTS+=("$T/ink$s.png")
done
go run "$D/main.go" "$T/names.txt" "${SHOTS[@]}"
