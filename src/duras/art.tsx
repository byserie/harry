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

/* ------------------------------------------------------------------ cielo estrellado */
export const Stars: React.FC<{ W: number; H: number; t: number; n?: number; drift?: number; color?: string }> = ({ W, H, t, n = 140, drift = 0, color = "#fff" }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (random(`sx${i}`) * W - t * drift * (0.3 + random(`sd${i}`))) % W;
      const y = random(`sy${i}`) * H;
      const tw = 0.5 + 0.5 * Math.sin(t * (1 + random(`st${i}`) * 3) + i);
      return <circle key={i} cx={x < 0 ? x + W : x} cy={y} r={0.8 + random(`sr${i}`) * 2.4} fill={color} opacity={0.3 + 0.6 * tw} />;
    })}
  </g>
);

export const Space: React.FC<{ W: number; H: number; t: number; tint?: string; drift?: number }> = ({ W, H, t, tint = "#1a1f4a", drift = 0 }) => (
  <g>
    <defs>
      <linearGradient id="spaceg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#070a1c" />
        <stop offset="1" stopColor={tint} />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#spaceg)" />
    <Stars W={W} H={H} t={t} drift={drift} />
  </g>
);

/* ------------------------------------------------------------------ cohete */
export const Rocket: React.FC<{ x: number; y: number; s?: number; t: number; fire?: number; rot?: number; door?: number; pilot?: boolean }> = ({ x, y, s = 1, t, fire = 0, rot = 0, door = 0, pilot = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {fire > 0 && (
      <g opacity={fire}>
        <path d={`M -40 0 Q 0 ${170 + Math.sin(t * 40) * 25} 40 0 Z`} fill="#ff8a1f" />
        <path d={`M -22 0 Q 0 ${110 + Math.sin(t * 50) * 18} 22 0 Z`} fill="#ffe14a" />
      </g>
    )}
    <path d="M -60 -80 L -110 10 L -55 -10 Z" fill="#e8463c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 60 -80 L 110 10 L 55 -10 Z" fill="#e8463c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -62 0 L -62 -230 Q 0 -400 62 -230 L 62 0 Z" fill="#f4f6fb" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -38 -330 Q 0 -400 38 -330 Z" fill="#e8463c" stroke={INK} strokeWidth={6} />
    <rect x={-48} y={-12} width={96} height={18} rx={6} fill="#9aa3b5" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-205} r={38} fill="#8fd3ff" stroke={INK} strokeWidth={8} />
    {pilot && (
      <g>
        <circle cx={0} cy={-200} r={22} fill="#f6c7a1" stroke={INK} strokeWidth={4} />
        <path d="M -20 -212 C -18 -232, 18 -232, 20 -212 Z" fill="#2b1a12" />
        <circle cx={-7} cy={-202} r={3.5} fill={INK} />
        <circle cx={7} cy={-202} r={3.5} fill={INK} />
      </g>
    )}
    <rect x={-34} y={-130} width={68} height={100} rx={8} fill={door > 0 ? "#2b2f45" : "#dfe4ee"} stroke={INK} strokeWidth={6} />
    {door > 0 && <rect x={-34} y={-130} width={68 * (1 - door)} height={100} rx={8} fill="#dfe4ee" stroke={INK} strokeWidth={6} />}
    <text x={0} y={-50} fontSize={26} fontWeight={700} textAnchor="middle" fill="#e8463c" fontFamily="Fredoka">D</text>
  </g>
);

/* ------------------------------------------------------------------ superficies */
type Surface = { skyA: string; skyB: string; ground: string; groundB: string; rock: string; hill: string; sun?: { r: number; c: string; x: number; y: number }; stars?: boolean; haze?: string };

export const SURF: Record<string, Surface> = {
  marte: { skyA: "#d9a679", skyB: "#f0c79a", ground: "#c4592f", groundB: "#9a3b1c", rock: "#7a2e16", hill: "#b04d29", sun: { r: 26, c: "#fff6e0", x: 0.8, y: 0.2 } },
  marteAzul: { skyA: "#3a2a3a", skyB: "#8fb2e6", ground: "#7a3a22", groundB: "#4e2212", rock: "#3c180c", hill: "#6a301a", sun: { r: 22, c: "#e6f2ff", x: 0.5, y: 0.66 } },
  mercurioDia: { skyA: "#05060d", skyB: "#14162a", ground: "#9b9894", groundB: "#6e6b67", rock: "#4f4c49", hill: "#85827e", sun: { r: 120, c: "#fff8d6", x: 0.82, y: 0.2 }, stars: true },
  mercurioNoche: { skyA: "#02030a", skyB: "#0a0d1f", ground: "#3d4150", groundB: "#262935", rock: "#191b24", hill: "#30333f", stars: true },
  venus: { skyA: "#b8741f", skyB: "#efb44a", ground: "#7a4318", groundB: "#55290c", rock: "#3e1d08", hill: "#6e3a14", haze: "#f6c25a" },
  tierra: { skyA: "#5fb4ff", skyB: "#c8ecff", ground: "#5cbf5a", groundB: "#3f9a45", rock: "#7a7f86", hill: "#7ccf6e", sun: { r: 50, c: "#fff4a3", x: 0.15, y: 0.18 } },
};

export const SurfaceBG: React.FC<{ W: number; H: number; t: number; k: keyof typeof SURF; horizon?: number; pan?: number }> = ({ W, H, t, k, horizon = 0.72, pan = 0 }) => {
  const s = SURF[k];
  const hy = H * horizon;
  const gid = `sky-${k}`;
  const hill = (seed: string, amp: number, base: number, col: string, par: number) => {
    let d = `M 0 ${H} L 0 ${base}`;
    for (let i = 0; i <= 12; i++) {
      const x = (i / 12) * W;
      const yy = base - amp * (0.4 + 0.6 * random(`${seed}${i}`));
      d += ` Q ${x - W / 24} ${yy - amp * 0.4} ${x} ${yy}`;
    }
    d += ` L ${W} ${H} Z`;
    return <path d={d} fill={col} transform={`translate(${-pan * par} 0)`} />;
  };
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.skyA} />
          <stop offset="1" stopColor={s.skyB} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid})`} />
      {s.stars && <Stars W={W} H={hy} t={t} n={90} />}
      {s.sun && (
        <g>
          <circle cx={s.sun.x * W} cy={s.sun.y * H} r={s.sun.r * 2.2} fill={s.sun.c} opacity={0.18} />
          <circle cx={s.sun.x * W} cy={s.sun.y * H} r={s.sun.r} fill={s.sun.c} />
        </g>
      )}
      {k === "marteAzul" && <ellipse cx={W * 0.5} cy={H * 0.66} rx={W * 0.32} ry={H * 0.22} fill="#a9c8f2" opacity={0.35} />}
      {hill(`${k}a`, H * 0.08, hy - H * 0.02, mix(s.hill, s.skyB, 0.35), 0.2)}
      {hill(`${k}b`, H * 0.05, hy + H * 0.03, s.hill, 0.5)}
      <rect x={0} y={hy + H * 0.06} width={W} height={H} fill={s.ground} />
      <path d={`M 0 ${hy + H * 0.06} Q ${W / 2} ${hy + H * 0.02} ${W} ${hy + H * 0.06} L ${W} ${H} L 0 ${H} Z`} fill={s.ground} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = ((random(`${k}rx${i}`) * W * 1.3 - pan) % (W * 1.3)) - W * 0.1;
        const y = hy + H * 0.1 + random(`${k}ry${i}`) * (H - hy - H * 0.1);
        const r = (10 + random(`${k}rr${i}`) * 30) * (0.6 + (y - hy) / (H - hy));
        return <ellipse key={i} cx={x} cy={y} rx={r * 1.6} ry={r * 0.7} fill={i % 3 ? s.groundB : s.rock} />;
      })}
      {k === "venus" &&
        Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M ${random(`vc${i}`) * W} ${hy + H * 0.1 + random(`vd${i}`) * H * 0.2} l ${40 + random(`ve${i}`) * 80} ${30} l ${-20} ${40}`} stroke="#ff7a1a" strokeWidth={4} fill="none" opacity={0.6} />
        ))}
      {s.haze && <rect width={W} height={H} fill={s.haze} opacity={0.18 + 0.05 * Math.sin(t * 2)} />}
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
        return <path key={i} d={d} fill={cols[(i % (cols.length - 1)) + 1]} opacity={0.85} transform={`translate(${off} 0)`} />;
      })}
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
    </g>
  );
};

export const Vignette: React.FC<{ W: number; H: number; color?: string; k?: number }> = ({ W, H, color = "#000", k = 0.45 }) => (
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
