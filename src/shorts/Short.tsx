import React from "react";
import { AbsoluteFill, Easing, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { Scene } from "../engine/Scene";
import { AudioData } from "../engine/Part";
import { PartSpec } from "../engine/types";
import { CaptionsDyn, ProgressBar } from "../lib/CaptionsDyn";
import { Word } from "../lib/Captions";
import { FONT } from "../lib/font";
import { kf } from "../lib/pose";

export type ShortDef = {
  id: string;
  film: number;
  scenes: string[];
  teaser: string;
  hook: string;
  label?: string;
  end?: string;
  /** "En el capítulo anterior…": voz propia + escena (y segundo dentro de ella) que se ve detrás. */
  recap?: { text: string; scene: string; at?: number };
  /** Pregunta final con la reacción del personaje. */
  ask?: string;
  /** Duración mínima del Short en segundos (se estira la reacción final). */
  minSec?: number;
};
export type HookAudio = { dur: number; words: Word[] };

const FPS = 30;

export const shortTiming = (def: ShortDef, audio: AudioData, hook: HookAudio, recap?: HookAudio, ask?: HookAudio) => {
  const first = audio.scenes.find((s) => s.id === def.scenes[0])!;
  const last = audio.scenes.find((s) => s.id === def.scenes[def.scenes.length - 1])!;
  const hookFrames = Math.round((hook.dur + 0.7) * FPS);
  const recapFrames = def.recap && recap ? Math.round((recap.dur + 0.5) * FPS) : 0;
  const base = first.from;
  const chunkFrames = last.from + last.dur - base;
  let askFrames = def.ask && ask ? Math.round((ask.dur + 2.2) * FPS) : 0;
  const min = Math.round((def.minSec ?? 0) * FPS);
  const sum = hookFrames + recapFrames + chunkFrames + askFrames;
  if (min > sum) askFrames += min - sum;
  return { hookFrames, recapFrames, base, chunkFrames, askFrames, total: hookFrames + recapFrames + chunkFrames + askFrames };
};

const HookText: React.FC<{ text: string; words: Word[] }> = ({ text, words }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const pop = kf(t, [0, 0.18], [0.5, 1], Easing.out(Easing.back(2.4)));
  // Máximo 2 renglones: se corta en "…" (o a la mitad) y la letra se ajusta al renglón más largo.
  const all = text.split(" ");
  let cut = all.findIndex((w) => w.endsWith("…"));
  if (cut < 0 || cut === all.length - 1) cut = Math.ceil(all.length / 2) - 1;
  const lines = [all.slice(0, cut + 1), all.slice(cut + 1)].filter((l) => l.length);
  const longest = Math.max(...lines.map((l) => l.join(" ").length));
  const size = Math.max(64, Math.min(120, Math.floor(1950 / longest)));
  let idx = 0;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 150 }}>
      <div style={{ scale: String(pop), width: 1020, padding: "26px 24px", borderRadius: 40, background: "rgba(18,18,32,0.85)", border: "8px solid #ffe14d", boxShadow: "0 18px 0 rgba(0,0,0,0.4)", textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.05, rotate: "-2deg" }}>
        {lines.map((l, li) => (
          <div key={li} style={{ whiteSpace: "nowrap" }}>
            {l.map((wd) => {
              const i = idx++;
              const wt = words[i];
              const on = wt ? t >= wt.start - 0.05 : true;
              const caps = wd.replace(/[^A-ZÁÉÍÓÚÑÜ]/g, "").length >= 3;
              return (
                <span key={i} style={{ color: on ? (caps ? "#ff5a5a" : "#ffe14d") : "rgba(255,255,255,0.35)", marginRight: 16, display: "inline-block", scale: on ? "1" : "0.92" }}>
                  {wd}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Cartel fijo "PARTE X/N" arriba a la izquierda. */
const PartBadge: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const k = kf(f / FPS, [0, 0.3], [0, 1], Easing.out(Easing.back(2)));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 40, top: 40, scale: String(k), background: "#e23b3b", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 48, padding: "10px 28px", borderRadius: 24, border: "6px solid #1b1b2f", boxShadow: "0 8px 0 rgba(0,0,0,0.35)", rotate: "-3deg" }}>{text}</div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{ text?: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = kf(t, [0, 0.35], [0, 1], Easing.out(Easing.back(2)));
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 230 }}>
      <div
        style={{
          scale: String(k),
          background: "#ffffff",
          border: "8px solid #1b1b2f",
          borderRadius: 40,
          padding: "26px 40px",
          width: 880,
          textAlign: "center",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 66,
          color: "#1b1b2f",
          boxShadow: "0 16px 0 rgba(0,0,0,0.35)",
        }}
      >
        {text ?? "👉 Mirá la película completa en el canal"}
      </div>
    </AbsoluteFill>
  );
};

const RecapLabel: React.FC = () => {
  const f = useCurrentFrame();
  const k = kf(f / FPS, [0, 0.25], [0, 1], Easing.out(Easing.back(2)));
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 170, pointerEvents: "none" }}>
      <div style={{ scale: String(k), fontFamily: FONT, fontWeight: 700, fontSize: 64, color: "#fff", background: "rgba(18,18,32,0.85)", border: "6px solid #9ad8ff", borderRadius: 30, padding: "12px 34px", rotate: "-2deg" }}>⏪ EN EL CAPÍTULO ANTERIOR…</div>
    </AbsoluteFill>
  );
};

const SlowZoom: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ scale: String(1.06 + f * 0.0012), filter: "brightness(0.7)" }}>{children}</AbsoluteFill>;
};

const AskCard: React.FC<{ text: string; cta?: string }> = ({ text, cta }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = kf(t, [0, 0.3], [0, 1], Easing.out(Easing.back(2)));
  const k2 = kf(t, [1.2, 1.5], [0, 1], Easing.out(Easing.back(2)));
  const size = Math.max(70, Math.min(104, Math.floor(3300 / Math.max(1, text.length))));
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, pointerEvents: "none" }}>
      <div style={{ scale: String(k), width: 960, padding: "30px 40px", borderRadius: 40, background: "rgba(18,18,32,0.85)", border: "8px solid #ffe14d", textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.04, color: "#ffe14d", rotate: "-2deg", boxShadow: "0 18px 0 rgba(0,0,0,0.4)" }}>{text}</div>
      {cta ? (
        <div style={{ marginTop: 40, scale: String(k2), background: "#ffffff", border: "8px solid #1b1b2f", borderRadius: 34, padding: "18px 38px", fontFamily: FONT, fontWeight: 700, fontSize: 60, color: "#1b1b2f", boxShadow: "0 14px 0 rgba(0,0,0,0.35)" }}>{cta}</div>
      ) : null}
    </AbsoluteFill>
  );
};

export const Short: React.FC<{ def: ShortDef; spec: PartSpec; audio: AudioData; audioFile: string; hook: HookAudio; recap?: HookAudio; ask?: HookAudio }> = ({ def, spec, audio, audioFile, hook, recap, ask }) => {
  const { fps } = useVideoConfig();
  const { hookFrames, recapFrames, base, chunkFrames, askFrames, total } = shortTiming(def, audio, hook, recap, ask);
  const lastSc = audio.scenes.find((s) => s.id === def.scenes[def.scenes.length - 1])!;
  const HEAVY = ["boom", "crash", "roar", "fire", "splash", "zap", "thunder"];
  const teaserSc = def.teaser ? audio.scenes.find((s) => s.id === def.teaser)! : null;
  const hit = def.teaser ? (spec.scenes[def.teaser].sfx ?? []).filter((x) => HEAVY.includes(x.s)).sort((a, b) => a.t - b.t)[0] : undefined;
  const teaserLocal = !teaserSc ? 0 : hit ? Math.max(0, Math.round((hit.t - 0.6) * fps)) : Math.round(teaserSc.dur * 0.5);
  const words = audio.words.filter((w) => w.start * fps >= base && w.start * fps < base + chunkFrames).map((w) => ({ ...w, start: w.start - base / fps, end: w.end - base / fps }));
  const subScenes = def.scenes.map((id) => audio.scenes.find((s) => s.id === id)!);
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1b2f" }}>
      {/* 1) Gancho: el momento más fuerte + la pregunta */}
      <Sequence durationInFrames={hookFrames} name="Gancho">
        {def.teaser ? (
          <Sequence from={-teaserLocal} durationInFrames={teaserLocal + hookFrames}>
            <Scene spec={spec.scenes[def.teaser]} first dyn />
          </Sequence>
        ) : (
          // Momento: la escena congelada y oscura detrás de la pregunta; al terminar arranca directo
          <AbsoluteFill style={{ filter: "blur(5px) brightness(0.55) saturate(1.2)", scale: "1.06" }}>
            <Freeze frame={12}>
              <Scene spec={spec.scenes[def.scenes[0]]} first dyn noSfx />
            </Freeze>
          </AbsoluteFill>
        )}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45), rgba(0,0,0,0) 55%)" }} />
        <HookText text={def.hook} words={hook.words} />
        <Audio src={staticFile(`audio/hooks/${def.id}.wav`)} />
        <Sequence durationInFrames={30} layout="none">
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
        </Sequence>
        <Sequence from={hookFrames - 8} layout="none">
          <Audio src={staticFile("sfx/boom.wav")} volume={0.45} />
        </Sequence>
      </Sequence>

      {/* 1b) En el capítulo anterior */}
      {recapFrames > 0 && def.recap ? (
        <Sequence from={hookFrames} durationInFrames={recapFrames} name="Anterior">
          <AbsoluteFill style={{ filter: "saturate(0.6) sepia(0.25) brightness(0.85)" }}>
            <Sequence from={-Math.round((def.recap.at ?? 0) * fps)}>
              <Scene spec={spec.scenes[def.recap.scene]} dyn noSfx />
            </Sequence>
          </AbsoluteFill>
          <RecapLabel />
          {recap ? <CaptionsDyn words={recap.words} /> : null}
          <Audio src={staticFile(`audio/hooks/${def.id}-recap.wav`)} />
          <Audio src={staticFile("audio/bed.wav")} volume={0.22} />
        </Sequence>
      ) : null}

      {/* 2) La historia de esta parte */}
      <Sequence from={hookFrames + recapFrames} durationInFrames={chunkFrames} name="Historia">
        {subScenes.map((sc, i) => (
          <Sequence key={sc.id} from={sc.from - base} durationInFrames={sc.dur} name={sc.id}>
            <Scene spec={spec.scenes[sc.id]} first={i === 0} dyn />
          </Sequence>
        ))}
        <CaptionsDyn words={words} />
        <Audio src={staticFile(audioFile)} trimBefore={base} />
        {askFrames > 0 ? null : (
          <Sequence from={chunkFrames - Math.round(2.8 * fps)} name="Ver completa">
            <EndCard text={def.end} />
          </Sequence>
        )}
      </Sequence>

      {/* 3) Reacción + pregunta final */}
      {askFrames > 0 && def.ask ? (
        <Sequence from={hookFrames + recapFrames + chunkFrames} durationInFrames={askFrames} name="Pregunta">
          <SlowZoom>
            <Freeze frame={lastSc.dur - 2}>
              <Scene spec={{ ...spec.scenes[lastSc.id], overlay: undefined }} dyn noSfx />
            </Freeze>
          </SlowZoom>
          <AskCard text={def.ask} cta={def.end} />
          <Audio src={staticFile(`audio/hooks/${def.id}-ask.wav`)} />
          <Audio src={staticFile("audio/bed.wav")} volume={0.25} trimBefore={600} />
          <Sequence durationInFrames={30} layout="none">
            <Audio src={staticFile("sfx/boom.wav")} volume={0.4} />
          </Sequence>
        </Sequence>
      ) : null}
      <ProgressBar total={total} part={0} />
      {def.label ? <PartBadge text={def.label} /> : null}
    </AbsoluteFill>
  );
};
