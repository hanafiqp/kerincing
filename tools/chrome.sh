#!/bin/bash
# Test browser for screenshots and page dumps. Always use this, never a browser binary directly:
# without these flags Chromium asks for the macOS Keychain, which is not allowed here.
# usage: tools/chrome.sh --screenshot=OUT.png --window-size=1300,900 "URL"
#        tools/chrome.sh --dump-dom "URL"
# Browser: $CHROME if set, else Google Chrome, else the newest Playwright Chromium.
C=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
if [ ! -x "$C" ]; then
  C=$(ls -d "$HOME"/Library/Caches/ms-playwright/chromium-*/chrome-mac*/*.app/Contents/MacOS/* 2>/dev/null | sort -V | tail -1)
fi
[ -x "$C" ] || { echo "chrome.sh: no Chrome found, set CHROME=/path/to/browser" >&2; exit 1; }
P=$(mktemp -d); trap 'rm -rf "$P"' EXIT
timeout -k 3 "${CHROME_TIMEOUT:-60}" "$C" --use-mock-keychain --password-store=basic --headless --disable-gpu \
  --user-data-dir="$P" --virtual-time-budget="${CHROME_BUDGET:-5000}" "$@"
