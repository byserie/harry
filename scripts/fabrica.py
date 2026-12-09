"""Fábrica de videos "¿Qué pasaría si...?" con Brunito.

Un solo archivo de guion (specs/qps/<id>.json) genera:
  - out/qps/<id>/largo.mp4  (16:9)
  - out/qps/<id>/short-<n>.mp4  (9:16, uno por cada entrada de "shorts")

Uso:
  python3 scripts/fabrica.py specs/qps/01-tierra-sin-giro.json          # voz + render de todo
  python3 scripts/fabrica.py specs/qps/01-tierra-sin-giro.json --audio  # solo voz/música (rápido)
  python3 scripts/fabrica.py specs/qps/01-tierra-sin-giro.json --solo largo

Formato del guion: ver specs/qps/LEEME.md.
"""
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import duras_audio as D  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent


def audio_for(spec):
    vid = spec["id"]
    D.MOOD.update({k: tuple(v) for k, v in spec.get("mood", {}).items()})
    jobs = [("largo", vid, spec["scenes"], False)]
    by_id = {s["id"]: s for s in spec["scenes"]}
    for i, sh in enumerate(spec.get("shorts", []), 1):
        sid = f"{vid}_s{i}"
        scenes = [{"id": "s_hook", "text": sh["hook"], "tpl": "hook", "min": 3.0}]
        for x in sh["scenes"]:
            s = dict(by_id[x])
            if x in sh.get("override", {}):
                s["text"] = sh["override"][x]
            scenes.append(s)
        scenes.append({"id": "s_close", "text": sh["close"], "tpl": "close", "min": 4.0})
        jobs.append((f"short-{i}", sid, scenes, True))
    out = []
    for name, aid, scenes, vert in jobs:
        data = D.build(aid, [{**s, "dirs": [aid, vid]} for s in scenes], [aid, vid])
        out.append((name, aid, scenes, vert, data))
    return out


def render(spec, name, aid, scenes, vert, data):
    odir = ROOT / "out" / "qps" / spec["id"]
    odir.mkdir(parents=True, exist_ok=True)
    props = {
        "spec": {k: v for k, v in spec.items() if k not in ("scenes", "shorts")},
        "scenes": scenes,
        "audio": data,
        "audioFile": f"audio/{aid}.wav",
        "vertical": vert,
    }
    pf = odir / f"props-{name}.json"
    pf.write_text(json.dumps(props, ensure_ascii=False))
    cmd = ["npx", "remotion", "render", "Fabrica", str(odir / f"{name}.mp4"), f"--props={pf}",
           "--gl=angle", "--codec=h264", "--crf=20", "--concurrency=4", "--log=error"]
    print("render", name, flush=True)
    subprocess.run(cmd, check=True, cwd=ROOT)


def main():
    args = sys.argv[1:]
    spec = json.loads(Path(args[0]).read_text())
    jobs = audio_for(spec)
    if "--audio" in args:
        return
    solo = args[args.index("--solo") + 1] if "--solo" in args else None
    for j in jobs:
        if solo and j[0] != solo:
            continue
        render(spec, *j)
    print("listo", spec["id"])


if __name__ == "__main__":
    main()
