import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CaptionsDyn } from "../lib/CaptionsDyn";
import { AudioData } from "../engine/Part";
import { FONT } from "../lib/font";
import { kf, POSES } from "../lib/pose";
import { Figure } from "../characters/Figure";
import { Garage } from "./world3";
import data from "../data/reto10k.audio.json";

const audio = data as AudioData;
const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #121220`, paintOrder: "stroke fill" as const });
const sc = (id: string) => audio.scenes.find((s) => s.id === id)!;
const pop = (t: number, at: number) => kf(t, [at, at + 0.25], [0, 1], Easing.out(Easing.back(2.2)));

const Rays: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #ff3b3b 0%, #8a0f1f 50%, #12060c 90%)" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.28, filter: "blur(4px)" }}>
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

/** Escena 1: contador 8.235 → 10K desde el primer cuadro. */
const Counter: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const n = Math.round(kf(t, [0, 2.4], [8235, 10000], Easing.out(Easing.cubic)));
  const done = n >= 10000;
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ marginTop: 300, fontSize: 104, color: "#fff", ...stroke(16), rotate: "-3deg" }}>SI LLEGAMOS A 10K…</div>
      <div style={{ marginTop: 60, fontSize: done ? 330 : 260, color: "#25f4ee", lineHeight: 1, ...stroke(26), scale: String(done ? 1 + 0.06 * Math.sin(t * 14) : 1), filter: "drop-shadow(0 0 30px rgba(37,244,238,0.7))" }}>
        {done ? "10K" : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
      </div>
      <div style={{ marginTop: 10, fontSize: 60, color: "#fff", background: "#121220", border: "7px solid #fff", borderRadius: 26, padding: "6px 30px" }}>SEGUIDORES</div>
    </AbsoluteFill>
  );
};

const Prize: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ marginTop: 300, fontSize: 140, color: "#7dff4a", lineHeight: 0.95, ...stroke(22), scale: String(pop(t, 0)), rotate: "-3deg", filter: "drop-shadow(0 0 24px rgba(125,255,74,0.7))" }}>HAGO UNA<br />SÚPER SERIE 🔥</div>
      <div style={{ marginTop: 50, display: "flex", gap: 20 }}>
        {["ANIMADA 🎬", "CON TEMPORADAS 📺"].map((s, i) => (
          <div key={i} style={{ fontSize: 54, color: "#1b1b2f", background: "#ffe14d", border: "7px solid #121220", borderRadius: 24, padding: "8px 26px", scale: String(pop(t, 2.6 + i * 0.9)), rotate: `${i ? 2 : -2}deg`, boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>{s}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Escena 3: la prueba — el viral del carro + "1,4 MILLONES". */
const Proof: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const views = kf(t, [1.4, 1.8], [0, 1], Easing.out(Easing.back(2)));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile("video/t1.mp4")} startFrom={133 * 30} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: `brightness(${1 - views * 0.55}) blur(${views * 4}px)` }} />
      <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
        <div style={{ marginTop: 260, fontSize: 110, color: "#ffe14d", ...stroke(18), scale: String(pop(t, 0.1)), rotate: "-3deg" }}>Como esta 👇</div>
        <div style={{ marginTop: 120, scale: String(views), opacity: views }}>
          <div style={{ fontSize: 210, color: "#fff", lineHeight: 0.95, ...stroke(24) }}>1,4</div>
          <div style={{ fontSize: 120, color: "#ff3b5c", lineHeight: 0.95, ...stroke(20) }}>MILLONES</div>
          <div style={{ marginTop: 10, display: "inline-block", fontSize: 58, color: "#fff", background: "#121220", border: "7px solid #fff", borderRadius: 24, padding: "6px 28px" }}>de vistas ▶</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Join: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ marginTop: 280, fontSize: 108, color: "#fff", lineHeight: 1, ...stroke(18), scale: String(pop(t, 0)), rotate: "-2deg" }}>💬 COMENTA<br />TU HISTORIA<br />AQUÍ 👇</div>
      <div style={{ marginTop: 50, fontSize: 60, color: "#1b1b2f", background: "#ffe14d", border: "8px solid #121220", borderRadius: 28, padding: "10px 34px", scale: String(pop(t, 3.6)), rotate: "2deg", boxShadow: "0 12px 0 rgba(0,0,0,0.45)" }}>La que tenga más likes, GANA 🏆</div>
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
      <AbsoluteFill style={{ alignItems: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
        <div style={{ marginTop: 300, fontSize: 92, color: "#fff", ...stroke(16), scale: String(pop(t, 0)) }}>FALTAN MENOS DE</div>
        <div style={{ fontSize: 250, color: "#ffe14d", lineHeight: 1, ...stroke(24), scale: String(pop(t, 0.3)), rotate: "-3deg", filter: "drop-shadow(0 0 26px rgba(255,225,77,0.7))" }}>2.000 🔥</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PromoReto: React.FC = () => {
  const r = ["r1", "r2", "r3", "r4", "r5"].map(sc);
  const Comp = [Counter, Prize, Proof, Join, Outro];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {r.map((s, i) => {
        const C = Comp[i];
        const next = r[i + 1];
        return (
          <Sequence key={s.id} from={s.from} durationInFrames={next ? next.from - s.from : undefined}>
            {i === 2 ? null : <Rays />}
            <C />
          </Sequence>
        );
      })}
      <CaptionsDyn words={audio.words} />
      <Audio src={staticFile("audio/reto10k.wav")} />
    </AbsoluteFill>
  );
};
export const retoFrames = audio.durationInFrames;
