#!/bin/bash
# Uso: scripts/temporada_repo.sh S  → arma temporada-S/ (capítulos <100MB, portadas, textos)
set -e
cd "$(dirname "$0")/.."
S=${1:?temporada}; D=temporada-$S
mkdir -p $D/capitulos $D/portadas $D/video-largo
N=$(ls src/data/w${S}c*.audio.json | wc -l)
for c in $(seq 1 $N); do
  n=$(printf %02d $c); src=out/twd$S/twd-t$S-cap$c.mp4; dst=$D/capitulos/capitulo-$n.mp4
  [ -s $src ] || { echo "falta $src"; continue; }
  if [ ! -s $dst ]; then
    dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $src)
    vb=$(python3 -c "print(int(88e6*8/$dur/1000)-170)")
    nice -n 10 ffmpeg -y -loglevel error -i $src -c:v libx264 -preset medium -b:v ${vb}k -maxrate $((vb*3/2))k -bufsize $((vb*2))k -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart $dst.tmp.mp4
    mv $dst.tmp.mp4 $dst
  fi
  cp -f out/twd$S/portada-t$S-cap$c.png $D/portadas/capitulo-$n.png
done
cp -f out/twd$S/textos-t$S.txt $D/titulos-y-descripciones.txt
ls -la $D/capitulos | awk '{print $5, $9}'
