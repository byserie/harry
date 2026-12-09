import React from "react";

/**
 * Durán: el personaje fijo del canal "¿Cuánto Durás?".
 * Cartoon plano con contorno: cabeza grande, jopo, remera verde lima, pantalón azul noche
 * y un cronómetro colgado del cuello. Coordenadas locales: los pies en (0,0), mide ~600 de alto.
 */
export type Pose = "idle" | "wave" | "point" | "arms" | "shrug" | "watch" | "flail" | "hug" | "limp";
export type Expr = "neutral" | "happy" | "talk" | "scared" | "shocked" | "pain" | "cold" | "dead" | "dizzy" | "smug";

export type DuranProps = {
  t: number;
  x: number;
  y: number;
  s?: number;
  face?: 1 | -1;
  pose?: Pose;
  expr?: Expr;
  talk?: number;
  puff?: number;
  frost?: number;
  burn?: number;
  squash?: number;
  wind?: number;
  bubbles?: number;
  rot?: number;
  walk?: number;
  ghost?: boolean;
  opacity?: number;
  look?: number;
  pal?: Palette;
  /** Energía de habla promediada (0-1): gestos de brazos y cabeza. */
  act?: number;
  /** Sombra de contacto en el piso. */
  shadow?: boolean;
};

export type Palette = { shirt: string; pants: string; hair: string; stripe?: string; shoes?: string };
export const PALETTES: Record<string, Palette> = {
  rojo: { shirt: "#ff3b3b", pants: "#1f2a52", hair: "#2b1a12", stripe: "#ffffff", shoes: "#ffffff" },
  magenta: { shirt: "#ff2e93", pants: "#2a1f5c", hair: "#2b1a12", stripe: "#ffd34d", shoes: "#ffd34d" },
  naranja: { shirt: "#ff7a00", pants: "#13203f", hair: "#2b1a12", stripe: "#ffffff", shoes: "#ffffff" },
};
export let DEFAULT_PAL: Palette = PALETTES.rojo;

const INK = "#1b1b2f";
const SKIN = "#f6c7a1";

export const mix = (a: string, b: string, k: number) => {
  const p = (h: string) => {
    const x = h.length === 4 ? `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}` : h;
    return [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
  };
  const A = p(a);
  const B = p(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};

const rad = (d: number) => (d * Math.PI) / 180;

// ángulos de brazo [hombro, codo] en grados (0 = colgando, + = hacia afuera/arriba)
const ARMS: Record<Pose, [number, number, number, number]> = {
  idle: [12, 8, 12, 8],
  wave: [12, 8, 150, 30],
  point: [12, 8, 95, 0],
  arms: [150, 20, 150, 20],
  shrug: [60, -80, 60, -80],
  watch: [12, 8, 40, 115],
  flail: [130, 40, 160, -30],
  hug: [35, 95, 35, 95],
  limp: [5, 0, 5, 0],
};

const Arm: React.FC<{ side: 1 | -1; a: number; b: number; skin: string; shirt: string; puff: number }> = ({ side, a, b, skin, shirt, puff }) => {
  const sx = side * (66 + 22 * puff);
  const sy = -300;
  const u = 88;
  const f = 82;
  const a1 = rad(a);
  const ex = sx + side * Math.sin(a1) * u;
  const ey = sy + Math.cos(a1) * u;
  const a2 = rad(a + b);
  const hx = ex + side * Math.sin(a2) * f;
  const hy = ey + Math.cos(a2) * f;
  const mx = sx + side * Math.sin(a1) * 38;
  const my = sy + Math.cos(a1) * 38;
  return (
    <g>
      <path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke={skin} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${sx} ${sy} L${mx} ${my}`} stroke={INK} strokeWidth={52} strokeLinecap="round" />
      <path d={`M${sx} ${sy} L${mx} ${my}`} stroke={shirt} strokeWidth={40} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={20} fill={skin} stroke={INK} strokeWidth={6} />
    </g>
  );
};

const Watch: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => {
  const ang = t * 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-r * 0.25} y={-r * 1.32} width={r * 0.5} height={r * 0.35} rx={4} fill="#e8463c" stroke={INK} strokeWidth={5} />
      <circle r={r} fill="#d9e1ea" stroke={INK} strokeWidth={6} />
      <circle r={r * 0.74} fill="#fff" stroke={INK} strokeWidth={3} />
      <line x1={0} y1={0} x2={Math.sin(rad(ang)) * r * 0.6} y2={-Math.cos(rad(ang)) * r * 0.6} stroke="#e8463c" strokeWidth={4} strokeLinecap="round" />
      <circle r={3.5} fill={INK} />
    </g>
  );
};

const Ghost: React.FC<{ t: number; opacity: number }> = ({ t, opacity }) => {
  const w = Math.sin(t * 5) * 8;
  return (
    <g opacity={opacity}>
      <ellipse cx={0} cy={-588} rx={70} ry={16} fill="none" stroke="#ffd34d" strokeWidth={10} />
      <path
        d={`M -120 -430 C -120 -580, 120 -580, 120 -430 L 105 -220 C 90 -160, 60 ${-150 + w}, 40 -170 C 20 ${-140 - w}, -10 -150, -25 -172 C -45 ${-140 + w}, -80 -150, -100 -200 Z`}
        fill="#f3f6ff"
        stroke="#9fb4d9"
        strokeWidth={7}
      />
      <path d="M-115 -320 C -160 -300, -165 -260, -150 -240" stroke="#9fb4d9" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M-115 -320 C -160 -300, -165 -260, -150 -240" stroke="#f3f6ff" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M115 -320 C 160 -300, 165 -260, 150 -240" stroke="#9fb4d9" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M115 -320 C 160 -300, 165 -260, 150 -240" stroke="#f3f6ff" strokeWidth={12} fill="none" strokeLinecap="round" />
      {/* jopo fantasma */}
      <path d="M -10 -545 C 0 -610, 55 -625, 70 -585 C 42 -598, 25 -578, 18 -548 Z" fill="#dfe7fb" stroke="#9fb4d9" strokeWidth={6} />
      <path d="M -62 -450 q 22 -22 44 0" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M 18 -450 q 22 -22 44 0" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M -26 -395 q 26 24 52 0" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <g transform="translate(70 -425) rotate(-28)">
        <rect x={-28} y={-10} width={56} height={20} rx={9} fill="#f2d2a6" stroke="#9fb4d9" strokeWidth={4} />
        <rect x={-9} y={-7} width={18} height={14} rx={3} fill="#e6b98a" />
      </g>
      <circle cx={-72} cy={-410} r={14} fill="#ffc2cf" opacity={0.7} />
      <circle cx={72} cy={-410} r={14} fill="#ffc2cf" opacity={0.7} />
    </g>
  );
};

export const Duran: React.FC<DuranProps> = (p) => {
  const {
    t, x, y, s = 1, face = 1, pose = "idle", expr = "neutral", talk = 0, puff = 0, frost = 0, burn = 0,
    squash = 0, wind = 0, bubbles = 0, rot = 0, walk = 0, ghost = false, opacity = 1, look = 0, pal = DEFAULT_PAL,
  } = p;
  const SHIRT = pal.shirt;
  const PANTS = pal.pants;
  const HAIR = pal.hair;
  const bob = Math.sin(t * 2.4) * 4 * (1 - squash);
  if (ghost) {
    return (
      <g transform={`translate(${x} ${y + Math.sin(t * 2) * 12}) scale(${s * face} ${s})`}>
        <Ghost t={t} opacity={opacity} />
      </g>
    );
  }
  let skin = mix(SKIN, "#bfe3f5", frost * 0.8);
  skin = mix(skin, "#e8693f", burn * 0.55);
  const shirt = mix(mix(SHIRT, "#c8f0f5", frost * 0.4), "#5d6b2a", burn * 0.5);
  const hair = mix(HAIR, "#cfe9f7", frost * 0.6);
  const sx = 1 + 0.18 * squash + 0.08 * puff;
  const sy = 1 - 0.3 * squash;
  const hr = 115 * (1 + 0.16 * puff);
  const hy = -430;
  const [la, lb, ra, rb] = ARMS[pose];
  const flap = pose === "flail" || wind > 0 ? Math.sin(t * 18) * 14 : pose === "wave" ? Math.sin(t * 10) * 18 : 0;
  const sway = pose === "idle" ? Math.sin(t * 1.7) * 4 : 0;
  const lean = wind * 14 * (1 + 0.2 * Math.sin(t * 9));
  const step = walk ? Math.sin(walk * Math.PI * 2) : 0;
  const blink = (t % 3.7) < 0.12 ? 0.1 : 1;
  const jit = expr === "cold" ? Math.sin(t * 60) * 2.5 : 0;
  const tw = 72 * (1 + 0.38 * puff);
  const lx = look * 7;

  // ojos
  let eyes: React.ReactNode;
  if (expr === "dead") {
    eyes = [-42, 42].map((ex) => (
      <g key={ex} stroke={INK} strokeWidth={9} strokeLinecap="round">
        <line x1={ex - 18} y1={hy - 33} x2={ex + 18} y2={hy + 3} />
        <line x1={ex + 18} y1={hy - 33} x2={ex - 18} y2={hy + 3} />
      </g>
    ));
  } else if (expr === "dizzy") {
    eyes = [-42, 42].map((ex) => (
      <g key={ex} transform={`translate(${ex} ${hy - 15}) rotate(${t * 400})`}>
        <circle r={26} fill="#fff" stroke={INK} strokeWidth={5} />
        <path d="M0 0 m-4 0 a4 4 0 1 1 8 0 a9 9 0 1 1 -18 0 a14 14 0 1 1 28 0" stroke={INK} strokeWidth={4} fill="none" />
      </g>
    ));
  } else {
    const big = expr === "shocked" || expr === "scared" ? 1.15 : 1;
    const pr = expr === "shocked" ? 8 : expr === "scared" ? 9 : 12.5;
    eyes = [-42, 42].map((ex) => (
      <g key={ex} transform={`translate(${ex} ${hy - 15}) scale(1 ${blink})`}>
        <ellipse rx={27 * big} ry={33 * big} fill="#fff" stroke={INK} strokeWidth={5} />
        <circle cx={lx + 3} cy={2} r={pr} fill={INK} />
        <circle cx={lx + 7} cy={-4} r={4} fill="#fff" />
      </g>
    ));
  }
  const browUp = expr === "scared" || expr === "shocked" ? -14 : expr === "pain" ? 6 : 0;
  const browTilt = expr === "scared" || expr === "pain" || expr === "cold" ? 12 : expr === "smug" ? -8 : 0;
  const brows =
    expr === "dead" || expr === "dizzy" ? null : (
      <g stroke={hair} strokeWidth={9} strokeLinecap="round">
        <line x1={-62} y1={hy - 62 + browUp - browTilt * 0.5} x2={-24} y2={hy - 62 + browUp + browTilt * 0.5} />
        <line x1={24} y1={hy - 62 + browUp + browTilt * 0.5} x2={62} y2={hy - 62 + browUp - browTilt * 0.5} />
      </g>
    );

  // boca
  const my = hy + 52;
  let mouth: React.ReactNode;
  const open = Math.max(0, talk);
  if (expr === "dead") {
    mouth = (
      <g>
        <path d={`M -28 ${my} q 28 -10 56 0`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={`M 4 ${my - 3} q 4 30 18 22 q 8 -6 4 -22`} fill="#ff7a8a" stroke={INK} strokeWidth={5} />
      </g>
    );
  } else if (expr === "shocked" || (expr === "scared" && open < 0.3)) {
    mouth = <ellipse cx={0} cy={my + 4} rx={expr === "shocked" ? 20 : 14} ry={expr === "shocked" ? 26 : 12} fill="#5a1626" stroke={INK} strokeWidth={6} />;
  } else if (expr === "pain" || expr === "cold") {
    mouth = (
      <g transform={`translate(${jit} 0)`}>
        <rect x={-34} y={my - 12} width={68} height={26} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
        <line x1={-34} y1={my + 1} x2={34} y2={my + 1} stroke={INK} strokeWidth={4} />
        {[-17, 0, 17].map((v) => (
          <line key={v} x1={v} y1={my - 12} x2={v} y2={my + 14} stroke={INK} strokeWidth={3} />
        ))}
      </g>
    );
  } else if (open > 0.05 || expr === "talk") {
    const o = Math.max(0.15, open);
    mouth = (
      <g>
        <path d={`M -30 ${my - 6} Q 0 ${my + 4 + 34 * o} 30 ${my - 6} Z`} fill="#5a1626" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={0} cy={my + 4 + 18 * o} rx={12} ry={6 * o} fill="#ff7a8a" />
      </g>
    );
  } else if (expr === "happy") {
    mouth = (
      <g>
        <path d={`M -38 ${my - 10} Q 0 ${my + 46} 38 ${my - 10} Z`} fill="#5a1626" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={0} cy={my + 16} rx={14} ry={7} fill="#ff7a8a" />
      </g>
    );
  } else if (expr === "smug") {
    mouth = <path d={`M -26 ${my} q 30 16 52 -8`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
  } else {
    mouth = <path d={`M -26 ${my - 4} q 26 22 52 0`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }

  const legL = `M -32 -160 L ${-38 + step * 26} 0`;
  const legR = `M 32 -160 L ${38 - step * 26} 0`;
  const tuft = wind * 30 + Math.sin(t * (wind ? 20 : 2)) * (wind ? 12 : 3);

  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * face * sx} ${s * sy}) translate(0 ${bob})`}>
      <g transform={`rotate(${lean + sway} 0 -150)`}>
        {/* piernas */}
        {[legL, legR].map((d, i) => (
          <g key={i}>
            <path d={d} stroke={INK} strokeWidth={52} strokeLinecap="round" fill="none" />
            <path d={d} stroke={PANTS} strokeWidth={40} strokeLinecap="round" fill="none" />
          </g>
        ))}
        <ellipse cx={-44 + step * 26} cy={2} rx={36} ry={17} fill={pal.shoes ?? "#fff"} stroke={INK} strokeWidth={6} />
        <ellipse cx={44 - step * 26} cy={2} rx={36} ry={17} fill={pal.shoes ?? "#fff"} stroke={INK} strokeWidth={6} />
        {/* torso */}
        <rect x={-tw} y={-325} width={tw * 2} height={180} rx={44} fill={shirt} stroke={INK} strokeWidth={7} />
        {pal.stripe && <rect x={-tw + 4} y={-262} width={tw * 2 - 8} height={22} fill={pal.stripe} />}
        <rect x={-tw + 6} y={-182} width={tw * 2 - 12} height={30} rx={12} fill={PANTS} />
        <Arm side={-1} a={la + (pose === "flail" ? flap : 0)} b={lb} skin={skin} shirt={shirt} puff={puff} />
        <Arm side={1} a={ra + flap} b={rb} skin={skin} shirt={shirt} puff={puff} />
        {/* cordón + cronómetro */}
        {pose !== "watch" && (
          <>
            <path d="M -26 -318 L -6 -262 M 26 -318 L 6 -262" stroke="#e8463c" strokeWidth={5} />
            <Watch x={0} y={-238} r={26} t={t} />
          </>
        )}
        {/* cabeza */}
        <g transform={`translate(${jit} 0)`}>
          <circle cx={-hr + 4} cy={hy + 4} r={21} fill={skin} stroke={INK} strokeWidth={6} />
          <circle cx={hr - 4} cy={hy + 4} r={21} fill={skin} stroke={INK} strokeWidth={6} />
          <circle cx={0} cy={hy} r={hr} fill={skin} stroke={INK} strokeWidth={7} />
          {/* pelo */}
          <path
            d={`M ${-hr * 0.93} ${hy - 30} C ${-hr * 0.9} ${hy - hr * 1.15}, ${hr * 0.9} ${hy - hr * 1.15}, ${hr * 0.93} ${hy - 30} C ${hr * 0.6} ${hy - 70}, ${-hr * 0.2} ${hy - 95}, ${-hr * 0.93} ${hy - 30} Z`}
            fill={hair}
            stroke={INK}
            strokeWidth={6}
          />
          <path
            d={`M -18 ${hy - hr + 6} C ${-8 + tuft * 0.3} ${hy - hr - 70}, ${50 + tuft} ${hy - hr - 88}, ${70 + tuft} ${hy - hr - 48} C ${42 + tuft * 0.7} ${hy - hr - 62}, 22 ${hy - hr - 40}, 18 ${hy - hr + 8} Z`}
            fill={hair}
            stroke={INK}
            strokeWidth={6}
          />
          {eyes}
          {brows}
          <ellipse cx={0} cy={hy + 18} rx={13} ry={10} fill={mix(skin, "#d4886a", 0.5)} />
          {(puff > 0.05 || expr === "happy" || expr === "smug") && (
            <>
              <circle cx={-72} cy={hy + 28} r={16 + 10 * puff} fill="#ff8d8d" opacity={0.45 + 0.3 * puff} />
              <circle cx={72} cy={hy + 28} r={16 + 10 * puff} fill="#ff8d8d" opacity={0.45 + 0.3 * puff} />
            </>
          )}
          {mouth}
          {/* escarcha */}
          {frost > 0.2 && (
            <g opacity={Math.min(1, (frost - 0.2) * 1.6)} fill="#e9f8ff" stroke="#7fb8d6" strokeWidth={3}>
              {[-70, -35, 0, 35, 70].map((v, i) => (
                <path key={v} d={`M ${v - 12} ${hy - 72 + Math.abs(v) * 0.25} l 12 ${26 + (i % 2) * 14} l 12 ${-26 - (i % 2) * 14} Z`} />
              ))}
              <path d={`M -6 ${hy + 26} l 6 22 l 6 -22 Z`} />
            </g>
          )}
          {burn > 0.3 &&
            [[-50, -40], [40, -10], [10, 60]].map(([a, b], i) => <circle key={i} cx={a} cy={hy + b} r={10} fill="#3a2a22" opacity={(burn - 0.3) * 0.9} />)}
        </g>
        {pose === "watch" && <Watch x={84} y={-300} r={34} t={t} />}
      </g>
      {/* saliva hirviendo */}
      {bubbles > 0.02 &&
        Array.from({ length: 7 }).map((_, i) => {
          const ph = (t * 0.9 + i / 7) % 1;
          return (
            <circle key={i} cx={Math.sin(i * 2.1 + t * 3) * 22 + (i % 2 ? 18 : -14)} cy={my - ph * 140} r={(5 + (i % 3) * 4) * (1 - ph * 0.5)} fill="#e6f7ff" stroke="#7fb8d6" strokeWidth={3} opacity={bubbles * (1 - ph)} />
          );
        })}
      {/* humo */}
      {burn > 0.05 &&
        Array.from({ length: 6 }).map((_, i) => {
          const ph = (t * 0.5 + i / 6) % 1;
          return <circle key={i} cx={Math.sin(i * 1.7 + t) * 50} cy={hy - hr - ph * 260} r={20 + ph * 45} fill="#5b5550" opacity={burn * 0.45 * (1 - ph)} />;
        })}
    </g>
  );
};
