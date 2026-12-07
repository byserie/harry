#!/bin/bash
# Agrega un capítulo a la cola y arranca el runner si no corre.
cd "$(dirname "$0")/.."
echo $1 >> /tmp/claude-0/t3.queue
pgrep -f runner_t3.sh >/dev/null || setsid -f nohup scripts/runner_t3.sh >/tmp/claude-0/runner.log 2>&1 </dev/null
