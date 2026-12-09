#!/usr/bin/env bash
# Renderiza el video 1 del canal y sus Shorts, en orden: prueba (intro + Marte), video largo, Shorts.
# Uso: bash scripts/render_duras.sh            (todo)
#      bash scripts/render_duras.sh prueba     (solo la prueba)
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=out/duras
mkdir -p "$OUT"
OPTS=(--gl=angle --codec=h264 --crf=20 --concurrency=4 --log=error)

# último cuadro de Marte (fin de la escena ma_final)
END=$(python3 -c "import json;d=json.load(open('src/data/duras1.audio.json'));s=[x for x in d['scenes'] if x['id']=='ma_final'][0];print(s['from']+s['dur']-1)")

step() { echo "[$(date +%H:%M:%S)] $*"; }

if [[ "${1:-todo}" == "prueba" || "${1:-todo}" == "todo" ]]; then
  step "prueba: intro + Marte (cuadros 0-$END)"
  npx remotion render Duras1 "$OUT/1-prueba-intro-marte.mp4" --frames=0-"$END" "${OPTS[@]}"
fi
[[ "${1:-todo}" == "prueba" ]] && exit 0

step "video largo 16:9"
npx remotion render Duras1 "$OUT/2-video-largo-planetas.mp4" "${OPTS[@]}"

for s in Marte Mercurio Neptuno Saturno Jupiter Venus Ranking; do
  step "short $s"
  npx remotion render "Duras1Short$s" "$OUT/3-short-$(echo "$s" | tr 'A-Z' 'a-z').mp4" "${OPTS[@]}"
done
step "listo"
