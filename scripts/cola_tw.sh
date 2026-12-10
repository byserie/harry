#!/bin/bash
# Cola maestra: termina T4 y luego T5..T11 en orden.
cd "$(dirname "$0")/.."
scripts/compile_twd_wide.sh 4 > /tmp/claude-0/wide4.log 2>&1 || scripts/compile_twd_wide.sh 4 > /tmp/claude-0/wide4.log 2>&1
scripts/temporada_repo.sh 4 && scripts/video_largo.sh 4 && [ $(find temporada-4 -name '*.mp4' -size +99M | wc -l) -eq 0 ] && {
  git add temporada-4
  git -c user.name="Pelis en 5 Minutos" -c user.email="noreply@example.com" commit -qm "Temporada 4: capítulos, portadas, textos y video largo

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01TdNDB79vQNmACYVKr2WjaK"
  for i in 1 2 3 4; do git push -q origin main && break; sleep $((i*15)); done
  echo "PIPELINE 4 OK" >> /tmp/claude-0/pipeline.log; }
for S in 5 6 7 8 9 10 11; do
  while [ $S = 11 ] && ! grep -q "import { TWD11 }" src/Root.tsx; do sleep 120; done
  scripts/pipeline_tw.sh $S > /tmp/claude-0/pipeline$S.log 2>&1 || echo "PIPELINE $S FALLO" >> /tmp/claude-0/pipeline.log
done
echo COLA FIN >> /tmp/claude-0/pipeline.log
