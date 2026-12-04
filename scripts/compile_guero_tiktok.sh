#!/bin/bash
# Compilado vertical (1080x1920) de las 4 temporadas de "El carro en la cochera" para TikTok.
set -e
cd "$(dirname "$0")/.."
O=out/guero/compilado
V=out/guero/compilado-tiktok
mkdir -p $V
T1=/root/.claude/uploads/ea3d474c-8023-5777-af56-34fe88808542/d71a9ce0-v1c044g50000dbuec67og65vg986g070.mp4
F=/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf
ENC="-c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -ar 48000 -ac 2"
# 16:9 -> vertical: fondo desenfocado + video grande al centro (recorta un poco los costados) + título arriba
vert() { # $1 entrada  $2 salida  $3 texto de arriba
  ffmpeg -y -loglevel error -i "$1" -filter_complex "[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40:6,eq=brightness=-0.25[bg];[b]scale=-2:820,crop=1080:820[fg];[bg][fg]overlay=0:(H-h)/2-40,drawtext=fontfile=$F:text='EL CARRO EN LA COCHERA':fontsize=64:fontcolor=white:borderw=6:bordercolor=black:x=(w-tw)/2:y=330,drawtext=fontfile=$F:text='$3':fontsize=90:fontcolor=0xFFE066:borderw=7:bordercolor=black:x=(w-tw)/2:y=420[v]" -map "[v]" -map 0:a $ENC "$2"
}
for n in 1 2 3 4; do vert $O/seg-card$n.mp4 $V/card$n.mp4 "TEMPORADA $n"; done
ffmpeg -y -loglevel error -i "$T1" -vf "scale=1080:1920" $ENC $V/t1.mp4
vert out/guero/temporada-2-1440p-v2.mp4 $V/t2.mp4 "TEMPORADA 2"
vert out/guero/temporada-3-1440p.mp4 $V/t3.mp4 "TEMPORADA 3"
vert out/guero/temporada-4-1440p.mp4 $V/t4.mp4 "TEMPORADA 4"
printf "file 'card1.mp4'\nfile 't1.mp4'\nfile 'card2.mp4'\nfile 't2.mp4'\nfile 'card3.mp4'\nfile 't3.mp4'\nfile 'card4.mp4'\nfile 't4.mp4'\n" > $V/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $V/list.txt -c copy -movflags +faststart out/guero/el-carro-en-la-cochera-completa-tiktok.mp4
ls -la out/guero/el-carro-en-la-cochera-completa-tiktok.mp4
