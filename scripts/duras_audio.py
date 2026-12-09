"""Audio del canal "¿Cuánto Durás?": voz, música espacial, efectos y cronograma.

Uso:
  python3 scripts/duras_audio.py specs/duras1/full.json          # video largo
  python3 scripts/duras_audio.py specs/duras1/shorts.json        # todos los Shorts
  python3 scripts/duras_audio.py sfx                             # efectos propios del canal

Voz:
  - Si existe voz/<id-del-video>/<id-de-escena>.wav (o .mp3 / .m4a / .ogg), se usa TU grabación.
    Para los Shorts busca primero voz/<id-del-short>/<escena>.* y después la del video largo.
  - Si no existe, usa una voz local (Kokoro ef_dora, en .cache/models). Cambiala con VOICE_ENGINE.
La animación se acomoda sola a la duración de cada escena: grabás, volvés a correr esto y renderizás.
"""
import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np

os.environ.setdefault("VOICE_ENGINE", "kokoro:ef_dora")
os.environ.setdefault("VOICE_SPEED", "0.95")
os.environ.setdefault("VOICE_ACCENT", "ar")
sys.path.insert(0, str(Path(__file__).parent))
import audio as A  # noqa: E402

FPS = 30
LEAD, TAIL, OVERLAP, MIN_SCENE = 0.3, 0.5, 8, 3.2
SR = A.SR
EXTS = (".wav", ".mp3", ".m4a", ".ogg", ".flac", ".aac")

# escenas que necesitan más aire que la voz (animación propia)
MIN_BY_SCENE = {"i_hook": 4.5, "ma_arrive": 9.0, "me_arrive": 7.5, "un_arrive": 8.5, "sa_arrive": 7.5,
                "ju_arrive": 7.0, "ve_arrive": 9.0, "ma_death": 4.5, "me_death": 4.8, "un_death": 4.8,
                "sa_death": 4.5, "ju_death": 4.5, "ve_death": 5.0, "c_hook": 7.0, "s_hook": 3.0}

# tonalidad / intensidad de la música por capítulo (prefijo del id de escena)
MOOD = {"i": (0, 0.55), "ma": (0, 0.7), "me": (2, 0.75), "un": (-3, 0.7), "sa": (5, 0.75),
        "ju": (-2, 0.85), "ve": (1, 1.0), "c": (0, 0.6), "s": (0, 0.8)}


def recorded(dirs, sid):
    for d in dirs:
        for ext in EXTS:
            p = A.ROOT / "voz" / d / f"{sid}{ext}"
            if p.exists():
                return p
    return None


def load_any(path):
    if path.suffix != ".wav":
        tmp = A.ROOT / ".cache" / "voz" / (path.stem + ".wav")
        tmp.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), str(tmp)], check=True)
        path = tmp
    x, sr = A.read_wav(path)
    if sr != SR:
        from scipy.signal import resample_poly
        x = resample_poly(x, SR, sr)
    a = np.abs(x)
    nz = np.where(a > 0.02 * a.max())[0]
    if len(nz):
        x = x[max(0, nz[0] - 1200): nz[-1] + 3000]
    return (x / (np.max(np.abs(x)) + 1e-9) * 0.9).astype(np.float32)


def voice_for(dirs, sid, text, i):
    p = recorded(dirs, sid)
    if p:
        return load_any(p), True
    return A.tts(text, i), False


# ---------------------------------------------------------------- música
def saw(f, tt):
    x = np.zeros_like(tt)
    for k in range(1, 7):
        x += np.sin(2 * np.pi * f * k * tt) / k
    return x


def pad(freqs, d):
    n = int(d * SR)
    tt = np.arange(n) / SR
    x = np.zeros(n)
    for f in freqs:
        for det in (-0.12, 0.13):
            x += saw(f * 2 ** (det / 12), tt)
    x = A.lp(x, 1100, 2) / (len(freqs) * 2)
    env = np.clip(np.minimum(tt / 0.6, (d - tt) / 0.5), 0, 1)
    return x * env


def pluck(f, d=0.5):
    n = int(d * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / 0.05) + 0.25 * np.sign(np.sin(2 * np.pi * f * tt)) * np.exp(-tt / 0.03)
    return x * np.exp(-tt / 0.16) * np.minimum(1, tt / 0.002)


def bass(f, d):
    n = int(d * SR)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)
    return x * np.exp(-tt / (d * 0.6)) * np.minimum(1, tt / 0.005)


def kick():
    n = int(0.3 * SR)
    tt = np.arange(n) / SR
    f = 50 + 90 * np.exp(-tt / 0.04)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.12)


def hat():
    n = int(0.06 * SR)
    return A.hp(A.noise(n), 7000) * np.exp(-np.arange(n) / SR / 0.015)


PROG = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G


def music(dur, marks):
    """marks: lista de (segundo, prefijo) donde arranca cada capítulo."""
    bpm = 108
    beat = 60 / bpm
    bar = beat * 4
    n = int(dur * SR) + 2 * SR
    out = np.zeros(n)
    t = 0.0
    b = 0
    K, H = kick(), hat()
    while t < dur:
        pre = [p for s, p in marks if s <= t + 0.01]
        key, inten = MOOD.get(pre[-1] if pre else "i", (0, 0.7))
        ch = [m + key for m in PROG[(b // 2) % 4]]
        if b % 2 == 0:
            A.place(out, pad([A.midi(m) for m in ch], bar * 2 + 0.4), t, 0.55)
        for k in range(4):
            A.place(out, bass(A.midi(ch[0] - 24), beat * 0.9), t + k * beat, 0.5)
        arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[0] + 24, ch[2] + 12, ch[1] + 12, ch[2] + 12]
        for k, m in enumerate(arp):
            A.place(out, pluck(A.midi(m)), t + k * beat / 2, 0.13 + 0.05 * inten)
        if inten > 0.65:
            A.place(out, K, t, 0.55)
            A.place(out, K, t + 2 * beat, 0.55)
            if inten > 0.9:
                A.place(out, K, t + 2.5 * beat, 0.4)
        for k in range(8):
            A.place(out, H, t + k * beat / 2, 0.08 + (0.06 if k % 2 else 0) * inten)
        t += bar
        b += 1
    out = out[: int(dur * SR)]
    f = int(0.8 * SR)
    out[:f] *= np.linspace(0, 1, f)
    out[-int(1.5 * SR):] *= np.linspace(1, 0, int(1.5 * SR))
    return out / (np.max(np.abs(out)) + 1e-9)


# ---------------------------------------------------------------- boca (lip-sync)
def mouth_track(voice, total):
    """Apertura de boca por cuadro (0-9) según la energía de la voz: una cifra por cuadro."""
    hop = SR // FPS
    v = voice[: total * hop]
    v = np.pad(v, (0, max(0, total * hop - len(v))))
    rms = np.sqrt(np.mean(v.reshape(total, hop) ** 2, axis=1))
    ref = np.percentile(rms[rms > 1e-4], 92) if np.any(rms > 1e-4) else 1.0
    k = np.clip(rms / (ref + 1e-9), 0, 1) ** 0.7
    k[rms < ref * 0.06] = 0
    # suavizado corto (ataque rápido, caída más lenta)
    out = np.zeros_like(k)
    for i in range(total):
        prev = out[i - 1] if i else 0
        out[i] = k[i] if k[i] > prev else prev * 0.55 + k[i] * 0.45
    return "".join(str(int(round(x * 9))) for x in out)


# ---------------------------------------------------------------- cronograma + mezcla
def build(cid, scenes, voice_dirs):
    sigs, real = [], []
    for i, s in enumerate(scenes):
        sig, rec = voice_for(s.get("dirs", voice_dirs), s["id"], s["text"], i)
        sigs.append(sig)
        real.append(rec)
    vdur = [len(x) / SR for x in sigs]
    durs = [max(s.get("min", MIN_BY_SCENE.get(s["id"], MIN_SCENE)), LEAD + d + TAIL) for s, d in zip(scenes, vdur)]
    durs[-1] += 1.2
    out_sc, words, lines, marks = [], [], [], []
    frame = 0
    for s, d, sig, vd in zip(scenes, durs, sigs, vdur):
        df = int(round(d * FPS))
        lead = LEAD
        if s["id"].endswith("_arrive"):
            lead = 0.15
        vfrom = frame + int(round(lead * FPS))
        st = vfrom / FPS
        out_sc.append({"id": s["id"], "from": frame, "dur": df, "voiceFrom": vfrom, "voiceDur": round(vd, 3)})
        words += A.word_times(s["text"], sig, st)
        lines.append((st, st + vd, sig))
        pre = s["id"].split("_")[0]
        if not marks or marks[-1][1] != pre:
            marks.append((frame / FPS, pre))
        frame += df - OVERLAP
    total = frame + OVERLAP
    dur = total / FPS
    n = int(dur * SR) + SR
    voice = np.zeros(n)
    mask = np.zeros(n)
    for st, en, sig in lines:
        A.place(voice, sig, st)
        mask[int(st * SR): int(en * SR)] = 1
    mus = music(dur + 1, marks)
    duck = A.smooth_gate(mask)
    gain = 0.30 * (1 - duck) + 0.10 * duck
    m = min(len(voice), len(mus))
    mix = voice[:m] + mus[:m] * gain[:m]
    mix = np.tanh(mix * 1.1) / np.tanh(1.1)
    mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.89
    mix = mix[: int(dur * SR)]
    A.write_wav(A.ROOT / "public" / "audio" / f"{cid}.wav", np.stack([mix, mix], 1))
    data = {"fps": FPS, "durationInFrames": total, "scenes": out_sc, "words": words, "mouth": mouth_track(voice, total)}
    (A.ROOT / "src" / "data" / f"{cid}.audio.json").write_text(json.dumps(data, ensure_ascii=False))
    nrec = sum(real)
    print(f"{cid}: {dur:.1f}s  ({nrec}/{len(scenes)} escenas con tu voz)")
    return data


def main(path):
    spec = json.loads(Path(path).read_text())
    if "shorts" in spec:
        base = json.loads((A.ROOT / spec["base"]).read_text())
        texts = {s["id"]: s["text"] for s in base["scenes"]}
        for sh in spec["shorts"]:
            scenes = [{"id": "s_hook", "text": sh["hook"], "dirs": [sh["id"]]}]
            for sid in sh["scenes"]:
                own = sid in sh["override"]
                scenes.append({"id": sid, "text": sh["override"].get(sid, texts[sid]),
                               "dirs": [sh["id"]] if own else [sh["id"], base["id"]]})
            scenes.append({"id": "s_close", "text": sh["close"], "dirs": [sh["id"]]})
            build(sh["id"], scenes, [sh["id"]])
    else:
        d = build(spec["id"], spec["scenes"], [spec["id"]])
        for sc in d["scenes"]:
            print(f"  {sc['id']:12s} {sc['from']/FPS:7.2f}s  dur {sc['dur']/FPS:5.2f}s")


# ---------------------------------------------------------------- efectos propios
def sfx_tick():
    n = int(0.05 * SR)
    tt = np.arange(n) / SR
    return np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt / 0.008)


def sfx_ding():
    n = int(1.2 * SR)
    tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, d in ((880, 0.6), (1320, 0.4), (2640, 0.15)))


def sfx_bubble():
    out = np.zeros(int(0.8 * SR))
    r = np.random.default_rng(3)
    for k in range(9):
        n = int(0.07 * SR)
        tt = np.arange(n) / SR
        f = r.uniform(500, 1100) * (1 + 3 * tt / 0.07)
        A.place(out, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.02), k * 0.08 + r.uniform(0, 0.03), 0.8)
    return out


def sfx_stinger():
    n = int(1.6 * SR)
    tt = np.arange(n) / SR
    x = np.zeros(n)
    for m in (45, 52, 57, 64):
        x += saw(A.midi(m), tt)
    x = A.lp(x, 2200) * np.exp(-tt / 0.6) * np.minimum(1, tt / 0.01)
    k = kick()
    x[: len(k)] += 2.5 * k
    return x


def sfx_freeze():
    n = int(1.0 * SR)
    tt = np.arange(n) / SR
    x = A.bp(A.noise(n), 3000, 9000) * np.exp(-tt / 0.3)
    for f in (2093, 2637, 3136):
        x += 0.4 * np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.4)
    return x


def sfx_sizzle():
    n = int(1.4 * SR)
    tt = np.arange(n) / SR
    crack = (np.random.default_rng(5).random(n) > 0.997).astype(float)
    return A.hp(A.noise(n), 3000) * 0.5 * np.minimum(1, tt / 0.1) * np.exp(-tt / 0.8) + A.lp(crack, 4000) * 3


def sfx_rocket():
    n = int(3.0 * SR)
    tt = np.arange(n) / SR
    x = A.lp(A.noise(n), 900) + 0.5 * A.lp(A.noise(n), 200)
    return x * np.minimum(1, tt / 0.3) * np.clip((3.0 - tt) / 1.2, 0, 1)


def sfx_ghost():
    n = int(1.5 * SR)
    tt = np.arange(n) / SR
    f = 600 + 200 * np.sin(2 * np.pi * 4 * tt)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / 1.5) * 0.6


def export_sfx():
    out = A.ROOT / "public" / "sfx" / "duras"
    for name, fn in {"tick": sfx_tick, "ding": sfx_ding, "bubble": sfx_bubble, "stinger": sfx_stinger,
                     "freeze": sfx_freeze, "sizzle": sfx_sizzle, "rocket": sfx_rocket, "ghost": sfx_ghost}.items():
        x = fn()
        x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
        A.write_wav(out / f"{name}.wav", np.stack([x, x], 1))
    print("sfx listos en public/sfx/duras/")


if __name__ == "__main__":
    if sys.argv[1] == "sfx":
        export_sfx()
    else:
        main(sys.argv[1])
