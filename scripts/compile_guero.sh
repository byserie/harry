#!/bin/bash
# Junta las temporadas 1 a 4 de "El carro en la cochera" en un solo video 16:9 (2560x1440).
set -e
cd "$(dirname "$0")/.."
O=out/guero/compilado
T1=/root/.claude/uploads/ea3d474c-8023-5777-af56-34fe88808542/d71a9ce0-v1c044g50000dbuec67og65vg986g070.mp4
ENC="-c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2"
card() { # $1 número de tarjeta
  ffmpeg -y -loglevel error -loop 1 -t 2.5 -i $O/card$1.png -i public/sfx/whoosh.wav -filter_complex "[0:v]scale=2560:1440,fade=in:0:8,fade=out:st=2.2:d=0.3[v];[1:a]apad,atrim=0:2.5[a]" -map "[v]" -map "[a]" $ENC $O/seg-card$1.mp4
}
card 1
# Temporada 1 (vertical): fondo desenfocado + video centrado
ffmpeg -y -loglevel error -i "$T1" -filter_complex "[0:v]split[a][b];[a]scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,boxblur=30:5,eq=brightness=-0.15[bg];[b]scale=-2:1440[fg];[bg][fg]overlay=(W-w)/2:0[v]" -map "[v]" -map 0:a $ENC $O/seg-t1.mp4
card 2
ffmpeg -y -loglevel error -i out/guero/temporada-2-1440p-v2.mp4 $ENC $O/seg-t2.mp4
card 3
ffmpeg -y -loglevel error -i out/guero/temporada-3-1440p.mp4 $ENC $O/seg-t3.mp4
card 4
ffmpeg -y -loglevel error -i out/guero/temporada-4-1440p.mp4 $ENC $O/seg-t4.mp4
printf "file 'seg-card1.mp4'\nfile 'seg-t1.mp4'\nfile 'seg-card2.mp4'\nfile 'seg-t2.mp4'\nfile 'seg-card3.mp4'\nfile 'seg-t3.mp4'\nfile 'seg-card4.mp4'\nfile 'seg-t4.mp4'\n" > $O/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $O/list.txt -c copy -movflags +faststart out/guero/el-carro-en-la-cochera-completa-1440p.mp4
for s in card1 t1 card2 t2 card3 t3 card4 t4; do printf "%s %s\n" $s "$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/seg-$s.mp4)"; done
