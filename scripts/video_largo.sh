#!/bin/bash
# Uso: scripts/video_largo.sh S → temporada-S/video-largo/ (partes <100MB, miniatura, descripción) + LEEME.md
set -e
cd "$(dirname "$0")/.."
S=${1:?temporada}; D=temporada-$S; V=$D/video-largo; W=out/twd$S/twd-temporada-$S-completa-horizontal.mp4
mkdir -p $V
[ -s $W ] || { echo "falta $W"; exit 1; }
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $W)
size=$(stat -c %s $W)
n=$(python3 -c "import math;print(max(1,math.ceil($size/85e6)))")
seg=$(python3 -c "print($dur/$n)")
rm -f $V/parte-*.mp4
ffmpeg -y -loglevel error -i $W -c copy -map 0 -f segment -segment_time $seg -reset_timestamps 1 -movflags +faststart $V/parte-%d.mp4
# renumerar desde 1
for f in $(ls $V/parte-*.mp4 | sort -t- -k2 -n -r); do i=$(basename $f .mp4 | cut -d- -f2); mv $f $V/parte-$((i+1)).mp4.x; done
for f in $V/*.mp4.x; do mv $f ${f%.x}; done
big=$(find $V -name 'parte-*.mp4' -size +99M | wc -l); [ $big -eq 0 ] || { echo "parte >99MB"; exit 1; }
np=$(ls $V/parte-*.mp4 | wc -l)
[ -s $V/miniatura.png ] || npx remotion still MiniaturaTWDT$S $V/miniatura.png > /dev/null 2>&1
N=$(ls src/data/w${S}c*.audio.json | wc -l)
python3 - $S $dur $np $N <<'P'
import json,sys
S,dur,np,N=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
m=json.load(open('scripts/temporadas_meta.json'))[S]; mins=round(dur/60)
txt=f"""--- YOUTUBE (video largo, horizontal, {mins} min) ---
TÍTULO: The Walking Dead Temporada {S} COMPLETA | {m['t']} en {mins} minutos

Resumen y comentario de fan de toda la Temporada {S} de The Walking Dead: {m['r']}.

¿Cuál fue tu capítulo favorito de la Temporada {S}? 👇

Resumen y comentario de fan. The Walking Dead pertenece a AMC. No afiliado.

#thewalkingdead #twd #resumen #twdtemporada{S} #temporadacompleta {m['h']} #zombies #series #seriesrecomendadas #resumendeseries #amc #walkingdead

NOTA: GitHub no acepta archivos de más de 100 MB, por eso el video largo está cortado en {np} partes (parte-1 a parte-{np}, en orden).
"""
open(f'temporada-{S}/video-largo/descripcion.txt','w').write(txt)
open(f'temporada-{S}/LEEME.md','w').write(f"""# The Walking Dead — Temporada {S}

- `capitulos/` — los {N} capítulos verticales (9:16), uno por archivo.
- `portadas/` — la portada de cada capítulo (mismo número).
- `titulos-y-descripciones.txt` — títulos y descripciones para TikTok y YouTube de cada capítulo.
- `video-largo/` — la temporada entera en horizontal ({mins} min), cortada en {np} partes por el límite de 100 MB de GitHub, con su miniatura y descripción.

Los capítulos están comprimidos a menos de 100 MB cada uno para que entren en GitHub.
""")
P
ls -la $V
