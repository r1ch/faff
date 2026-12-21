#!/usr/bin/env bash
# Renders xmas/f/<slug>/card.jpg (1200x630) for every film from tools/card.html with headless Chrome.
# Usage: xmas/tools/build-share.sh [version]   (version = cache-buster written into the share pages)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; xmas="$(dirname "$here")"; repo="$(dirname "$xmas")"
node "$here/build-share.js" "${1:-1}"
port=8767; tmp="$(mktemp -d)"
(cd "$repo" && exec python3 -m http.server "$port" >/dev/null 2>&1) & srv=$!
trap 'kill $srv 2>/dev/null; rm -rf "$tmp"' EXIT
sleep 1
n=0
while read -r slug; do
  [ -n "$slug" ] || continue
  timeout 40 google-chrome --headless=new --disable-gpu --no-sandbox --user-data-dir="$tmp/prof" --hide-scrollbars \
    --virtual-time-budget=4000 --window-size=1200,630 --screenshot="$tmp/$slug.png" \
    "http://localhost:$port/xmas/tools/card.html?slug=$slug" >/dev/null 2>&1 || true
  rm -rf "$tmp/prof"
  python3 -c "from PIL import Image; Image.open('$tmp/$slug.png').convert('RGB').save('$xmas/f/$slug/card.jpg', quality=84, optimize=True, progressive=True)"
  n=$((n+1))
done < "$here/slugs.txt"
echo "$n cards rendered"
