#!/bin/bash
# Uso: scripts/pipeline_tw.sh S → render capítulos + portadas, video largo, carpeta temporada-S y subida a git
cd "$(dirname "$0")/.."
S=${1:?temporada}
N=$(ls src/data/w${S}c*.audio.json | wc -l)
for pass in 1 2; do scripts/runner_tw.sh $S 1 $N; done
for c in $(seq 1 $N); do [ -s out/twd$S/portada-t$S-cap$c.png ] || npx remotion still PortadaTWD${S}c$c out/twd$S/portada-t$S-cap$c.png >/dev/null 2>&1; done
[ -s out/twd$S/textos-t$S.txt ] || echo "falta textos T$S"
scripts/compile_twd_wide.sh $S || scripts/compile_twd_wide.sh $S
scripts/temporada_repo.sh $S
scripts/video_largo.sh $S || exit 1
big=$(find temporada-$S -name '*.mp4' -size +99M | wc -l); [ $big -eq 0 ] || { echo "hay archivos >99MB"; exit 1; }
scripts/historia.sh norm $S
rm -rf out/twd$S/wide out/twd$S/twd-temporada-$S-completa-horizontal.mp4
# subir en tandas chicas (un push enorme da HTTP 500)
C(){ git -c user.name="Pelis en 5 Minutos" -c user.email="noreply@example.com" commit -qm "Temporada $S: $1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01TdNDB79vQNmACYVKr2WjaK" || true
for i in 1 2 3 4 5; do git push -q origin main && return 0; sleep $((i*20)); done; echo "PUSH FAIL T$S $1"; exit 1; }
git add --sparse temporada-$S/capitulos/capitulo-0[1-8].mp4 temporada-$S/LEEME.md temporada-$S/titulos-y-descripciones.txt temporada-$S/portadas; C "capítulos 1 a 8, portadas y textos"
git add --sparse temporada-$S/capitulos; C "resto de capítulos"
git add --sparse temporada-$S/video-largo/parte-[1-8].mp4; C "video largo, partes 1 a 8"
git add --sparse temporada-$S; C "video largo, resto"
# liberar disco: ya está en git
rm -rf out/twd$S/twd-t$S-cap*.mp4; git sparse-checkout reapply
echo "PIPELINE $S OK" >> /tmp/claude-0/pipeline.log
