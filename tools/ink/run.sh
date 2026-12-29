#!/bin/bash
# Fun-style ink check: share of each icon's painted pixels that are navy outline ink.
# Needs `kerincing serve` running on :5177 and Google Chrome.
# usage: tools/ink/run.sh [style=fun] [size=32] [only=name1,name2]   (ALL=1 lists every icon)
set -e
D=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
U="http://127.0.0.1:5177/studio/ink.html?style=${1:-fun}&size=${2:-32}${3:+&only=$3}"
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$C" --headless --disable-gpu --user-data-dir="$T/a" --virtual-time-budget=8000 --dump-dom "$U" 2>/dev/null | sed -n '/<pre id="names">/,/<\/pre>/p' | sed 's/<[^>]*>//g' > "$T/names.txt"
N=$(wc -w < "$T/names.txt"); H=$(( (N+9)/10*64 ))
"$C" --headless --disable-gpu --user-data-dir="$T/b" --virtual-time-budget=8000 --force-device-scale-factor=1 --hide-scrollbars --window-size=640,$H --screenshot="$T/ink.png" "$U" 2>/dev/null
go run "$D/main.go" "$T/ink.png" "$T/names.txt"
