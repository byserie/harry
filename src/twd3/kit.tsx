/** Herramientas comunes de la T3. */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Act, CharTrack } from "../engine/types";
import { LandCtx } from "../engine/layout";
import { FONT } from "../lib/font";
import { kf } from "../lib/pose";

export { C, W, fall, hide, jump, lie, showAt } from "../twd/s2c1";

/** Cartel de la T3: fondo oscuro, borde amarillo, letra blanca (lo que va entre *asteriscos* en amarillo). */
export const Card: React.FC<{ t: number; t0: number; t1: number; text: string; color?: string }> = ({ t, t0, t1, text, color = "#ffe14d" }) => {
  const k = kf(t, [t0, t0 + 0.25, t1 - 0.2, t1], [0, 1, 1, 0]);
  const land = React.useContext(LandCtx);
  if (k <= 0) return null;
  const parts = text.split("*");
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: land ? 34 : 280, pointerEvents: "none", scale: land ? "0.78" : undefined, transformOrigin: "50% 0%" }}>
      <div style={{ opacity: k, scale: String(0.7 + 0.3 * k), maxWidth: 960, textAlign: "center", whiteSpace: "pre-line", background: "rgba(12,12,18,0.92)", color: "#ffffff", fontFamily: FONT, fontWeight: 700, fontSize: 70, lineHeight: 1.05, padding: "14px 38px", borderRadius: 24, border: `7px solid ${color}`, rotate: "-2deg", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
        {parts.map((p, i) => (i % 2 ? <span key={i} style={{ color }}>{p}</span> : <React.Fragment key={i}>{p}</React.Fragment>))}
      </div>
    </AbsoluteFill>
  );
};
export const RED = "#ff6a6a";

/** Grupo de muertos que avanzan hacia x1. */
export const zs = (n: number, x0: number, x1: number, t0: number, dur: number, o: { who?: CharTrack["who"][]; hideAt?: number; gap?: number; y?: number } = {}): CharTrack[] => {
  const who = o.who ?? ["zombi1", "zombi2", "zombi3", "zombi4", "zombi5"];
  const gap = o.gap ?? 150;
  return Array.from({ length: n }).map((_, i) => {
    const acts: Act[] = [{ t: t0 + i * 0.15, walk: x1 + (x1 > x0 ? -1 : 1) * i * gap * 0.5, dur }];
    if (o.hideAt !== undefined) acts.push({ t: o.hideAt, show: false });
    return { who: who[i % who.length], label: "", x: x0 + (x1 > x0 ? -1 : 1) * i * gap, y: 1600 + (i % 2) * 20, facing: x1 > x0 ? 1 : -1, acts, ...(o.y ? { y: o.y } : {}) } as CharTrack;
  });
};
