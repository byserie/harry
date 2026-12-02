"""Audio de los Shorts de terror ("PARTE 1").

Spec:
{
  "id": "h4",
  "hook": 2.6,                 # segundos sin voz al inicio (cartel del gancho)
  "question": 3.6,             # segundos finales con la pregunta SÍ/NO
  "scenes": [{"id": "...", "text": "... (pausa) ..."}]
}
- "(pausa)" dentro del texto = 1,1 s de silencio real en la voz.
- La música se corta 1 s antes de la ÚLTIMA "(pausa)" y vuelve suave en la pregunta.
Salida: public/audio/<id>.wav y src/data/<id>.audio.json
Uso: python3 scripts/horror_audio.py specs/terror/h4.json
"""
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import audio as A  # noqa: E402

FPS = 30
LEAD, TAIL, OVERLAP = 0.25, 0.35, 6
PAUSE = 1.1


def drone(dur, seed=3):
    """Ambiente de terror original: zumbido grave desafinado + viento + golpes graves lentos."""
    r = np.random.default_rng(seed)
    n = int(dur * A.SR)
    t = np.arange(n) / A.SR
    lfo = 0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t)
    d = (np.sin(2 * np.pi * 55 * t) + 0.8 * np.sin(2 * np.pi * 58.3 * t) + 0.35 * np.sin(2 * np.pi * 110.7 * t)) * lfo
    wind = A.lp(A.noise(n), 500) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * t + 1.3))
    high = np.sin(2 * np.pi * 1863 * t) * 0.04 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.05 * t))
    out = 0.5 * d + 0.9 * wind / (np.max(np.abs(wind)) + 1e-9) + high
    # golpe grave cada 6-9 s
    k = 3.0
    while k < dur - 1:
        hit = A.sfx_boom() * 0.5
        A.place(out, A.lp(hit, 180), k)
        k += r.uniform(6, 9)
    return out / (np.max(np.abs(out)) + 1e-9)


def whisper(text):
    """Voz del gancho: otra voz (ef_dora), pausada e íntima, con un poco de aire y eco corto. Tiene que entenderse."""
    from scipy.signal import fftconvolve, resample_poly
    old = (A.ENGINE, A.SPEED)
    A.ENGINE, A.SPEED = "kokoro:ef_dora", 0.88
    try:
        x = A.tts(text, 0)
    finally:
        A.ENGINE, A.SPEED = old
    y = resample_poly(x, 21, 20).astype(np.float32)  # apenas más grave
    win = int(0.015 * A.SR)
    env = np.convolve(np.abs(y), np.ones(win) / win, mode="same")
    breath = A.bp(A.noise(len(y)), 2500, 7000) * env * 0.5
    dry = y * 0.9 + breath * 0.35
    n = int(0.45 * A.SR)
    ir = A.noise(n) * np.exp(-np.arange(n) / A.SR / 0.09)
    wet = fftconvolve(dry, ir)[: len(dry) + n // 2]
    wet = wet / (np.max(np.abs(wet)) + 1e-9) * np.max(np.abs(dry))
    out = np.zeros(len(wet), dtype=np.float32)
    out[: len(dry)] += dry
    out += 0.18 * wet
    return out / (np.max(np.abs(out)) + 1e-9) * 0.9


VOICES = {"m": ("kokoro:em_santa", 1.0, None), "f": ("kokoro:ef_dora", 1.0, None), "k": ("kokoro:ef_dora", 1.05, (20, 23)), "v": ("kokoro:em_alex", 0.95, (25, 23))}


def tts_voice(text, idx, who):
    """Diálogo con otra voz: m = hombre, f = mujer, k = niño (más agudo), v = señor grave."""
    from scipy.signal import resample_poly
    eng, spd, rs = VOICES[who]
    old = (A.ENGINE, A.SPEED)
    A.ENGINE, A.SPEED = eng, spd
    try:
        x = A.tts(text, idx)
    finally:
        A.ENGINE, A.SPEED = old
    if rs:
        x = resample_poly(x, *rs).astype(np.float32)
    return x


def tts_mixed(text, idx):
    """Texto con diálogos marcados [[m: ...]], [[f: ...]], [[k: ...]], [[v: ...]] → una sola pista."""
    import re
    parts = re.split(r"(\[\[[mfkv]:.*?\]\])", text)
    sigs, words, t = [], [], 0.0
    for p in parts:
        p = p.strip()
        if not p:
            continue
        m = re.match(r"\[\[([mfkv]):\s*(.*?)\]\]$", p)
        if m:
            s = tts_voice(m.group(2), idx, m.group(1))
            txt = m.group(2)
        else:
            s = A.tts(p, idx)
            txt = p
        words += A.word_times(txt, s, t)
        sigs.append(s)
        t += len(s) / A.SR
        gap = np.zeros(int(0.12 * A.SR), dtype=np.float32)
        sigs.append(gap)
        t += 0.12
    return np.concatenate(sigs), words


def tts_pausa(text, idx):
    parts = [p.strip() for p in text.split("(pausa)")]
    sigs, words, t = [], [], 0.0
    for i, p in enumerate(parts):
        if p:
            s, ww = tts_mixed(p, idx)
            words += [{**x, "start": round(x["start"] + t, 3), "end": round(x["end"] + t, 3)} for x in ww]
            sigs.append(s)
            t += len(s) / A.SR
        if i < len(parts) - 1:
            gap = np.zeros(int(PAUSE * A.SR), dtype=np.float32)
            sigs.append(gap)
            words.append({"pause": round(t, 3)})
            t += PAUSE
    return np.concatenate(sigs), words


def main(path):
    spec = json.loads(Path(path).read_text())
    cid = spec["id"]
    hook = float(spec.get("hook", 2.6))
    style = spec.get("hookStyle", "whisper")
    if not spec.get("hookVoice"):
        hv = None
    elif style == "whisper":
        hv = whisper(spec["hookVoice"])
    elif style == "narr":
        old = A.SPEED
        A.SPEED = 0.92  # narrador dramático, más pausado
        try:
            hv = A.tts(spec["hookVoice"], 0)
        finally:
            A.SPEED = old
    else:
        hv = tts_voice(spec["hookVoice"], 0, style)
    if hv is not None:
        hook = max(hook, 0.35 + len(hv) / A.SR + 0.35)
    question = float(spec.get("question", 3.6))
    jump = float(spec.get("jumpDur", 1.3)) if spec.get("jump") else 0.0
    scenes, words_all, lines = [], [], []
    frame = int(round((hook + jump) * FPS))
    cut_at = None
    for i, s in enumerate(spec["scenes"]):
        sig, wds = tts_pausa(s["text"], i)
        vd = len(sig) / A.SR
        d = LEAD + vd + TAIL
        df = int(round(d * FPS))
        vfrom = frame + int(round(LEAD * FPS))
        st = vfrom / FPS
        for w in wds:
            if "pause" in w:
                cut_at = st + w["pause"] - 1.0  # silencio 1 s antes del susto
            else:
                words_all.append({**w, "start": round(w["start"] + st, 3), "end": round(w["end"] + st, 3)})
        scenes.append({"id": s["id"], "from": frame, "dur": df, "voiceFrom": vfrom, "voiceDur": round(vd, 3)})
        lines.append((st, sig))
        frame += df - OVERLAP
    frame += OVERLAP
    q_from = frame
    total = frame + int(round(question * FPS))
    dur = total / FPS
    n = int(dur * A.SR) + A.SR
    voice = np.zeros(n)
    mask = np.zeros(n)
    if hv is not None:
        A.place(voice, hv, 0.35)
    for st, sig in lines:
        A.place(voice, sig, st)
        mask[int(st * A.SR): int(st * A.SR) + len(sig)] = 1
    mus = drone(dur + 1)
    m = min(len(voice), len(mus))
    duck = A.smooth_gate(mask[:m])
    gain = 0.30 * (1 - duck) + 0.13 * duck
    if hv is not None:
        hs = int(0.3 * A.SR)
        he = int((0.35 * A.SR) + len(hv))
        gain[hs:he] = np.minimum(gain[hs:he], 0.08)
    if cut_at is not None:
        a, b = int(cut_at * A.SR), int((q_from / FPS) * A.SR)
        ramp = int(0.08 * A.SR)
        gain[a:a + ramp] *= np.linspace(1, 0, ramp)
        gain[a + ramp:b] = 0
    mix = voice[:m] + mus[:m] * gain
    mix = mix[: int(dur * A.SR)]
    mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.9
    A.write_wav(A.ROOT / "public" / "audio" / f"{cid}.wav", np.stack([mix, mix], 1))
    out = {"fps": FPS, "durationInFrames": total, "hookFrames": int(round(hook * FPS)), "jumpFrames": int(round(jump * FPS)), "jump": spec.get("jump"), "questionFrom": q_from, "cutAt": cut_at, "scenes": scenes, "words": words_all}
    (A.ROOT / "src" / "data" / f"{cid}.audio.json").write_text(json.dumps(out, ensure_ascii=False))
    print(f"{cid}: {dur:.1f}s  (corte de música en {cut_at and round(cut_at, 1)}s)")
    for sc in scenes:
        print(f"  {sc['id']:6s} {sc['from']/FPS:6.2f}s  dur {sc['dur']/FPS:5.2f}s")


if __name__ == "__main__":
    main(sys.argv[1])
