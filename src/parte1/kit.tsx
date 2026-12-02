import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { SceneSpec } from "../engine/types";
import { FONT } from "../lib/font";
import { kf } from "../lib/pose";

export type Ch = SceneSpec["chars"][number];
type Who = Ch["who"];

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #0a0a10`, paintOrder: "stroke fill" as const });
const popK = (t: number, at: number) => kf(t, [at, at + 0.22], [0, 1], Easing.out(Easing.back(2)));

/** Personaje parado (con nombre propio de la serie). */
export const P = (who: Who, label: string, x: number, acts: Ch["acts"] = [], facing: 1 | -1 = 1, y = 1580): Ch => ({ who, label, x, y, facing, acts });
/** Personaje que entra caminando desde `from`. */
export const E = (who: Who, label: string, x: number, at: number, from: number, acts: Ch["acts"] = [], facing: 1 | -1 = 1): Ch => ({ who, label, x: from, y: 1580, facing, show: false, acts: [{ t: at - 0.05, show: true }, { t: at, walk: x, dur: 1.1 }, ...acts] });

/** Inventario: fichas que aparecen una por una (comida, agua, etc.). */
export const Inventario: React.FC<{ t: number; t0: number; t1: number; items: [string, string][]; gap?: number; top?: number }> = ({ t, t0, t1, items, gap = 0.45, top = 250 }) => {
  const out = kf(t, [t1 - 0.25, t1], [1, 0]);
  if (t < t0 || out <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: top, pointerEvents: "none", opacity: out }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18, width: 1000 }}>
        {items.map(([e, v], i) => (
          <div key={i} style={{ scale: String(popK(t, t0 + i * gap)), display: "flex", alignItems: "center", gap: 10, background: "rgba(10,10,16,0.88)", border: "6px solid #ffe14d", borderRadius: 26, padding: "8px 22px", fontFamily: FONT, fontWeight: 700, fontSize: 58, color: "#fff" }}>
            <span style={{ fontSize: 64 }}>{e}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Reloj / cronómetro grande arriba. */
export const Reloj: React.FC<{ t: number; t0: number; t1: number; text: string; color?: string }> = ({ t, t0, t1, text, color = "#ff4a3a" }) => {
  const k = kf(t, [t0, t0 + 0.2, t1 - 0.2, t1], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 250, pointerEvents: "none" }}>
      <div style={{ opacity: k, scale: String(0.8 + 0.2 * k), background: "#0a0a10", border: "8px solid #3a3a48", borderRadius: 30, padding: "6px 40px", fontFamily: "monospace", fontWeight: 700, fontSize: 120, color, letterSpacing: 6, textShadow: `0 0 24px ${color}` }}>{text}</div>
    </AbsoluteFill>
  );
};
/** Formatea segundos restantes como H:MM:SS o MM:SS. */
export const clock = (s: number, hours = false) => {
  s = Math.max(0, Math.floor(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return hours ? `${h}:${p(m)}:${p(x)}` : `${p(Math.floor(s / 60))}:${p(x)}`;
};

/** Cartel de texto (amarillo) arriba, con entrada y salida. */
export const Cartel: React.FC<{ t: number; t0: number; t1: number; text: string; color?: string; size?: number }> = ({ t, t0, t1, text, color = "#ffe14d", size = 66 }) => {
  const k = kf(t, [t0, t0 + 0.25, t1 - 0.2, t1], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 270, pointerEvents: "none" }}>
      <div style={{ opacity: k, scale: String(0.7 + 0.3 * k), maxWidth: 960, background: color, color: "#1b1b2f", fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.05, textAlign: "center", padding: "12px 36px", borderRadius: 26, border: "8px solid #1b1b2f", rotate: "-3deg", boxShadow: "0 12px 0 rgba(0,0,0,0.4)", whiteSpace: "pre-line" }}>{text}</div>
    </AbsoluteFill>
  );
};

/** Mensaje de celular (burbuja de chat) arriba. */
export const Mensaje: React.FC<{ t: number; t0: number; t1: number; from: string; text: string }> = ({ t, t0, t1, from, text }) => {
  const k = kf(t, [t0, t0 + 0.25, t1 - 0.2, t1], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 260, pointerEvents: "none" }}>
      <div style={{ opacity: k, translate: `0 ${(1 - k) * -80}px`, width: 900, background: "#f4f4f8", border: "6px solid #0a0a10", borderRadius: 34, padding: "18px 28px", fontFamily: FONT, fontWeight: 700, boxShadow: "0 14px 0 rgba(0,0,0,0.35)" }}>
        <div style={{ fontSize: 40, color: "#3a6ad8" }}>💬 {from}</div>
        <div style={{ fontSize: 52, color: "#0a0a10", lineHeight: 1.1, marginTop: 6 }}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

export { stroke };
