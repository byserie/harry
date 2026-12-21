#!/bin/bash
# Solo la historia completa: render horizontal de cada temporada y a la pila.
cd /home/user/hp-resumen
for s in 1 2 3 4; do scripts/historia.sh norm $s; done
for s in 5 6 7 8 9 10 11; do
  [ -s out/historia/t$s.mp4 ] && continue
  scripts/compile_twd_wide.sh $s || scripts/compile_twd_wide.sh $s
  scripts/historia.sh norm $s && rm -rf out/twd$s/wide out/twd$s/twd-temporada-$s-completa-horizontal.mp4
done
grep -q "HISTORIA OK" /tmp/claude-0/pipeline.log || scripts/historia.sh final
echo "COLA FIN" >> /tmp/claude-0/pipeline.log
