import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { FONT } from "../lib/font";
import { INK } from "./art";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (t: number) => Easing.out(Easing.cubic)(clamp(t));
export const pop = (t: number) => (t <= 0 ? 0 : t >= 0.5 ? 1 : interpolate(t, [0, 0.3, 0.5], [0, 1.12, 1]));

export const fmtTime = (v: number) => {
  const m = Math.floor(v / 60);
  const s = Math.floor(v % 60);
  const d = Math.floor((v * 10) % 10);
  return `${m}:${String(s).padStart(2, "0")}.${d}`;
};

export type TimerState = {
  value: number;
  label?: string;
  speed?: string;
  dead?: boolean;
  mystery?: boolean;
  show: number;
  color: string;
};

const Digits: React.FC<{ text: string; size: number; color: string }> = ({ text, size, color }) => (
  <div style={{ display: "flex", fontFamily: FONT, fontWeight: 700, fontSize: size, color, lineHeight: 1 }}>
    {text.split("").map((c, i) => (
      <span key={i} style={{ width: c === ":" || c === "." ? size * 0.28 : size * 0.6, textAlign: "center" }}>
        {c}
      </span>
    ))}
  </div>
);

export const Timer: React.FC<{ st: TimerState; x: number; y: number; scale?: number; t: number }> = ({ st, x, y, scale = 1, t }) => {
  if (st.show <= 0) return null;
  const red = st.dead || st.mystery;
  const blink = st.mystery ? (Math.sin(t * 12) > 0 ? 1 : 0.4) : 1;
  const col = red ? "#ff4d4d" : "#ffffff";
  const text = st.mystery ? "?:??.?" : fmtTime(st.value);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale * (0.6 + 0.4 * st.show)})`,
        opacity: st.show,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          background: "rgba(16,18,40,0.88)",
          border: `6px solid ${red ? "#ff4d4d" : st.color}`,
          borderRadius: 28,
          padding: "10px 26px 10px 16px",
          boxShadow: `0 8px 0 rgba(0,0,0,0.35), 0 0 30px ${red ? "#ff4d4d88" : st.color + "55"}`,
        }}
      >
        <svg width={62} height={62} viewBox="-34 -40 68 74">
          <rect x={-8} y={-38} width={16} height={10} rx={3} fill="#e8463c" stroke={INK} strokeWidth={3} />
          <circle r={28} fill="#d9e1ea" stroke={INK} strokeWidth={4} />
          <circle r={21} fill={red ? "#ffdede" : "#fff"} />
          <line x1={0} y1={0} x2={Math.sin(st.value * 6.283) * 16} y2={-Math.cos(st.value * 6.283) * 16} stroke="#e8463c" strokeWidth={4} strokeLinecap="round" />
        </svg>
        <div style={{ opacity: blink }}>
          <Digits text={text} size={64} color={col} />
        </div>
        {st.dead && !st.mystery && (
          <svg width={50} height={50} viewBox="-25 -25 50 50">
            <circle cy={-4} r={17} fill="#fff" stroke={INK} strokeWidth={3} />
            <rect x={-9} y={8} width={18} height={10} rx={2} fill="#fff" stroke={INK} strokeWidth={3} />
            <circle cx={-6} cy={-5} r={5} fill={INK} />
            <circle cx={6} cy={-5} r={5} fill={INK} />
          </svg>
        )}
      </div>
      {(st.label || st.speed) && (
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 30,
            letterSpacing: 2,
            color: INK,
            background: st.label ? (st.dead ? "#ff4d4d" : "#ffd34d") : "#ffffff",
            border: `4px solid ${INK}`,
            borderRadius: 14,
            padding: "2px 16px",
          }}
        >
          {st.label ?? st.speed}
        </div>
      )}
    </div>
  );
};

export const DataCard: React.FC<{ big: string; small: string; k: number; out?: number; color: string; dark: string; x: number; y: number; w: number; rot?: number }> = ({ big, small, k, out = 0, color, dark, x, y, w, rot = -2 }) => {
  const s = pop(k);
  if (s <= 0) return null;
  const o = 1 - clamp(out);
  const long = big.length > 12;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        transform: `translate(-50%, -50%) scale(${s * (1 - 0.15 * clamp(out))}) rotate(${rot}deg)`,
        opacity: o,
        background: "#fff",
        border: `8px solid ${INK}`,
        borderRadius: 34,
        boxShadow: "0 14px 0 rgba(0,0,0,0.3)",
        overflow: "hidden",
        textAlign: "center",
        fontFamily: FONT,
      }}
    >
      <div style={{ height: 22, background: color, borderBottom: `6px solid ${INK}` }} />
      <div style={{ padding: "14px 24px 22px" }}>
        <div style={{ fontSize: long ? 70 : 118, fontWeight: 700, color: dark, lineHeight: 1.02 }}>{big}</div>
        {small && <div style={{ fontSize: 40, fontWeight: 600, color: INK, marginTop: 8, lineHeight: 1.1 }}>{small}</div>}
      </div>
    </div>
  );
};

export const BigText: React.FC<{ text: string; k: number; x: number; y: number; size?: number; color?: string; bg?: string; w?: number; rot?: number }> = ({ text, k, x, y, size = 96, color = "#fff", bg, w, rot = 0 }) => {
  const s = pop(k);
  if (s <= 0) return null;
  // palabras en MAYÚSCULAS se resaltan en amarillo
  const parts = text.split(" ");
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        transform: `translate(-50%, -50%) scale(${s}) rotate(${rot}deg)`,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.08,
        color,
        background: bg,
        border: bg ? `7px solid ${INK}` : undefined,
        borderRadius: bg ? 28 : 0,
        padding: bg ? "10px 32px" : 0,
        WebkitTextStroke: bg ? undefined : `${Math.round(size / 9)}px ${INK}`,
        paintOrder: "stroke fill",
        textShadow: bg ? undefined : "0 8px 0 rgba(0,0,0,0.35)",
      }}
    >
      {parts.map((p, i) => {
        const caps = p.replace(/[^A-ZÁÉÍÓÚÑa-záéíóúñ]/g, "");
        const hl = caps.length >= 3 && caps === caps.toUpperCase() && !bg && text !== text.toUpperCase();
        return (
          <span key={i} style={{ color: hl ? "#ffd34d" : undefined }}>
            {p}
            {i < parts.length - 1 ? " " : ""}
          </span>
        );
      })}
    </div>
  );
};

export type Word = { text: string; start: number; end: number };

/** Subtítulos de 1–3 palabras para los Shorts (a media pantalla). */
export const Captions: React.FC<{ words: Word[]; time: number; y: number; W: number }> = ({ words, time, y, W }) => {
  const i = words.findIndex((w) => time >= w.start && time < w.end + 0.15);
  if (i < 0) return null;
  const g0 = Math.floor(i / 3) * 3;
  const grp = words.slice(g0, g0 + 3);
  const cur = words[i];
  const k = clamp((time - grp[0].start) / 0.12);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: W / 2,
          top: y,
          width: W * 0.92,
          transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * k})`,
          textAlign: "center",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 84,
          lineHeight: 1.05,
          color: "#fff",
          WebkitTextStroke: `11px ${INK}`,
          paintOrder: "stroke fill",
          textTransform: "uppercase",
        }}
      >
        {grp.map((w, j) => (
          <span key={j} style={{ color: w === cur ? "#ffd34d" : "#fff" }}>
            {w.text.replace(/[,.:;…]+$/g, "")}{" "}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
