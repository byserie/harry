/** Escenarios y objetos de la T5 (galpón de Terminus, iglesia por dentro, hospital, Alexandria, granero, sótano inundado…). */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

const Cielo: React.FC<{ night?: boolean; dusk?: boolean; storm?: boolean }> = ({ night, dusk, storm }) => {
  const id = `sky6${night ? "n" : dusk ? "d" : storm ? "s" : ""}`;
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#0e1428" : dusk ? "#e88a5a" : storm ? "#3a4048" : "#9cc4e0"} />
          <stop offset="1" stopColor={night ? "#2a3048" : dusk ? "#f4c88a" : storm ? "#6a7078" : "#dcecf0"} />
        </linearGradient>
      </defs>
      <rect x={L} y={0} width={WW} height={H} fill={`url(#${id})`} />
      {night ? Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={L + rnd("st6" + i) * WW} cy={rnd("sy6" + i) * 700} r={1.5 + rnd("sr6" + i) * 2} fill="#fff" opacity={0.7} />) : null}
    </>
  );
};

/** Galpón de Terminus: canaleta de metal, ganchos, luz fría. */
export const Galpon: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#24262a" />
    {Array.from({ length: 6 }).map((_, i) => (
      <g key={i}>
        <line x1={-100 + i * 240} y1={0} x2={-100 + i * 240} y2={520} stroke="#5a5a60" strokeWidth={6} />
        <path d={`M ${-100 + i * 240} 520 q 20 30 0 50`} stroke="#8a8a90" strokeWidth={8} fill="none" />
      </g>
    ))}
    <g opacity={0.5 + Math.sin(t * 12) * 0.05}>
      <polygon points="440,0 640,0 900,1500 180,1500" fill="#e0f0ff" opacity={0.12} />
    </g>
    <rect x={L} y={1440} width={WW} height={H - 1440} fill="#3a3c40" />
    <rect x={-200} y={1470} width={1480} height={70} fill="#8a9096" stroke={INK} strokeWidth={6} />
    <rect x={-200} y={1470} width={1480} height={20} fill="#b0b8c0" />
  </Svg>
);

/** Iglesia de madera por dentro: bancos, cruz, vitral. */
export const IglesiaAdentro: React.FC<{ t: number; dark?: boolean; broken?: boolean }> = ({ t, dark = false, broken = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={dark ? "#1c1612" : "#6a4a30"} />
    {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={L + i * 130} y1={0} x2={L + i * 130} y2={1300} stroke={dark ? "#2a2018" : "#5a3e28"} strokeWidth={8} />)}
    <g transform="translate(540 520)" stroke={INK} strokeWidth={6}>
      <path d="M -120 160 L -120 -60 Q 0 -200 120 -60 L 120 160 Z" fill={dark ? "#2a3048" : "#e8c860"} />
      <path d="M -120 160 L 0 -40 L 120 160" fill="none" stroke="#c84a4a" strokeWidth={5} opacity={0.7} />
      <rect x={-12} y={-150} width={24} height={110} fill="#4a3020" />
      <rect x={-46} y={-120} width={92} height={22} fill="#4a3020" />
    </g>
    {dark ? <circle cx={540} cy={560} r={260} fill="#f8e0a0" opacity={0.06 + Math.sin(t * 2) * 0.02} /> : null}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill={dark ? "#2a1e14" : "#7a5a3a"} />
    {[0, 1].map((r) => (
      <g key={r}>
        <rect x={-300} y={1360 + r * 160} width={560} height={40} fill="#4a3020" stroke={INK} strokeWidth={5} transform={broken && r === 0 ? "rotate(-8 0 1380)" : undefined} />
        <rect x={820} y={1360 + r * 160} width={560} height={40} fill="#4a3020" stroke={INK} strokeWidth={5} />
      </g>
    ))}
  </Svg>
);

/** Pasillo del hospital Grady: azulejos, luces tubo, ventana a la ciudad. */
export const Hospital: React.FC<{ t: number; room?: boolean }> = ({ t, room = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8d0c8" />
    {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={L + i * 50} y1={900} x2={L + i * 50} y2={1360} stroke="#b0b8b0" strokeWidth={2} />)}
    <rect x={L} y={900} width={WW} height={8} fill="#8a9a8a" />
    {[100, 540, 980].map((x, i) => (
      <g key={i}>
        <rect x={x - 90} y={60} width={180} height={20} rx={8} fill="#f4fff4" opacity={0.6 + (i === 1 ? Math.sin(t * 20) * 0.1 : 0)} />
        <polygon points={`${x - 90},80 ${x + 90},80 ${x + 200},700 ${x - 200},700`} fill="#ffffff" opacity={0.05} />
      </g>
    ))}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-260} y={380} width={380} height={300} fill="#7a8aa0" />
      <path d="M -240 680 l 40 -120 l 30 50 l 40 -160 l 50 230 Z" fill="#4a5466" stroke="none" />
      <line x1={-70} y1={380} x2={-70} y2={680} />
    </g>
    {room ? (
      <g stroke={INK} strokeWidth={6}>
        <rect x={580} y={1180} width={520} height={60} fill="#e8eef0" />
        <rect x={580} y={1240} width={520} height={30} fill="#9aa4aa" />
        <line x1={600} y1={1270} x2={600} y2={1440} />
        <line x1={1080} y1={1270} x2={1080} y2={1440} />
        <rect x={1120} y={760} width={14} height={680} fill="#9aa4aa" />
        <rect x={1100} y={760} width={60} height={90} rx={10} fill="#d8eef8" />
      </g>
    ) : (
      <g stroke={INK} strokeWidth={6}>
        <rect x={560} y={560} width={220} height={540} fill="#8aa0a8" />
        <rect x={590} y={600} width={70} height={110} fill="#c8e0e8" />
      </g>
    )}
    <rect x={L} y={1360} width={WW} height={H - 1360} fill="#9aa49a" />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={L + i * 180} y1={1360} x2={L + i * 180 - 200} y2={H} stroke="#8a948a" strokeWidth={3} />)}
  </Svg>
);

/** Hueco del ascensor: cables, oscuridad y manos abajo. */
export const Ascensor: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#121216" />
    <rect x={160} y={0} width={760} height={H} fill="#1e1e24" stroke={INK} strokeWidth={8} />
    {[380, 700].map((x, i) => <line key={i} x1={x} y1={0} x2={x + Math.sin(t * 2 + i) * 6} y2={1600} stroke="#6a6a70" strokeWidth={10} />)}
    {Array.from({ length: 8 }).map((_, i) => (
      <path key={i} d={`M ${230 + i * 85} ${H} l ${Math.sin(t * 4 + i) * 20} -${140 + (i % 3) * 30}`} stroke="#8a9a7a" strokeWidth={18} strokeLinecap="round" />
    ))}
  </Svg>
);

/** Sótano inundado del banco de alimentos. */
export const Sotano: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#1e2420" />
    {[200, 560, 920].map((x, i) => <rect key={i} x={x - 70} y={500} width={140} height={900} fill="#3a3a34" stroke={INK} strokeWidth={6} />)}
    <rect x={L} y={1380} width={WW} height={H - 1380} fill="#3a4a3a" opacity={0.95} />
    {Array.from({ length: 18 }).map((_, i) => (
      <ellipse key={i} cx={L + ((i * 137 + t * 30) % WW)} cy={1400 + (i % 4) * 90} rx={60} ry={6} fill="#6a7a6a" opacity={0.4} />
    ))}
    {Array.from({ length: 6 }).map((_, i) => (
      <circle key={`h${i}`} cx={-80 + i * 230} cy={1480 + Math.sin(t * 2 + i) * 10} r={26} fill="#5a6a4a" opacity={0.6} stroke={INK} strokeWidth={3} />
    ))}
  </Svg>
);

/** Granero de noche, tormenta afuera. */
export const Granero: React.FC<{ t: number; storm?: boolean }> = ({ t, storm = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#3a2418" />
    {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={L + i * 100} y={0} width={92} height={1400} fill={i % 2 ? "#4a2e1e" : "#42281a"} />)}
    <g stroke={INK} strokeWidth={8}>
      <rect x={200} y={500} width={680} height={900} fill="#5a3a24" />
      <line x1={200} y1={500} x2={880} y2={1400} />
      <line x1={880} y1={500} x2={200} y2={1400} />
      <line x1={540} y1={500} x2={540} y2={1400} />
    </g>
    {storm && Math.sin(t * 3.7) > 0.96 ? <rect x={L} y={0} width={WW} height={H} fill="#fff" opacity={0.25} /> : null}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#6a5434" />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={L + rnd("pa" + i) * WW} y1={1420 + rnd("pb" + i) * 400} x2={L + rnd("pa" + i) * WW + 40} y2={1430 + rnd("pb" + i) * 400} stroke="#c8a858" strokeWidth={4} />)}
  </Svg>
);

/** Ruta seca con calor, o con tormenta. */
export const RutaSeca: React.FC<{ t: number; storm?: boolean; bottles?: boolean }> = ({ t, storm = false, bottles = false }) => (
  <Svg>
    <Cielo storm={storm} />
    {!storm ? <circle cx={860} cy={260} r={120} fill="#fff4c0" opacity={0.85} /> : null}
    <rect x={L} y={1100} width={WW} height={H - 1100} fill={storm ? "#5a6a4a" : "#c8b070"} />
    <polygon points={`${L},${H} 1540,${H} 640,1100 440,1100`} fill={storm ? "#3a3a40" : "#6a6460"} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={530} y={1150 + i * 180} width={20} height={70 + i * 20} fill="#e8d870" opacity={0.8} />)}
    {!storm ? Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${L + i * 360} 1080 q 60 -${10 + Math.sin(t * 3 + i) * 8} 120 0`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.3} />) : null}
    {storm ? Array.from({ length: 80 }).map((_, i) => {
      const x = L + rnd("rx" + i) * WW;
      const y = ((rnd("ry" + i) * H + t * 1600) % H);
      return <line key={i} x1={x} y1={y} x2={x - 16} y2={y + 60} stroke="#c8d8f0" strokeWidth={3} opacity={0.6} />;
    }) : null}
    {bottles ? Array.from({ length: 8 }).map((_, i) => (
      <g key={i} transform={`translate(${320 + (i % 4) * 120} ${1560 + Math.floor(i / 4) * 70})`} stroke={INK} strokeWidth={3}>
        <rect x={-14} y={-60} width={28} height={60} rx={8} fill="#a8d8f0" opacity={0.85} />
        <rect x={-6} y={-72} width={12} height={12} fill="#3a7ab8" />
      </g>
    )) : null}
  </Svg>
);

/** Alexandria: calle con casas lindas, muro de chapa, portón. */
export const Alexandria: React.FC<{ t: number; night?: boolean; dusk?: boolean; gate?: number; wall?: boolean }> = ({ t, night, dusk, gate = 0, wall = true }) => (
  <Svg>
    <Cielo night={night} dusk={dusk} />
    {[-360, 40, 440, 840, 1240].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={x} y={760} width={340} height={420} fill={["#e8e0d0", "#d0dce8", "#e8d8c8", "#dce8d8", "#e8dce0"][i]} />
        <polygon points={`${x - 30},770 ${x + 170},600 ${x + 370},770`} fill={["#5a4a4a", "#4a5a6a", "#6a4a3a", "#4a5a4a", "#5a4a5a"][i]} />
        <rect x={x + 30} y={840} width={90} height={90} fill={night ? "#f8e090" : "#9ac0d8"} />
        <rect x={x + 220} y={840} width={90} height={90} fill={night ? "#f8e090" : "#9ac0d8"} />
        <rect x={x + 130} y={1000} width={80} height={180} fill="#5a3a2a" />
        <rect x={x + 60} y={620} width={110} height={60} fill="#2a3a5a" transform={`skewX(-20)`} opacity={i % 2 ? 1 : 0} />
      </g>
    ))}
    <rect x={L} y={1180} width={WW} height={60} fill="#5a8a3a" stroke={INK} strokeWidth={4} />
    <rect x={L} y={1240} width={WW} height={H - 1240} fill="#7a7a7a" />
    <rect x={L} y={1240} width={WW} height={16} fill="#b8b8b0" />
    {wall ? (
      <g stroke={INK} strokeWidth={6}>
        <rect x={L} y={1050} width={500} height={190} fill="#8a8a92" />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={L + i * 64} y1={1050} x2={L + i * 64} y2={1240} stroke="#6a6a72" strokeWidth={5} />)}
        <rect x={40 - gate * 300} y={1050} width={150} height={190} fill="#7a7a82" />
      </g>
    ) : null}
    {[200, 760].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={4}>
        <rect x={x} y={1080} width={10} height={160} fill="#2a2a2a" />
        <rect x={x - 30} y={1060} width={70} height={30} fill="#1a2a4a" />
        <rect x={x - 26} y={1064} width={62} height={22} fill="#3a6ab8" opacity={0.8 + Math.sin(t * 2) * 0.1} />
      </g>
    ))}
  </Svg>
);

/** Interior de casa de Alexandria: living con sillón, lámpara y cocina. */
export const CasaAlex: React.FC<{ t: number; night?: boolean }> = ({ night = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#3a3448" : "#e8dcc8"} />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + i * 200} y={0} width={100} height={1300} fill="#000" opacity={0.03} />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-240} y={420} width={360} height={340} fill={night ? "#1a2040" : "#a8d0e8"} />
      <line x1={-60} y1={420} x2={-60} y2={760} />
      <rect x={660} y={980} width={560} height={150} rx={30} fill="#7a8a6a" />
      <rect x={660} y={880} width={560} height={110} rx={30} fill="#8a9a7a" />
      <line x1={260} y1={760} x2={260} y2={1300} strokeWidth={8} />
      <path d="M 200 760 L 320 760 L 290 680 L 230 680 Z" fill="#f4e0a0" />
      <rect x={-300} y={1080} width={420} height={40} fill="#c8b090" />
      <rect x={-280} y={1120} width={20} height={180} fill="#8a6a4a" />
      <rect x={80} y={1120} width={20} height={180} fill="#8a6a4a" />
    </g>
    {night ? <circle cx={260} cy={720} r={180} fill="#f8e0a0" opacity={0.15} /> : null}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#a87a50" />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={L + i * 150} y1={1300} x2={L + i * 150} y2={H} stroke="#8a6040" strokeWidth={3} />)}
  </Svg>
);

/** Ciudad en ruinas (Richmond / Atlanta): edificios rotos, humo. */
export const Ruinas: React.FC<{ t: number; dusk?: boolean }> = ({ t, dusk = false }) => (
  <Svg>
    <Cielo dusk={dusk} />
    {Array.from({ length: 9 }).map((_, i) => {
      const x = L + i * 230, h = 300 + rnd("bh" + i) * 500;
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <path d={`M ${x} 1200 L ${x} ${1200 - h} L ${x + 80} ${1200 - h + 40} L ${x + 120} ${1200 - h - 20} L ${x + 200} ${1200 - h + 30} L ${x + 200} 1200 Z`} fill={["#6a6a72", "#5a5a62", "#7a7068"][i % 3]} />
          {Array.from({ length: 4 }).map((_, k) => <rect key={k} x={x + 30 + (k % 2) * 80} y={1200 - h + 80 + Math.floor(k / 2) * 120} width={50} height={60} fill="#1a1a20" />)}
        </g>
      );
    })}
    {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={700 + Math.sin(t + i) * 30} cy={700 - ((t * 30 + i * 80) % 500)} r={50 + i * 10} fill="#4a4a50" opacity={0.4} />)}
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#5a5a5a" />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + rnd("rb" + i) * WW} y={1240 + rnd("rc" + i) * 300} width={40 + rnd("rd" + i) * 60} height={20} fill="#4a4a4a" stroke={INK} strokeWidth={3} transform={`rotate(${rnd("re" + i) * 40 - 20})`} />)}
  </Svg>
);

/** Campo de autos (trampa de los Lobos). */
export const CampoAutos: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Cielo />
    <rect x={L} y={1100} width={WW} height={H - 1100} fill="#7a8a4a" />
    {Array.from({ length: 10 }).map((_, i) => {
      const x = L + 120 + (i % 5) * 380, y = 1250 + Math.floor(i / 5) * 280;
      return (
        <g key={i} transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
          <rect x={-130} y={-70} width={260} height={90} rx={18} fill={["#8a3a3a", "#3a5a8a", "#6a6a6a", "#8a7a3a", "#3a6a4a"][i % 5]} />
          <rect x={-90} y={-120} width={170} height={60} rx={12} fill="#2a3040" />
          <circle cx={-80} cy={22} r={24} fill="#222" />
          <circle cx={80} cy={22} r={24} fill="#222" />
          <circle cx={-20 + Math.sin(t * 3 + i) * 6} cy={-92} r={16} fill="#8a9a7a" />
        </g>
      );
    })}
  </Svg>
);

/** Cartel de Terminus tachado: "NO HAY SANTUARIO". */
export const CartelTachado: React.FC = () => (
  <g stroke={INK} strokeWidth={5}>
    <rect x={-14} y={0} width={28} height={420} fill="#6a5a4a" />
    <rect x={-220} y={-160} width={440} height={200} rx={8} fill="#e8e0c8" />
    <text x={0} y={-90} fontSize={34} fontWeight={800} textAnchor="middle" fill="#3a3a3a" stroke="none" fontFamily="sans-serif">TERMINUS</text>
    <line x1={-160} y1={-100} x2={160} y2={-100} stroke="#2a2a2a" strokeWidth={10} />
    <text x={0} y={-30} fontSize={30} fontWeight={900} textAnchor="middle" fill="#c83a3a" stroke="none" fontFamily="sans-serif">NO HAY SANTUARIO</text>
    <text x={0} y={10} fontSize={26} fontWeight={900} textAnchor="middle" fill="#c83a3a" stroke="none" fontFamily="sans-serif">SOLO MUERTE</text>
  </g>
);

/** Bastón de Morgan. */
export const Baston: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-150} width={12} height={260} rx={5} fill="#a87a4a" transform="rotate(10)" />
  </g>
);

/** Galletas en una bandeja. */
export const Galletas: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <ellipse cx={30} cy={-6} rx={50} ry={12} fill="#c8c8d0" />
    {[0, 1, 2].map((i) => <circle key={i} cx={6 + i * 24} cy={-14} r={11} fill="#c8904a" />)}
  </g>
);

/** Tijeras. */
export const Tijeras: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <circle cx={4} cy={-6} r={8} fill="none" />
    <circle cx={4} cy={10} r={8} fill="none" />
    <path d="M 10 -2 L 54 4 M 10 6 L 54 0" stroke="#c8c8d0" strokeWidth={5} />
  </g>
);

/** Cámara de video de Deanna. */
export const Camara: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-24} width={56} height={34} rx={6} fill="#2a2a2a" />
    <circle cx={60} cy={-7} r={12} fill="#4a4a5a" />
    <circle cx={14} cy={-14} r={4} fill="#ff4a4a" />
  </g>
);
