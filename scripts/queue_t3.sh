#!/bin/bash
cd "$(dirname "$0")/.."
exec flock /tmp/claude-0/t3.lock bash -c "while pgrep -f \"remotion render Terror-w3c\" >/dev/null; do sleep 15; done; scripts/render_t3.sh $1"
