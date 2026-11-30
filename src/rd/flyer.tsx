import React from "react";
import { AbsoluteFill } from "remotion";
import { Figure } from "../characters/Figure";
import { POSES } from "../lib/pose";
import { FONT } from "../lib/font";
import { Garage } from "./world3";

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #121220`, paintOrder: "stroke fill" as const });

/** Flyer "si llegamos a 500 suscriptores… temporada 5". square = 1080x1080, si no 1080x1920. */
export const Flyer500: React.FC<{ square?: boolean; tk?: boolean }> = ({ square = false, tk = false }) => {
  const H = square ? 1080 : 1920;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #ff3b3b 0%, #8a0f1f 50%, #12060c 90%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.35, filter: "blur(3px)" }}>
        <Garage t={1} car tarp={0} trunk={1} glow={1} door={0.3} tarpFloor />
      </div>
      <svg width={1080} height={H} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 20 }).map((_, i) => {
          const a = (i / 20) * Math.PI * 2;
          const cx = 540;
          const cy = H * 0.5;
          return <path key={i} d={`M ${cx} ${cy} L ${cx + Math.cos(a) * 2000} ${cy + Math.sin(a) * 2000} L ${cx + Math.cos(a + 0.1) * 2000} ${cy + Math.sin(a + 0.1) * 2000} Z`} fill="#fff" opacity={0.06} />;
        })}
      </svg>
      {/* personajes */}
      {square ? null : <div style={{ position: "absolute", left: 0, top: square ? -520 : tk ? 330 : 140, width: 1080, height: 1920, scale: square ? "0.78" : "1", transformOrigin: "50% 0" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <Figure who="guero" x={190} y={1880} scale={2.3} facing={1} pose={POSES.pointUp(4)} expression="joy" showName={false} />
          {square ? null : <Figure who="prota" x={540} y={1900} scale={2.6} facing={1} pose={POSES.cheer(8)} expression="joy" showName={false} />}
          <Figure who="vecina" x={890} y={1880} scale={2.3} facing={-1} pose={POSES.wave(12)} expression="joy" showName={false} />
        </svg>
      </div>}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: square ? 50 : 110, fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
        <div style={{ fontSize: square ? 60 : 72, color: "#fff", ...stroke(12), letterSpacing: 2 }}>🚗 EL CARRO EN LA COCHERA</div>
        <div style={{ fontSize: square ? 90 : 110, color: "#fff", ...stroke(16), marginTop: 10, rotate: "-3deg" }}>SI LLEGAMOS A</div>
        {tk ? (
          <>
            <div style={{ fontSize: 250, color: "#25f4ee", lineHeight: 0.9, ...stroke(24), rotate: "-3deg", filter: "drop-shadow(0 0 26px rgba(37,244,238,0.6))" }}>10K</div>
            <div style={{ fontSize: 56, color: "#fff", background: "#121220", border: "7px solid #fff", borderRadius: 26, padding: "6px 30px", marginTop: 4 }}>SEGUIDORES EN TIKTOK</div>
            <div style={{ fontSize: 70, color: "#fff", ...stroke(12), marginTop: 6 }}>+</div>
            <div style={{ fontSize: 200, color: "#ffe14d", lineHeight: 0.9, ...stroke(22), rotate: "-3deg", filter: "drop-shadow(0 0 26px rgba(255,225,77,0.7))" }}>500</div>
          </>
        ) : (
          <div style={{ fontSize: square ? 300 : 360, color: "#ffe14d", lineHeight: 0.9, ...stroke(26), rotate: "-3deg", filter: "drop-shadow(0 0 30px rgba(255,225,77,0.7))" }}>500</div>
        )}
        <div style={{ fontSize: square ? 56 : 64, whiteSpace: "nowrap", color: "#fff", background: "#ff0033", border: "8px solid #121220", borderRadius: 28, padding: "8px 36px", marginTop: 10, boxShadow: "0 12px 0 rgba(0,0,0,0.5)" }}>▶ SUSCRIPTORES EN YOUTUBE</div>
        {tk ? null : <div style={{ fontSize: square ? 72 : 84, whiteSpace: "nowrap", color: "#7dff4a", ...stroke(16), marginTop: square ? 26 : 34, rotate: "2deg", filter: "drop-shadow(0 0 20px rgba(125,255,74,0.6))" }}>SUBO LA TEMPORADA 5 🔥</div>}
        {tk ? <div style={{ fontSize: 80, color: "#7dff4a", ...stroke(16), marginTop: 26, lineHeight: 1, rotate: "2deg", filter: "drop-shadow(0 0 20px rgba(125,255,74,0.6))" }}>HAGO UNA<br />SÚPER SERIE 🔥</div> : null}
        <div style={{ fontSize: square ? 40 : 54, color: "#1b1b2f", background: "#ffe14d", border: "7px solid #121220", borderRadius: 24, padding: "8px 28px", marginTop: square ? 16 : 30, rotate: "-2deg", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>{tk ? <>con el comentario con más likes<br />de mi video anclado 📌</> : square ? "+ una SÚPER SERIE del comentario con más likes 💬" : <>+ una SÚPER SERIE del<br />comentario con más likes 💬</>}</div>
      </AbsoluteFill>
      {!square ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 56, color: "#1b1b2f" }}>
          <span style={{ background: "#fff", border: "7px solid #121220", borderRadius: 24, padding: "10px 30px" }}>🔔 Suscríbete y comparte</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
