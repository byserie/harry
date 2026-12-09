/** Escenarios y objetos de la T4 (prisión con huerta, supermercado, vías, túnel, Terminus, vagón, cabaña, funeraria…). */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { MiniZ } from "../twd/sets2";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

const Arboles: React.FC<{ y: number; c?: string; n?: number; seed?: string; s?: number }> = ({ y, c = "#2f5a3a", n = 14, seed = "a", s = 1 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = L + (i + 0.5) * (WW / n) + (rnd(seed + i) - 0.5) * 60;
      const r = (90 + rnd(seed + "r" + i) * 60) * s;
      return (
        <g key={i}>
          <rect x={x - 10 * s} y={y - r * 0.2} width={20 * s} height={r * 0.9} fill="#5a3e28" stroke={INK} strokeWidth={4} />
          <circle cx={x} cy={y - r * 0.4} r={r} fill={c} stroke={INK} strokeWidth={5} />
          <circle cx={x - r * 0.3} cy={y - r * 0.65} r={r * 0.35} fill="#ffffff" opacity={0.07} />
        </g>
      );
    })}
  </g>
);

const Cielo: React.FC<{ night?: boolean; dusk?: boolean }> = ({ night, dusk }) => (
  <>
    <defs>
      <linearGradient id={`sky5${night ? "n" : dusk ? "d" : ""}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={night ? "#0e1428" : dusk ? "#e88a5a" : "#9cc4e0"} />
        <stop offset="1" stopColor={night ? "#2a3048" : dusk ? "#f4c88a" : "#dcecf0"} />
      </linearGradient>
    </defs>
    <rect x={L} y={0} width={WW} height={H} fill={`url(#sky5${night ? "n" : dusk ? "d" : ""})`} />
    {night ? Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={L + rnd("st" + i) * WW} cy={rnd("sy" + i) * 700} r={1.5 + rnd("sr" + i) * 2} fill="#fff" opacity={0.7} />) : null}
  </>
);

/** Huerta de la prisión: surcos, plantas de tomate y un chiquero (va como capa "under" encima de Prision). */
export const Huerta: React.FC<{ t: number; pigs?: number }> = ({ t, pigs = 3 }) => (
  <Svg>
    <g stroke={INK} strokeWidth={4}>
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-120 + i * 170} y={1470} width={130} height={60} rx={20} fill="#6a4a2a" />)}
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i} transform={`translate(${-90 + i * 85} 1470)`}>
          <line x1={0} y1={0} x2={0} y2={-70} stroke="#3a6a2a" strokeWidth={6} />
          <circle cx={-14} cy={-50} r={18} fill="#4a8a3a" />
          <circle cx={14} cy={-66} r={18} fill="#4a8a3a" />
          <circle cx={8} cy={-36} r={9} fill="#e84a3a" />
        </g>
      ))}
      <rect x={760} y={1420} width={300} height={120} fill="none" stroke="#7a5a3a" strokeWidth={10} />
      {Array.from({ length: pigs }).map((_, i) => (
        <g key={`p${i}`} transform={`translate(${810 + i * 90 + Math.sin(t * 2 + i) * 6} 1505)`}>
          <ellipse cx={0} cy={0} rx={34} ry={22} fill="#f0a8b0" />
          <circle cx={30} cy={-6} r={14} fill="#f0a8b0" />
          <circle cx={40} cy={-4} r={5} fill="#d07880" />
        </g>
      ))}
    </g>
  </Svg>
);

/** Supermercado gigante con góndolas y un tragaluz en el techo (break: 0…1 el techo se rompe). */
export const Super: React.FC<{ t: number; crack?: number }> = ({ t, crack = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8d4c8" />
    <rect x={L} y={0} width={WW} height={260} fill="#a8a49a" />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + i * 220} y={80} width={160} height={30} fill="#f8f4e0" stroke={INK} strokeWidth={3} />)}
    <rect x={380} y={150} width={320} height={110} fill={crack > 0 ? "#8ab0c8" : "#c8dce8"} stroke={INK} strokeWidth={6} />
    {crack > 0 ? <path d={`M 400 150 l 80 ${60 * crack} l 60 -40 l 70 ${90 * crack} l 50 -50 l 60 ${70 * crack}`} stroke={INK} strokeWidth={5} fill="none" /> : null}
    <rect x={L} y={300} width={WW} height={80} fill="#c84a3a" stroke={INK} strokeWidth={5} />
    <text x={540} y={360} textAnchor="middle" fontSize={56} fontWeight={900} fill="#fff" fontFamily="sans-serif">SUPER MERCADO</text>
    {[-300, 160, 620, 1080].map((x, k) => (
      <g key={k} stroke={INK} strokeWidth={5}>
        <rect x={x} y={560} width={300} height={900} fill="#9aa0a8" />
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <rect x={x} y={600 + r * 170} width={300} height={16} fill="#6a7078" />
            {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={x + 12 + j * 48} y={530 + r * 170 + 10} width={36} height={60} rx={4} fill={["#e8a040", "#4a8ac8", "#d84a4a", "#5aa85a", "#e8d040", "#a86ac8"][(j + r + k) % 6]} />)}
          </g>
        ))}
      </g>
    ))}
    <rect x={L} y={1460} width={WW} height={H - 1460} fill="#b8b4a8" />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={L + i * 180} y1={1460} x2={L + i * 180 - 200} y2={H} stroke="#a8a498" strokeWidth={3} />)}
  </Svg>
);

/** Vías del tren entre los árboles, con cartel de Terminus opcional. */
export const Vias: React.FC<{ t: number; sign?: boolean; dusk?: boolean; night?: boolean; walkers?: number }> = ({ t, sign = false, dusk, night, walkers = 0 }) => (
  <Svg>
    <Cielo dusk={dusk} night={night} />
    <Arboles y={900} c={night ? "#1a2a22" : "#3a6a3a"} seed="v1" n={12} s={1.3} />
    <Arboles y={1100} c={night ? "#22342a" : "#2f5a32"} seed="v2" n={10} />
    <rect x={L} y={1180} width={WW} height={H - 1180} fill={night ? "#3a3a32" : "#8a8270"} />
    <g stroke={INK} strokeWidth={4}>
      {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={L + i * 90} y={1440} width={44} height={150} fill="#6a4a2a" transform={`skewX(-8)`} />)}
      <rect x={L} y={1450} width={WW} height={16} fill="#9a9aa2" />
      <rect x={L} y={1560} width={WW} height={16} fill="#9a9aa2" />
    </g>
    {sign ? (
      <g transform="translate(760 1440)" stroke={INK} strokeWidth={5}>
        <rect x={-8} y={-300} width={16} height={300} fill="#6a5a4a" />
        <rect x={-150} y={-420} width={300} height={140} fill="#f4ecd0" />
        <text x={0} y={-370} textAnchor="middle" fontSize={34} fontWeight={900} fill="#2a2a2a" stroke="none" fontFamily="sans-serif">SANTUARIO</text>
        <text x={0} y={-322} textAnchor="middle" fontSize={44} fontWeight={900} fill="#b83a2a" stroke="none" fontFamily="sans-serif">TERMINUS</text>
      </g>
    ) : null}
    {Array.from({ length: walkers }).map((_, i) => <MiniZ key={i} x={L + 300 + ((i * 260 + t * 12) % (WW - 600))} y={1180} t={t} i={i} s={0.8} />)}
  </Svg>
);

/** Túnel oscuro: boca de luz al fondo, paredes de ladrillo. */
export const Tunel: React.FC<{ t: number; light?: number }> = ({ t, light = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#141418" />
    <ellipse cx={540} cy={1180} rx={280} ry={240} fill={`rgba(255,240,200,${0.18 + light * 0.6})`} />
    <path d={`M ${L} 1600 L 260 1200 L 820 1200 L ${L + WW} 1600 Z`} fill="#2a2a2e" />
    {Array.from({ length: 30 }).map((_, i) => (
      <rect key={i} x={L + (i % 10) * 200 + (Math.floor(i / 10) % 2) * 100} y={300 + Math.floor(i / 10) * 120} width={190} height={110} fill="#3a2e2a" stroke="#1a1414" strokeWidth={4} opacity={0.8} />
    ))}
    <path d={`M ${L} 0 Q 540 -200 ${L + WW} 0 L ${L + WW} 900 Q 540 640 ${L} 900 Z`} fill="#1e1a1a" opacity={0.7} />
    {light > 0 ? Array.from({ length: 5 }).map((_, i) => <line key={i} x1={540} y1={1180} x2={540 + (i - 2) * 300} y2={1900} stroke="#fff6d8" strokeWidth={30} opacity={0.08 * light} />) : null}
    <rect x={L} y={1600} width={WW} height={H - 1600} fill="#24242a" />
  </Svg>
);

/** Terminus: patio con flores, una parrilla humeando y galpones de chapa. */
export const Terminus: React.FC<{ t: number; candles?: boolean }> = ({ t, candles = false }) => (
  <Svg>
    <Cielo />
    {candles ? (
      <g>
        <rect x={L} y={0} width={WW} height={H} fill="#1a1414" />
        {Array.from({ length: 30 }).map((_, i) => (
          <g key={i} transform={`translate(${L + 200 + (i % 10) * 160} ${700 + Math.floor(i / 10) * 260})`}>
            <rect x={-8} y={-30} width={16} height={30} fill="#f4ecd0" />
            <ellipse cx={0} cy={-40 - Math.sin(t * 8 + i) * 3} rx={6} ry={12} fill="#f8c040" />
            <circle cx={0} cy={-40} r={40} fill="#f8c040" opacity={0.12} />
          </g>
        ))}
        <text x={540} y={500} textAnchor="middle" fontSize={64} fontWeight={900} fill="#f4ecd0" fontFamily="sans-serif" opacity={0.85}>NUNCA MÁS CONFÍEN</text>
      </g>
    ) : (
      <g stroke={INK} strokeWidth={5}>
        <rect x={L + 40} y={620} width={720} height={600} fill="#a8b0b0" />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={L + 40 + i * 60} y1={620} x2={L + 40 + i * 60} y2={1220} stroke="#8a9090" strokeWidth={4} />)}
        <rect x={900} y={700} width={640} height={520} fill="#b8a890" />
        <rect x={1040} y={900} width={180} height={320} fill="#4a3a2a" />
        <text x={460} y={720} textAnchor="middle" fontSize={64} fontWeight={900} fill="#2a2a2a" stroke="none" fontFamily="sans-serif">TERMINUS</text>
      </g>
    )}
    {!candles ? (
      <>
        <rect x={L} y={1220} width={WW} height={H - 1220} fill="#a89a7a" />
        {Array.from({ length: 22 }).map((_, i) => (
          <circle key={i} cx={L + 60 + i * 90} cy={1250 + (i % 3) * 14} r={14} fill={["#f4d040", "#e86a8a", "#f4f0e8"][i % 3]} stroke={INK} strokeWidth={3} />
        ))}
        <g transform="translate(140 1440)" stroke={INK} strokeWidth={5}>
          <rect x={-120} y={-80} width={240} height={50} fill="#3a3a3a" />
          <line x1={-90} y1={-30} x2={-110} y2={60} />
          <line x1={90} y1={-30} x2={110} y2={60} />
          {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 60} -90 q ${-10 + Math.sin(t * 3 + i) * 12} -60 0 -130`} stroke="#d8d8d8" strokeWidth={10} fill="none" opacity={0.6} />)}
          <ellipse cx={-40} cy={-88} rx={36} ry={10} fill="#a8502a" />
          <ellipse cx={40} cy={-88} rx={36} ry={10} fill="#a8502a" />
        </g>
      </>
    ) : null}
  </Svg>
);

/** Vagón de tren por dentro: oscuro, rendijas de luz. */
export const Vagon: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#1e1a18" />
    {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={L + i * 92} y={300} width={86} height={1300} fill="#3a2a22" stroke="#140e0c" strokeWidth={6} />)}
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={260 + i * 120} y={320 + Math.sin(t + i) * 2} width={14} height={1240} fill="#f8e4b0" opacity={0.18} />)}
    <rect x={380} y={700} width={320} height={260} fill="#141010" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={420 + i * 80} y1={700} x2={420 + i * 80} y2={960} stroke="#6a6a6a" strokeWidth={10} />)}
    <rect x={L} y={1600} width={WW} height={H - 1600} fill="#2a2018" />
    <text x={540} y={560} textAnchor="middle" fontSize={120} fontWeight={900} fill="#f4ecd0" fontFamily="sans-serif" opacity={0.85}>A</text>
  </Svg>
);

/** Cabaña con porche en el bosque (fire 0…1: se quema). */
export const Cabana: React.FC<{ t: number; night?: boolean; fire?: number }> = ({ t, night = true, fire = 0 }) => (
  <Svg>
    <Cielo night={night} />
    <Arboles y={1000} c={night ? "#1a2a22" : "#3a6a3a"} seed="cb" n={10} s={1.2} />
    <g stroke={INK} strokeWidth={6}>
      <path d={`M ${L + 300} 820 L 540 560 L ${L + WW - 300} 820 Z`} fill="#5a3a24" />
      <rect x={L + 360} y={820} width={WW - 720} height={560} fill="#7a5434" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={L + 360} y1={870 + i * 56} x2={L + WW - 360} y2={870 + i * 56} stroke="#5a3a24" strokeWidth={4} />)}
      <rect x={480} y={980} width={150} height={400} fill="#3a2414" />
      <rect x={160} y={960} width={150} height={130} fill={night ? "#e8b860" : "#4a5a6a"} />
      <rect x={L + 300} y={1380} width={WW - 600} height={40} fill="#6a4a2a" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={L + 340 + i * 330} y={1100} width={22} height={280} fill="#6a4a2a" />)}
    </g>
    <rect x={L} y={1420} width={WW} height={H - 1420} fill={night ? "#2a2a22" : "#5a6a3a"} />
    {fire > 0
      ? Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M ${L + 420 + i * 150} 1380 q ${20 + Math.sin(t * 9 + i) * 20} ${-260 * fire} 60 ${-420 * fire} q 40 ${200 * fire} 60 ${420 * fire} Z`} fill={i % 2 ? "#f8a020" : "#e85a1a"} opacity={0.9} />
        ))
      : null}
    {fire > 0 ? <rect x={L} y={0} width={WW} height={H} fill="#f88a2a" opacity={0.15 * fire} /> : null}
  </Svg>
);

/** Funeraria: sala con piano, flores y cajones. */
export const Funeraria: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8dcc8" />
    {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={L + i * 150} y={0} width={70} height={1400} fill="#dccfb8" />)}
    <g stroke={INK} strokeWidth={5}>
      <rect x={-200} y={1020} width={420} height={360} rx={10} fill="#2a1a14" />
      <rect x={-180} y={1060} width={380} height={60} fill="#f4f0e8" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-170 + i * 32} y1={1060} x2={-170 + i * 32} y2={1120} stroke={INK} strokeWidth={3} />)}
      <rect x={680} y={1180} width={520} height={160} rx={30} fill="#8a5a3a" />
      <rect x={700} y={1170} width={480} height={40} rx={20} fill="#a8744a" />
      <rect x={340} y={900} width={60} height={160} fill="#6a8a5a" />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={350 + (i % 3) * 22} cy={880 - Math.floor(i / 3) * 30} r={20} fill={["#f4f0f8", "#f4d0e0", "#f8e8a0"][i % 3]} />)}
    </g>
    <rect x={L} y={1380} width={WW} height={H - 1380} fill="#8a3a3a" />
    <rect x={L} y={1380} width={WW} height={20} fill="#6a2a2a" />
  </Svg>
);

/** Casa de campo con un árbol de nueces y flores (Carol, Tyreese y las nenas). */
export const CasaCampo: React.FC<{ t: number; dusk?: boolean }> = ({ t, dusk }) => (
  <Svg>
    <Cielo dusk={dusk} />
    <Arboles y={1000} c="#4a7a3a" seed="cc" n={8} s={1.1} />
    <g stroke={INK} strokeWidth={6}>
      <path d="M 300 780 L 640 520 L 980 780 Z" fill="#8a3a2a" />
      <rect x={340} y={780} width={600} height={560} fill="#f4ecd8" />
      <rect x={570} y={1040} width={140} height={300} fill="#6a4a2a" />
      <rect x={400} y={880} width={120} height={120} fill="#8ab0c8" />
      <rect x={760} y={880} width={120} height={120} fill="#8ab0c8" />
      <rect x={-260} y={900} width={60} height={480} fill="#5a3e28" />
      <circle cx={-230} cy={820} r={220} fill="#5a8a3a" />
    </g>
    <rect x={L} y={1340} width={WW} height={H - 1340} fill="#7aa04a" />
    {Array.from({ length: 30 }).map((_, i) => (
      <g key={i} transform={`translate(${L + 40 + i * 66} ${1400 + (i % 4) * 40})`}>
        <line x1={0} y1={0} x2={0} y2={-34} stroke="#3a6a2a" strokeWidth={4} />
        <circle cx={0} cy={-38} r={11} fill={["#f4d040", "#f4f0f8", "#e86a8a", "#a86ac8"][i % 4]} stroke={INK} strokeWidth={2.5} />
      </g>
    ))}
  </Svg>
);

/** Edificio de departamentos donde viven Lilly, Tara y Meghan. */
export const Depto: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8b8a0" />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + i * 200} y={0} width={14} height={1400} fill="#b8a890" />)}
    <g stroke={INK} strokeWidth={5}>
      <rect x={80} y={760} width={360} height={300} fill="#6a8ab0" />
      <line x1={260} y1={760} x2={260} y2={1060} />
      <rect x={-260} y={1100} width={500} height={60} fill="#7a5a3a" />
      <rect x={-240} y={1160} width={30} height={220} fill="#5a3a24" />
      <rect x={200} y={1160} width={30} height={220} fill="#5a3a24" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-120 + (i % 4) * 40} y={1060 + Math.floor(i / 4) * 0} width={36} height={36} fill={(i + Math.floor(i / 4)) % 2 ? "#f4f0e8" : "#2a2a2a"} />)}
      <rect x={720} y={980} width={420} height={400} rx={20} fill="#8a6a8a" />
      <rect x={740} y={940} width={380} height={80} rx={30} fill="#a888a8" />
    </g>
    <rect x={L} y={1380} width={WW} height={H - 1380} fill="#8a6a4a" />
  </Svg>
);

// —— objetos ——
export const Tanque: React.FC<{ t: number; boom?: number }> = ({ t, boom = 0 }) => (
  <g stroke={INK} strokeWidth={6}>
    <rect x={-260} y={-120} width={520} height={120} rx={50} fill="#4a5a3a" />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={-210 + i * 84} cy={-60} r={30} fill="#2a2a2a" />)}
    <rect x={-200} y={-230} width={380} height={120} rx={20} fill="#5a6a42" />
    <rect x={-120} y={-310} width={220} height={90} rx={30} fill="#6a7a4a" />
    <rect x={90} y={-280} width={300} height={34} fill="#4a5a3a" />
    {boom > 0 && boom < 1 ? <circle cx={420} cy={-263} r={60 + boom * 120} fill="#f8c040" opacity={1 - boom} /> : null}
  </g>
);
export const Camion: React.FC = () => (
  <g stroke={INK} strokeWidth={6}>
    <rect x={-300} y={-300} width={420} height={240} fill="#c84a2a" />
    <rect x={120} y={-220} width={200} height={160} rx={16} fill="#c84a2a" />
    <rect x={160} y={-200} width={120} height={70} fill="#8ab0c8" />
    <circle cx={-200} cy={-50} r={50} fill="#2a2a2a" />
    <circle cx={220} cy={-50} r={50} fill="#2a2a2a" />
  </g>
);
export const Pudin: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-90} width={80} height={96} rx={8} fill="#b8b8c0" />
    <rect x={-6} y={-70} width={80} height={46} fill="#6a3a1a" />
    <text x={34} y={-40} textAnchor="middle" fontSize={16} fontWeight={900} fill="#f4e0b0" stroke="none" fontFamily="sans-serif">PUDÍN</text>
  </g>
);
export const Bolsa: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M -10 -70 Q -30 -10 10 6 Q 50 -10 30 -70 Z" fill="#c8b890" />
    <line x1={-6} y1={-66} x2={26} y2={-66} />
  </g>
);
export const Remedios: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-50} width={70} height={50} rx={6} fill="#f4f4f4" />
    <rect x={28} y={-44} width={14} height={38} fill="#d83a3a" stroke="none" />
    <rect x={16} y={-32} width={38} height={14} fill="#d83a3a" stroke="none" />
  </g>
);
export const Sillita: React.FC<{ empty?: boolean }> = ({ empty = true }) => (
  <g stroke={INK} strokeWidth={4}>
    <path d="M -60 0 Q -70 -80 0 -90 Q 70 -80 60 0 Z" fill="#e8b0c0" />
    <path d="M -70 0 Q 0 30 70 0" fill="none" strokeWidth={6} />
    {!empty ? <circle cx={0} cy={-50} r={22} fill="#f4d4b8" /> : null}
  </g>
);
export const Flor: React.FC = () => (
  <g stroke={INK} strokeWidth={2.5}>
    <line x1={0} y1={0} x2={0} y2={-40} stroke="#3a6a2a" strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.256) * 10} cy={-44 + Math.sin(i * 1.256) * 10} r={8} fill="#f4d040" />)}
    <circle cx={0} cy={-44} r={6} fill="#8a5a2a" />
  </g>
);
export const Reloj: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <circle cx={20} cy={-20} r={20} fill="#f4e8a0" />
    <line x1={20} y1={-20} x2={20} y2={-32} />
    <line x1={20} y1={-20} x2={28} y2={-20} />
  </g>
);
