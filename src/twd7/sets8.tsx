/** Escenarios y objetos de la T7 (el Reino, el Santuario, la celda, Oceanside, el basural, la feria, la casita de Carol…) y Shiva. */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

const Cielo: React.FC<{ night?: boolean; dusk?: boolean; gray?: boolean }> = ({ night, dusk, gray }) => {
  const id = `sky8${night ? "n" : dusk ? "d" : gray ? "g" : ""}`;
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#0a1022" : dusk ? "#d87a4a" : gray ? "#7a8088" : "#9cc4e0"} />
          <stop offset="1" stopColor={night ? "#24304a" : dusk ? "#f4c070" : gray ? "#b8bcc0" : "#dcecf0"} />
        </linearGradient>
      </defs>
      <rect x={L} y={0} width={WW} height={H} fill={`url(#${id})`} />
      {night ? Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={L + rnd("st8" + i) * WW} cy={rnd("sy8" + i) * 700} r={1.5 + rnd("sr8" + i) * 2} fill="#fff" opacity={0.7} />) : null}
    </>
  );
};

/** El Reino: patio de una escuela vieja, banderines, huerta. */
export const Reino: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Cielo />
    <g stroke={INK} strokeWidth={6}>
      <rect x={-200} y={560} width={1480} height={620} fill="#c88a5a" />
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-140 + i * 200} y={640} width={110} height={140} fill="#9ac0d8" />)}
      {Array.from({ length: 7 }).map((_, i) => <rect key={"b" + i} x={-140 + i * 200} y={860} width={110} height={140} fill="#9ac0d8" />)}
      <rect x={460} y={1020} width={160} height={160} fill="#6a3a2a" />
      <rect x={300} y={480} width={480} height={90} fill="#5a3a6a" />
    </g>
    <text x={540} y={545} textAnchor="middle" fontSize={56} fontWeight={900} fill="#f4d040">EL REINO</text>
    <path d={`M ${L} 420 Q 540 ${500 + Math.sin(t) * 6} 1540 420`} stroke="#5a5a5a" strokeWidth={4} fill="none" />
    {Array.from({ length: 16 }).map((_, i) => {
      const x = L + 60 + i * 120;
      const y = 420 + Math.sin(((x - L) / WW) * Math.PI) * 78;
      return <polygon key={i} points={`${x - 26},${y} ${x + 26},${y} ${x},${y + 50}`} fill={["#c84a3a", "#f4d040", "#4a8ac8", "#6ab84a"][i % 4]} stroke={INK} strokeWidth={3} />;
    })}
    <rect x={L} y={1180} width={WW} height={H - 1180} fill="#8a9a5a" />
    {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={L + 100 + i * 200} cy={1560 + (i % 2) * 70} rx={60} ry={24} fill="#4a8a3a" stroke={INK} strokeWidth={3} />)}
  </Svg>
);

/** Sala del trono del Reino (un teatro de escuela). */
export const Trono: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#3a2430" />
    <g stroke={INK} strokeWidth={6}>
      <path d={`M ${L} 0 L ${L + 420} 0 Q ${L + 330} 700 ${L + 380} 1300 L ${L} 1300 Z`} fill="#8a1a2a" />
      <path d={`M ${L + WW} 0 L ${L + WW - 420} 0 Q ${L + WW - 330} 700 ${L + WW - 380} 1300 L ${L + WW} 1300 Z`} fill="#8a1a2a" />
      <rect x={L} y={1150} width={WW} height={150} fill="#7a5434" />
      <rect x={420} y={760} width={240} height={400} rx={30} fill="#c8a040" />
      <rect x={450} y={880} width={180} height={180} fill="#8a1a2a" />
      <path d="M 420 760 L 460 680 L 500 760 L 540 660 L 580 760 L 620 680 L 660 760" fill="#f4d040" />
    </g>
    {[0, 1].map((i) => <circle key={i} cx={i ? 1000 : 80} cy={300} r={140} fill="#f8e0a0" opacity={0.08 + 0.02 * Math.sin(t * 2 + i)} />)}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#5a3a24" />
  </Svg>
);

/** El Santuario por fuera: fábrica gigante con reja. */
export const Santuario: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => (
  <Svg>
    <Cielo night={night} gray={!night} />
    <g stroke={INK} strokeWidth={6}>
      <rect x={-300} y={500} width={1700} height={700} fill="#6a6a70" />
      <rect x={-300} y={440} width={1700} height={70} fill="#4a4a50" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-260 + i * 170} y={560} width={120} height={100} fill={night ? (i % 3 ? "#1a1a24" : "#f8e090") : "#3a4048"} />)}
      <rect x={1100} y={200} width={90} height={300} fill="#5a5a60" />
      <rect x={1240} y={260} width={70} height={240} fill="#5a5a60" />
      <rect x={420} y={860} width={240} height={340} fill="#3a3a40" />
    </g>
    {[0, 1, 2].map((i) => <circle key={i} cx={1145 + Math.sin(t + i) * 20} cy={180 - ((t * 40 + i * 70) % 200)} r={30 + i * 10} fill="#9a9aa0" opacity={0.4} />)}
    <text x={540} y={490} textAnchor="middle" fontSize={44} fontWeight={900} fill="#d8d8d0" opacity={0.7}>SANTUARIO</text>
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#4a4a44" />
    <g stroke="#3a3a3a" strokeWidth={4} opacity={0.85}>
      <line x1={L} y1={1260} x2={L + WW} y2={1260} strokeWidth={6} />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={L + i * 50} y1={1260} x2={L + i * 50} y2={1480} />)}
      <line x1={L} y1={1480} x2={L + WW} y2={1480} strokeWidth={6} />
    </g>
  </Svg>
);

/** El Santuario por dentro: galpón con balcón y obreros. */
export const SantuarioHall: React.FC<{ t: number; kneel?: boolean }> = ({ t, kneel }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#4a4a48" />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={L + i * 260} y={0} width={30} height={1300} fill="#3a3a38" />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={L} y={700} width={WW} height={40} fill="#5a5a58" />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={L + i * 70} y1={620} x2={L + i * 70} y2={700} strokeWidth={4} />)}
      <line x1={L} y1={620} x2={L + WW} y2={620} strokeWidth={6} />
    </g>
    {[0, 1, 2].map((i) => <rect key={i} x={200 + i * 300} y={60} width={120} height={30} fill="#f8f0c8" opacity={0.8} />)}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#5a5a50" />
    {Array.from({ length: 14 }).map((_, i) => {
      const x = L + 80 + i * 140;
      const y = kneel ? 1520 : 1460;
      return (
        <g key={i} transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} opacity={0.85}>
          <rect x={-22} y={kneel ? -70 : -120} width={44} height={kneel ? 50 : 80} rx={10} fill={["#6a5a4a", "#4a5a6a", "#5a4a4a"][i % 3]} />
          <circle cx={0} cy={kneel ? -90 : -140} r={20} fill="#e8c4a4" />
        </g>
      );
    })}
    <circle cx={540} cy={400} r={300} fill="#f8f0c8" opacity={0.04 + 0.01 * Math.sin(t * 3)} />
  </Svg>
);

/** Celda oscura de Daryl: puerta de metal, un rayo de luz por debajo. */
export const CeldaOscura: React.FC<{ t: number; open?: number }> = ({ t, open = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#141418" />
    <rect x={260} y={420} width={560} height={900} fill="#2a2a30" stroke="#3a3a40" strokeWidth={10} />
    <rect x={480} y={560} width={120} height={20} fill="#3a3a40" />
    <rect x={260} y={1300} width={560} height={14} fill="#f8f0c8" opacity={0.7} />
    <polygon points={`260,1314 820,1314 ${1000 + open * 200},${H} ${L + 600 - open * 200},${H}`} fill="#f8f0c8" opacity={0.06 + open * 0.2} />
    <rect x={L} y={1320} width={WW} height={H - 1320} fill="#1a1a1e" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={700 + Math.sin(t * 8 + i) * 4} y={300 + i * 24} width={8} height={8} fill="#f4d040" opacity={0.25} />)}
  </Svg>
);

/** Oceanside: casitas de playa con el mar detrás. */
export const Oceanside: React.FC<{ t: number; night?: boolean; fireworks?: number }> = ({ t, night, fireworks = 0 }) => (
  <Svg>
    <Cielo night={night} />
    {fireworks > 0
      ? [0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${200 + i * 340} ${300 + i * 60})`}>
            {Array.from({ length: 12 }).map((_, k) => {
              const a = (k / 12) * Math.PI * 2;
              const r = 40 + ((t * 120 + i * 50) % 140);
              return <circle key={k} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={6} fill={["#ff6a4a", "#f4d040", "#6ad0ff"][i]} opacity={fireworks * (1 - r / 200)} />;
            })}
          </g>
        ))
      : null}
    <rect x={L} y={800} width={WW} height={260} fill={night ? "#1a2a44" : "#4a8ab8"} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${L + i * 360 + ((t * 30) % 360)} ${860 + i * 30} q 40 -14 80 0`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.4} />)}
    <rect x={L} y={1060} width={WW} height={H - 1060} fill="#e8d8a8" />
    {[-260, 120, 500, 880].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={x} y={900} width={280} height={260} fill={["#e8f0f4", "#f4e8d8", "#d8e8f0", "#f0e8e0"][i]} />
        <polygon points={`${x - 20},910 ${x + 140},800 ${x + 300},910`} fill={["#4a8ab8", "#c84a3a", "#6ab84a", "#e8a84a"][i]} />
        <rect x={x + 100} y={1040} width={80} height={120} fill="#7a5a3a" />
        <rect x={x + 30} y={950} width={60} height={60} fill={night ? "#f8e090" : "#9ac0d8"} />
      </g>
    ))}
  </Svg>
);

/** Basural de los Carroñeros: montañas de chatarra. */
export const Basural: React.FC<{ t: number; pit?: boolean }> = ({ t, pit }) => (
  <Svg>
    <Cielo gray />
    {Array.from({ length: 6 }).map((_, i) => {
      const x = L + i * 380;
      return (
        <g key={i}>
          <path d={`M ${x - 80} 1200 L ${x + 120} ${560 + (i % 2) * 120} L ${x + 380} 1200 Z`} fill={["#6a6058", "#5a5a5a", "#7a6a5a"][i % 3]} stroke={INK} strokeWidth={5} />
          {Array.from({ length: 8 }).map((_, k) => (
            <rect key={k} x={x + rnd(`bx${i}${k}`) * 260} y={800 + rnd(`by${i}${k}`) * 340} width={30 + rnd(`bw${i}${k}`) * 50} height={16 + rnd(`bh${i}${k}`) * 30} fill={["#8a3a2a", "#3a5a8a", "#c8a040", "#4a4a4a"][(i + k) % 4]} stroke={INK} strokeWidth={3} transform={`rotate(${rnd(`br${i}${k}`) * 60 - 30} ${x + 100} 1000)`} />
          ))}
        </g>
      );
    })}
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#5a5048" />
    {pit ? <ellipse cx={540} cy={1500} rx={520} ry={180} fill="#3a3430" stroke={INK} strokeWidth={6} /> : null}
    {Array.from({ length: 4 }).map((_, i) => <circle key={i} cx={200 + i * 260} cy={700 - ((t * 20 + i * 50) % 300)} r={30} fill="#8a8a8a" opacity={0.2} />)}
  </Svg>
);

/** Feria abandonada con rueda de la fortuna. */
export const Feria: React.FC<{ t: number; broken?: boolean }> = ({ t, broken }) => (
  <Svg>
    <Cielo dusk />
    <g stroke={INK} strokeWidth={6} transform={`rotate(${broken ? 8 : 0} 760 1180)`}>
      <circle cx={760} cy={700} r={420} fill="none" strokeWidth={10} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + t * 0.05;
        return (
          <g key={i}>
            <line x1={760} y1={700} x2={760 + Math.cos(a) * 420} y2={700 + Math.sin(a) * 420} strokeWidth={4} />
            <rect x={760 + Math.cos(a) * 420 - 34} y={700 + Math.sin(a) * 420} width={68} height={50} rx={10} fill={["#c84a3a", "#f4d040", "#4a8ac8"][i % 3]} />
          </g>
        );
      })}
      <path d="M 560 1180 L 760 700 L 960 1180" fill="none" strokeWidth={14} />
    </g>
    <g stroke={INK} strokeWidth={5}>
      <polygon points="-300,1180 -140,940 20,1180" fill="#e84a6a" />
      <rect x={-300} y={1080} width={320} height={100} fill="#f4e8d8" />
    </g>
    <rect x={L} y={1180} width={WW} height={H - 1180} fill="#7a7a5a" />
  </Svg>
);

/** Casita de Carol: una casa sola en el campo. */
export const CasitaCarol: React.FC<{ t: number; night?: boolean }> = ({ night }) => (
  <Svg>
    <Cielo night={night} />
    <rect x={L} y={1100} width={WW} height={H - 1100} fill={night ? "#2a3020" : "#7a9a4a"} />
    <g stroke={INK} strokeWidth={6}>
      <rect x={300} y={760} width={480} height={400} fill="#e8dcc0" />
      <polygon points="270,770 540,560 810,770" fill="#7a4a3a" />
      <rect x={490} y={980} width={100} height={180} fill="#5a3a2a" />
      <rect x={350} y={840} width={100} height={90} fill={night ? "#f8e090" : "#9ac0d8"} />
      <rect x={630} y={840} width={100} height={90} fill={night ? "#f8e090" : "#9ac0d8"} />
      <rect x={260} y={1150} width={560} height={30} fill="#8a6a4a" />
    </g>
    {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={L + 100 + i * 250} cy={1300 + (i % 3) * 60} r={10} fill={["#f4d040", "#fff", "#e84a6a"][i % 3]} />)}
  </Svg>
);

/* ---------------- objetos ---------------- */

/** Shiva, la tigresa de Ezequiel. Cara amable. */
export const Tigre: React.FC<{ x: number; y?: number; t: number; facing?: number; roar?: boolean }> = ({ x, y = 1600, t, facing = 1, roar }) => (
  <g transform={`translate(${x} ${y}) scale(${facing * 1.6} 1.6)`} stroke={INK} strokeWidth={5}>
    <ellipse cx={0} cy={-90} rx={150} ry={62} fill="#e8963a" />
    {[-90, -40, 10, 60].map((k) => <path key={k} d={`M ${k} -150 q 10 30 0 60`} stroke={INK} strokeWidth={6} fill="none" />)}
    {[-110, -60, 60, 110].map((k) => <rect key={k} x={k - 14} y={-50} width={28} height={50} rx={10} fill="#e8963a" />)}
    <path d={`M -150 -100 q -60 ${-30 + Math.sin(t * 3) * 20} -90 -70`} stroke="#e8963a" strokeWidth={14} fill="none" />
    <g transform="translate(150 -130)">
      <circle cx={0} cy={0} r={58} fill="#e8963a" />
      <circle cx={-34} cy={-46} r={16} fill="#e8963a" />
      <circle cx={34} cy={-46} r={16} fill="#e8963a" />
      <ellipse cx={14} cy={20} rx={30} ry={22} fill="#f8f0e0" />
      <circle cx={-12} cy={-10} r={6} fill={INK} />
      <circle cx={26} cy={-10} r={6} fill={INK} />
      <ellipse cx={18} cy={10} rx={8} ry={6} fill="#5a3020" />
      {roar ? <ellipse cx={18} cy={32} rx={14} ry={10} fill="#7a2020" /> : <path d="M 8 26 q 10 8 20 0" fill="none" strokeWidth={3} />}
      <path d="M -40 0 l -14 -4 M -40 10 l -14 4" strokeWidth={3} />
    </g>
  </g>
);

export const Ataud: React.FC<{ x: number; y?: number; open?: number }> = ({ x, y = 1600, open = 0 }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6}>
    <polygon points="-200,-10 200,-10 170,-130 -170,-130" fill="#6a4a2a" />
    <g transform={`rotate(${-open * 70} -170 -130)`}>
      <polygon points="-170,-130 170,-130 150,-160 -150,-160" fill="#7a5a3a" />
    </g>
  </g>
);

export const Dinamita: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    {[0, 16, 32].map((x) => <rect key={x} x={x} y={-50} width={14} height={50} fill="#c83a2a" />)}
    <path d="M 22 -50 q 10 -20 24 -18" fill="none" />
  </g>
);

export const Corona: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M -30 0 L -30 -30 L -15 -15 L 0 -36 L 15 -15 L 30 -30 L 30 0 Z" fill="#f4d040" />
  </g>
);

export const Basto: React.FC = () => (
  <g stroke={INK} strokeWidth={4}>
    <line x1={0} y1={0} x2={10} y2={-170} stroke="#7a5a3a" strokeWidth={10} />
    <circle cx={10} cy={-176} r={14} fill="#c8a040" />
  </g>
);
