/** Escenarios de la T11: Commonwealth, Meridian, tribunal, campo de presos, puesto 22, oficina de Pamela. */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

/** Ciudad de la Commonwealth: edificios limpios, faroles, banderines. night: luces; party: guirnaldas de Halloween. */
export const Commonwealth: React.FC<{ t: number; night?: boolean; party?: boolean }> = ({ t, night, party }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#26304a" : "#bcd8ec"} />
    {Array.from({ length: 7 }).map((_, i) => {
      const x = L + 40 + i * 290;
      const h = 620 + (i % 3) * 140;
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <rect x={x} y={1260 - h} width={250} height={h} fill={["#e8dcc8", "#d8c8b0", "#c8d0d8"][i % 3]} />
          {Array.from({ length: Math.floor(h / 160) }).map((__, r) => [0, 1].map((c) => <rect key={r + "-" + c} x={x + 40 + c * 100} y={1260 - h + 60 + r * 160} width={70} height={90} fill={night ? (rnd("cw" + i + r + c) > 0.4 ? "#f8e08a" : "#3a4058") : "#9cc0d8"} />))}
        </g>
      );
    })}
    <rect x={L} y={1260} width={WW} height={H - 1260} fill="#b8b4a8" />
    <rect x={L} y={1260} width={WW} height={30} fill="#8a8678" />
    {[60, 540, 1020].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={x - 8} y={1000} width={16} height={260} fill="#3a3a42" />
        <circle cx={x} cy={990} r={26} fill={night ? "#f8e08a" : "#e8e8d8"} />
      </g>
    ))}
    {party ? Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M ${L + 80 + i * 140} 600 l 40 70 l 40 -70 Z`} fill={i % 2 ? "#f08a2a" : "#3a2a4a"} stroke={INK} strokeWidth={3} transform={`translate(0 ${Math.sin(t * 2 + i) * 6})`} />) : null}
    {party ? <path d={`M ${L} 600 Q 540 680 ${L + WW} 600`} stroke={INK} strokeWidth={4} fill="none" /> : null}
  </Svg>
);

/** Meridian: base de piedra de los Segadores, de noche con antorchas. */
export const Meridian: React.FC<{ t: number; fire?: number }> = ({ t, fire = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#2a2a3a" />
    <circle cx={850} cy={260} r={70} fill="#e8e4c8" opacity={0.8} />
    <g stroke={INK} strokeWidth={6}>
      <rect x={60} y={500} width={960} height={800} fill="#6a6058" />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={60 + i * 108} y={440} width={70} height={70} fill="#6a6058" />)}
      <path d="M 440 1300 L 440 1000 Q 540 900 640 1000 L 640 1300 Z" fill="#2a201a" />
      {[0, 1, 2, 3].map((i) => <rect key={"v" + i} x={140 + i * 240} y={640} width={60} height={120} fill="#f4c070" opacity={0.7} />)}
    </g>
    {[200, 880].map((x, i) => (
      <g key={i}>
        <circle cx={x} cy={940} r={120} fill="#f4a030" opacity={0.15 + 0.05 * Math.sin(t * 9 + i)} />
        <path d={`M ${x - 18} 960 Q ${x} ${900 - 10 * Math.sin(t * 11 + i)} ${x + 18} 960 Z`} fill="#f4c040" />
      </g>
    ))}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#3a3a32" />
    {fire > 0 ? Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${100 + i * 120} 1300 q 30 ${-120 - 40 * Math.sin(t * 7 + i)} 60 0 Z`} fill="#e8502a" opacity={0.8 * fire} />) : null}
  </Svg>
);

/** Tribunal: estrado, bandera y público. */
export const Tribunal: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8c8a8" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={L + 80 + i * 340} y={300} width={60} height={1000} fill="#c8b490" stroke={INK} strokeWidth={4} />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={340} y={900} width={400} height={300} fill="#7a4a2a" />
      <rect x={300} y={860} width={480} height={50} fill="#8a5a3a" />
      <rect x={520} y={420} width={10} height={360} fill="#4a4a4a" />
      <rect x={530} y={420} width={180} height={110} fill="#2a5a8a" />
      <circle cx={620} cy={475} r={26} fill="#e8d070" />
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#8a6a4a" />
  </Svg>
);

/** Campo de presos: carpas, alambre y torre de guardia. */
export const CampoPresos: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#2a3040" : "#c8c0a8"} />
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#8a7a5a" />
    {[0, 1, 2].map((i) => (
      <g key={i} stroke={INK} strokeWidth={5} transform={`translate(${-80 + i * 480} 1260)`}>
        <path d="M -170 0 L 0 -220 L 170 0 Z" fill="#9a9a7a" />
        <path d="M -30 0 L 0 -80 L 30 0 Z" fill="#3a3a2a" />
      </g>
    ))}
    <g stroke={INK} strokeWidth={5}>
      <rect x={880} y={700} width={20} height={500} fill="#5a4a3a" />
      <rect x={980} y={700} width={20} height={500} fill="#5a4a3a" />
      <rect x={850} y={620} width={180} height={100} fill="#6a5a4a" />
    </g>
    {night ? <path d={`M 940 680 L ${600 + Math.sin(t) * 200} 1500 L ${900 + Math.sin(t) * 200} 1500 Z`} fill="#fff4c0" opacity={0.2} /> : null}
    <line x1={L} y1={1120} x2={L + WW} y2={1120} stroke="#5a5a5a" strokeWidth={4} />
    <line x1={L} y1={1160} x2={L + WW} y2={1160} stroke="#5a5a5a" strokeWidth={4} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={L + i * 180} y={1080} width={10} height={120} fill="#5a4a3a" />)}
  </Svg>
);

/** Puesto 22: galpón militar con reflectores, de noche. */
export const Puesto: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#1e2636" />
    <g stroke={INK} strokeWidth={6}>
      <path d="M 40 1250 L 40 760 Q 540 520 1040 760 L 1040 1250 Z" fill="#5a6a5a" />
      <rect x={420} y={980} width={240} height={270} fill="#2a2a2a" />
      <text x={540} y={880} fontSize={90} textAnchor="middle" fill="#f4f0d8" stroke="none" fontWeight={700}>22</text>
    </g>
    <path d={`M 120 700 L ${300 + Math.sin(t * 0.8) * 160} 1600 L ${560 + Math.sin(t * 0.8) * 160} 1600 Z`} fill="#fff4c0" opacity={0.15} />
    <rect x={L} y={1250} width={WW} height={H - 1250} fill="#3a3a32" />
  </Svg>
);

/** Oficina de Pamela: ventanal, escritorio elegante. */
export const Oficina: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8dcc8" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={160} y={300} width={760} height={600} fill="#a8c8e0" />
      <line x1={540} y1={300} x2={540} y2={900} />
      <path d="M 120 280 Q 160 600 120 940 L 60 940 L 60 280 Z" fill="#8a2a3a" />
      <path d="M 960 280 Q 920 600 960 940 L 1020 940 L 1020 280 Z" fill="#8a2a3a" />
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#6a3a2a" />
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#8a2a3a" opacity={0.4} />
  </Svg>
);
