import React from "react";
import { AbsoluteFill, random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { FONT } from "../lib/font";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

export type Outside = {
  /** gente corriendo en sentido contrario (0..1) */
  runners?: number;
  /** carro chocado con humo, en px de recorrido */
  crashAt?: number;
  /** patrulla volcada, en px de recorrido */
  patrolAt?: number;
  /** alguien caminando raro (verde) junto a la patrulla */
  walker?: boolean;
  /** humo en el cielo */
  smoke?: number;
};

/** Calle de Tijuana vista por las ventanas. `pos` = recorrido en px (crece con el tiempo). */
const Calle: React.FC<{ t: number; pos: number; o: Outside; sky: string }> = ({ t, pos, o, sky }) => {
  const bx = (i: number) => ((i * 260 - pos * 0.9) % 2600 + 2600) % 2600 - 600;
  const rel = (at: number) => at - pos;
  return (
    <g transform="translate(0 -150)">
      <rect x={L} y={300} width={WW} height={900} fill={sky} />
      {o.smoke ? (
        <g opacity={o.smoke}>
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={200 + i * 500} cy={420 - ((t * 20 + i * 40) % 80)} rx={160} ry={60} fill="#555" opacity={0.5} />
          ))}
        </g>
      ) : null}
      {/* edificios */}
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i} transform={`translate(${bx(i)} 0)`} stroke={INK} strokeWidth={4}>
          <rect x={0} y={480 - (i % 3) * 60} width={230} height={520} fill={["#e8b08a", "#d8d0a0", "#b8d0e0", "#e8a0a0", "#c8e0b0"][i % 5]} />
          {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}-${c}`} x={30 + c * 100} y={520 - (i % 3) * 60 + r * 120} width={60} height={70} fill="#5a7a9a" />))}
        </g>
      ))}
      <rect x={L} y={900} width={WW} height={100} fill="#5a5a62" />
      {/* carro chocado */}
      {o.crashAt !== undefined && rel(o.crashAt) > -800 && rel(o.crashAt) < 1800 ? (
        <g transform={`translate(${rel(o.crashAt)} 930) rotate(12)`} stroke={INK} strokeWidth={4}>
          <rect x={-90} y={-50} width={180} height={50} rx={10} fill="#c84a3a" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-60 + i * 10} cy={-80 - ((t * 60 + i * 30) % 120)} r={30 + ((t * 60 + i * 30) % 120) / 3} fill="#666" opacity={0.5 - ((t * 60 + i * 30) % 120) / 260} stroke="none" />
          ))}
        </g>
      ) : null}
      {/* patrulla volcada */}
      {o.patrolAt !== undefined && rel(o.patrolAt) > -800 && rel(o.patrolAt) < 1800 ? (
        <g transform={`translate(${rel(o.patrolAt)} 940)`}>
          <g transform="rotate(180)" stroke={INK} strokeWidth={4}>
            <rect x={-110} y={-10} width={220} height={60} rx={10} fill="#f4f4f0" />
            <rect x={-110} y={10} width={220} height={20} fill="#1a3a8a" />
            <circle cx={-70} cy={60} r={20} fill="#1a1a20" />
            <circle cx={70} cy={60} r={20} fill="#1a1a20" />
          </g>
          <rect x={-20} y={-70} width={40} height={14} fill={Math.floor(t * 4) % 2 ? "#ff3030" : "#3060ff"} />
          {o.walker ? (
            <g transform={`translate(${160 + Math.sin(t * 2) * 10} -40) rotate(${Math.sin(t * 3) * 8})`}>
              <rect x={-12} y={-50} width={24} height={50} fill="#6a6a5a" />
              <circle cx={0} cy={-62} r={14} fill="#8ac06a" />
              <rect x={10} y={-48} width={28} height={8} fill="#8ac06a" />
            </g>
          ) : null}
        </g>
      ) : null}
      {/* gente corriendo en sentido contrario */}
      {o.runners
        ? Array.from({ length: 9 }).map((_, i) => {
            const x = ((rnd(`r${i}`) * 2200 + t * (380 + (i % 3) * 90)) % 2200) - 600;
            const ph = Math.sin(t * 14 + i) * 10;
            return (
              <g key={i} transform={`translate(${x} 960)`} opacity={o.runners}>
                <rect x={-10} y={-48} width={20} height={38} fill={["#3a6ab8", "#c84a3a", "#e8c040", "#3aa86a"][i % 4]} />
                <circle cx={0} cy={-58} r={11} fill="#e0b090" />
                <line x1={-4} y1={-10} x2={-4 - ph} y2={10} stroke={INK} strokeWidth={5} />
                <line x1={4} y1={-10} x2={4 + ph} y2={10} stroke={INK} strokeWidth={5} />
              </g>
            );
          })
        : null}
    </g>
  );
};

/** Interior del camión urbano visto de costado: 3 ventanas grandes, asientos, barra, timbre. */
export const Camion: React.FC<{ t: number; speed?: number; o?: Outside; door?: number; sky?: string; shake?: number }> = ({ t, speed = 1, o = {}, door = 0, sky = "#9ad0f0", shake = 0 }) => {
  const pos = t * 260 * speed;
  const bump = (Math.sin(t * 9) * 3 + Math.sin(t * 23) * 1.5) * speed + shake * Math.sin(t * 60) * 8;
  return (
    <Svg>
      <defs>
        <clipPath id="ventanas">
          {[-380, 160, 700].map((x) => (
            <rect key={x} x={x} y={330} width={500} height={560} rx={30} />
          ))}
        </clipPath>
      </defs>
      <g transform={`translate(0 ${bump})`}>
        <rect x={L} y={0} width={WW} height={H} fill="#d8d4c4" />
        <rect x={L} y={0} width={WW} height={180} fill="#c8c4b4" />
        {/* barra del techo */}
        <rect x={L} y={230} width={WW} height={16} rx={8} fill="#b8b8c0" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i}>
            <line x1={L + 120 + i * 260} y1={246} x2={L + 120 + i * 260} y2={300} stroke="#888" strokeWidth={4} />
            <path d={`M ${L + 100 + i * 260} 300 a 20 20 0 1 0 40 0 Z`} fill="none" stroke="#e8e8e8" strokeWidth={8} />
          </g>
        ))}
        <g clipPath="url(#ventanas)">
          <Calle t={t} pos={pos} o={o} sky={sky} />
        </g>
        {[-380, 160, 700].map((x) => (
          <rect key={x} x={x} y={330} width={500} height={560} rx={30} fill="none" stroke="#3a3a42" strokeWidth={18} />
        ))}
        {/* puerta (derecha) */}
        <g stroke={INK} strokeWidth={6}>
          <rect x={1250} y={300} width={260} height={1100} fill="#3a3a42" />
          <rect x={1265 + door * 120} y={320} width={115} height={1060} fill="#8ab0c8" opacity={0.8} />
          <rect x={1385 - door * 120} y={320} width={115} height={1060} fill="#8ab0c8" opacity={0.8} />
        </g>
        {/* letrero de ruta */}
        <rect x={180} y={60} width={720} height={100} rx={14} fill="#111" />
        <text x={540} y={130} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={700} fontSize={64} fill="#ffb020">RUTA 8 · CENTRO</text>
        {/* piso y asientos */}
        <rect x={L} y={1400} width={WW} height={H - 1400} fill="#5a5a62" />
        {[-420, 80, 580].map((x) => (
          <g key={x} stroke={INK} strokeWidth={6}>
            <rect x={x} y={1260} width={360} height={60} rx={14} fill="#3a7ac8" />
            <rect x={x + 290} y={1000} width={70} height={280} rx={20} fill="#3a7ac8" />
            <rect x={x + 30} y={1320} width={20} height={90} fill="#888" />
            <rect x={x + 300} y={1320} width={20} height={90} fill="#888" />
          </g>
        ))}
      </g>
    </Svg>
  );
};

/** Parada de camión de mañana. */
export const Parada: React.FC<{ t: number; bus?: number }> = ({ t, bus = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#f0c890" />
    <circle cx={1200} cy={400} r={90} fill="#ffe8a0" />
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={L + i * 360} y={700 - (i % 3) * 80} width={300} height={700} fill={["#e8b08a", "#d8d0a0", "#b8d0e0"][i % 3]} stroke={INK} strokeWidth={4} />
    ))}
    <rect x={L} y={1400} width={WW} height={120} fill="#c8c4b8" />
    <rect x={L} y={1520} width={WW} height={H - 1520} fill="#5a5a62" />
    {/* refugio de la parada */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-200} y={900} width={20} height={500} fill="#888" />
      <rect x={300} y={900} width={20} height={500} fill="#888" />
      <rect x={-240} y={880} width={600} height={40} fill="#3a8a4a" />
      <rect x={-180} y={1220} width={480} height={30} fill="#7a5a3a" />
    </g>
    <text x={60} y={870} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill="#1b1b2f">🚌 RUTA 8</text>
    {bus > 0 ? (
      <g transform={`translate(${1700 - bus * 1300} 1560)`} stroke={INK} strokeWidth={8}>
        <rect x={-500} y={-560} width={1000} height={520} rx={40} fill="#f4f4f0" />
        <rect x={-500} y={-260} width={1000} height={60} fill="#2a8a4a" />
        {[-420, -160, 100].map((x) => (
          <rect key={x} x={x} y={-500} width={220} height={200} rx={16} fill="#8ab0c8" />
        ))}
        <rect x={340} y={-500} width={120} height={440} fill="#5a7a9a" />
        <circle cx={-320} cy={-40} r={70} fill="#1a1a20" />
        <circle cx={300} cy={-40} r={70} fill="#1a1a20" />
        <rect x={-460} y={-600} width={400} height={50} rx={8} fill="#111" />
        <text x={-260} y={-563} textAnchor="middle" fontFamily="'Courier New', monospace" fontSize={36} fill="#ffb020" stroke="none">RUTA 8</text>
      </g>
    ) : null}
    {void t}
  </Svg>
);

/** Espejo retrovisor del chofer a pantalla completa, con los ojos de Don Pancho. */
export const Espejo: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "#1a1a20", alignItems: "center", justifyContent: "center" }}>
    <svg width={1080} height={1920}>
      <rect x={60} y={620} width={960} height={420} rx={80} fill="#2a2a32" stroke="#0a0a10" strokeWidth={14} />
      <rect x={90} y={650} width={900} height={360} rx={64} fill="#c8c4b4" />
      <rect x={90} y={650} width={900} height={360} rx={64} fill="#000" opacity={0.15} />
      {/* cejas y ojos de Don Pancho */}
      <g transform={`translate(540 ${830 + Math.sin(t * 2) * 3})`}>
        <ellipse cx={-150} cy={0} rx={70} ry={42} fill="#fff" stroke={INK} strokeWidth={8} />
        <ellipse cx={150} cy={0} rx={70} ry={42} fill="#fff" stroke={INK} strokeWidth={8} />
        <circle cx={-150} cy={6} r={24} fill={INK} />
        <circle cx={150} cy={6} r={24} fill={INK} />
        <path d="M -240 -70 L -70 -40" stroke="#d0d0c8" strokeWidth={26} strokeLinecap="round" />
        <path d="M 240 -70 L 70 -40" stroke="#d0d0c8" strokeWidth={26} strokeLinecap="round" />
        <rect x={-440} y={-200} width={880} height={90} rx={30} fill="#1a3a6a" />
      </g>
    </svg>
  </AbsoluteFill>
);

/** Gallina de Doña Tere. `look` = hacia dónde mira (1 derecha, -1 izquierda). */
export const Gallina: React.FC<{ x: number; y: number; t: number; look?: 1 | -1; s?: number }> = ({ x, y, t, look = 1, s = 1 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 3)) * -4}) scale(${look * s} ${s})`} stroke={INK} strokeWidth={4}>
      <ellipse cx={0} cy={0} rx={46} ry={36} fill="#f4f0e4" />
      <path d="M -40 -10 q -30 -30 -20 -50 q 20 10 30 40" fill="#f4f0e4" />
      <circle cx={34} cy={-34} r={20} fill="#f4f0e4" />
      <path d="M 30 -56 q 6 -14 14 0 q 6 -12 12 2" fill="#e8302e" />
      <path d="M 52 -34 l 16 4 l -16 6 Z" fill="#f0b020" />
      <circle cx={40} cy={-38} r={4} fill={INK} />
      <path d="M 46 -22 q 4 12 -4 14" fill="#e8302e" />
    </g>
  </svg>
);

/** Indicador de batería del celular (arriba a la derecha). */
export const Bateria: React.FC<{ pct: number }> = ({ pct }) => (
  <div style={{ position: "absolute", right: 40, top: 70, display: "flex", alignItems: "center", gap: 10, fontFamily: FONT, fontWeight: 700, fontSize: 40, color: pct < 20 ? "#ff4040" : "#fff", background: "rgba(0,0,0,0.6)", borderRadius: 16, padding: "6px 16px" }}>
    <div style={{ width: 70, height: 34, border: "4px solid currentColor", borderRadius: 8, position: "relative" }}>
      <div style={{ position: "absolute", left: 3, top: 3, bottom: 3, width: `${(pct / 100) * 56}px`, background: pct < 20 ? "#ff4040" : pct < 50 ? "#ffc030" : "#5ad05a", borderRadius: 3 }} />
    </div>
    🔋 {pct}%
  </div>
);

/** Notificación del celular: alerta del gobierno (roja) o mensaje personal. */
export const NotifBZ: React.FC<{ t: number; at: number; until?: number; kind: "gov" | "msg"; title: string; text: string; slot?: number }> = ({ t, at, until = 999, kind, title, text, slot = 0 }) => {
  const k = Math.min(1, Math.max(0, (t - at) / 0.22)) * (t < until ? 1 : Math.max(0, 1 - (t - until) / 0.3));
  if (k <= 0) return null;
  const gov = kind === "gov";
  return (
    <div style={{ position: "absolute", left: 36, right: 36, top: 180 + slot * 210 + (k - 1) * 200, opacity: k, background: gov ? "rgba(200,16,30,0.96)" : "rgba(40,44,52,0.96)", border: gov ? "5px solid #ffd0d0" : "none", borderRadius: 32, padding: "22px 28px", display: "flex", gap: 22, alignItems: "center", fontFamily: FONT, boxShadow: "0 18px 40px rgba(0,0,0,0.6)" }}>
      <div style={{ fontSize: 64 }}>{gov ? "🚨" : "💬"}</div>
      <div>
        <div style={{ fontSize: 36, fontWeight: 700, color: "#fff" }}>{title}</div>
        <div style={{ fontSize: 38, color: gov ? "#fff" : "#d0d8e0", lineHeight: 1.2 }}>{text}</div>
      </div>
    </div>
  );
};

/** Ícono de música con volumen (audífonos puestos). */
export const Musica: React.FC<{ k: number }> = ({ k }) =>
  k <= 0 ? null : (
    <div style={{ position: "absolute", left: 40, right: 40, top: 200, opacity: k, background: "rgba(20,20,30,0.9)", borderRadius: 30, padding: "22px 30px", display: "flex", alignItems: "center", gap: 24, fontFamily: FONT, color: "#fff" }}>
      <div style={{ fontSize: 70 }}>🎧</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 38, fontWeight: 700 }}>Volumen</div>
        <div style={{ height: 22, background: "#333", borderRadius: 11, marginTop: 10 }}>
          <div style={{ width: "100%", height: "100%", background: "#5ad05a", borderRadius: 11 }} />
        </div>
      </div>
      <div style={{ fontSize: 44, fontWeight: 700 }}>100%</div>
    </div>
  );
