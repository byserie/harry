#!/bin/bash
# Uso: scripts/runner_tw.sh S N1 N2  → renderiza capítulos N1..N2 de la temporada S, y portadas
cd "$(dirname "$0")/.."
s=$1
for c in $(seq $2 $3); do
  [ -f out/twd$s/twd-t$s-cap$c.mp4 ] && continue
  scripts/render_tw.sh $s $c
  npx remotion still PortadaTWD${s}c$c out/twd$s/portada-t$s-cap$c.png >/dev/null 2>&1
done
echo FIN
