#!/bin/bash
# TWD T2 entera de corrido en 16:9 (2560x1440): sin cartel de capítulo, sin gancho ni "capítulo anterior"
# (salvo el primero) y sin pregunta final.
set -e
cd "$(dirname "$0")/.."
O=out/twd2/largo
mkdir -p $O
ENC="-c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2"
: > $O/list.txt
for c in $(seq 1 13); do
  read A B < <(python3 - $c <<'P'
import json,sys
c=int(sys.argv[1]); d=json.load(open(f'src/data/w2c{c}.audio.json'))
s=d['scenes'][0]; a=s['from']/30; b=a+s['dur']/30
ws=[w for w in d['words'] if a<=w['start']<b]
if c==1: st=0
else:
  ah=[w for w in ws if w['text'].lower().startswith('ahora')]
  if not ah: ah=[w for w in ws if w['text'].lower().startswith('del')]
  st=round(ah[0]['start']*30)-5
print(st, d['questionFrom']-1)
P
)
  rm -rf /tmp/remotion-*
  npx remotion render TerrorL-w2c$c $O/raw$c.mp4 --codec=h264 --crf=20 --concurrency=4 --frames=$A-$B > /tmp/claude-0/L2-$c.log 2>&1
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/raw$c.mp4)
  F=$(python3 -c "print($D-0.3)")
  ffmpeg -y -loglevel error -i $O/raw$c.mp4 -filter_complex "[0:v]split[a][b];[a]scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,boxblur=30:5,eq=brightness=-0.15[bg];[b]scale=-2:1440[fg];[bg][fg]overlay=(W-w)/2:0,fade=out:st=$F:d=0.3[v];[0:a]afade=in:d=0.15,afade=out:st=$F:d=0.3[a]" -map "[v]" -map "[a]" $ENC $O/h$c.mp4
  printf "file 'h$c.mp4'\n" >> $O/list.txt
done
ffmpeg -y -loglevel error -f concat -safe 0 -i $O/list.txt -c copy -movflags +faststart out/twd2/twd-temporada-2-entera-youtube-1440p.mp4
ls -la out/twd2/twd-temporada-2-entera-youtube-1440p.mp4
