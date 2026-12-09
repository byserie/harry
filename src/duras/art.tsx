import React from "react";
import { random } from "remotion";
import { mix } from "./Duran";

export const INK = "#1b1b2f";

export type PlanetKey = "tierra" | "marte" | "mercurio" | "urano" | "neptuno" | "saturno" | "jupiter" | "venus" | "sol";

export const PL: Record<PlanetKey, { name: string; c: string; d: string; l: string }> = {
  tierra: { name: "TIERRA", c: "#3f8cff", d: "#1d4fa8", l: "#9fd0ff" },
  marte: { name: "MARTE", c: "#e2553b", d: "#8e2a16", l: "#f4a27a" },
  mercurio: { name: "MERCURIO", c: "#a7a9ac", d: "#5e6066", l: "#dcdddf" },
  urano: { name: "URANO", c: "#7fd6e0", d: "#2e8c99", l: "#c9f2f5" },
  neptuno: { name: "NEPTUNO", c: "#4a74f2", d: "#1f2e8c", l: "#a9bdff" },
  saturno: { name: "SATURNO", c: "#e3c27a", d: "#9c7a3a", l: "#f5e3b5" },
  jupiter: { name: "JÚPITER", c: "#d9925b", d: "#8c4a26", l: "#f2d3b0" },
  venus: { name: "VENUS", c: "#f2c14e", d: "#a66a12", l: "#fbe3a0" },
  sol: { name: "SOL", c: "#ffb300", d: "#e05a00", l: "#fff1a8" },
};

/* ------------------------------------------------------------------ planeta en disco */
export const PlanetDisc: React.FC<{ k: PlanetKey; x: number; y: number; r: number; t: number; glow?: number; tilt?: number }> = ({ k, x, y, r, t, glow = 0, tilt = 0 }) => {
  const p = PL[k];
  const id = `cl-${k}-${Math.round(r)}-${Math.round(x)}`;
  const bands: React.ReactNode[] = [];
  if (k === "jupiter" || k === "saturno") {
    const cols = k === "jupiter" ? ["#f2dfc2", "#c98b5a", "#e8c9a0", "#a0522d", "#f0d8b4", "#b8703f"] : ["#f5e3b5", "#d8b46a", "#efd8a0", "#c49a52", "#f2deb0"];
    for (let i = 0; i < 9; i++) {
      bands.push(<rect key={i} x={-r} y={-r + (i * 2 * r) / 9} width={2 * r} height={(2 * r) / 9 + 1} fill={cols[i % cols.length]} />);
    }
    if (k === "jupiter") {
      const sx = ((t * 0.04 * r) % (2 * r)) - r * 0.4;
      bands.push(<ellipse key="spot" cx={sx} cy={r * 0.32} rx={r * 0.26} ry={r * 0.15} fill="#c4462b" stroke="#8c2a17" strokeWidth={r * 0.02} />);
    }
  } else if (k === "tierra") {
    bands.push(<path key="a" d={`M ${-r * 0.6} ${-r * 0.3} q ${r * 0.3} ${-r * 0.4} ${r * 0.6} ${-r * 0.1} q ${r * 0.1} ${r * 0.4} ${-r * 0.3} ${r * 0.5} q ${-r * 0.4} ${-r * 0.1} ${-r * 0.3} ${-r * 0.4} Z`} fill="#5bc06a" />);
    bands.push(<path key="b" d={`M ${r * 0.2} ${r * 0.2} q ${r * 0.4} ${-r * 0.1} ${r * 0.5} ${r * 0.3} q ${-r * 0.2} ${r * 0.4} ${-r * 0.5} ${r * 0.2} Z`} fill="#5bc06a" />);
  } else if (k === "marte" || k === "mercurio") {
    const n = k === "mercurio" ? 9 : 6;
    for (let i = 0; i < n; i++) {
      const cx = (random(`${k}x${i}`) - 0.5) * 1.5 * r;
      const cy = (random(`${k}y${i}`) - 0.5) * 1.5 * r;
      bands.push(<circle key={i} cx={cx} cy={cy} r={r * (0.08 + random(`${k}r${i}`) * 0.12)} fill={p.d} opacity={0.45} />);
    }
    if (k === "marte") bands.push(<ellipse key="cap" cx={0} cy={-r * 0.92} rx={r * 0.4} ry={r * 0.14} fill="#fff" opacity={0.9} />);
  } else if (k === "venus") {
    for (let i = 0; i < 5; i++) {
      bands.push(<path key={i} d={`M ${-r} ${-r * 0.6 + i * r * 0.32} q ${r * 0.5} ${r * 0.15} ${r} 0 t ${r} 0`} stroke="#fff5cf" strokeWidth={r * 0.08} fill="none" opacity={0.5} />);
    }
  } else if (k === "urano" || k === "neptuno") {
    bands.push(<rect key="b1" x={-r} y={-r * 0.25} width={2 * r} height={r * 0.12} fill={p.l} opacity={0.5} />);
    if (k === "neptuno") bands.push(<ellipse key="spot" cx={-r * 0.3} cy={r * 0.25} rx={r * 0.18} ry={r * 0.1} fill={p.d} />);
  } else if (k === "sol") {
    for (let i = 0; i < 12; i++) {
      bands.push(<circle key={i} cx={(random(`s${i}`) - 0.5) * 1.6 * r} cy={(random(`t${i}`) - 0.5) * 1.6 * r} r={r * 0.12} fill="#ffd54a" opacity={0.6} />);
    }
  }
  const ring = k === "saturno" || k === "urano";
  const ringTilt = k === "urano" ? 80 : -14;
  const Ring = ({ front }: { front: boolean }) =>
    ring ? (
      <g transform={`rotate(${ringTilt + tilt})`}>
        <path
          d={front ? `M ${-r * 2} 0 A ${r * 2} ${r * 0.5} 0 0 0 ${r * 2} 0` : `M ${-r * 2} 0 A ${r * 2} ${r * 0.5} 0 0 1 ${r * 2} 0`}
          stroke={k === "urano" ? "#d7f4f7" : "#e9d39a"}
          strokeWidth={k === "urano" ? r * 0.06 : r * 0.26}
          fill="none"
          opacity={k === "urano" ? 0.7 : 0.95}
        />
      </g>
    ) : null;
  return (
    <g transform={`translate(${x} ${y})`}>
      {glow > 0 && <circle r={r * 1.35} fill={p.c} opacity={0.25 * glow} />}
      {k === "sol" && <circle r={r * 1.25} fill="#ffcf40" opacity={0.35} />}
      <Ring front={false} />
      <defs>
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
      </defs>
      <g transform={`rotate(${tilt})`}>
        <circle r={r} fill={p.c} />
        <g clipPath={`url(#${id})`}>
          {bands}
          <circle cx={r * 0.35} cy={r * 0.3} r={r * 1.05} fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth={r * 0.5} />
          <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.3} fill="#fff" opacity={0.18} />
        </g>
        <circle r={r} fill="none" stroke={INK} strokeWidth={Math.max(3, r * 0.04)} />
      </g>
      <Ring front />
    </g>
  );
};

/* ------------------------------------------------------------------ ayudas de fondo */
/** Línea de cerros periódica (período W) para poder desplazarla sin cortes. */
const ridge = (seed: string, W: number, H: number, base: number, amp: number, n: number, jag = false) => {
  let d = `M ${-W} ${H} L ${-W} ${base}`;
  for (let i = -n; i <= 2 * n; i++) {
    const x = (i / n) * W;
    const j = ((i % n) + n) % n;
    const yy = base - amp * (0.25 + 0.75 * random(`${seed}${j}`));
    d += jag ? ` L ${x} ${yy}` : ` Q ${x - W / (2 * n)} ${yy - amp * 0.35} ${x} ${yy}`;
  }
  return d + ` L ${2 * W} ${H} Z`;
};

/** Roca con sombra a la derecha y luz arriba a la izquierda. */
const RockShape: React.FC<{ seed: string; x: number; y: number; r: number; col: string; ink?: number }> = ({ seed, x, y, r, col, ink = 1 }) => {
  const pts: [number, number][] = [];
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = Math.PI + (i / (n - 1)) * Math.PI;
    const rr = r * (0.7 + 0.45 * random(`${seed}p${i}`));
    pts.push([x + Math.cos(a) * rr * 1.3, y + Math.sin(a) * rr * 0.9]);
  }
  const d = `M ${x - r * 1.35} ${y} ` + pts.map(([a, b]) => `L ${a} ${b}`).join(" ") + ` L ${x + r * 1.35} ${y} Z`;
  const half = pts.slice(Math.floor(n / 2));
  const ds = `M ${x + r * 0.1} ${y} L ${x + r * 0.1} ${half[0][1] * 0.5 + y * 0.5} ` + half.map(([a, b]) => `L ${a} ${b}`).join(" ") + ` L ${x + r * 1.35} ${y} Z`;
  return (
    <g>
      <ellipse cx={x + r * 0.3} cy={y + 2} rx={r * 1.7} ry={r * 0.22} fill="#000" opacity={0.18} />
      <path d={d} fill={col} stroke={INK} strokeWidth={Math.max(2, r * 0.07) * ink} strokeLinejoin="round" />
      <path d={ds} fill={mix(col, "#000000", 0.28)} />
      <path d={`M ${pts[1][0] + r * 0.1} ${pts[1][1] + r * 0.12} Q ${pts[3][0]} ${pts[3][1] + r * 0.05} ${pts[4][0]} ${pts[4][1] + r * 0.15}`} stroke={mix(col, "#ffffff", 0.35)} strokeWidth={Math.max(2, r * 0.08)} fill="none" strokeLinecap="round" />
      <path d={`M ${x - r * 0.4} ${y - r * 0.3} l ${r * 0.25} ${r * 0.2}`} stroke={mix(col, "#000000", 0.4)} strokeWidth={Math.max(1.5, r * 0.04)} strokeLinecap="round" />
    </g>
  );
};

const Crater: React.FC<{ x: number; y: number; r: number; col: string }> = ({ x, y, r, col }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r * 1.12} ry={r * 0.4} fill={mix(col, "#ffffff", 0.18)} />
    <ellipse cx={x} cy={y + r * 0.03} rx={r} ry={r * 0.32} fill={mix(col, "#000000", 0.3)} />
    <ellipse cx={x + r * 0.12} cy={y + r * 0.08} rx={r * 0.8} ry={r * 0.22} fill={mix(col, "#000000", 0.12)} />
    <path d={`M ${x - r} ${y} A ${r} ${r * 0.32} 0 0 0 ${x + r} ${y}`} stroke={mix(col, "#ffffff", 0.3)} strokeWidth={Math.max(2, r * 0.06)} fill="none" />
  </g>
);

const Cloud: React.FC<{ x: number; y: number; s: number; col?: string }> = ({ x, y, s, col = "#ffffff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 20 Q -120 -20 -70 -22 Q -60 -70 -10 -60 Q 20 -95 60 -60 Q 110 -66 108 -20 Q 140 0 110 22 Z" fill={col} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={0.95} />
    <path d="M -100 18 Q -40 30 110 18 Q 90 4 40 10 Q -20 0 -100 18 Z" fill={mix(col, "#7fa6d6", 0.35)} />
    <path d="M -60 -28 Q -40 -50 -14 -46" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** Partículas que flotan (polvo, brasas, polen). */
const Motes: React.FC<{ W: number; H: number; t: number; n: number; col: string; seed: string; vx?: number; vy?: number; r?: number; y0?: number; op?: number }> = ({ W, H, t, n, col, seed, vx = 30, vy = 0, r = 3, y0 = 0, op = 0.6 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const sp = 0.5 + random(`${seed}v${i}`);
      const x = (((random(`${seed}x${i}`) * W + t * vx * sp) % W) + W) % W;
      const yb = y0 + random(`${seed}y${i}`) * (H - y0);
      const y = (((yb + t * vy * sp + Math.sin(t * 1.3 + i) * 12 - y0) % (H - y0)) + (H - y0)) % (H - y0) + y0;
      const tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 2.1);
      return <circle key={i} cx={x} cy={y} r={r * (0.5 + random(`${seed}r${i}`))} fill={col} opacity={op * (0.4 + 0.6 * tw)} />;
    })}
  </g>
);

/* ------------------------------------------------------------------ cielo estrellado */
export const Stars: React.FC<{ W: number; H: number; t: number; n?: number; drift?: number; color?: string }> = ({ W, H, t, n = 140, drift = 0, color = "#fff" }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (random(`sx${i}`) * W - t * drift * (0.3 + random(`sd${i}`))) % W;
      const y = random(`sy${i}`) * H;
      const tw = 0.5 + 0.5 * Math.sin(t * (1 + random(`st${i}`) * 3) + i);
      const big = i % 23 === 0;
      const xx = x < 0 ? x + W : x;
      if (big) {
        const L = 10 + 8 * tw;
        return (
          <g key={i} opacity={0.6 + 0.4 * tw}>
            <circle cx={xx} cy={y} r={7} fill={color} opacity={0.25} />
            <path d={`M ${xx - L} ${y} L ${xx + L} ${y} M ${xx} ${y - L} L ${xx} ${y + L}`} stroke={color} strokeWidth={2} strokeLinecap="round" />
            <circle cx={xx} cy={y} r={2.6} fill={color} />
          </g>
        );
      }
      return <circle key={i} cx={xx} cy={y} r={0.8 + random(`sr${i}`) * 2.4} fill={color} opacity={0.3 + 0.6 * tw} />;
    })}
  </g>
);

export const Space: React.FC<{ W: number; H: number; t: number; tint?: string; drift?: number }> = ({ W, H, t, tint = "#1a1f4a", drift = 0 }) => {
  const gid = `spaceg${tint.slice(1)}`;
  const shoot = (t % 7.3) / 7.3;
  const sx0 = W * (0.2 + 0.6 * random(`sh${Math.floor(t / 7.3)}`));
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070a1c" />
          <stop offset="1" stopColor={tint} />
        </linearGradient>
        <radialGradient id="neb1">
          <stop offset="0" stopColor="#8a4dff" stopOpacity={0.35} />
          <stop offset="1" stopColor="#8a4dff" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="neb2">
          <stop offset="0" stopColor="#2fd5c8" stopOpacity={0.22} />
          <stop offset="1" stopColor="#2fd5c8" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="neb3">
          <stop offset="0" stopColor="#ff5f9e" stopOpacity={0.18} />
          <stop offset="1" stopColor="#ff5f9e" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid})`} />
      <ellipse cx={W * 0.22 - t * drift * 0.05} cy={H * 0.3} rx={W * 0.35} ry={H * 0.3} fill="url(#neb1)" />
      <ellipse cx={W * 0.8 - t * drift * 0.05} cy={H * 0.7} rx={W * 0.32} ry={H * 0.34} fill="url(#neb2)" />
      <ellipse cx={W * 0.6 - t * drift * 0.05} cy={H * 0.15} rx={W * 0.25} ry={H * 0.18} fill="url(#neb3)" />
      {/* galaxia lejana */}
      <g transform={`translate(${W * 0.12} ${H * 0.82}) rotate(-25)`} opacity={0.5}>
        <ellipse rx={60} ry={16} fill="#cdbaff" opacity={0.25} />
        <ellipse rx={30} ry={8} fill="#efe6ff" opacity={0.5} />
        <circle r={5} fill="#fff" />
      </g>
      <Stars W={W} H={H} t={t} drift={drift} n={170} />
      {shoot < 0.12 && (
        <line x1={sx0 + shoot * 2400} y1={H * 0.12 + shoot * 900} x2={sx0 + shoot * 2400 - 160} y2={H * 0.12 + shoot * 900 - 60} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={1 - shoot / 0.12} />
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ cohete */
export const Rocket: React.FC<{ x: number; y: number; s?: number; t: number; fire?: number; rot?: number; door?: number; pilot?: boolean }> = ({ x, y, s = 1, t, fire = 0, rot = 0, door = 0, pilot = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {fire > 0 && (
      <g opacity={fire}>
        <path d={`M -48 0 Q 0 ${220 + Math.sin(t * 33) * 30} 48 0 Z`} fill="#ff5a1f" opacity={0.5} />
        <path d={`M -40 0 Q 0 ${170 + Math.sin(t * 40) * 25} 40 0 Z`} fill="#ff8a1f" />
        <path d={`M -22 0 Q 0 ${110 + Math.sin(t * 50) * 18} 22 0 Z`} fill="#ffe14a" />
        <path d={`M -10 0 Q 0 ${60 + Math.sin(t * 60) * 10} 10 0 Z`} fill="#fff" />
        {[0, 1, 2, 3, 4].map((i) => {
          const ph = (t * 2.2 + i / 5) % 1;
          return <circle key={i} cx={Math.sin(i * 2.3 + t * 5) * 30 * ph} cy={60 + ph * 220} r={14 + ph * 40} fill="#d8d2cc" opacity={0.5 * (1 - ph)} />;
        })}
      </g>
    )}
    <path d="M -60 -80 L -110 10 L -55 -10 Z" fill="#e8463c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 60 -80 L 110 10 L 55 -10 Z" fill="#e8463c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 62 -70 L 100 0 L 58 -12 Z" fill="#b8302a" />
    <path d="M -62 0 L -62 -230 Q 0 -400 62 -230 L 62 0 Z" fill="#f4f6fb" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 22 -330 Q 58 -280 58 -230 L 58 -4 L 30 -4 L 30 -230 Q 30 -290 22 -330 Z" fill="#d5dae6" />
    <path d="M -46 -250 Q -44 -300 -24 -336" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
    {/* paneles y remaches */}
    <path d="M -60 -150 L 60 -150 M -62 -60 L 62 -60" stroke="#aab2c4" strokeWidth={4} />
    {[-50, -30, 30, 50].map((v) => (
      <g key={v}>
        <circle cx={v} cy={-160} r={3} fill="#aab2c4" />
        <circle cx={v} cy={-50} r={3} fill="#aab2c4" />
      </g>
    ))}
    <path d="M -38 -330 Q 0 -400 38 -330 Z" fill="#e8463c" stroke={INK} strokeWidth={6} />
    <path d="M 10 -380 Q 26 -362 34 -334 L 18 -334 Q 16 -356 10 -380 Z" fill="#b8302a" />
    <rect x={-48} y={-12} width={96} height={18} rx={6} fill="#9aa3b5" stroke={INK} strokeWidth={6} />
    <path d="M -34 6 L -40 22 L 40 22 L 34 6 Z" fill="#6b7385" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={0} cy={-205} r={44} fill="#c9ced8" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-205} r={36} fill="#8fd3ff" stroke={INK} strokeWidth={5} />
    {pilot && (
      <g>
        <circle cx={0} cy={-200} r={22} fill="#f3c19b" stroke={INK} strokeWidth={4} />
        <path d="M -21 -208 C -22 -232, 18 -234, 21 -208 L 12 -214 L 4 -206 L -6 -214 Z" fill="#3a2416" />
        <circle cx={-7} cy={-200} r={3.5} fill={INK} />
        <circle cx={7} cy={-200} r={3.5} fill={INK} />
        <path d="M -6 -190 q 6 5 12 0" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      </g>
    )}
    <path d="M -22 -228 Q -10 -238 4 -236" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />
    <rect x={-34} y={-130} width={68} height={100} rx={8} fill={door > 0 ? "#2b2f45" : "#dfe4ee"} stroke={INK} strokeWidth={6} />
    {door > 0 && <rect x={-34} y={-130} width={68 * (1 - door)} height={100} rx={8} fill="#dfe4ee" stroke={INK} strokeWidth={6} />}
    <circle cx={22} cy={-80} r={4} fill="#9aa3b5" opacity={door > 0 ? 0 : 1} />
    <text x={0} y={-58} fontSize={30} fontWeight={700} textAnchor="middle" fill="#e8463c" fontFamily="Fredoka" opacity={door > 0 ? 1 - door : 1}>B</text>
  </g>
);

/* ------------------------------------------------------------------ superficies */
type Surface = { skyA: string; skyB: string; skyC?: string; ground: string; groundB: string; rock: string; hill: string; far: string; sun?: { r: number; c: string; x: number; y: number }; stars?: boolean; haze?: string; dust?: string };

export const SURF: Record<string, Surface> = {
  marte: { skyA: "#c98a5e", skyB: "#e8b385", skyC: "#f6d3a8", ground: "#c4592f", groundB: "#9a3b1c", rock: "#8a3519", hill: "#b04d29", far: "#d08a64", sun: { r: 26, c: "#fff6e0", x: 0.8, y: 0.2 }, dust: "#f2b07a" },
  marteAzul: { skyA: "#2a1f33", skyB: "#5a6aa0", skyC: "#a9c4ee", ground: "#7a3a22", groundB: "#4e2212", rock: "#4a1d0e", hill: "#6a301a", far: "#5a4a6a", sun: { r: 22, c: "#e6f2ff", x: 0.5, y: 0.66 }, dust: "#c9b0c0" },
  mercurioDia: { skyA: "#05060d", skyB: "#0c0e1e", skyC: "#1a1c32", ground: "#9b9894", groundB: "#6e6b67", rock: "#6a6763", hill: "#85827e", far: "#5c5a58", sun: { r: 120, c: "#fff8d6", x: 0.82, y: 0.2 }, stars: true },
  mercurioNoche: { skyA: "#02030a", skyB: "#070a18", skyC: "#0f1328", ground: "#3d4150", groundB: "#262935", rock: "#2a2d38", hill: "#30333f", far: "#22252f", stars: true },
  venus: { skyA: "#9a5a16", skyB: "#d8902e", skyC: "#f5c25a", ground: "#7a4318", groundB: "#55290c", rock: "#5a2c0e", hill: "#6e3a14", far: "#a8682a", haze: "#f6c25a", dust: "#ffcf6a" },
  atardecer: { skyA: "#5a3a8a", skyB: "#ff8a5a", skyC: "#ffd27a", ground: "#5a8a3a", groundB: "#3f6a2a", rock: "#6a5a5a", hill: "#7a6a8a", far: "#b07a8a", sun: { r: 70, c: "#ffe9a8", x: 0.7, y: 0.6 }, dust: "#ffe0a0" },
  tierra: { skyA: "#4aa6ff", skyB: "#8fd0ff", skyC: "#d8f2ff", ground: "#5cbf5a", groundB: "#3f9a45", rock: "#8a8f96", hill: "#7ccf6e", far: "#9cc9d8", sun: { r: 50, c: "#fff4a3", x: 0.15, y: 0.18 } },
};

export const SurfaceBG: React.FC<{ W: number; H: number; t: number; k: keyof typeof SURF; horizon?: number; pan?: number }> = ({ W, H, t, k, horizon = 0.72, pan }) => {
  const s = SURF[k];
  const hy = H * horizon;
  const gid = `sky-${k}`;
  const ggid = `gnd-${k}`;
  const P = pan ?? t * 14; // la cámara se desliza despacio: paralaje entre capas
  const off = (par: number) => -((P * par) % W);
  const venus = k === "venus";
  const merc = k.startsWith("mercurio");
  const earth = k === "tierra";
  const mars = k.startsWith("marte");
  const gTop = hy + H * 0.05;
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.skyA} />
          <stop offset="0.65" stopColor={s.skyB} />
          <stop offset="1" stopColor={s.skyC ?? s.skyB} />
        </linearGradient>
        <linearGradient id={ggid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix(s.ground, s.skyC ?? s.skyB, 0.25)} />
          <stop offset="0.35" stopColor={s.ground} />
          <stop offset="1" stopColor={mix(s.ground, "#000000", 0.28)} />
        </linearGradient>
        <radialGradient id={`sun-${k}`}>
          <stop offset="0" stopColor={s.sun?.c ?? "#fff"} stopOpacity={0.55} />
          <stop offset="1" stopColor={s.sun?.c ?? "#fff"} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid})`} />
      {s.stars && <Stars W={W} H={hy} t={t} n={110} />}
      {s.sun && (
        <g>
          <circle cx={s.sun.x * W} cy={s.sun.y * H} r={s.sun.r * 5} fill={`url(#sun-${k})`} />
          <g transform={`translate(${s.sun.x * W} ${s.sun.y * H}) rotate(${t * 4})`} opacity={merc ? 0.35 : 0.22}>
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d={`M 0 0 L ${s.sun!.r * 4.5} ${-s.sun!.r * 0.35} L ${s.sun!.r * 4.5} ${s.sun!.r * 0.35} Z`} fill={s.sun!.c} transform={`rotate(${i * 30})`} />
            ))}
          </g>
          <circle cx={s.sun.x * W} cy={s.sun.y * H} r={s.sun.r * 1.4} fill={s.sun.c} opacity={0.35} />
          <circle cx={s.sun.x * W} cy={s.sun.y * H} r={s.sun.r} fill={s.sun.c} />
        </g>
      )}
      {/* Tierra: nubes que pasan y pájaros */}
      {earth &&
        [0, 1, 2, 3].map((i) => {
          const cx = ((random(`cl${i}`) * W * 1.4 + t * (12 + i * 6)) % (W * 1.4)) - W * 0.2;
          return <Cloud key={i} x={cx} y={H * (0.1 + 0.12 * random(`cy${i}`))} s={0.6 + 0.5 * random(`cs${i}`)} />;
        })}
      {earth &&
        [0, 1, 2].map((i) => {
          const bx = ((W * 0.3 + t * 70 + i * 50) % (W + 200)) - 100;
          const by = H * 0.22 + i * 18 + Math.sin(t * 2 + i) * 8;
          const fl = Math.sin(t * 12 + i) * 8;
          return <path key={i} d={`M ${bx - 14} ${by - fl} Q ${bx - 6} ${by - 6} ${bx} ${by} Q ${bx + 6} ${by - 6} ${bx + 14} ${by - fl}`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
        })}
      {/* Venus: techo de nubes ácidas */}
      {venus &&
        [0, 1, 2].map((i) => {
          const base = H * (0.08 + i * 0.06);
          let d = `M ${-W} 0 L ${2 * W} 0 L ${2 * W} ${base}`;
          for (let j = 0; j < 24; j++) {
            const x1 = 2 * W - ((j + 0.5) * 3 * W) / 24;
            const x2 = 2 * W - ((j + 1) * 3 * W) / 24;
            d += ` Q ${x1} ${base + 26 + 22 * random(`vq${i}${j % 8}`)} ${x2} ${base}`;
          }
          return <path key={i} d={d + " Z"} fill={mix("#e8a33c", "#fff2c0", 0.2 + i * 0.15)} stroke={mix("#9a5a16", "#000000", 0.1)} strokeWidth={3} opacity={0.6} transform={`translate(${-((t * (10 + i * 8)) % W)} 0)`} />;
        })}
      {k === "marteAzul" && <ellipse cx={W * 0.5} cy={H * 0.66} rx={W * 0.32} ry={H * 0.22} fill="#a9c8f2" opacity={0.35} />}
      {/* cordillera lejana */}
      <g transform={`translate(${off(0.08)} 0)`}>
        <path d={ridge(`${k}far`, W, H, hy - H * 0.04, H * (merc ? 0.07 : 0.14), merc ? 9 : 6, !earth)} fill={mix(s.far, s.skyC ?? s.skyB, 0.35)} />
        {earth &&
          Array.from({ length: 6 }).map((_, i) => {
            const x = (i / 6) * W;
            const yy = hy - H * 0.04 - H * 0.14 * (0.25 + 0.75 * random(`${k}far${i}`));
            return [0, 1, 2].map((r) => <path key={`${i}${r}`} d={`M ${x + (r - 1) * W - 40} ${yy + 34} L ${x + (r - 1) * W} ${yy} L ${x + (r - 1) * W + 40} ${yy + 34} L ${x + (r - 1) * W + 18} ${yy + 26} L ${x + (r - 1) * W} ${yy + 38} L ${x + (r - 1) * W - 16} ${yy + 26} Z`} fill="#fff" opacity={0.9} />);
          })}
      </g>
      {/* Marte: Monte Olimpo en el horizonte; Venus: volcanes humeantes */}
      {mars && (
        <g transform={`translate(${off(0.1) + W * 0.62} ${hy - H * 0.02})`} opacity={0.9}>
          <path d={`M ${-W * 0.3} 0 Q ${-W * 0.12} ${-H * 0.09} ${-W * 0.04} ${-H * 0.1} L ${W * 0.04} ${-H * 0.1} Q ${W * 0.12} ${-H * 0.09} ${W * 0.3} 0 Z`} fill={mix(s.far, "#000000", 0.08)} />
          <path d={`M ${-W * 0.05} ${-H * 0.1} q ${W * 0.05} ${H * 0.012} ${W * 0.1} 0`} stroke={mix(s.far, "#000000", 0.25)} strokeWidth={4} fill="none" />
        </g>
      )}
      {venus &&
        [0.25, 0.7].map((vx, i) => {
          const x = vx * W + off(0.12) + (i ? 0 : W);
          const xx = ((x % W) + W) % W;
          const h = H * (0.13 + i * 0.04);
          return (
            <g key={i} transform={`translate(${xx} ${hy})`}>
              <path d={`M ${-h * 1.5} 0 L ${-h * 0.2} ${-h} L ${h * 0.2} ${-h} L ${h * 1.5} 0 Z`} fill={mix(s.far, "#000000", 0.2)} />
              <path d={`M ${-h * 0.2} ${-h} L ${-h * 0.1} ${-h * 0.6} L 0 ${-h * 0.85} L ${h * 0.12} ${-h * 0.5} L ${h * 0.2} ${-h} Z`} fill="#ff6a1a" opacity={0.6 + 0.3 * Math.sin(t * 3 + i)} />
              {[0, 1, 2, 3].map((j) => {
                const ph = (t * 0.35 + j / 4 + i * 0.3) % 1;
                return <circle key={j} cx={Math.sin(j * 2 + t) * 20 + ph * 60} cy={-h - ph * H * 0.25} r={h * (0.15 + ph * 0.35)} fill="#5a3a20" opacity={0.5 * (1 - ph)} />;
              })}
            </g>
          );
        })}
      {/* cerros medios con borde iluminado */}
      <g transform={`translate(${off(0.25)} 0)`}>
        <path d={ridge(`${k}a`, W, H, hy, H * 0.07, 7)} fill={mix(s.hill, s.skyB, 0.3)} stroke={mix(s.hill, "#000000", 0.25)} strokeWidth={3} />
        {earth &&
          Array.from({ length: 10 }).map((_, i) => {
            const x = random(`tr${i}`) * W;
            const yy = hy - H * 0.035 + random(`ty${i}`) * H * 0.03;
            return [0, 1].map((r) => (
              <g key={`${i}${r}`} transform={`translate(${x + r * W - (x > W / 2 ? W : 0)} ${yy})`}>
                <rect x={-3} y={0} width={6} height={18} fill="#6b4a2b" />
                <circle cx={0} cy={-6} r={16} fill="#3f9a45" stroke={INK} strokeWidth={3} />
                <circle cx={-5} cy={-11} r={6} fill="#6ccf6a" />
              </g>
            ));
          })}
      </g>
      {/* Marte: rover diminuto a lo lejos */}
      {k === "marte" && (
        <g transform={`translate(${((W * 0.15 + t * 9) % (W * 1.2)) - W * 0.1 + off(0.25) * 0} ${hy + H * 0.012})`}>
          <rect x={-16} y={-14} width={32} height={10} rx={2} fill="#e8e3da" stroke={INK} strokeWidth={2} />
          <rect x={-4} y={-28} width={3} height={14} fill={INK} />
          <rect x={-10} y={-32} width={14} height={6} rx={2} fill="#e8e3da" stroke={INK} strokeWidth={2} />
          {[-12, 0, 12].map((v) => <circle key={v} cx={v} cy={-2} r={4.5} fill="#3a3a3a" />)}
        </g>
      )}
      <g transform={`translate(${off(0.45)} 0)`}>
        <path d={ridge(`${k}b`, W, H, gTop, H * 0.035, 9)} fill={s.hill} stroke={mix(s.hill, "#000000", 0.3)} strokeWidth={4} />
        <path d={ridge(`${k}b`, W, H, gTop, H * 0.035, 9)} fill="none" stroke={mix(s.hill, "#ffffff", 0.25)} strokeWidth={3} transform="translate(0 5)" opacity={0.6} />
      </g>
      {/* piso */}
      <path d={`M 0 ${gTop + H * 0.02} Q ${W / 2} ${gTop - H * 0.01} ${W} ${gTop + H * 0.02} L ${W} ${H} L 0 ${H} Z`} fill={`url(#${ggid})`} />
      <g transform={`translate(${off(0.8)} 0)`}>
        {/* textura: cráteres, piedritas, grietas */}
        {[0, 1].map((r) =>
          Array.from({ length: merc ? 9 : mars ? 5 : 3 }).map((_, i) => {
            const y = gTop + H * 0.05 + random(`${k}cy${i}`) * (H - gTop - H * 0.08);
            const persp = 0.5 + (y - gTop) / (H - gTop);
            return <Crater key={`c${r}${i}`} x={random(`${k}cx${i}`) * W + r * W} y={y} r={(30 + random(`${k}cr${i}`) * 60) * persp} col={s.ground} />;
          }),
        )}
        {[0, 1].map((r) =>
          Array.from({ length: 40 }).map((_, i) => {
            const y = gTop + H * 0.03 + random(`${k}py${i}`) * (H - gTop);
            const persp = 0.5 + (y - gTop) / (H - gTop);
            const x = random(`${k}px${i}`) * W + r * W;
            const rr = (3 + random(`${k}pr${i}`) * 6) * persp;
            return (
              <g key={`p${r}${i}`}>
                <ellipse cx={x} cy={y} rx={rr * 1.4} ry={rr * 0.8} fill={i % 2 ? s.groundB : mix(s.ground, "#000000", 0.2)} />
                <ellipse cx={x - rr * 0.3} cy={y - rr * 0.3} rx={rr * 0.5} ry={rr * 0.25} fill={mix(s.ground, "#ffffff", 0.35)} opacity={0.7} />
              </g>
            );
          }),
        )}
        {(venus || merc || mars) &&
          [0, 1].map((r) =>
            Array.from({ length: venus ? 9 : 4 }).map((_, i) => {
              const x0 = random(`${k}gx${i}`) * W + r * W;
              const y0 = gTop + H * 0.06 + random(`${k}gy${i}`) * H * 0.25;
              const glow = venus ? 0.55 + 0.35 * Math.sin(t * 2.5 + i) : 0;
              const d = `M ${x0} ${y0} l ${30 + random(`${k}g1${i}`) * 50} ${18} l ${-10} ${28} l ${40} ${16} m ${-40} ${-16} l ${-30} ${20}`;
              return (
                <g key={`g${r}${i}`}>
                  {venus && <path d={d} stroke="#ffb02e" strokeWidth={12} fill="none" opacity={glow * 0.35} strokeLinecap="round" strokeLinejoin="round" />}
                  <path d={d} stroke={venus ? "#ff7a1a" : mix(s.ground, "#000000", 0.4)} strokeWidth={venus ? 4.5 : 3} fill="none" opacity={venus ? glow + 0.2 : 0.7} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              );
            }),
          )}
        {earth &&
          [0, 1].map((r) =>
            Array.from({ length: 26 }).map((_, i) => {
              const x = random(`gr${i}`) * W + r * W;
              const y = gTop + H * 0.04 + random(`gry${i}`) * (H - gTop);
              const sw = Math.sin(t * 2 + i) * 3;
              return (
                <g key={`gr${r}${i}`}>
                  <path d={`M ${x - 8} ${y} q ${-2 + sw} -14 ${-6 + sw} -22 M ${x} ${y} q ${sw} -16 ${sw} -28 M ${x + 8} ${y} q ${2 + sw} -14 ${6 + sw} -22`} stroke="#2f7f38" strokeWidth={4} fill="none" strokeLinecap="round" />
                  {i % 4 === 0 && <circle cx={x + 14} cy={y - 10} r={5} fill={i % 8 ? "#ffd34d" : "#ff6b9a"} stroke={INK} strokeWidth={2} />}
                </g>
              );
            }),
          )}
        {/* rocas grandes con volumen */}
        {[0, 1].map((r) =>
          Array.from({ length: 6 }).map((_, i) => {
            const y = gTop + H * 0.06 + random(`${k}ry${i}`) * (H - gTop - H * 0.1);
            const persp = 0.55 + (y - gTop) / (H - gTop);
            return <RockShape key={`r${r}${i}`} seed={`${k}rk${i}`} x={random(`${k}rx${i}`) * W + r * W} y={y} r={(16 + random(`${k}rr${i}`) * 28) * persp} col={i % 3 ? s.rock : s.groundB} />;
          }),
        )}
      </g>
      {/* polvo / brasas */}
      {s.dust && <Motes W={W} H={H} t={t} n={venus ? 30 : 40} col={s.dust} seed={`${k}m`} vx={venus ? 10 : 45} vy={venus ? -40 : 0} r={venus ? 4 : 3} y0={H * 0.2} op={venus ? 0.8 : 0.5} />}
      {mars && (
        <g transform={`translate(${((W * 0.85 - t * 18) % (W * 1.2) + W * 1.2) % (W * 1.2) - W * 0.1} ${gTop + H * 0.02})`} opacity={0.35}>
          {[0, 1, 2, 3, 4].map((j) => (
            <ellipse key={j} cx={Math.sin(t * 4 + j) * (6 + j * 4)} cy={-j * 28} rx={14 + j * 9} ry={8 + j * 3} fill={s.dust} />
          ))}
        </g>
      )}
      {/* rocas del primer plano (más rápidas = profundidad) */}
      <g transform={`translate(${off(1.4)} 0)`}>
        {[0, 1].map((r) =>
          [0.08, 0.55].map((fx, i) => <RockShape key={`f${r}${i}`} seed={`${k}fg${i}`} x={fx * W + r * W} y={H + 10} r={H * (0.07 + 0.03 * i)} col={mix(s.rock, "#000000", 0.35)} ink={1.4} />),
        )}
      </g>
      {s.haze && <rect width={W} height={H} fill={s.haze} opacity={0.16 + 0.05 * Math.sin(t * 2)} />}
      {/* bruma del horizonte */}
      <rect x={0} y={hy - H * 0.06} width={W} height={H * 0.08} fill={s.skyC ?? s.skyB} opacity={merc ? 0 : 0.18} />
    </g>
  );
};

/* ------------------------------------------------------------------ nubes de gigantes gaseosos */
export const GasBG: React.FC<{ W: number; H: number; t: number; k: PlanetKey; fall?: number; wind?: number }> = ({ W, H, t, k, fall = 0, wind = 0 }) => {
  const pal: Record<string, string[]> = {
    urano: ["#bff0f4", "#8fdde6", "#6cc9d6", "#a9e8ee", "#5bb8c7"],
    neptuno: ["#7d9cff", "#4a74f2", "#3456d6", "#6b8cff", "#2a3fb0"],
    saturno: ["#f7e8c4", "#e8cf92", "#d6b46e", "#f0dcaa", "#c79e57"],
    jupiter: ["#f2dfc2", "#d9a06b", "#b8703f", "#ecd0a8", "#a0522d"],
  };
  const cols = pal[k] ?? pal.urano;
  const rows = 9;
  const storm = k === "jupiter" || k === "saturno" || k === "neptuno";
  const flashSeg = Math.floor(t / 1.7);
  const flashOn = storm && (t % 1.7) < 0.12 && random(`gf${flashSeg}`) > 0.35;
  const fx = random(`gfx${flashSeg}`) * W;
  const fy = random(`gfy${flashSeg}`) * H * 0.8;
  return (
    <g>
      <rect width={W} height={H} fill={cols[0]} />
      {Array.from({ length: rows + 2 }).map((_, i) => {
        const bh = H / rows;
        const yy = ((i * bh - fall * t * 220) % (H + bh * 2) + H + bh * 2) % (H + bh * 2) - bh;
        const off = (t * (40 + 30 * (i % 3)) * (1 + wind * 6) * (i % 2 ? 1 : -1)) % W;
        let d = `M ${-W} ${yy}`;
        for (let x = -W; x <= W * 2; x += W / 6) {
          d += ` q ${W / 24} ${-bh * 0.25} ${W / 12} 0 t ${W / 12} 0`;
        }
        d += ` L ${W * 2} ${yy + bh * 1.2} L ${-W} ${yy + bh * 1.2} Z`;
        const c = cols[(i % (cols.length - 1)) + 1];
        return (
          <g key={i} transform={`translate(${off} 0)`}>
            <path d={d} fill={c} opacity={0.88} />
            <path d={d} fill="none" stroke={mix(c, "#ffffff", 0.35)} strokeWidth={4} opacity={0.6} />
            <path d={d} fill="none" stroke={mix(c, "#000000", 0.2)} strokeWidth={10} opacity={0.25} transform={`translate(0 ${bh * 0.18})`} />
          </g>
        );
      })}
      {/* torbellinos */}
      {[0, 1, 2].map((i) => {
        const vx = ((random(`gv${i}`) * W + t * (30 + i * 20) * (i % 2 ? 1 : -1)) % (W + 300) + W + 300) % (W + 300) - 150;
        const vy = ((random(`gvy${i}`) * H - fall * t * 220) % H + H) % H;
        const r = 50 + random(`gvr${i}`) * 50;
        return (
          <g key={`v${i}`} transform={`translate(${vx} ${vy}) rotate(${t * (60 + i * 30)})`} opacity={0.55}>
            <ellipse rx={r * 1.6} ry={r * 0.8} fill={mix(cols[2], "#ffffff", 0.2)} />
            <path d={`M 0 0 m ${-r * 0.3} 0 a ${r * 0.3} ${r * 0.15} 0 1 1 ${r * 0.6} 0 a ${r * 0.7} ${r * 0.35} 0 1 1 ${-r * 1.4} 0 a ${r * 1.1} ${r * 0.55} 0 1 1 ${r * 2.2} 0`} stroke={mix(cols[4], "#000000", 0.1)} strokeWidth={6} fill="none" />
          </g>
        );
      })}
      {/* nubes sueltas en primer plano */}
      {Array.from({ length: 5 }).map((_, i) => {
        const cx = ((random(`gc${i}`) * W * 1.4 + t * (60 + i * 25) * (1 + wind * 5)) % (W * 1.4)) - W * 0.2;
        const cy = ((random(`gcy${i}`) * H - fall * t * 400) % H + H) % H;
        return <Cloud key={`c${i}`} x={cx} y={cy} s={0.7 + random(`gcs${i}`) * 0.7} col={mix(cols[0], "#ffffff", 0.3)} />;
      })}
      {flashOn && (
        <g>
          <circle cx={fx} cy={fy} r={260} fill="#fffbe0" opacity={0.35} />
          <path d={`M ${fx} ${fy - 120} l -30 80 l 40 0 l -50 110`} stroke="#fffbe0" strokeWidth={8} fill="none" strokeLinejoin="round" />
        </g>
      )}
      {(fall > 0 || wind > 0) &&
        Array.from({ length: 26 }).map((_, i) => {
          const x = random(`gl${i}`) * W;
          const len = 80 + random(`gm${i}`) * 160;
          if (wind > 0) {
            const yy = random(`gw${i}`) * H;
            const xx = ((x + t * 2400 * wind) % (W + len)) - len;
            return <line key={i} x1={xx} y1={yy} x2={xx + len} y2={yy} stroke="#fff" strokeWidth={4} opacity={0.5 * wind} strokeLinecap="round" />;
          }
          const yy = H - (((random(`gy${i}`) * H + t * 1600 * fall) % (H + len)));
          return <line key={i} x1={x} y1={yy} x2={x} y2={yy + len} stroke="#fff" strokeWidth={4} opacity={0.5 * fall} strokeLinecap="round" />;
        })}
      <Motes W={W} H={H} t={t} n={24} col="#ffffff" seed={`${k}gm`} vx={20 + wind * 600} vy={-fall * 300} r={3} op={0.35} />
    </g>
  );
};

export const Vignette: React.FC<{ W: number; H: number; color?: string; k?: number }> = ({ W, H, color = "#000000", k = 0.45 }) => (
  <g>
    <defs>
      <radialGradient id="vign" cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.6" stopColor={color} stopOpacity={0} />
        <stop offset="1" stopColor={color} stopOpacity={k} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#vign)" />
  </g>
);
