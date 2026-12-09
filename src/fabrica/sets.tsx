import React from "react";
import { random } from "remotion";
import { mix } from "../duras/Duran";
import { INK, Stars } from "../duras/art";

/* Escenarios y utilería de la fábrica "¿Qué pasaría si...?". Todo se dibuja en código.
   Cada escenario acepta t (segundos) y se mueve solo: nubes, autos, olas, nieve, auroras. */

const dk = (c: string, k = 0.25) => mix(c, "#000000", k);
const lt = (c: string, k = 0.3) => mix(c, "#ffffff", k);
const wrap = (v: number, m: number) => ((v % m) + m) % m;

/* ------------------------------------------------------------------ cuarto de Brunito */
export const Cuarto: React.FC<{ W: number; H: number; t: number; night?: boolean }> = ({ W, H, t, night }) => {
  const floorY = H * 0.7;
  const wall = "#f6e2c4";
  const wx = W * 0.62;
  const wy = H * 0.14;
  const ww = W * 0.26;
  const wh = H * 0.34;
  return (
    <g>
      <rect width={W} height={floorY} fill={wall} />
      {/* empapelado */}
      {Array.from({ length: 24 }).map((_, i) => (
        <rect key={i} x={(i * W) / 24} y={0} width={W / 48} height={floorY} fill={dk(wall, 0.06)} />
      ))}
      {Array.from({ length: 30 }).map((_, i) => (
        <circle key={`d${i}`} cx={((i * 137) % 24) * (W / 24) + W / 96} cy={((i * 71) % 9) * (floorY / 9) + 30} r={5} fill={dk(wall, 0.12)} />
      ))}
      <rect x={0} y={floorY - 26} width={W} height={26} fill="#e9cfa6" stroke={INK} strokeWidth={4} />
      {/* ventana */}
      <g>
        <rect x={wx - 14} y={wy - 14} width={ww + 28} height={wh + 28} rx={10} fill="#ffffff" stroke={INK} strokeWidth={6} />
        <defs>
          <linearGradient id="winsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={night ? "#0b1030" : "#5fb4ff"} />
            <stop offset="1" stopColor={night ? "#2a2a5a" : "#cdeeff"} />
          </linearGradient>
          <clipPath id="winclip">
            <rect x={wx} y={wy} width={ww} height={wh} />
          </clipPath>
        </defs>
        <rect x={wx} y={wy} width={ww} height={wh} fill="url(#winsky)" />
        <g clipPath="url(#winclip)">
          {night ? (
            <g>
              <Stars W={W} H={wy + wh} t={t} n={60} />
              <circle cx={wx + ww * 0.75} cy={wy + wh * 0.28} r={34} fill="#fff6cf" />
              <circle cx={wx + ww * 0.75 + 12} cy={wy + wh * 0.28 - 8} r={30} fill="#0b1030" />
            </g>
          ) : (
            <g>
              <circle cx={wx + ww * 0.78} cy={wy + wh * 0.25} r={30} fill="#fff4a3" />
              {[0, 1].map((i) => (
                <ellipse key={i} cx={wx + wrap(t * 14 + i * 260, ww + 200) - 100} cy={wy + wh * (0.3 + i * 0.15)} rx={60} ry={20} fill="#fff" />
              ))}
            </g>
          )}
          {/* edificios de Buenos Aires por la ventana, con el Obelisco */}
          {Array.from({ length: 9 }).map((_, i) => {
            const bw = ww / 7;
            const bh = wh * (0.25 + 0.35 * random(`wb${i}`));
            return <rect key={i} x={wx + i * bw - 20} y={wy + wh - bh} width={bw - 6} height={bh} fill={night ? "#1a1f3d" : "#9fb3c8"} />;
          })}
          <path d={`M ${wx + ww * 0.45} ${wy + wh} L ${wx + ww * 0.47} ${wy + wh * 0.32} L ${wx + ww * 0.48} ${wy + wh * 0.26} L ${wx + ww * 0.49} ${wy + wh * 0.32} L ${wx + ww * 0.51} ${wy + wh} Z`} fill={night ? "#2a3060" : "#e8edf3"} stroke={INK} strokeWidth={2} />
        </g>
        <line x1={wx + ww / 2} y1={wy} x2={wx + ww / 2} y2={wy + wh} stroke="#ffffff" strokeWidth={12} />
        <line x1={wx} y1={wy + wh / 2} x2={wx + ww} y2={wy + wh / 2} stroke="#ffffff" strokeWidth={12} />
        <rect x={wx} y={wy} width={ww} height={wh} fill="none" stroke={INK} strokeWidth={5} />
        {/* cortinas */}
        <path d={`M ${wx - 40} ${wy - 30} L ${wx + 30} ${wy - 30} Q ${wx + 10} ${wy + wh * 0.5} ${wx + 40 + Math.sin(t) * 4} ${wy + wh + 40} L ${wx - 40} ${wy + wh + 40} Z`} fill="#e8463c" stroke={INK} strokeWidth={5} />
        <path d={`M ${wx + ww + 40} ${wy - 30} L ${wx + ww - 30} ${wy - 30} Q ${wx + ww - 10} ${wy + wh * 0.5} ${wx + ww - 40 + Math.sin(t + 1) * 4} ${wy + wh + 40} L ${wx + ww + 40} ${wy + wh + 40} Z`} fill="#e8463c" stroke={INK} strokeWidth={5} />
        <rect x={wx - 60} y={wy - 42} width={ww + 120} height={14} rx={7} fill="#8a5a3a" stroke={INK} strokeWidth={4} />
        {/* haz de luz */}
        {!night && <path d={`M ${wx} ${wy + wh} L ${wx + ww} ${wy + wh} L ${wx + ww - W * 0.1} ${H} L ${wx - W * 0.18} ${H} Z`} fill="#fff6c8" opacity={0.22} />}
      </g>
      {/* póster de planetas */}
      <g transform={`translate(${W * 0.14} ${H * 0.12}) rotate(-3)`}>
        <rect x={0} y={0} width={W * 0.14} height={H * 0.24} fill="#1b1f4a" stroke={INK} strokeWidth={5} />
        {[["#ffb300", 0.2, 0.22, 0.09], ["#e2553b", 0.62, 0.3, 0.04], ["#3f8cff", 0.4, 0.55, 0.05], ["#e3c27a", 0.7, 0.72, 0.06]].map(([c, x, y, r], i) => (
          <circle key={i} cx={W * 0.14 * (x as number)} cy={H * 0.24 * (y as number)} r={W * (r as number) * 0.5} fill={c as string} stroke={INK} strokeWidth={3} />
        ))}
        <text x={W * 0.07} y={H * 0.225} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={22} fill="#ffd34d">ESPACIO</text>
        <circle cx={W * 0.07} cy={6} r={6} fill="#e8463c" stroke={INK} strokeWidth={2} />
      </g>
      {/* estante con libros y globo terráqueo */}
      <g transform={`translate(${W * 0.06} ${H * 0.46})`}>
        <rect x={0} y={0} width={W * 0.2} height={16} rx={4} fill="#8a5a3a" stroke={INK} strokeWidth={4} />
        {["#3f8cff", "#ffd34d", "#5cbf5a", "#e8463c", "#a06bff"].map((c, i) => (
          <rect key={i} x={14 + i * 34} y={-70 + (i % 2) * 10} width={28} height={70 - (i % 2) * 10} rx={3} fill={c} stroke={INK} strokeWidth={3} />
        ))}
        <g transform={`translate(${W * 0.16} -50)`}>
          <circle r={38} fill="#3f8cff" stroke={INK} strokeWidth={4} />
          <path d="M -20 -18 q 14 -12 26 -2 q 4 14 -10 18 q -16 -2 -16 -16 Z M 6 10 q 14 -4 18 8 q -6 14 -18 8 Z" fill="#5cbf5a" transform={`translate(${Math.sin(t * 0.8) * 6} 0)`} />
          <path d="M -6 40 L 6 40 L 14 50 L -14 50 Z" fill="#8a5a3a" stroke={INK} strokeWidth={3} />
        </g>
      </g>
      {/* piso de madera en perspectiva */}
      <rect x={0} y={floorY} width={W} height={H - floorY} fill="#c98a52" />
      {Array.from({ length: 16 }).map((_, i) => {
        const x = (i / 15) * W;
        return <line key={i} x1={W / 2 + (x - W / 2) * 0.55} y1={floorY} x2={x + (x - W / 2) * 0.6} y2={H} stroke={dk("#c98a52", 0.18)} strokeWidth={3} />;
      })}
      {[0.12, 0.3, 0.55, 0.85].map((k, i) => (
        <line key={`h${i}`} x1={0} y1={floorY + (H - floorY) * k} x2={W} y2={floorY + (H - floorY) * k} stroke={dk("#c98a52", 0.12)} strokeWidth={2} />
      ))}
      <ellipse cx={W * 0.34} cy={H * 0.88} rx={W * 0.22} ry={H * 0.07} fill="#4a74f2" stroke={INK} strokeWidth={5} />
      <ellipse cx={W * 0.34} cy={H * 0.88} rx={W * 0.17} ry={H * 0.05} fill="none" stroke="#ffd34d" strokeWidth={6} strokeDasharray="18 12" />
      {/* planta y lámpara */}
      <g transform={`translate(${W * 0.93} ${floorY + 30})`}>
        <path d="M -40 0 L 40 0 L 30 70 L -30 70 Z" fill="#e8763c" stroke={INK} strokeWidth={5} />
        {[-50, -20, 10, 40].map((a, i) => (
          <path key={i} d={`M 0 0 Q ${a} -60 ${a * 1.4 + Math.sin(t * 1.5 + i) * 4} -120`} stroke="#3f9a45" strokeWidth={14} fill="none" strokeLinecap="round" />
        ))}
      </g>
      <g transform={`translate(${W * 0.05} ${floorY + 40})`}>
        <rect x={-6} y={-260} width={12} height={260} fill="#2b2f3a" />
        <path d="M -50 -260 L 50 -260 L 30 -330 L -30 -330 Z" fill="#ffd34d" stroke={INK} strokeWidth={5} />
        <ellipse cx={0} cy={0} rx={40} ry={10} fill="#2b2f3a" />
        {night && <path d="M -50 -260 L 50 -260 L 140 0 L -140 0 Z" fill="#fff2a8" opacity={0.18} />}
      </g>
      {night && <rect width={W} height={H} fill="#0a0f30" opacity={0.35} />}
    </g>
  );
};

/* ------------------------------------------------------------------ ciudad (Buenos Aires) */
export const Ciudad: React.FC<{ W: number; H: number; t: number; night?: boolean; pan?: number }> = ({ W, H, t, night, pan }) => {
  const P = pan ?? t * 20;
  const gY = H * 0.74;
  const skyA = night ? "#0b1030" : "#56b0ff";
  const skyB = night ? "#3a2a6a" : "#c9ecff";
  const layer = (seed: string, n: number, hMin: number, hMax: number, col: string, par: number, wins: boolean, base: number) => {
    const off = -wrap(P * par, W);
    return (
      <g transform={`translate(${off} 0)`}>
        {[0, 1].map((r) =>
          Array.from({ length: n }).map((_, i) => {
            const bw = W / n;
            const bh = H * (hMin + (hMax - hMin) * random(`${seed}h${i}`));
            const x = r * W + i * bw;
            const y = base - bh;
            const c = mix(col, i % 2 ? "#ffffff" : "#000000", 0.06);
            return (
              <g key={`${r}${i}`}>
                <rect x={x} y={y} width={bw - 8} height={bh} fill={c} stroke={wins ? INK : "none"} strokeWidth={wins ? 4 : 0} />
                {wins && <rect x={x + bw - 8 - bw * 0.22} y={y} width={bw * 0.22} height={bh} fill={dk(c, 0.15)} />}
                {wins &&
                  Array.from({ length: Math.floor(bh / 46) }).map((__, j) =>
                    [0, 1, 2].map((k) => {
                      const lit = night ? random(`${seed}${i}w${j}${k}`) > 0.45 : false;
                      return <rect key={`${j}${k}`} x={x + 12 + k * ((bw - 30) / 3)} y={y + 16 + j * 46} width={(bw - 50) / 3} height={24} rx={3} fill={lit ? "#ffe27a" : night ? "#2a3060" : lt(c, 0.45)} />;
                    }),
                  )}
                {wins && random(`${seed}ant${i}`) > 0.6 && <line x1={x + bw * 0.3} y1={y} x2={x + bw * 0.3} y2={y - 40} stroke={INK} strokeWidth={4} />}
              </g>
            );
          }),
        )}
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={`city${night ? "n" : "d"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyA} />
          <stop offset="1" stopColor={skyB} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#city${night ? "n" : "d"})`} />
      {night ? <Stars W={W} H={H * 0.5} t={t} n={80} /> : <circle cx={W * 0.85} cy={H * 0.16} r={56} fill="#fff4a3" />}
      {!night &&
        [0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${wrap(i * 600 + t * 15, W + 400) - 200} ${H * (0.1 + i * 0.07)})`}>
            <ellipse rx={90} ry={26} fill="#fff" />
            <ellipse cx={-40} cy={-14} rx={46} ry={26} fill="#fff" />
            <ellipse cx={30} cy={-20} rx={50} ry={30} fill="#fff" />
          </g>
        ))}
      {layer("cf", 12, 0.18, 0.36, night ? "#1f2550" : "#a9c3dc", 0.15, false, gY - 10)}
      {/* Obelisco */}
      <g transform={`translate(${W * 0.5 - wrap(P * 0.25, W * 2) + W * 0.5} ${gY - 6})`}>
        <path d={`M -34 0 L -18 ${-H * 0.5} L 0 ${-H * 0.56} L 18 ${-H * 0.5} L 34 0 Z`} fill={night ? "#cfd6ff" : "#f1f3f6"} stroke={INK} strokeWidth={5} />
        <path d={`M 0 ${-H * 0.56} L 18 ${-H * 0.5} L 34 0 L 6 0 Z`} fill={night ? "#a9b2e6" : "#d6dbe3"} />
        <rect x={-8} y={-H * 0.47} width={16} height={22} rx={3} fill={INK} opacity={0.6} />
      </g>
      {layer("cm", 8, 0.22, 0.46, night ? "#2b3270" : "#f0b46a", 0.35, true, gY)}
      {/* vereda y calle */}
      <rect x={0} y={gY} width={W} height={H * 0.06} fill="#c9ccd3" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={wrap(i * (W / 12) - P * 0.7, W + 100) - 50} y1={gY} x2={wrap(i * (W / 12) - P * 0.7, W + 100) - 70} y2={gY + H * 0.06} stroke="#a9adb6" strokeWidth={3} />
      ))}
      <rect x={0} y={gY + H * 0.06} width={W} height={H} fill="#3d4150" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={wrap(i * (W / 8) - P * 1.0, W + 200) - 100} y={gY + H * 0.15} width={W / 18} height={10} rx={5} fill="#ffd34d" />
      ))}
      {/* faroles y árboles */}
      {Array.from({ length: 5 }).map((_, i) => {
        const x = wrap(i * (W / 4) - P * 0.7, W + 300) - 150;
        return (
          <g key={i} transform={`translate(${x} ${gY + 4})`}>
            <rect x={-5} y={-230} width={10} height={230} fill="#2b2f3a" />
            <path d="M 0 -230 q 30 -10 40 10" stroke="#2b2f3a" strokeWidth={8} fill="none" />
            <ellipse cx={40} cy={-214} rx={16} ry={10} fill={night ? "#ffe27a" : "#e6ebf2"} stroke={INK} strokeWidth={3} />
            {night && <path d="M 30 -210 L 50 -210 L 100 0 L -20 0 Z" fill="#ffe27a" opacity={0.18} />}
            <g transform="translate(110 0)">
              <rect x={-8} y={-120} width={16} height={120} fill="#6b4a2b" stroke={INK} strokeWidth={3} />
              <circle cx={0} cy={-150} r={56} fill="#3f9a45" stroke={INK} strokeWidth={4} />
              <circle cx={-26} cy={-170} r={22} fill="#5cbf5a" />
            </g>
          </g>
        );
      })}
      {/* colectivo que pasa */}
      <g transform={`translate(${wrap(t * 260, W + 900) - 450} ${gY + H * 0.12})`}>
        <rect x={-180} y={-110} width={360} height={110} rx={18} fill="#ffd34d" stroke={INK} strokeWidth={6} />
        <rect x={-180} y={-40} width={360} height={18} fill="#e8463c" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-160 + i * 80} y={-96} width={64} height={44} rx={6} fill="#9fd8ff" stroke={INK} strokeWidth={4} />)}
        {[-110, 110].map((v) => <circle key={v} cx={v} cy={2} r={28} fill="#2b2f3a" stroke={INK} strokeWidth={5} />)}
        <text x={0} y={-48} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={26} fill="#fff">60</text>
      </g>
      {night && <rect width={W} height={H} fill="#0a0f30" opacity={0.2} />}
    </g>
  );
};

/* ------------------------------------------------------------------ océano */
export const Oceano: React.FC<{ W: number; H: number; t: number; storm?: number }> = ({ W, H, t, storm = 0 }) => {
  const hz = H * 0.5;
  const skyA = mix("#4aa6ff", "#2a3040", storm);
  const skyB = mix("#bfe8ff", "#6a7080", storm);
  return (
    <g>
      <defs>
        <linearGradient id="oceansky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyA} />
          <stop offset="1" stopColor={skyB} />
        </linearGradient>
        <linearGradient id="oceansea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix("#2a8fd6", "#1a3a5a", storm)} />
          <stop offset="1" stopColor={mix("#0a3a7a", "#06182a", storm)} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#oceansky)" />
      {storm < 0.5 && <circle cx={W * 0.2} cy={H * 0.18} r={60} fill="#fff4a3" />}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${wrap(i * 700 + t * (12 + storm * 80), W + 500) - 250} ${H * (0.12 + i * 0.08)})`}>
          <ellipse rx={110} ry={30} fill={mix("#ffffff", "#5a6070", storm)} />
          <ellipse cx={-50} cy={-18} rx={56} ry={30} fill={mix("#ffffff", "#5a6070", storm)} />
          <ellipse cx={40} cy={-24} rx={60} ry={34} fill={mix("#ffffff", "#5a6070", storm)} />
        </g>
      ))}
      {/* barquito en el horizonte */}
      <g transform={`translate(${wrap(W * 0.7 - t * 10, W + 200) - 100} ${hz - 4 + Math.sin(t * 2) * 3}) rotate(${Math.sin(t * 1.5) * 4})`}>
        <path d="M -40 0 L 40 0 L 28 16 L -28 16 Z" fill="#e8463c" stroke={INK} strokeWidth={3} />
        <path d="M 0 0 L 0 -50 L 30 -6 Z" fill="#fff" stroke={INK} strokeWidth={3} />
      </g>
      <rect x={0} y={hz} width={W} height={H - hz} fill="url(#oceansea)" />
      {Array.from({ length: 9 }).map((_, i) => {
        const y = hz + (i + 1) * ((H - hz) / 9);
        const amp = (6 + i * 3) * (1 + storm * 3);
        const len = 120 + i * 30;
        const off = wrap(t * (30 + i * 12) * (i % 2 ? 1 : -1), len * 2);
        let d = `M ${-len * 2 + off} ${y}`;
        for (let x = -len * 2; x < W + len * 2; x += len) d += ` q ${len / 4} ${-amp} ${len / 2} 0 t ${len / 2} 0`;
        return (
          <g key={i}>
            <path d={d + ` L ${W + len * 2} ${H} L ${-len * 2} ${H} Z`} fill={mix("#2a8fd6", "#0a3a7a", i / 9)} opacity={0.5} />
            <path d={d} stroke="#e6f7ff" strokeWidth={3 + i * 0.6} fill="none" opacity={0.55} strokeLinecap="round" />
          </g>
        );
      })}
      {Array.from({ length: 20 }).map((_, i) => {
        const x = random(`sp${i}`) * W;
        const y = hz + 20 + random(`spy${i}`) * (H - hz - 40);
        const tw = Math.max(0, Math.sin(t * 3 + i * 1.3));
        return <path key={i} d={`M ${x - 10} ${y} l 10 -3 l 10 3 l -10 3 Z`} fill="#fff" opacity={tw * 0.8} />;
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ hielo / noche polar */
export const Hielo: React.FC<{ W: number; H: number; t: number; night?: boolean }> = ({ W, H, t, night = true }) => {
  const gY = H * 0.68;
  return (
    <g>
      <defs>
        <linearGradient id={`icesky${night ? 1 : 0}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#050a20" : "#8fc8f0"} />
          <stop offset="1" stopColor={night ? "#1a3a5a" : "#e6f6ff"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#icesky${night ? 1 : 0})`} />
      {night && <Stars W={W} H={gY} t={t} n={120} />}
      {/* aurora austral */}
      {night &&
        [0, 1, 2].map((i) => {
          let d = `M ${-100} ${H * (0.22 + i * 0.06)}`;
          for (let x = -100; x <= W + 100; x += 80) d += ` L ${x} ${H * (0.22 + i * 0.06) + Math.sin(x * 0.006 + t * (0.6 + i * 0.2) + i) * 40}`;
          return <path key={i} d={d} stroke={["#3dffb0", "#5ad6ff", "#b77dff"][i]} strokeWidth={70 - i * 16} fill="none" opacity={0.18 + 0.08 * Math.sin(t * 1.3 + i)} strokeLinecap="round" />;
        })}
      {/* témpanos lejanos */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = (i / 7) * W;
        const h = H * (0.08 + 0.1 * random(`ib${i}`));
        return (
          <g key={i}>
            <path d={`M ${x - 140} ${gY} L ${x - 60} ${gY - h} L ${x + 20} ${gY - h * 0.8} L ${x + 120} ${gY} Z`} fill={night ? "#9fc4e6" : "#f4fbff"} stroke={INK} strokeWidth={4} />
            <path d={`M ${x + 20} ${gY - h * 0.8} L ${x + 120} ${gY} L ${x + 30} ${gY} Z`} fill={night ? "#7aa6d0" : "#cfe8f8"} />
          </g>
        );
      })}
      <rect x={0} y={gY} width={W} height={H - gY} fill={night ? "#cfe4f6" : "#f4fbff"} />
      <rect x={0} y={gY} width={W} height={H - gY} fill="#5a8ab8" opacity={night ? 0.25 : 0.05} />
      {Array.from({ length: 10 }).map((_, i) => {
        const x0 = random(`ic${i}`) * W;
        const y0 = gY + 30 + random(`icy${i}`) * (H - gY - 40);
        return <path key={i} d={`M ${x0} ${y0} l 40 10 l 20 -14 l 50 8 m -70 6 l -10 24`} stroke="#8fb8dc" strokeWidth={3} fill="none" strokeLinecap="round" />;
      })}
      {/* pingüino curioso */}
      <g transform={`translate(${W * 0.86} ${gY + H * 0.12}) rotate(${Math.sin(t * 3) * 5})`}>
        <ellipse cx={0} cy={-50} rx={34} ry={50} fill="#1b1b2f" />
        <ellipse cx={0} cy={-42} rx={24} ry={38} fill="#ffffff" />
        <circle cx={-9} cy={-78} r={5} fill="#fff" />
        <circle cx={9} cy={-78} r={5} fill="#fff" />
        <circle cx={-9} cy={-78} r={2.5} fill={INK} />
        <circle cx={9} cy={-78} r={2.5} fill={INK} />
        <path d="M -6 -70 L 6 -70 L 0 -60 Z" fill="#ffb21e" />
        <path d={`M -32 -60 q -18 20 -6 40`} stroke="#1b1b2f" strokeWidth={12} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t * 6) * 15} -32 -60)`} />
        <ellipse cx={-12} cy={0} rx={12} ry={6} fill="#ffb21e" />
        <ellipse cx={12} cy={0} rx={12} ry={6} fill="#ffb21e" />
      </g>
      {/* nieve */}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = wrap(random(`sn${i}`) * W + Math.sin(t + i) * 30 + t * 20, W);
        const y = wrap(random(`sny${i}`) * H + t * (60 + random(`snv${i}`) * 60), H);
        return <circle key={i} cx={x} cy={y} r={2 + random(`snr${i}`) * 4} fill="#fff" opacity={0.85} />;
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ agua que sube (inundación) */
export const Flood: React.FC<{ W: number; H: number; t: number; level: number }> = ({ W, H, t, level }) => {
  if (level <= 0) return null;
  const y = H - level * H;
  let d = `M -200 ${y}`;
  for (let x = -200; x < W + 200; x += 160) d += ` q 40 ${-18} 80 0 t 80 0`;
  const off = wrap(t * 120, 160);
  return (
    <g transform={`translate(${-off} 0)`}>
      <path d={d + ` L ${W + 200} ${H} L -200 ${H} Z`} fill="#2a8fd6" opacity={0.78} />
      <path d={d} stroke="#e6f7ff" strokeWidth={8} fill="none" strokeLinecap="round" />
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={i} cx={random(`fb${i}`) * W + off} cy={y + 30 + random(`fby${i}`) * level * H * 0.8} r={6 + random(`fbr${i}`) * 8} fill="#e6f7ff" opacity={0.5} />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ utilería (chistes visuales) */
export type PropK = "mate" | "vaca" | "auto" | "casa" | "arbol" | "sombrilla" | "helado" | "sillon" | "tele" | "pizza" | "cartel";

export const Prop: React.FC<{ k: PropK; x: number; y: number; s?: number; rot?: number; t: number; text?: string }> = ({ k, x, y, s = 1, rot = 0, t, text }) => {
  let body: React.ReactNode = null;
  switch (k) {
    case "mate":
      body = (
        <g>
          <path d="M -40 -70 Q -56 -10 -30 20 Q 0 40 30 20 Q 56 -10 40 -70 Z" fill="#8a5a3a" stroke={INK} strokeWidth={6} />
          <path d="M -40 -70 L 40 -70 L 36 -56 L -36 -56 Z" fill="#c9a24a" stroke={INK} strokeWidth={5} />
          <path d="M -26 -40 q 26 12 52 0" stroke="#6b4228" strokeWidth={5} fill="none" />
          <ellipse cx={0} cy={-70} rx={36} ry={10} fill="#5a8a2a" stroke={INK} strokeWidth={4} />
          <path d="M 10 -70 L 40 -150" stroke="#c9ced8" strokeWidth={10} strokeLinecap="round" />
          <path d="M 10 -70 L 40 -150" stroke={INK} strokeWidth={14} strokeLinecap="round" opacity={0.25} />
          <path d="M -20 -10 q -6 -20 4 -36" stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
      );
      break;
    case "vaca":
      body = (
        <g>
          <rect x={-90} y={-90} width={180} height={90} rx={40} fill="#ffffff" stroke={INK} strokeWidth={6} />
          <path d="M -50 -88 q 20 30 -10 50 q -30 -10 -20 -50 Z M 30 -60 q 30 -10 40 20 q -30 20 -40 -20 Z" fill={INK} />
          {[-60, -30, 30, 60].map((v) => <rect key={v} x={v - 10} y={-10} width={20} height={50} rx={6} fill="#ffffff" stroke={INK} strokeWidth={5} />)}
          <g transform="translate(100 -80)">
            <ellipse cx={0} cy={0} rx={44} ry={38} fill="#ffffff" stroke={INK} strokeWidth={6} />
            <ellipse cx={14} cy={18} rx={28} ry={18} fill="#ffb6c1" stroke={INK} strokeWidth={4} />
            <circle cx={6} cy={18} r={4} fill={INK} />
            <circle cx={24} cy={18} r={4} fill={INK} />
            <circle cx={-10} cy={-10} r={7} fill={INK} />
            <circle cx={18} cy={-12} r={7} fill={INK} />
            <circle cx={-8} cy={-12} r={2.5} fill="#fff" />
            <path d="M -30 -30 l -16 -20 M 30 -32 l 14 -22" stroke="#c9a24a" strokeWidth={8} strokeLinecap="round" />
          </g>
          <path d="M -90 -60 q -30 0 -30 30" stroke={INK} strokeWidth={6} fill="none" />
        </g>
      );
      break;
    case "auto":
      body = (
        <g>
          <path d="M -130 -20 L -120 -70 L -60 -70 L -30 -110 L 50 -110 L 90 -70 L 130 -64 L 136 -20 Z" fill="#3f8cff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -20 -100 L 44 -100 L 74 -70 L -40 -70 Z" fill="#9fd8ff" stroke={INK} strokeWidth={4} />
          <line x1={14} y1={-100} x2={14} y2={-70} stroke={INK} strokeWidth={4} />
          {[-80, 80].map((v) => (
            <g key={v}>
              <circle cx={v} cy={-14} r={30} fill="#2b2f3a" stroke={INK} strokeWidth={5} />
              <circle cx={v} cy={-14} r={12} fill="#c9ced8" />
            </g>
          ))}
          <rect x={120} y={-60} width={16} height={14} rx={4} fill="#ffe27a" stroke={INK} strokeWidth={3} />
        </g>
      );
      break;
    case "casa":
      body = (
        <g>
          <rect x={-100} y={-140} width={200} height={140} fill="#f6e2c4" stroke={INK} strokeWidth={6} />
          <path d="M -124 -136 L 0 -230 L 124 -136 Z" fill="#e8463c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <rect x={-24} y={-80} width={48} height={80} fill="#8a5a3a" stroke={INK} strokeWidth={5} />
          <rect x={-80} y={-110} width={40} height={36} fill="#9fd8ff" stroke={INK} strokeWidth={4} />
          <rect x={40} y={-110} width={40} height={36} fill="#9fd8ff" stroke={INK} strokeWidth={4} />
        </g>
      );
      break;
    case "arbol":
      body = (
        <g>
          <rect x={-14} y={-140} width={28} height={140} fill="#6b4a2b" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-190} r={80} fill="#3f9a45" stroke={INK} strokeWidth={6} />
          <circle cx={-40} cy={-220} r={30} fill="#5cbf5a" />
        </g>
      );
      break;
    case "sombrilla":
      body = (
        <g>
          <line x1={0} y1={0} x2={0} y2={-220} stroke={INK} strokeWidth={10} />
          <path d="M -140 -200 Q 0 -300 140 -200 Z" fill="#ff6b6b" stroke={INK} strokeWidth={6} />
          <path d="M -50 -230 Q 0 -300 50 -230 L 0 -200 Z" fill="#ffffff" />
        </g>
      );
      break;
    case "helado":
      body = (
        <g>
          <path d="M -30 -40 L 30 -40 L 0 50 Z" fill="#e8b46a" stroke={INK} strokeWidth={5} />
          <path d="M -20 -30 L 10 30 M 20 -30 L -10 30" stroke="#c98a3a" strokeWidth={3} />
          <circle cx={0} cy={-62} r={34} fill="#b5733e" stroke={INK} strokeWidth={5} />
          <path d={`M -28 -50 q 6 ${14 + Math.sin(t * 2) * 4} 14 0 q 6 18 14 0`} fill="#b5733e" stroke={INK} strokeWidth={4} />
        </g>
      );
      break;
    case "sillon":
      body = (
        <g>
          <rect x={-150} y={-120} width={300} height={90} rx={30} fill="#4a74f2" stroke={INK} strokeWidth={6} />
          <rect x={-170} y={-70} width={340} height={60} rx={24} fill="#5b84ff" stroke={INK} strokeWidth={6} />
          <rect x={-190} y={-100} width={50} height={90} rx={20} fill="#4a74f2" stroke={INK} strokeWidth={6} />
          <rect x={140} y={-100} width={50} height={90} rx={20} fill="#4a74f2" stroke={INK} strokeWidth={6} />
          <rect x={-160} y={-12} width={14} height={14} fill={INK} />
          <rect x={146} y={-12} width={14} height={14} fill={INK} />
        </g>
      );
      break;
    case "tele":
      body = (
        <g>
          <rect x={-120} y={-170} width={240} height={150} rx={12} fill="#2b2f3a" stroke={INK} strokeWidth={6} />
          <rect x={-104} y={-156} width={208} height={122} rx={6} fill="#5ad6ff" />
          <path d="M -104 -100 q 50 -30 100 0 t 104 0" stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.5} />
          <rect x={-40} y={-20} width={80} height={20} fill="#2b2f3a" stroke={INK} strokeWidth={4} />
        </g>
      );
      break;
    case "pizza":
      body = (
        <g>
          <path d="M 0 40 L -60 -60 Q 0 -90 60 -60 Z" fill="#ffd34d" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M -60 -60 Q 0 -90 60 -60 L 54 -50 Q 0 -78 -54 -50 Z" fill="#c98a3a" />
          {[[-20, -40], [14, -30], [0, -6]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={10} fill="#e8463c" stroke={INK} strokeWidth={3} />)}
        </g>
      );
      break;
    case "cartel":
      body = (
        <g>
          <rect x={-8} y={-160} width={16} height={160} fill="#8a5a3a" stroke={INK} strokeWidth={4} />
          <rect x={-150} y={-260} width={300} height={110} rx={10} fill="#fff6e0" stroke={INK} strokeWidth={6} />
          <text x={0} y={-192} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={text && text.length > 10 ? 34 : 46} fill={INK}>{text ?? ""}</text>
        </g>
      );
      break;
  }
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{body}</g>;
};
