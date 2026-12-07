#!/bin/bash
# Procesa /tmp/claude-0/t3.queue (un número de capítulo por línea), en orden, de a uno.
cd "$(dirname "$0")/.."
Q=/tmp/claude-0/t3.queue
idle=0
while [ $idle -lt 2400 ]; do
  N=$(head -1 $Q 2>/dev/null)
  if [ -z "$N" ]; then sleep 10; idle=$((idle+10)); continue; fi
  idle=0
  sed -i 1d $Q
  rm -rf /tmp/remotion-* 2>/dev/null
  scripts/render_t3.sh $N
done
