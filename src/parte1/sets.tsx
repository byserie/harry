import React from "react";
import { AbsoluteFill, random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { FONT } from "../lib/font";
import { kf } from "../lib/pose";

const L = -460;
const WW = 2000;
const rnd = (k: string | number) => random(String(k));
const Night: React.FC<{ a: number }> = ({ a }) => <rect x={L} y={-200} width={WW} height={H + 400} fill="#000014" opacity={a} />;

/** Manos verdes golpeando un vidrio (para ventanas, cortinas, puertas). */
export const ManosVerdes: React.FC<{ t: number; k: number; y0?: number; y1?: number; n?: number }> = ({ t, k, y0 = 700, y1 = 1300, n = 12 }) => (
  <g opacity={k}>
    {Array.from({ length: n }).map((_, i) => {
      const x = -260 + rnd(`mx${i}`) * 1600;
      const y = y0 + rnd(`my${i}`) * (y1 - y0) + Math.sin(t * 6 + i) * 10;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(rnd(`mr${i}`) - 0.5) * 40})`} stroke={INK} strokeWidth={5}>
          <rect x={-26} y={-10} width={52} height={60} rx={18} fill="#8ab07a" />
          {[0, 1, 2, 3].map((j) => (
            <rect key={j} x={-26 + j * 14} y={-48} width={12} height={44} rx={6} fill="#8ab07a" />
          ))}
        </g>
      );
    })}
  </g>
);

/** Cortina metálica que baja (0 = arriba, 1 = cerrada) en la vista desde adentro de la tienda. */
export const Cortina: React.FC<{ t: number; k: number; hands?: number }> = ({ t, k, hands = 0 }) => {
  const y = 300 + 1210 * k;
  return (
    <Svg>
      <rect x={L} y={0} width={WW} height={H} fill="#1a2030" />
      {/* calle de noche detrás del vidrio */}
      <rect x={L} y={300} width={WW} height={1210} fill="#2a3048" />
      <rect x={L} y={1150} width={WW} height={360} fill="#3a3a44" />
      {[0, 1, 2].map((i) => <rect key={i} x={-200 + i * 520} y={420} width={60} height={700} fill="#4a4a5a" />)}
      <ManosVerdes t={t} k={hands} />
      {/* marco del vidrio */}
      <g stroke={INK} strokeWidth={10} fill="none">
        <rect x={-100} y={300} width={1280} height={1210} />
        <line x1={540} y1={300} x2={540} y2={1510} />
      </g>
      {/* cortina */}
      <g stroke={INK} strokeWidth={4}>
        <rect x={L} y={300} width={WW} height={y - 300} fill="#9aa0a8" />
        {Array.from({ length: Math.max(0, Math.floor((y - 300) / 40)) }).map((_, i) => (
          <line key={i} x1={L} y1={y - 20 - i * 40} x2={L + WW} y2={y - 20 - i * 40} stroke="#6a7078" />
        ))}
        <rect x={L} y={y - 30} width={WW} height={30} fill="#7a8088" />
      </g>
      <rect x={L} y={0} width={WW} height={300} fill="#c8102e" stroke={INK} strokeWidth={8} />
      <text x={540} y={200} textAnchor="middle" fontFamily={FONT} fontSize={110} fill="#ffe14d" stroke={INK} strokeWidth={6} paintOrder="stroke">24 HRS</text>
      <rect x={L} y={1510} width={WW} height={H - 1510} fill="#b8b8b0" />
    </Svg>
  );
};

/** Bodega con cajas de cerveza apiladas. */
export const BodegaCajas: React.FC<{ t: number; door?: number }> = ({ door = 1 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#3a3026" />
    {Array.from({ length: 18 }).map((_, i) => {
      const col = i % 6, row = Math.floor(i / 6);
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <rect x={-240 + col * 260 + (row % 2) * 40} y={1290 - row * 190} width={230} height={180} fill={row === 1 ? "#d8a838" : "#c89030"} />
          <rect x={-200 + col * 260 + (row % 2) * 40} y={1330 - row * 190} width={150} height={40} fill="#f4e8c0" />
        </g>
      );
    })}
    <rect x={L} y={1480} width={WW} height={H - 1480} fill="#4a4036" />
    <rect x={L} y={0} width={WW} height={H} fill="#000" opacity={0.55 * door} />
    {/* rayo de luz de la puerta */}
    <path d={`M 380 0 L 700 0 L ${1100} ${H} L ${-20} ${H} Z`} fill="#fff6c8" opacity={0.18 * door} />
  </Svg>
);

/** Pozo de piedra en el rancho, de noche. */
export const Pozo: React.FC<{ t: number; bucket?: number; hand?: number; rope?: number }> = ({ t, bucket = 0, hand = 0, rope = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#141a30" />
    <circle cx={860} cy={300} r={80} fill="#f4f0d8" />
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-300 + rnd(`s${i}`) * 1700} cy={rnd(`sy${i}`) * 700} r={3} fill="#fff" opacity={0.7} />)}
    <path d={`M ${L} 1000 Q 300 900 700 980 T ${L + WW} 960 L ${L + WW} ${H} L ${L} ${H} Z`} fill="#1e2a20" />
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#2a2a20" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={340} y={640} width={20} height={600} fill="#5a3a20" />
      <rect x={720} y={640} width={20} height={600} fill="#5a3a20" />
      <path d="M 300 660 L 540 520 L 780 660 Z" fill="#6a3a2a" />
      <rect x={350} y={760} width={380} height={18} fill="#7a5a3a" />
      <line x1={540 + Math.sin(t * 5) * 20 * bucket} y1={778} x2={540 + Math.sin(t * 5) * 20 * bucket} y2={1000 + rope * 140} stroke="#c8b080" strokeWidth={5} />
      <rect x={510 + Math.sin(t * 5) * 20 * bucket} y={1000 + rope * 140 - 10} width={60} height={50} fill="#8a8a96" opacity={1 - rope} />
      <ellipse cx={540} cy={1200} rx={300} ry={70} fill="#2a2a30" />
      <path d="M 240 1200 L 240 1420 Q 540 1500 840 1420 L 840 1200" fill="#7a7a80" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={240} y1={1250 + i * 50} x2={840} y2={1250 + i * 50} stroke="#5a5a60" strokeWidth={4} />)}
    </g>
    {hand > 0 ? (
      <g transform={`translate(600 ${1220 - 120 * hand})`} stroke={INK} strokeWidth={6}>
        <rect x={-30} y={0} width={60} height={160} rx={20} fill="#8ab07a" />
        {[0, 1, 2, 3].map((j) => <rect key={j} x={-30 + j * 16} y={-44} width={13} height={50} rx={6} fill="#8ab07a" />)}
      </g>
    ) : null}
    <ellipse cx={540} cy={1200} rx={260} ry={50} fill="#05050a" opacity={0.9 - hand * 0.2} />
  </Svg>
);

/** Pasillo del piso 14: elevador con tablero de pisos, escalera bloqueada a un lado. */
export const Elevador: React.FC<{ t: number; floor?: number; open?: number; hand?: number; dark?: number }> = ({ t, floor = 0, open = 0, hand = 0, dark = 0.4 }) => {
  const gap = 230 * open;
  return (
    <Svg>
      <rect x={L} y={0} width={WW} height={H} fill="#c8c0b0" />
      <rect x={L} y={1500} width={WW} height={H - 1500} fill="#8a7a6a" />
      <g stroke={INK} strokeWidth={8}>
        <rect x={250} y={520} width={580} height={980} fill="#5a5a62" />
        {/* interior */}
        <rect x={290} y={560} width={500} height={940} fill="#e8d8a0" />
        {hand > 0 ? (
          <g transform={`translate(${700} ${1050 - 40 * hand})`} stroke={INK} strokeWidth={5} opacity={hand}>
            <rect x={-24} y={0} width={48} height={110} rx={16} fill="#8ab07a" />
            {[0, 1, 2, 3].map((j) => <rect key={j} x={-24 + j * 13} y={-36} width={11} height={40} rx={5} fill="#8ab07a" transform={`rotate(${Math.sin(t * 8 + j) * 6})`} />)}
          </g>
        ) : null}
        <rect x={290 - gap} y={560} width={250} height={940} fill="#a8b0b8" />
        <rect x={540 + gap} y={560} width={250} height={940} fill="#a8b0b8" />
        <rect x={380} y={360} width={320} height={120} rx={14} fill="#1a1a20" />
      </g>
      <text x={540} y={450} textAnchor="middle" fontFamily={FONT} fontSize={96} fill="#ff4a3a">{floor > 0 ? Math.round(floor) : "--"}</text>
      {/* escalera bloqueada con muebles */}
      <g stroke={INK} strokeWidth={6} transform="translate(-380 0)">
        <rect x={0} y={900} width={260} height={600} fill="#6a5a4a" />
        <rect x={20} y={1100} width={220} height={140} rx={30} fill="#a8503a" />
        <rect x={40} y={960} width={180} height={140} fill="#e8e8e8" />
      </g>
      <Night a={dark} />
    </Svg>
  );
};

/** Estadio de noche: gradas, reflectores, catres en la cancha. */
export const Estadio: React.FC<{ t: number; lights?: number; still?: boolean }> = ({ t, lights = 1, still = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#0a0e20" />
    {[0, 1, 2, 3, 4].map((r) => (
      <rect key={r} x={L} y={420 + r * 130} width={WW} height={110} fill={["#2a2e48", "#323656", "#2a2e48", "#323656", "#2a2e48"][r]} />
    ))}
    {Array.from({ length: 120 }).map((_, i) => (
      <circle key={i} cx={-300 + rnd(`c${i}`) * 1700} cy={430 + rnd(`cy${i}`) * 620} r={5} fill="#f8f4c0" opacity={lights * (still ? 0.9 : 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)))} />
    ))}
    {[-100, 1180].map((x, i) => (
      <g key={i}>
        <rect x={x - 8} y={80} width={16} height={340} fill="#4a4a5a" />
        <rect x={x - 70} y={40} width={140} height={60} fill="#f8f8e0" stroke={INK} strokeWidth={5} />
        <path d={`M ${x - 70} 100 L ${x + (i ? -700 : 700)} 1500 L ${x + (i ? -300 : 300)} 1500 L ${x + 70} 100 Z`} fill="#fffde0" opacity={0.08} />
      </g>
    ))}
    <rect x={L} y={1080} width={WW} height={H - 1080} fill="#2a6a3a" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-200 + i * 260} y={1180 + (i % 2) * 60} width={180} height={40} rx={8} fill="#5a7a5a" stroke={INK} strokeWidth={4} />)}
    <line x1={L} y1={1400} x2={L + WW} y2={1400} stroke="#e8f0e8" strokeWidth={6} opacity={0.6} />
  </Svg>
);

/** Cubierta de un barco pesquero en el mar (de noche o de día). */
export const Barco: React.FC<{ t: number; night?: boolean; net?: number; dock?: boolean }> = ({ t, night = true, net = 0, dock = false }) => {
  const roll = Math.sin(t * 1.4) * 2;
  return (
    <Svg>
      <rect x={L} y={0} width={WW} height={H} fill={night ? "#101834" : "#8ac8e8"} />
      {night ? <circle cx={200} cy={300} r={70} fill="#f4f0d8" /> : <circle cx={850} cy={260} r={90} fill="#ffe680" />}
      {dock ? (
        <g stroke={INK} strokeWidth={6}>
          <rect x={L} y={820} width={900} height={60} fill="#7a5a3a" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-400 + i * 220} y={880} width={30} height={200} fill="#5a3a20" />)}
          <path d="M -200 820 L -200 600 L 100 600 L 100 820 Z" fill="#c8a070" />
        </g>
      ) : null}
      <rect x={L} y={900} width={WW} height={H - 900} fill={night ? "#0a2a48" : "#2a7ab0"} />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M ${-400 + i * 200 + ((t * 40) % 200)} ${960 + (i % 3) * 40} q 40 -20 80 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.4} />
      ))}
      <g transform={`rotate(${roll} 540 1500)`} stroke={INK} strokeWidth={8}>
        <path d="M -300 1300 L 1380 1300 L 1240 1700 L -160 1700 Z" fill="#e8e0d0" />
        <rect x={-300} y={1270} width={1680} height={40} fill="#3a6a9a" />
        <rect x={620} y={820} width={320} height={460} fill="#f4f0e8" />
        <rect x={660} y={880} width={110} height={100} fill="#9ad0f0" />
        <rect x={800} y={880} width={110} height={100} fill="#9ad0f0" />
        <rect x={140} y={500} width={20} height={800} fill="#6a4a2a" />
        <line x1={150} y1={520} x2={-200} y2={1280} stroke="#c8b080" strokeWidth={5} />
        {net > 0 ? (
          <g transform={`translate(-60 ${1100 - net * 300})`}>
            <path d="M -120 0 Q 0 260 120 0 Z" fill="#c8b07a" opacity={0.85} />
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-110 + i * 55} y1={0} x2={0} y2={240} stroke="#7a6a4a" strokeWidth={3} />)}
            <g transform="translate(0 110)" stroke={INK} strokeWidth={5}>
              <rect x={-24} y={-10} width={48} height={60} rx={16} fill="#8ab07a" />
              {[0, 1, 2, 3].map((j) => <rect key={j} x={-24 + j * 13} y={-46} width={11} height={40} rx={5} fill="#8ab07a" transform={`rotate(${Math.sin(t * 9 + j) * 10})`} />)}
            </g>
          </g>
        ) : null}
      </g>
      <Night a={night ? 0.25 : 0} />
    </Svg>
  );
};

/** Bodega del barco: oscura, con cadenas y una figura con velo. */
export const BodegaBarco: React.FC<{ t: number; bride?: number; lamp?: number }> = ({ t, bride = 0, lamp = 1 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#1a1612" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={L + i * 230} y={0} width={14} height={H} fill="#2a2218" />)}
    <rect x={L} y={1500} width={WW} height={H - 1500} fill="#2a2018" />
    <circle cx={540 + Math.sin(t * 1.4) * 30} cy={400} r={30} fill="#ffd060" opacity={lamp} />
    <ellipse cx={540} cy={1100} rx={700} ry={800} fill="#ffd060" opacity={0.07 * lamp} />
    {bride > 0 ? (
      <g opacity={bride} transform={`translate(${700 + Math.sin(t * 3) * 8} 0)`} stroke={INK} strokeWidth={6}>
        <path d="M -110 1580 L -60 1060 L 60 1060 L 110 1580 Z" fill="#f4f0e8" />
        <circle cx={0} cy={980} r={70} fill="#8ab07a" />
        <path d="M -90 930 Q 0 860 90 930 L 120 1300 L -120 1300 Z" fill="#ffffff" opacity={0.55} />
        <circle cx={-24} cy={975} r={9} fill="#f0f0d0" />
        <circle cx={24} cy={975} r={9} fill="#f0f0d0" />
        <path d="M -60 1200 Q -200 1260 -300 1180" fill="none" stroke="#8a8a96" strokeWidth={10} strokeDasharray="18 8" />
        <path d="M 60 1200 Q 200 1260 300 1180" fill="none" stroke="#8a8a96" strokeWidth={10} strokeDasharray="18 8" />
      </g>
    ) : null}
    <rect x={L} y={0} width={WW} height={H} fill="#000" opacity={0.25} />
  </Svg>
);

/** Ventana tapada con tablas (la casa del experimento), golpes = temblor. */
export const VentanaTapada: React.FC<{ t: number; knock?: number; open?: number; night?: boolean }> = ({ t, knock = 0, open = 0, night = true }) => {
  const sh = knock ? Math.sin(t * 60) * 6 * knock : 0;
  return (
    <Svg>
      <rect x={L} y={0} width={WW} height={H} fill="#d8c8b0" />
      <rect x={L} y={1500} width={WW} height={H - 1500} fill="#8a6a4a" />
      <g stroke={INK} strokeWidth={8} transform={`translate(${sh} 0)`}>
        <rect x={190} y={420} width={700} height={820} fill={open ? (night ? "#0a0e20" : "#c8e0f0") : "#2a2a30"} />
        {open ? null : [0, 1, 2, 3, 4].map((i) => <rect key={i} x={170} y={460 + i * 160} width={740} height={110} fill="#a87a4a" transform={`rotate(${(i % 2 ? 2 : -2)} 540 ${515 + i * 160})`} />)}
        {open ? <path d={`M 190 420 L ${190 + 300 * open} 470 L ${190 + 300 * open} 1190 L 190 1240 Z`} fill="#f4f0e8" /> : null}
      </g>
      {open ? <path d="M 190 1240 L 890 1240 L 1200 1920 L -100 1920 Z" fill="#fff" opacity={night ? 0.05 : 0.15} /> : null}
      <Night a={night ? 0.45 : 0} />
    </Svg>
  );
};

/** Maletín abierto con billetes. */
export const Maletin: React.FC<{ k: number }> = ({ k }) =>
  k > 0 ? (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: k, scale: String(0.6 + 0.4 * k), translate: "0 -260px" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g stroke={INK} strokeWidth={8} transform="translate(540 1000)">
          <path d="M -320 -40 L -280 -300 L 280 -300 L 320 -40 Z" fill="#2a2a30" />
          <rect x={-340} y={-40} width={680} height={300} rx={20} fill="#3a3a42" />
          {Array.from({ length: 10 }).map((_, i) => (
            <g key={i} transform={`translate(${-290 + (i % 5) * 118} ${-10 + Math.floor(i / 5) * 120})`}>
              <rect x={0} y={0} width={104} height={100} rx={8} fill="#6ab070" />
              <rect x={0} y={40} width={104} height={20} fill="#e8e0b0" />
            </g>
          ))}
          <rect x={-60} y={-340} width={120} height={46} rx={14} fill="none" strokeWidth={12} />
        </g>
      </svg>
    </AbsoluteFill>
  ) : null;

/** Interior de un vagón de Metro. */
export const Vagon: React.FC<{ t: number; tunnel?: boolean }> = ({ t, tunnel = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8a838" />
    <rect x={L} y={0} width={WW} height={260} fill="#f4f0e8" />
    {[0, 1, 2].map((i) => <rect key={i} x={-260 + i * 520} y={140} width={320} height={30} rx={10} fill="#fff" />)}
    {[0, 1, 2].map((i) => (
      <g key={i} stroke={INK} strokeWidth={8}>
        <rect x={-300 + i * 520} y={420} width={380} height={380} rx={40} fill={tunnel ? "#1a1a22" : "#9ac0d8"} />
        {tunnel ? [0, 1, 2].map((j) => <rect key={j} x={-280 + i * 520 + ((t * 900 + j * 130) % 380)} y={560} width={40} height={10} fill="#f8e080" stroke="none" />) : null}
      </g>
    ))}
    <g stroke={INK} strokeWidth={6}>
      <rect x={L} y={300} width={WW} height={16} fill="#c8c8d0" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-100 + i * 380} y1={316} x2={-100 + i * 380} y2={1500} stroke="#c8c8d0" strokeWidth={14} />)}
      <rect x={L} y={1220} width={WW} height={80} rx={10} fill="#e86a2a" />
      <rect x={L} y={1300} width={WW} height={200} fill="#c85a2a" />
    </g>
    <rect x={L} y={1500} width={WW} height={H - 1500} fill="#6a6a70" />
  </Svg>
);

/** Andén del Metro con letrero de dirección. */
export const Anden: React.FC<{ t: number; signs?: number }> = ({ signs = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8e0d0" />
    {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={L + (i % 10) * 200} y={300 + Math.floor(i / 10) * 200} width={196} height={196} fill={i % 2 ? "#f0e8d8" : "#e0d8c8"} />)}
    <rect x={L} y={950} width={WW} height={60} fill="#e86a2a" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={140} y={500} width={800} height={160} rx={20} fill="#1a3a8a" />
    </g>
    <text x={540} y={605} textAnchor="middle" fontFamily={FONT} fontSize={70} fill="#fff">LÍNEA 2</text>
    {signs > 0 ? (
      <g opacity={signs} fontFamily={FONT} fontSize={60}>
        <rect x={-120} y={720} width={560} height={110} rx={20} fill="#ffe14d" stroke={INK} strokeWidth={6} />
        <text x={160} y={798} textAnchor="middle" fill={INK}>← GUARDERÍA</text>
        <rect x={640} y={720} width={560} height={110} rx={20} fill="#7dff9a" stroke={INK} strokeWidth={6} />
        <text x={920} y={798} textAnchor="middle" fill={INK}>LA CURA →</text>
      </g>
    ) : null}
    <rect x={L} y={1500} width={WW} height={H - 1500} fill="#9a9a98" />
    <rect x={L} y={1500} width={WW} height={30} fill="#ffe14d" />
  </Svg>
);

/** Cielo naranja sobre la ciudad (alarma nuclear). */
export const CiudadAlerta: React.FC<{ t: number; glow?: number; cars?: number }> = ({ t, glow = 1, cars = 0 }) => (
  <Svg>
    <defs>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a1a2a" />
        <stop offset="1" stopColor="#ff8a2a" />
      </linearGradient>
    </defs>
    <rect x={L} y={0} width={WW} height={H} fill="url(#cielo)" />
    <circle cx={540} cy={820} r={260 + Math.sin(t * 3) * 10} fill="#ffd060" opacity={0.25 * glow} />
    {Array.from({ length: 12 }).map((_, i) => {
      const w = 140 + rnd(`bw${i}`) * 100, h = 300 + rnd(`bh${i}`) * 500;
      return <rect key={i} x={-400 + i * 160} y={1300 - h} width={w} height={h} fill="#1a1420" stroke={INK} strokeWidth={4} />;
    })}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#3a3038" />
    {cars > 0
      ? Array.from({ length: 6 }).map((_, i) => (
          <g key={i} stroke={INK} strokeWidth={5} opacity={cars}>
            <rect x={-300 + i * 260} y={1380 + (i % 2) * 120} width={200} height={80} rx={20} fill={["#c8302e", "#3a6ad8", "#e8e0d0", "#2a8a5a", "#f0c040", "#6a6a70"][i]} />
            <circle cx={-260 + i * 260} cy={1462 + (i % 2) * 120} r={20} fill="#1a1a1a" />
            <circle cx={-140 + i * 260} cy={1462 + (i % 2) * 120} r={20} fill="#1a1a1a" />
            <circle cx={-110 + i * 260} cy={1400 + (i % 2) * 120} r={10} fill="#ff3a3a" stroke="none" />
          </g>
        ))
      : null}
  </Svg>
);

/** Calendario de pared con el año. */
export const Calendario: React.FC<{ k: number; year: string; x?: number; y?: number }> = ({ k, year, x = 540, y = 760 }) =>
  k > 0 ? (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: x - 230, top: y - 200, width: 460, opacity: k, scale: String(0.7 + 0.3 * k), rotate: "-4deg", background: "#fff", border: "8px solid #0a0a10", borderRadius: 24, textAlign: "center", fontFamily: FONT, fontWeight: 700, boxShadow: "0 14px 0 rgba(0,0,0,0.35)" }}>
        <div style={{ background: "#c8102e", color: "#fff", fontSize: 54, padding: "10px 0", borderBottom: "8px solid #0a0a10" }}>ENERO</div>
        <div style={{ fontSize: 170, color: "#0a0a10", lineHeight: 1.1 }}>{year}</div>
      </div>
    </AbsoluteFill>
  ) : null;

/** Primer plano de una pulsera de color en una muñeca. */
export const Pulsera: React.FC<{ k: number; red?: number }> = ({ k, red = 0 }) =>
  k > 0 ? (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: k, background: "rgba(0,0,0,0.55)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g stroke={INK} strokeWidth={10}>
          <path d="M -100 1100 Q 400 980 1180 1020 L 1180 1320 Q 400 1260 -100 1380 Z" fill="#d9a07a" />
          <rect x={430} y={980} width={180} height={360} rx={30} fill={red > 0.5 ? "#e8302e" : "#2ac84a"} />
        </g>
        <circle cx={520} cy={1160} r={30} fill="#fff" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  ) : null;

/** Mapa simple con puntos y rutas (CDMX, Tijuana…). */
export const Mapa: React.FC<{ t: number; k: number; pins: { x: number; y: number; label: string; c?: string }[]; route?: [number, number]; title?: string }> = ({ t, k, pins, route, title }) =>
  k > 0 ? (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: k, alignItems: "center", paddingTop: 300 }}>
      <svg width={940} height={940} viewBox="0 0 940 940" style={{ borderRadius: 40, border: "8px solid #0a0a10", background: "#e8e4d0", scale: String(0.7 + 0.3 * k) }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} y1={80 + i * 160} x2={940} y2={40 + i * 170} stroke="#fff" strokeWidth={22} />)}
        {[0, 1, 2, 3, 4].map((i) => <line key={`v${i}`} x1={100 + i * 190} y1={0} x2={140 + i * 180} y2={940} stroke="#fff" strokeWidth={18} />)}
        <path d="M 0 700 Q 300 620 940 760 L 940 940 L 0 940 Z" fill="#9ad0f0" opacity={0.6} />
        {route ? (
          <line x1={pins[route[0]].x} y1={pins[route[0]].y} x2={pins[route[0]].x + (pins[route[1]].x - pins[route[0]].x) * kf(t, [0, 1.5], [0, 1])} y2={pins[route[0]].y + (pins[route[1]].y - pins[route[0]].y) * kf(t, [0, 1.5], [0, 1])} stroke="#e8302e" strokeWidth={14} strokeDasharray="30 16" strokeLinecap="round" />
        ) : null}
        {pins.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={30} fill={p.c ?? "#e8302e"} stroke="#0a0a10" strokeWidth={6} />
            <text x={p.x} y={p.y - 48} textAnchor="middle" fontFamily={FONT} fontSize={48} fill="#0a0a10" stroke="#fff" strokeWidth={8} paintOrder="stroke">{p.label}</text>
          </g>
        ))}
        {title ? <text x={470} y={70} textAnchor="middle" fontFamily={FONT} fontSize={56} fill="#0a0a10">{title}</text> : null}
      </svg>
    </AbsoluteFill>
  ) : null;
