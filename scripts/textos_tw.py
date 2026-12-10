# Uso: python3 scripts/textos_tw.py S  → out/twdS/textos-tS.txt (usa _hook y _q de specs/twdS)
# Gancho primero en el título (el feed de Shorts corta el final) y pocos hashtags:
# YouTube ignora TODOS los hashtags si hay más de 15, y solo muestra los 3 primeros.
import json,sys,glob,re
s=sys.argv[1]
files=sorted(glob.glob(f"specs/twd{s}/c*.json"),key=lambda f:int(re.findall(r'c(\d+)',f)[-1]))
out=[]
for f in files:
    n=int(re.findall(r'c(\d+)',f)[-1]); d=json.load(open(f)); h=d["_hook"]; q=d["_q"]
    title=None
    for gancho in (h, d.get('_title',h)):
        for serie in (f"The Walking Dead T{s} Cap {n}", f"TWD T{s} Cap {n}"):
            t=f"{gancho} | {serie}"
            if len(t)<=100: title=title or t
    assert title,(n,h)
    out.append(f"""========== CAPÍTULO {n} ==========
--- TIKTOK ---
{h} 🧟 TWD T{s} Cap {n}
{q}
Resumen y comentario de fan. The Walking Dead pertenece a AMC. No afiliado.
#thewalkingdead #twd #resumen #zombies #series

--- YOUTUBE ---
TÍTULO: {title}

{q}

The Walking Dead temporada {s} capítulo {n}, resumido en menos de 3 minutos. Resumen y comentario de fan; The Walking Dead pertenece a AMC, no afiliado.

#thewalkingdead #twd #shorts
""")
open(f"out/twd{s}/textos-t{s}.txt","w").write("\n".join(out))
print(s,len(out),"capítulos")
