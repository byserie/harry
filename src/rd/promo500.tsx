import React from "react";
import { AbsoluteFill, Easing, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Scene } from "../engine/Scene";
import { CaptionsDyn } from "../lib/CaptionsDyn";
import { AudioData } from "../engine/Part";
import { FONT } from "../lib/font";
import { kf } from "../lib/pose";
import { Figure } from "../characters/Figure";
import { POSES } from "../lib/pose";
import { Garage } from "./world3";
import { gu2 } from "./gu2";
import data from "../data/promo500.audio.json";

const audio = data as AudioData;
const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #121220`, paintOrder: "stroke fill" as const });
const sc = (id: string) => audio.scenes.find((s) => s.id === id)!;

const Rays: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #ff3b3b 0%, #8a0f1f 50%, #12060c 90%)" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.3, filter: "blur(4px)" }}>
        <Garage t={f / 30} car tarp={0} trunk={1} glow={1} door={0.3} tarpFloor />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`rotate(${f * 0.4} 540 760)`}>
          {Array.from({ length: 20 }).map((_, i) => {
            const a = (i / 20) * Math.PI * 2;
            return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 2200} ${760 + Math.sin(a) * 2200} L ${540 + Math.cos(a + 0.1) * 2200} ${760 + Math.sin(a + 0.1) * 2200} Z`} fill="#fff" opacity={0.07} />;
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const pop = (t: number, at: number) => kf(t, [at, at + 0.25], [0, 1], Easing.out(Easing.back(2.2)));

const Goals: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const tk = Math.round(kf(t, [0.3, 1.6], [0, 10000]));
  const yt = Math.round(kf(t, [2.4, 3.6], [0, 500]));
  const box = (k: number, n: string, label: string, color: string, top: number) => (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", scale: String(k), opacity: k, fontFamily: FONT, fontWeight: 700 }}>
      <div style={{ fontSize: 230, color, lineHeight: 0.95, ...stroke(24), filter: `drop-shadow(0 0 26px ${color}aa)` }}>{n}</div>
      <div style={{ display: "inline-block", fontSize: 58, color: "#fff", background: "#121220", border: "7px solid #fff", borderRadius: 26, padding: "6px 30px", marginTop: 6 }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 100, color: "#fff", ...stroke(16), scale: String(pop(t, 0)), rotate: "-3deg" }}>SI LLEGAMOS A</div>
      {box(pop(t, 0.2), tk >= 10000 ? "10K" : tk.toLocaleString("es-MX"), "SEGUIDORES EN TIKTOK", "#25f4ee", 270)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 90, color: "#fff", ...stroke(14), opacity: pop(t, 2.1) }}>+</div>
      {box(pop(t, 2.3), String(yt), "▶ SUSCRIPTORES EN YOUTUBE", "#ffe14d", 720)}
    </AbsoluteFill>
  );
};

const Reward: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ fontSize: 130, color: "#7dff4a", lineHeight: 0.95, ...stroke(20), scale: String(pop(t, 0)), rotate: "-3deg", filter: "drop-shadow(0 0 24px rgba(125,255,74,0.7))" }}>HAGO UNA<br />SÚPER SERIE 🔥</div>
      <div style={{ marginTop: 50, fontSize: 60, color: "#1b1b2f", background: "#ffe14d", border: "8px solid #121220", borderRadius: 28, padding: "14px 34px", scale: String(pop(t, 1.2)), rotate: "2deg", boxShadow: "0 12px 0 rgba(0,0,0,0.45)" }}>
        con el comentario con más likes<br />de mi video anclado 📌
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(0 ${(1 - kf(t, [0, 0.4], [0, 1])) * 600})`}>
          <Figure who="guero" x={190} y={1880} scale={2.3} facing={1} pose={POSES.cheer(t * 30)} expression="joy" showName={false} />
          <Figure who="prota" x={540} y={1900} scale={2.6} facing={1} pose={POSES.cheer(t * 30 + 6)} expression="joy" showName={false} />
          <Figure who="vecina" x={890} y={1880} scale={2.3} facing={-1} pose={POSES.cheer(t * 30 + 12)} expression="joy" showName={false} />
        </g>
      </svg>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, fontFamily: FONT, fontWeight: 700 }}>
        {["💬 COMENTA TU HISTORIA", "❤️ DALE LIKE A LA MEJOR", "🔔 SUSCRÍBETE"].map((s, i) => (
          <div key={i} style={{ margin: 18, fontSize: 76, color: i === 2 ? "#fff" : "#1b1b2f", background: i === 2 ? "#ff0033" : "#fff", border: "8px solid #121220", borderRadius: 30, padding: "10px 36px", scale: String(pop(t, 0.2 + i * 0.7)), rotate: `${i % 2 ? 2 : -2}deg`, boxShadow: "0 12px 0 rgba(0,0,0,0.45)" }}>
            {s}
          </div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Hook: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 220, fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ fontSize: 110, color: "#fff", lineHeight: 0.95, ...stroke(16), scale: String(pop(t, 0)), rotate: "-3deg" }}>¿SABÍAS QUE…</div>
      <div style={{ marginTop: 30, fontSize: 120, color: "#ffe14d", lineHeight: 0.95, ...stroke(18), scale: String(pop(t, 0.7)), rotate: "-3deg" }}>TU HISTORIA<br />PUEDE SER<br />UNA SERIE? 🎬</div>
    </AbsoluteFill>
  );
};

export const Promo500: React.FC = () => {
  const q1 = sc("q1"), q2 = sc("q2"), q3 = sc("q3"), q4 = sc("q4");
  const off = Math.round(4 * 30);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence from={q1.from} durationInFrames={q1.dur}>
        <Sequence from={-off}>
          <Scene spec={gu2.scenes.mapa1} dyn noSfx />
        </Sequence>
        <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />
        <Hook />
      </Sequence>
      <Sequence from={q2.from} durationInFrames={q2.dur}>
        <Rays />
        <Goals />
      </Sequence>
      <Sequence from={q3.from} durationInFrames={q3.dur}>
        <Rays />
        <Reward />
      </Sequence>
      <Sequence from={q4.from}>
        <Rays />
        <Outro />
      </Sequence>
      <CaptionsDyn words={audio.words} />
      <Audio src={staticFile("audio/promo500.wav")} />
    </AbsoluteFill>
  );
};
export const promo500Frames = audio.durationInFrames;
