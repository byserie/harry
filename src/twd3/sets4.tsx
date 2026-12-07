/** Escenarios de The Walking Dead T3: prisión, Woodbury y alrededores. Mundo de 2000 de ancho (L=-460), piso ~1300. */
import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { MiniZ } from "../twd/sets2";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;

const Arboles: React.FC<{ y: number; c?: string; n?: number; seed?: string }> = ({ y, c = "#2f5a3a", n = 14, seed = "a" }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = L + (i + 0.5) * (WW / n) + (rnd(seed + i) - 0.5) * 60;
      const r = 90 + rnd(seed + "r" + i) * 60;
      return <circle key={i} cx={x} cy={y - r * 0.4} r={r} fill={c} stroke={INK} strokeWidth={5} />;
    })}
  </g>
);

const Alambrado: React.FC<{ y0: number; y1: number; gate?: number; color?: string }> = ({ y0, y1, gate = 0, color = "#5a5a62" }) => (
  <g>
    <g stroke={color} strokeWidth={3} opacity={0.85}>
      {Array.from({ length: 50 }).map((_, i) => <line key={i} x1={L + i * 44} y1={y0} x2={L + i * 44 + 44} y2={y1} />)}
      {Array.from({ length: 50 }).map((_, i) => <line key={`b${i}`} x1={L + i * 44 + 44} y1={y0} x2={L + i * 44} y2={y1} />)}
    </g>
    <g stroke={INK} strokeWidth={6}>
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={L + i * 200} y1={y0 - 40} x2={L + i * 200} y2={y1} stroke="#4a4a52" strokeWidth={12} />)}
      <path d={`M ${L} ${y0 - 30} ${Array.from({ length: 40 }).map((_, i) => `q 25 -24 50 0`).join(" ")}`} fill="none" stroke="#8a8a92" strokeWidth={4} />
    </g>
    {gate > 0 ? <rect x={440 + gate * 260} y={y0} width={260} height={y1 - y0} fill="none" stroke="#3a3a42" strokeWidth={8} /> : null}
  </g>
);

const Torre: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <rect x={-40} y={-420} width={80} height={420} fill="#8a8a82" />
    <rect x={-90} y={-520} width={180} height={110} fill="#a8a89a" />
    <rect x={-70} y={-500} width={140} height={60} fill="#3a4a5a" />
    <path d="M -110 -520 L 0 -580 L 110 -520 Z" fill="#5a5a52" />
  </g>
);

/** Patio de la prisión: edificio gris con torres, doble alambrado, pasto. */
export const Prision: React.FC<{ t: number; walkers?: number; night?: boolean; dusk?: boolean; gateOpen?: boolean; smoke?: number; fire?: number; truck?: number; sirena?: boolean; inside?: boolean }> = ({ t, walkers = 0, night = false, dusk = false, gateOpen = false, smoke = 0, fire = 0, truck = -1, sirena = false, inside = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#141c34" : dusk ? "#e8a070" : "#b8c8d0"} />
    {night ? Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={L + rnd("s" + i) * WW} cy={rnd("y" + i) * 500} r={2.5} fill="#e8e8f0" />) : null}
    <Arboles y={760} c={night ? "#1a2a24" : "#3a5a3a"} seed="pb" />
    {/* edificio */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-300} y={420} width={1700} height={520} fill={night ? "#3a3e48" : "#8a8e88"} />
      <rect x={-300} y={400} width={1700} height={40} fill={night ? "#2a2e38" : "#6a6e68"} />
      {Array.from({ length: 12 }).map((_, i) => <g key={i}><rect x={-240 + i * 135} y={520} width={70} height={110} fill={night ? "#e8c860" : "#2a3038"} opacity={night && i % 3 ? 0.4 : 1} />{Array.from({ length: 3 }).map((__, k) => <line key={k} x1={-225 + i * 135 + k * 20} y1={520} x2={-225 + i * 135 + k * 20} y2={630} stroke="#5a5a62" strokeWidth={4} />)}</g>)}
      <rect x={480} y={720} width={200} height={220} fill="#3a3a42" />
    </g>
    <Torre x={-380} y={960} />
    <Torre x={1450} y={960} />
    <rect x={L} y={940} width={WW} height={H - 940} fill={night ? "#2a3a2a" : "#7a9a5a"} />
    {inside ? null : <Alambrado y0={960} y1={1240} color={night ? "#6a6a72" : "#4a4a52"} gate={0} />}
    <Alambrado y0={inside ? 980 : 1150} y1={inside ? 1180 : 1420} gate={gateOpen ? 1 : 0} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${L + i * 170 + 30} ${1400 + (i % 3) * 120} l 10 -24 l 10 24`} stroke={night ? "#3a5a3a" : "#5a8a3a"} strokeWidth={6} fill="none" />)}
    {walkers > 0 ? Array.from({ length: Math.round(12 * walkers) }).map((_, i) => <MiniZ key={i} x={L + 100 + ((i * 167 + t * 22) % (WW - 200))} y={inside ? 1120 + (i % 3) * 30 : 1000 + (i % 3) * 25} t={t} i={i} s={0.7} />) : null}
    {truck >= 0 ? (
      <g transform={`translate(${truck} 1330)`} stroke={INK} strokeWidth={6}>
        <rect x={-260} y={-300} width={380} height={270} fill="#6a6a5a" />
        <rect x={120} y={-220} width={160} height={190} rx={18} fill="#8a3a2a" />
        <rect x={160} y={-200} width={90} height={70} fill="#a8c8d8" />
        <circle cx={-170} cy={-30} r={46} fill="#2a2a2e" />
        <circle cx={200} cy={-30} r={46} fill="#2a2a2e" />
      </g>
    ) : null}
    {fire > 0 ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-100 + i * 260} 940 q ${30 + Math.sin(t * 7 + i) * 20} ${-160 * fire} 60 ${-260 * fire} q 30 ${120 * fire} 60 ${260 * fire} Z`} fill={i % 2 ? "#f0a020" : "#e8501a"} opacity={0.9} />) : null}
    {smoke > 0 ? [0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={L + 200 + i * 280 + Math.sin(t + i) * 40} cy={1100 - ((t * 30 + i * 80) % 300)} r={170 + (i % 3) * 40} fill="#d8d8dc" opacity={0.55 * smoke} />) : null}
    {sirena ? <circle cx={580} cy={700} r={46} fill="#ff2a2a" opacity={0.5 + 0.5 * Math.sin(t * 12)} /> : null}
    {sirena ? <rect x={L} y={0} width={WW} height={H} fill="#ff0000" opacity={0.08 + 0.08 * Math.sin(t * 12)} /> : null}
  </Svg>
);

/** La prisión vista desde el bosque, a lo lejos. */
export const PrisionLejos: React.FC<{ t: number; walkers?: number }> = ({ t, walkers = 1 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8d4d8" />
    <rect x={L} y={700} width={WW} height={600} fill="#8aa868" />
    <g stroke={INK} strokeWidth={4}>
      <rect x={100} y={560} width={880} height={240} fill="#8a8e88" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={130 + i * 85} y={610} width={36} height={50} fill="#2a3038" />)}
    </g>
    <Torre x={40} y={820} s={0.6} />
    <Torre x={1040} y={820} s={0.6} />
    <g stroke="#5a5a62" strokeWidth={2} opacity={0.8}>
      {Array.from({ length: 60 }).map((_, i) => <line key={i} x1={-60 + i * 22} y1={820} x2={-60 + i * 22 + 22} y2={900} />)}
    </g>
    {Array.from({ length: Math.round(10 * walkers) }).map((_, i) => <MiniZ key={i} x={160 + ((i * 97 + t * 10) % 760)} y={840} t={t} i={i} s={0.35} />)}
    {/* árboles en primer plano (escondidos en el bosque) */}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#4a6a3a" />
    {[-380, -240, 1360, 1480].map((x, i) => <g key={i}><rect x={x} y={0} width={70} height={1400} fill="#5a3a22" stroke={INK} strokeWidth={6} /><circle cx={x + 35} cy={80} r={200} fill="#2f5a3a" stroke={INK} strokeWidth={6} /></g>)}
  </Svg>
);

/** Pasillo de la prisión: celdas, oscuridad, linternas. alarm = luz roja girando. */
export const Pasillo: React.FC<{ t: number; dark?: number; alarm?: boolean; lights?: number[] }> = ({ t, dark = 0.6, alarm = false, lights = [] }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#5a5e5a" />
    <rect x={L} y={0} width={WW} height={260} fill="#3a3e3a" />
    {Array.from({ length: 7 }).map((_, i) => (
      <g key={i} stroke={INK} strokeWidth={6}>
        <rect x={L + 40 + i * 290} y={520} width={220} height={780} fill="#1e2220" />
        {Array.from({ length: 6 }).map((__, k) => <line key={k} x1={L + 60 + i * 290 + k * 36} y1={520} x2={L + 60 + i * 290 + k * 36} y2={1300} stroke="#7a7e7a" strokeWidth={7} />)}
        <text x={L + 150 + i * 290} y={500} fontSize={40} fontWeight={800} fill="#c8c8b8" stroke="none" textAnchor="middle">{`C-${i + 1}`}</text>
      </g>
    ))}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#4a4a46" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={L + i * 260} y1={1300} x2={L + i * 260 - 120} y2={H} stroke="#3a3a36" strokeWidth={4} />)}
    <rect x={L} y={0} width={WW} height={H} fill="#000008" opacity={dark} />
    {lights.map((x, i) => <path key={i} d={`M ${x} 1050 L ${x + 700} 850 L ${x + 700} 1450 Z`} fill="#fff4c0" opacity={0.22} />)}
    {alarm ? <rect x={L} y={0} width={WW} height={H} fill="#ff1010" opacity={0.18 + 0.15 * Math.sin(t * 10)} /> : null}
    {alarm ? <circle cx={540} cy={200} r={50} fill="#ff2a2a" stroke={INK} strokeWidth={6} opacity={0.6 + 0.4 * Math.sin(t * 10)} /> : null}
  </Svg>
);

/** Bloque de celdas de dos pisos, con pasarela arriba. */
export const Celdas: React.FC<{ t: number; dark?: number }> = ({ t, dark = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#7a7e78" />
    {[0, 1].map((row) => (
      <g key={row}>
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} stroke={INK} strokeWidth={5}>
            <rect x={L + 30 + i * 250} y={row ? 860 : 260} width={190} height={row ? 440 : 380} fill="#3a3e3a" />
            {Array.from({ length: 5 }).map((__, k) => <line key={k} x1={L + 50 + i * 250 + k * 38} y1={row ? 860 : 260} x2={L + 50 + i * 250 + k * 38} y2={row ? 1300 : 640} stroke="#9a9e98" strokeWidth={6} />)}
          </g>
        ))}
      </g>
    ))}
    {/* pasarela */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={L} y={640} width={WW} height={40} fill="#5a5e58" />
      <line x1={L} y1={560} x2={L + WW} y2={560} stroke="#3a3e38" strokeWidth={8} />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={L + i * 70} y1={560} x2={L + i * 70} y2={640} stroke="#3a3e38" strokeWidth={5} />)}
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#6a6a62" />
    <rect x={L} y={0} width={WW} height={H} fill="#000010" opacity={dark} />
    {[200, 900].map((x, i) => <path key={i} d={`M ${x} 0 L ${x - 120 + Math.sin(t * 0.5 + i) * 10} 1300 L ${x + 160} 1300 L ${x + 60} 0 Z`} fill="#fff8d0" opacity={0.1} />)}
  </Svg>
);

/** Cafetería con reja: mesas, bandejas. */
export const Cafeteria: React.FC<{ t: number; bars?: boolean }> = ({ t, bars = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8c4a8" />
    {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={L} y={i * 70} width={WW} height={3} fill="#b8b498" />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-300} y={460} width={1500} height={140} fill="#8a8a7a" />
      <text x={450} y={555} fontSize={70} fontWeight={800} fill="#3a3a32" stroke="none" textAnchor="middle">COMEDOR</text>
      {[-260, 340, 940].map((x, i) => <g key={i}><rect x={x} y={1180} width={360} height={30} fill="#9a9a8a" /><rect x={x + 30} y={1210} width={20} height={90} fill="#5a5a52" /><rect x={x + 310} y={1210} width={20} height={90} fill="#5a5a52" /></g>)}
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#9a988a" />
    {bars ? <g stroke="#3a3a42" strokeWidth={14}>{Array.from({ length: 26 }).map((_, i) => <line key={i} x1={L + i * 80} y1={0} x2={L + i * 80} y2={H} />)}<line x1={L} y1={700} x2={L + WW} y2={700} strokeWidth={18} /></g> : null}
  </Svg>
);

/** Sala de calderas: caños, oscuridad, un teléfono viejo en la pared. ring = el teléfono suena (vibra). */
export const Calderas: React.FC<{ t: number; ring?: boolean; cut?: number }> = ({ t, ring = false, cut = 0 }) => {
  const sh = ring ? Math.sin(t * 60) * 5 : 0;
  return (
    <Svg>
      <rect x={L} y={0} width={WW} height={H} fill="#3a3430" />
      <g stroke={INK} strokeWidth={6}>
        {[200, 380, 560].map((y, i) => <rect key={i} x={L} y={y} width={WW} height={50} fill="#6a5a4a" />)}
        <rect x={-420} y={700} width={360} height={600} rx={40} fill="#5a4a3a" />
        <circle cx={-240} cy={900} r={60} fill="#2a2420" />
        <rect x={1120} y={760} width={300} height={540} rx={30} fill="#5a4a3a" />
        {/* teléfono */}
        <g transform={`translate(${640 + sh} 820)`}>
          <rect x={-70} y={-120} width={140} height={220} rx={16} fill="#1a1a1a" />
          <circle cx={0} cy={10} r={40} fill="#3a3a3a" />
          <rect x={-90} y={-160} width={180} height={50} rx={24} fill="#1a1a1a" />
          <path d={`M 70 60 q 60 80 ${cut ? 30 : 0} ${cut ? 200 : 420}`} stroke="#1a1a1a" strokeWidth={8} fill="none" />
        </g>
      </g>
      {cut ? <path d="M 700 1080 l 20 -10 M 700 1092 l 24 4" stroke="#c8a040" strokeWidth={4} /> : null}
      <rect x={L} y={1300} width={WW} height={H - 1300} fill="#2a2622" />
      <ellipse cx={640} cy={900} rx={500} ry={420} fill="#fff0c0" opacity={0.08} />
      {ring ? <text x={640 + sh} y={620} fontSize={90} fontWeight={800} fill="#ffe14d" textAnchor="middle" stroke={INK} strokeWidth={4}>RIIING</text> : null}
    </Svg>
  );
};

/** Calle de Woodbury: casas cálidas, banderitas, muro al fondo. */
export const Woodbury: React.FC<{ t: number; night?: boolean; crowd?: number; panic?: boolean }> = ({ t, night = false, crowd = 0, panic = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#1e2240" : "#f0d898"} />
    <g stroke={INK} strokeWidth={6}>
      {[-420, 80, 580, 1080].map((x, i) => (
        <g key={i}>
          <rect x={x} y={480} width={420} height={760} fill={["#e8b070", "#d89060", "#f0c880", "#c88a58"][i]} />
          <path d={`M ${x - 30} 480 L ${x + 210} 340 L ${x + 450} 480 Z`} fill="#8a4a2a" />
          <rect x={x + 60} y={600} width={110} height={140} fill={night ? "#ffe080" : "#a8d0e0"} />
          <rect x={x + 250} y={600} width={110} height={140} fill={night ? "#ffe080" : "#a8d0e0"} />
          <rect x={x + 160} y={980} width={100} height={260} fill="#6a3a22" />
        </g>
      ))}
    </g>
    {/* banderitas */}
    <path d={`M ${L} 380 Q 540 520 ${L + WW} 380`} stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: 24 }).map((_, i) => {
      const x = L + 40 + i * 82;
      const y = 380 + 140 * (1 - Math.pow((x - 540) / 1000, 2)) - 10;
      return <path key={i} d={`M ${x} ${y} l 30 0 l -15 40 Z`} fill={["#e84a4a", "#f0c040", "#4a8ae8", "#4ac86a"][i % 4]} stroke={INK} strokeWidth={2} />;
    })}
    <rect x={L} y={1240} width={WW} height={H - 1240} fill={night ? "#3a3a44" : "#c8b8a0"} />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + i * 210} y={1420} width={120} height={14} fill={night ? "#5a5a64" : "#e8dcc8"} />)}
    {/* faroles */}
    {[-200, 800].map((x, i) => <g key={i} stroke={INK} strokeWidth={5}><line x1={x} y1={900} x2={x} y2={1250} strokeWidth={10} /><rect x={x - 26} y={860} width={52} height={50} fill="#ffe080" /></g>)}
    {night ? [-200, 800].map((x, i) => <circle key={i} cx={x} cy={885} r={110} fill="#ffe080" opacity={0.25} />) : null}
    {crowd > 0 ? Array.from({ length: Math.round(16 * crowd) }).map((_, i) => {
      const x = L + 80 + (i * 123) % (WW - 160) + (panic ? Math.sin(t * 4 + i) * 60 : 0);
      return <g key={i} transform={`translate(${x} ${1260 + (i % 2) * 30})`}><rect x={-16} y={-90} width={32} height={90} rx={10} fill={["#6a5a8a", "#8a6a4a", "#4a6a8a", "#8a4a4a"][i % 4]} stroke={INK} strokeWidth={3} /><circle cx={0} cy={-104} r={18} fill="#e8c4a4" stroke={INK} strokeWidth={3} /></g>;
    }) : null}
  </Svg>
);

/** El muro de Woodbury de noche, con antorchas, visto desde el bosque. */
export const MuroWoodbury: React.FC<{ t: number; smoke?: number }> = ({ t, smoke = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#141a30" />
    {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={L + rnd("w" + i) * WW} cy={rnd("v" + i) * 500} r={2.5} fill="#e8e8f0" />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={L} y={700} width={WW} height={560} fill="#4a3a2a" />
      {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={L + i * 130} y={700} width={8} height={560} fill="#2a2018" />)}
      {[0, 1, 2, 3].map((i) => <rect key={`c${i}`} x={L + 100 + i * 520} y={760} width={260} height={400} fill="#6a5a3a" opacity={0.6} />)}
    </g>
    {[-300, 200, 700, 1200].map((x, i) => (
      <g key={i}>
        <line x1={x} y1={640} x2={x} y2={720} stroke={INK} strokeWidth={8} />
        <path d={`M ${x - 18} 640 q 18 ${-60 - Math.sin(t * 9 + i) * 14} 36 0 Z`} fill="#f0a020" />
        <circle cx={x} cy={620} r={90} fill="#f0a020" opacity={0.18} />
      </g>
    ))}
    <rect x={L} y={1260} width={WW} height={H - 1260} fill="#1a2a1e" />
    {smoke > 0 ? [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={L + 300 + i * 340 + Math.sin(t + i) * 40} cy={900 - ((t * 40 + i * 90) % 300)} r={200} fill="#9a9aa8" opacity={0.5 * smoke} />) : null}
    {[-430, -300, 1380, 1500].map((x, i) => <g key={i}><rect x={x} y={0} width={60} height={1500} fill="#2a1e14" stroke={INK} strokeWidth={6} /><circle cx={x + 30} cy={60} r={190} fill="#142a1e" stroke={INK} strokeWidth={6} /></g>)}
  </Svg>
);

/** Peceras iluminadas con cabezas (siluetas). broken: vidrios rotos en el piso. */
export const Peceras: React.FC<{ t: number; broken?: number; x?: number }> = ({ t, broken = 0, x = -380 }) => (
  <g>
    {Array.from({ length: 9 }).map((_, i) => {
      const cx = x + (i % 3) * 230;
      const cy = 380 + Math.floor(i / 3) * 260;
      const gone = broken > 0 && i % 2 === 0;
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <rect x={cx} y={cy} width={200} height={210} fill={gone ? "#2a2420" : "#5a8a9a"} opacity={gone ? 0.6 : 0.85} />
          {gone ? null : <ellipse cx={cx + 100 + Math.sin(t + i) * 6} cy={cy + 110} rx={48} ry={58} fill="#4a6a4a" stroke="none" opacity={0.85} />}
          {gone ? null : <rect x={cx} y={cy} width={200} height={210} fill="#a8f0ff" opacity={0.15} stroke="none" />}
        </g>
      );
    })}
  </g>
);

/** Departamento del Gobernador / cuarto secreto. */
export const DeptoGob: React.FC<{ t: number; broken?: number; door?: number }> = ({ t, broken = 0, door = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#3a2a22" />
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={L + i * 130} y={0} width={4} height={1300} fill="#4a362c" />)}
    <Peceras t={t} broken={broken} />
    <g stroke={INK} strokeWidth={6}>
      {/* sillón */}
      <rect x={520} y={1080} width={300} height={220} rx={30} fill="#7a2a2a" />
      <rect x={500} y={980} width={60} height={320} rx={20} fill="#6a2222" />
      <rect x={780} y={980} width={60} height={320} rx={20} fill="#6a2222" />
      {/* puerta del cuarto de Penny */}
      <rect x={1080} y={620} width={260} height={680} fill={door > 0 ? "#141010" : "#5a3a28"} />
      <circle cx={1300} cy={980} r={12} fill="#c8a040" />
      {/* mesita con whisky */}
      <rect x={880} y={1160} width={140} height={20} fill="#5a3a28" />
      <rect x={930} y={1100} width={36} height={60} fill="#c88a30" opacity={0.8} />
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#5a3a2a" />
    {broken > 0 ? Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${-420 + rnd("g" + i) * 900} ${1340 + rnd("h" + i) * 200} l 20 -14 l 10 20 Z`} fill="#c8f0ff" stroke={INK} strokeWidth={2} opacity={0.8 * broken} />) : null}
    <ellipse cx={-80} cy={640} rx={500} ry={380} fill="#a8f0ff" opacity={0.08} />
  </Svg>
);

/** Arena de Woodbury: antorchas, público, muertos encadenados en círculo. */
export const Arena: React.FC<{ t: number; smoke?: number; panic?: boolean }> = ({ t, smoke = 0, panic = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#1a1420" />
    {/* gradas con público */}
    {[0, 1, 2].map((row) => (
      <g key={row}>
        <rect x={L} y={560 + row * 150} width={WW} height={20} fill="#4a3a2a" />
        {Array.from({ length: 26 }).map((_, i) => {
          const x = L + 30 + i * 78 + row * 20;
          const j = panic ? Math.sin(t * 8 + i) * 20 : Math.sin(t * 5 + i + row) * 6;
          return <g key={i} transform={`translate(${x} ${560 + row * 150 + j})`}><rect x={-18} y={-80} width={36} height={80} rx={10} fill={["#5a4a6a", "#6a4a3a", "#3a4a6a"][(i + row) % 3]} /><circle cx={0} cy={-96} r={18} fill="#c89a7a" /></g>;
        })}
      </g>
    ))}
    {[-380, 140, 940, 1460].map((x, i) => (
      <g key={i}>
        <line x1={x} y1={960} x2={x} y2={1100} stroke={INK} strokeWidth={10} />
        <path d={`M ${x - 22} 960 q 22 ${-70 - Math.sin(t * 9 + i) * 16} 44 0 Z`} fill="#f0a020" />
        <circle cx={x} cy={930} r={130} fill="#f0a020" opacity={0.2} />
      </g>
    ))}
    <rect x={L} y={1100} width={WW} height={H - 1100} fill="#6a5a40" />
    <ellipse cx={540} cy={1550} rx={900} ry={260} fill="#7a6a48" stroke="#4a3a28" strokeWidth={6} />
    {/* muertos encadenados en el borde */}
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI;
      const x = 540 + Math.cos(a) * 980;
      const y = 1220 + Math.sin(a) * 40;
      return <g key={i}><line x1={x} y1={y} x2={x + (i < 4 ? 60 : -60)} y2={y + 60} stroke="#8a8a92" strokeWidth={5} strokeDasharray="10 6" /><MiniZ x={x} y={y} t={t} i={i} s={0.8} /></g>;
    })}
    {smoke > 0 ? [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={L + 200 + i * 320 + Math.sin(t + i) * 50} cy={1200 - ((t * 40 + i * 70) % 400)} r={230} fill="#c8c8d0" opacity={0.55 * smoke} />) : null}
  </Svg>
);

/** Bosque de noche con el helicóptero militar caído y prendido fuego. */
export const Helicoptero: React.FC<{ t: number; day?: boolean }> = ({ t, day = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={day ? "#a8b8a8" : "#101a24"} />
    {Array.from({ length: 10 }).map((_, i) => <g key={i}><rect x={L + i * 210 + 40} y={200} width={50} height={1100} fill={day ? "#4a3a2a" : "#1a140e"} stroke={INK} strokeWidth={4} /><circle cx={L + i * 210 + 65} cy={220} r={150} fill={day ? "#3a5a3a" : "#122018"} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill={day ? "#4a5a3a" : "#1a2418"} />
    <g transform="translate(700 1300) rotate(-12)" stroke={INK} strokeWidth={6}>
      <ellipse cx={0} cy={-120} rx={240} ry={110} fill="#4a5a3a" />
      <rect x={180} y={-150} width={340} height={50} fill="#4a5a3a" />
      <path d="M -40 -230 L -40 -280 M -300 -290 L 220 -270" strokeWidth={14} />
      <ellipse cx={-110} cy={-140} rx={70} ry={50} fill="#2a3a4a" />
    </g>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${560 + i * 120} 1240 q ${20 + Math.sin(t * 8 + i) * 16} -160 50 -260 q 30 120 60 260 Z`} fill={i % 2 ? "#f0a020" : "#e8501a"} />)}
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={640 + Math.sin(t + i) * 60} cy={900 - ((t * 60 + i * 120) % 600)} r={90 + i * 20} fill="#3a3a3e" opacity={0.6} />)}
    <circle cx={680} cy={1150} r={420} fill="#f0a020" opacity={0.12} />
  </Svg>
);

/** Guardería abandonada: dibujos de nenes, cunas, juguetes. */
export const Guarderia: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8d8e8" />
    {Array.from({ length: 9 }).map((_, i) => (
      <g key={i} transform={`translate(${-400 + i * 210} ${480 + (i % 2) * 70}) rotate(${(i % 3) - 1})`} stroke={INK} strokeWidth={3}>
        <rect x={0} y={0} width={150} height={120} fill="#fffef4" />
        <circle cx={40} cy={40} r={20} fill={["#f0c040", "#e84a4a", "#4a8ae8"][i % 3]} />
        <path d="M 80 100 l 20 -40 l 20 40 Z M 20 100 l 110 0" fill="#4ac86a" />
      </g>
    ))}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#c8a8c8" />
    <g stroke={INK} strokeWidth={6}>
      {[-300, 900].map((x, i) => <g key={i}><rect x={x} y={1080} width={300} height={140} fill="#f4f4f4" />{Array.from({ length: 7 }).map((__, k) => <line key={k} x1={x + k * 50} y1={1080} x2={x + k * 50} y2={1220} />)}<line x1={x} y1={1220} x2={x} y2={1300} /><line x1={x + 300} y1={1220} x2={x + 300} y2={1300} /></g>)}
      <circle cx={420} cy={1600} r={36} fill="#e84a4a" />
      <rect x={560} y={1560} width={70} height={70} fill="#4a8ae8" />
    </g>
  </Svg>
);

/** Cuarto de Morgan: paredes llenas de nombres y frases escritas con tiza. */
export const CuartoMorgan: React.FC<{ t: number }> = ({ t }) => {
  const words = ["ALÉJENSE", "DUANE", "JENNY", "LIMPIAR", "NO VOLVER", "CENIZAS", "MORGAN", "LIMPIAR", "SOLO", "PERDÓN"];
  return (
    <Svg>
      <rect x={L} y={0} width={WW} height={H} fill="#3a3a38" />
      {Array.from({ length: 70 }).map((_, i) => (
        <text key={i} x={L + 40 + (i * 157) % (WW - 80)} y={260 + Math.floor((i * 157) / (WW - 80)) * 70 + (i % 3) * 14} fontSize={30 + (i % 4) * 8} fill="#e8e8e0" opacity={0.75} fontFamily="'Comic Sans MS', cursive" transform={`rotate(${(i % 5) - 2} ${L + 40 + (i * 157) % (WW - 80)} ${260 + Math.floor((i * 157) / (WW - 80)) * 70})`}>
          {words[i % words.length]}
        </text>
      ))}
      <rect x={L} y={1300} width={WW} height={H - 1300} fill="#2a2a28" />
      <g stroke={INK} strokeWidth={5}>
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-300 + i * 40} y1={1300} x2={-280 + i * 40} y2={1120} stroke="#4a3a2a" strokeWidth={10} />)}
        <rect x={1100} y={1180} width={260} height={120} fill="#5a4a3a" />
      </g>
      <ellipse cx={540} cy={800} rx={600} ry={500} fill="#fff8e0" opacity={0.05 + 0.02 * Math.sin(t * 3)} />
    </Svg>
  );
};

/** Calle del pueblo de Rick llena de trampas y carteles con tiza. */
export const CalleTrampas: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8d0d4" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={-420} y={460} width={620} height={820} fill="#b8a888" />
      <rect x={260} y={540} width={500} height={740} fill="#a89878" />
      <rect x={820} y={440} width={660} height={840} fill="#c8b898" />
    </g>
    <text x={-110} y={640} fontSize={74} fontWeight={800} fill="#f4f4f4" textAnchor="middle" fontFamily="'Comic Sans MS', cursive">ALÉJENSE</text>
    <text x={510} y={760} fontSize={56} fontWeight={800} fill="#f4f4f4" textAnchor="middle" fontFamily="'Comic Sans MS', cursive">NO HAY</text>
    <text x={510} y={830} fontSize={56} fontWeight={800} fill="#f4f4f4" textAnchor="middle" fontFamily="'Comic Sans MS', cursive">NADA ACÁ</text>
    <text x={1150} y={600} fontSize={60} fontWeight={800} fill="#f4f4f4" textAnchor="middle" fontFamily="'Comic Sans MS', cursive">LIMPIAR</text>
    <rect x={L} y={1280} width={WW} height={H - 1280} fill="#7a7a74" />
    <g stroke={INK} strokeWidth={5}>
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-380 + i * 220} 1420 l 20 -70 l 20 70 l 20 -70 l 20 70`} fill="none" stroke="#5a5a62" strokeWidth={6} />)}
      <line x1={L} y1={1320} x2={L + WW} y2={1300} stroke="#8a8a92" strokeWidth={3} />
    </g>
  </Svg>
);

/** Depósito abandonado: estanterías, cajas, escalera de metal y una puerta arriba. */
export const Deposito: React.FC<{ t: number; door?: number }> = ({ t, door = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#4a4a4e" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-100 + i * 500} 0 L ${-200 + i * 500} 1300 L ${0 + i * 500} 1300 L ${40 + i * 500} 0 Z`} fill="#f0f4ff" opacity={0.08 + 0.02 * Math.sin(t + i)} />)}
    <g stroke={INK} strokeWidth={6}>
      {[-420, 120].map((x, i) => <g key={i}><rect x={x} y={500} width={420} height={800} fill="none" stroke="#6a5a3a" strokeWidth={14} />{[700, 950, 1200].map((y, k) => <g key={k}><line x1={x} y1={y} x2={x + 420} y2={y} stroke="#6a5a3a" strokeWidth={14} /><rect x={x + 30} y={y - 120} width={140} height={120} fill="#c8a060" /><rect x={x + 220} y={y - 90} width={110} height={90} fill="#b88a50" /></g>)}</g>)}
      {/* escalera y pasarela */}
      <path d="M 700 1300 L 1100 700" stroke="#7a7a82" strokeWidth={16} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={700 + i * 40} y1={1300 - i * 60} x2={760 + i * 40} y2={1300 - i * 60} stroke="#7a7a82" strokeWidth={8} />)}
      <rect x={1080} y={690} width={460} height={24} fill="#7a7a82" />
      <rect x={1300} y={380} width={180} height={310} fill={door > 0 ? "#141414" : "#5a5a52"} />
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#3a3a3c" />
  </Svg>
);

/** Foso con muertos (y fuego). */
export const Foso: React.FC<{ t: number; fire?: number; night?: boolean }> = ({ t, fire = 0, night = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#121828" : "#a8b0b8"} />
    <rect x={L} y={900} width={WW} height={H - 900} fill="#4a3a28" />
    <ellipse cx={540} cy={1180} rx={980} ry={240} fill="#2a1e14" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 16 }).map((_, i) => <MiniZ key={i} x={-300 + (i * 113) % 1700} y={1160 + (i % 3) * 40} t={t} i={i} s={0.75} />)}
    {fire > 0 ? Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-360 + i * 210} 1260 q ${30 + Math.sin(t * 8 + i) * 20} ${-260 * fire} 70 ${-420 * fire} q 30 ${200 * fire} 70 ${420 * fire} Z`} fill={i % 2 ? "#f0a020" : "#e8501a"} opacity={0.92} />) : null}
    {fire > 0 ? <rect x={L} y={0} width={WW} height={H} fill="#f08020" opacity={0.15 * fire} /> : null}
    <rect x={L} y={1420} width={WW} height={H - 1420} fill="#3a2c1e" />
  </Svg>
);

/** Cuarto de tortura: silla de dentista, cadenas, herramientas. */
export const CuartoTortura: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#4a4c48" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={L} y={i * 110} width={WW} height={4} fill="#3a3c38" />)}
    <g stroke={INK} strokeWidth={6}>
      {/* silla */}
      <path d="M 300 1300 L 340 1180 L 720 1180 L 760 1300" fill="#2a2a2e" />
      <path d="M 320 1180 L 260 900 L 340 880 L 420 1180 Z" fill="#6a8a9a" />
      <rect x={420} y={1120} width={320} height={70} rx={20} fill="#6a8a9a" />
      <line x1={760} y1={1130} x2={900} y2={950} strokeWidth={10} />
      <circle cx={900} cy={940} r={40} fill="#e8e8d8" />
      {/* cadenas y herramientas en la pared */}
      {[-300, -200, -100].map((x, i) => <path key={i} d={`M ${x} 500 q 10 120 0 240`} fill="none" stroke="#8a8a92" strokeWidth={6} strokeDasharray="14 6" />)}
      <rect x={1100} y={700} width={360} height={30} fill="#5a4a3a" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={1140 + i * 80} y1={730} x2={1140 + i * 80} y2={860} stroke="#9a9aa2" strokeWidth={8} />)}
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#3a3a38" />
    <circle cx={900} cy={940} r={260} fill="#ffffe8" opacity={0.08 + 0.03 * Math.sin(t * 2)} />
  </Svg>
);

/** Puente con autos y muertos (cap 10). */
export const Puente: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#b8d0e0" />
    <Arboles y={800} seed="pu" c="#3a6a3a" />
    <rect x={L} y={900} width={WW} height={420} fill="#5a7a9a" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${L + i * 260} ${1000 + (i % 2) * 80} q 60 -14 120 0`} stroke="#8aa8c8" strokeWidth={6} fill="none" />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={L} y={1240} width={WW} height={70} fill="#8a8a82" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={L + i * 150} y={1120} width={20} height={130} fill="#6a6a62" />)}
      <line x1={L} y1={1120} x2={L + WW} y2={1120} strokeWidth={12} stroke="#6a6a62" />
    </g>
    <rect x={L} y={1310} width={WW} height={H - 1310} fill="#7a7a74" />
    {Array.from({ length: 6 }).map((_, i) => <MiniZ key={i} x={L + 100 + ((i * 290 + t * 15) % (WW - 200))} y={1300} t={t} i={i} s={0.9} />)}
  </Svg>
);

/** Pantalla negra (corte a negro) con fundido. */
export const Negro: React.FC<{ t: number; t0: number; t1: number }> = ({ t, t0, t1 }) => {
  const k = Math.max(0, Math.min(1, (t - t0) / 0.15, (t1 - t) / 0.25));
  if (k <= 0) return null;
  return <div style={{ position: "absolute", inset: 0, background: "#000", opacity: k }} />;
};

// —— props ——
export const Bebe: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <ellipse cx={10} cy={-10} rx={34} ry={22} fill="#f4b8c8" />
    <circle cx={34} cy={-18} r={14} fill="#f4d4b8" />
    <path d="M 30 -30 q 6 -6 12 0" stroke={INK} fill="none" />
  </g>
);
export const Katana: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-10} width={34} height={14} fill="#3a2a2a" />
    <rect x={26} y={-14} width={6} height={22} fill="#c8a040" />
    <path d="M 32 -6 L 210 -22 L 214 -14 L 32 2 Z" fill="#e8eef4" />
  </g>
);
export const Bayoneta: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-8} y={-14} width={34} height={28} rx={6} fill="#6a6a72" />
    <path d="M 26 -6 L 120 -2 L 26 6 Z" fill="#d8dce4" />
  </g>
);
export const Muleta: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <line x1={0} y1={0} x2={10} y2={260} stroke="#8a8a92" strokeWidth={9} />
    <rect x={-18} y={-12} width={40} height={14} rx={6} fill="#5a5a62" />
  </g>
);
export const Mamadera: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-30} width={22} height={40} rx={6} fill="#f4f4f4" />
    <path d="M 4 -30 q 7 -16 14 0" fill="#e8c890" />
  </g>
);
export const Telefono: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M -10 -40 q -14 30 0 60 l 14 0 q -8 -30 0 -60 Z" fill="#1a1a1a" />
  </g>
);
export const Martillo: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <line x1={0} y1={0} x2={110} y2={-40} stroke="#6a4a2a" strokeWidth={9} />
    <rect x={100} y={-74} width={40} height={66} fill="#8a8a92" transform="rotate(-20 120 -40)" />
  </g>
);
export const Antorcha: React.FC<{ t: number }> = ({ t }) => (
  <g stroke={INK} strokeWidth={3}>
    <line x1={0} y1={0} x2={60} y2={-70} stroke="#6a4a2a" strokeWidth={9} />
    <path d={`M 50 -70 q 12 ${-50 - Math.sin(t * 10) * 12} 24 0 Z`} fill="#f0a020" stroke="none" />
  </g>
);
export const Anillo: React.FC = () => <g><circle cx={20} cy={-16} r={12} fill="none" stroke="#e8c040" strokeWidth={5} /><circle cx={20} cy={-30} r={5} fill="#c8f0ff" /></g>;
export const Foto: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={0} y={-50} width={70} height={56} fill="#f4f0e4" /><rect x={8} y={-42} width={54} height={40} fill="#8aa8c8" /></g>;
export const Libreta: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={0} y={-40} width={44} height={56} fill="#f4f0e4" /><line x1={8} y1={-26} x2={36} y2={-26} /><line x1={8} y1={-14} x2={36} y2={-14} /></g>;
export const Linterna: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={0} y={-10} width={50} height={20} rx={5} fill="#3a3a42" /><path d="M 50 -6 L 260 -60 L 260 60 L 50 6 Z" fill="#fff4c0" opacity={0.35} stroke="none" /></g>;
export const Machete: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={-6} y={-8} width={30} height={14} fill="#3a2a1a" /><path d="M 24 -8 L 140 -14 Q 150 0 140 10 L 24 6 Z" fill="#c8ccd4" /></g>;
export const Escoba: React.FC = () => <g stroke={INK} strokeWidth={3}><line x1={0} y1={0} x2={150} y2={-60} stroke="#a88a50" strokeWidth={8} /></g>;
export const Pinza: React.FC = () => <g stroke={INK} strokeWidth={3}><path d="M 0 0 L 50 -10 M 0 6 L 50 16 M 50 -10 L 70 0 L 50 16" stroke="#9a9aa2" strokeWidth={6} fill="none" /></g>;
export const Botella: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={0} y={-50} width={22} height={50} rx={6} fill="#c88a30" /><rect x={6} y={-66} width={10} height={16} fill="#5a3a1a" /></g>;
