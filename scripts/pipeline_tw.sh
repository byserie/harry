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
git add --sparse temporada-$S
git -c user.name="Pelis en 5 Minutos" -c user.email="noreply@example.com" commit -qm "Temporada $S: capítulos, portadas, textos y video largo

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01TdNDB79vQNmACYVKr2WjaK"
for i in 1 2 3 4; do git push -q origin main && break; sleep $((i*15)); done
scripts/historia.sh norm $S
# liberar disco: ya está en git
rm -rf out/twd$S/wide out/twd$S/twd-temporada-$S-completa-horizontal.mp4 out/twd$S/twd-t$S-cap*.mp4; git sparse-checkout reapply
echo "PIPELINE $S OK" >> /tmp/claude-0/pipeline.log
