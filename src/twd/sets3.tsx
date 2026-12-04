import React from "react";
import { random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { MiniZ } from "./sets2";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;
const CARS = ["#c84a3a", "#3a6ab8", "#e8c040", "#6a8a5a", "#9a9aa8", "#7a4a8a", "#e8e8e8", "#4a4a52"];

/** Auto abandonado (de costado). */
export const Auto: React.FC<{ x: number; y: number; c: string; s?: number; open?: boolean; body?: boolean }> = ({ x, y, c, s = 1, open = false, body = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <path d="M -170 -20 L -160 -90 L -90 -100 L -50 -160 L 80 -160 L 120 -100 L 170 -90 L 175 -20 Z" fill={c} />
    <path d="M -40 -150 L 70 -150 L 100 -102 L -72 -102 Z" fill="#a8c8d8" />
    <line x1={15} y1={-150} x2={15} y2={-102} />
    {body ? <circle cx={-10} cy={-120} r={16} fill="#8ab07a" /> : null}
    {open ? <path d="M 100 -100 L 160 -60 L 160 0 L 110 -20 Z" fill={c} /> : null}
    <circle cx={-100} cy={-18} r={34} fill="#2a2a2e" />
    <circle cx={110} cy={-18} r={34} fill="#2a2a2e" />
    <circle cx={-100} cy={-18} r={12} fill="#8a8a92" />
    <circle cx={110} cy={-18} r={12} fill="#8a8a92" />
  </g>
);

/** Casa rodante de Dale. steam = vapor del radiador. */
export const CasaRodante: React.FC<{ x: number; y: number; t: number; steam?: number; s?: number }> = ({ x, y, t, steam = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <rect x={-260} y={-330} width={460} height={290} rx={26} fill="#f0ead8" />
    <rect x={-260} y={-160} width={460} height={34} fill="#5a8ac8" />
    <path d="M 200 -300 L 280 -240 L 290 -40 L 200 -40 Z" fill="#f0ead8" />
    <path d="M 206 -280 L 268 -236 L 268 -180 L 206 -180 Z" fill="#a8c8d8" />
    <rect x={-220} y={-290} width={110} height={80} rx={8} fill="#a8c8d8" />
    <rect x={-80} y={-290} width={110} height={80} rx={8} fill="#a8c8d8" />
    <rect x={60} y={-260} width={70} height={210} rx={6} fill="#d8d0b8" />
    <circle cx={-170} cy={-36} r={40} fill="#2a2a2e" />
    <circle cx={160} cy={-36} r={40} fill="#2a2a2e" />
    <rect x={-230} y={-350} width={160} height={22} rx={6} fill="#c8c0a8" />
    {steam > 0
      ? Array.from({ length: 6 }).map((_, i) => {
          const k = (t * 0.8 + i / 6) % 1;
          return <circle key={i} cx={290 + k * 60 + Math.sin(i * 3 + t * 3) * 20} cy={-60 - k * 300} r={30 + k * 60} fill="#ffffff" opacity={steam * (1 - k) * 0.85} stroke="none" />;
        })
      : null}
  </g>
);

/** Autopista atascada: hileras de autos, casa rodante opcional y horda (0..1) que avanza. */
export const Atasco: React.FC<{ t: number; rv?: number; steam?: number; horde?: number; near?: boolean }> = ({ t, rv = 1, steam = 0, horde = 0, near = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#f0d8a8" />
    <rect x={L} y={900} width={WW} height={260} fill="#7a9a6a" />
    {Array.from({ length: 14 }).map((_, i) => (
      <circle key={i} cx={L + i * 150} cy={920} r={90 + (i % 3) * 20} fill={i % 2 ? "#4a7a3a" : "#3a6a3a"} />
    ))}
    <path d={`M ${L} 1120 L 1540 1120 L 1540 ${H} L ${L} ${H} Z`} fill="#6a6a70" />
    <rect x={L} y={1108} width={WW} height={16} fill="#b8b8c0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={L + i * 260} y={1430} width={120} height={14} fill="#e8e0a0" />
    ))}
    {/* fila de autos del fondo */}
    {Array.from({ length: 8 }).map((_, i) => (
      <Auto key={i} x={L + 120 + i * 250} y={1260} c={CARS[(i + 3) % 8]} s={0.7} body={i % 3 === 0} />
    ))}
    {/* horda que pasa por el carril del fondo */}
    {horde > 0
      ? Array.from({ length: Math.round(20 * horde) }).map((_, i) => {
          const x = 1600 - ((t * 60 + i * 110) % 2200);
          return <MiniZ key={i} x={x} y={(near ? 1420 : 1250) + (i % 3) * 20} t={t} i={i} s={near ? 1 : 0.75} />;
        })
      : null}
    {rv > 0 ? <CasaRodante x={760} y={1620} t={t} steam={steam} /> : null}
    <Auto x={60} y={1660} c={CARS[0]} />
    <Auto x={-340} y={1700} c={CARS[1]} open />
    <Auto x={1340} y={1680} c={CARS[2]} body />
  </Svg>
);

/** Vista desde debajo de un auto: chasis arriba y pies que pasan (k = cantidad). */
export const BajoAuto: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#5a5a60" />
    <rect x={L} y={0} width={WW} height={980} fill="#1a1a1e" />
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={L + i * 260} y={860} width={200} height={40} rx={10} fill="#3a3a40" stroke={INK} strokeWidth={4} />
    ))}
    <rect x={L} y={950} width={WW} height={40} fill="#2a2a30" />
    <rect x={L} y={990} width={WW} height={380} fill="#9a9aa0" opacity={0.6} />
    {Array.from({ length: Math.round(10 * k) }).map((_, i) => {
      const x = 1700 - ((t * 140 + i * 230) % 2400);
      const st = Math.sin(t * 5 + i) * 18;
      return (
        <g key={i} stroke={INK} strokeWidth={5}>
          <rect x={x - 40 + st} y={1040} width={34} height={300} fill={["#4a4a3a", "#3a3a4a", "#5a4a3a"][i % 3]} />
          <rect x={x + 10 - st} y={1040} width={34} height={300} fill={["#4a4a3a", "#3a3a4a", "#5a4a3a"][i % 3]} />
          <ellipse cx={x - 22 + st} cy={1345} rx={34} ry={16} fill="#2a2a24" />
          <ellipse cx={x + 28 - st} cy={1345} rx={34} ry={16} fill="#8ab07a" />
        </g>
      );
    })}
    <rect x={L} y={1360} width={WW} height={H - 1360} fill="#4a4a50" />
  </Svg>
);

/** Arroyo en el bosque con barranco de raíces (hueco a la izquierda). */
export const Arroyo: React.FC<{ t: number; hole?: boolean; empty?: number }> = ({ t, hole = true, empty = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#b8d8c0" />
    {Array.from({ length: 14 }).map((_, i) => (
      <g key={i}>
        <rect x={L + i * 150} y={420} width={44} height={700} fill={i % 2 ? "#5a3a22" : "#6a4a2a"} />
        <circle cx={L + 22 + i * 150} cy={400} r={130} fill={i % 2 ? "#3a6a3a" : "#4a7a3a"} />
      </g>
    ))}
    {/* barranco */}
    <path d={`M ${L} 1000 L 380 1000 Q 440 1200 400 1480 L ${L} 1480 Z`} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
    {hole ? <ellipse cx={240} cy={1350} rx={120} ry={95} fill="#2a1a10" stroke={INK} strokeWidth={5} /> : null}
    {Array.from({ length: 7 }).map((_, i) => (
      <path key={i} d={`M ${100 + i * 45} 1240 q ${20 - i * 6} 70 ${-10 + i * 4} 170`} stroke="#5a3a22" strokeWidth={10} fill="none" />
    ))}
    {empty > 0 ? <text x={240} y={1380} fontSize={110} textAnchor="middle" opacity={empty}>❓</text> : null}
    {/* agua */}
    <rect x={L} y={1480} width={WW} height={H - 1480} fill="#4a8ab8" />
    {Array.from({ length: 10 }).map((_, i) => {
      const x = L + ((t * 80 + i * 220) % WW);
      return <path key={i} d={`M ${x} ${1540 + (i % 4) * 90} q 30 -14 60 0`} stroke="#c8e8f8" strokeWidth={6} fill="none" />;
    })}
    <rect x={L} y={1480} width={WW} height={10} fill="#6aa8d0" />
  </Svg>
);

/** Bosque de búsqueda: huellas en el barro, flecha de dirección. */
export const Huellas: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8dcc0" />
    {Array.from({ length: 16 }).map((_, i) => (
      <g key={i}>
        <rect x={L + i * 130} y={480} width={40 + (i % 3) * 10} height={900} fill={i % 2 ? "#5a3a22" : "#6a4a2a"} />
        <circle cx={L + 20 + i * 130} cy={440} r={120} fill={i % 2 ? "#3a6a3a" : "#4a7a3a"} />
      </g>
    ))}
    <rect x={L} y={1350} width={WW} height={H - 1350} fill="#6a5a3a" />
    {Array.from({ length: 9 }).map((_, i) =>
      i / 9 < k ? <ellipse key={i} cx={-200 + i * 170} cy={1700 + (i % 2) * 50} rx={22} ry={12} fill="#3a2a1a" /> : null,
    )}
    {void t}
  </Svg>
);

/** Interior de la iglesia: bancos, cruz, estatua de Jesús y vitrales. */
export const Iglesia: React.FC<{ t: number; statue?: boolean; dusk?: number }> = ({ t, statue = true, dusk = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8d8b8" />
    {[-260, 160, 940, 1340].map((x, i) => (
      <g key={i}>
        <path d={`M ${x} 900 L ${x} 520 Q ${x + 70} 420 ${x + 140} 520 L ${x + 140} 900 Z`} fill={["#c84a6a", "#4a8ac8", "#e8c040", "#6ab06a"][i]} stroke={INK} strokeWidth={6} />
        <line x1={x + 70} y1={460} x2={x + 70} y2={900} stroke={INK} strokeWidth={4} />
        <line x1={x} y1={700} x2={x + 140} y2={700} stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <rect x={L} y={1180} width={WW} height={H - 1180} fill="#9a6a3a" />
    {statue ? (
      <g transform="translate(560 1180)" stroke={INK} strokeWidth={5}>
        <rect x={-110} y={-60} width={220} height={60} fill="#c8c0b0" />
        <path d="M -50 -60 L -36 -360 L 36 -360 L 50 -60 Z" fill="#f4f0e8" />
        <path d="M -36 -330 L -140 -300 L -140 -280 L -36 -296 Z M 36 -330 L 140 -300 L 140 -280 L 36 -296 Z" fill="#f4f0e8" />
        <circle cx={0} cy={-400} r={42} fill="#f4f0e8" />
        <circle cx={0} cy={-400} r={64} fill="none" stroke="#e8c040" strokeWidth={6} />
      </g>
    ) : (
      <g transform="translate(560 900)" stroke={INK} strokeWidth={6}>
        <rect x={-14} y={-260} width={28} height={300} fill="#7a4a2a" />
        <rect x={-90} y={-200} width={180} height={28} fill="#7a4a2a" />
      </g>
    )}
    {/* bancos */}
    {[0, 1].map((r) =>
      [-1, 1].map((side) => (
        <g key={`${r}${side}`} stroke={INK} strokeWidth={5}>
          <rect x={side < 0 ? L + 80 : 760} y={1300 + r * 260} width={side < 0 ? 680 : 760} height={40} fill="#6a4020" />
          <rect x={side < 0 ? L + 80 : 760} y={1220 + r * 260} width={side < 0 ? 680 : 760} height={30} fill="#7a4a2a" />
        </g>
      )),
    )}
    <rect x={L} y={0} width={WW} height={H} fill="#2a1030" opacity={dusk * 0.4} />
    {void t}
  </Svg>
);

/** Campanario: campana que se balancea (ring 0..1) y caja del reloj automático con cables. */
export const Campanario: React.FC<{ t: number; ring?: number; cut?: number }> = ({ t, ring = 0, cut = 0 }) => {
  const a = ring * Math.sin(t * 9) * 26;
  return (
    <Svg>
      <rect x={L} y={0} width={WW} height={H} fill="#a8c8e8" />
      <rect x={L} y={0} width={WW} height={H} fill="#7a5a3a" opacity={0.85} />
      <rect x={140} y={300} width={800} height={600} fill="#a8c8e8" stroke={INK} strokeWidth={8} />
      <g transform={`rotate(${a} 540 380)`} stroke={INK} strokeWidth={7}>
        <line x1={540} y1={320} x2={540} y2={420} />
        <path d="M 400 760 Q 400 430 540 420 Q 680 430 680 760 Z" fill="#c8a040" />
        <circle cx={540 + a * 2} cy={780} r={30} fill="#8a6a2a" />
      </g>
      {ring > 0 ? (
        <g opacity={ring}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${300 - i * 50} ${500 - i * 40} q -40 120 0 240 M ${780 + i * 50} ${500 - i * 40} q 40 120 0 240`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 10 + i)} />
          ))}
        </g>
      ) : null}
      <rect x={L} y={1150} width={WW} height={H - 1150} fill="#6a4a2a" />
      <g transform="translate(260 1080)" stroke={INK} strokeWidth={5}>
        <rect x={-90} y={-160} width={180} height={150} rx={10} fill="#8a8a92" />
        <circle cx={0} cy={-85} r={50} fill="#f4f4f0" />
        <line x1={0} y1={-85} x2={0} y2={-120} />
        <line x1={0} y1={-85} x2={26} y2={-85} />
        <path d={`M 90 -60 Q 200 ${-40 + cut * 120} 300 -10`} stroke="#c8302e" strokeWidth={8} fill="none" />
        <path d={`M 90 -40 Q 200 ${-10 + cut * 140} 300 10`} stroke="#2a6ab0" strokeWidth={8} fill="none" />
      </g>
    </Svg>
  );
};

/** Ciervo (de pie, o caído si down=1). */
export const Ciervo: React.FC<{ x: number; y: number; t: number; down?: number; s?: number }> = ({ x, y, t, down = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y + down * 30}) rotate(${down * -80}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <ellipse cx={0} cy={-170} rx={120} ry={52} fill="#a8703a" />
    {[-80, -40, 50, 90].map((lx) => (
      <rect key={lx} x={lx - 9} y={-130} width={18} height={130} rx={6} fill="#8a5a2a" />
    ))}
    <path d="M -100 -190 L -150 -290 L -110 -300 L -70 -200 Z" fill="#a8703a" />
    <ellipse cx={-140} cy={-300} rx={40} ry={26} fill="#a8703a" />
    <circle cx={-160} cy={-306} r={5} fill={INK} />
    <path d={`M -126 -326 l -10 -60 m 4 30 l -26 -14 M -112 -320 l 20 -56 m -8 26 l 24 -12`} fill="none" strokeWidth={6} stroke="#6a4a2a" />
    <ellipse cx={-118} cy={-312} rx={16} ry={8} fill="#a8703a" transform="rotate(-30 -118 -312)" />
    <ellipse cx={110} cy={-190} rx={16} ry={10} fill="#f4f0e8" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-40 + i * 30} cy={-188} r={6} fill="#f4e8d0" stroke="none" />)}
    {void t}
  </g>
);

/** Claro del bosque con luz dorada. */
export const Claro: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#f4e8b8" />
    {Array.from({ length: 6 }).map((_, i) => (
      <path key={i} d={`M ${200 + i * 140} 0 L ${100 + i * 180} 1400 L ${160 + i * 180} 1400 L ${240 + i * 140} 0 Z`} fill="#fff8d8" opacity={0.35 + 0.1 * Math.sin(t + i)} />
    ))}
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i}>
        <rect x={i < 4 ? L + i * 120 : 1000 + (i - 4) * 140} y={400} width={46} height={1000} fill="#5a3a22" />
        <circle cx={(i < 4 ? L + i * 120 : 1000 + (i - 4) * 140) + 23} cy={380} r={140} fill={i % 2 ? "#3a6a3a" : "#4a7a3a"} />
      </g>
    ))}
    <rect x={L} y={1380} width={WW} height={H - 1380} fill="#7ab05a" />
    {Array.from({ length: 30 }).map((_, i) => (
      <path key={i} d={`M ${L + rnd(`gr${i}`) * WW} ${1420 + rnd(`gy${i}`) * 480} l 6 -30 l 6 30`} stroke="#4a8a3a" strokeWidth={4} fill="none" />
    ))}
  </Svg>
);

/** Estómago abierto del muerto: zoom con la marmota (k 0..1). */
export const Estomago: React.FC<{ k: number }> = ({ k }) =>
  k > 0 ? (
    <g transform={`translate(540 1500) scale(${0.6 + 0.4 * k})`} opacity={k} stroke={INK} strokeWidth={5}>
      <ellipse cx={0} cy={0} rx={220} ry={110} fill="#8a2a2a" />
      <ellipse cx={0} cy={0} rx={170} ry={74} fill="#5a0a10" />
      <ellipse cx={0} cy={0} rx={90} ry={44} fill="#8a6a4a" />
      <circle cx={-80} cy={-14} r={30} fill="#8a6a4a" />
      <circle cx={-90} cy={-20} r={5} fill={INK} />
      <path d="M 80 0 q 40 -10 60 20" stroke="#6a4a2a" strokeWidth={14} fill="none" />
    </g>
  ) : null;

/** Granja de Hershel: casa blanca con porche, granero rojo, cerca y campo. night=noche. */
export const Granja: React.FC<{ t: number; night?: boolean; barn?: boolean; fire?: number; walkers?: number }> = ({ t, night = false, barn = true, fire = 0, walkers = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#1a2040" : "#a8d8f0"} />
    {night ? <circle cx={1100} cy={300} r={70} fill="#f4f0d0" /> : <circle cx={1150} cy={260} r={90} fill="#ffe890" />}
    <rect x={L} y={1000} width={WW} height={H - 1000} fill={night ? "#2a4020" : "#8ac060"} />
    {/* casa */}
    <g transform="translate(-60 1180)" stroke={INK} strokeWidth={6}>
      <rect x={-260} y={-420} width={520} height={420} fill={night ? "#a8a8b8" : "#f4f4ec"} />
      <path d="M -300 -420 L 0 -620 L 300 -420 Z" fill="#5a5a6a" />
      {[-180, 60].map((x) => <rect key={x} x={x} y={-370} width={110} height={110} fill={night ? "#f0d070" : "#a8c8d8"} />)}
      <rect x={-60} y={-200} width={110} height={200} fill="#7a4a2a" />
      <rect x={-300} y={-220} width={600} height={24} fill="#e8e8e0" />
      {[-290, -150, 150, 280].map((x) => <rect key={x} x={x} y={-200} width={14} height={200} fill="#e8e8e0" />)}
    </g>
    {/* granero */}
    {barn ? (
      <g transform="translate(1060 1150)" stroke={INK} strokeWidth={6}>
        <rect x={-220} y={-380} width={440} height={380} fill="#b8302a" />
        <path d="M -250 -380 L -150 -520 L 150 -520 L 250 -380 Z" fill="#8a2420" />
        <rect x={-110} y={-260} width={220} height={260} fill="#8a2420" />
        <path d="M -110 -260 L 110 0 M 110 -260 L -110 0" stroke="#f4f0e8" strokeWidth={10} />
        <rect x={-50} y={-470} width={100} height={70} fill="#f4f0e8" />
      </g>
    ) : null}
    {fire > 0 ? (
      <g opacity={fire}>
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M ${860 + i * 50} 1150 Q ${840 + i * 50 + Math.sin(t * 8 + i) * 20} ${900 - (i % 3) * 120} ${885 + i * 50} ${700 - (i % 4) * 90 + Math.sin(t * 6 + i) * 30} Q ${910 + i * 50} ${950} ${900 + i * 50} 1150 Z`} fill={i % 2 ? "#ff7a1a" : "#ffd02a"} stroke="none" />
        ))}
      </g>
    ) : null}
    {/* cerca */}
    <rect x={L} y={1260} width={WW} height={12} fill="#c8a878" stroke={INK} strokeWidth={3} />
    <rect x={L} y={1310} width={WW} height={12} fill="#c8a878" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 21 }).map((_, i) => <rect key={i} x={L + i * 100} y={1230} width={16} height={130} fill="#a8885a" stroke={INK} strokeWidth={3} />)}
    {walkers > 0
      ? Array.from({ length: Math.round(18 * walkers) }).map((_, i) => <MiniZ key={i} x={L + 80 + ((i * 113 + t * 30) % WW)} y={1250 + (i % 3) * 30} t={t} i={i} s={0.8} />)
      : null}
    {night ? <rect x={L} y={0} width={WW} height={H} fill="#000020" opacity={0.25} /> : null}
  </Svg>
);

/** Cuarto de la granja con la cama de Carl, lámpara y bandeja de cirugía. */
export const CuartoGranja: React.FC<{ t: number; tray?: boolean; tube?: number }> = ({ t, tray = true, tube = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8d8b0" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={L + i * 170} y={0} width={20} height={1200} fill="#d8c498" />)}
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#8a5a32" />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={L} y1={1240 + i * 70} x2={1540} y2={1240 + i * 70} stroke="#6a4222" strokeWidth={3} />)}
    <rect x={720} y={500} width={240} height={300} fill="#a8c8e8" stroke={INK} strokeWidth={8} />
    <line x1={840} y1={500} x2={840} y2={800} stroke={INK} strokeWidth={6} />
    {/* cama */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={60} y={1080} width={34} height={420} fill="#6a3a1a" />
      <rect x={760} y={1260} width={34} height={240} fill="#6a3a1a" />
      <rect x={70} y={1300} width={720} height={110} rx={14} fill="#f4f4f0" />
      <rect x={90} y={1270} width={170} height={60} rx={20} fill="#ffffff" />
    </g>
    {/* lámpara */}
    <g stroke={INK} strokeWidth={5}>
      <line x1={420} y1={0} x2={420} y2={300} />
      <path d="M 340 380 L 360 300 L 480 300 L 500 380 Z" fill="#f0d060" />
      <path d="M 340 380 L 200 1260 L 640 1260 L 500 380 Z" fill="#fff8c0" opacity={0.18 + 0.03 * Math.sin(t * 3)} stroke="none" />
    </g>
    {tray ? (
      <g transform="translate(1000 1260)" stroke={INK} strokeWidth={5}>
        <rect x={-14} y={0} width={28} height={240} fill="#8a8a92" />
        <rect x={-120} y={-30} width={240} height={30} fill="#c8c8d0" />
        <path d="M -90 -36 l 50 -6 M -20 -40 l 40 0 M 40 -38 l 50 -10" strokeWidth={6} stroke="#8a8a96" />
      </g>
    ) : null}
    {tube > 0 ? <path d={`M 300 1220 Q ${540} ${1000} 900 1350`} stroke="#c3121e" strokeWidth={10} fill="none" opacity={tube} /> : null}
  </Svg>
);

/** Escuela usada como refugio: carpas del ejército, camillas, muertos (k), bengalas (flare 0..1). */
export const Escuela: React.FC<{ t: number; k?: number; flare?: number; truck?: boolean }> = ({ t, k = 1, flare = 0, truck = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#0e1430" />
    {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={L + rnd(`st${i}`) * WW} cy={rnd(`sy${i}`) * 600} r={2 + (i % 3)} fill="#f4f4ff" opacity={0.6} />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-200} y={560} width={1500} height={480} fill="#6a5a5a" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-150 + i * 180} y={640} width={110} height={120} fill="#2a2a3a" />)}
      <rect x={400} y={500} width={300} height={80} fill="#4a3a3a" />
      <rect x={480} y={860} width={140} height={180} fill="#2a1a1a" />
    </g>
    <rect x={L} y={1040} width={WW} height={H - 1040} fill="#3a3a44" />
    {[-250, 250, 1150].map((x, i) => (
      <g key={x} transform={`translate(${x} 1220)`} stroke={INK} strokeWidth={5}>
        <path d="M -170 0 L 0 -170 L 170 0 Z" fill={i % 2 ? "#5a6a3a" : "#4a5a32"} />
        <path d="M -30 0 L 0 -60 L 30 0 Z" fill="#1a1a10" />
      </g>
    ))}
    {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={-300 + i * 420} y={1300} width={160} height={30} rx={8} fill="#c8c8b8" stroke={INK} strokeWidth={4} />)}
    {truck ? (
      <g transform="translate(820 1300)" stroke={INK} strokeWidth={6}>
        <rect x={-200} y={-260} width={340} height={230} fill="#e8e8e0" />
        <rect x={140} y={-200} width={120} height={170} fill="#e8e8e0" />
        <path d="M -60 -190 h 60 v -50 h 50 v 50 h 60 v 50 h -60 v 50 h -50 v -50 h -60 Z" fill="#c8302e" transform="translate(-60 40) scale(0.6)" />
        <circle cx={-120} cy={-30} r={36} fill="#2a2a2e" />
        <circle cx={190} cy={-30} r={36} fill="#2a2a2e" />
      </g>
    ) : null}
    {Array.from({ length: Math.round(22 * k) }).map((_, i) => (
      <MiniZ key={i} x={L + 60 + ((i * 97 + t * (flare > 0 ? 40 : 10)) % WW)} y={1150 + (i % 4) * 60} t={t} i={i} s={0.75 + (i % 4) * 0.08} />
    ))}
    {flare > 0 ? (
      <g opacity={flare}>
        <circle cx={-200} cy={1350} r={200 + Math.sin(t * 20) * 20} fill="#ff2a2a" opacity={0.25} />
        <circle cx={-200} cy={1350} r={26} fill="#ff6a5a" stroke="#fff" strokeWidth={4} />
      </g>
    ) : null}
  </Svg>
);

/** Gimnasio de la escuela: puertas dobles con vidrio, manos golpeando (hands 0..1). */
export const Gimnasio: React.FC<{ t: number; hands?: number }> = ({ t, hands = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8b878" />
    <rect x={L} y={0} width={WW} height={300} fill="#a87848" />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={L + i * 150} y1={1200} x2={L + i * 150 - 120} y2={H} stroke="#b89858" strokeWidth={4} />)}
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#c8a060" opacity={0.6} />
    <g stroke={INK} strokeWidth={8}>
      <rect x={200} y={480} width={680} height={720} fill="#4a5a7a" />
      <line x1={540} y1={480} x2={540} y2={1200} />
      <rect x={260} y={540} width={220} height={260} fill="#1a1a2a" />
      <rect x={600} y={540} width={220} height={260} fill="#1a1a2a" />
      <rect x={300} y={880} width={480} height={30} fill="#8a8a92" />
    </g>
    {hands > 0
      ? Array.from({ length: 8 }).map((_, i) => (
          <g key={i} opacity={hands} transform={`translate(${290 + (i % 4) * 140 + (i > 3 ? 20 : 0)} ${620 + (i > 3 ? 120 : 0) + Math.sin(t * 9 + i) * 12})`}>
            <path d="M -24 30 L -24 -10 L -16 -36 L -8 -10 L 0 -40 L 8 -10 L 16 -34 L 24 -6 L 24 30 Z" fill="#8ab07a" stroke={INK} strokeWidth={4} />
          </g>
        ))
      : null}
    <rect x={130} y={0} width={20} height={480} fill="#3a3a42" />
    <rect x={20} y={300} width={240} height={160} fill="#f4f4f0" stroke={INK} strokeWidth={6} />
    <circle cx={140} cy={420} r={40} fill="none" stroke="#e86a2a" strokeWidth={8} />
  </Svg>
);

/** Interior del camión médico con estantes, respirador y caja de cirugía. */
export const CamionMedico: React.FC<{ t: number; got?: number }> = ({ t, got = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8dce0" />
    <rect x={L} y={1250} width={WW} height={H - 1250} fill="#8a9098" />
    {[600, 850, 1100].map((y) => <rect key={y} x={-200} y={y} width={1500} height={20} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 14 }).map((_, i) => (
      <rect key={i} x={-180 + i * 105} y={[520, 770, 1020][i % 3]} width={70} height={80} rx={6} fill={["#e8e8f0", "#c8d8e8", "#f0e8d0"][i % 3]} stroke={INK} strokeWidth={3} />
    ))}
    <g transform={`translate(760 ${1250 - got * 60})`} stroke={INK} strokeWidth={5} opacity={1 - got * 0.0}>
      <rect x={-90} y={-200} width={180} height={200} rx={14} fill="#e8eef4" />
      <rect x={-60} y={-170} width={120} height={70} fill="#2a3a4a" />
      <path d={`M -50 -135 l 20 0 l 10 -20 l 15 40 l 10 -20 l 40 0`} stroke="#4aff8a" strokeWidth={4} fill="none" />
      <path d="M 90 -60 q 60 20 40 80" fill="none" strokeWidth={8} stroke="#7aa8d8" />
    </g>
    <g transform="translate(320 1240)" stroke={INK} strokeWidth={5}>
      <rect x={-90} y={-90} width={180} height={90} rx={8} fill="#c8302e" />
      <path d="M -20 -60 h 40 M 0 -80 v 40" stroke="#fff" strokeWidth={10} />
    </g>
    {void t}
  </Svg>
);

/** Bengala en la mano (roja, chisporrotea). */
export const Bengala: React.FC<{ t: number; lit?: boolean }> = ({ t, lit = true }) => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-60} width={14} height={70} rx={3} fill="#c8302e" />
    {lit ? <circle cx={1} cy={-66} r={14 + Math.sin(t * 30) * 4} fill="#ffe0a0" stroke="#ff4a2a" strokeWidth={5} /> : null}
  </g>
);
