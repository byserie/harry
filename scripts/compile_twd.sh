#!/bin/bash
# Junta los 6 capítulos de TWD T1 en un video 16:9 (2560x1440) con tarjetas de capítulo.
set -e
cd "$(dirname "$0")/.."
O=out/twd/largo
ENC="-c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2"
: > $O/list.txt
for c in 1 2 3 4 5 6; do
  ffmpeg -y -loglevel error -loop 1 -t 2.5 -i $O/card$c.png -i public/sfx/whoosh.wav -filter_complex "[0:v]scale=2560:1440,fade=in:0:8,fade=out:st=2.2:d=0.3[v];[1:a]apad,atrim=0:2.5[a]" -map "[v]" -map "[a]" $ENC $O/seg-card$c.mp4
  # sin la pregunta/"sígueme" final, salvo el último capítulo
  END=$(python3 -c "import json;d=json.load(open('src/data/twd$c.audio.json'));print(d['durationInFrames']/30 if $c==6 else d['questionFrom']/30)")
  ffmpeg -y -loglevel error -t $END -i out/twd/twd-t1-cap$c.mp4 -filter_complex "[0:v]split[a][b];[a]scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,boxblur=30:5,eq=brightness=-0.15[bg];[b]scale=-2:1440[fg];[bg][fg]overlay=(W-w)/2:0,fade=out:st=$(python3 -c "print($END-0.3)"):d=0.3[v];[0:a]afade=out:st=$(python3 -c "print($END-0.3)"):d=0.3[a]" -map "[v]" -map "[a]" $ENC $O/seg-c$c.mp4
  printf "file 'seg-card$c.mp4'\nfile 'seg-c$c.mp4'\n" >> $O/list.txt
done
ffmpeg -y -loglevel error -f concat -safe 0 -i $O/list.txt -c copy -movflags +faststart out/twd/twd-temporada-1-completa-1440p.mp4
t=0; for c in 1 2 3 4 5 6; do printf "CAP %s %s\n" $c $t; t=$(python3 -c "print($t+$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/seg-card$c.mp4)+$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/seg-c$c.mp4))"); done; echo TOTAL $t
