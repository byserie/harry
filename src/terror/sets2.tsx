import React from "react";
import { AbsoluteFill, random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { FONT } from "../lib/font";

const rnd = (k: string | number) => random(String(k));
const L = -460;
const WW = 2000;
const Dark: React.FC<{ a: number }> = ({ a }) => <rect x={L} y={-200} width={WW} height={H + 400} fill="#000010" opacity={a} />;
const Glow = () => (
  <defs>
    <filter id="t2g" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="10" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="t2b">
      <feGaussianBlur stdDeviation="18" />
    </filter>
  </defs>
);
const flicker = (t: number, k = "f") => (rnd(`${k}${Math.floor(t * 12)}`) < 0.08 ? 0.35 : 1);

// ---------------------------------------------------------------- #1 tienda 24 horas
export const Tienda: React.FC<{ t: number; fridgeHit?: number; wet?: number; freezer?: number; fx?: number }> = ({ t, fridgeHit = 0, wet = 0, freezer = 0, fx = 1080 }) => {
  const fl = flicker(t);
  return (
    <Svg>
      <Glow />
      <rect x={L} y={0} width={WW} height={H} fill="#d8dcd0" />
      <rect x={L} y={0} width={WW} height={120} fill="#f4f4ec" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-300 + i * 480} y={300} width={300} height={24} rx={8} fill="#ffffff" opacity={fl} filter="url(#t2g)" />
      ))}
      {/* refrigeradores al fondo */}
      <g stroke={INK} strokeWidth={6} transform={`translate(${fridgeHit * Math.sin(t * 80) * 6} 0)`}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={-200 + i * 360} y={620} width={330} height={640} fill="#8ab8d8" />
            {[0, 1, 2, 3].map((j) => (
              <rect key={j} x={-180 + i * 360} y={650 + j * 150} width={290} height={14} fill="#5a7a9a" />
            ))}
            {[0, 1, 2, 3].map((j) => (
              <rect key={`b${j}`} x={-170 + i * 360 + (j % 4) * 70} y={600 + 150 * 2} width={40} height={90} fill={["#e84a3a", "#3a8ae8", "#f0c040", "#40c070"][j]} />
            ))}
          </g>
        ))}
      </g>
      {/* mostrador */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={L} y={1250} width={WW} height={60} fill="#c8102e" />
        <rect x={L} y={1310} width={WW} height={200} fill="#e8e4dc" />
      </g>
      {/* congelador de hielo */}
      {freezer > 0 ? (
        <g stroke={INK} strokeWidth={6} opacity={freezer} transform={`translate(${fx - 1080} 0)`}>
          <rect x={1080} y={900} width={380} height={350} fill="#c8e0f0" />
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={1100 + (i % 3) * 115} y={930 + Math.floor(i / 3) * 100} width={100} height={80} rx={14} fill="#f0f8ff" />
          ))}
          <text x={1270} y={890} textAnchor="middle" fontFamily={FONT} fontSize={44} fill="#3a6a9a" stroke="none">HIELO</text>
        </g>
      ) : null}
      <rect x={L} y={1510} width={WW} height={H - 1510} fill="#b8b8b0" />
      {wet > 0
        ? [0, 1, 2, 3].map((i) => <ellipse key={i} cx={1400 - i * 230} cy={1600 + (i % 2) * 60} rx={50} ry={16} fill="#5a7a9a" opacity={0.5 * wet} />)
        : null}
      <rect x={L} y={0} width={WW} height={H} fill="#0a1020" opacity={0.18 + (1 - fl) * 0.3} />
    </Svg>
  );
};

export const TiendaFuera: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill="#060a18" />
    {Array.from({ length: 30 }).map((_, i) => (
      <circle key={i} cx={L + rnd(`s${i}`) * WW} cy={rnd(`y${i}`) * 600} r={2 + rnd(`r${i}`) * 2} fill="#fff" opacity={0.6} />
    ))}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-200} y={760} width={1480} height={620} fill="#d8d4c8" />
      <rect x={-200} y={700} width={1480} height={110} fill="#c8102e" />
      <rect x={-120} y={880} width={700} height={430} fill="#fff8d0" opacity={flicker(t, "o")} />
      <rect x={680} y={880} width={300} height={500} fill="#e8f0f8" />
    </g>
    <text x={540} y={775} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill="#ffe14d">TIENDA 24 HRS</text>
    <rect x={L} y={1380} width={WW} height={H - 1380} fill="#1a1a22" />
    <rect x={L} y={1560} width={WW} height={14} fill="#e8e0a0" opacity={0.5} />
  </Svg>
);

// ---------------------------------------------------------------- #2 caseta de peaje
export const Caseta: React.FC<{ t: number; fog?: number; car?: number; window?: number; bill?: number; empty?: boolean }> = ({ t, fog = 1, car = 0, window = 0, bill = 0, empty = false }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill="#0a0e1a" />
    <rect x={L} y={1100} width={WW} height={H - 1100} fill="#1e2028" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={L + 100 + i * 420} y={1460} width={200} height={18} fill="#e8e0a0" opacity={0.6} />
    ))}
    {/* lámpara */}
    <rect x={1240} y={300} width={14} height={800} fill="#3a3a44" />
    <circle cx={1247} cy={300} r={22} fill="#fff3c0" filter="url(#t2g)" />
    <path d="M 1247 300 L 900 1300 L 1600 1300 Z" fill="#fff3c0" opacity={0.08} />
    {/* caseta */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-380} y={560} width={560} height={820} fill="#d8d0c0" />
      <rect x={-340} y={640} width={480} height={360} fill="#8aa8c8" opacity={0.6} />
      <rect x={-400} y={500} width={600} height={80} fill="#ff7a1a" />
    </g>
    <text x={-100} y={555} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill="#fff">CASETA 7</text>
    {/* pluma */}
    <rect x={180} y={1060} width={500} height={24} fill={empty ? "#ffffff" : "#ff3a3a"} stroke={INK} strokeWidth={4} />
    {/* Tsuru blanco */}
    {car > 0 ? (
      <g transform={`translate(${1500 - car * 900} 1330)`} stroke={INK} strokeWidth={7}>
        <path d="M -330 -40 L -330 -150 L -200 -170 L -110 -270 L 150 -270 L 240 -170 L 340 -150 L 340 -40 Z" fill="#f0f0ec" />
        <path d="M -95 -250 L 0 -250 L 0 -175 L -180 -175 Z" fill={window > 0 ? "#0a0a10" : "#3a4a5a"} />
        <path d="M 20 -250 L 135 -250 L 220 -175 L 20 -175 Z" fill="#3a4a5a" />
        {[-200, 200].map((x) => (
          <circle key={x} cx={x} cy={-40} r={60} fill="#1a1a20" />
        ))}
        {bill > 0 ? <rect x={-150} y={-205} width={70} height={30} fill="#7ac07a" stroke="none" opacity={bill} transform="rotate(-8 -115 -190)" /> : null}
      </g>
    ) : null}
    <rect x={L} y={900} width={WW} height={500} fill="#9aa0b0" opacity={0.12 * fog} filter="url(#t2b)" />
    <Dark a={0.15} />
  </Svg>
);

// ---------------------------------------------------------------- #3 cabina de tráiler / carretera
export const Cabina: React.FC<{ t: number; dawn?: number; seatOpen?: number; jacket?: number; radio?: number; hitch?: number }> = ({ t, dawn = 0, seatOpen = 0, jacket = 0, radio = 0, hitch = 0 }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill={dawn ? "#e89a5a" : "#05070f"} />
    {/* carretera por el parabrisas */}
    <path d={`M 540 760 L ${-200} 1260 L 1280 1260 Z`} fill={dawn ? "#5a4a4a" : "#14161e"} />
    {[0, 1, 2, 3].map((i) => {
      const k = ((t * 0.9 + i * 0.25) % 1);
      return <rect key={i} x={540 - 6 - k * 30} y={770 + k * 480} width={12 + k * 50} height={20 + k * 60} fill="#e8e0a0" opacity={0.7} />;
    })}
    {hitch > 0 ? (
      <g opacity={hitch} transform={`translate(${760 + hitch * 40} ${1000 + hitch * 60}) scale(${0.5 + hitch * 0.5})`}>
        <rect x={-40} y={-140} width={80} height={140} fill="#7a5030" />
        <circle cx={0} cy={-170} r={34} fill="#2a2020" />
        <rect x={30} y={-220} width={16} height={70} fill="#7a5030" />
        <ellipse cx={0} cy={-90} rx={200} ry={140} fill="#fff8d0" opacity={0.12} />
      </g>
    ) : null}
    {/* tablero */}
    <g stroke={INK} strokeWidth={8}>
      <path d={`M ${L} 600 L 1540 600 L 1540 760 L ${L} 760 Z`} fill="#1a1a20" />
      <path d={`M ${L} 1260 L 1540 1260 L 1540 ${H} L ${L} ${H} Z`} fill="#24242c" />
      <circle cx={260} cy={1430} r={170} fill="none" stroke="#3a3a44" strokeWidth={34} />
      <rect x={760} y={1320} width={260} height={120} rx={14} fill="#1a1a20" />
      <rect x={780} y={1340} width={220} height={50} rx={6} fill={radio > 0 ? "#3aff8a" : "#0a1a10"} opacity={radio > 0 ? 0.6 + 0.4 * Math.sin(t * 10) : 1} />
      {/* asiento del copiloto */}
      <rect x={1100} y={1400} width={420} height={420} rx={40} fill="#5a4a3a" />
    </g>
    {jacket > 0 ? (
      <g opacity={jacket} stroke={INK} strokeWidth={6}>
        <path d="M 1140 1520 Q 1310 1460 1480 1520 L 1460 1720 L 1160 1720 Z" fill="#7a5030" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${1240 + i * 60} 1450 q 20 -40 0 -80 q -20 -40 0 -80`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.25 + 0.15 * Math.sin(t * 3 + i)} />
        ))}
      </g>
    ) : null}
    {seatOpen > 0 ? <rect x={1460} y={700} width={80 * seatOpen} height={700} fill={dawn ? "#f0b07a" : "#1a2040"} /> : null}
    <Dark a={dawn ? 0.05 : 0.2} />
  </Svg>
);

export const Carretera: React.FC<{ t: number; sign: string; man?: number; dawn?: boolean }> = ({ t, sign, man = 0, dawn = false }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill={dawn ? "#f0a060" : "#04060c"} />
    {dawn ? <circle cx={300} cy={900} r={140} fill="#ffd27a" filter="url(#t2g)" /> : null}
    <path d={`M ${L} 1000 L 1540 1000 L 1540 ${H} L ${L} ${H} Z`} fill={dawn ? "#6a5a4a" : "#10121a"} />
    <path d="M 300 1000 L -400 1920 L 1500 1920 L 800 1000 Z" fill={dawn ? "#4a4040" : "#1a1c24"} />
    <g stroke={INK} strokeWidth={6}>
      <rect x={532} y={760} width={16} height={260} fill="#8a8a8a" />
      <rect x={240} y={620} width={600} height={150} rx={10} fill="#1a7a3a" />
    </g>
    <text x={540} y={715} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff">{sign}</text>
    {man > 0 ? (
      <g opacity={man} stroke={INK} strokeWidth={5}>
        <ellipse cx={240} cy={1150} rx={260} ry={420} fill="#fff8d0" opacity={0.12} stroke="none" />
      </g>
    ) : null}
    <Dark a={0.12} />
  </Svg>
);

// ---------------------------------------------------------------- #5 motel
export const MotelRecepcion: React.FC<{ t: number; drip?: number }> = ({ t, drip = 0 }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill="#2a2a36" />
    {/* letrero de neón por la ventana */}
    <g opacity={flicker(t, "n") > 0.5 ? 1 : 0.3}>
      <text x={540} y={520} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={110} fill="#ff4a8a" filter="url(#t2g)">MOTEL</text>
      <text x={540} y={640} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={80} fill="#4af0ff" filter="url(#t2g)">LAS PALMAS</text>
    </g>
    {/* vidrio blindado */}
    <rect x={L} y={300} width={WW} height={980} fill="#8ac0e0" opacity={0.08} stroke="#9ab" strokeWidth={6} />
    <g stroke={INK} strokeWidth={8}>
      <rect x={L} y={1280} width={WW} height={80} fill="#6a4a2a" />
      <rect x={L} y={1360} width={WW} height={300} fill="#4a3424" />
      <rect x={-200} y={1200} width={300} height={80} fill="#e8e0c8" />
    </g>
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i}>
        <rect x={900 + (i % 4) * 60} y={820 + Math.floor(i / 4) * 90} width={14} height={40} fill="#c8a040" />
        <text x={907 + (i % 4) * 60} y={900 + Math.floor(i / 4) * 90} textAnchor="middle" fontFamily={FONT} fontSize={22} fill="#ddd">{i + 1}</text>
      </g>
    ))}
    {drip > 0 ? <ellipse cx={540} cy={1700} rx={160} ry={30} fill="#5a7a9a" opacity={0.6 * drip} /> : null}
    <rect x={L} y={1660} width={WW} height={H - 1660} fill="#1a1414" />
    <Dark a={0.2} />
  </Svg>
);

export const MotelPasillo: React.FC<{ t: number; ninth?: number; day?: boolean }> = ({ t, ninth = 0, day = false }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill={day ? "#9ac0e0" : "#08091a"} />
    <rect x={L} y={600} width={WW} height={800} fill={day ? "#e8d8b8" : "#3a3440"} />
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={-380 + i * 220} y={820} width={150} height={460} fill="#7a3a2a" />
        <text x={-305 + i * 220} y={880} textAnchor="middle" fontFamily={FONT} fontSize={44} fill="#e8c84a" stroke="none">{i + 1}</text>
        <circle cx={-260 + i * 220} cy={1060} r={9} fill="#e8c84a" />
      </g>
    ))}
    {/* final del pasillo: pared con rendija de luz */}
    <rect x={1380} y={600} width={160} height={800} fill={day ? "#d8c8a8" : "#2a2430"} />
    {ninth > 0 ? (
      <g opacity={ninth}>
        <rect x={1440} y={830} width={14} height={450} fill="#ffd87a" filter="url(#t2g)" />
        <path d="M 1447 1280 L 1200 1600 L 1700 1600 Z" fill="#ffd87a" opacity={0.15} />
      </g>
    ) : null}
    <rect x={L} y={1400} width={WW} height={H - 1400} fill={day ? "#a8a090" : "#18161e"} />
    <Dark a={day ? 0 : 0.18} />
  </Svg>
);

// ---------------------------------------------------------------- #6 obra negra
export const ObraFuera: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill="#05070f" />
    <g stroke="#1a1a20" strokeWidth={8}>
      <rect x={120} y={260} width={840} height={1180} fill="#5a5650" />
      {Array.from({ length: 6 }).map((_, f) =>
        [0, 1, 2].map((c) => <rect key={`${f}-${c}`} x={180 + c * 270} y={300 + f * 190} width={180} height={120} fill={f === 1 ? `rgba(255,220,120,${0.7 + 0.3 * Math.sin(t * 7 + c)})` : "#0a0a10"} />),
      )}
    </g>
    <text x={1010} y={500} fontFamily={FONT} fontSize={40} fill="#ffd87a">5°</text>
    <rect x={L} y={1440} width={WW} height={H - 1440} fill="#2a2620" />
    <Dark a={0.1} />
  </Svg>
);

export const ObraDentro: React.FC<{ t: number; dust?: number; torch?: number; cap?: number }> = ({ t, dust = 0, torch = 1, cap = 0 }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill="#3a3834" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-300 + i * 520} y={0} width={80} height={1440} fill="#4a4842" stroke="#222" strokeWidth={4} />
    ))}
    {/* hueco del elevador */}
    <rect x={520} y={0} width={300} height={1440} fill="#0a0a0c" />
    {dust > 0
      ? Array.from({ length: 40 }).map((_, i) => {
          const y = ((t * (200 + (i % 5) * 40) + i * 97) % 1440);
          return <circle key={i} cx={540 + rnd(`d${i}`) * 260} cy={y} r={3 + (i % 3)} fill="#c8c0b0" opacity={0.7 * dust} />;
        })
      : null}
    <path d="M 520 0 L 820 0 L 760 300 L 580 300 Z" fill="#c8d8ff" opacity={0.06} />
    {cap > 0 ? (
      <g opacity={cap}>
        <path d="M 630 470 Q 670 420 710 470 Z" fill="#a87a4a" />
        <circle cx={670} cy={490} r={24} fill="#c89070" />
        <circle cx={660} cy={488} r={3} fill="#0a0a0a" />
        <circle cx={680} cy={488} r={3} fill="#0a0a0a" />
      </g>
    ) : null}
    <rect x={L} y={1440} width={WW} height={H - 1440} fill="#2a2824" />
    {torch > 0 ? <ellipse cx={300} cy={1300} rx={260} ry={160} fill="#fff8d0" opacity={0.12 * torch} /> : null}
    <Dark a={0.32} />
  </Svg>
);

// ---------------------------------------------------------------- #7 cámaras de seguridad
export const Monitores: React.FC<{ t: number; live?: number }> = ({ t, live = 0 }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill="#10141e" />
    <g stroke={INK} strokeWidth={6}>
      {Array.from({ length: 12 }).map((_, i) => {
        const x = -150 + (i % 4) * 330;
        const y = 420 + Math.floor(i / 4) * 230;
        return (
          <g key={i}>
            <rect x={x} y={y} width={310} height={210} fill="#1a1a1a" />
            <rect x={x + 10} y={y + 10} width={290} height={190} fill={i === 3 && live > 0 ? "#5a5a5a" : `hsl(0 0% ${18 + rnd(`m${i}${Math.floor(t * 4)}`) * 8}%)`} />
            <text x={x + 20} y={y + 40} fontFamily="Courier New" fontSize={22} fill="#e8e8e8" stroke="none">CAM {String(i + 1).padStart(2, "0")}</text>
          </g>
        );
      })}
      <rect x={L} y={1150} width={WW} height={90} fill="#2a2a32" />
      <rect x={760} y={1080} width={80} height={70} fill="#e8e0d0" />
    </g>
    <rect x={L} y={1240} width={WW} height={H - 1240} fill="#14141a" />
    <ellipse cx={540} cy={800} rx={900} ry={500} fill="#8ab0ff" opacity={0.07} />
    <Dark a={0.15} />
  </Svg>
);

/** Toma de cámara de seguridad a pantalla completa (blanco y negro, granulada). */
export const CamFeed: React.FC<{ t: number; cam: string; time: string; live?: boolean; children?: React.ReactNode; zoom?: number }> = ({ t, cam, time, live = false, children, zoom = 1 }) => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <AbsoluteFill style={{ filter: "grayscale(1) contrast(1.3) brightness(0.9) blur(1px)", scale: String(zoom) }}>
      <svg width={1080} height={1920}>
        <rect width={1080} height={1920} fill="#3a3a3a" />
        <path d="M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z" fill="#555" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={60 + i * 340} y={700} width={260} height={600} fill="#2a2a2a" stroke="#666" strokeWidth={4} />
        ))}
      </svg>
      {children}
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 5px)", opacity: 0.8 }} />
    <div style={{ position: "absolute", left: 40, top: 240, fontFamily: "Courier New", fontSize: 54, color: "#fff", fontWeight: 700 }}>{cam}</div>
    <div style={{ position: "absolute", right: 40, top: 240, fontFamily: "Courier New", fontSize: 54, color: "#fff", fontWeight: 700 }}>{time}</div>
    {live ? <div style={{ position: "absolute", right: 40, top: 320, fontFamily: "Courier New", fontSize: 54, color: "#ff3030", fontWeight: 700, opacity: Math.sin(t * 6) > 0 ? 1 : 0.3 }}>● EN VIVO</div> : null}
  </AbsoluteFill>
);

// ---------------------------------------------------------------- #9 rancho
export const Rancho: React.FC<{ t: number; night?: boolean; plate?: number; shine?: boolean; crickets?: boolean }> = ({ t, night = true, plate = 0, shine = false }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#060a14" : "#8ac8f0"} />
    {night ? <circle cx={1100} cy={260} r={60} fill="#e8e8d8" filter="url(#t2g)" /> : <circle cx={1100} cy={260} r={80} fill="#ffe08a" filter="url(#t2g)" />}
    {/* monte */}
    <path d={`M ${L} 1000 Q -100 700 200 860 Q 500 640 800 840 Q 1100 700 1540 900 L 1540 1200 L ${L} 1200 Z`} fill={night ? "#04060a" : "#5a8a4a"} />
    {/* casa de adobe */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-300} y={760} width={900} height={620} fill={night ? "#4a3a2a" : "#c8986a"} />
      <path d="M -340 760 L 150 600 L 640 760 Z" fill={night ? "#3a2a1a" : "#a8603a"} />
      <rect x={60} y={1040} width={200} height={340} fill="#3a2414" />
      <rect x={360} y={900} width={160} height={140} fill={night ? "#1a1a24" : "#bfe0f0"} />
    </g>
    {/* escalones */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={20} y={1380} width={280} height={60} fill="#8a7a6a" />
      <rect x={0} y={1440} width={320} height={60} fill="#7a6a5a" />
    </g>
    {plate > 0 ? (
      <g opacity={plate}>
        <ellipse cx={160} cy={1375} rx={80} ry={22} fill="#e8e4dc" stroke={INK} strokeWidth={4} />
        {shine ? <ellipse cx={140} cy={1368} rx={30} ry={6} fill="#fff" /> : <ellipse cx={160} cy={1368} rx={50} ry={12} fill="#7a4a2a" />}
      </g>
    ) : null}
    <rect x={L} y={1500} width={WW} height={H - 1500} fill={night ? "#1a140e" : "#b89a6a"} />
    <Dark a={night ? 0.25 : 0} />
  </Svg>
);

// ---------------------------------------------------------------- #10 departamento con clóset
export const Pasillo: React.FC<{ t: number; night?: boolean; shake?: number; paper?: number; lockFall?: number }> = ({ t, night = false, shake = 0, paper = 0, lockFall = 0 }) => (
  <Svg>
    <Glow />
    <rect x={L} y={0} width={WW} height={H} fill={night ? "#1e2230" : "#d8cfc0"} />
    <rect x={L} y={1380} width={WW} height={H - 1380} fill={night ? "#1a1612" : "#8a6a4a"} />
    {/* clóset del mismo color que la pared */}
    <g transform={`translate(${shake * Math.sin(t * 70) * 3} 0)`}>
      <rect x={300} y={560} width={480} height={820} fill={night ? "#20242f" : "#d4cbbb"} stroke={night ? "#262a36" : "#c8bfae"} strokeWidth={6} />
      <line x1={540} y1={560} x2={540} y2={1380} stroke={night ? "#262a36" : "#c8bfae"} strokeWidth={5} />
    </g>
    {/* candado */}
    <g transform={`translate(540 ${960 + lockFall * 400}) rotate(${lockFall * 70})`}>
      <path d="M -26 0 Q -26 -50 0 -50 Q 26 -50 26 0" stroke="#7a5030" strokeWidth={10} fill="none" />
      <rect x={-38} y={0} width={76} height={64} rx={8} fill="#8a5a2a" stroke={INK} strokeWidth={4} />
    </g>
    {paper > 0 ? <rect x={480} y={1360 + (1 - paper) * 20} width={120} height={24} fill="#fffbe8" stroke={INK} strokeWidth={3} transform={`translate(${(1 - paper) * -40} 0)`} /> : null}
    {/* cuadros */}
    <rect x={-200} y={640} width={200} height={260} fill="#6a4a2a" stroke={INK} strokeWidth={6} />
    <rect x={960} y={700} width={240} height={180} fill="#6a4a2a" stroke={INK} strokeWidth={6} />
    <Dark a={night ? 0.25 : 0} />
  </Svg>
);

/** Hoja/nota de papel con lista (para pausar y leer). */
export const Hoja: React.FC<{ k: number; title: string; lines: string[]; shown?: number; red?: number }> = ({ k, title, lines, shown = 99, red }) =>
  k <= 0 ? null : (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, pointerEvents: "none" }}>
      <div style={{ width: 920, background: "#f8f4e4", border: "6px solid #1b1b2f", borderRadius: 10, padding: "36px 44px", fontFamily: FONT, color: "#1b1b2f", translate: `0 ${(1 - k) * 900}px`, rotate: `${-2 + (1 - k) * 8}deg`, boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <div style={{ fontSize: 48, fontWeight: 700, borderBottom: "4px solid #1b1b2f", paddingBottom: 10, marginBottom: 18 }}>{title}</div>
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.35, marginBottom: 14, color: red === i ? "#c8102e" : "#1b1b2f" }}>{l}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
