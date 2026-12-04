import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../characters/cast";

/** Intensidad del fogonazo (0..1) si t cae justo después de alguno de los disparos. */
export const fire = (t: number, shots: number[]) => {
  for (const s of shots) if (t >= s && t < s + 0.14) return 1 - (t - s) / 0.14;
  return 0;
};
/** Ráfaga: n disparos cada `gap` segundos desde t0. */
export const burst = (t0: number, n = 3, gap = 0.35) => Array.from({ length: n }, (_, i) => t0 + i * gap);

const Flash: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) =>
  k > 0 ? (
    <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.5 * k)})`} opacity={Math.min(1, k * 1.6)}>
      <path d="M 0 0 L 22 -26 L 26 -8 L 60 -12 L 32 4 L 62 22 L 24 14 L 18 34 Z" fill="#ffe14d" stroke="#ff7a1a" strokeWidth={4} strokeLinejoin="round" />
      <circle cx={18} cy={2} r={12} fill="#fff8d0" />
    </g>
  ) : null;

type W = { k?: number };
/** Armas para poner en la mano (prop `holding`). Coordenadas locales de la mano. `k` = fogonazo. */
export const Pistola: React.FC<W> = ({ k = 0 }) => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-4} y={-8} width={44} height={13} rx={3} fill="#3a3a42" />
    <rect x={-6} y={0} width={13} height={22} rx={3} fill="#5a3a22" transform="rotate(12 0 0)" />
    <Flash x={42} y={-2} k={k} />
  </g>
);
export const Rifle: React.FC<W> = ({ k = 0 }) => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-40} y={-6} width={130} height={11} rx={3} fill="#3a3a42" />
    <path d="M -40 -6 L -70 -2 L -70 14 L -36 6 Z" fill="#6a4a2a" />
    <rect x={10} y={-14} width={26} height={8} rx={3} fill="#2a2a2a" />
    <Flash x={92} y={0} k={k} s={1.3} />
  </g>
);
export const Escopeta: React.FC<W> = ({ k = 0 }) => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-30} y={-8} width={115} height={8} rx={3} fill="#3a3a42" />
    <rect x={-30} y={0} width={110} height={8} rx={3} fill="#2a2a30" />
    <rect x={20} y={6} width={34} height={10} rx={4} fill="#7a5a32" />
    <path d="M -30 -8 L -66 0 L -66 16 L -26 8 Z" fill="#7a5a32" />
    <Flash x={86} y={0} k={k} s={1.6} />
  </g>
);
export const Ballesta: React.FC<W> = ({ k = 0 }) => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-20} y={-5} width={80} height={10} rx={3} fill="#3a3a32" />
    <path d="M 50 -40 Q 70 0 50 40" fill="none" stroke="#2a2a2a" strokeWidth={6} />
    <line x1={50} y1={-38} x2={k > 0 ? 50 : 14} y2={0} stroke="#c8c8c8" strokeWidth={2} />
    <line x1={50} y1={38} x2={k > 0 ? 50 : 14} y2={0} stroke="#c8c8c8" strokeWidth={2} />
    {k > 0 ? (
      <g transform={`translate(${80 + (1 - k) * 260} 0)`}>
        <line x1={-60} y1={0} x2={0} y2={0} stroke="#8a6a3a" strokeWidth={4} />
        <path d="M 0 -6 L 14 0 L 0 6 Z" fill="#c8c8d0" />
        <line x1={-160} y1={0} x2={-70} y2={0} stroke="#ffffff" strokeWidth={3} opacity={0.6} />
      </g>
    ) : (
      <line x1={14} y1={0} x2={74} y2={0} stroke="#8a6a3a" strokeWidth={3} />
    )}
  </g>
);
export const Pala: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-90} width={10} height={150} rx={4} fill="#8a6a3a" />
    <path d="M -22 -100 L 18 -100 L 14 -150 Q -2 -165 -18 -150 Z" fill="#a8a8b0" />
  </g>
);
export const Hacha: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-110} width={11} height={150} rx={4} fill="#c8302e" />
    <path d="M 4 -112 Q 50 -130 56 -84 Q 40 -92 4 -78 Z" fill="#c8c8d0" />
    <path d="M -6 -108 L -30 -96 L -6 -86 Z" fill="#8a8a96" />
  </g>
);
export const Pico: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-110} width={11} height={150} rx={4} fill="#8a6a3a" />
    <path d="M -60 -100 Q 0 -140 60 -100 Q 0 -122 -60 -100 Z" fill="#8a8a96" />
  </g>
);
export const Granada: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <ellipse cx={10} cy={-4} rx={16} ry={20} fill="#4a5a32" />
    <rect x={2} y={-30} width={14} height={9} fill="#6a6a6a" />
    <circle cx={22} cy={-30} r={6} fill="none" stroke="#c8c8c8" strokeWidth={3} />
  </g>
);

/** Mancha de sangre caricaturesca que salpica en t0 (coordenadas de mundo, dentro de `fx`). */
export const Sangre: React.FC<{ t: number; t0: number; x: number; y: number; s?: number; seed?: number; until?: number }> = ({ t, t0, x, y, s = 1, seed = 1, until = 1e9 }) => {
  if (t < t0 || t > until) return null;
  const e = Math.min(1, (t - t0) / 0.18);
  const drops = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 + seed;
    const r = (40 + ((i * 37 + seed * 13) % 50)) * e;
    return { cx: Math.cos(a) * r, cy: Math.sin(a) * r * 0.8 + (t - t0) * 30 * (i % 2), rr: 6 + ((i * 7 + seed) % 9) };
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(${x} ${y}) scale(${s})`} opacity={kOut(t, until)}>
          <path d={`M 0 ${-30 * e} Q ${24 * e} ${-28 * e} ${30 * e} 0 Q ${26 * e} ${26 * e} 0 ${30 * e} Q ${-28 * e} ${24 * e} ${-30 * e} 0 Q ${-26 * e} ${-26 * e} 0 ${-30 * e} Z`} fill="#c3121e" stroke="#6a0008" strokeWidth={3} />
          {drops.map((d, i) => <circle key={i} cx={d.cx} cy={d.cy} r={d.rr * e} fill="#c3121e" stroke="#6a0008" strokeWidth={2} />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
const kOut = (t: number, until: number) => (until > 1e8 ? 1 : Math.max(0, Math.min(1, (until - t) / 0.3)));

/** Destello blanco de pantalla completa (disparo dentro del tanque, explosión cercana). */
export const Blanco: React.FC<{ t: number; t0: number; d?: number }> = ({ t, t0, d = 0.5 }) => {
  if (t < t0 || t > t0 + d) return null;
  return <AbsoluteFill style={{ background: "#fff", opacity: 1 - (t - t0) / d, pointerEvents: "none" }} />;
};

export const Bate: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M -4 20 L -10 -130 Q -2 -150 10 -130 L 6 20 Z" fill="#c8a060" />
    <rect x={-7} y={10} width={14} height={20} rx={4} fill="#3a3a42" />
  </g>
);
export const Arpon: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-50} y={-5} width={150} height={10} rx={3} fill="#8a6a3a" />
    <path d="M 100 -14 L 136 0 L 100 14 L 110 0 Z" fill="#c8c8d0" />
    <rect x={-60} y={-12} width={30} height={24} rx={6} fill="#3a3a42" />
  </g>
);
export const Cubeta: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M -10 -20 Q 20 -50 50 -20" fill="none" strokeWidth={4} />
    <path d="M -14 -16 L 54 -16 L 46 40 L -6 40 Z" fill="#8a8a96" />
    <path d="M 0 -18 L 14 -30 L 28 -18" fill="#7ab0d8" />
  </g>
);
export const Bolsa: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M -20 0 L 50 0 L 56 80 L -26 80 Z" fill="#f0ece0" />
    <path d="M -6 0 Q 15 -30 36 0" fill="none" strokeWidth={4} />
    <rect x={-10} y={-24} width={18} height={30} fill="#e8a838" />
  </g>
);
export const Cuchillo: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-8} y={-6} width={22} height={12} rx={3} fill="#3a2a1a" />
    <path d="M 14 -6 L 58 -2 L 14 8 Z" fill="#d8d8e0" />
  </g>
);
export const Machete: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-10} width={12} height={34} rx={3} fill="#2a2a2a" />
    <path d="M -6 -10 L -10 -120 Q 4 -134 16 -116 L 6 -10 Z" fill="#c8c8d0" />
  </g>
);
export const Piedra: React.FC<W> = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M -14 -30 L 22 -36 L 36 -10 L 26 14 L -10 16 L -22 -8 Z" fill="#8a8a8a" />
  </g>
);
/** Herida que queda marcada (mancha fija con goteo), dentro de `fx`. */
export const Herida: React.FC<{ t: number; t0: number; x: number; y: number; s?: number; until?: number }> = ({ t, t0, x, y, s = 1, until = 1e9 }) => {
  if (t < t0 || t > until) return null;
  const e = Math.min(1, (t - t0) / 0.3);
  const drip = Math.min(60, (t - t0) * 25);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx={0} cy={0} rx={26 * e} ry={18 * e} fill="#b3101c" stroke="#5a0008" strokeWidth={3} />
          <path d={`M -6 8 L -6 ${8 + drip} Q 0 ${16 + drip} 6 ${8 + drip} L 6 8 Z`} fill="#b3101c" stroke="#5a0008" strokeWidth={2} />
          <path d={`M 14 4 L 14 ${4 + drip * 0.6} Q 18 ${10 + drip * 0.6} 22 ${4 + drip * 0.6} L 22 4 Z`} fill="#b3101c" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
