import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { FONT } from "../lib/font";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;
const Gl = () => (
  <defs>
    <filter id="tw2g" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="12" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);
export const MiniZ: React.FC<{ x: number; y: number; t: number; i: number; s?: number }> = ({ x, y, t, i, s = 1 }) => (
  <g transform={`translate(${x + Math.sin(t * 1.5 + i) * 10} ${y}) scale(${s}) rotate(${Math.sin(t * 2 + i) * 6})`} stroke={INK} strokeWidth={4}>
    <rect x={-22} y={-110} width={44} height={80} rx={10} fill={["#6a6a5a", "#5a4a6a", "#4a5a7a", "#7a5a4a"][i % 4]} />
    <rect x={-18} y={-30} width={14} height={50} fill="#3a3a3a" />
    <rect x={4} y={-30} width={14} height={50} fill="#3a3a3a" />
    <circle cx={0} cy={-132} r={24} fill="#8ab07a" />
    <rect x={18} y={-104} width={46} height={12} rx={6} fill="#8ab07a" transform="rotate(-10 18 -104)" />
    <circle cx={8} cy={-136} r={4} fill="#f0f0d0" />
  </g>
);
/** Horda alrededor (0..1), en la parte baja de la pantalla. */
export const Horda: React.FC<{ t: number; k: number; spread?: number }> = ({ t, k, spread = 1 }) => (
  <g>
    {Array.from({ length: Math.round(26 * k) }).map((_, i) => {
      const side = i % 2 ? 1 : -1;
      const x = 540 + side * (260 + rnd(`h${i}`) * 900) * spread;
      const y = 1320 + ((i * 41) % 560);
      return <MiniZ key={i} x={x} y={y} t={t} i={i} s={0.9 + (y - 1300) / 800} />;
    })}
  </g>
);

// ---------------------------------------------------------------- tienda departamental
export const TiendaDepto: React.FC<{ t: number; bang?: number }> = ({ t, bang = 0 }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#e8e0d0" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-300 + i * 480} y={200} width={300} height={22} rx={8} fill="#fff" filter="url(#tw2g)" />
    ))}
    {/* maniquíes y percheros */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={-380 + i * 500} y={800} width={14} height={500} fill="#888" />
        <rect x={-440 + i * 500} y={800} width={140} height={10} fill="#888" />
        {[0, 1, 2].map((j) => (
          <path key={j} d={`M ${-430 + i * 500 + j * 45} 810 l 0 180 l 40 0 l 0 -180`} fill={["#c84a5a", "#3a7ac8", "#e8c040"][j]} />
        ))}
      </g>
    ))}
    {/* vidriera con manos */}
    <g transform={`translate(${bang * Math.sin(t * 50) * 5} 0)`}>
      <rect x={L} y={420} width={WW} height={300} fill="#8ab0c8" opacity={0.5} stroke={INK} strokeWidth={6} />
      {bang > 0
        ? Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={L + 150 + i * 240 + Math.sin(t * 6 + i) * 10} cy={560 + (i % 2) * 60} r={26} fill="#8ab07a" stroke={INK} strokeWidth={4} opacity={0.9} />)
        : null}
    </g>
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#c8b898" />
    {Array.from({ length: 14 }).map((_, i) => (
      <line key={i} x1={L + i * 150} y1={1400} x2={L + i * 150 - 80} y2={H} stroke="#b8a888" strokeWidth={4} />
    ))}
  </Svg>
);

/** Azotea con la tubería (esposas opcionales) y la ciudad atrás. */
export const Azotea: React.FC<{ t: number; cuffs?: number; saw?: boolean; door?: number }> = ({ t, cuffs = 0, saw = false, door = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#f0b880" />
    {Array.from({ length: 9 }).map((_, i) => (
      <rect key={i} x={L + i * 230} y={500 - (i % 3) * 140} width={200} height={800} fill={["#8a8a92", "#7a8290", "#9a9088"][i % 3]} opacity={0.75} />
    ))}
    <rect x={L} y={1150} width={WW} height={H - 1150} fill="#7a7a72" />
    <rect x={L} y={1130} width={WW} height={30} fill="#5a5a52" />
    {/* tubería */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={760} y={900} width={36} height={500} fill="#9a9aa0" />
      <rect x={700} y={1060} width={160} height={30} rx={10} fill="#8a8a90" />
    </g>
    {cuffs > 0 ? (
      <g opacity={cuffs} stroke="#c8c8d0" strokeWidth={8} fill="none">
        <circle cx={778} cy={1120} r={20} />
        <circle cx={812} cy={1150} r={20} />
      </g>
    ) : null}
    {saw ? (
      <g transform="translate(860 1420) rotate(-10)" stroke={INK} strokeWidth={5}>
        <rect x={-90} y={-14} width={180} height={28} fill="#c8c8d0" />
        <rect x={90} y={-24} width={60} height={48} rx={10} fill="#c8302e" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={`M ${-88 + i * 15} 14 l 7 12 l 7 -12`} fill="#c8c8d0" />
        ))}
      </g>
    ) : null}
    {/* puerta de la azotea */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-380} y={760} width={360} height={420} fill="#5a5a62" />
      <rect x={-350} y={790} width={300} height={390} fill="#0a0a10" />
      <g transform={`translate(-350 790) scale(${1 - door * 0.85} 1)`}>
        <rect x={0} y={0} width={300} height={390} fill="#7a7a82" />
      </g>
    </g>
    {void t}
  </Svg>
);

/** Lluvia por encima de cualquier escena. */
export const Lluvia: React.FC<{ t: number; k: number }> = ({ t, k }) =>
  k <= 0 ? null : (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: k, pointerEvents: "none" }}>
      <rect width={1080} height={1920} fill="#1a2a3a" opacity={0.35} />
      {Array.from({ length: 120 }).map((_, i) => {
        const x = rnd(`lx${i}`) * 1180 - 50;
        const y = ((rnd(`ly${i}`) * 1920 + t * 2400) % 2000) - 80;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 60} stroke="#c8e0ff" strokeWidth={3} opacity={0.7} />;
      })}
    </svg>
  );

/** Obra en construcción con camión de carga. */
export const Obra: React.FC<{ t: number; truck?: number }> = ({ t, truck = 1 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#7a8a9a" />
    <g stroke="#4a4a4a" strokeWidth={10} fill="none">
      <rect x={-200} y={300} width={700} height={900} />
      <line x1={-200} y1={600} x2={500} y2={600} />
      <line x1={-200} y1={900} x2={500} y2={900} />
      <line x1={150} y1={300} x2={150} y2={1200} />
    </g>
    <rect x={900} y={200} width={20} height={1000} fill="#e8b020" />
    <rect x={700} y={200} width={600} height={20} fill="#e8b020" />
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#8a7a5a" />
    {truck > 0 ? (
      <g transform={`translate(${560 + (1 - truck) * 900} 1560)`} stroke={INK} strokeWidth={7}>
        <rect x={-420} y={-360} width={560} height={320} fill="#e8e0d0" />
        <rect x={140} y={-280} width={260} height={240} rx={20} fill="#c8302e" />
        <rect x={180} y={-250} width={160} height={110} fill="#8ab0c8" />
        <circle cx={-280} cy={-30} r={60} fill="#1a1a20" />
        <circle cx={260} cy={-30} r={60} fill="#1a1a20" />
      </g>
    ) : null}
    {void t}
  </Svg>
);

/** Auto deportivo rojo con la alarma (luces que parpadean). */
export const AutoRojo: React.FC<{ t: number; x?: number }> = ({ t, x = 540 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#8a9aa8" />
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#5a5a62" />
    <g transform={`translate(${x} 1500)`} stroke={INK} strokeWidth={7}>
      <path d="M -380 -40 L -380 -120 L -200 -150 L -100 -230 L 160 -230 L 280 -140 L 380 -120 L 380 -40 Z" fill="#e8302e" />
      <path d="M -80 -215 L 140 -215 L 230 -145 L -170 -145 Z" fill="#3a4a5a" />
      <circle cx={-230} cy={-40} r={56} fill="#1a1a20" />
      <circle cx={230} cy={-40} r={56} fill="#1a1a20" />
      {Math.floor(t * 4) % 2 ? (
        <>
          <circle cx={-370} cy={-100} r={22} fill="#ffe040" stroke="none" />
          <circle cx={370} cy={-100} r={22} fill="#ffe040" stroke="none" />
          <circle cx={-370} cy={-100} r={80} fill="#ffe040" stroke="none" opacity={0.25} />
          <circle cx={370} cy={-100} r={80} fill="#ffe040" stroke="none" opacity={0.25} />
        </>
      ) : null}
    </g>
  </Svg>
);

/** Alcantarilla con la llave cayendo. */
export const Alcantarilla: React.FC<{ t: number; fall?: number }> = ({ fall = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#5a5a62" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={240} y={1000} width={600} height={300} rx={20} fill="#2a2a2a" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={270 + i * 95} y={1020} width={50} height={260} fill="#0a0a0a" />
      ))}
    </g>
    <g transform={`translate(540 ${700 + fall * 450}) rotate(${fall * 300})`} opacity={1 - Math.max(0, fall - 0.9) * 10} stroke={INK} strokeWidth={5}>
      <circle cx={0} cy={0} r={26} fill="none" stroke="#e8c84a" strokeWidth={10} />
      <rect x={20} y={-8} width={90} height={18} fill="#c8c8d0" />
    </g>
  </Svg>
);

// ---------------------------------------------------------------- bosque, asilo, CDC
export const Bosque: React.FC<{ t: number; scope?: number }> = ({ t, scope = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#bcd8c8" />
    {Array.from({ length: 16 }).map((_, i) => (
      <g key={i}>
        <rect x={L + i * 130} y={500} width={40 + (i % 3) * 10} height={900} fill={i % 2 ? "#5a3a22" : "#6a4a2a"} />
        <circle cx={L + 20 + i * 130} cy={460} r={120} fill={i % 2 ? "#3a6a3a" : "#4a7a3a"} />
      </g>
    ))}
    <rect x={L} y={1350} width={WW} height={H - 1350} fill="#6a5a3a" />
    {scope > 0 ? (
      <g opacity={scope}>
        <circle cx={540} cy={1000} r={300} fill="none" stroke="#000" strokeWidth={8} />
        <line x1={240} y1={1000} x2={840} y2={1000} stroke="#000" strokeWidth={4} />
        <line x1={540} y1={700} x2={540} y2={1300} stroke="#000" strokeWidth={4} />
        <path d={`M ${L} 0 L 1540 0 L 1540 ${H} L ${L} ${H} Z M 240 1000 a 300 300 0 1 0 600 0 a 300 300 0 1 0 -600 0`} fill="#000" fillRule="evenodd" opacity={0.85} />
      </g>
    ) : null}
    {void t}
  </Svg>
);

export const Asilo: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8d8c0" />
    {Array.from({ length: 4 }).map((_, i) => (
      <g key={i} stroke={INK} strokeWidth={6}>
        <rect x={-380 + i * 500} y={1080} width={300} height={70} rx={14} fill="#f4f4f4" />
        <rect x={-380 + i * 500} y={1000} width={70} height={150} rx={14} fill="#f4f4f4" />
      </g>
    ))}
    <rect x={100} y={400} width={880} height={110} rx={14} fill="#c8e0f0" stroke={INK} strokeWidth={6} />
    <text x={540} y={480} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill="#2a4a6a">ASILO · VIDA NUEVA</text>
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#b8a888" />
  </Svg>
);

export const CDCFuera: React.FC<{ t: number; door?: number; light?: number }> = ({ t, door = 0, light = 0 }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#e89a6a" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={-200} y={300} width={1480} height={1100} fill="#9aa0a8" />
      {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 8 }).map((_, c) => <rect key={`${r}-${c}`} x={-160 + c * 180} y={340 + r * 110} width={130} height={70} fill="#3a4a5a" strokeWidth={3} />))}
      <rect x={300} y={1060} width={480} height={340} fill="#5a5a62" />
      <rect x={320 - door * 160} y={1080} width={220} height={320} fill="#7a7a82" />
      <rect x={540 + door * 160} y={1080} width={220} height={320} fill="#7a7a82" />
    </g>
    <text x={540} y={1040} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={80} fill="#1a3a6a">CDC</text>
    {/* cámara de seguridad */}
    <g transform={`translate(860 1000) rotate(${Math.sin(t * 1.4) * 20})`} stroke={INK} strokeWidth={5}>
      <rect x={-50} y={-20} width={100} height={40} rx={8} fill="#e8e8e8" />
      <circle cx={-50} cy={0} r={12} fill="#c8302e" />
    </g>
    {light > 0 ? <rect x={300} y={1060} width={480} height={340} fill="#ffffff" opacity={light} filter="url(#tw2g)" /> : null}
    {light > 0 ? <path d="M 300 1400 L -460 1920 L 1540 1920 L 780 1400 Z" fill="#fff" opacity={0.5 * light} /> : null}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#6a6a62" />
  </Svg>
);

export const Laboratorio: React.FC<{ t: number; brain?: number; spark?: number; clock?: string }> = ({ t, brain = 0, spark = 0, clock }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#1a2030" />
    <rect x={40} y={300} width={1000} height={680} rx={20} fill="#05080f" stroke="#3a4a6a" strokeWidth={10} />
    {brain > 0 ? (
      <g transform="translate(540 640)" opacity={brain}>
        <ellipse cx={0} cy={0} rx={300} ry={230} fill="#0a1a3a" stroke="#4a8aff" strokeWidth={6} />
        {Array.from({ length: 30 }).map((_, i) => {
          const on = (1 - brain * 0) * (rnd(`n${i}`) > (1 - Math.max(0, 1 - t * 0.12)) ? 1 : 0.15);
          return <circle key={i} cx={(rnd(`bx${i}`) - 0.5) * 480} cy={(rnd(`by${i}`) - 0.5) * 340} r={10} fill="#4ac8ff" opacity={on} filter="url(#tw2g)" />;
        })}
        {spark > 0 ? <circle cx={0} cy={120} r={40 * spark} fill="#ff2a2a" filter="url(#tw2g)" opacity={0.6 + 0.4 * Math.sin(t * 10)} /> : null}
      </g>
    ) : null}
    {clock ? (
      <g>
        <rect x={260} y={560} width={560} height={170} rx={20} fill="#000" stroke="#3a3a3a" strokeWidth={8} />
        <text x={540} y={680} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={700} fontSize={110} fill="#ff2a2a" filter="url(#tw2g)">{clock}</text>
      </g>
    ) : null}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#2a3040" />
  </Svg>
);

export const Explosion: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#2a1a1a" />
    <rect x={-100} y={500} width={1280} height={900} fill="#5a5a62" opacity={1 - k} />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={540 + (rnd(`e${i}`) - 0.5) * 600 * k} cy={900 - i * 60 * k} r={(200 + i * 80) * k} fill={["#fff3a0", "#ffb020", "#ff6a1a", "#c8301a", "#5a3a2a"][i]} opacity={0.9 - i * 0.12} filter="url(#tw2g)" />
    ))}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#3a2a22" />
    {void t}
  </Svg>
);
