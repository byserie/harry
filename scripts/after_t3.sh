#!/bin/bash
# Espera a que terminen los verticales y arma el largo horizontal.
cd "$(dirname "$0")/.."
until [ -f /tmp/claude-0/r3-16.done ]; do sleep 30; done
scripts/compile_twd_t3_wide.sh > /tmp/claude-0/wide3.log 2>&1
