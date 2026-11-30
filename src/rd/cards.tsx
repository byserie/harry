import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT } from "../lib/font";
import { Garage } from "./world3";

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #121220`, paintOrder: "stroke fill" as const });
export const CARDS = [
  { n: "1", title: "El carro en la cochera" },
  { n: "2", title: "La libreta" },
  { n: "3", title: "La familia" },
  { n: "4", title: "El de arriba" },
];
/** Cartel entre temporadas para el compilado (1920x1080). */
export const CardTemporada: React.FC<{ n: string; title: string }> = ({ n, title }) => (
  <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 420, top: -520, width: 1080, height: 1920, scale: "1.1", transformOrigin: "0 0", filter: "blur(6px) brightness(0.55)" }}>
      <Garage t={1} car tarp={1} door={0.3} />
    </div>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ fontSize: 64, color: "#fff", letterSpacing: 4, ...stroke(10) }}>🚗 EL CARRO EN LA COCHERA</div>
      <div style={{ fontSize: 210, color: "#ff5a5a", lineHeight: 1, ...stroke(20), rotate: "-3deg" }}>TEMPORADA {n}</div>
      <div style={{ marginTop: 30, fontSize: 80, color: "#1b1b2f", background: "#ffe14d", border: "8px solid #121220", borderRadius: 30, padding: "8px 44px" }}>"{title}"</div>
    </AbsoluteFill>
  </AbsoluteFill>
);
