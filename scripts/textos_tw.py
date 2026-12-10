# Uso: python3 scripts/textos_tw.py S "tag1 tag2 ..."  → out/twdS/textos-tS.txt (usa _hook y _q de specs/twdS)
import json,sys,glob,re
s=sys.argv[1]; extra=sys.argv[2] if len(sys.argv)>2 else ""
files=sorted(glob.glob(f"specs/twd{s}/c*.json"),key=lambda f:int(re.findall(r'c(\d+)',f)[-1]))
out=[]
for f in files:
    n=int(re.findall(r'c(\d+)',f)[-1]); d=json.load(open(f)); h=d["_hook"]; q=d["_q"]
    title=f"The Walking Dead T{s} Cap {n} | {d.get('_title',h)}"
    assert len(title)<=100,(n,len(title))
    out.append(f"""========== CAPÍTULO {n} ==========
--- TIKTOK ---
TWD T{s} Cap {n}: {h}
{q}
Resumen y comentario de fan. The Walking Dead pertenece a AMC. No afiliado.
#thewalkingdead #twd #resumen #series #zombies

--- YOUTUBE ---
TÍTULO: {title}

Resumen y comentario de fan de The Walking Dead, Temporada {s}, Capítulo {n}. The Walking Dead pertenece a AMC; no afiliado.

{q}

#thewalkingdead #twd #resumen #shorts #twdtemporada{s} {extra} #zombies #series #seriesrecomendadas #resumendeseries #amc #walkingdead #fyp #viral
""")
open(f"out/twd{s}/textos-t{s}.txt","w").write("\n".join(out))
print(len(out),"capítulos")
