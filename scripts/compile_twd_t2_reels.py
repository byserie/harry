"""Shorts de TWD T2 entre 2 y 3 minutos (para que cuenten como reel): agrega escenas extra (w2xN)
o saca una escena, empalmando sobre los shorts ya renderizados. Salida: out/twd2/reels/"""
import json, os, subprocess, sys
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
O = "out/twd2/reels"; os.makedirs(O, exist_ok=True)
ADD = {3: ["3"], 4: ["4"], 5: ["5"], 6: ["6"], 7: ["7"], 8: ["8", "8b", "8c"], 9: ["9", "9b"], 10: ["10", "10b"],
       11: ["11", "11b", "11c"], 12: ["12", "12b", "12c"], 13: ["13b", "13"]}
DROP = {1: "l", 2: "k"}
ENC = "-c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2".split()
def sh(*a): subprocess.run(a, check=True)
def cut(src, dst, a, b):
    d = b - a; fo = max(0, d - 0.08)
    sh("ffmpeg", "-y", "-loglevel", "error", "-ss", f"{a:.4f}", "-i", src, "-t", f"{d:.4f}", "-af", f"afade=in:d=0.06,afade=out:st={fo:.3f}:d=0.08", *ENC, dst)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
only = [int(x) for x in sys.argv[1:]] or list(range(1, 14))
for c in only:
    d = json.load(open(f"src/data/w2c{c}.audio.json")); ids = [s["id"] for s in d["scenes"]]
    nxt = lambda sid: (d["scenes"][ids.index(sid) + 1]["from"] if ids.index(sid) + 1 < len(ids) else d["questionFrom"]) / 30
    base = f"out/twd2/twd-t2-cap{c}.mp4"; end = dur(base)
    ev = []  # (tiempo, tipo, dato)
    for k in ADD.get(c, []):
        x = json.load(open(f"specs/twd2x/x{k}.json")); ev.append((nxt(x["after"]), "x", k))
    if c in DROP:
        s = d["scenes"][ids.index(DROP[c])]; ev.append((s["from"] / 30, "drop", nxt(DROP[c])))
    ev.sort()
    parts, t, i = [], 0.0, 0
    for (at, kind, val) in ev:
        p = f"{O}/c{c}-{i}.mp4"; cut(base, p, t, at); parts.append(p); i += 1
        if kind == "x":
            a = json.load(open(f"src/data/w2x{val}.audio.json"))["scenes"][0]
            raw = f"{O}/w2x{val}.mp4"
            if not os.path.exists(raw):
                subprocess.run("rm -rf /tmp/remotion-*", shell=True)
                sh("npx", "remotion", "render", f"Terror-w2x{val}", raw, "--codec=h264", "--crf=18", "--concurrency=4", f"--frames={a['from']}-{a['from'] + a['dur'] - 1}")
            p = f"{O}/c{c}-{i}.mp4"; cut(raw, p, 0, dur(raw)); parts.append(p); i += 1
            t = at
        else:
            t = val
    p = f"{O}/c{c}-{i}.mp4"; cut(base, p, t, end); parts.append(p)
    open(f"{O}/l{c}.txt", "w").write("".join(f"file '{os.path.basename(q)}'\n" for q in parts))
    out = f"{O}/twd-t2-cap{c}-reel.mp4"
    sh("ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{O}/l{c}.txt", "-c", "copy", "-movflags", "+faststart", out)
    for q in parts: os.remove(q)
    print(c, round(dur(out), 1), flush=True)
