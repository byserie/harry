#!/bin/bash
# Solo la historia completa: render horizontal de cada temporada y a la pila.
cd /home/user/hp-resumen
for s in 1 2 3 4; do scripts/historia.sh norm $s; done
for s in 5 6 7 8 9 10 11; do
  grep -q "PIPELINE $s OK" /tmp/claude-0/pipeline.log && { scripts/historia.sh norm $s; continue; }
  scripts/pipeline_tw.sh $s   # capítulos + portadas + video largo + carpeta temporada-$s + git + historia
done
grep -q "HISTORIA OK" /tmp/claude-0/pipeline.log || scripts/historia.sh final
echo "COLA FIN" >> /tmp/claude-0/pipeline.log
