/** Escenarios y objetos de la T8: alcantarillas, pantano, casa rodante por dentro, enfermería, campo de batalla, llamas… */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

/** Alcantarilla: túnel de ladrillo con agua. */
export const Alcantarilla: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#1e1e22" />
    <path d={`M ${L} 1400 L ${L} 500 Q 540 -100 ${L + WW} 500 L ${L + WW} 1400 Z`} fill="#4a3a32" />
    {Array.from({ length: 60 }).map((_, i) => {
      const r = Math.floor(i / 10);
      const c = i % 10;
      return <rect key={i} x={L + c * 200 + (r % 2) * 100} y={420 + r * 160} width={190} height={150} fill="none" stroke="#3a2c26" strokeWidth={6} />;
    })}
    <ellipse cx={540} cy={700} rx={260} ry={360} fill="#141416" opacity={0.9} />
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#3a4a3a" />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${L + i * 360 + ((t * 40) % 360)} ${1470 + i * 50} q 40 -10 80 0`} stroke="#6a8a6a" strokeWidth={4} fill="none" opacity={0.5} />)}
    <circle cx={540} cy={300} r={60} fill="#f8e8a0" opacity={0.1 + 0.03 * Math.sin(t * 4)} />
  </Svg>
);

/** Pantano: árboles torcidos, niebla y agua verde. */
export const Pantano: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#7a8a7a" />
    {Array.from({ length: 9 }).map((_, i) => {
      const x = L + 80 + i * 230;
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <path d={`M ${x} 1300 Q ${x + 30} 900 ${x - 20} 500 L ${x + 30} 500 Q ${x + 70} 900 ${x + 50} 1300 Z`} fill="#4a3e30" />
          <ellipse cx={x + 10} cy={480} rx={110} ry={70} fill="#3a5a3a" />
          <path d={`M ${x - 40} 520 q -10 80 0 160 M ${x + 60} 520 q 10 90 0 180`} stroke="#5a7a4a" strokeWidth={4} fill="none" />
        </g>
      );
    })}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#4a5a3a" />
    {Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={L + 200 + i * 400} cy={1500 + (i % 2) * 120} rx={220} ry={50} fill="#3a4a30" opacity={0.8} />)}
    <rect x={L} y={900} width={WW} height={500} fill="#c8d0c8" opacity={0.18 + 0.04 * Math.sin(t)} />
  </Svg>
);

/** Interior de la casa rodante: oscuro, una ventanita con muertos afuera. */
export const RodanteAdentro: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#2a2620" />
    <rect x={L} y={300} width={WW} height={1050} fill="#5a4c3c" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={340} y={520} width={400} height={260} rx={30} fill="#3a4a5a" />
      <rect x={-200} y={1000} width={500} height={160} fill="#7a5a3a" />
      <rect x={780} y={980} width={400} height={180} fill="#6a6a5a" />
    </g>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${420 + i * 120 + Math.sin(t * 2 + i) * 10} 700)`}>
        <circle cx={0} cy={0} r={34} fill="#7a9a6a" />
        <circle cx={-10} cy={-6} r={5} fill="#141418" />
        <circle cx={10} cy={-6} r={5} fill="#141418" />
      </g>
    ))}
    <rect x={L} y={1350} width={WW} height={H - 1350} fill="#3a3028" />
  </Svg>
);

/** Enfermería de Hilltop: camas en fila. */
export const Enfermeria: React.FC<{ t: number; dark?: boolean }> = ({ t, dark }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={dark ? "#1e2228" : "#d8d0c0"} />
    <rect x={L} y={1300} width={WW} height={H - 1300} fill={dark ? "#2a2a28" : "#9a8a6a"} />
    {[-200, 260, 720, 1180].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={x - 180} y={1240} width={360} height={90} fill={dark ? "#5a6070" : "#f4f0e8"} />
        <rect x={x - 200} y={1160} width={30} height={260} fill="#8a8a90" />
        <rect x={x + 170} y={1220} width={30} height={200} fill="#8a8a90" />
      </g>
    ))}
    <rect x={380} y={300} width={320} height={300} fill={dark ? "#24304a" : "#9ac0d8"} stroke={INK} strokeWidth={6} />
    {dark ? <circle cx={540} cy={420} r={60} fill="#f8f0c8" opacity={0.1 + 0.03 * Math.sin(t * 3)} /> : null}
  </Svg>
);

/** Campo abierto para la batalla final. */
export const CampoBatalla: React.FC<{ t: number; smoke?: number }> = ({ t, smoke = 0 }) => (
  <Svg>
    <defs>
      <linearGradient id="cb9" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c8b8a0" />
        <stop offset="1" stopColor="#e8dcc0" />
      </linearGradient>
    </defs>
    <rect x={L} y={0} width={WW} height={H} fill="url(#cb9)" />
    <path d={`M ${L} 1100 Q 300 1000 700 1080 T ${L + WW} 1060 L ${L + WW} ${H} L ${L} ${H} Z`} fill="#8a9a5a" />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={L + rnd("cbx" + i) * WW} y1={1300 + rnd("cby" + i) * 500} x2={L + rnd("cbx" + i) * WW + 6} y2={1280 + rnd("cby" + i) * 500} stroke="#5a6a3a" strokeWidth={4} />)}
    {smoke > 0 ? Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={100 + i * 180 + Math.sin(t + i) * 30} cy={900 - ((t * 30 + i * 60) % 400)} r={70 + i * 8} fill="#7a7a7a" opacity={0.3 * smoke} />) : null}
  </Svg>
);

/* ---------------- objetos ---------------- */

/** Llamas para Alexandria incendiada (se usan en fx). */
export const Llamas: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => (
  <>
    {Array.from({ length: 9 }).map((_, i) => {
      const x = 40 + i * 125;
      const h = 160 + 60 * Math.sin(t * 7 + i * 1.7);
      return (
        <g key={i} opacity={0.85 * k}>
          <path d={`M ${x - 50} 1180 Q ${x - 30} ${1180 - h} ${x} ${1180 - h - 40} Q ${x + 30} ${1180 - h} ${x + 50} 1180 Z`} fill="#e8502a" />
          <path d={`M ${x - 26} 1180 Q ${x - 10} ${1180 - h * 0.6} ${x} ${1180 - h * 0.7} Q ${x + 10} ${1180 - h * 0.6} ${x + 26} 1180 Z`} fill="#f4c040" />
        </g>
      );
    })}
    {Array.from({ length: 5 }).map((_, i) => <circle key={"h" + i} cx={150 + i * 200 + Math.sin(t + i) * 20} cy={700 - ((t * 50 + i * 80) % 500)} r={60} fill="#3a3a3a" opacity={0.35 * k} />)}
  </>
);

/** Ametralladora sobre trípode. */
export const Ametralladora: React.FC<{ x: number; y?: number; t: number; fire?: boolean }> = ({ x, y = 1640, t, fire }) => (
  <g transform={`translate(${x} ${y}) scale(-1.4 1.4)`} stroke={INK} strokeWidth={4}>
    <path d="M -40 0 L 0 -60 L 40 0" fill="none" strokeWidth={8} />
    <rect x={-60} y={-90} width={160} height={36} rx={6} fill="#3a3a40" />
    <rect x={100} y={-80} width={90} height={14} fill="#2a2a2a" />
    {fire && Math.sin(t * 40) > 0 ? <polygon points="190,-73 240,-90 230,-73 240,-56" fill="#f4c040" stroke="none" /> : null}
  </g>
);

/** Avioncito de juguete con parlante. */
export const Avioncito: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} stroke={INK} strokeWidth={4}>
    <ellipse cx={0} cy={0} rx={90} ry={22} fill="#e8e0d0" />
    <polygon points="-20,-4 30,-4 10,-70 -10,-70" fill="#c84a3a" />
    <polygon points="-20,4 30,4 10,70 -10,70" fill="#c84a3a" />
    <polygon points="-90,0 -70,-36 -60,0" fill="#4a8ac8" />
  </g>
);

/** Contenedor de metal (la "celda" de Jadis). */
export const Contenedor: React.FC<{ x: number; y?: number; open?: number }> = ({ x, y = 1700, open = 0 }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6}>
    <rect x={-300} y={-360} width={600} height={360} fill="#8a4a2a" />
    {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-280 + i * 70} y1={-350} x2={-280 + i * 70} y2={-10} strokeWidth={4} />)}
    <rect x={-80} y={-340} width={160} height={330} fill={open > 0 ? "#1a1a1a" : "#7a3a1a"} />
  </g>
);

export const Carta: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-60} width={66} height={60} fill="#f4f0e0" />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={4} y1={-48 + i * 12} x2={50} y2={-48 + i * 12} strokeWidth={2} />)}
  </g>
);

export const Granada: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <ellipse cx={20} cy={-24} rx={18} ry={24} fill="#4a5a3a" />
    <rect x={12} y={-54} width={16} height={10} fill="#8a8a8a" />
  </g>
);

export const Vidrio: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <polygon points="0,0 30,-90 46,-20" fill="#c8e0f0" opacity={0.85} />
  </g>
);
