/** Escenarios y objetos de la T6 (cantera, callejón, casa rodante, Hilltop, base de los Salvadores, matadero, farmacia, lago, el claro de Negan…). */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

const Cielo: React.FC<{ night?: boolean; dusk?: boolean; dawn?: boolean }> = ({ night, dusk, dawn }) => {
  const id = `sky7${night ? "n" : dusk ? "d" : dawn ? "a" : ""}`;
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#0a1022" : dusk ? "#d87a4a" : dawn ? "#f0b8a0" : "#9cc4e0"} />
          <stop offset="1" stopColor={night ? "#24304a" : dusk ? "#f4c070" : dawn ? "#f8e0b0" : "#dcecf0"} />
        </linearGradient>
      </defs>
      <rect x={L} y={0} width={WW} height={H} fill={`url(#${id})`} />
      {night ? Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={L + rnd("st7" + i) * WW} cy={rnd("sy7" + i) * 700} r={1.5 + rnd("sr7" + i) * 2} fill="#fff" opacity={0.7} />) : null}
    </>
  );
};

const Arboles: React.FC<{ y?: number; dark?: boolean; n?: number }> = ({ y = 1150, dark, n = 12 }) => (
  <>
    {Array.from({ length: n }).map((_, i) => {
      const x = L + 60 + i * (WW / n) + rnd("ax" + i) * 60;
      const h = 380 + rnd("ah" + i) * 220;
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <rect x={x - 14} y={y - h * 0.45} width={28} height={h * 0.45} fill={dark ? "#2a2018" : "#5a3e28"} />
          <polygon points={`${x},${y - h} ${x - 110},${y - h * 0.35} ${x + 110},${y - h * 0.35}`} fill={dark ? "#14241a" : ["#2f5a34", "#3a6a3c", "#2a4e30"][i % 3]} />
        </g>
      );
    })}
  </>
);

/** Muertitos simples (multitud lejana), sin caras feas: solo siluetas que se balancean. */
const Gente: React.FC<{ t: number; n: number; y0: number; y1: number; seed: string; color?: string }> = ({ t, n, y0, y1, seed, color = "#5a6a5a" }) => (
  <>
    {Array.from({ length: n }).map((_, i) => {
      const x = L + rnd(seed + "x" + i) * WW;
      const y = y0 + rnd(seed + "y" + i) * (y1 - y0);
      const s = 0.5 + ((y - y0) / Math.max(1, y1 - y0)) * 0.5;
      const sw = Math.sin(t * 2 + i) * 4;
      return (
        <g key={i} transform={`translate(${x + sw} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
          <rect x={-18} y={-110} width={36} height={70} rx={10} fill={color} />
          <circle cx={0} cy={-128} r={18} fill="#a8b0a0" />
          <rect x={-16} y={-42} width={12} height={42} fill="#3a3a3a" />
          <rect x={4} y={-42} width={12} height={42} fill="#3a3a3a" />
        </g>
      );
    })}
  </>
);

/** Cantera llena de muertos, cerrada por camiones. */
export const Cantera: React.FC<{ t: number; out?: number }> = ({ t, out = 0 }) => (
  <Svg>
    <Cielo />
    <Arboles y={760} n={10} />
    <path d={`M ${L} 760 L 1540 760 L 1540 ${H} L ${L} ${H} Z`} fill="#b8a888" />
    <path d={`M ${L + 100} 860 L 1400 860 L 1250 1500 L ${L + 250} 1500 Z`} fill="#8a7a62" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${L + 130 + i * 30} ${900 + i * 140} L ${1380 - i * 40} ${900 + i * 140}`} stroke="#6a5a48" strokeWidth={6} />)}
    <Gente t={t} n={70} y0={900} y1={1480} seed="cant" />
    {[180, 560].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={6} transform={`translate(${x} 1560) rotate(${i ? 6 : -4})`}>
        <rect x={-180} y={-150} width={300} height={140} fill="#8a3a2a" />
        <rect x={120} y={-120} width={110} height={110} fill="#a84a3a" />
        <rect x={150} y={-110} width={60} height={50} fill="#9ac0d8" />
        <circle cx={-110} cy={0} r={34} fill="#222" />
        <circle cx={160} cy={0} r={34} fill="#222" />
      </g>
    ))}
    {out > 0 ? <Gente t={t} n={Math.round(20 * out)} y0={1560} y1={1800} seed="cout" /> : null}
  </Svg>
);

/** Ruta con la "fila" de muertos siguiendo. */
export const RutaFila: React.FC<{ t: number; n?: number; dusk?: boolean }> = ({ t, n = 40, dusk }) => (
  <Svg>
    <Cielo dusk={dusk} />
    <Arboles y={1100} />
    <rect x={L} y={1100} width={WW} height={H - 1100} fill="#6a7a4a" />
    <path d={`M 300 1100 L 780 1100 L 1500 ${H} L ${L + 200} ${H} Z`} fill="#4a4a4e" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={530 - i * 6} y={1140 + i * 120 + ((t * 80) % 120)} width={14 + i * 3} height={50} fill="#e8d870" />)}
    <Gente t={t} n={n} y0={1120} y1={1350} seed="fila" />
  </Svg>
);

/** Torre/bocina: un camión chocado contra la torre de vigilancia. */
export const Bocina: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => (
  <g>
    <g stroke={INK} strokeWidth={6}>
      <rect x={680} y={700} width={40} height={540} fill="#6a6a72" />
      <rect x={620} y={640} width={160} height={70} fill="#8a8a92" />
      <rect x={760} y={1080} width={300} height={160} fill="#c8a03a" />
      <rect x={1000} y={1000} width={120} height={140} fill="#d8b04a" />
    </g>
    {k > 0
      ? [0, 1, 2].map((i) => {
          const r = 40 + ((t * 120 + i * 60) % 180);
          return <circle key={i} cx={1100} cy={1060} r={r} fill="none" stroke="#ffe14d" strokeWidth={6} opacity={Math.max(0, 1 - r / 220)} />;
        })
      : null}
  </g>
);

/** Callejón con contenedor de basura y muertos alrededor. */
export const Callejon: React.FC<{ t: number; crowd?: number }> = ({ t, crowd = 1 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#3a3a44" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={L} y={200} width={560} height={1100} fill="#6a4a3a" />
      <rect x={1000} y={200} width={540} height={1100} fill="#5a4a44" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={L + 80 + (i % 2) * 240} y={300 + Math.floor(i / 2) * 260} width={140} height={160} fill="#1a1a24" />)}
      {Array.from({ length: 6 }).map((_, i) => <rect key={"r" + i} x={1080 + (i % 2) * 220} y={300 + Math.floor(i / 2) * 260} width={140} height={160} fill="#1a1a24" />)}
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#4a4a4a" />
    <g stroke={INK} strokeWidth={7}>
      <rect x={300} y={1130} width={480} height={260} fill="#2f5a3a" />
      <rect x={290} y={1100} width={500} height={40} fill="#3a6a44" />
      <circle cx={360} cy={1410} r={20} fill="#222" />
      <circle cx={720} cy={1410} r={20} fill="#222" />
    </g>
    {crowd > 0 ? <Gente t={t} n={Math.round(36 * crowd)} y0={1420} y1={1900} seed="cjn" /> : null}
  </Svg>
);

/** Casa rodante sola en la ruta. */
export const CasaRodante: React.FC<{ t: number; night?: boolean; crowd?: number }> = ({ t, night, crowd = 0 }) => (
  <Svg>
    <Cielo night={night} />
    <Arboles y={1100} dark={night} />
    <rect x={L} y={1100} width={WW} height={H - 1100} fill={night ? "#2a3020" : "#6a7a4a"} />
    <rect x={L} y={1260} width={WW} height={260} fill="#4a4a4e" />
    <g stroke={INK} strokeWidth={7} transform="translate(540 1420)">
      <rect x={-380} y={-360} width={720} height={330} rx={30} fill="#e8e0c8" />
      <rect x={-380} y={-200} width={720} height={40} fill="#8a6a3a" />
      <rect x={-320} y={-320} width={160} height={90} fill={night ? "#f8e090" : "#9ac0d8"} />
      <rect x={-100} y={-320} width={160} height={90} fill={night ? "#f8e090" : "#9ac0d8"} />
      <rect x={340} y={-300} width={90} height={270} rx={20} fill="#d8d0b8" />
      <rect x={350} y={-280} width={70} height={90} fill="#9ac0d8" />
      <circle cx={-240} cy={-20} r={50} fill="#222" />
      <circle cx={230} cy={-20} r={50} fill="#222" />
    </g>
    {crowd > 0 ? <Gente t={t} n={Math.round(40 * crowd)} y0={1200} y1={1500} seed="rv" /> : null}
  </Svg>
);

/** Cabaña de Eastman por dentro: celda de madera, estantes, la cabra. */
export const CabanaEastman: React.FC<{ t: number; cell?: boolean }> = ({ t, cell = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#8a6a4a" />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={L} y1={100 + i * 110} x2={L + WW} y2={100 + i * 110} stroke="#6a4a30" strokeWidth={6} />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-200} y={480} width={300} height={240} fill="#c8e0f0" />
      <rect x={760} y={500} width={360} height={30} fill="#5a3a20" />
      <rect x={760} y={650} width={360} height={30} fill="#5a3a20" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={790 + i * 80} y={430} width={50} height={70} fill={["#c84a3a", "#e8c84a", "#4a8ac8", "#6ab84a"][i]} />)}
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#6a4a30" />
    {cell ? (
      <g stroke="#3a2414" strokeWidth={18}>
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-360 + i * 90} y1={700} x2={-360 + i * 90} y2={1320} />)}
        <line x1={-380} y1={720} x2={110} y2={720} />
      </g>
    ) : null}
    <g transform={`translate(${900 + Math.sin(t) * 10} 1460)`} stroke={INK} strokeWidth={5}>
      <ellipse cx={0} cy={-60} rx={80} ry={45} fill="#f0ece0" />
      <circle cx={80} cy={-100} r={30} fill="#f0ece0" />
      <path d="M 70 -128 L 60 -160 M 92 -128 L 104 -160" stroke="#8a7a5a" strokeWidth={6} />
      <circle cx={90} cy={-104} r={4} fill={INK} />
      {[-50, -20, 30, 55].map((x) => <line key={x} x1={x} y1={-20} x2={x} y2={30} strokeWidth={8} />)}
    </g>
  </Svg>
);

/** Hilltop: mansión antigua, muro de troncos, huerta. */
export const Hilltop: React.FC<{ t: number; night?: boolean }> = ({ night }) => (
  <Svg>
    <Cielo night={night} />
    <rect x={L} y={1000} width={WW} height={H - 1000} fill="#6a8a4a" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={180} y={520} width={720} height={560} fill="#e8dcc0" />
      <polygon points="150,530 540,330 930,530" fill="#6a4a3a" />
      {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={230 + i * 170} y={600} width={90} height={150} fill={night ? "#f8e090" : "#9ac0d8"} />)}
      {Array.from({ length: 4 }).map((_, i) => <rect key={"b" + i} x={230 + i * 170} y={820} width={90} height={150} fill={night ? "#f8e090" : "#9ac0d8"} />)}
      {[200, 360, 720, 880].map((x) => <rect key={x} x={x} y={1000} width={24} height={80} fill="#f4f0e4" />)}
      <rect x={480} y={940} width={120} height={140} fill="#5a3a2a" />
    </g>
    {Array.from({ length: 24 }).map((_, i) => (
      <rect key={i} x={L + i * 84} y={1080 - (i % 3) * 10} width={70} height={200 + (i % 3) * 10} fill="#8a6a4a" stroke={INK} strokeWidth={4} opacity={i > 7 && i < 15 ? 0 : 1} />
    ))}
    {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={L + 120 + i * 160} cy={1500 + (i % 2) * 60} rx={50} ry={22} fill="#3a7a34" stroke={INK} strokeWidth={3} />)}
  </Svg>
);

/** Base de los Salvadores (exterior): edificio con antenas. */
export const BaseAntenas: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Cielo night />
    <Arboles y={1150} dark />
    <rect x={L} y={1150} width={WW} height={H - 1150} fill="#2a2a24" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={200} y={760} width={680} height={420} fill="#4a4a50" />
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={240 + i * 130} y={820} width={80} height={60} fill={i === 2 ? "#f8e090" : "#1a1a24"} />)}
      <rect x={480} y={1040} width={120} height={140} fill="#2a2a30" />
      <line x1={300} y1={760} x2={300} y2={420} strokeWidth={8} />
      <line x1={760} y1={760} x2={760} y2={360} strokeWidth={8} />
      <path d="M 260 480 L 340 480 M 270 540 L 330 540 M 720 420 L 800 420 M 730 480 L 790 480" strokeWidth={6} />
    </g>
    <circle cx={760} cy={360} r={10} fill="#ff4a4a" opacity={0.5 + 0.5 * Math.sin(t * 4)} />
  </Svg>
);

/** Pasillo de la base, con muro de fotos y alarma opcional. */
export const PasilloBase: React.FC<{ t: number; alarm?: boolean; fotos?: boolean }> = ({ t, alarm, fotos }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#3a3a40" />
    <polygon points={`${L},0 300,500 780,500 ${L + WW},0`} fill="#2a2a30" />
    <rect x={300} y={500} width={480} height={700} fill="#1a1a20" stroke={INK} strokeWidth={6} />
    <polygon points={`${L},${H} 300,1200 780,1200 ${L + WW},${H}`} fill="#4a4a48" />
    {fotos
      ? Array.from({ length: 30 }).map((_, i) => (
          <rect key={i} x={-380 + (i % 6) * 100 + rnd("fx" + i) * 20} y={440 + Math.floor(i / 6) * 120 + rnd("fy" + i) * 20} width={80} height={96} fill="#f0ece0" stroke={INK} strokeWidth={3} transform={`rotate(${rnd("fr" + i) * 16 - 8})`} />
        ))
      : null}
    {alarm ? <rect x={L} y={0} width={WW} height={H} fill="#ff2a2a" opacity={0.18 + 0.15 * Math.sin(t * 10)} /> : null}
    <rect x={500} y={80} width={80} height={40} fill={alarm ? "#ff4a4a" : "#c8c8b0"} />
  </Svg>
);

/** Matadero viejo: azulejos, ganchos, cadenas. */
export const Matadero: React.FC<{ t: number; fire?: number }> = ({ t, fire = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#b8c0b8" />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={L + i * 70} y1={0} x2={L + i * 70} y2={1300} stroke="#98a098" strokeWidth={3} />)}
    {Array.from({ length: 18 }).map((_, i) => <line key={"h" + i} x1={L} y1={i * 70} x2={L + WW} y2={i * 70} stroke="#98a098" strokeWidth={3} />)}
    <rect x={L} y={120} width={WW} height={24} fill="#5a5a5a" />
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} stroke="#4a4a4a" strokeWidth={6}>
        <line x1={L + 100 + i * 240} y1={144} x2={L + 100 + i * 240} y2={360 + Math.sin(t + i) * 8} />
        <path d={`M ${L + 100 + i * 240} ${360 + Math.sin(t + i) * 8} q 20 30 0 50`} fill="none" />
      </g>
    ))}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#7a7a72" />
    {fire > 0
      ? Array.from({ length: 10 }).map((_, i) => (
          <path key={i} d={`M ${L + 200 + i * 170} 1300 q 40 ${-200 - Math.sin(t * 6 + i) * 60} 80 0 Z`} fill={i % 2 ? "#ff8a2a" : "#ffd04a"} opacity={0.85 * fire} />
        ))
      : null}
  </Svg>
);

/** Farmacia vieja con estantes. */
export const Farmacia: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8dcd0" />
    <rect x={L} y={160} width={WW} height={90} fill="#3a8a5a" />
    <text x={540} y={230} textAnchor="middle" fontSize={70} fontWeight={900} fill="#fff">FARMACIA</text>
    {[-380, 80, 540, 1000].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={x} y={420} width={360} height={860} fill="#a8a89a" />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <rect x={x} y={560 + k * 180} width={360} height={20} fill="#7a7a6a" />
            {Array.from({ length: 5 }).map((_, j) => <rect key={j} x={x + 20 + j * 66} y={490 + k * 180} width={44} height={70} fill={["#e84a4a", "#f0f0f0", "#4a8ae8", "#e8c84a", "#6ab84a"][(i + j + k) % 5]} opacity={rnd(`ph${i}${j}${k}`) > 0.35 ? 1 : 0} />)}
          </g>
        ))}
      </g>
    ))}
    <rect x={L} y={1280} width={WW} height={H - 1280} fill="#9a9a8a" />
  </Svg>
);

/** Lago (de noche, con fuego opcional en el agua). */
export const Lago: React.FC<{ t: number; fire?: number; night?: boolean }> = ({ t, fire = 0, night = true }) => (
  <Svg>
    <Cielo night={night} dawn={!night} />
    <Arboles y={900} dark={night} />
    <rect x={L} y={900} width={WW} height={500} fill={night ? "#1a2a40" : "#5a8ab0"} />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={L + i * 260 + ((t * 40) % 260)} y1={960 + i * 50} x2={L + i * 260 + 120 + ((t * 40) % 260)} y2={960 + i * 50} stroke="#ffffff" strokeWidth={3} opacity={0.25} />)}
    {fire > 0
      ? Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M ${L + 80 + i * 120} 1100 q 30 ${-160 - Math.sin(t * 7 + i) * 60} 60 0 Z`} fill={i % 2 ? "#ff7a2a" : "#ffc84a"} opacity={0.9 * fire} />
        ))
      : null}
    {fire > 0 ? <rect x={L} y={0} width={WW} height={H} fill="#ff8a2a" opacity={0.12 * fire} /> : null}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill={night ? "#2a2a20" : "#6a7a4a"} />
  </Svg>
);

/** El claro de Negan: bosque de noche, linternas, casa rodante, gente en círculo. */
export const ClaroNegan: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Cielo night />
    <Arboles y={1150} dark n={14} />
    <rect x={L} y={1150} width={WW} height={H - 1150} fill="#1e2418" />
    <g stroke={INK} strokeWidth={6} transform="translate(1180 1240)">
      <rect x={-260} y={-260} width={520} height={240} rx={24} fill="#c8c0a8" />
      <rect x={-220} y={-230} width={110} height={70} fill="#f8e090" />
      <circle cx={-170} cy={-20} r={36} fill="#222" />
      <circle cx={170} cy={-20} r={36} fill="#222" />
    </g>
    {Array.from({ length: 16 }).map((_, i) => {
      const x = L + 60 + i * 125;
      return (
        <g key={i}>
          <path d={`M ${x} 1180 L ${540 + (x - 540) * 0.2 - 120} 1650 L ${540 + (x - 540) * 0.2 + 120} 1650 Z`} fill="#fff6c8" opacity={0.05 + 0.03 * Math.sin(t * 2 + i)} />
          <circle cx={x} cy={1180} r={10} fill="#fff6c8" />
        </g>
      );
    })}
  </Svg>
);

/** Barrera en la ruta: troncos, cadena de muertos colgando, o autos. */
export const Barrera: React.FC<{ t: number; kind?: "autos" | "troncos" | "cadena"; night?: boolean }> = ({ t, kind = "autos", night }) => (
  <Svg>
    <Cielo night={night} dusk={!night} />
    <Arboles y={1100} dark={night} />
    <rect x={L} y={1100} width={WW} height={H - 1100} fill={night ? "#2a3020" : "#6a7a4a"} />
    <path d={`M 300 1100 L 780 1100 L 1500 ${H} L ${L + 200} ${H} Z`} fill="#4a4a4e" stroke={INK} strokeWidth={5} />
    {kind === "autos"
      ? [-60, 340, 740].map((x, i) => (
          <g key={i} stroke={INK} strokeWidth={6} transform={`translate(${x} 1360)`}>
            <rect x={-150} y={-90} width={300} height={100} rx={16} fill={["#3a3a3a", "#5a2a2a", "#2a3a5a"][i]} />
            <rect x={-100} y={-150} width={190} height={70} rx={10} fill="#1a2030" />
          </g>
        ))
      : null}
    {kind === "troncos"
      ? [0, 1, 2].map((i) => <rect key={i} x={L + 300} y={1300 + i * 50} width={1500} height={56} rx={28} fill="#7a5434" stroke={INK} strokeWidth={6} />)
      : null}
    {kind === "cadena" ? (
      <g>
        <path d="M -200 600 Q 540 760 1300 600" stroke="#5a5a5a" strokeWidth={10} fill="none" />
        {Array.from({ length: 7 }).map((_, i) => {
          const x = -100 + i * 200;
          const y = 640 + Math.sin((i / 6) * Math.PI) * 80;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.5 + i) * 4})`} stroke={INK} strokeWidth={4}>
              <line x1={0} y1={0} x2={0} y2={60} stroke="#5a5a5a" strokeWidth={6} />
              <rect x={-24} y={80} width={48} height={110} rx={10} fill="#4a5a4a" />
              <circle cx={0} cy={66} r={22} fill="#a8b0a0" />
            </g>
          );
        })}
      </g>
    ) : null}
  </Svg>
);

/* ---------------- objetos ---------------- */

export const Bate: React.FC = () => (
  <g stroke={INK} strokeWidth={4}>
    <path d="M 0 0 L 16 -150 L 30 -150 L 26 0 Z" fill="#a87a4a" />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M 10 ${-30 - i * 20} l 24 -10`} stroke="#8a8a8a" strokeWidth={4} />)}
  </g>
);

export const Lanzacohetes: React.FC = () => (
  <g stroke={INK} strokeWidth={4}>
    <rect x={-40} y={-20} width={170} height={30} rx={10} fill="#4a5a3a" />
    <rect x={20} y={10} width={16} height={30} fill="#3a3a3a" />
  </g>
);

export const Globo: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (
  <g transform={`translate(${x} ${y - t * 20})`}>
    <ellipse cx={0} cy={0} rx={40} ry={50} fill="#5ad05a" stroke={INK} strokeWidth={4} />
    <path d={`M 0 50 q 10 40 -6 80`} stroke={INK} strokeWidth={3} fill="none" />
  </g>
);

export const Gaseosa: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-60} width={34} height={60} rx={6} fill="#ff8a2a" />
  </g>
);

export const Nota: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-50} width={70} height={50} fill="#f8f4e0" />
    <line x1={10} y1={-36} x2={60} y2={-36} />
    <line x1={10} y1={-22} x2={50} y2={-22} />
  </g>
);

/** Torre de la iglesia que se cae (para usar como fx). */
export const TorreCae: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const k = Math.max(0, Math.min(1, (t - t0) / 1.4));
  return (
    <g transform={`rotate(${k * k * 70} 300 1240)`} stroke={INK} strokeWidth={6}>
      <rect x={260} y={560} width={80} height={680} fill="#c8bca8" />
      <polygon points="240,570 300,420 360,570" fill="#6a4a3a" />
      <line x1={300} y1={420} x2={300} y2={360} strokeWidth={6} />
      <line x1={280} y1={380} x2={320} y2={380} strokeWidth={6} />
    </g>
  );
};

/** Moto de Daryl, para poner en `under` debajo de un personaje con pose "ride". */
export const Moto: React.FC<{ x: number; y?: number; facing?: number }> = ({ x, y = 1600, facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${1.7 * facing} 1.7)`} stroke={INK} strokeWidth={6}>
    <circle cx={-110} cy={-40} r={52} fill="#222" />
    <circle cx={120} cy={-40} r={52} fill="#222" />
    <circle cx={-110} cy={-40} r={18} fill="#8a8a8a" />
    <circle cx={120} cy={-40} r={18} fill="#8a8a8a" />
    <path d="M -110 -40 L -30 -120 L 70 -120 L 120 -40" fill="none" strokeWidth={12} />
    <rect x={-70} y={-150} width={130} height={40} rx={14} fill="#3a3a3a" />
    <path d="M 70 -120 L 100 -200 L 140 -200" fill="none" strokeWidth={8} />
  </g>
);
