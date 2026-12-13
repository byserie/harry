#!/bin/bash
# TWD TS entera (S = $1) en 16:9 (1920x1080): los 16 capítulos seguidos, sin gancho, sin "en el capítulo anterior" y sin pregunta final.
set -e
cd "$(dirname "$0")/.."
S=${1:?temporada}; O=out/twd$S/wide
mkdir -p $O
ENC="-c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2"
R() { [ -s "$2" ] && return 0; rm -rf /tmp/remotion-*; npx remotion render $1 $2.tmp.mp4 --codec=h264 --crf=18 --concurrency=4 --frames=$3 > /tmp/claude-0/W$S-$1.log 2>&1; mv $2.tmp.mp4 $2; }
: > $O/list.txt
N=$(ls src/data/w${S}c*.audio.json | wc -l)
for c in $(seq 1 $N); do
  FR=$(python3 - $c $S <<'P'
import json,sys
c=int(sys.argv[1]); d=json.load(open(f'src/data/w{sys.argv[2]}c{c}.audio.json'))
s=d['scenes'][0]; a=s['from']/30; b=a+s['dur']/30
if c==1: st=s['from']
else:
  ws=[w for w in d['words'] if a<=w['start']<b]
  ah=[w for w in ws if w['text'].lower().startswith('ahora')]
  st=round(ah[0]['start']*30)-4 if ah else s['from']
print(f"{st}-{d['questionFrom']-1}")
P
)
  [ -s $O/p$c.mp4 ] || R TerrorW-w${S}c$c $O/raw$c.mp4 $FR
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/raw$c.mp4)
  FO=$(python3 -c "print(max(0,$D-0.1))")
  [ -s $O/p$c.mp4 ] || ffmpeg -y -loglevel error -i $O/raw$c.mp4 -vf "eq=contrast=1.08:saturation=1.12,noise=alls=5:allf=t" -af "afade=in:d=0.06,afade=out:st=$FO:d=0.1" $ENC $O/p$c.mp4
  [ -s $O/p$c.mp4 ] && rm -f $O/raw$c.mp4
  echo "file 'p$c.mp4'" >> $O/list.txt
done
ffmpeg -y -loglevel error -f concat -safe 0 -i $O/list.txt -c copy -movflags +faststart out/twd$S/twd-temporada-$S-completa-horizontal.mp4
ls -la out/twd$S/twd-temporada-$S-completa-horizontal.mp4
echo done > /tmp/claude-0/wide$S.done
