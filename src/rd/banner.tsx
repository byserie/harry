import React from "react";
import { AbsoluteFill } from "remotion";
import { Figure } from "../characters/Figure";
import { POSES } from "../lib/pose";
import { FONT } from "../lib/font";
import { Colonia, Garage } from "./world3";

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #121220`, paintOrder: "stroke fill" as const });

/** Banner del canal de YouTube (2560x1440). Lo importante va en la zona segura central de 1546x423. */
export const BannerYT: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
    {/* fondo: la colonia de noche a la izquierda, la cochera a la derecha */}
    <div style={{ position: "absolute", left: -200, top: -900, width: 1080, height: 1920, scale: "1.5", transformOrigin: "0 0" }}>
      <Colonia t={1} night note />
    </div>
    <div style={{ position: "absolute", left: 1500, top: -900, width: 1080, height: 1920, scale: "1.5", transformOrigin: "0 0" }}>
      <Garage t={1} car tarp={0} trunk={1} glow={1} door={1} tarpFloor />
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(10,12,22,0.15) 20%, rgba(10,12,22,0.85) 75%)" }} />
    {/* personajes a los costados de la zona segura */}
    <div style={{ position: "absolute", left: 40, top: 120, width: 1080, height: 1920, scale: "0.6", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ overflow: "visible" }}>
        <Figure who="guero" x={380} y={1500} scale={2.4} facing={1} pose={POSES.hold(4)} expression="joy" showName={false} />
        <Figure who="flaco" x={720} y={1500} scale={2.4} facing={1} pose={POSES.cower(8)} expression="surprise" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 1900, top: 120, width: 1080, height: 1920, scale: "0.6", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ overflow: "visible" }}>
        <Figure who="prota" x={380} y={1500} scale={2.4} facing={-1} pose={POSES.surprised(4)} expression="surprise" showName={false} />
        <Figure who="vecina" x={720} y={1500} scale={2.4} facing={-1} pose={POSES.crossed(8)} expression="focus" showName={false} />
      </svg>
    </div>
    {/* zona segura: texto */}
    <div style={{ position: "absolute", left: 507, top: 508, width: 1546, height: 423, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ fontSize: 50, color: "#9ad8ff", letterSpacing: 6, ...stroke(8) }}>🔑 HISTORIAS ANIMADAS DE SUSPENSO 🔑</div>
      <div style={{ fontSize: 118, color: "#ffe14d", lineHeight: 1, margin: "6px 0", whiteSpace: "nowrap", ...stroke(18), rotate: "-2deg" }}>LAS HISTORIAS COMPLETAS</div>
      <div style={{ display: "flex", gap: 30, alignItems: "center", marginTop: 8 }}>
        <div style={{ fontSize: 54, color: "#fff", background: "#ff0033", border: "7px solid #121220", borderRadius: 26, padding: "8px 34px", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>🔔 SUSCRÍBETE</div>
        <div style={{ fontSize: 46, color: "#1b1b2f", background: "#fff", border: "7px solid #121220", borderRadius: 26, padding: "10px 30px", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>Nuevas temporadas cada semana 🚗</div>
      </div>
    </div>
  </AbsoluteFill>
);
