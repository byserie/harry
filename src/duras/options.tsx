import React from "react";
import { AbsoluteFill } from "remotion";
import { Duran, PALETTES } from "./Duran";
import { Space } from "./art";

const INK = "#1b1b2f";

/** B: mascota "bolita": un solo cuerpo redondo, ojos grandes, jopo y patitas. */
export const Bolita: React.FC<{ x: number; y: number; s: number; t: number; color?: string }> = ({ x, y, s, t, color = "#ff2e93" }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.4) * 4}) scale(${s})`}>
    <path d="M -60 -40 L -70 0 M 60 -40 L 70 0" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M -60 -40 L -70 0 M 60 -40 L 70 0" stroke="#2a1f5c" strokeWidth={22} strokeLinecap="round" />
    <ellipse cx={-76} cy={4} rx={38} ry={17} fill="#ffd34d" stroke={INK} strokeWidth={6} />
    <ellipse cx={76} cy={4} rx={38} ry={17} fill="#ffd34d" stroke={INK} strokeWidth={6} />
    <path d="M -170 -250 C -230 -230, -240 -170, -215 -140" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M -170 -250 C -230 -230, -240 -170, -215 -140" stroke={color} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M 170 -250 C 230 -290, 250 -340, 235 -380" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M 170 -250 C 230 -290, 250 -340, 235 -380" stroke={color} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M -180 -260 C -180 -520, 180 -520, 180 -260 C 180 -90, 110 -30, 0 -30 C -110 -30, -180 -90, -180 -260 Z" fill={color} stroke={INK} strokeWidth={8} />
    <path d="M -10 -455 C 0 -530, 60 -545, 80 -500 C 50 -515, 30 -495, 22 -458 Z" fill="#2b1a12" stroke={INK} strokeWidth={6} />
    <ellipse cx={-62} cy={-330} rx={46} ry={56} fill="#fff" stroke={INK} strokeWidth={6} />
    <ellipse cx={62} cy={-330} rx={46} ry={56} fill="#fff" stroke={INK} strokeWidth={6} />
    <circle cx={-56} cy={-322} r={20} fill={INK} />
    <circle cx={68} cy={-322} r={20} fill={INK} />
    <circle cx={-49} cy={-332} r={7} fill="#fff" />
    <circle cx={75} cy={-332} r={7} fill="#fff" />
    <path d="M -50 -240 Q 0 -190 50 -240 Z" fill="#5a1626" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={-120} cy={-255} r={20} fill="#fff" opacity={0.35} />
    <circle cx={120} cy={-255} r={20} fill="#fff" opacity={0.35} />
    <g transform="translate(0 -125)">
      <rect x={-8} y={-38} width={16} height={11} rx={3} fill="#ffd34d" stroke={INK} strokeWidth={4} />
      <circle r={28} fill="#d9e1ea" stroke={INK} strokeWidth={5} />
      <circle r={20} fill="#fff" />
      <line x1={0} y1={0} x2={10} y2={-12} stroke="#e8463c" strokeWidth={4} strokeLinecap="round" />
    </g>
  </g>
);

/** D: "Tic": la cabeza ES un cronómetro (el sello del canal). */
export const Tic: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => {
  const ang = t * 120;
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 2.4) * 4}) scale(${s})`}>
      <path d="M -34 -160 L -40 0 M 34 -160 L 40 0" stroke={INK} strokeWidth={50} strokeLinecap="round" />
      <path d="M -34 -160 L -40 0 M 34 -160 L 40 0" stroke="#1d2b5a" strokeWidth={38} strokeLinecap="round" />
      <ellipse cx={-46} cy={2} rx={36} ry={17} fill="#ff3b3b" stroke={INK} strokeWidth={6} />
      <ellipse cx={46} cy={2} rx={36} ry={17} fill="#ff3b3b" stroke={INK} strokeWidth={6} />
      <path d="M -66 -295 L -140 -200 L -150 -130 M 66 -295 L 150 -360 L 175 -420" stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -66 -295 L -140 -200 L -150 -130 M 66 -295 L 150 -360 L 175 -420" stroke="#3f7bff" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-150} cy={-128} r={20} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle cx={176} cy={-424} r={20} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={-72} y={-320} width={144} height={170} rx={44} fill="#3f7bff" stroke={INK} strokeWidth={7} />
      {/* cabeza cronómetro */}
      <rect x={-26} y={-610} width={52} height={34} rx={8} fill="#ff3b3b" stroke={INK} strokeWidth={6} />
      <rect x={-12} y={-580} width={24} height={20} fill="#c9d1db" stroke={INK} strokeWidth={5} />
      <path d="M 90 -540 l 30 -26 l 14 16 l -30 26 Z" fill="#ff3b3b" stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-440} r={128} fill="#e3e9f0" stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-440} r={104} fill="#fff" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.sin(a) * 88} y1={-440 - Math.cos(a) * 88} x2={Math.sin(a) * 98} y2={-440 - Math.cos(a) * 98} stroke={INK} strokeWidth={4} />;
      })}
      <ellipse cx={-38} cy={-455} rx={24} ry={30} fill="#fff" stroke={INK} strokeWidth={5} />
      <ellipse cx={38} cy={-455} rx={24} ry={30} fill="#fff" stroke={INK} strokeWidth={5} />
      <circle cx={-34} cy={-450} r={11} fill={INK} />
      <circle cx={42} cy={-450} r={11} fill={INK} />
      <path d="M -34 -395 Q 0 -360 34 -395" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <line x1={0} y1={-440} x2={Math.sin((ang * Math.PI) / 180) * 70} y2={-440 - Math.cos((ang * Math.PI) / 180) * 70} stroke="#ff3b3b" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
    </g>
  );
};

/** C: gorra para el humano naranja */
const Gorra: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -122 -470 C -130 -660, 130 -660, 122 -470 Z" fill="#13203f" stroke={INK} strokeWidth={7} />
    <path d="M 60 -478 L 190 -470 Q 200 -455 180 -448 L 60 -452 Z" fill="#13203f" stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={-612} r={12} fill="#ff7a00" stroke={INK} strokeWidth={5} />
    <text x={-10} y={-520} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={48} fill="#ff7a00">?</text>
  </g>
);

export const OpcionesPersonaje: React.FC = () => {
  const W = 1920;
  const H = 1080;
  const cols = [240, 720, 1200, 1680];
  const info = [
    ["A", "Rojo y blanco", "clásico, se ve en todo"],
    ["B", "Bolita fucsia", "lo más simple, tipo mascota"],
    ["C", "Naranja con gorra", "aventurero"],
    ["D", "Cabeza de cronómetro", "el sello del canal hecho personaje"],
  ];
  const t = 1.2;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Space W={W} H={H} t={1} />
        {cols.map((x) => (
          <rect key={x} x={x - 220} y={150} width={440} height={760} rx={30} fill="#ffffff" opacity={0.06} />
        ))}
        <Duran t={t} x={cols[0]} y={820} s={0.78} pal={PALETTES.rojo} expr="happy" pose="wave" />
        <Bolita x={cols[1]} y={820} s={0.82} t={t} />
        <Duran t={t} x={cols[2]} y={820} s={0.78} pal={PALETTES.naranja} expr="smug" pose="point" />
        <Gorra x={cols[2]} y={820} s={0.78} />
        <Tic x={cols[3]} y={820} s={0.78} t={t} />
        {/* versión chiquita, como se ve en una miniatura */}
        {cols.map((x, i) => (
          <g key={`m${i}`}>
            <rect x={x + 90} y={180} width={110} height={130} rx={14} fill="#c4592f" stroke="#fff" strokeWidth={3} />
            {i === 0 && <Duran t={t} x={x + 145} y={300} s={0.17} pal={PALETTES.rojo} expr="scared" pose="arms" />}
            {i === 1 && <Bolita x={x + 145} y={300} s={0.2} t={t} />}
            {i === 2 && (
              <>
                <Duran t={t} x={x + 145} y={300} s={0.17} pal={PALETTES.naranja} expr="scared" pose="arms" />
                <Gorra x={x + 145} y={300} s={0.17} />
              </>
            )}
            {i === 3 && <Tic x={x + 145} y={300} s={0.17} t={t} />}
          </g>
        ))}
        {info.map(([k, a, b], i) => (
          <g key={k}>
            <text x={cols[i]} y={225} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={90} fill="#ffd34d" stroke={INK} strokeWidth={10} paintOrder="stroke" dx={-60}>
              {k}
            </text>
            <text x={cols[i]} y={985} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill="#fff">
              {a}
            </text>
            <text x={cols[i]} y={1035} textAnchor="middle" fontFamily="Fredoka" fontWeight={500} fontSize={30} fill="#c9d1ff">
              {b}
            </text>
          </g>
        ))}
        <text x={W / 2} y={90} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={64} fill="#fff">
          ¿Cuál te gusta para el personaje del canal?
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ personaje detallado */
import { Hero, HERO_PALS } from "./Hero";

export const OpcionesHeroe: React.FC = () => {
  const W = 1920;
  const H = 1080;
  const t = 1.2;
  const vars: [string, string][] = [["rojo", "Rojo explorador"], ["amarillo", "Amarillo peligro"], ["celeste", "Celeste y pelirrojo"]];
  const faces: [string, React.ComponentProps<typeof Hero>][] = [
    ["feliz", { t, x: 0, y: 0, expr: "happy" }],
    ["susto", { t, x: 0, y: 0, expr: "scared" }],
    ["hinchado", { t, x: 0, y: 0, expr: "scared", puff: 1, bubbles: 1 }],
    ["congelado", { t, x: 0, y: 0, expr: "cold", frost: 0.9 }],
    ["quemado", { t, x: 0, y: 0, expr: "pain", burn: 0.9 }],
    ["chau", { t, x: 0, y: 0, expr: "dead" }],
  ];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Space W={W} H={H} t={1} />
        <text x={W / 2} y={80} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={56} fill="#fff">
          Explorador desastre: antiparras, curita y cronómetro gigante
        </text>
        {vars.map(([k, label], i) => {
          const x = 175 + i * 330;
          return (
            <g key={k}>
              <rect x={x - 150} y={120} width={300} height={820} rx={28} fill="#fff" opacity={0.06} />
              <Hero t={t} x={x} y={880} s={0.88} hpal={HERO_PALS[k]} expr={i === 1 ? "smug" : "happy"} pose={i === 0 ? "wave" : i === 1 ? "point" : "watch"} />
              <text x={x} y={1000} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={34} fill="#fff">{`${String.fromCharCode(65 + i)}. ${label}`}</text>
            </g>
          );
        })}
        {faces.map(([label, pr], i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const cx = 1260 + col * 330;
          const cy = 330 + row * 290;
          return (
            <g key={label}>
              <defs>
                <clipPath id={`fc${i}`}>
                  <rect x={cx - 140} y={cy - 170} width={280} height={240} rx={24} />
                </clipPath>
              </defs>
              <rect x={cx - 140} y={cy - 170} width={280} height={240} rx={24} fill="#fff" opacity={0.08} />
              <g clipPath={`url(#fc${i})`}>
                <g transform={`translate(${cx} ${cy + 290}) scale(0.62)`}>
                  <Hero {...pr} hpal={HERO_PALS.rojo} />
                </g>
              </g>
              <text x={cx} y={cy + 108} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={32} fill="#fff">{label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
