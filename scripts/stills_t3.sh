#!/bin/bash
# Hoja de stills de un capítulo T3: un cuadro a 2/3 de cada escena.
N=$1
F=$(python3 -c "
import json;d=json.load(open('src/data/w3c$N.audio.json'))
print(' '.join('Terror-w3c$N:%d'%int(s['from']+s['dur']*0.66) for s in d['scenes']))")
env V=1 node scripts/stillsmulti.mjs /tmp/claude-0/c$N.png $F
