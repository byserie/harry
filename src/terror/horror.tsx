import React from "react";
import { AbsoluteFill, Easing, Freeze, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Scene } from "../engine/Scene";
import { SceneSpec } from "../engine/types";
import { CaptionsDyn } from "../lib/CaptionsDyn";
import { Word } from "../lib/Captions";
import { FONT } from "../lib/font";
import { kf } from "../lib/pose";
import { Gallina } from "../brote/sets";

export type HorrorAudio = { fps: number; durationInFrames: number; hookFrames: number; jumpFrames?: number; jump?: string; questionFrom: number; cutAt: number | null; scenes: { id: string; from: number; dur: number }[]; words: Word[] };
export type HorrorDef = {
  id: string;
  audio: HorrorAudio;
  scenes: Record<string, SceneSpec>;
  hook: string;
  /** escena que se ve detrás del gancho y en qué segundo de ella */
  hookScene: string;
  hookAt: number;
  hookSfx?: string;
  question: string;
  part?: string;
  /** escenas sin subtítulos (cuando el texto ya está en pantalla para leer) */
  noCaptions?: string[];
  cta?: string;
  /** votación A/B en la tarjeta final */
  vote?: [string, string];
  /** cámara dinámica: golpes de zoom, encuadres que cambian, acercamiento lento y líneas de acción */
  dyn?: boolean;
  /** dónde se esconde Clotilde */
  clotilde?: { x: number; y: number };
};

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #0a0a10`, paintOrder: "stroke fill" as const });
export const pop = (t: number, at: number) => kf(t, [at, at + 0.22], [0, 1], Easing.out(Easing.back(2)));

/** Grano de película + viñeta + parpadeo de luz. */
export const HorrorLook: React.FC = () => {
  const f = useCurrentFrame();
  const flick = random(`fl${Math.floor(f / 2)}`) < 0.04 ? 0.25 : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,8,0.85) 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.12, mixBlendMode: "overlay" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 30} />
        </filter>
        <rect width={1080} height={1920} filter="url(#grain)" />
      </svg>
      <AbsoluteFill style={{ background: "#000", opacity: flick }} />
    </AbsoluteFill>
  );
};

/** Hora en pantalla (arriba a la derecha), estilo reloj digital rojo. */
export const Clock: React.FC<{ t: number; t0: number; t1: number; text: string }> = ({ t, t0, t1, text }) => {
  const k = kf(t, [t0, t0 + 0.2, t1 - 0.2, t1], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", right: 40, top: 170, opacity: k, fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 64, color: "#ff2a2a", background: "rgba(0,0,0,0.75)", border: "4px solid #ff2a2a", borderRadius: 14, padding: "4px 18px", textShadow: "0 0 18px #ff2a2a", letterSpacing: 3 }}>
      {text}
    </div>
  );
};

/** Texto grande de susto. */
export const Scare: React.FC<{ t: number; t0: number; t1: number; text: string; color?: string; size?: number; top?: number }> = ({ t, t0, t1, text, color = "#ff3a3a", size = 110, top = 300 }) => {
  const k = kf(t, [t0, t0 + 0.15, t1 - 0.2, t1], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: top, pointerEvents: "none" }}>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: size, color, ...stroke(14), opacity: k, scale: String(0.8 + 0.2 * k), textAlign: "center", lineHeight: 1.02, padding: "0 40px", whiteSpace: "pre-line", filter: `drop-shadow(0 0 24px ${color})` }}>{text}</div>
    </AbsoluteFill>
  );
};

const HookCard: React.FC<{ text: string }> = ({ text }) => {
  const t = useCurrentFrame() / 30;
  const all = text.split(" ");
  let cut = all.findIndex((w) => w.endsWith("…"));
  if (cut < 0 || cut === all.length - 1) cut = Math.ceil(all.length / 2) - 1;
  const lines = [all.slice(0, cut + 1).join(" "), all.slice(cut + 1).join(" ")];
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.max(54, Math.min(100, Math.floor(1900 / longest)));
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 260 }}>
      <div style={{ scale: String(pop(t, 0)), width: 1020, padding: "24px 20px", borderRadius: 30, background: "rgba(8,8,14,0.88)", border: "7px solid #ff2a2a", boxShadow: "0 0 50px rgba(255,30,30,0.45)", textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.06, color: "#fff", rotate: "-1.5deg" }}>
        {lines.map((l, i) => (
          <div key={i} style={{ whiteSpace: "nowrap" }}>
            {l.split(" ").map((wd, j) => (
              <span key={j} style={{ color: wd.replace(/[^A-ZÁÉÍÓÚÑ]/g, "").length >= 3 ? "#ff3a3a" : "#fff", marginRight: 14 }}>{wd}</span>
            ))}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Corte "3 DÍAS ANTES": pantalla negra con el texto que se escribe. */
const JumpCard: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const n = Math.min(text.length, Math.floor(f / 0.9));
  return (
    <AbsoluteFill style={{ background: "#050508", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 96, color: "#fff", letterSpacing: 6, textShadow: "0 0 20px rgba(255,255,255,0.5)" }}>
        {text.slice(0, n)}
        <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0 }}>▌</span>
      </div>
    </AbsoluteFill>
  );
};

const PartBadge: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 36, top: 60, background: "#c8102e", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 50, padding: "8px 26px", borderRadius: 20, border: "5px solid #0a0a10", rotate: "-3deg", boxShadow: "0 8px 0 rgba(0,0,0,0.45)" }}>{text}</div>
);

const QuestionCard: React.FC<{ text: string; cta?: string; vote?: [string, string] }> = ({ text, cta, vote }) => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 420, fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ scale: String(pop(t, 0)), width: 980, padding: "28px 30px", borderRadius: 34, background: "rgba(8,8,14,0.9)", border: "7px solid #ffe14d", fontSize: 84, lineHeight: 1.05, color: "#ffe14d", rotate: "-2deg" }}>{text}</div>
      <div style={{ marginTop: 40, display: text.includes("SÍ o NO") ? "flex" : "none", gap: 40, scale: String(pop(t, 0.4)) }}>
        <div style={{ fontSize: 90, color: "#fff", background: "#1faa4a", border: "7px solid #0a0a10", borderRadius: 26, padding: "6px 44px" }}>SÍ</div>
        <div style={{ fontSize: 90, color: "#fff", background: "#c8102e", border: "7px solid #0a0a10", borderRadius: 26, padding: "6px 44px" }}>NO</div>
      </div>
      {vote ? (
        <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 26, width: 940 }}>
          {vote.map((v, i) => (
            <div key={i} style={{ scale: String(pop(t, 0.35 + i * 0.25)), display: "flex", alignItems: "center", gap: 22, fontSize: 60, lineHeight: 1.05, color: "#fff", background: i ? "#c8102e" : "#1f6ad8", border: "7px solid #0a0a10", borderRadius: 28, padding: "14px 28px", textAlign: "left", rotate: i ? "1.5deg" : "-1.5deg" }}>
              <span style={{ fontSize: 96, color: "#ffe14d", ...stroke(10) }}>{i ? "B" : "A"}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
      ) : null}
      <div style={{ marginTop: 60, scale: String(pop(t, 1.0)), fontSize: 62, color: "#0a0a10", background: "#fff", border: "7px solid #0a0a10", borderRadius: 30, padding: "14px 36px" }}>{cta ?? "Sígueme para la Parte 2 👆"}</div>
    </AbsoluteFill>
  );
};

/** Acercamiento lento con paneo alterno durante toda la escena (efecto "Ken Burns"). */
const Push: React.FC<{ i: number; dur: number; children: React.ReactNode }> = ({ i, dur, children }) => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / Math.max(1, dur));
  const dir = i % 2 ? 1 : -1;
  return <AbsoluteFill style={{ scale: String(1.02 + 0.09 * k), translate: `${dir * (k - 0.5) * 50}px ${(k - 0.5) * -24}px` }}>{children}</AbsoluteFill>;
};

const QFreeze: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ scale: String(1.04 + f * 0.0012), filter: "brightness(0.45) saturate(0.6)" }}>{children}</AbsoluteFill>;
};

export const HorrorShort: React.FC<{ def: HorrorDef; noBadge?: boolean }> = ({ def, noBadge = false }) => {
  const a = def.audio;
  const last = a.scenes[a.scenes.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter: "saturate(0.75) contrast(1.12) brightness(0.92) hue-rotate(-6deg)" }}>
        {/* gancho: escena más inquietante, ya en movimiento */}
        <Sequence durationInFrames={a.hookFrames}>
          <Sequence from={-Math.round(def.hookAt * 30)}>
            <Scene spec={{ ...def.scenes[def.hookScene], overlay: undefined }} first noSfx />
          </Sequence>
          <HookCard text={def.hook} />
          {def.hookSfx ? <Audio src={staticFile(`sfx/${def.hookSfx}.wav`)} volume={0.6} /> : null}
        </Sequence>
        {a.jumpFrames && a.jump ? (
          <Sequence from={a.hookFrames} durationInFrames={a.jumpFrames}>
            <JumpCard text={a.jump} />
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
            <Audio src={staticFile("sfx/typing.wav")} volume={0.5} />
          </Sequence>
        ) : null}
        {a.scenes.map((s, i) => (
          <Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={s.id}>
            {def.dyn ? (
              <Push i={i} dur={s.dur}>
                <Scene spec={{ ...def.scenes[s.id], quiet: true }} first={i === 0} dyn />
              </Push>
            ) : (
              <Scene spec={{ ...def.scenes[s.id], quiet: true }} first={i === 0} />
            )}
          </Sequence>
        ))}
        <Sequence from={a.questionFrom}>
          <QFreeze>
            <Freeze frame={last.dur - 2}>
              <Scene spec={{ ...def.scenes[last.id], overlay: undefined }} noSfx />
            </Freeze>
          </QFreeze>
          <QuestionCard text={def.question} cta={def.cta} vote={def.vote} />
          <Audio src={staticFile("sfx/heartbeat.wav")} volume={0.5} />
        </Sequence>
      </AbsoluteFill>
      {/* Clotilde: aparece escondida en todos los videos */}
      <Sequence from={Math.round(a.durationInFrames * 0.42)} durationInFrames={75} layout="none">
        <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.9 }}>
          <Gallina x={def.clotilde?.x ?? 70} y={def.clotilde?.y ?? 1450} t={0} s={0.55} look={1} />
        </AbsoluteFill>
      </Sequence>
      <HorrorLook />
      <CaptionsDyn words={a.words.filter((w) => !(def.noCaptions ?? []).some((id) => { const s = a.scenes.find((x) => x.id === id)!; return w.start * 30 >= s.from && w.start * 30 < s.from + s.dur; }))} />
      {noBadge ? null : <PartBadge text={def.part ?? "PARTE 1"} />}
      <Audio src={staticFile(`audio/${def.id}.wav`)} />
    </AbsoluteFill>
  );
};
