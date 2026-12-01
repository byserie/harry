import React from "react";
import { AbsoluteFill, Easing, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CaptionsDyn } from "../lib/CaptionsDyn";
import { AudioData } from "../engine/Part";
import { FONT } from "../lib/font";
import { kf, POSES } from "../lib/pose";
import { Figure } from "../characters/Figure";
import data from "../data/reto10k.audio.json";

const audio = data as AudioData;
const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #121220`, paintOrder: "stroke fill" as const });
const sc = (id: string) => audio.scenes.find((s) => s.id === id)!;
const pop = (t: number, at: number) => kf(t, [at, at + 0.22], [0, 1], Easing.out(Easing.back(2.6)));
const slam = (t: number, at: number) => kf(t, [at, at + 0.12], [2.4, 1], Easing.out(Easing.cubic));
const w = (sid: string, word: string) => {
  const s = sc(sid);
  const st = s.from / 30;
  const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  const hit = audio.words.find((x) => x.start >= st - 0.01 && x.start < (s.from + s.dur) / 30 && norm(x.text).startsWith(norm(word)));
  return hit ? hit.start - st : 0;
};

/** Fondo con colores que cambian por escena, rayos, latido al ritmo, partículas y confeti. */
const Bg: React.FC<{ c1: string; c2: string }> = ({ c1, c2 }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const beat = 1 + 0.04 * Math.max(0, Math.cos(t * Math.PI * 4)) ** 6; // ~120 bpm
  const punch = kf(t, [0, 0.12, 0.4], [1.25, 1, 1], Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${c1} 0%, ${c2} 55%, #06030a 95%)`, scale: String(punch * beat) }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, mixBlendMode: "screen" }}>
        <g transform={`rotate(${f * 1.2} 540 820)`}>
          {Array.from({ length: 18 }).map((_, i) => {
            const a = (i / 18) * Math.PI * 2;
            return <path key={i} d={`M 540 820 L ${540 + Math.cos(a) * 2300} ${820 + Math.sin(a) * 2300} L ${540 + Math.cos(a + 0.09) * 2300} ${820 + Math.sin(a + 0.09) * 2300} Z`} fill="#ffffff" opacity={0.13} />;
          })}
        </g>
      </svg>
      {Array.from({ length: 40 }).map((_, i) => {
        const cols = ["#ffe14d", "#25f4ee", "#ff3b5c", "#7dff4a", "#ffffff", "#c86bff"];
        const sp = 0.25 + (i % 7) * 0.05;
        const y = ((t * sp + i * 0.071) % 1) * 2100 - 100;
        const x = (i * 197) % 1080 + Math.sin(t * 3 + i) * 40;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 18, height: 30, background: cols[i % cols.length], borderRadius: 4, rotate: `${t * 400 + i * 40}deg`, opacity: 0.85 }} />;
      })}
      {Array.from({ length: 10 }).map((_, i) => {
        const ems = ["🔥", "💬", "⭐", "🎬", "❤️", "📺", "🤯", "😱"];
        const y = 1960 - (((t * (0.18 + (i % 4) * 0.04) + i * 0.17) % 1) * 2200);
        const x = 40 + ((i * 263) % 980) + Math.sin(t * 2 + i) * 30;
        return <div key={`e${i}`} style={{ position: "absolute", left: x, top: y, fontSize: 70 + (i % 3) * 30, opacity: 0.7, rotate: `${Math.sin(t * 3 + i) * 25}deg` }}>{ems[i % ems.length]}</div>;
      })}
      <AbsoluteFill style={{ background: "#fff", opacity: kf(t, [0, 0.03, 0.16], [0, 0.7, 0]) }} />
    </AbsoluteFill>
  );
};

const Shake: React.FC<{ at: number[]; children: React.ReactNode }> = ({ at, children }) => {
  const t = useCurrentFrame() / 30;
  const k = Math.max(0, ...at.map((a) => kf(t, [a, a + 0.04, a + 0.32], [0, 1, 0])));
  return <AbsoluteFill style={{ translate: `${Math.sin(t * 95) * 18 * k}px ${Math.cos(t * 81) * 12 * k}px`, rotate: `${Math.sin(t * 60) * 2 * k}deg` }}>{children}</AbsoluteFill>;
};

const Counter: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const n = Math.round(kf(t, [0, 1.7], [8235, 10000], Easing.out(Easing.cubic)));
  const done = n >= 10000;
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ marginTop: 380, fontSize: 110, color: "#fff", ...stroke(16), rotate: "-4deg", scale: String(pop(t, 0)) }}>SI LLEGAMOS A</div>
      <div style={{ marginTop: 30, fontSize: done ? 360 : 250 + 60 * (t / 1.7), color: "#25f4ee", lineHeight: 1, ...stroke(28), scale: String(done ? slam(t, 1.7) * (1 + 0.05 * Math.sin(t * 16)) : 1), filter: "drop-shadow(0 0 40px rgba(37,244,238,0.9))" }}>
        {done ? "10K" : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
      </div>
      <div style={{ marginTop: 10, fontSize: 64, color: "#fff", background: "#121220", border: "8px solid #25f4ee", borderRadius: 28, padding: "6px 34px", scale: String(pop(t, 0.15)) }}>SEGUIDORES 🙌</div>
    </AbsoluteFill>
  );
};

const Prize: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const a = w("r2", "animada"), b = w("r2", "temporadas");
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ marginTop: 340, fontSize: 92, color: "#fff", ...stroke(14), scale: String(pop(t, 0)) }}>TU HISTORIA SE VUELVE</div>
      <div style={{ marginTop: 10, fontSize: 160, color: "#7dff4a", lineHeight: 0.95, ...stroke(24), scale: String(slam(t, 0.5)), rotate: "-4deg", filter: "drop-shadow(0 0 34px rgba(125,255,74,0.9))" }}>SÚPER<br />SERIE 🔥</div>
      <div style={{ marginTop: 40, display: "flex", gap: 22 }}>
        {[["ANIMADA 🎬", a], ["CON TEMPORADAS 📺", b]].map(([s, at], i) => (
          <div key={i} style={{ fontSize: 58, color: "#1b1b2f", background: "#ffe14d", border: "8px solid #121220", borderRadius: 26, padding: "8px 26px", scale: String(slam(t, at as number) * (t > (at as number) ? 1 : 0)), rotate: `${i ? 3 : -3}deg`, boxShadow: "0 12px 0 rgba(0,0,0,0.45)" }}>{s}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Words: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const list: [string, string, number][] = [
    ["RARA 🤯", "#ffe14d", w("r3", "rara")],
    ["TURBIA 😱", "#ff3b5c", w("r3", "turbia")],
    ["INCREÍBLE 🤩", "#25f4ee", w("r3", "increible")],
  ];
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ marginTop: 300, fontSize: 90, color: "#fff", ...stroke(14), scale: String(pop(t, 0)) }}>LA MÁS…</div>
      {list.map(([s, c, at], i) => (
        <div key={i} style={{ marginTop: 20, fontSize: 150, color: c, lineHeight: 1, ...stroke(22), scale: String(t > at ? slam(t, at) : 0), rotate: `${[-5, 4, -3][i]}deg`, filter: `drop-shadow(0 0 30px ${c})` }}>{s}</div>
      ))}
    </AbsoluteFill>
  );
};

const Left: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(0 ${(1 - kf(t, [0, 0.3], [0, 1])) * 700})`}>
          <Figure who="guero" x={190} y={1880} scale={2.3} facing={1} pose={POSES.cheer(t * 40)} expression="joy" showName={false} />
          <Figure who="prota" x={540} y={1900} scale={2.6} facing={1} pose={POSES.cheer(t * 40 + 6)} expression="joy" showName={false} />
          <Figure who="vecina" x={890} y={1880} scale={2.3} facing={-1} pose={POSES.cheer(t * 40 + 12)} expression="joy" showName={false} />
        </g>
      </svg>
      <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
        <div style={{ marginTop: 300, fontSize: 96, color: "#fff", ...stroke(16), scale: String(pop(t, 0)) }}>FALTAN MENOS DE</div>
        <div style={{ fontSize: 270, color: "#ffe14d", lineHeight: 1, ...stroke(26), scale: String(slam(t, 0.35) * (1 + 0.04 * Math.sin(t * 18))), rotate: "-4deg", filter: "drop-shadow(0 0 36px rgba(255,225,77,0.9))" }}>2.000 🔥</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Comment: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const gana = w("r5", "gana");
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ marginTop: 300, fontSize: 120, color: "#fff", lineHeight: 1, ...stroke(18), scale: String(slam(t, 0)), rotate: "-3deg" }}>💬 DÉJALA EN LOS</div>
      <div style={{ fontSize: 150, color: "#ffe14d", lineHeight: 1, ...stroke(22), scale: String(slam(t, 0.3)), rotate: "-3deg", filter: "drop-shadow(0 0 30px rgba(255,225,77,0.8))" }}>COMENTARIOS</div>
      <div style={{ marginTop: 40, fontSize: 64, color: "#1b1b2f", background: "#fff", border: "8px solid #121220", borderRadius: 30, padding: "12px 34px", scale: String(t > gana - 0.6 ? slam(t, gana - 0.6) : 0), rotate: "2deg", boxShadow: "0 12px 0 rgba(0,0,0,0.45)" }}>La que tenga más ❤️ <span style={{ color: "#e01a3a" }}>GANA 🏆</span></div>
      <div style={{ position: "absolute", bottom: 160, left: 0, right: 0, fontSize: 200, translate: `0 ${Math.abs(Math.sin(t * 7)) * 50}px` }}>👇👇👇</div>
    </AbsoluteFill>
  );
};

const SCENES: { id: string; C: React.FC; c1: string; c2: string; shakes: (s: string) => number[]; sfx: [number, string, number][] }[] = [
  { id: "r1", C: Counter, c1: "#22c4ff", c2: "#2a1a8a", shakes: () => [1.7], sfx: [[0, "whoosh", 0.6], [1.7, "boom", 0.9], [1.75, "sparkle", 0.6]] },
  { id: "r2", C: Prize, c1: "#7dff4a", c2: "#0a6a3a", shakes: (s) => [0.5, w(s, "animada"), w(s, "temporadas")], sfx: [[0, "whoosh", 0.6], [0.5, "boom", 0.8]] },
  { id: "r3", C: Words, c1: "#ff3b5c", c2: "#6a0a2a", shakes: (s) => [w(s, "rara"), w(s, "turbia"), w(s, "increible")], sfx: [[0, "whoosh", 0.6]] },
  { id: "r4", C: Left, c1: "#ffb03a", c2: "#8a3a0a", shakes: () => [0.35], sfx: [[0, "whoosh", 0.6], [0.35, "boom", 0.8], [0.4, "cheer", 0.6]] },
  { id: "r5", C: Comment, c1: "#c86bff", c2: "#3a0a6a", shakes: () => [0, 0.3], sfx: [[0, "whoosh", 0.6], [0.05, "boom", 0.8], [0.35, "pop", 0.6]] },
];

export const PromoReto: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(({ id, C, c1, c2, shakes, sfx }, i) => {
      const s = sc(id);
      const next = SCENES[i + 1] ? sc(SCENES[i + 1].id) : null;
      const extra: [number, string, number][] = id === "r2" ? [[w(id, "animada"), "pop", 0.6], [w(id, "temporadas"), "pop", 0.6]] : id === "r3" ? [[w(id, "rara"), "boom", 0.6], [w(id, "turbia"), "boom", 0.7], [w(id, "increible"), "boom", 0.8]] : id === "r5" ? [[w(id, "gana") - 0.6, "fanfare", 0.6]] : [];
      return (
        <Sequence key={id} from={s.from} durationInFrames={next ? next.from - s.from : undefined}>
          <Bg c1={c1} c2={c2} />
          <Shake at={shakes(id)}>
            <C />
          </Shake>
          {[...sfx, ...extra].map(([at, f, v], j) => (
            <Sequence key={j} from={Math.max(0, Math.round(at * 30))} layout="none">
              <Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
            </Sequence>
          ))}
        </Sequence>
      );
    })}
    <CaptionsDyn words={audio.words} />
    <Audio src={staticFile("audio/reto10k.wav")} />
  </AbsoluteFill>
);
export const retoFrames = audio.durationInFrames;
