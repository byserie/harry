import React from "react";
import { AbsoluteFill, random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { FONT } from "../lib/font";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;
const Lights: React.FC<{ t: number; y?: number }> = ({ t, y = 140 }) => (
  <g>
    <path d={`M ${L} ${y} Q 0 ${y + 80} 540 ${y} Q 1080 ${y + 80} 1540 ${y}`} stroke="#1a3a1a" strokeWidth={6} fill="none" />
    {Array.from({ length: 24 }).map((_, i) => {
      const x = L + i * 85;
      const cols = ["#ff3a3a", "#ffe14d", "#3aff7a", "#4aa8ff"];
      const on = Math.sin(t * 4 + i) > -0.3;
      return <circle key={i} cx={x} cy={y + 30 + Math.sin(i) * 14} r={12} fill={cols[i % 4]} opacity={on ? 1 : 0.25} />;
    })}
  </g>
);
const Tree: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <rect x={-30} y={0} width={60} height={80} fill="#6a4a2a" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-200 + i * 40} ${-i * 170} L 0 ${-220 - i * 170} L ${200 - i * 40} ${-i * 170} Z`} fill="#2a7a3a" />
    ))}
    {Array.from({ length: 12 }).map((_, i) => (
      <circle key={i} cx={(rnd(`tx${i}`) - 0.5) * 300 * (1 - (i % 4) * 0.2)} cy={-40 - (i % 4) * 150} r={14} fill={["#ff3a3a", "#ffe14d", "#4aa8ff"][i % 3]} opacity={Math.sin(t * 3 + i) > -0.4 ? 1 : 0.4} stroke="none" />
    ))}
    <path d="M 0 -620 l 22 50 l -54 -32 l 64 0 l -54 32 Z" fill="#ffe14d" />
  </g>
);

// ---------------------------------------------------------------- #7 oficina navideña
export const OficinaXmas: React.FC<{ t: number; keys?: number }> = ({ t, keys = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8e4d8" />
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={L + i * 360} y={260} width={20} height={1000} fill="#d8d4c8" />
    ))}
    <Lights t={t} />
    <Tree x={1250} y={1300} s={1.1} t={t} />
    {/* escritorio de recepción con teclado y llavero */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-420} y={1180} width={520} height={60} fill="#8a6a4a" />
      <rect x={-400} y={1240} width={480} height={220} fill="#7a5a3a" />
      <rect x={-350} y={1080} width={200} height={100} fill="#2a2a32" />
      <rect x={-140} y={1150} width={180} height={30} fill="#e8e8e8" />
    </g>
    {keys > 0 ? (
      <g opacity={keys} transform="translate(80 1150)">
        <circle cx={0} cy={0} r={18} fill="none" stroke="#c8a040" strokeWidth={6} />
        <rect x={10} y={-6} width={50} height={14} fill="#c8c8c8" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={0} r={70} fill="#ffe14d" opacity={0.2 * keys} />
      </g>
    ) : null}
    <rect x={L} y={1460} width={WW} height={H - 1460} fill="#8a8a92" />
    {Array.from({ length: 14 }).map((_, i) => (
      <line key={i} x1={L + i * 150} y1={1460} x2={L + i * 150 - 100} y2={H} stroke="#7a7a82" strokeWidth={4} />
    ))}
  </Svg>
);

/** Fotos tuyas durmiendo (para el sobre amarillo). */
export const FotoDormido: React.FC<{ label: string; corner?: boolean }> = ({ label, corner = false }) => (
  <svg width="100%" height="100%" viewBox="0 0 600 450">
    <rect width={600} height={450} fill="#1a2030" />
    {corner ? <path d="M 0 0 L 600 0 L 600 40 L 0 120 Z" fill="#141826" /> : null}
    <rect x={60} y={230} width={480} height={150} rx={16} fill="#3a4a6a" />
    <rect x={80} y={240} width={140} height={60} rx={20} fill="#d8dce8" />
    <circle cx={160} cy={250} r={34} fill="#e8b48f" />
    <path d="M 128 240 Q 160 200 192 240" fill="#141418" />
    <path d="M 190 280 Q 380 250 540 290 L 540 380 L 190 380 Z" fill="#7a7a8a" />
    <rect width={600} height={450} fill="#000" opacity={0.3} />
    <text x={20} y={430} fontFamily="Courier New" fontSize={34} fill="#ffcc40">{label}</text>
  </svg>
);

/** Caja roja de regalo (abierta o cerrada) a pantalla completa. */
export const CajaRegalo: React.FC<{ open: number }> = ({ open }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <g transform="translate(540 1250)" stroke={INK} strokeWidth={8}>
      <rect x={-260} y={-200} width={520} height={360} fill="#c8102e" />
      <rect x={-30} y={-200} width={60} height={360} fill="#e8c84a" />
      <g transform={`translate(0 ${-200 - open * 160}) rotate(${-open * 18})`}>
        <rect x={-290} y={-70} width={580} height={80} fill="#d8202e" />
        <rect x={-30} y={-70} width={60} height={80} fill="#e8c84a" />
        <path d="M 0 -70 q -90 -110 -120 -20 q 40 30 120 20 q 90 -110 120 -20 q -40 30 -120 20" fill="#e8c84a" />
      </g>
    </g>
  </svg>
);

// ---------------------------------------------------------------- #8 Nochebuena en casa de la familia
export const SalaXmas: React.FC<{ t: number; candle?: boolean; night?: boolean; flash?: number }> = ({ t, candle = true, flash = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#5a3a3a" />
    {Array.from({ length: 30 }).map((_, i) => (
      <rect key={i} x={L + i * 70} y={0} width={30} height={1300} fill="#62403e" />
    ))}
    <Lights t={t} y={200} />
    {/* foto de Iván a los 15 */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-60} y={520} width={220} height={280} fill="#8a6a3a" />
      <rect x={-40} y={540} width={180} height={240} fill="#c8d8e0" />
      <circle cx={50} cy={630} r={40} fill="#e8b48f" />
      <path d="M 10 620 Q 50 570 90 620" fill="#2a1a10" />
      <rect x={20} y={680} width={60} height={90} fill="#2f6fc0" />
    </g>
    {candle ? (
      <g>
        <rect x={30} y={830} width={40} height={70} fill="#f0e8d0" stroke={INK} strokeWidth={4} />
        <ellipse cx={50} cy={815 + Math.sin(t * 9) * 3} rx={10} ry={20} fill="#ffb03a" />
        <circle cx={50} cy={820} r={50} fill="#ffb03a" opacity={0.2} />
      </g>
    ) : null}
    <Tree x={1200} y={1300} s={1.15} t={t} />
    {/* puerta */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-420} y={560} width={300} height={740} fill="#6a4020" />
      <circle cx={-150} cy={950} r={14} fill="#e8c84a" />
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#7a5a3a" />
    <ellipse cx={540} cy={1560} rx={800} ry={140} fill="#2a5a3a" opacity={0.6} />
    <rect x={L} y={0} width={WW} height={H} fill="#000010" opacity={0.18} />
    {flash > 0 ? <rect x={L} y={-200} width={WW} height={H + 400} fill="#fff" opacity={flash} /> : null}
  </Svg>
);

/** Marco de "foto familiar" congelada sobre la escena. */
export const MarcoFoto: React.FC<{ k: number }> = ({ k }) =>
  k <= 0 ? null : (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: k }}>
      <div style={{ position: "absolute", inset: 0, border: "46px solid #f4ecd8", boxShadow: "inset 0 0 0 8px #1b1b2f" }} />
      <div style={{ position: "absolute", bottom: 70, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontSize: 48, color: "#1b1b2f" }}>Navidad 2026 🎄</div>
      <AbsoluteFill style={{ filter: "sepia(0.25)" }} />
    </AbsoluteFill>
  );
