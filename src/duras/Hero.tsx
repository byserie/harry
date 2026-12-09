import React from "react";
import { random } from "remotion";
import { mix } from "./Duran";
import type { DuranProps } from "./Duran";

/**
 * Brunito (versión detallada): explorador desastroso.
 * Sellos: curita en el cachete, cronómetro gigante en la muñeca y mochila de expedición.
 * Mismos props que Duran. Pies en (0,0), ~660 de alto.
 * Animación procedural: respira, cambia el peso de pierna, parpadea irregular, mueve los ojos,
 * gesticula y mueve la boca según la voz (talk = apertura por cuadro, act = energía promedio).
 */
export type HeroPal = { jacket: string; stripe: string; pants: string; boots: string; lens: string; hair: string; skin: string; iris: string; pack: string };

export const HERO_PALS: Record<string, HeroPal> = {
  rojo: { jacket: "#e8392f", stripe: "#ffffff", pants: "#27324f", boots: "#4a2f22", lens: "#ffb21e", hair: "#3a2416", skin: "#f3c19b", iris: "#6b4a2b", pack: "#c98a3a" },
  amarillo: { jacket: "#ffc21a", stripe: "#1b1b2f", pants: "#2b2f3a", boots: "#3a2a20", lens: "#3fd0ff", hair: "#3a2416", skin: "#f3c19b", iris: "#6b4a2b", pack: "#4f7a4a" },
  celeste: { jacket: "#22a9e0", stripe: "#ffffff", pants: "#24305a", boots: "#5a3a26", lens: "#ff7a2f", hair: "#b8461f", skin: "#f6cfae", iris: "#3f7a3a", pack: "#c98a3a" },
};

export let HERO_DEFAULT: HeroPal = HERO_PALS.rojo;

const INK = "#1b1b2f";
const rad = (d: number) => (d * Math.PI) / 180;
const dk = (c: string, k = 0.22) => mix(c, "#1b1b2f", k);
const lt = (c: string, k = 0.35) => mix(c, "#ffffff", k);

const ARMS: Record<string, [number, number, number, number]> = {
  idle: [12, 16, 12, 16],
  wave: [12, 16, 150, 35],
  point: [12, 16, 92, 0],
  arms: [150, 25, 150, 25],
  shrug: [62, -85, 62, -85],
  watch: [12, 16, 45, 120],
  flail: [130, 40, 160, -30],
  hug: [40, 100, 40, 100],
  limp: [4, 0, 4, 0],
};

type ArmP = { side: 1 | -1; a: number; b: number; pal: HeroPal; skin: string; jacket: string; watch?: boolean; t: number; dy?: number; mate?: boolean };

/** Mate con bombilla (lo sostiene en la mano). */
const MateCup: React.FC = () => (
  <g transform="translate(0 -20)">
    <path d="M 18 -40 L 38 -92" stroke="#c9ced8" strokeWidth={7} strokeLinecap="round" />
    <path d="M -24 -40 Q -34 0 -18 20 Q 0 32 18 20 Q 34 0 24 -40 Z" fill="#8a5a3a" stroke={INK} strokeWidth={5} />
    <path d="M -24 -40 L 24 -40 L 22 -32 L -22 -32 Z" fill="#c9a24a" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={-40} rx={22} ry={6} fill="#5a8a2a" stroke={INK} strokeWidth={3} />
    <path d="M -14 -24 q 14 7 28 0" stroke="#6b4228" strokeWidth={3} fill="none" />
    <path d="M -14 -6 q -4 -12 2 -22" stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
  </g>
);

const Arm: React.FC<ArmP> = ({ side, a, b, pal, skin, jacket, watch, t, dy = 0, mate }) => {
  const sx = side * 84;
  const sy = -336 + dy;
  const u = 92;
  const f = 86;
  const a1 = rad(a);
  const ex = sx + side * Math.sin(a1) * u;
  const ey = sy + Math.cos(a1) * u;
  const a2 = rad(a + b);
  const hx = ex + side * Math.sin(a2) * f;
  const hy = ey + Math.cos(a2) * f;
  const cx = ex + side * Math.sin(a2) * (f - 22);
  const cy = ey + Math.cos(a2) * (f - 22);
  const d = `M${sx} ${sy} L${ex} ${ey} L${cx} ${cy}`;
  const st = (k: number) => [sx + (ex - sx) * k, sy + (ey - sy) * k];
  const [s1x, s1y] = st(0.45);
  const [s2x, s2y] = st(0.62);
  const handAng = (Math.atan2(hy - ey, hx - ex) * 180) / Math.PI - 90;
  const elbAng = (Math.atan2(ey - sy, ex - sx) * 180) / Math.PI;
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={jacket} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={dk(jacket, 0.2)} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${side * 9} 5)`} opacity={0.75} />
      <path d={d} stroke={lt(jacket, 0.3)} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${side * -11} -3)`} opacity={0.6} />
      <line x1={s1x} y1={s1y} x2={s2x} y2={s2y} stroke={pal.stripe} strokeWidth={36} />
      <line x1={s1x} y1={s1y} x2={s2x} y2={s2y} stroke={dk(pal.stripe, 0.12)} strokeWidth={10} transform={`translate(${side * 9} 4)`} opacity={0.6} />
      {/* pliegues del codo */}
      <g transform={`translate(${ex} ${ey}) rotate(${elbAng})`} stroke={dk(jacket, 0.4)} strokeWidth={3.5} fill="none" strokeLinecap="round">
        <path d="M -10 -8 q 6 4 2 12" />
        <path d="M 2 -10 q 6 5 2 13" />
      </g>
      {/* puño */}
      <circle cx={cx} cy={cy} r={21} fill={dk(jacket, 0.12)} stroke={INK} strokeWidth={6} />
      <path d={`M ${cx - 14} ${cy - 6} q 14 8 28 0`} stroke={dk(jacket, 0.4)} strokeWidth={3} fill="none" />
      {/* mano con pulgar y dedos */}
      <g transform={`translate(${hx} ${hy}) rotate(${handAng})`}>
        <ellipse cx={0} cy={6} rx={21} ry={24} fill={skin} stroke={INK} strokeWidth={6} />
        <ellipse cx={side * -16} cy={-2} rx={9} ry={14} fill={skin} stroke={INK} strokeWidth={5} transform={`rotate(${side * 30} ${side * -16} -2)`} />
        <path d="M -6 14 l 0 14 M 3 15 l 0 14 M 12 12 l 0 12" stroke={dk(skin, 0.4)} strokeWidth={2.6} strokeLinecap="round" />
        <ellipse cx={side * 6} cy={0} rx={6} ry={8} fill={lt(skin, 0.4)} opacity={0.6} />
      </g>
      {mate && (
        <g transform={`translate(${hx} ${hy + 6})`}>
          <MateCup />
          <ellipse cx={0} cy={6} rx={21} ry={20} fill={skin} stroke={INK} strokeWidth={6} />
        </g>
      )}
      {watch && (
        <g transform={`translate(${cx} ${cy})`}>
          <rect x={-26} y={-10} width={52} height={20} rx={6} fill="#2b2f3a" stroke={INK} strokeWidth={4} transform={`rotate(${handAng})`} />
          <rect x={-7} y={-46} width={14} height={9} rx={2} fill="#e8463c" stroke={INK} strokeWidth={3} />
          <rect x={22} y={-36} width={9} height={8} rx={2} fill="#9aa3b5" stroke={INK} strokeWidth={2.5} transform="rotate(40)" />
          <circle r={30} fill="#d9e1ea" stroke={INK} strokeWidth={5} />
          <circle r={22} fill="#fff" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={Math.sin((i / 12) * 6.283) * 18} y1={-Math.cos((i / 12) * 6.283) * 18} x2={Math.sin((i / 12) * 6.283) * (i % 3 ? 20 : 15)} y2={-Math.cos((i / 12) * 6.283) * (i % 3 ? 20 : 15)} stroke={INK} strokeWidth={i % 3 ? 1.5 : 2.5} />
          ))}
          <line x1={0} y1={0} x2={Math.sin(t * 6.28) * 16} y2={-Math.cos(t * 6.28) * 16} stroke="#e8463c" strokeWidth={4} strokeLinecap="round" />
          <circle r={3} fill={INK} />
          <path d="M -16 -10 a 18 18 0 0 1 12 -10" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} />
        </g>
      )}
    </g>
  );
};

export const Hero: React.FC<DuranProps & { hpal?: HeroPal; mate?: boolean; cap?: boolean }> = (p) => {
  const {
    t, x, y, s = 1, face = 1, pose = "idle", expr = "neutral", talk = 0, puff = 0, frost = 0, burn = 0,
    squash = 0, wind = 0, bubbles = 0, rot = 0, walk = 0, opacity = 1, look = 0, hpal = HERO_DEFAULT, act = 0, shadow = true,
  } = p;
  const mate = !!p.mate && (pose === "idle" || pose === "point" || pose === "watch");
  const pal = hpal;
  const alive = expr !== "dead" && expr !== "dizzy";
  const tk = alive ? Math.max(0, Math.min(1, talk)) : 0;
  const A = alive ? Math.max(0, Math.min(1, act)) : 0;
  // ruido suave (suma de senos con fase propia)
  const nz = (k: number, sp: number) => Math.sin(t * sp + k * 1.7) * 0.6 + Math.sin(t * sp * 2.3 + k * 4.1) * 0.4;

  let skin = mix(pal.skin, "#bfe3f5", frost * 0.8);
  skin = mix(skin, "#e8693f", burn * 0.5);
  const jacket = mix(mix(pal.jacket, "#c8f0f5", frost * 0.35), "#4a3a30", burn * 0.45);
  const hair = mix(pal.hair, "#d8eef9", frost * 0.6);
  const pack = mix(pal.pack, "#4a3a30", burn * 0.45);
  const breathe = alive ? Math.sin(t * 2.2) : 0;
  const bob = Math.sin(t * 2.4) * 3 * (1 - squash);
  const sx = 1 + 0.18 * squash + 0.06 * puff;
  const sy = (1 - 0.3 * squash) * (1 - 0.018 * tk);
  const hrx = 106 * (1 + 0.15 * puff);
  const hry = 116 * (1 + 0.12 * puff);
  const hy = -478;
  let [la, lb, ra, rb] = ARMS[pose] ?? ARMS.idle;
  // gestos al hablar
  if (alive && (pose === "idle" || pose === "point" || pose === "shrug")) {
    const g = A * (pose === "idle" ? 1 : 0.4);
    la += g * (22 + 18 * nz(1, 1.3));
    lb += g * (50 + 28 * nz(2, 1.1));
    if (pose !== "point") {
      ra += g * (28 + 22 * nz(3, 1.2)) + tk * 10 * g;
      rb += g * (64 + 30 * nz(4, 0.9)) + tk * 14 * g;
    }
  }
  if (mate) {
    la = 34 + Math.sin(t * 1.3) * 4;
    lb = 112;
  }
  if (alive && pose === "idle") {
    la += Math.sin(t * 2.2 + 0.4) * 2;
    ra += Math.sin(t * 2.2 + 1.1) * 2;
  }
  if (alive && pose === "arms") {
    la += A * 10 * nz(5, 2.2);
    ra += A * 10 * nz(6, 2.0);
  }
  const flap = pose === "flail" || wind > 0 ? Math.sin(t * 18) * 14 : pose === "wave" ? Math.sin(t * 10) * 18 : 0;
  const shift = alive && !walk && pose !== "limp" ? Math.sin(t * 0.55) : 0;
  const sway = pose === "idle" ? Math.sin(t * 1.7) * 2 + shift * 1.6 : shift * 0.8;
  const lean = wind * 14 * (1 + 0.2 * Math.sin(t * 9));
  const step = walk ? Math.sin(walk * Math.PI * 2) : 0;
  // parpadeo irregular (a veces doble)
  const seg = Math.floor(t / 2.6);
  const tb = t - seg * 2.6 - random(`blk${seg}`) * 1.9;
  const dbl = random(`dbl${seg}`) > 0.75;
  const blink = alive && ((tb > 0 && tb < 0.12) || (dbl && tb > 0.22 && tb < 0.32)) ? 0.1 : 1;
  const jit = expr === "cold" ? Math.sin(t * 60) * 2.5 : 0;
  // mirada: saltos rápidos (sacadas) + deriva
  const lseg = Math.floor(t / 1.4);
  const sacc = alive ? (random(`lk${lseg}`) - 0.5) * 9 : 0;
  const lx = look * 7 + sacc;
  const ly = alive ? (random(`ly${lseg}`) - 0.5) * 4 : 0;
  const tw = 1 + 0.3 * puff;
  // cabeza: asiente con las sílabas e inclina con la energía
  const headRot = alive ? A * 5 * nz(7, 0.8) + tk * 2.2 + shift * 1.2 : 0;
  const headDy = -tk * 4 - breathe * 2;
  const upDy = -breathe * 2.2;

  // ---------------- ojos
  const eyeY = hy + 2;
  let eyes: React.ReactNode;
  if (expr === "dead") {
    eyes = [-40, 40].map((ex) => (
      <g key={ex} stroke={INK} strokeWidth={9} strokeLinecap="round">
        <line x1={ex - 17} y1={eyeY - 18} x2={ex + 17} y2={eyeY + 16} />
        <line x1={ex + 17} y1={eyeY - 18} x2={ex - 17} y2={eyeY + 16} />
      </g>
    ));
  } else if (expr === "dizzy") {
    eyes = [-40, 40].map((ex) => (
      <g key={ex} transform={`translate(${ex} ${eyeY}) rotate(${t * 400})`}>
        <circle r={25} fill="#fff" stroke={INK} strokeWidth={5} />
        <path d="M0 0 m-4 0 a4 4 0 1 1 8 0 a9 9 0 1 1 -18 0 a14 14 0 1 1 28 0" stroke={INK} strokeWidth={4} fill="none" />
      </g>
    ));
  } else if (expr === "pain") {
    // dolor tierno: ojos apretados "> <"
    eyes = [-40, 40].map((ex, i) => (
      <path key={ex} d={i ? `M ${ex + 18} ${eyeY - 16} L ${ex - 16} ${eyeY} L ${ex + 18} ${eyeY + 16}` : `M ${ex - 18} ${eyeY - 16} L ${ex + 16} ${eyeY} L ${ex - 18} ${eyeY + 16}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ));
  } else {
    // ojos grandes y brillantes (estilo tierno): el susto se muestra con cejas y boca, no achicando la pupila
    const wide = expr === "shocked" || expr === "scared";
    const ir = 19;
    const lid = expr === "smug" ? 0.32 : 0;
    eyes = [-40, 40].map((ex, i) => {
      const px = lx * 0.8 + (i ? -2 : 2);
      return (
        <g key={ex} transform={`translate(${ex} ${eyeY}) scale(1 ${blink})`}>
          <ellipse rx={wide ? 27 : 25} ry={wide ? 32 : 30} fill="#fff" stroke={INK} strokeWidth={5} />
          <ellipse cx={px} cy={4 + ly} rx={ir} ry={ir * 1.12} fill={pal.iris} />
          <ellipse cx={px} cy={9 + ly} rx={ir * 0.8} ry={ir * 0.6} fill={lt(pal.iris, 0.3)} opacity={0.6} />
          <ellipse cx={px} cy={4 + ly} rx={ir * 0.58} ry={ir * 0.66} fill={INK} />
          <circle cx={px + 7} cy={-5 + ly} r={7} fill="#fff" />
          <circle cx={px - 6} cy={12 + ly} r={3.2} fill="#fff" />
          {lid > 0 && <path d={`M -27 -32 L 27 -32 L 27 ${-32 + 64 * lid} Q 0 ${-24 + 64 * lid} -27 ${-32 + 64 * lid} Z`} fill={skin} stroke={INK} strokeWidth={5} />}
        </g>
      );
    });
  }
  let up = expr === "scared" || expr === "shocked" ? -14 : expr === "pain" ? 4 : 0;
  up -= tk > 0.55 ? (tk - 0.55) * 18 * (0.4 + A) : 0;
  const tilt = expr === "scared" || expr === "pain" || expr === "cold" ? -8 : expr === "smug" ? -4 : expr === "happy" ? -4 : 0;
  const brows =
    expr === "dead" || expr === "dizzy" ? null : (
      <g fill={hair} stroke={INK} strokeWidth={5}>
        <path d={`M -66 ${eyeY - 46 + up - tilt * 0.5} Q -42 ${eyeY - 60 + up} -16 ${eyeY - 44 + up + tilt * 0.5} L -18 ${eyeY - 32 + up + tilt * 0.5} Q -42 ${eyeY - 44 + up} -64 ${eyeY - 34 + up - tilt * 0.5} Z`} />
        <path d={`M 66 ${eyeY - 46 + up - tilt * 0.5} Q 42 ${eyeY - 60 + up} 16 ${eyeY - 44 + up + tilt * 0.5} L 18 ${eyeY - 32 + up + tilt * 0.5} Q 42 ${eyeY - 44 + up} 64 ${eyeY - 34 + up - tilt * 0.5} Z`} />
      </g>
    );

  // ---------------- boca (con lip-sync)
  const my = hy + 66;
  const open = tk;
  // forma de vocal: ancha (e/i) o redonda (o/u), cambia sola mientras habla
  const vowel = 0.5 + 0.5 * nz(8, 7.5);
  let mouth: React.ReactNode;
  const talkMouth = (o: number, smile = 0) => {
    const w = 36 * (0.72 + 0.42 * vowel) * (1 - 0.15 * (1 - o));
    const h = 8 + 44 * o * (1.15 - 0.35 * vowel);
    const c = -8 - smile * 6;
    return (
      <g>
        <path d={`M ${-w} ${my + c} Q 0 ${my + c + h * 1.25 + smile * 10} ${w} ${my + c} Q 0 ${my + c + 4 - smile * 4} ${-w} ${my + c} Z`} fill="#5a1626" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M ${-w * 0.78} ${my + c + 3} Q 0 ${my + c + 11} ${w * 0.78} ${my + c + 3} L ${w * 0.7} ${my + c + 9} Q 0 ${my + c + 17} ${-w * 0.7} ${my + c + 9} Z`} fill="#fff" opacity={o > 0.12 ? 1 : 0} />
        <ellipse cx={3} cy={my + c + h * 0.85} rx={w * 0.38} ry={Math.max(1, 6 * o)} fill="#ff7a8a" />
        <path d={`M ${-w - 4} ${my + c - 2} q -4 -3 -6 -8 M ${w + 4} ${my + c - 2} q 4 -3 6 -8`} stroke={dk(skin, 0.35)} strokeWidth={3} fill="none" strokeLinecap="round" opacity={smile > 0 ? 0.9 : 0.4} />
      </g>
    );
  };
  if (expr === "dead") {
    mouth = (
      <g>
        <path d={`M -26 ${my} q 26 -10 52 0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d={`M 2 ${my - 3} q 4 30 18 22 q 8 -6 4 -22`} fill="#ff7a8a" stroke={INK} strokeWidth={5} />
      </g>
    );
  } else if (expr === "shocked" || expr === "scared") {
    const k = expr === "shocked" ? 1 : 0.55;
    const o = Math.max(k * 0.6, open);
    mouth = (
      <g>
        <ellipse cx={0} cy={my + 4} rx={(13 + 9 * o) * (0.9 + 0.2 * vowel)} ry={8 + 20 * o} fill="#5a1626" stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={my + 6 + 12 * o} rx={9} ry={4 * o + 1} fill="#ff7a8a" />
      </g>
    );
  } else if (expr === "pain" || expr === "cold") {
    if (open > 0.08) {
      mouth = (
        <g transform={`translate(${jit} 0)`}>
          <path d={`M -24 ${my - 4} Q 0 ${my - 14} 24 ${my - 4} Q 26 ${my + 8 + 26 * open} 0 ${my + 10 + 26 * open} Q -26 ${my + 8 + 26 * open} -24 ${my - 4} Z`} fill="#5a1626" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={0} cy={my + 4 + 18 * open} rx={11} ry={4 + 3 * open} fill="#ff7a8a" />
        </g>
      );
    } else {
      mouth = <path transform={`translate(${jit} 0)`} d={`M -30 ${my + 2} q 7.5 -9 15 0 t 15 0 t 15 0 t 15 0`} stroke={INK} strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    }
  } else if (open > 0.04) {
    mouth = talkMouth(open, expr === "happy" || expr === "smug" ? 1 : 0.3);
  } else if (expr === "happy" || expr === "talk") {
    mouth = talkMouth(expr === "happy" ? 0.85 : 0.25, 1);
  } else if (expr === "smug") {
    mouth = <path d={`M -24 ${my + 2} q 30 14 52 -10`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
  } else {
    mouth = (
      <g>
        <path d={`M -24 ${my - 2} q 24 18 48 0`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={`M -10 ${my + 18} q 10 5 20 0`} stroke={dk(skin, 0.3)} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    );
  }

  const hipX = shift * 6;
  const legL = `M ${-36 + hipX} -170 L ${-40 + step * 26} -34`;
  const legR = `M ${36 + hipX} -170 L ${40 - step * 26} -34`;

  const Boot = ({ bx }: { bx: number }) => (
    <g transform={`translate(${bx} 0)`}>
      <path d="M -30 -46 L 26 -46 L 30 -22 Q 62 -18 60 -4 L 60 4 L -36 4 L -36 -20 Z" fill={pal.boots} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M 30 -22 Q 58 -18 58 -6 L 40 -6 Q 40 -16 30 -22 Z" fill={lt(pal.boots, 0.18)} />
      <rect x={-38} y={-6} width={100} height={14} rx={5} fill={lt(pal.boots, 0.55)} stroke={INK} strokeWidth={5} />
      {[-26, -10, 6, 22, 38, 52].map((v) => (
        <line key={v} x1={v} y1={2} x2={v} y2={8} stroke={dk(pal.boots, 0.1)} strokeWidth={3} />
      ))}
      {/* cordones cruzados */}
      <path d="M -18 -42 L 12 -32 M 12 -42 L -18 -32 M -18 -32 L 12 -22 M 12 -32 L -18 -22" stroke={lt(pal.boots, 0.5)} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M 4 -44 q 14 -10 22 -2 M 4 -44 q -4 -14 8 -16" stroke={lt(pal.boots, 0.5)} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </g>
  );

  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * face * sx} ${s * sy})`}>
      {shadow && Math.abs(rot) < 8 && <ellipse cx={0} cy={6} rx={150 * (1 + squash * 0.3)} ry={22} fill="#000" opacity={0.2} />}
      <g transform={`translate(0 ${bob})`}>
        <g transform={`rotate(${lean + sway} 0 -160)`}>
          {/* piernas */}
          {[legL, legR].map((d, i) => (
            <g key={i}>
              <path d={d} stroke={INK} strokeWidth={56} strokeLinecap="round" fill="none" />
              <path d={d} stroke={pal.pants} strokeWidth={44} strokeLinecap="round" fill="none" />
              <path d={d} stroke={dk(pal.pants, 0.3)} strokeWidth={14} strokeLinecap="round" fill="none" transform="translate(12 0)" opacity={0.6} />
              <path d={d} stroke={lt(pal.pants, 0.25)} strokeWidth={4} strokeLinecap="round" fill="none" transform="translate(-13 0)" opacity={0.6} />
            </g>
          ))}
          {/* rodilleras y botamangas */}
          {[-1, 1].map((sd) => {
            const kx = sd * 38 + hipX * 0.5 + (sd < 0 ? step * 13 : -step * 13);
            return (
              <g key={sd}>
                <rect x={kx - 19} y={-118} width={38} height={30} rx={10} fill={dk(pal.pants, 0.18)} stroke={INK} strokeWidth={4} />
                <path d={`M ${kx - 13} -110 l 26 0 M ${kx - 13} -98 l 26 0`} stroke={lt(pal.pants, 0.3)} strokeWidth={2} strokeDasharray="4 4" />
              </g>
            );
          })}
          <Boot bx={-44 + step * 26} />
          <Boot bx={44 - step * 26} />
          <g transform={`translate(${hipX * 0.6} 0)`}>
            {/* mochila (asoma por los costados) */}
            <g transform={`translate(0 ${upDy})`}>
              <rect x={-106 * tw} y={-372} width={212 * tw} height={196} rx={36} fill={pack} stroke={INK} strokeWidth={7} />
              <ellipse cx={0} cy={-378} rx={92 * tw} ry={26} fill={mix(pal.pants, "#5a7a9a", 0.4)} stroke={INK} strokeWidth={6} />
              <path d={`M ${-70 * tw} -386 q 70 -14 140 0`} stroke={lt(mix(pal.pants, "#5a7a9a", 0.4), 0.3)} strokeWidth={4} fill="none" />
              <path d={`M ${-30} -400 l 0 26 M 30 -400 l 0 26`} stroke={dk(pack, 0.35)} strokeWidth={8} />
              {/* termo en el bolsillo lateral */}
              <g transform={`translate(${112 * tw} -250) rotate(8) scale(0.85)`}>
                <rect x={-17} y={-92} width={34} height={110} rx={10} fill="#d9dee6" stroke={INK} strokeWidth={5} />
                <rect x={-9} y={-84} width={6} height={94} rx={3} fill="#ffffff" opacity={0.8} />
                <rect x={-19} y={-112} width={38} height={24} rx={7} fill="#2b2f3a" stroke={INK} strokeWidth={5} />
                <rect x={-12} y={-124} width={24} height={14} rx={4} fill="#2b2f3a" stroke={INK} strokeWidth={4} />
              </g>
              <rect x={84 * tw} y={-262} width={44} height={64} rx={12} fill={dk(pack, 0.12)} stroke={INK} strokeWidth={5} />
            </g>
            {/* campera */}
            <g transform={`translate(0 ${upDy * 0.6})`}>
              <path
                d={`M ${-84 * tw} -350 Q 0 -372 ${84 * tw} -350 Q ${96 * tw} -260 ${80 * tw} -160 Q 0 -146 ${-80 * tw} -160 Q ${-96 * tw} -260 ${-84 * tw} -350 Z`}
                fill={jacket}
                stroke={INK}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              <path d={`M ${30 * tw} -356 Q ${88 * tw} -330 ${80 * tw} -162 Q ${50 * tw} -154 ${30 * tw} -152 Z`} fill={dk(jacket, 0.2)} opacity={0.75} />
              <path d={`M ${-70 * tw} -330 Q ${-74 * tw} -260 ${-66 * tw} -200`} stroke={lt(jacket)} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
              {/* pliegues */}
              <g stroke={dk(jacket, 0.38)} strokeWidth={3.5} fill="none" strokeLinecap="round">
                <path d={`M ${-62 * tw} -200 q 14 -6 26 2`} />
                <path d={`M ${-56 * tw} -186 q 10 -4 18 2`} />
                <path d={`M ${44 * tw} -196 q 12 -8 24 -2`} />
                <path d={`M ${-78 * tw} -318 q 10 12 8 30`} />
                <path d={`M ${78 * tw} -318 q -10 12 -8 30`} />
              </g>
              <rect x={-80 * tw} y={-182} width={160 * tw} height={22} rx={8} fill={dk(jacket, 0.25)} stroke={INK} strokeWidth={5} />
              {/* riñonera en el cinturón */}
              <g transform={`translate(${-66 * tw} -178)`}>
                <rect x={-20} y={-6} width={40} height={34} rx={8} fill={pack} stroke={INK} strokeWidth={4.5} />
                <path d="M -20 6 L 20 6" stroke={dk(pack, 0.35)} strokeWidth={3} />
                <circle cx={0} cy={6} r={3.5} fill="#d9c27a" stroke={INK} strokeWidth={2} />
              </g>
              {/* cierre */}
              <line x1={0} y1={-352} x2={0} y2={-160} stroke={INK} strokeWidth={5} />
              {[-320, -290, -260, -230, -200].map((v) => (
                <line key={v} x1={-5} y1={v} x2={5} y2={v} stroke="#c9d1db" strokeWidth={3} />
              ))}
              <g transform={`translate(0 -272) rotate(${Math.sin(t * 2.4) * 8})`}>
                <rect x={-5} y={0} width={10} height={20} rx={3} fill="#c9d1db" stroke={INK} strokeWidth={3} />
              </g>
              {/* bolsillo */}
              <path d={`M ${22 * tw} -250 L ${56 * tw} -250 L ${56 * tw} -212 L ${22 * tw} -212 Z`} fill={dk(jacket, 0.12)} stroke={INK} strokeWidth={4} />
              <path d={`M ${22 * tw} -250 L ${56 * tw} -250 L ${54 * tw} -238 L ${24 * tw} -238 Z`} fill={dk(jacket, 0.22)} stroke={INK} strokeWidth={3.5} />
              {/* parche con cronómetro */}
              <g transform={`translate(${-34 * tw} -300)`}>
                <circle r={17} fill={pal.stripe} stroke={INK} strokeWidth={4} />
                <circle r={10} fill="none" stroke={jacket} strokeWidth={3} />
                <path d="M 0 -4 L 0 0 L 4 2" stroke={jacket} strokeWidth={2.5} fill="none" strokeLinecap="round" />
                <rect x={-3} y={-17} width={6} height={4} fill={jacket} />
              </g>
              {/* correas de la mochila */}
              {[-1, 1].map((sd) => (
                <g key={sd}>
                  <path d={`M ${sd * 56 * tw} -360 Q ${sd * 64 * tw} -290 ${sd * 60 * tw} -196`} stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
                  <path d={`M ${sd * 56 * tw} -360 Q ${sd * 64 * tw} -290 ${sd * 60 * tw} -196`} stroke={dk(pack, 0.3)} strokeWidth={12} fill="none" strokeLinecap="round" />
                  <rect x={sd * 61 * tw - 10} y={-292} width={20} height={14} rx={3} fill="#d9c27a" stroke={INK} strokeWidth={3} />
                </g>
              ))}
              {/* cuello + remera */}
              <path d="M -30 -356 L 0 -318 L 30 -356 Z" fill="#f4f4f4" stroke={INK} strokeWidth={5} />
              <path d="M -62 -364 L -26 -360 L 0 -318 L -40 -332 Z" fill={dk(jacket, 0.1)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d="M 62 -364 L 26 -360 L 0 -318 L 40 -332 Z" fill={dk(jacket, 0.1)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <rect x={-18} y={-384} width={36} height={30} fill={dk(skin, 0.12)} />
              <rect x={-18} y={-370} width={36} height={14} fill={dk(skin, 0.28)} opacity={0.7} />
            </g>
            <Arm side={-1} a={la + (pose === "flail" ? flap : 0)} b={lb} pal={pal} skin={skin} jacket={jacket} t={t} dy={upDy} mate={mate} />
            <Arm side={1} a={ra + flap} b={rb} pal={pal} skin={skin} jacket={jacket} watch t={t} dy={upDy} />
            {/* cabeza */}
            <g transform={`translate(${jit} ${headDy}) rotate(${headRot} 0 -372)`}>
              {[-1, 1].map((sd) => (
                <g key={sd}>
                  <ellipse cx={sd * (hrx - 6)} cy={hy + 14} rx={20} ry={26} fill={skin} stroke={INK} strokeWidth={6} />
                  <path d={`M ${sd * (hrx - 2)} ${hy + 4} q ${sd * 8} 10 0 22`} stroke={dk(skin, 0.3)} strokeWidth={4} fill="none" />
                </g>
              ))}
              <path
                d={`M ${-hrx} ${hy - 10} C ${-hrx} ${hy - hry * 1.25}, ${hrx} ${hy - hry * 1.25}, ${hrx} ${hy - 10} C ${hrx} ${hy + hry * 0.75}, ${hrx * 0.45} ${hy + hry}, 0 ${hy + hry} C ${-hrx * 0.45} ${hy + hry}, ${-hrx} ${hy + hry * 0.75}, ${-hrx} ${hy - 10} Z`}
                fill={skin}
                stroke={INK}
                strokeWidth={7}
              />
              {/* sombra lateral de la cara + luz */}
              <path d={`M ${hrx * 0.55} ${hy - 70} C ${hrx * 1.05} ${hy - 30}, ${hrx * 0.95} ${hy + 70}, ${hrx * 0.3} ${hy + hry - 4} C ${hrx * 0.8} ${hy + 60}, ${hrx * 0.85} ${hy - 20}, ${hrx * 0.55} ${hy - 70} Z`} fill={dk(skin, 0.14)} opacity={0.8} />
              <ellipse cx={-hrx * 0.55} cy={hy - 40} rx={22} ry={30} fill={lt(skin, 0.4)} opacity={0.35} />
              <path d={`M -26 ${hy + hry - 14} q 26 10 52 0`} stroke={dk(skin, 0.22)} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
              {/* barba de tres días */}
              <defs>
                <clipPath id="heroFace">
                  <path d={`M ${-hrx} ${hy - 10} C ${-hrx} ${hy - hry * 1.25}, ${hrx} ${hy - hry * 1.25}, ${hrx} ${hy - 10} C ${hrx} ${hy + hry * 0.75}, ${hrx * 0.45} ${hy + hry}, 0 ${hy + hry} C ${-hrx * 0.45} ${hy + hry}, ${-hrx} ${hy + hry * 0.75}, ${-hrx} ${hy - 10} Z`} />
                </clipPath>
              </defs>
              <g clipPath="url(#heroFace)">
                <path d={`M ${-hrx} ${hy + 50} Q ${-hrx * 0.62} ${hy + 64} ${-34} ${hy + 60} Q 0 ${hy + 52} 34 ${hy + 60} Q ${hrx * 0.62} ${hy + 64} ${hrx} ${hy + 50} L ${hrx} ${hy + hry + 10} L ${-hrx} ${hy + hry + 10} Z`} fill={mix(skin, hair, 0.28)} opacity={0.5} />
                <path d={`M -30 ${hy + 52} Q 0 ${hy + 42} 30 ${hy + 52} Q 0 ${hy + 50} -30 ${hy + 52} Z`} fill={mix(skin, hair, 0.35)} opacity={0.5} />
              </g>
              {/* rulos que asoman por los costados */}
              {[-1, 1].map((sd) => (
                <g key={`rulo${sd}`} fill={hair} stroke={INK} strokeWidth={4.5}>
                  {[[-62, 15], [-44, 14], [-27, 12]].map(([dy, r], i) => (
                    <circle key={i} cx={sd * (hrx + 2 - i * 3)} cy={hy + dy} r={r} />
                  ))}
                </g>
              ))}
              {eyes}
              {brows}
              {(p.cap ?? true) ? (
                <g>
                  {/* gorra con visera */}
                  <path d={`M ${-hrx - 10} ${hy - 60} C ${-hrx - 8} ${hy - 182}, ${hrx + 8} ${hy - 182}, ${hrx + 10} ${hy - 60} Q 0 ${hy - 76} ${-hrx - 10} ${hy - 60} Z`} fill="#2b3a67" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
                  <path d={`M ${hrx * 0.3} ${hy - 160} C ${hrx * 0.9} ${hy - 148}, ${hrx + 8} ${hy - 110}, ${hrx + 9} ${hy - 64} Q ${hrx * 0.6} ${hy - 70} ${hrx * 0.32} ${hy - 72} Z`} fill="#1f2b52" opacity={0.8} />
                  <path d={`M 0 ${hy - 164} L 0 ${hy - 74}`} stroke="#1f2b52" strokeWidth={4} />
                  <path d={`M ${-hrx * 0.5} ${hy - 150} q ${hrx * 0.25} -18 ${hrx * 0.5} -12`} stroke="#5a6aa8" strokeWidth={7} fill="none" strokeLinecap="round" />
                  <ellipse cx={0} cy={hy - 166} rx={13} ry={7} fill="#e8392f" stroke={INK} strokeWidth={4} />
                  <circle cx={0} cy={hy - 112} r={22} fill="#ffffff" stroke={INK} strokeWidth={4} />
                  <text x={0} y={hy - 102} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#e8392f">B</text>
                  {/* visera: ancha, curva y más clara arriba */}
                  <path d={`M ${-hrx * 1.02} ${hy - 64} Q 0 ${hy - 84} ${hrx * 1.02} ${hy - 64} Q ${hrx * 1.12} ${hy - 50} ${hrx * 0.9} ${hy - 40} Q 0 ${hy - 20} ${-hrx * 0.9} ${hy - 40} Q ${-hrx * 1.12} ${hy - 50} ${-hrx * 1.02} ${hy - 64} Z`} fill="#3d4f8f" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
                  <path d={`M ${-hrx * 0.86} ${hy - 44} Q 0 ${hy - 25} ${hrx * 0.86} ${hy - 44} Q 0 ${hy - 33} ${-hrx * 0.86} ${hy - 44} Z`} fill="#1a2446" />
                  <path d={`M ${-hrx * 0.78} ${hy - 62} Q 0 ${hy - 78} ${hrx * 0.78} ${hy - 62}`} stroke="#6a7cc0" strokeWidth={4} fill="none" strokeDasharray="9 7" />
                  <path d={`M ${-hrx * 0.6} ${hy - 58} Q ${-hrx * 0.2} ${hy - 68} ${hrx * 0.1} ${hy - 66}`} stroke="#8a9ad6" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
                </g>
              ) : (
                <path d={`M ${-hrx - 8} ${hy - 20} C ${-hrx - 20} ${hy - 150}, ${-40} ${hy - 190}, 10 ${hy - 175} C ${60} ${hy - 200}, ${hrx + 30} ${hy - 150}, ${hrx + 8} ${hy - 20} C ${hrx - 10} ${hy - 70}, ${hrx - 40} ${hy - 90}, ${40} ${hy - 96} L 0 ${hy - 96} L -50 ${hy - 98} C ${-hrx + 30} ${hy - 90}, ${-hrx + 4} ${hy - 70}, ${-hrx - 8} ${hy - 20} Z`} fill={hair} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              )}
              {/* nariz */}
              <path d={`M -6 ${hy + 20} Q 6 ${hy + 14} 14 ${hy + 28} Q 10 ${hy + 40} -4 ${hy + 38}`} fill={dk(skin, 0.12)} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <circle cx={2} cy={hy + 24} r={3} fill="#fff" opacity={0.7} />
              {/* rubor suave */}
              <ellipse cx={-60} cy={hy + 52} rx={18 + 10 * puff} ry={10 + 6 * puff} fill="#ff8d8d" opacity={0.18 + 0.4 * puff + (expr === "happy" || expr === "smug" ? 0.25 : 0)} />
              <ellipse cx={56} cy={hy + 64} rx={14 + 10 * puff} ry={8 + 6 * puff} fill="#ff8d8d" opacity={0.14 + 0.4 * puff + (expr === "happy" || expr === "smug" ? 0.2 : 0)} />
              {/* curita */}
              <g transform={`translate(74 ${hy + 34}) rotate(-28)`}>
                <rect x={-30} y={-11} width={60} height={22} rx={10} fill="#f2d2a6" stroke={INK} strokeWidth={4} />
                <rect x={-10} y={-8} width={20} height={16} rx={3} fill="#e6b98a" />
                {[-20, 20].map((v) => (
                  <g key={v}>
                    <circle cx={v - 3} cy={-3} r={1.6} fill="#c9a07a" />
                    <circle cx={v + 3} cy={3} r={1.6} fill="#c9a07a" />
                  </g>
                ))}
              </g>
              {mouth}
              {frost > 0.2 && (
                <g opacity={Math.min(1, (frost - 0.2) * 1.6)} fill="#e9f8ff" stroke="#7fb8d6" strokeWidth={3}>
                  {[-80, -45, -10, 30, 70].map((v, i) => (
                    <path key={v} d={`M ${v - 11} ${hy - 62} l 11 ${24 + (i % 2) * 14} l 11 ${-24 - (i % 2) * 14} Z`} />
                  ))}
                  <path d={`M 0 ${hy + 38} l 6 22 l 6 -22 Z`} />
                </g>
              )}
              {burn > 0.3 && [[-50, -20], [40, 10], [10, 80]].map(([a, b], i) => <circle key={i} cx={a} cy={hy + b} r={11} fill="#3a2a22" opacity={(burn - 0.3) * 0.9} />)}
              {(expr === "pain" || expr === "scared" || burn > 0.4) && alive && (
                <path d={`M ${hrx * 0.8} ${hy - 60 + ((t * 120) % 60)} q 10 16 0 24 q -10 -8 0 -24 Z`} fill="#bfe8ff" stroke={INK} strokeWidth={3.5} opacity={1 - ((t * 2) % 1)} />
              )}
            </g>
          </g>
        </g>
      </g>
      {bubbles > 0.02 &&
        Array.from({ length: 7 }).map((_, i) => {
          const ph = (t * 0.9 + i / 7) % 1;
          return <circle key={i} cx={Math.sin(i * 2.1 + t * 3) * 22 + (i % 2 ? 18 : -14)} cy={my - ph * 150} r={(5 + (i % 3) * 4) * (1 - ph * 0.5)} fill="#e6f7ff" stroke="#7fb8d6" strokeWidth={3} opacity={bubbles * (1 - ph)} />;
        })}
      {burn > 0.05 &&
        Array.from({ length: 6 }).map((_, i) => {
          const ph = (t * 0.5 + i / 6) % 1;
          return <circle key={i} cx={Math.sin(i * 1.7 + t) * 50} cy={hy - hry - 60 - ph * 260} r={20 + ph * 45} fill="#5b5550" opacity={burn * 0.45 * (1 - ph)} />;
        })}
    </g>
  );
};
