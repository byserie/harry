import React from "react";
import { AbsoluteFill, random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { FONT } from "../lib/font";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;
const Dk: React.FC<{ a: number }> = ({ a }) => <rect x={L} y={-200} width={WW} height={H + 400} fill="#000010" opacity={a} />;
const Gl = () => (
  <defs>
    <filter id="twg" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="10" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);
const flick = (t: number) => (rnd(`fl${Math.floor(t * 10)}`) < 0.12 ? 0.3 : 1);

/** Zombi sencillo (silueta verde) para hordas de fondo. */
const MiniZ: React.FC<{ x: number; y: number; t: number; i: number; s?: number }> = ({ x, y, t, i, s = 1 }) => (
  <g transform={`translate(${x + Math.sin(t * 1.5 + i) * 10} ${y}) scale(${s}) rotate(${Math.sin(t * 2 + i) * 6})`} stroke={INK} strokeWidth={4}>
    <rect x={-22} y={-110} width={44} height={80} rx={10} fill={["#6a6a5a", "#5a4a6a", "#4a5a7a", "#7a5a4a"][i % 4]} />
    <rect x={-18} y={-30} width={14} height={50} fill="#3a3a3a" />
    <rect x={4} y={-30} width={14} height={50} fill="#3a3a3a" />
    <circle cx={0} cy={-132} r={24} fill="#8ab07a" />
    <rect x={18} y={-104} width={46} height={12} rx={6} fill="#8ab07a" transform="rotate(-10 18 -104)" />
    <circle cx={8} cy={-136} r={4} fill="#f0f0d0" />
  </g>
);

// ---------------------------------------------------------------- tiroteo (pueblo de día)
export const Pueblo: React.FC<{ t: number; shot?: number }> = ({ t, shot = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#9ad0f0" />
    {Array.from({ length: 7 }).map((_, i) => (
      <circle key={i} cx={L + i * 320} cy={1000} r={170} fill="#5a8a3a" />
    ))}
    <rect x={L} y={1150} width={WW} height={400} fill="#5a5a62" />
    <rect x={L} y={1330} width={WW} height={14} fill="#f0e060" />
    <g transform="translate(-100 1300)" stroke={INK} strokeWidth={6}>
      <rect x={-200} y={-160} width={420} height={130} rx={20} fill="#f4f4f0" />
      <rect x={-200} y={-100} width={420} height={30} fill="#3a3a42" />
      <rect x={-60} y={-200} width={120} height={40} fill="#c8302e" />
      <circle cx={-120} cy={-20} r={44} fill="#1a1a20" />
      <circle cx={140} cy={-20} r={44} fill="#1a1a20" />
    </g>
    <rect x={L} y={1550} width={WW} height={H - 1550} fill="#7a9a5a" />
    {shot > 0 ? <circle cx={760} cy={1180} r={60 * shot} fill="#ffe08a" opacity={1 - shot} filter="none" /> : null}
    {void t}
  </Svg>
);

// ---------------------------------------------------------------- hospital
export const HospitalCuarto: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#b8c8c0" />
    <rect x={L} y={0} width={WW} height={H} fill="#000" opacity={0.15 * (1 - flick(t))} />
    <rect x={200} y={180} width={500} height={24} rx={10} fill="#f8fff0" opacity={flick(t)} filter="url(#twg)" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={-300} y={1150} width={900} height={60} fill="#e8e8e8" />
      <rect x={-300} y={1080} width={200} height={90} rx={30} fill="#f4f4f4" />
      <rect x={-320} y={980} width={30} height={420} fill="#9aa0a8" />
      <rect x={580} y={980} width={30} height={420} fill="#9aa0a8" />
      {/* mesa con flores marchitas */}
      <rect x={800} y={1100} width={240} height={30} fill="#8a6a4a" />
      <rect x={880} y={1020} width={60} height={80} fill="#c8d8e8" />
      <path d="M 900 1020 q -30 -60 -70 -40 M 920 1020 q 10 -70 50 -60 M 910 1020 q -5 -80 -20 -100" stroke="#6a5a3a" strokeWidth={6} fill="none" />
      <circle cx={830} cy={980} r={14} fill="#8a6a4a" />
      <circle cx={970} cy={960} r={14} fill="#7a5a3a" />
    </g>
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#9aa8a0" />
    <Dk a={0.12} />
  </Svg>
);

export const HospitalPasillo: React.FC<{ t: number; hands?: number }> = ({ t, hands = 0 }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#a8b8b0" />
    <path d={`M ${L} 1400 L 540 900 L 1540 1400 Z`} fill="#8a988e" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={340 + i * 30} y={200 + i * 120} width={400 - i * 60} height={18} rx={8} fill="#f8fff0" opacity={rnd(`h${i}${Math.floor(t * 8)}`) < 0.15 ? 0.2 : 1} filter="url(#twg)" />
    ))}
    {/* puerta doble encadenada */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={200} y={500} width={680} height={900} fill="#8a9a92" />
      <line x1={540} y1={500} x2={540} y2={1400} />
      <path d="M 300 900 L 780 1000 M 300 1000 L 780 900" stroke="#8a8a8a" strokeWidth={18} />
      <rect x={500} y={920} width={80} height={70} rx={10} fill="#6a6a6a" />
    </g>
    <text x={540} y={680} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill="#c8102e" transform="rotate(-4 540 680)">NO ABRIR</text>
    <text x={540} y={800} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={84} fill="#c8102e" transform="rotate(3 540 800)">MUERTOS ADENTRO</text>
    {hands > 0
      ? [0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${528 + Math.sin(t * 3 + i) * 6} ${1080 + i * 90})`} opacity={hands}>
            <path d="M 0 0 l 40 -10 l 12 -14 m -12 14 l 16 -2 m -16 2 l 14 10" stroke="#8ab07a" strokeWidth={14} strokeLinecap="round" fill="none" />
          </g>
        ))
      : null}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#7a887e" />
    <Dk a={0.18} />
  </Svg>
);

export const Estacionamiento: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8c8a0" />
    <rect x={-100} y={500} width={1280} height={700} fill="#c8c0b0" stroke={INK} strokeWidth={6} />
    <text x={540} y={620} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill="#c8102e">HOSPITAL</text>
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#6a6a70" />
    {Array.from({ length: 16 }).map((_, i) => (
      <path key={i} d={`M ${-380 + (i % 8) * 250} ${1340 + Math.floor(i / 8) * 200} q 90 -40 180 0 l 0 30 q -90 20 -180 0 Z`} fill="#f0ece0" stroke={INK} strokeWidth={4} />
    ))}
  </Svg>
);

// ---------------------------------------------------------------- casa vacía / puerta con mirilla
export const CasaVacia: React.FC<{ t: number; albums?: boolean }> = ({ albums = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8b898" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={-200} y={600} width={600} height={500} fill="#7a5a3a" />
      {[0, 1, 2].map((r) => (
        <rect key={r} x={-200} y={760 + r * 160} width={600} height={14} fill="#5a3a22" />
      ))}
      {albums ? null : [0, 1, 2, 3].map((i) => <rect key={i} x={-170 + i * 120} y={660} width={60} height={100} fill="#c8302e" opacity={0.25} strokeDasharray="10 8" />)}
      <rect x={600} y={680} width={420} height={300} fill="#8ac0e0" />
      <rect x={-300} y={1200} width={700} height={200} rx={30} fill="#6a5a7a" />
    </g>
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#8a6a4a" />
  </Svg>
);

/** Vista por la mirilla: ojo de pez con la esposa de Morgan afuera. */
export const Mirilla: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
    <svg width={1080} height={1920}>
      <defs>
        <clipPath id="ojo">
          <circle cx={540} cy={960} r={460} />
        </clipPath>
        <radialGradient id="vig" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.9" />
        </radialGradient>
      </defs>
      <g clipPath="url(#ojo)">
        <rect x={0} y={0} width={1080} height={1920} fill="#0a1020" />
        <rect x={0} y={1100} width={1080} height={400} fill="#1a1a22" />
        <g transform={`translate(${540 + Math.sin(t * 0.8) * 120} 1220) scale(2.2)`}>
          <MiniZ x={0} y={0} t={t} i={1} />
        </g>
        <circle cx={540} cy={960} r={460} fill="url(#vig)" />
      </g>
      <circle cx={540} cy={960} r={460} fill="none" stroke="#2a2a2a" strokeWidth={30} />
    </svg>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- comisaría
export const Comisaria: React.FC<{ t: number; steam?: number }> = ({ t, steam = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8c0a8" />
    <rect x={L} y={300} width={WW} height={110} fill="#3a4a6a" />
    <text x={540} y={380} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={66} fill="#e8d080">KING COUNTY SHERIFF</text>
    <g stroke={INK} strokeWidth={6}>
      <rect x={-300} y={560} width={560} height={700} fill="#5a5a62" />
      {[0, 1, 2, 3].map((r) => (
        <rect key={r} x={-280} y={600 + r * 160} width={520} height={20} fill="#3a3a42" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={-260 + i * 100} y={630} width={24} height={120} fill="#2a2a2a" />
      ))}
      <rect x={500} y={1180} width={600} height={60} fill="#7a5a3a" />
      <path d="M 560 1180 q 120 -80 240 0 Z" fill="#2a3a2a" />
    </g>
    {steam > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M ${900 + i * 60} ${560 - ((t * 60 + i * 40) % 120)} q 20 -40 0 -80`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.4 * steam} />) : null}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#8a8a80" />
  </Svg>
);

/** Radio de mano (walkie) a pantalla completa. */
export const Radio: React.FC<{ t: number; on?: number }> = ({ t, on = 1 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <g transform="translate(540 1050)" stroke={INK} strokeWidth={10}>
      <rect x={90} y={-560} width={36} height={260} rx={14} fill="#2a2a2a" />
      <rect x={-200} y={-320} width={400} height={640} rx={60} fill="#3a3a3a" />
      <rect x={-140} y={-260} width={280} height={160} rx={20} fill={on ? "#7aff9a" : "#1a2a1a"} opacity={on ? 0.75 + 0.25 * Math.sin(t * 12) : 1} />
      {Array.from({ length: 5 }).map((_, i) => (
        <rect key={i} x={-130} y={-40 + i * 50} width={260} height={16} rx={8} fill="#1a1a1a" />
      ))}
    </g>
  </svg>
);

// ---------------------------------------------------------------- parque con la caminante sin piernas
export const Parque: React.FC<{ t: number; crawl?: number }> = ({ t, crawl = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8d8e0" />
    {Array.from({ length: 6 }).map((_, i) => (
      <circle key={i} cx={L + i * 380} cy={1000} r={200} fill="#6a8a4a" />
    ))}
    <rect x={L} y={1150} width={WW} height={H - 1150} fill="#9ab86a" />
    {/* bicicleta tirada */}
    <g stroke={INK} strokeWidth={6} fill="none" transform="translate(1100 1360)">
      <circle cx={-70} cy={0} r={50} />
      <circle cx={70} cy={0} r={50} />
      <path d="M -70 0 L 0 -50 L 70 0 L 10 0 Z" stroke="#c8302e" strokeWidth={8} />
    </g>
    {crawl > 0 ? (
      <g transform={`translate(${720 - crawl * 120} 1420)`} stroke={INK} strokeWidth={5}>
        <rect x={-80} y={-40} width={140} height={60} rx={20} fill="#6a5a6a" />
        <circle cx={-110} cy={-30} r={30} fill="#90b880" />
        <path d={`M -60 -30 l -60 ${-30 + Math.sin(t * 3) * 14}`} stroke="#90b880" strokeWidth={16} strokeLinecap="round" />
        <path d="M -140 -40 q -10 -40 30 -50" stroke="#3a2a1a" strokeWidth={14} fill="none" />
      </g>
    ) : null}
  </Svg>
);

// ---------------------------------------------------------------- autopista y Atlanta
export const Autopista: React.FC<{ t: number; horse?: number }> = ({ t, horse = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8c890" />
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={L + 200 + i * 230} y={760 - (i % 3) * 120} width={180} height={300 + (i % 3) * 120} fill="#9aa0a8" opacity={0.6} />
    ))}
    <path d={`M ${L} 1100 L 1540 1100 L 1540 ${H} L ${L} ${H} Z`} fill="#6a6a70" />
    <path d="M 540 1100 L 300 1920 L 780 1920 Z" fill="#7a7a80" />
    {[0, 1, 2, 3].map((i) => {
      const k = ((t * 0.4 + i * 0.25) % 1);
      return <rect key={i} x={540 - 4 - k * 20} y={1110 + k * 800} width={8 + k * 40} height={20 + k * 60} fill="#f0e060" />;
    })}
    {/* carros abandonados del lado contrario */}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-300 + i * 130} y={1150 + i * 120} width={180 + i * 40} height={70 + i * 20} rx={14} fill={["#c84a3a", "#3a6ab8", "#e8c040"][i]} stroke={INK} strokeWidth={4} />
    ))}
    {horse > 0 ? <Caballo x={760} y={1560} t={t} run /> : null}
  </Svg>
);

export const Caballo: React.FC<{ x: number; y: number; t: number; run?: boolean; down?: number }> = ({ x, y, t, run = false, down = 0 }) => {
  const ph = run ? Math.sin(t * 12) * 22 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${down * 70}) scale(1.6)`} stroke={INK} strokeWidth={5}>
      <ellipse cx={0} cy={-150} rx={150} ry={60} fill="#7a4a2a" />
      {[-110, -60, 70, 120].map((lx, i) => (
        <rect key={lx} x={lx - 12} y={-100} width={24} height={100} rx={8} fill="#6a3a1a" transform={`rotate(${(i % 2 ? 1 : -1) * ph} ${lx} -100)`} />
      ))}
      <path d="M 120 -180 L 180 -280 L 230 -270 L 200 -170 Z" fill="#7a4a2a" />
      <ellipse cx={225} cy={-275} rx={44} ry={26} fill="#7a4a2a" />
      <path d="M 140 -200 q 20 -60 60 -80" stroke="#2a1a10" strokeWidth={16} fill="none" />
      <path d="M -150 -170 q -50 20 -40 90" stroke="#2a1a10" strokeWidth={14} fill="none" />
      <circle cx={230} cy={-282} r={5} fill={INK} />
    </g>
  );
};

/** Calle de Atlanta: vacía o con la horda (0..1) rodeando. Con tanque opcional. */
export const Atlanta: React.FC<{ t: number; horde?: number; tank?: boolean; horse?: number; horseDown?: number }> = ({ t, horde = 0, tank = false, horse = 0, horseDown = 0 }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#b8c0c8" />
    {Array.from({ length: 7 }).map((_, i) => (
      <g key={i}>
        <rect x={L + i * 300} y={300 + (i % 3) * 100} width={260} height={900} fill={["#8a8a92", "#9a9088", "#7a8290"][i % 3]} stroke={INK} strokeWidth={5} />
        {Array.from({ length: 8 }).map((_, r) => [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={L + i * 300 + 30 + c * 75} y={340 + (i % 3) * 100 + r * 100} width={45} height={60} fill="#3a4a5a" />))}
      </g>
    ))}
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#6a6a70" />
    {tank ? (
      <g transform="translate(560 1400)" stroke={INK} strokeWidth={8}>
        <rect x={-380} y={-120} width={760} height={140} rx={40} fill="#4a5a3a" />
        <rect x={-260} y={-260} width={420} height={150} rx={30} fill="#5a6a4a" />
        <rect x={150} y={-210} width={420} height={40} rx={14} fill="#4a5a3a" />
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx={-320 + i * 105} cy={-20} r={34} fill="#2a2a2a" />
        ))}
        <rect x={-110} y={-300} width={120} height={50} rx={14} fill="#4a5a3a" />
      </g>
    ) : null}
    {horse > 0 ? <Caballo x={-100 + horse * 300} y={1560} t={t} run={horseDown === 0} down={horseDown} /> : null}
    {horde > 0
      ? Array.from({ length: Math.round(28 * horde) }).map((_, i) => {
          const side = i % 2 ? 1 : -1;
          const ang = rnd(`a${i}`);
          const dist = 1 - horde * 0.55;
          const x = 560 + side * (300 + ang * 900) * dist;
          const y = 1300 + ((i * 37) % 600);
          return <MiniZ key={i} x={x} y={y} t={t} i={i} s={0.9 + (y - 1300) / 900} />;
        })
      : null}
  </Svg>
);

/** Adentro del tanque: escotilla, poca luz, golpes en el metal. */
export const Tanque: React.FC<{ t: number; bang?: number; radio?: number }> = ({ t, bang = 0, radio = 0 }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#2a3022" transform={`translate(${bang * Math.sin(t * 60) * 6} 0)`} />
    <circle cx={540} cy={300} r={140} fill="#0a0c08" stroke="#4a5a3a" strokeWidth={24} />
    {Array.from({ length: 10 }).map((_, i) => (
      <circle key={i} cx={L + 100 + i * 200} cy={700 + (i % 2) * 40} r={16} fill="#5a6a4a" />
    ))}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#1a1e16" />
    <g transform="translate(860 1100)" stroke={INK} strokeWidth={6}>
      <rect x={-120} y={-80} width={240} height={160} rx={16} fill="#3a3a32" />
      <rect x={-90} y={-50} width={180} height={60} rx={8} fill={radio > 0 ? "#7aff9a" : "#1a2a1a"} opacity={radio > 0 ? 0.7 + 0.3 * Math.sin(t * 14) : 1} filter={radio > 0 ? "url(#twg)" : undefined} />
    </g>
    <Dk a={0.2} />
  </Svg>
);

// ---------------------------------------------------------------- campamento en el bosque
export const Campamento: React.FC<{ t: number; night?: boolean }> = ({ t, night = false }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#0a1020" : "#a8c8d8"} />
    {Array.from({ length: 12 }).map((_, i) => (
      <path key={i} d={`M ${L + i * 180} 1150 L ${L + 90 + i * 180} ${700 - (i % 3) * 80} L ${L + 180 + i * 180} 1150 Z`} fill={night ? "#0a1a10" : "#3a6a3a"} />
    ))}
    <rect x={L} y={1150} width={WW} height={H - 1150} fill={night ? "#1a1a10" : "#8a7a4a"} />
    <g stroke={INK} strokeWidth={6}>
      <path d="M -300 1350 L -100 1100 L 100 1350 Z" fill="#3a6a9a" />
      <path d="M 900 1330 L 1060 1130 L 1220 1330 Z" fill="#c86a3a" />
      <rect x={180} y={1100} width={460} height={240} rx={30} fill="#e8e0c8" />
      <rect x={220} y={1140} width={120} height={80} fill="#8ac0e0" />
    </g>
    <g transform="translate(760 1460)">
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${-30 + i * 30} 0 q ${-10 + i * 10} -70 0 -110`} stroke="#ffb03a" strokeWidth={22} fill="none" opacity={0.8 + 0.2 * Math.sin(t * 9 + i)} />
      ))}
      <ellipse cx={0} cy={0} rx={70} ry={14} fill="#5a3a22" />
      {night ? <circle cx={0} cy={-50} r={220} fill="#ffb03a" opacity={0.15} /> : null}
    </g>
    {night ? <Dk a={0.2} /> : null}
  </Svg>
);

/** Tarjeta "MI OPINIÓN" con el narrador. */
export const OpinionBg: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#1b1b2f" />
    {Array.from({ length: 20 }).map((_, i) => (
      <circle key={i} cx={L + rnd(`o${i}`) * WW} cy={rnd(`p${i}`) * H} r={3 + rnd(`q${i}`) * 4} fill="#ffe14d" opacity={0.2 + 0.2 * Math.sin(t * 2 + i)} />
    ))}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#14142a" />
  </Svg>
);
