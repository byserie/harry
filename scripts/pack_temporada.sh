#!/bin/bash
# Uso: scripts/pack_temporada.sh <carpeta_out> <prefijo_capitulo> <N_caps> <destino>
# Comprime cada capítulo a <95MB (límite de GitHub 100MB) con 2 pasadas.
cd "$(dirname "$0")/.."
SRC=$1; PRE=$2; N=$3; DST=$4
mkdir -p "$DST/capitulos"
for i in $(seq 1 $N); do
  out="$DST/capitulos/capitulo-$(printf %02d $i).mp4"
  [ -s "$out" ] && continue
  in="$SRC/$PRE$i.mp4"
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
  vb=$(python3 -c "print(int(90*8*1e6/$d/1000)-128)")
  ffmpeg -loglevel error -y -i "$in" -c:v libx264 -preset medium -b:v ${vb}k -pass 1 -passlogfile /tmp/claude-0/pk -an -f mp4 /dev/null && \
  ffmpeg -loglevel error -y -i "$in" -c:v libx264 -preset medium -b:v ${vb}k -pass 2 -passlogfile /tmp/claude-0/pk -c:a aac -b:a 128k -movflags +faststart "$out.tmp.mp4" && mv "$out.tmp.mp4" "$out"
  echo "cap $i $(du -m "$out" | cut -f1)MB"
done
