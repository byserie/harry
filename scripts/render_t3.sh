#!/bin/bash
# Uso: scripts/render_t3.sh N  → out/twd3/twd-t3-capN.mp4 (con gradación de color y grano de película)
cd "$(dirname "$0")/.."
c=$1
rm -rf /tmp/remotion-*
npx remotion render Terror-w3c$c out/twd3/twd-t3-cap$c.raw.mp4 --codec=h264 --crf=16 --concurrency=4 > /tmp/claude-0/r3-$c.log 2>&1 \
 && ffmpeg -loglevel error -y -i out/twd3/twd-t3-cap$c.raw.mp4 -vf "eq=contrast=1.08:saturation=1.12,noise=alls=5:allf=t" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a copy -movflags +faststart out/twd3/twd-t3-cap$c.mp4 \
 && rm -f out/twd3/twd-t3-cap$c.raw.mp4
echo $? > /tmp/claude-0/r3-$c.done
