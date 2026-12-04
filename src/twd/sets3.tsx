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

/** Bosque de noche con linterna y el ahorcado convertido colgando del árbol (hang 0..1, arrow = flecha clavada). */
export const BosqueNoche: React.FC<{ t: number; hang?: number; arrow?: number }> = ({ t, hang = 0, arrow = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#0e1a24" />
    {Array.from({ length: 14 }).map((_, i) => (
      <g key={i}>
        <rect x={L + i * 150} y={300} width={44} height={1100} fill="#1e1a14" />
        <circle cx={L + 22 + i * 150} cy={300} r={140} fill="#14261a" />
      </g>
    ))}
    <rect x={L} y={1380} width={WW} height={H - 1380} fill="#1e2416" />
    <path d={`M 120 1700 L 560 760 L 900 760 L 900 1700 Z`} fill="#fff8c0" opacity={0.08 + 0.02 * Math.sin(t * 7)} />
    {hang > 0 ? (
      <g opacity={hang} transform={`rotate(${Math.sin(t * 1.5) * 5} 720 420)`} stroke={INK} strokeWidth={5}>
        <rect x={420} y={400} width={500} height={30} rx={14} fill="#3a2a1a" />
        <line x1={720} y1={420} x2={720} y2={760} stroke="#c8a878" strokeWidth={8} />
        <circle cx={720} cy={800} r={48} fill="#8ab07a" />
        <circle cx={704} cy={792} r={6} fill="#f0f0d0" />
        <circle cx={736} cy={792} r={6} fill="#f0f0d0" />
        <path d={`M 700 ${822 + Math.abs(Math.sin(t * 6)) * 8} q 20 10 40 0`} fill="none" />
        <rect x={680} y={850} width={80} height={170} rx={12} fill="#5a6a5a" />
        <path d="M 680 1010 l 10 30 l 20 -20 l 20 30 l 20 -20 l 10 20" fill="#c3121e" stroke="#5a0008" />
        <rect x={650} y={870} width={24} height={110} rx={8} fill="#8ab07a" transform={`rotate(${20 + Math.sin(t * 4) * 15} 662 870)`} />
        <rect x={766} y={870} width={24} height={110} rx={8} fill="#8ab07a" transform={`rotate(${-20 - Math.sin(t * 4) * 15} 778 870)`} />
        {arrow > 0 ? <line x1={720} y1={770} x2={660} y2={770} stroke="#8a6a3a" strokeWidth={6} /> : null}
      </g>
    ) : null}
  </Svg>
);

/** Baño con espejo. hair 0..1 = cuánto pelo cortado cae en la pileta. */
export const Bano: React.FC<{ t: number; hair?: number }> = ({ t, hair = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#cfe0d8" />
    {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={L} y1={i * 80} x2={1540} y2={i * 80} stroke="#b8ccc4" strokeWidth={3} />)}
    {Array.from({ length: 24 }).map((_, i) => <line key={`v${i}`} x1={L + i * 80} y1={0} x2={L + i * 80} y2={1300} stroke="#b8ccc4" strokeWidth={3} />)}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#8a9a94" />
    <rect x={500} y={440} width={460} height={560} rx={20} fill="#a8c8d8" stroke={INK} strokeWidth={10} />
    <path d="M 540 500 L 640 480 M 560 560 L 700 520" stroke="#e8f4f8" strokeWidth={8} />
    <g stroke={INK} strokeWidth={6}>
      <path d="M 480 1060 L 980 1060 L 940 1160 L 520 1160 Z" fill="#f4f4f0" />
      <rect x={690} y={1160} width={80} height={240} fill="#e8e8e0" />
      <rect x={710} y={1020} width={14} height={40} fill="#a8a8b0" />
    </g>
    {Array.from({ length: Math.round(20 * hair) }).map((_, i) => (
      <path key={i} d={`M ${560 + (i * 37) % 360} ${1080 + (i * 13) % 40} l 20 ${-6 + (i % 3) * 4}`} stroke="#141418" strokeWidth={5} />
    ))}
    {void t}
  </Svg>
);

/** Portón con rejas (frente). */
export const Porton: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6}>
    <rect x={-260} y={-420} width={520} height={20} fill="#5a5a62" />
    {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-250 + i * 50} y={-420} width={10} height={420} fill="#6a6a72" />)}
    <rect x={-280} y={-440} width={30} height={440} fill="#4a4a52" />
    <rect x={250} y={-440} width={30} height={440} fill="#4a4a52" />
  </g>
);

/** Pozo de día en la granja (rope = soga tensa bajando, 0..1). */
export const PozoDia: React.FC<{ t: number; rope?: number }> = ({ t, rope = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#a8d8f0" />
    <circle cx={1150} cy={260} r={90} fill="#ffe890" />
    <rect x={L} y={1000} width={WW} height={H - 1000} fill="#8ac060" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={340} y={760} width={20} height={480} fill="#5a3a20" />
      <rect x={720} y={760} width={20} height={480} fill="#5a3a20" />
      <path d="M 300 780 L 540 640 L 780 780 Z" fill="#6a3a2a" />
      <rect x={350} y={870} width={380} height={18} fill="#7a5a3a" />
      {rope > 0 ? <line x1={540} y1={888} x2={540} y2={888 + 360 * rope} stroke="#c8b080" strokeWidth={8} /> : null}
      <ellipse cx={540} cy={1240} rx={300} ry={70} fill="#2a2a30" />
      <path d="M 240 1240 L 240 1460 Q 540 1540 840 1460 L 840 1240" fill="#9a9aa0" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={240} y1={1290 + i * 50} x2={840} y2={1290 + i * 50} stroke="#6a6a70" strokeWidth={4} />)}
    </g>
    <ellipse cx={540} cy={1240} rx={260} ry={50} fill="#05050a" opacity={0.9} />
    {void t}
  </Svg>
);

/** Muerto hinchado (verde, el doble de tamaño). half = partido (solo mitad de arriba, con tripas). */
export const Hinchado: React.FC<{ x: number; y: number; t: number; s?: number; half?: boolean; reach?: number; rot?: number }> = ({ x, y, t, s = 1, half = false, reach = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <ellipse cx={0} cy={0} rx={130} ry={half ? 90 : 150} fill="#8aa868" />
    <ellipse cx={-30} cy={-20} rx={40} ry={26} fill="#a8c088" stroke="none" />
    {half ? (
      <g>
        <path d="M -120 60 Q 0 120 120 60 L 110 90 Q 0 150 -110 90 Z" fill="#8a1a1a" />
        {[-60, -10, 40].map((dx, i) => <path key={i} d={`M ${dx} 100 q ${10 + i * 6} ${50 + Math.sin(t * 3 + i) * 10} ${-10} ${110}`} stroke="#b84a4a" strokeWidth={14} fill="none" />)}
      </g>
    ) : (
      <g>
        <rect x={-70} y={130} width={50} height={110} rx={20} fill="#7a9858" />
        <rect x={20} y={130} width={50} height={110} rx={20} fill="#7a9858" />
      </g>
    )}
    <circle cx={0} cy={-200} r={80} fill="#9ab878" />
    <circle cx={-26} cy={-210} r={12} fill="#f0f0d0" />
    <circle cx={28} cy={-210} r={12} fill="#f0f0d0" />
    <path d={`M -36 ${-168 + Math.abs(Math.sin(t * 7)) * 10} L 36 -168`} strokeWidth={6} />
    {[-30, -15, 0, 15, 30].map((d) => <rect key={d} x={d - 5} y={-174} width={10} height={14} fill="#f0e8c0" strokeWidth={2} />)}
    <rect x={-210} y={-80} width={90} height={40} rx={18} fill="#8aa868" transform={`rotate(${-30 - reach * 60} -120 -60)`} />
    <rect x={120} y={-80} width={90} height={40} rx={18} fill="#8aa868" transform={`rotate(${30 + reach * 60} 120 -60)`} />
  </g>
);

/** Adentro del pozo: paredes de ladrillo y agua al fondo. */
export const PozoAdentro: React.FC<{ t: number; dirty?: number }> = ({ t, dirty = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#3a3a40" />
    {Array.from({ length: 26 }).map((_, r) =>
      Array.from({ length: 12 }).map((_, c) => <rect key={`${r}-${c}`} x={L + c * 170 + (r % 2) * 85} y={r * 80} width={160} height={70} fill={(r + c) % 3 ? "#4a4248" : "#524a50"} />),
    )}
    <rect x={L} y={0} width={WW} height={300} fill="#a8d8f0" opacity={0.6} />
    <rect x={L} y={1500} width={WW} height={H - 1500} fill={dirty > 0 ? "#5a6a3a" : "#2a4a6a"} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${L + ((t * 40 + i * 260) % WW)} ${1540 + (i % 3) * 100} q 30 -12 60 0`} stroke="#8ab0c8" strokeWidth={5} fill="none" />)}
  </Svg>
);

/** Tumba con montículo y piedra (en lugar del cuerpo). */
export const Tumba: React.FC<{ x: number; y: number; stone?: number }> = ({ x, y, stone = 1 }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <ellipse cx={0} cy={0} rx={200} ry={46} fill="#6a4a2a" />
    <rect x={-14} y={-200} width={28} height={200} fill="#8a6a3a" />
    <rect x={-70} y={-160} width={140} height={26} fill="#8a6a3a" />
    {stone > 0 ? <path d={`M -50 ${-20 - (1 - stone) * 200} L 40 ${-30 - (1 - stone) * 200} L 60 ${0 - (1 - stone) * 200} L -40 ${10 - (1 - stone) * 200} Z`} fill="#9a9aa0" /> : null}
  </g>
);

/** Farmacia del pueblo: estantes, cartel y mostrador. */
export const Farmacia: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8f0e8" />
    <rect x={L} y={1250} width={WW} height={H - 1250} fill="#c8c8b8" />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + i * 200} y={1250} width={196} height={H} fill={i % 2 ? "#d8d8c8" : "#c8c8b8"} />)}
    {[520, 720, 920, 1120].map((y) => <rect key={y} x={-300} y={y} width={1700} height={20} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 40 }).map((_, i) => <rect key={i} x={-280 + (i % 10) * 165} y={[460, 660, 860, 1060][Math.floor(i / 10)]} width={60 + (i % 3) * 20} height={60} rx={6} fill={["#e85a5a", "#5a9ae8", "#f0d040", "#6ac06a", "#f0f0f0"][i % 5]} stroke={INK} strokeWidth={3} />)}
    <g transform="translate(540 260)" stroke={INK} strokeWidth={6}>
      <rect x={-260} y={-80} width={520} height={130} rx={20} fill="#2a8a5a" />
      <path d="M -200 -40 h 30 v -30 h 30 v 30 h 30 v 30 h -30 v 30 h -30 v -30 h -30 Z" fill="#fff" />
    </g>
    <text x={600} y={290} fontSize={70} fontWeight={700} fill="#fff" textAnchor="middle">FARMACIA</text>
    {void t}
  </Svg>
);

/** Rosa cheroquí (blanca, centro amarillo). */
export const Rosa: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) =>
  k > 0 ? (
    <g transform={`translate(${x} ${y}) scale(${s * k})`} stroke={INK} strokeWidth={4}>
      <line x1={0} y1={0} x2={0} y2={120} stroke="#3a7a3a" strokeWidth={8} />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-34} rx={26} ry={38} fill="#fafaf4" transform={`rotate(${a})`} />)}
      <circle cx={0} cy={0} r={18} fill="#f0d040" />
    </g>
  ) : null;

/** Prueba de embarazo (lines 0,1,2). */
export const Prueba: React.FC<{ x: number; y: number; s?: number; lines?: number }> = ({ x, y, s = 1, lines = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <rect x={-40} y={-200} width={80} height={400} rx={36} fill="#f4f4f8" />
    <rect x={-24} y={-80} width={48} height={110} rx={8} fill="#e8e8f0" />
    {lines >= 1 ? <rect x={-16} y={-60} width={32} height={12} fill="#e8306a" stroke="none" /> : null}
    {lines >= 2 ? <rect x={-16} y={0} width={32} height={12} fill="#e8306a" stroke="none" /> : null}
    <rect x={-40} y={100} width={80} height={100} rx={30} fill="#7ab0e8" />
  </g>
);

/** Barranco: pendiente de tierra a la izquierda bajando al río; roca abajo. */
export const Barranco: React.FC<{ t: number; snake?: number }> = ({ t, snake = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#b8d8c0" />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={L + 600 + i * 150} cy={380} r={120} fill={i % 2 ? "#3a6a3a" : "#4a7a3a"} />)}
    <path d={`M ${L} 300 L 260 300 Q 420 900 760 1400 L ${L} 1400 Z`} fill="#8a6a42" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${-200 + i * 60} ${500 + i * 110} l 50 20`} stroke="#6a4a2a" strokeWidth={6} />)}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#4a8ab8" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${L + ((t * 90 + i * 220) % WW)} ${1460 + (i % 4) * 100} q 30 -14 60 0`} stroke="#c8e8f8" strokeWidth={6} fill="none" />)}
    <path d="M 840 1440 L 900 1360 L 1020 1350 L 1080 1440 Z" fill="#8a8a8a" stroke={INK} strokeWidth={5} />
    {snake > 0 ? <path d={`M 330 1010 q 30 -30 60 0 t 60 0 t 60 0`} stroke="#4a8a2a" strokeWidth={14} fill="none" opacity={snake} /> : null}
  </Svg>
);

/** Rendija del granero: oscuridad con decenas de ojos y siluetas (k 0..1). */
export const GraneroRendija: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#0a0a10" />
    <rect x={-200} y={500} width={1500} height={1000} fill="#1a1416" />
    {Array.from({ length: Math.round(28 * k) }).map((_, i) => (
      <g key={i} transform={`translate(${-150 + (i % 7) * 210 + Math.sin(t * 2 + i) * 14} ${700 + Math.floor(i / 7) * 190})`}>
        <ellipse cx={0} cy={0} rx={50} ry={60} fill="#3a4a34" />
        <circle cx={-14} cy={-6} r={8} fill="#f0f0a0" />
        <circle cx={14} cy={-6} r={8} fill="#f0f0a0" />
      </g>
    ))}
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={L + i * 170} y={0} width={150} height={H} fill="#5a2a1a" opacity={i === 5 || i === 6 ? 0 : 1} />)}
    <rect x={390} y={0} width={20} height={H} fill="#3a1a10" />
  </Svg>
);

/** Barrio abandonado: casas con puertas rotas, pasto alto y un auto. */
export const Barrio: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#c8d8e0" />
    <rect x={L} y={1150} width={WW} height={H - 1150} fill="#8aa868" />
    <rect x={L} y={1460} width={WW} height={260} fill="#7a7a80" />
    {[-300, 200, 700, 1200].map((x, i) => (
      <g key={x} transform={`translate(${x} 1180)`} stroke={INK} strokeWidth={6}>
        <rect x={-180} y={-360} width={360} height={360} fill={["#e8d8b8", "#c8d8e8", "#e8c8c8", "#d8e8c8"][i]} />
        <path d="M -210 -360 L 0 -520 L 210 -360 Z" fill={["#8a5a3a", "#5a5a6a", "#6a3a3a", "#4a5a3a"][i]} />
        <rect x={-40} y={-170} width={80} height={170} fill="#2a1a10" />
        <path d="M -40 -170 L 30 -140 L 30 0 L -40 -10 Z" fill="#7a4a2a" />
        <rect x={-150} y={-300} width={80} height={80} fill="#2a2a3a" />
        <rect x={70} y={-300} width={80} height={80} fill="#2a2a3a" />
        <path d="M 80 -290 L 140 -230 M 140 -290 L 80 -230" stroke="#c8c8d0" strokeWidth={4} />
      </g>
    ))}
    {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M ${L + i * 85} 1180 l 8 -40 l 8 40`} stroke="#5a7a3a" strokeWidth={5} fill="none" />)}
    {void t}
  </Svg>
);

/** Pantano: agua verde, juncos y árboles con musgo. */
export const Pantano: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#a8c0a0" />
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i}>
        <rect x={L + i * 170} y={360} width={50} height={1100} fill="#4a3a2a" />
        <circle cx={L + 25 + i * 170} cy={360} r={150} fill={i % 2 ? "#4a6a3a" : "#5a7a42"} />
        <path d={`M ${L + i * 170 - 40} 420 q 10 120 -10 220 M ${L + i * 170 + 80} 430 q -10 100 10 180`} stroke="#7a9a5a" strokeWidth={8} fill="none" />
      </g>
    ))}
    <rect x={L} y={1360} width={WW} height={H - 1360} fill="#5a6a3a" />
    <rect x={L} y={1500} width={WW} height={H - 1500} fill="#4a6a4a" opacity={0.8} />
    {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${L + i * 70} 1500 l ${4 + (i % 3) * 3} -90`} stroke="#6a8a3a" strokeWidth={6} />)}
    {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={L + ((t * 20 + i * 260) % WW)} cy={1600 + (i % 3) * 90} rx={40} ry={8} fill="#7a9a6a" opacity={0.6} />)}
  </Svg>
);

/** Frente del granero: puertas (open 0..1) y oscuridad adentro. */
export const GraneroFrente: React.FC<{ t: number; open?: number; lock?: boolean }> = ({ t, open = 0, lock = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#a8d8f0" />
    <rect x={L} y={1200} width={WW} height={H - 1200} fill="#8ac060" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={60} y={360} width={960} height={900} fill="#b8302a" />
      <path d="M 0 360 L 220 120 L 860 120 L 1080 360 Z" fill="#8a2420" />
      <rect x={440} y={170} width={200} height={130} fill="#f4f0e8" />
      <rect x={220} y={620} width={640} height={640} fill="#0a0808" />
      <g transform={`translate(220 620) scale(${1 - open * 0.85} 1)`}>
        <rect x={0} y={0} width={320} height={640} fill="#8a2420" />
        <path d="M 0 0 L 320 640 M 320 0 L 0 640" stroke="#f4f0e8" strokeWidth={14} />
      </g>
      <g transform={`translate(860 620) scale(${-(1 - open * 0.85)} 1)`}>
        <rect x={0} y={0} width={320} height={640} fill="#8a2420" />
        <path d="M 0 0 L 320 640 M 320 0 L 0 640" stroke="#f4f0e8" strokeWidth={14} />
      </g>
      {lock && open === 0 ? <g><rect x={500} y={880} width={80} height={30} fill="#5a5a62" /><rect x={520} y={900} width={40} height={50} rx={6} fill="#c8a040" /></g> : null}
    </g>
    {void t}
  </Svg>
);

/** Bar del pueblo: barra, botellas, banquetas, puerta (door 0..1). */
export const Bar: React.FC<{ t: number; door?: number }> = ({ t, door = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#5a3a2a" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={L + i * 170} y={0} width={14} height={1250} fill="#4a2a1a" />)}
    <rect x={L} y={1250} width={WW} height={H - 1250} fill="#3a2418" />
    {[620, 820].map((y) => <rect key={y} x={-300} y={y} width={1000} height={16} fill="#8a6a4a" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 16 }).map((_, i) => (
      <g key={i} transform={`translate(${-270 + (i % 8) * 120} ${i < 8 ? 620 : 820})`} stroke={INK} strokeWidth={3}>
        <rect x={-14} y={-90} width={28} height={90} rx={6} fill={["#4a8a4a", "#8a4a2a", "#c8a040", "#3a3a6a"][i % 4]} />
        <rect x={-6} y={-120} width={12} height={34} fill={["#4a8a4a", "#8a4a2a", "#c8a040", "#3a3a6a"][i % 4]} />
      </g>
    ))}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-400} y={1260} width={1200} height={60} fill="#8a5a2a" />
      <rect x={-380} y={1320} width={1160} height={260} fill="#6a4020" />
    </g>
    <rect x={900} y={560} width={300} height={700} fill="#c8a878" stroke={INK} strokeWidth={8} />
    <g transform={`translate(900 560) scale(${1 - door * 0.8} 1)`}><rect x={0} y={0} width={300} height={700} fill="#7a4a2a" stroke={INK} strokeWidth={8} /><circle cx={260} cy={360} r={14} fill="#c8a040" /></g>
    <circle cx={200} cy={200} r={60} fill="#ffe8a0" opacity={0.3 + 0.05 * Math.sin(t * 3)} />
    <line x1={200} y1={0} x2={200} y2={150} stroke={INK} strokeWidth={4} />
    <path d="M 150 150 L 250 150 L 230 200 L 170 200 Z" fill="#f0d060" stroke={INK} strokeWidth={4} />
  </Svg>
);

/** Ruta de campo con árboles, zanja a la derecha. */
export const Ruta: React.FC<{ t: number; night?: boolean; speed?: number }> = ({ t, night = false, speed = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#1a2040" : "#c8e0f0"} />
    {Array.from({ length: 14 }).map((_, i) => {
      const x = L + ((i * 150 - t * speed * 300) % WW + WW) % WW;
      return <g key={i}><rect x={x} y={600} width={40} height={600} fill="#5a3a22" /><circle cx={x + 20} cy={580} r={120} fill={i % 2 ? "#3a6a3a" : "#4a7a3a"} /></g>;
    })}
    <rect x={L} y={1150} width={WW} height={H - 1150} fill="#7a9a5a" />
    <rect x={L} y={1350} width={WW} height={300} fill="#5a5a60" />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={L + ((i * 240 - t * speed * 600) % WW + WW) % WW} y={1490} width={120} height={14} fill="#e8e0a0" />)}
    <path d={`M ${L} 1720 Q 540 1800 1540 1720 L 1540 ${H} L ${L} ${H} Z`} fill="#5a4a2a" />
    {night ? <rect x={L} y={0} width={WW} height={H} fill="#000020" opacity={0.3} /> : null}
  </Svg>
);

/** Interior del auto dado vuelta: techo abajo, ventanas rotas, vidrios. */
export const AutoVolcado: React.FC<{ t: number; hand?: number }> = ({ t, hand = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#2a2a30" />
    <rect x={60} y={300} width={960} height={600} rx={40} fill="#7a9ab8" stroke={INK} strokeWidth={10} />
    <path d="M 120 360 L 400 600 L 300 820 M 400 600 L 700 420 M 400 600 L 640 860" stroke="#e8f4f8" strokeWidth={6} />
    <rect x={L} y={900} width={WW} height={500} fill="#4a3a3a" />
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#6a5a50" />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${100 + (i * 67) % 900} ${1500 + (i * 41) % 300} l 20 -10 l 6 20 Z`} fill="#c8e0f0" stroke={INK} strokeWidth={2} />)}
    {hand > 0 ? (
      <g transform={`translate(${880 - hand * 140} ${600})`} stroke={INK} strokeWidth={6}>
        <rect x={0} y={-30} width={260} height={60} rx={24} fill="#8ab07a" />
        {[0, 1, 2, 3].map((j) => <rect key={j} x={-44} y={-30 + j * 16} width={50} height={13} rx={6} fill="#8ab07a" />)}
      </g>
    ) : null}
    {void t}
  </Svg>
);

/** Calle frente al bar, de noche: fachada, reja con puntas, camioneta (truck x). */
export const CalleBar: React.FC<{ t: number; truck?: number; walkers?: number }> = ({ t, truck = 1300, walkers = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#141a30" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={-300} y={500} width={900} height={760} fill="#6a4a3a" />
      <rect x={-300} y={460} width={940} height={50} fill="#4a3a2a" />
      <rect x={-200} y={700} width={240} height={200} fill="#f0c860" opacity={0.8} />
      <rect x={200} y={760} width={160} height={500} fill="#3a2a1a" />
      <rect x={-260} y={540} width={600} height={100} fill="#2a1a10" />
    </g>
    <text x={40} y={610} fontSize={70} fontWeight={700} fill="#ff6a3a" textAnchor="middle">BAR</text>
    <rect x={L} y={1260} width={WW} height={H - 1260} fill="#3a3a44" />
    {/* reja con puntas */}
    <g stroke={INK} strokeWidth={4}>
      <rect x={640} y={1180} width={600} height={14} fill="#3a3a42" />
      <rect x={640} y={1400} width={600} height={14} fill="#3a3a42" />
      {Array.from({ length: 13 }).map((_, i) => <g key={i}><rect x={650 + i * 46} y={1140} width={10} height={300} fill="#3a3a42" /><path d={`M ${645 + i * 46} 1142 L ${655 + i * 46} 1110 L ${665 + i * 46} 1142 Z`} fill="#5a5a62" /></g>)}
    </g>
    <g transform={`translate(${truck} 1560)`} stroke={INK} strokeWidth={6}>
      <rect x={-220} y={-200} width={260} height={150} fill="#3a5a3a" />
      <rect x={40} y={-260} width={180} height={210} rx={20} fill="#3a5a3a" />
      <rect x={70} y={-240} width={120} height={80} fill="#a8c8d8" />
      <circle cx={-140} cy={-40} r={40} fill="#2a2a2e" />
      <circle cx={140} cy={-40} r={40} fill="#2a2a2e" />
    </g>
    {walkers > 0 ? Array.from({ length: Math.round(12 * walkers) }).map((_, i) => <MiniZ key={i} x={L + 100 + ((i * 160 + t * 25) % WW)} y={1330 + (i % 3) * 40} t={t} i={i} s={0.85} />) : null}
  </Svg>
);

/** Granero por dentro (de día, rayos de luz). post: poste para atar. */
export const GraneroAdentro: React.FC<{ t: number; post?: boolean }> = ({ t, post = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#7a4a2a" />
    {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={L + i * 150} y={0} width={10} height={1300} fill="#5a3218" />)}
    <path d="M -460 300 L 540 40 L 1540 300" stroke="#4a2a14" strokeWidth={40} fill="none" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${200 + i * 260} 120 L ${120 + i * 260 + Math.sin(t + i) * 10} 1300 L ${200 + i * 260 + 70} 1300 L ${240 + i * 260} 120 Z`} fill="#fff4c0" opacity={0.18} />)}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#b89058" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${L + i * 220 + 40} ${1360 + (i % 3) * 140} l 40 -14 l 30 18`} stroke="#d8b878" strokeWidth={6} fill="none" />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-300} y={1080} width={220} height={240} fill="#e8c860" />
      <rect x={1100} y={1120} width={240} height={200} fill="#e8c860" />
      {post ? <rect x={520} y={300} width={50} height={1340} fill="#6a4020" /> : null}
    </g>
  </Svg>
);

/** Estación de policía abandonada con un autobús escolar y una reja. glass: el vidrio del bus roto (0-1). */
export const EstacionBus: React.FC<{ t: number; glass?: number; walkers?: number; door?: number }> = ({ t, glass = 0, walkers = 0, door = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8e4ec" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={-420} y={420} width={900} height={860} fill="#b8a888" />
      <rect x={-420} y={380} width={940} height={60} fill="#8a7a62" />
      {[0, 1, 2].map((i) => <rect key={i} x={-360 + i * 260} y={560} width={170} height={200} fill="#4a5a6a" />)}
      <rect x={260} y={900} width={160} height={380} fill={door > 0 ? "#1a1a1e" : "#6a5a4a"} />
    </g>
    <text x={30} y={425} fontSize={46} fontWeight={800} fill="#2a3a5a" textAnchor="middle">POLICÍA</text>
    <rect x={L} y={1280} width={WW} height={H - 1280} fill="#9a9a90" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${L + i * 260} ${1500 + (i % 2) * 120} l 80 20`} stroke="#7a7a72" strokeWidth={6} />)}
    {/* autobús escolar */}
    <g transform="translate(560 1290)" stroke={INK} strokeWidth={6}>
      <rect x={0} y={-330} width={860} height={300} rx={26} fill="#f0b820" />
      <rect x={0} y={-130} width={860} height={22} fill="#2a2a2e" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 150} y={-300} width={120} height={120} fill={i === 1 && glass > 0 ? "#1a1a22" : "#a8c8d8"} />)}
      {glass > 0 ? <path d="M 190 -300 l 30 50 l -20 30 l 40 40" stroke="#e8f4f8" strokeWidth={5} fill="none" /> : null}
      <circle cx={160} cy={-30} r={50} fill="#2a2a2e" />
      <circle cx={700} cy={-30} r={50} fill="#2a2a2e" />
      <text x={430} y={-150} fontSize={34} fontWeight={800} fill={INK} textAnchor="middle" stroke="none">ESCOLAR</text>
    </g>
    {/* reja */}
    <g stroke="#4a4a52" strokeWidth={5}>
      {Array.from({ length: 24 }).map((_, i) => <line key={i} x1={L + i * 90} y1={1060} x2={L + i * 90 + 90} y2={1280} />)}
      {Array.from({ length: 24 }).map((_, i) => <line key={`b${i}`} x1={L + i * 90 + 90} y1={1060} x2={L + i * 90} y2={1280} />)}
    </g>
    {walkers > 0 ? Array.from({ length: Math.round(10 * walkers) }).map((_, i) => <MiniZ key={i} x={L + 120 + ((i * 190 + t * 30) % WW)} y={1330 + (i % 3) * 40} t={t} i={i} s={0.85} />) : null}
  </Svg>
);

/** Adentro del autobús: asientos, ventanas con manos. */
export const BusAdentro: React.FC<{ t: number; hands?: number; broken?: number }> = ({ t, hands = 0, broken = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8c070" />
    <g stroke={INK} strokeWidth={6}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={-340 + i * 380} y={400} width={300} height={360} fill={broken && i === 2 ? "#1a1a22" : "#a8c8d8"} />
          {hands > 0 ? <g opacity={hands}><circle cx={-280 + i * 380 + Math.sin(t * 6 + i) * 20} cy={720} r={30} fill="#8aa868" /><circle cx={-160 + i * 380 + Math.cos(t * 5 + i) * 20} cy={700} r={30} fill="#8aa868" /></g> : null}
        </g>
      ))}
    </g>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#4a4a52" />
    <g stroke={INK} strokeWidth={6}>
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-400 + i * 400} y={1000} width={200} height={300} rx={20} fill="#3a6a9a" /><rect x={-400 + i * 400} y={1200} width={260} height={60} rx={14} fill="#2a5a8a" /></g>)}
    </g>
  </Svg>
);

/** Sala de la casa de Hershel: mesa, lámpara, cuadros. */
export const SalaGranja: React.FC<{ t: number; dusk?: boolean }> = ({ t, dusk = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8c8a0" />
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={L + i * 130} y={0} width={4} height={1300} fill="#c8b890" />)}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-260} y={420} width={300} height={360} fill={dusk ? "#e89058" : "#a8d8f0"} />
      <line x1={-110} y1={420} x2={-110} y2={780} />
      <rect x={760} y={460} width={180} height={140} fill="#8a6a4a" />
      <rect x={780} y={480} width={140} height={100} fill="#6a8a9a" />
      <rect x={1080} y={420} width={20} height={600} fill="#4a3a2a" />
      <path d="M 1030 420 L 1150 420 L 1120 330 L 1060 330 Z" fill="#f4e0a0" />
    </g>
    <circle cx={1090} cy={400} r={90 + Math.sin(t * 3) * 4} fill="#fff4c0" opacity={0.25} />
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#8a5a3a" />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={L} y1={1340 + i * 64} x2={L + WW} y2={1340 + i * 64} stroke="#7a4a2a" strokeWidth={5} />)}
  </Svg>
);

/** Campo de noche con una vaca muerta (panza abierta). */
export const CampoNoche: React.FC<{ t: number; cow?: boolean }> = ({ t, cow = true }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#141a34" />
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={L + rnd(`s${i}`) * WW} cy={rnd(`y${i}`) * 900} r={3} fill="#f4f0d0" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
    <circle cx={1000} cy={260} r={80} fill="#f4f0d0" />
    <path d={`M ${L} 1250 Q 300 1180 ${L + WW} 1260 L ${L + WW} ${H} L ${L} ${H} Z`} fill="#1e2e24" />
    {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M ${L + i * 50} ${1300 + (i % 4) * 140} l ${6 + (i % 3) * 4} -40`} stroke="#2e4a34" strokeWidth={5} />)}
    {cow ? (
      <g transform="translate(760 1460)" stroke={INK} strokeWidth={6}>
        <ellipse cx={0} cy={0} rx={220} ry={90} fill="#e8e4dc" />
        <ellipse cx={-80} cy={-30} rx={60} ry={34} fill="#2a2a2e" />
        <ellipse cx={90} cy={-20} rx={50} ry={28} fill="#2a2a2e" />
        <ellipse cx={240} cy={20} rx={70} ry={48} fill="#e8e4dc" />
        <path d="M 270 -10 l 20 -40 M 220 -14 l -10 -40" />
        {[-150, -70, 60, 140].map((x) => <line key={x} x1={x} y1={70} x2={x + 80} y2={110} strokeWidth={14} />)}
        <path d="M -60 50 q 60 50 130 0 q -60 -20 -130 0 Z" fill="#a8121e" />
        <circle cx={250} cy={10} r={6} fill={INK} />
      </g>
    ) : null}
  </Svg>
);
