/** Escenarios y objetos de la T9: museo con piso de vidrio, puente en obra, campamento de Susurradores, nieve, lago helado, cementerio, escuela… */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

/** Museo con piso de vidrio; abajo, muertos (siluetas). crack 0..1 */
export const Museo: React.FC<{ t: number; crack?: number }> = ({ t, crack = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8ccb4" />
    {Array.from({ length: 7 }).map((_, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={L + 60 + i * 300} y={300} width={70} height={1000} fill="#eae0cc" />
        <rect x={L + 40 + i * 300} y={270} width={110} height={40} fill="#c8bca4" />
      </g>
    ))}
    <rect x={L} y={200} width={WW} height={70} fill="#b8ac94" stroke={INK} strokeWidth={5} />
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#5a6a72" />
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#9ad0e8" opacity={0.35} />
    {Array.from({ length: 9 }).map((_, i) => (
      <g key={i} opacity={0.45} transform={`translate(${L + 120 + i * 220 + Math.sin(t * 1.5 + i) * 12} ${1640 + (i % 2) * 120})`}>
        <circle cx={0} cy={-70} r={34} fill="#3a4a3a" />
        <rect x={-30} y={-40} width={60} height={110} rx={20} fill="#3a4a3a" />
        <line x1={-30} y1={-30} x2={-60} y2={-90} stroke="#3a4a3a" strokeWidth={14} strokeLinecap="round" />
        <line x1={30} y1={-30} x2={60} y2={-90} stroke="#3a4a3a" strokeWidth={14} strokeLinecap="round" />
      </g>
    ))}
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={L + i * 200} y1={1300} x2={L + i * 200} y2={H} stroke="#e8f4f8" strokeWidth={4} opacity={0.6} />)}
    {crack > 0 ? (
      <g stroke="#ffffff" strokeWidth={5} fill="none" opacity={crack}>
        <path d="M 540 1420 L 470 1500 L 500 1580 M 540 1420 L 620 1480 L 680 1460 M 540 1420 L 560 1540 L 610 1620 M 540 1420 L 440 1410" />
      </g>
    ) : null}
  </Svg>
);

/** Puente de madera en construcción, sobre un río. */
export const Puente: React.FC<{ t: number; boom?: number }> = ({ t, boom = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#a8c8d8" />
    <path d={`M ${L} 1000 Q 200 900 600 980 T ${L + WW} 960 L ${L + WW} 1150 L ${L} 1150 Z`} fill="#6a8a4a" />
    <rect x={L} y={1150} width={WW} height={300} fill="#4a7a9a" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${L + i * 260 + ((t * 30) % 260)} ${1220 + (i % 3) * 70} q 50 -14 100 0`} stroke="#a8d0e8" strokeWidth={5} fill="none" />)}
    {boom < 1 ? (
      <g stroke={INK} strokeWidth={5} opacity={1 - boom}>
        <rect x={L} y={1110} width={WW} height={50} fill="#8a6a4a" />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + 40 + i * 200} y={1160} width={40} height={300} fill="#6a4a2a" />)}
        {Array.from({ length: 10 }).map((_, i) => <line key={"r" + i} x1={L + 60 + i * 200} y1={1110} x2={L + 60 + i * 200} y2={1010} strokeWidth={8} />)}
        <line x1={L} y1={1020} x2={L + WW} y2={1020} strokeWidth={8} />
      </g>
    ) : null}
    {boom > 0 ? (
      <g opacity={Math.max(0, 1 - (boom - 1) * 0.5)}>
        <circle cx={540} cy={1100} r={200 + boom * 200} fill="#f4a030" opacity={0.7} />
        <circle cx={540} cy={1100} r={100 + boom * 120} fill="#f8e070" opacity={0.8} />
      </g>
    ) : null}
    <rect x={L} y={1450} width={WW} height={H - 1450} fill="#7a6a4a" />
  </Svg>
);

/** Campamento de los Susurradores: bosque gris, chozas de pieles, niebla. */
export const CampSusu: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#8a8a82" />
    {Array.from({ length: 10 }).map((_, i) => {
      const x = L + 60 + i * 210;
      return <rect key={i} x={x} y={200 + (i % 3) * 60} width={60} height={1200} fill="#4a4a42" stroke={INK} strokeWidth={4} />;
    })}
    {[0, 1, 2].map((i) => (
      <g key={i} stroke={INK} strokeWidth={5} transform={`translate(${-100 + i * 520} 1420)`}>
        <path d="M -150 0 L 0 -260 L 150 0 Z" fill="#7a6a58" />
        <path d="M -30 0 L 0 -90 L 30 0 Z" fill="#2a2420" />
      </g>
    ))}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#5a5a4a" />
    {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={L + ((i * 400 + t * 40) % WW)} cy={1300 + (i % 3) * 80} rx={260} ry={50} fill="#d8d8d0" opacity={0.25} />)}
  </Svg>
);

/** Nieve: pueblo nevado (Alexandria/Reino) con copos. storm 0..1 */
export const Nieve: React.FC<{ t: number; storm?: number; night?: boolean }> = ({ t, storm = 0.4, night }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#2a3448" : "#c8d4e0"} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} stroke={INK} strokeWidth={5} transform={`translate(${-260 + i * 440} 1250)`}>
        <rect x={-150} y={-260} width={300} height={260} fill={night ? "#5a5a6a" : "#b8a890"} />
        <path d="M -190 -260 L 0 -420 L 190 -260 Z" fill="#f4f8fc" />
        <rect x={-50} y={-200} width={100} height={90} fill={night ? "#f4d880" : "#8ab0c8"} />
      </g>
    ))}
    <rect x={L} y={1250} width={WW} height={H - 1250} fill="#f0f4f8" />
    {Array.from({ length: Math.round(40 + storm * 80) }).map((_, i) => {
      const x = L + ((rnd("nx" + i) * WW + t * (40 + storm * 260)) % WW);
      const y = (rnd("ny" + i) * H + t * (90 + storm * 200)) % H;
      return <circle key={i} cx={x} cy={y} r={4 + rnd("nr" + i) * 6} fill="#ffffff" opacity={0.85} />;
    })}
    {storm > 0.5 ? <rect x={L} y={0} width={WW} height={H} fill="#ffffff" opacity={(storm - 0.5) * 0.5} /> : null}
  </Svg>
);

/** Lago helado. crack 0..1 */
export const LagoHelado: React.FC<{ t: number; crack?: number }> = ({ t, crack = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#b8c8d8" />
    {Array.from({ length: 8 }).map((_, i) => (
      <path key={i} d={`M ${L + i * 260} 1000 L ${L + i * 260 + 70} 760 L ${L + i * 260 + 140} 1000 Z`} fill="#3a5a4a" stroke={INK} strokeWidth={4} />
    ))}
    <rect x={L} y={1000} width={WW} height={H - 1000} fill="#d8eaf4" />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={L + rnd("lx" + i) * WW} y1={1100 + rnd("ly" + i) * 700} x2={L + rnd("lx" + i) * WW + 120} y2={1110 + rnd("ly" + i) * 700} stroke="#ffffff" strokeWidth={4} />)}
    {crack > 0 ? <path d="M 300 1700 L 420 1620 L 520 1660 L 640 1580 L 760 1640" stroke="#4a6a8a" strokeWidth={6} fill="none" opacity={crack} /> : null}
    {Array.from({ length: 50 }).map((_, i) => <circle key={"s" + i} cx={L + ((rnd("sx" + i) * WW + t * 120) % WW)} cy={(rnd("sy" + i) * H + t * 160) % H} r={5} fill="#fff" opacity={0.8} />)}
  </Svg>
);

/** Cementerio de noche (Hilltop). */
export const Cementerio: React.FC<{ t: number; night?: boolean }> = ({ night = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#2a3040" : "#a8b8c8"} />
    <circle cx={800} cy={300} r={80} fill="#f4f0d8" opacity={night ? 0.9 : 0} />
    <rect x={L} y={1150} width={WW} height={H - 1150} fill={night ? "#3a4a3a" : "#6a8a4a"} />
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} stroke={INK} strokeWidth={5} transform={`translate(${L + 100 + i * 250} ${1200 + (i % 2) * 60})`}>
        <path d="M -40 0 L -40 -110 Q 0 -150 40 -110 L 40 0 Z" fill="#8a8a8a" />
      </g>
    ))}
  </Svg>
);

/** Frontera: campo nevado al anochecer con estacas (sin nada encima). */
export const Frontera: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#5a5a6a" />
    <rect x={L} y={1100} width={WW} height={H - 1100} fill="#d8dce4" />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={L + 100 + i * 200} y1={1150} x2={L + 100 + i * 200} y2={850} stroke="#3a3028" strokeWidth={12} />)}
    {Array.from({ length: 40 }).map((_, i) => <circle key={"s" + i} cx={L + ((rnd("fx" + i) * WW + t * 60) % WW)} cy={(rnd("fy" + i) * H + t * 100) % H} r={4} fill="#fff" opacity={0.7} />)}
  </Svg>
);

/* ---------------- objetos ---------------- */

/** Carreta antigua (la del museo). */
export const Carreta: React.FC<{ x: number; y?: number }> = ({ x, y = 1650 }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <rect x={-200} y={-160} width={400} height={110} fill="#8a6a4a" />
    <path d="M -200 -160 Q 0 -360 200 -160 Z" fill="#f0e8d8" />
    <circle cx={-130} cy={-40} r={50} fill="#6a4a2a" />
    <circle cx={130} cy={-40} r={50} fill="#6a4a2a" />
  </g>
);

/** Tronco (el que cae sobre Aaron). */
export const Tronco: React.FC<{ x: number; y?: number; rot?: number }> = ({ x, y = 1600, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} stroke={INK} strokeWidth={5}>
    <rect x={-260} y={-40} width={520} height={80} rx={30} fill="#7a5a3a" />
    <ellipse cx={260} cy={0} rx={24} ry={40} fill="#c8a070" />
  </g>
);

/** Máscara de Susurrador (en la mano). */
export const Mascara: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <ellipse cx={24} cy={-40} rx={26} ry={32} fill="#8a9078" />
    <circle cx={16} cy={-46} r={5} fill="#2a2a2a" />
    <circle cx={32} cy={-46} r={5} fill="#2a2a2a" />
  </g>
);

/** Violín. */
export const Violin: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <ellipse cx={20} cy={-20} rx={18} ry={26} fill="#a85a2a" />
    <rect x={16} y={-80} width={8} height={40} fill="#4a2a1a" />
  </g>
);

/** Perro (el de Daryl). */
export const Perro: React.FC<{ x: number; y?: number; facing?: number }> = ({ x, y = 1640, facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${facing * 1.4} 1.4)`} stroke={INK} strokeWidth={4}>
    <ellipse cx={0} cy={-60} rx={70} ry={34} fill="#3a3028" />
    <circle cx={70} cy={-90} r={30} fill="#3a3028" />
    <path d="M 60 -116 L 70 -140 L 84 -114 Z" fill="#3a3028" />
    <circle cx={80} cy={-96} r={4} fill="#fff" stroke="none" />
    <rect x={-50} y={-34} width={14} height={34} fill="#3a3028" />
    <rect x={36} y={-34} width={14} height={34} fill="#3a3028" />
    <path d="M -70 -64 q -30 -20 -24 -50" fill="none" strokeWidth={8} stroke="#3a3028" />
  </g>
);
