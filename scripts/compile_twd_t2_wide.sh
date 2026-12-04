#!/bin/bash
# TWD T2 entera en 16:9 de pantalla completa (1920x1080), con las escenas extra (w2xN) insertadas.
set -e
cd "$(dirname "$0")/.."
O=out/twd2/wide
mkdir -p $O
ENC="-c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2"
R() { [ -s "$2" ] && return 0; rm -rf /tmp/remotion-*; npx remotion render $1 $2.tmp.mp4 --codec=h264 --crf=18 --concurrency=4 --frames=$3 > /tmp/claude-0/W-$1.log 2>&1; mv $2.tmp.mp4 $2; }
# corta [a,b) segundos de un archivo, con mini fundidos de audio para que no haya clics
CUT() { local d=$(python3 -c "print($4-$3)"); local fo=$(python3 -c "print(max(0,$d-0.08))"); ffmpeg -y -loglevel error -ss $3 -i $1 -t $d -af "afade=in:d=0.06,afade=out:st=$fo:d=0.08" $ENC $2; }
: > $O/list.txt
n=0
for c in $(seq 1 13); do
  read A B SPL < <(python3 - $c <<'P'
import json,sys
c=int(sys.argv[1]); d=json.load(open(f'src/data/w2c{c}.audio.json'))
x=json.load(open(f'specs/twd2x/x{c}.json'))
s=d['scenes'][0]; a=s['from']/30; b=a+s['dur']/30
ws=[w for w in d['words'] if a<=w['start']<b]
if c==1: st=0
else:
  ah=[w for w in ws if w['text'].lower().startswith('ahora')] or [w for w in ws if w['text'].lower().startswith('del')]
  st=round(ah[0]['start']*30)-5
ids=[s['id'] for s in d['scenes']]
nxt=d['scenes'][ids.index(x['after'])+1]['from']
print(st, d['questionFrom']-1, nxt)
P
)
  R TerrorW-w2c$c $O/raw$c.mp4 $A-$B
  X=$(python3 -c "import json;d=json.load(open('src/data/w2x$c.audio.json'))['scenes'][0];print(d['from'],d['from']+d['dur']-1)")
  R TerrorW-w2x$c $O/x$c.mp4 ${X% *}-${X#* }
  END=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/raw$c.mp4)
  S=$(python3 -c "print(($SPL-$A)/30)")
  if [ $c = 1 ]; then
    CUT $O/raw1.mp4 $O/p$((n++)).mp4 0 2.8
    CUT $O/raw1.mp4 $O/p$((n++)).mp4 7.6667 $S
  else
    CUT $O/raw$c.mp4 $O/p$((n++)).mp4 0 $S
  fi
  XD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/x$c.mp4)
  CUT $O/x$c.mp4 $O/p$((n++)).mp4 0 $XD
  CUT $O/raw$c.mp4 $O/p$((n++)).mp4 $S $END
done
for i in $(seq 0 $((n-1))); do echo "file 'p$i.mp4'" >> $O/list.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i $O/list.txt -c copy -movflags +faststart out/twd2/twd-temporada-2-completa-horizontal.mp4
ls -la out/twd2/twd-temporada-2-completa-horizontal.mp4
echo done > /tmp/claude-0/wide.done
