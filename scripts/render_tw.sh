#!/bin/bash
# Uso: scripts/render_tw.sh S N  → out/twdS/twd-tS-capN.mp4 (gradación de color y grano)
cd "$(dirname "$0")/.."
s=$1; c=$2; o=out/twd$s; mkdir -p $o
rm -rf /tmp/remotion-*
npx remotion render Terror-w${s}c$c $o/twd-t$s-cap$c.raw.mp4 --codec=h264 --crf=16 --concurrency=4 > /tmp/claude-0/r$s-$c.log 2>&1 \
 && ffmpeg -loglevel error -y -i $o/twd-t$s-cap$c.raw.mp4 -vf "eq=contrast=1.08:saturation=1.12,noise=alls=5:allf=t" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a copy -movflags +faststart $o/twd-t$s-cap$c.mp4 \
 && rm -f $o/twd-t$s-cap$c.raw.mp4
echo $? > /tmp/claude-0/r$s-$c.done
