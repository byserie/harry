#!/bin/bash
# TWD T1 entera de corrido: sin cartel de capítulo, sin gancho (salvo el primero) y sin pregunta final.
# Sale en vertical (TikTok) y en 16:9 (YouTube).
set -e
cd "$(dirname "$0")/.."
O=out/twd/largo2
mkdir -p $O
ENC="-c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2"
: > $O/list.txt
for c in 1 2 3 4 5 6; do
  read A B < <(python3 -c "import json;d=json.load(open('src/data/twd$c.audio.json'));print(0 if $c==1 else d['scenes'][0]['from'], d['questionFrom']-1)")
  rm -rf /tmp/remotion-*
  npx remotion render TerrorL-twd$c $O/raw$c.mp4 --codec=h264 --crf=20 --concurrency=4 --frames=$A-$B > /tmp/claude-0/L$c.log 2>&1
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/raw$c.mp4)
  ffmpeg -y -loglevel error -i $O/raw$c.mp4 -af "afade=in:d=0.15,afade=out:st=$(python3 -c "print($D-0.3)"):d=0.3" -vf "fade=out:st=$(python3 -c "print($D-0.3)"):d=0.3" $ENC $O/v$c.mp4
  printf "file 'v$c.mp4'\n" >> $O/list.txt
done
ffmpeg -y -loglevel error -f concat -safe 0 -i $O/list.txt -c copy -movflags +faststart out/twd/twd-temporada-1-entera-tiktok.mp4
ffmpeg -y -loglevel error -i out/twd/twd-temporada-1-entera-tiktok.mp4 -filter_complex "[0:v]split[a][b];[a]scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,boxblur=30:5,eq=brightness=-0.15[bg];[b]scale=-2:1440[fg];[bg][fg]overlay=(W-w)/2:0[v]" -map "[v]" -map 0:a $ENC -movflags +faststart out/twd/twd-temporada-1-entera-youtube-1440p.mp4
ls -la out/twd/twd-temporada-1-entera-*
