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
    <filter id="t4g" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="10" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

/** Celular sobre una mesa, con la pantalla iluminada y vibrando. */
const PhoneOnTable: React.FC<{ x: number; y: number; t: number; text: string; vib?: boolean; color?: string }> = ({ x, y, t, text, vib = true, color = "#9fd0ff" }) => (
  <g transform={`translate(${x + (vib ? Math.sin(t * 70) * 4 : 0)} ${y}) rotate(-8)`}>
    <rect x={-110} y={-200} width={220} height={400} rx={30} fill="#14141c" stroke={INK} strokeWidth={6} />
    <rect x={-95} y={-180} width={190} height={360} rx={20} fill={color} opacity={0.9} />
    <foreignObject x={-90} y={-60} width={180} height={140}>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: "#0a0a14", textAlign: "center", lineHeight: 1.15 }}>{text}</div>
    </foreignObject>
    <ellipse cx={0} cy={0} rx={200} ry={260} fill={color} opacity={0.12} />
  </g>
);

// ---------------------------------------------------------------- #1 departamento chico de noche
export const Depto: React.FC<{ t: number; phones?: number; lamp?: boolean; street?: boolean }> = ({ t, phones = 0, lamp = true, street = false }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#2a2a3a" />
    {/* ventana con letrero de la calle */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={600} y={420} width={420} height={420} fill="#0a1024" />
      <line x1={810} y1={420} x2={810} y2={840} />
    </g>
    {street ? (
      <g>
        <rect x={650} y={560} width={210} height={70} rx={8} fill="#1a6a3a" stroke="#fff" strokeWidth={4} />
        <text x={755} y={608} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">C. MINA</text>
        <circle cx={940} cy={500} r={14} fill="#ffe9a8" filter="url(#t4g)" />
      </g>
    ) : null}
    {/* cama */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-380} y={1180} width={720} height={250} rx={20} fill="#4a4a6a" />
      <rect x={-360} y={1120} width={220} height={100} rx={36} fill="#d8dce8" />
    </g>
    {/* mesita con los celulares */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={160} y={1260} width={600} height={50} fill="#6a4a2a" />
      <rect x={200} y={1310} width={40} height={180} fill="#5a3a22" />
      <rect x={680} y={1310} width={40} height={180} fill="#5a3a22" />
    </g>
    {phones > 0 ? <PhoneOnTable x={320} y={1150} t={t} text="Privado: NO LO GASTES" /> : null}
    {phones > 1 ? <PhoneOnTable x={600} y={1150} t={t + 0.3} text="Desconocido: NO SE LO DES" color="#ffb0b0" /> : null}
    {lamp ? <circle cx={-200} cy={300} r={30} fill="#ffe9a8" filter="url(#t4g)" opacity={0.8} /> : null}
    <rect x={L} y={1490} width={WW} height={H - 1490} fill="#1e1a20" />
    <Dk a={0.22} />
  </Svg>
);

/** App del banco a pantalla completa. */
export const BancoApp: React.FC<{ saldo: string; mov?: string; red?: boolean }> = ({ saldo, mov, red = false }) => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0a2a5a, #061630)", fontFamily: FONT, color: "#fff", alignItems: "center" }}>
    <div style={{ marginTop: 300, fontSize: 44, opacity: 0.8 }}>🏦 Mi Banco · Cuenta de débito</div>
    <div style={{ marginTop: 40, fontSize: 40, opacity: 0.7 }}>Saldo disponible</div>
    <div style={{ fontSize: 150, fontWeight: 700, color: red ? "#ff6a6a" : "#7dff9a" }}>{saldo}</div>
    {mov ? <div style={{ marginTop: 60, background: "rgba(255,255,255,0.1)", borderRadius: 28, padding: "26px 34px", fontSize: 46, width: 880 }}>{mov}</div> : null}
  </AbsoluteFill>
);

// ---------------------------------------------------------------- #2 interior del carro de noche
export const CarroNoche: React.FC<{ t: number; follow?: number; fuel?: number; streets?: string }> = ({ t, follow = 0, fuel = 0, streets }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#1a2238" />
    {/* luces de la ciudad pasando */}
    {Array.from({ length: 14 }).map((_, i) => {
      const x = ((rnd(`cx${i}`) * 2000 - t * 600 * (0.6 + (i % 3) * 0.3)) % 2000 + 2000) % 2000 + L;
      return <circle key={i} cx={x} cy={700 + (i % 4) * 60} r={10 + (i % 3) * 6} fill={["#ffd87a", "#ff8a4a", "#8ac8ff"][i % 3]} opacity={0.6} filter="url(#t4g)" />;
    })}
    {streets ? <text x={540} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill="#7adf8a">{streets}</text> : null}
    {/* espejo retrovisor */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={320} y={180} width={440} height={170} rx={30} fill="#1a1a24" />
      <rect x={340} y={195} width={400} height={140} rx={22} fill="#0a0c18" />
    </g>
    {follow > 0 ? (
      <g>
        <circle cx={480} cy={265} r={14 + follow * 20} fill="#fff8d0" filter="url(#t4g)" opacity={0.5 + follow * 0.5} />
        <circle cx={600} cy={265} r={14 + follow * 20} fill="#fff8d0" filter="url(#t4g)" opacity={0.5 + follow * 0.5} />
        <rect x={340} y={195} width={400} height={140} rx={22} fill="#fff8d0" opacity={follow * 0.35} />
      </g>
    ) : null}
    {/* tablero y volante */}
    <g stroke={INK} strokeWidth={8}>
      <path d={`M ${L} 1240 L 1540 1240 L 1540 ${H} L ${L} ${H} Z`} fill="#34343e" />
      <circle cx={240} cy={1440} r={180} fill="none" stroke="#34343e" strokeWidth={36} />
      <rect x={640} y={1300} width={300} height={130} rx={16} fill="#121218" />
    </g>
    {fuel > 0 ? (
      <g>
        <circle cx={790} cy={1365} r={36} fill="#ffa020" opacity={0.7 + 0.3 * Math.sin(t * 8)} filter="url(#t4g)" />
        <text x={790} y={1380} textAnchor="middle" fontSize={40} fill="#0a0a0a">⛽</text>
      </g>
    ) : null}
    <Dk a={0.12} />
  </Svg>
);

// ---------------------------------------------------------------- #3 tianguis y fila de la policía
export const Tianguis: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#9ad0f0" />
    {[-380, 80, 540, 1000].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={6}>
        <path d={`M ${x} 760 L ${x + 420} 760 L ${x + 380} 640 L ${x + 40} 640 Z`} fill={["#e84a5a", "#3a8ae8", "#f0c040", "#40c070"][i]} />
        <rect x={x + 20} y={1080} width={380} height={40} fill="#c8a06a" />
        {Array.from({ length: 5 }).map((_, j) => (
          <rect key={j} x={x + 40 + j * 70} y={1030} width={50} height={50} rx={6} fill={["#2a2a32", "#c8c8c8", "#8a5a2a"][j % 3]} />
        ))}
      </g>
    ))}
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#b8a888" />
    {void t}
  </Svg>
);

export const FilaPolicia: React.FC<{ t: number; screens?: number }> = ({ t, screens = 0 }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#c8ccc0" />
    <rect x={L} y={300} width={WW} height={120} fill="#1a3a6a" />
    <text x={540} y={385} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill="#fff">FISCALÍA · ATENCIÓN</text>
    <rect x={L} y={1300} width={WW} height={H - 1300} fill="#9a9a90" />
    {screens > 0
      ? Array.from({ length: 10 }).map((_, i) => (
          <circle key={i} cx={-300 + (i % 5) * 380 + (i > 4 ? 180 : 0)} cy={i > 4 ? 900 : 1000} r={50} fill="#9fd0ff" opacity={0.35 * screens * (0.8 + 0.2 * Math.sin(t * 5 + i))} filter="url(#t4g)" />
        ))
      : null}
    <Dk a={0.08} />
  </Svg>
);

// ---------------------------------------------------------------- #4 privada de noche y la casa del niño
export const CasaPrivada: React.FC<{ t: number; door?: number; inside?: boolean }> = ({ t, door = 0, inside = false }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#060a16" />
    {Array.from({ length: 30 }).map((_, i) => (
      <circle key={i} cx={L + rnd(`p${i}`) * WW} cy={rnd(`q${i}`) * 500} r={2 + rnd(`r${i}`) * 2} fill="#fff" opacity={0.5} />
    ))}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-200} y={700} width={1480} height={700} fill="#4a4a5a" />
      <path d="M -260 700 L 540 440 L 1340 700 Z" fill="#3a3040" />
      {/* ventana con cortina cerrada */}
      <rect x={780} y={880} width={360} height={300} fill={inside ? "#2a2018" : "#6a2a2a"} />
      {!inside ? <line x1={960} y1={880} x2={960} y2={1180} stroke="#4a1a1a" strokeWidth={8} /> : null}
      {/* puerta */}
      <rect x={260} y={940} width={260} height={460} fill="#0a0a10" />
      <g transform={`translate(260 940) scale(${1 - door * 0.85} 1)`}>
        <rect x={0} y={0} width={260} height={460} fill="#5a3a22" />
        <circle cx={230} cy={240} r={12} fill="#e8c84a" />
      </g>
    </g>
    {inside ? (
      <g>
        {/* mesa con seis lugares: cinco platos llenos y viejos, uno vacío */}
        <rect x={800} y={1080} width={320} height={30} fill="#6a4a2a" />
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i}>
            <ellipse cx={830 + i * 52} cy={1075} rx={22} ry={8} fill="#e8e4dc" />
            {i < 5 ? <ellipse cx={830 + i * 52} cy={1068} rx={14} ry={7} fill="#8a6a3a" /> : null}
          </g>
        ))}
        <rect x={1060} y={900} width={60} height={180} fill="#0a0a0a" />
        <rect x={1070} y={910} width={40} height={160} fill="#1a1410" />
      </g>
    ) : null}
    <circle cx={1300} cy={600} r={18} fill="#ffe9a8" filter="url(#t4g)" />
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#18161e" />
    <Dk a={0.2} />
    {void t}
  </Svg>
);

// ---------------------------------------------------------------- #9 aeropuerto
export const BodegaObjetos: React.FC<{ t: number; dia29?: boolean }> = ({ t, dia29 = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#3a3e48" />
    {[0, 1, 2].map((r) =>
      Array.from({ length: 7 }).map((_, i) => (
        <rect key={`${r}-${i}`} x={L + 60 + i * 280} y={480 + r * 260} width={200} height={170} rx={16} fill={["#2a2a32", "#6a2a2a", "#2a4a6a", "#4a4a2a"][(i + r) % 4]} stroke={INK} strokeWidth={5} />
      )),
    )}
    {[0, 1, 2, 3].map((r) => (
      <rect key={r} x={L} y={650 + r * 260} width={WW} height={20} fill="#8a8a92" />
    ))}
    {dia29 ? (
      <g>
        <rect x={420} y={1140} width={260} height={200} rx={20} fill="#141418" stroke={INK} strokeWidth={6} />
        <rect x={470} y={1120} width={160} height={30} rx={10} fill="#2a2a32" />
        <rect x={480} y={1180} width={140} height={60} fill="#fffbe8" stroke={INK} strokeWidth={3} />
        <text x={550} y={1222} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#c8102e">DÍA 29</text>
      </g>
    ) : null}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill="#2a2c34" />
    {void t}
  </Svg>
);

export const Estacionamiento: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#0a0c14" />
    <rect x={L} y={1100} width={WW} height={H - 1100} fill="#1e2028" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={L + 100 + i * 420} y={1150} width={16} height={300} fill="#e8e0a0" opacity={0.5} />
    ))}
    <rect x={1200} y={300} width={14} height={800} fill="#3a3a44" />
    <circle cx={1207} cy={300} r={22} fill="#fff3c0" filter="url(#t4g)" opacity={0.8 + 0.2 * Math.sin(t * 13)} />
    <path d="M 1207 300 L 800 1400 L 1600 1400 Z" fill="#fff3c0" opacity={0.07} />
    <g transform="translate(700 1330)" stroke={INK} strokeWidth={7}>
      <path d="M -330 -40 L -330 -150 L -200 -170 L -110 -270 L 150 -270 L 240 -170 L 340 -150 L 340 -40 Z" fill="#5a6a7a" />
      {[-200, 200].map((x) => (
        <circle key={x} cx={x} cy={-40} r={60} fill="#1a1a20" />
      ))}
    </g>
  </Svg>
);

/** Maleta negra sobre la cinta transportadora vacía, vibrando, con la pantalla por el cierre. */
export const CintaMaleta: React.FC<{ t: number; vib?: number; call?: string }> = ({ t, vib = 0, call }) => (
  <Svg>
    <Gl />
    <rect x={L} y={0} width={WW} height={H} fill="#3a3e4a" />
    <rect x={L} y={1150} width={WW} height={160} fill="#2a2a30" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 20 }).map((_, i) => (
      <rect key={i} x={L + ((i * 110 + t * 60) % WW)} y={1160} width={8} height={140} fill="#3a3a42" />
    ))}
    <g transform={`translate(${540 + Math.sin(t * 80) * 6 * vib} 1150)`} stroke={INK} strokeWidth={8}>
      <rect x={-230} y={-330} width={460} height={330} rx={30} fill="#121216" />
      <rect x={-80} y={-380} width={160} height={60} rx={20} fill="none" />
      <line x1={-230} y1={-160} x2={230} y2={-160} stroke="#3a3a44" strokeWidth={8} />
      {call ? <rect x={-40} y={-180} width={110} height={40} rx={6} fill="#9fd0ff" stroke="none" opacity={0.9} /> : null}
    </g>
    {call ? (
      <g>
        <circle cx={555} cy={970} r={90} fill="#9fd0ff" opacity={0.18} filter="url(#t4g)" />
        <text x={555} y={980} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill="#0a0a14">{call}</text>
      </g>
    ) : null}
    <rect x={L} y={1310} width={WW} height={H - 1310} fill="#14141a" />
  </Svg>
);

// ---------------------------------------------------------------- #10 mansión
export const MansionFuera: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#8ac8f0" />
    <g stroke={INK} strokeWidth={8}>
      <rect x={-300} y={660} width={1680} height={700} fill="#f4f0e4" />
      <rect x={-340} y={600} width={1760} height={80} fill="#d8d0c0" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={-220 + i * 270} y={760} width={180} height={220} fill="#7ab0d8" />
      ))}
      <rect x={440} y={1060} width={200} height={300} fill="#5a3a22" />
    </g>
    <rect x={L} y={1360} width={WW} height={140} fill="#5ab0e0" />
    <rect x={L} y={1500} width={WW} height={H - 1500} fill="#6aa04a" />
  </Svg>
);

export const Cocina: React.FC<{ t: number; plates?: number; fridge?: number }> = ({ plates = 0, fridge = 0 }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#e8e4dc" />
    {Array.from({ length: 16 }).map((_, i) =>
      Array.from({ length: 6 }).map((_, j) => <rect key={`${i}-${j}`} x={L + i * 130} y={700 + j * 90} width={124} height={84} fill="#f4f2ec" stroke="#d8d4cc" strokeWidth={3} />),
    )}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-380} y={1180} width={1100} height={60} fill="#3a3a44" />
      <rect x={-380} y={1240} width={1100} height={240} fill="#e8e0d0" />
      <rect x={-200} y={1150} width={300} height={40} rx={10} fill="#b8c0c8" />
      <rect x={880} y={560} width={420} height={920} fill="#e8eaec" />
      <line x1={880} y1={900} x2={1300} y2={900} />
    </g>
    {Array.from({ length: plates }).map((_, i) => (
      <ellipse key={i} cx={-60 + i * 40} cy={1140 - i * 12} rx={70} ry={16} fill="#f8f8f8" stroke={INK} strokeWidth={4} />
    ))}
    {fridge > 0 ? (
      <g opacity={fridge}>
        <rect x={900} y={920} width={380} height={540} fill="#dff0ff" />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={900} y={1080 + r * 140} width={380} height={10} fill="#a8b8c8" />
            {Array.from({ length: r === 0 ? 4 : 1 }).map((_, i) => (
              <rect key={i} x={920 + i * 90} y={1000 + r * 140} width={60} height={80} fill={["#e84a3a", "#f0c040", "#40c070", "#3a8ae8"][i]} />
            ))}
          </g>
        ))}
      </g>
    ) : null}
    <rect x={L} y={1480} width={WW} height={H - 1480} fill="#c8bca8" />
  </Svg>
);

export const Recamara: React.FC<{ t: number; plate?: boolean; tail?: number }> = ({ t, plate = false }) => (
  <Svg>
    <rect x={L} y={0} width={WW} height={H} fill="#d8ccb8" />
    <g stroke={INK} strokeWidth={8}>
      {/* clóset grande */}
      <rect x={300} y={500} width={700} height={900} fill="#b89870" />
      <line x1={650} y1={500} x2={650} y2={1400} />
      <circle cx={620} cy={950} r={12} fill="#e8c84a" />
      <circle cx={680} cy={950} r={12} fill="#e8c84a" />
      {/* cama */}
      <rect x={-420} y={1180} width={640} height={260} rx={20} fill="#8a3a4a" />
    </g>
    <rect x={640} y={1395} width={20} height={6} fill="#000" opacity={0.5 + 0.3 * Math.sin(t * 2)} />
    <rect x={L} y={1440} width={WW} height={H - 1440} fill="#8a6a4a" />
    {plate ? <ellipse cx={650} cy={1480} rx={70} ry={18} fill="#c84a3a" stroke={INK} strokeWidth={4} /> : null}
    <Dk a={0.15} />
  </Svg>
);

/** Perro golden (Lucas) visto de costado, con la cola que se mueve. */
export const Perro: React.FC<{ x: number; y: number; t: number; tail?: number; plate?: boolean; facing?: 1 | -1 }> = ({ x, y, t, tail = 1, plate = false, facing = 1 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) scale(${facing * 1.4} 1.4)`} stroke={INK} strokeWidth={5}>
      <ellipse cx={0} cy={-90} rx={130} ry={60} fill="#e0a850" />
      {[-90, -40, 50, 100].map((lx) => (
        <rect key={lx} x={lx - 12} y={-50} width={24} height={60} rx={10} fill="#d89840" />
      ))}
      <g transform={`rotate(${Math.sin(t * (tail > 0 ? 18 : 2)) * 30 * tail} -125 -110)`}>
        <path d="M -125 -110 Q -200 -170 -230 -120" stroke="#e0a850" strokeWidth={22} fill="none" strokeLinecap="round" />
      </g>
      <circle cx={140} cy={-150} r={55} fill="#e8b860" />
      <ellipse cx={120} cy={-130} rx={22} ry={40} fill="#c88830" />
      <circle cx={160} cy={-160} r={7} fill={INK} />
      <ellipse cx={195} cy={-140} rx={14} ry={10} fill={INK} />
      {plate ? <ellipse cx={210} cy={-120} rx={50} ry={14} fill="#c84a3a" /> : null}
    </g>
  </svg>
);
