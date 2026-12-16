#!/bin/bash
# Video "toda la historia de TWD": une los videos largos de todas las temporadas, con un cartel antes de cada una.
# Uso: scripts/historia.sh norm S   → out/historia/tS.mp4 (720p, comprimido, con cartel "TEMPORADA S")
#      scripts/historia.sh final    → historia-completa/ (partes <100MB, descripción) + commit
cd "$(dirname "$0")/.."; H=out/historia; mkdir -p $H
FONT=/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf
ENC="-c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -r 30 -c:a aac -b:a 112k -ar 48000 -ac 2"
src() { case $1 in
  1) echo out/twd/twd-temporada-1-completa-1440p.mp4;; 2) echo out/twd2/twd-temporada-2-completa-horizontal.mp4;;
  3) echo out/twd3/twd-temporada-3-completa-horizontal.mp4;; *) echo out/twd$1/twd-temporada-$1-completa-horizontal.mp4;; esac; }
if [ "$1" = norm ]; then
  S=$2; [ -s $H/t$S.mp4 ] && exit 0
  IN=$(src $S)
  if [ ! -s "$IN" ] && git cat-file -e HEAD:temporada-$S/video-largo/parte-1.mp4 2>/dev/null; then
    IN=$H/src$S.mp4; : > $H/l$S.txt
    n=$(git ls-tree --name-only HEAD temporada-$S/video-largo/ | grep -c parte-)
    for i in $(seq 1 $n); do git show HEAD:temporada-$S/video-largo/parte-$i.mp4 > $H/p$S-$i.mp4; echo "file 'p$S-$i.mp4'" >> $H/l$S.txt; done
    ffmpeg -y -loglevel error -f concat -safe 0 -i $H/l$S.txt -c copy $IN && rm -f $H/p$S-*.mp4 $H/l$S.txt
  fi
  [ -s "$IN" ] || { echo "falta video de T$S"; exit 1; }
  ffmpeg -y -loglevel error -f lavfi -i color=c=0x111111:s=1280x720:d=3:r=30 -f lavfi -i anullsrc=r=48000:cl=stereo -t 3 \
    -vf "drawbox=x=140:y=230:w=1000:h=260:color=0xffe14d:t=8,drawtext=fontfile=$FONT:text='TEMPORADA $S':fontsize=120:fontcolor=0xffe14d:x=(w-tw)/2:y=(h-th)/2" $ENC $H/c$S.mp4
  ffmpeg -y -loglevel error -i "$IN" -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2" $ENC $H/v$S.mp4
  printf "file 'c$S.mp4'\nfile 'v$S.mp4'\n" > $H/j$S.txt
  ffmpeg -y -loglevel error -f concat -safe 0 -i $H/j$S.txt -c copy $H/t$S.mp4.tmp.mp4 && mv $H/t$S.mp4.tmp.mp4 $H/t$S.mp4 && rm -f $H/c$S.mp4 $H/v$S.mp4 $H/j$S.txt $H/src$S.mp4
  ls -la $H/t$S.mp4
  exit 0
fi
# final
: > $H/todo.txt; for S in $(seq 1 11); do [ -s $H/t$S.mp4 ] || { echo "falta T$S"; exit 1; }; echo "file 't$S.mp4'" >> $H/todo.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i $H/todo.txt -c copy -movflags +faststart $H/twd-historia-completa.mp4
D=historia-completa; rm -rf $D; mkdir -p $D
SZ=$(stat -c %s $H/twd-historia-completa.mp4); DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $H/twd-historia-completa.mp4)
SEG=$(python3 -c "print(int($DUR/($SZ/85e6+1)))")
ffmpeg -y -loglevel error -i $H/twd-historia-completa.mp4 -c copy -map 0 -f segment -segment_time $SEG -reset_timestamps 1 $D/parte-%03d.mp4
i=1; for f in $(ls $D/parte-*.mp4); do mv $f $D/parte-$i.mp4; i=$((i+1)); done
N=$((i-1)); H_=$(python3 -c "d=$DUR;print(f'{int(d//3600)} h {int(d%3600//60)} min')")
cat > $D/descripcion.txt <<T
--- YOUTUBE (video largo, horizontal, $H_) ---
TÍTULO: The Walking Dead: TODA LA HISTORIA resumida | Las 11 temporadas de principio a fin

Toda la historia de The Walking Dead, de la Temporada 1 a la 11: desde que Rick despierta en el hospital hasta el final de la serie. Resumen y comentario de fan.

¿Cuál fue tu temporada favorita? 👇

Resumen y comentario de fan. The Walking Dead pertenece a AMC. No afiliado.

#thewalkingdead #twd #resumen #seriecompleta #zombies

NOTA: GitHub no acepta archivos de más de 100 MB, por eso el video está cortado en $N partes (parte-1 a parte-$N, en orden). Para subirlo, uní las partes en orden.
T
git add --sparse $D scripts/historia.sh
git -c user.name="Pelis en 5 Minutos" -c user.email="noreply@example.com" commit -qm "Toda la historia de TWD en un solo video (T1 a T11)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01TdNDB79vQNmACYVKr2WjaK"
for i in 1 2 3 4; do git push -q origin main && break; sleep 20; done
rm -f $H/twd-historia-completa.mp4; echo "HISTORIA OK $N partes, $H_" >> /tmp/claude-0/pipeline.log
