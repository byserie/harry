/** Escenarios y objetos de la T10: playa con satélite, cueva, torre rodeada, isla, parlantes, botas. */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

/** Playa de Oceanside al atardecer; fall 0..1 = satélite cayendo (bola de fuego en el cielo). */
export const Playa: React.FC<{ t: number; fall?: number; dusk?: boolean }> = ({ t, fall = 0, dusk }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={dusk ? "#e8a878" : "#a8d0e8"} />
    <rect x={L} y={900} width={WW} height={300} fill="#3a7aa8" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${L + i * 260 + ((t * 40) % 260)} ${960 + (i % 3) * 70} q 50 -14 100 0`} stroke="#c8e4f4" strokeWidth={5} fill="none" />)}
    <path d={`M ${L} 1200 Q 540 ${1170 + Math.sin(t * 2) * 10} ${L + WW} 1200 L ${L + WW} ${H} L ${L} ${H} Z`} fill="#e8d4a0" />
    {fall > 0 && fall < 1.2 ? (
      <g transform={`translate(${-200 + fall * 900} ${100 + fall * 700})`}>
        <path d="M 0 0 L -260 -200" stroke="#f4a030" strokeWidth={40} opacity={0.6} strokeLinecap="round" />
        <circle cx={0} cy={0} r={46} fill="#f8e070" stroke="#e8502a" strokeWidth={10} />
      </g>
    ) : null}
    {fall >= 1 ? <ellipse cx={900} cy={880} rx={180 + (fall - 1) * 300} ry={120} fill="#5a5a5a" opacity={0.5} /> : null}
  </Svg>
);

/** Cueva oscura con antorchas. hole 0..1 = agujero de luz en el techo. */
export const Cueva: React.FC<{ t: number; hole?: number; closed?: number }> = ({ t, hole = 0, closed = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#2a2622" />
    <path d={`M ${L} 0 L ${L + WW} 0 L ${L + WW} 500 Q 540 260 ${L} 500 Z`} fill="#1a1714" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${L + 80 + i * 230} ${330 + (i % 2) * 60} l 30 110 l 30 -110 Z`} fill="#3a342e" stroke={INK} strokeWidth={4} />)}
    <rect x={L} y={1350} width={WW} height={H - 1350} fill="#3a342e" />
    {[-160, 1240].map((x, i) => (
      <g key={i}>
        <circle cx={x} cy={900} r={260} fill="#f4a030" opacity={0.12 + 0.04 * Math.sin(t * 9 + i)} />
        <rect x={x - 8} y={900} width={16} height={80} fill="#5a3a1a" />
        <path d={`M ${x - 18} 900 Q ${x} ${840 - 10 * Math.sin(t * 11 + i)} ${x + 18} 900 Z`} fill="#f4c040" />
      </g>
    ))}
    {hole > 0 ? (
      <g opacity={hole}>
        <ellipse cx={540} cy={180} rx={120} ry={50} fill="#f4f0d8" />
        <path d="M 420 180 L 660 180 L 800 1500 L 280 1500 Z" fill="#f4f0d8" opacity={0.18} />
      </g>
    ) : null}
    {closed > 0 ? <rect x={L} y={0} width={WW} height={H} fill="#000" opacity={closed * 0.4} /> : null}
  </Svg>
);

/** Torre de hospital abandonado; horde 0..1 = muertos alrededor; music 0..1 = notas que se alejan. */
export const Torre: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#2a3040" : "#b8b0a0"} />
    <g stroke={INK} strokeWidth={6}>
      <rect x={300} y={200} width={480} height={1150} fill="#8a8478" />
      {Array.from({ length: 6 }).map((_, r) =>
        [0, 1, 2].map((c) => <rect key={r + "-" + c} x={340 + c * 150} y={260 + r * 170} width={100} height={110} fill={night ? (rnd("tw" + r + c) > 0.6 ? "#f4d880" : "#3a3a42") : "#4a5058"} />),
      )}
      <rect x={480} y={1220} width={120} height={130} fill="#3a2a1a" />
    </g>
    <rect x={L} y={1350} width={WW} height={H - 1350} fill="#6a6a5a" />
    {Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={L + ((i * 420 + t * 30) % WW)} cy={1300 + (i % 2) * 60} rx={240} ry={40} fill="#d8d8d0" opacity={0.2} />)}
  </Svg>
);

/** Isla de Virgil: muelle, mar y edificio viejo. */
export const Isla: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#b8c8d0" />
    <rect x={L} y={950} width={WW} height={H - 950} fill="#4a7a98" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${L + i * 220 + ((t * 30) % 220)} ${1000 + (i % 4) * 160} q 50 -14 100 0`} stroke="#a8d0e8" strokeWidth={5} fill="none" />)}
    <g stroke={INK} strokeWidth={6}>
      <path d={`M ${L} 1150 Q 200 880 900 1000 L 1540 1150 Z`} fill="#7a8a5a" />
      <rect x={60} y={720} width={420} height={330} fill="#c8bca4" />
      <path d="M 40 720 L 270 580 L 500 720 Z" fill="#8a5a4a" />
      <rect x={130} y={800} width={80} height={80} fill="#3a4048" />
      <rect x={330} y={800} width={80} height={80} fill="#3a4048" />
      <rect x={L} y={1350} width={WW} height={40} fill="#8a6a4a" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + 40 + i * 200} y={1390} width={30} height={200} fill="#6a4a2a" />)}
    </g>
  </Svg>
);

/* ---------------- objetos ---------------- */

/** Satélite caído y humeante. */
export const Satelite: React.FC<{ x: number; y?: number; t: number }> = ({ x, y = 1600, t }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <rect x={-70} y={-120} width={140} height={110} fill="#a8aab0" />
    <rect x={-250} y={-90} width={170} height={60} fill="#3a5a9a" />
    <rect x={80} y={-90} width={170} height={60} fill="#3a5a9a" />
    {[0, 1, 2].map((i) => <circle key={i} cx={-20 + i * 30 + Math.sin(t * 2 + i) * 10} cy={-170 - ((t * 60 + i * 50) % 180)} r={34} fill="#5a5a5a" opacity={0.45} stroke="none" />)}
  </g>
);

/** Auto con parlantes (el plan de la música). */
export const Parlantes: React.FC<{ x: number; y?: number; t: number; on?: boolean }> = ({ x, y = 1640, t, on = true }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <rect x={-220} y={-150} width={440} height={110} rx={20} fill="#8a3a3a" />
    <rect x={-140} y={-230} width={260} height={90} rx={16} fill="#a84a4a" />
    <circle cx={-130} cy={-30} r={40} fill="#2a2a2a" />
    <circle cx={130} cy={-30} r={40} fill="#2a2a2a" />
    <rect x={-60} y={-320} width={120} height={90} fill="#2a2a2a" />
    <circle cx={0} cy={-275} r={30} fill="#5a5a5a" />
    {on ? [0, 1, 2].map((i) => <text key={i} x={80 + i * 70} y={-320 - ((t * 120 + i * 60) % 200)} fontSize={60} fill="#f4c040" stroke="none" opacity={0.9}>♪</text>) : null}
  </g>
);

/** Botas de Rick. */
export const Botas: React.FC<{ x: number; y?: number }> = ({ x, y = 1640 }) => (
  <g transform={`translate(${x} ${y}) scale(1.5)`} stroke={INK} strokeWidth={4}>
    <path d="M -60 0 L -60 -90 L -30 -90 L -30 -20 L 0 -10 L 0 0 Z" fill="#6a4a2a" />
    <path d="M 10 0 L 10 -90 L 40 -90 L 40 -20 L 70 -10 L 70 0 Z" fill="#6a4a2a" />
  </g>
);

/** Muñeco de vudú/cabeza en bolsa: bolsa de tela cerrada. */
export const BolsaCabeza: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M 10 -10 Q 0 -70 30 -80 Q 60 -70 50 -10 Z" fill="#8a7a5a" />
    <line x1={20} y1={-74} x2={40} y2={-74} strokeWidth={5} />
  </g>
);
