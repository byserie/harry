#!/bin/bash
# Uso: scripts/mkindex.sh S  → regenera src/twdS/index.ts con los cN.tsx existentes
s=$1; d=src/twd$s; f=$d/index.ts
ids=$(ls $d/c*.tsx | sed -E 's/.*c([0-9]+)\.tsx/\1/' | sort -n)
{ echo 'import { HorrorDef } from "../terror/horror";'; for i in $ids; do echo "import { w${s}c$i } from \"./c$i\";"; done
  echo -n "export const TWD$s: HorrorDef[] = ["; echo -n $(for i in $ids; do echo -n "w${s}c$i, "; done) | sed 's/,$//'; echo "];"; } > $f
