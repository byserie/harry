#!/bin/bash
# Uso: scripts/render_t3.sh N  → out/twd3/twd-t3-capN.mp4
cd "$(dirname "$0")/.."
c=$1
rm -rf /tmp/remotion-*
npx remotion render Terror-w3c$c out/twd3/twd-t3-cap$c.tmp.mp4 --codec=h264 --crf=20 --concurrency=4 > /tmp/claude-0/r3-$c.log 2>&1 && mv out/twd3/twd-t3-cap$c.tmp.mp4 out/twd3/twd-t3-cap$c.mp4
echo $? > /tmp/claude-0/r3-$c.done
