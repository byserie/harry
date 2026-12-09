import React from "react";
import { mix } from "./Duran";
import type { DuranProps } from "./Duran";

/**
 * Personaje del canal (versión detallada): explorador desastroso.
 * Sellos: antiparras en la frente, curita en el cachete y un cronómetro gigante en la muñeca.
 * Mismos props que Duran para poder reemplazarlo en todas las escenas. Pies en (0,0), ~660 de alto.
 */
export type HeroPal = { jacket: string; stripe: string; pants: string; boots: string; lens: string; hair: string; skin: string; iris: string };

export const HERO_PALS: Record<string, HeroPal> = {
  rojo: { jacket: "#e8392f", stripe: "#ffffff", pants: "#27324f", boots: "#4a2f22", lens: "#ffb21e", hair: "#3a2416", skin: "#f3c19b", iris: "#6b4a2b" },
  amarillo: { jacket: "#ffc21a", stripe: "#1b1b2f", pants: "#2b2f3a", boots: "#3a2a20", lens: "#3fd0ff", hair: "#3a2416", skin: "#f3c19b", iris: "#6b4a2b" },
  celeste: { jacket: "#22a9e0", stripe: "#ffffff", pants: "#24305a", boots: "#5a3a26", lens: "#ff7a2f", hair: "#b8461f", skin: "#f6cfae", iris: "#3f7a3a" },
};

export let HERO_DEFAULT: HeroPal = HERO_PALS.rojo;

const INK = "#1b1b2f";
const rad = (d: number) => (d * Math.PI) / 180;
const dk = (c: string, k = 0.22) => mix(c, "#1b1b2f", k);
const lt = (c: string, k = 0.35) => mix(c, "#ffffff", k);

const ARMS: Record<string, [number, number, number, number]> = {
  idle: [10, 10, 10, 10],
  wave: [10, 10, 150, 35],
  point: [10, 10, 92, 0],
  arms: [150, 25, 150, 25],
  shrug: [62, -85, 62, -85],
  watch: [10, 10, 45, 120],
  flail: [130, 40, 160, -30],
  hug: [40, 100, 40, 100],
  limp: [4, 0, 4, 0],
};

type ArmP = { side: 1 | -1; a: number; b: number; pal: HeroPal; skin: string; jacket: string; watch?: boolean; t: number };

const Arm: React.FC<ArmP> = ({ side, a, b, pal, skin, jacket, watch, t }) => {
  const sx = side * 84;
  const sy = -336;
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
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={jacket} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={dk(jacket, 0.18)} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${side * 8} 4)`} opacity={0.7} />
      <line x1={s1x} y1={s1y} x2={s2x} y2={s2y} stroke={pal.stripe} strokeWidth={36} />
      {/* puño */}
      <circle cx={cx} cy={cy} r={21} fill={dk(jacket, 0.12)} stroke={INK} strokeWidth={6} />
      {/* mano con pulgar */}
      <g transform={`translate(${hx} ${hy}) rotate(${handAng})`}>
        <ellipse cx={0} cy={6} rx={21} ry={24} fill={skin} stroke={INK} strokeWidth={6} />
        <ellipse cx={side * -16} cy={-2} rx={9} ry={14} fill={skin} stroke={INK} strokeWidth={5} transform={`rotate(${side * 30} ${side * -16} -2)`} />
        <path d="M -10 18 q 10 6 20 0" stroke={dk(skin, 0.35)} strokeWidth={3} fill="none" />
      </g>
      {watch && (
        <g transform={`translate(${cx} ${cy})`}>
          <rect x={-26} y={-10} width={52} height={20} rx={6} fill="#2b2f3a" stroke={INK} strokeWidth={4} transform={`rotate(${handAng})`} />
          <rect x={-7} y={-46} width={14} height={9} rx={2} fill="#e8463c" stroke={INK} strokeWidth={3} />
          <circle r={30} fill="#d9e1ea" stroke={INK} strokeWidth={5} />
          <circle r={22} fill="#fff" />
          <line x1={0} y1={0} x2={Math.sin(t * 6.28) * 16} y2={-Math.cos(t * 6.28) * 16} stroke="#e8463c" strokeWidth={4} strokeLinecap="round" />
          <circle cx={-9} cy={-11} r={5} fill="#fff" opacity={0.9} />
        </g>
      )}
    </g>
  );
};

export const Hero: React.FC<DuranProps & { hpal?: HeroPal }> = (p) => {
  const {
    t, x, y, s = 1, face = 1, pose = "idle", expr = "neutral", talk = 0, puff = 0, frost = 0, burn = 0,
    squash = 0, wind = 0, bubbles = 0, rot = 0, walk = 0, opacity = 1, look = 0, hpal = HERO_DEFAULT,
  } = p;
  const pal = hpal;
  let skin = mix(pal.skin, "#bfe3f5", frost * 0.8);
  skin = mix(skin, "#e8693f", burn * 0.5);
  const jacket = mix(mix(pal.jacket, "#c8f0f5", frost * 0.35), "#4a3a30", burn * 0.45);
  const hair = mix(pal.hair, "#d8eef9", frost * 0.6);
  const bob = Math.sin(t * 2.4) * 4 * (1 - squash);
  const sx = 1 + 0.18 * squash + 0.06 * puff;
  const sy = 1 - 0.3 * squash;
  const hrx = 106 * (1 + 0.15 * puff);
  const hry = 116 * (1 + 0.12 * puff);
  const hy = -478;
  const [la, lb, ra, rb] = ARMS[pose] ?? ARMS.idle;
  const flap = pose === "flail" || wind > 0 ? Math.sin(t * 18) * 14 : pose === "wave" ? Math.sin(t * 10) * 18 : 0;
  const sway = pose === "idle" ? Math.sin(t * 1.7) * 3 : 0;
  const lean = wind * 14 * (1 + 0.2 * Math.sin(t * 9));
  const step = walk ? Math.sin(walk * Math.PI * 2) : 0;
  const blink = t % 3.9 < 0.12 ? 0.1 : 1;
  const jit = expr === "cold" ? Math.sin(t * 60) * 2.5 : 0;
  const lx = look * 7;
  const tw = 1 + 0.3 * puff;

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
  } else {
    const wide = expr === "shocked" || expr === "scared";
    const ir = wide ? 11 : 15;
    const lid = expr === "smug" ? 0.45 : expr === "pain" ? 0.35 : 0;
    eyes = [-40, 40].map((ex, i) => (
      <g key={ex} transform={`translate(${ex} ${eyeY}) scale(1 ${blink})`}>
        <ellipse rx={wide ? 27 : 25} ry={wide ? 33 : 30} fill="#fff" stroke={INK} strokeWidth={5} />
        <circle cx={lx + (i ? -2 : 2)} cy={3} r={ir} fill={pal.iris} />
        <circle cx={lx + (i ? -2 : 2)} cy={3} r={ir * 0.55} fill={INK} />
        <circle cx={lx + (i ? -2 : 2) + 5} cy={-4} r={4.5} fill="#fff" />
        <circle cx={lx + (i ? -2 : 2) - 4} cy={8} r={2} fill="#fff" />
        {lid > 0 && <path d={`M -27 -32 L 27 -32 L 27 ${-32 + 64 * lid} Q 0 ${-24 + 64 * lid} -27 ${-32 + 64 * lid} Z`} fill={skin} stroke={INK} strokeWidth={5} />}
        <path d={`M -26 -6 Q 0 -${wide ? 40 : 36} 26 -6`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    ));
  }
  const up = expr === "scared" || expr === "shocked" ? -14 : expr === "pain" ? 4 : 0;
  const tilt = expr === "scared" || expr === "pain" || expr === "cold" ? 12 : expr === "smug" ? -10 : expr === "happy" ? -4 : 0;
  const brows =
    expr === "dead" || expr === "dizzy" ? null : (
      <g fill={hair} stroke={INK} strokeWidth={4}>
        <path d={`M -66 ${eyeY - 46 + up - tilt * 0.5} Q -42 ${eyeY - 60 + up} -16 ${eyeY - 44 + up + tilt * 0.5} L -18 ${eyeY - 36 + up + tilt * 0.5} Q -42 ${eyeY - 50 + up} -64 ${eyeY - 38 + up - tilt * 0.5} Z`} />
        <path d={`M 66 ${eyeY - 46 + up - tilt * 0.5} Q 42 ${eyeY - 60 + up} 16 ${eyeY - 44 + up + tilt * 0.5} L 18 ${eyeY - 36 + up + tilt * 0.5} Q 42 ${eyeY - 50 + up} 64 ${eyeY - 38 + up - tilt * 0.5} Z`} />
      </g>
    );

  // ---------------- boca
  const my = hy + 66;
  const open = Math.max(0, talk);
  let mouth: React.ReactNode;
  if (expr === "dead") {
    mouth = (
      <g>
        <path d={`M -26 ${my} q 26 -10 52 0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d={`M 2 ${my - 3} q 4 30 18 22 q 8 -6 4 -22`} fill="#ff7a8a" stroke={INK} strokeWidth={5} />
      </g>
    );
  } else if (expr === "shocked" || (expr === "scared" && open < 0.3)) {
    mouth = (
      <g>
        <ellipse cx={0} cy={my + 4} rx={expr === "shocked" ? 20 : 15} ry={expr === "shocked" ? 26 : 14} fill="#5a1626" stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={my + 12} rx={9} ry={5} fill="#ff7a8a" />
      </g>
    );
  } else if (expr === "pain" || expr === "cold") {
    mouth = (
      <g transform={`translate(${jit} 0)`}>
        <path d={`M -34 ${my - 10} Q 0 ${my - 18} 34 ${my - 10} L 30 ${my + 14} Q 0 ${my + 20} -30 ${my + 14} Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <line x1={-32} y1={my + 2} x2={32} y2={my + 2} stroke={INK} strokeWidth={4} />
        {[-16, 0, 16].map((v) => (
          <line key={v} x1={v} y1={my - 14} x2={v} y2={my + 16} stroke={INK} strokeWidth={3} />
        ))}
      </g>
    );
  } else if (expr === "happy" || open > 0.05 || expr === "talk") {
    const o = expr === "happy" ? 1 : Math.max(0.2, open);
    mouth = (
      <g>
        <path d={`M -36 ${my - 8} Q 0 ${my + 4 + 40 * o} 36 ${my - 8} Q 0 ${my - 2} -36 ${my - 8} Z`} fill="#5a1626" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M -28 ${my - 5} Q 0 ${my + 4} 28 ${my - 5} L 26 ${my + 2} Q 0 ${my + 9} -26 ${my + 2} Z`} fill="#fff" />
        <ellipse cx={4} cy={my + 6 + 22 * o} rx={13} ry={6 * o} fill="#ff7a8a" />
      </g>
    );
  } else if (expr === "smug") {
    mouth = <path d={`M -24 ${my + 2} q 30 14 52 -10`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
  } else {
    mouth = <path d={`M -24 ${my - 2} q 24 18 48 0`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }

  const legL = `M -36 -170 L ${-40 + step * 26} -34`;
  const legR = `M 36 -170 L ${40 - step * 26} -34`;
  const tuft = wind * 30 + Math.sin(t * (wind ? 20 : 2)) * (wind ? 12 : 3);

  const Boot = ({ bx }: { bx: number }) => (
    <g transform={`translate(${bx} 0)`}>
      <path d="M -30 -46 L 26 -46 L 30 -22 Q 62 -18 60 -4 L 60 4 L -36 4 L -36 -20 Z" fill={pal.boots} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-38} y={-6} width={100} height={14} rx={5} fill={lt(pal.boots, 0.55)} stroke={INK} strokeWidth={5} />
      <path d="M -16 -40 l 26 0 M -16 -30 l 26 0" stroke={lt(pal.boots, 0.4)} strokeWidth={4} />
    </g>
  );

  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * face * sx} ${s * sy}) translate(0 ${bob})`}>
      <g transform={`rotate(${lean + sway} 0 -160)`}>
        {/* piernas */}
        {[legL, legR].map((d, i) => (
          <g key={i}>
            <path d={d} stroke={INK} strokeWidth={56} strokeLinecap="round" fill="none" />
            <path d={d} stroke={pal.pants} strokeWidth={44} strokeLinecap="round" fill="none" />
            <path d={d} stroke={dk(pal.pants, 0.3)} strokeWidth={14} strokeLinecap="round" fill="none" transform="translate(12 0)" opacity={0.6} />
          </g>
        ))}
        <Boot bx={-44 + step * 26} />
        <Boot bx={44 - step * 26} />
        {/* campera */}
        <path
          d={`M ${-84 * tw} -350 Q 0 -372 ${84 * tw} -350 Q ${96 * tw} -260 ${80 * tw} -160 Q 0 -146 ${-80 * tw} -160 Q ${-96 * tw} -260 ${-84 * tw} -350 Z`}
          fill={jacket}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <path d={`M ${30 * tw} -356 Q ${88 * tw} -330 ${80 * tw} -162 Q ${50 * tw} -154 ${30 * tw} -152 Z`} fill={dk(jacket, 0.2)} opacity={0.75} />
        <path d={`M ${-70 * tw} -330 Q ${-74 * tw} -260 ${-66 * tw} -200`} stroke={lt(jacket)} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
        <rect x={-80 * tw} y={-182} width={160 * tw} height={22} rx={8} fill={dk(jacket, 0.25)} stroke={INK} strokeWidth={5} />
        <line x1={0} y1={-352} x2={0} y2={-160} stroke={INK} strokeWidth={5} />
        {[-320, -290, -260, -230, -200].map((v) => (
          <line key={v} x1={-5} y1={v} x2={5} y2={v} stroke="#c9d1db" strokeWidth={3} />
        ))}
        <path d={`M ${-60 * tw} -250 L ${-26 * tw} -250 L ${-26 * tw} -215 L ${-60 * tw} -215 Z`} fill={dk(jacket, 0.1)} stroke={INK} strokeWidth={4} />
        {/* cuello + remera */}
        <path d="M -30 -356 L 0 -318 L 30 -356 Z" fill="#f4f4f4" stroke={INK} strokeWidth={5} />
        <path d="M -62 -364 L -26 -360 L 0 -318 L -40 -332 Z" fill={dk(jacket, 0.1)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 62 -364 L 26 -360 L 0 -318 L 40 -332 Z" fill={dk(jacket, 0.1)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-18} y={-384} width={36} height={30} fill={dk(skin, 0.12)} />
        <Arm side={-1} a={la + (pose === "flail" ? flap : 0)} b={lb} pal={pal} skin={skin} jacket={jacket} t={t} />
        <Arm side={1} a={ra + flap} b={rb} pal={pal} skin={skin} jacket={jacket} watch t={t} />
        {/* cabeza */}
        <g transform={`translate(${jit} 0)`}>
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
          {/* sombra lateral de la cara */}
          <path d={`M ${hrx * 0.55} ${hy - 70} C ${hrx * 1.05} ${hy - 30}, ${hrx * 0.95} ${hy + 70}, ${hrx * 0.3} ${hy + hry - 4} C ${hrx * 0.8} ${hy + 60}, ${hrx * 0.85} ${hy - 20}, ${hrx * 0.55} ${hy - 70} Z`} fill={dk(skin, 0.14)} opacity={0.8} />
          {/* pelo */}
          <path
            d={`M ${-hrx - 8} ${hy - 20} C ${-hrx - 20} ${hy - 150}, ${-40} ${hy - 190}, 10 ${hy - 175} C ${60} ${hy - 200}, ${hrx + 30} ${hy - 150}, ${hrx + 8} ${hy - 20} C ${hrx - 10} ${hy - 70}, ${hrx - 40} ${hy - 90}, ${40} ${hy - 96} L 22 ${hy - 70} L 0 ${hy - 96} L -30 ${hy - 72} L -50 ${hy - 98} C ${-hrx + 30} ${hy - 90}, ${-hrx + 4} ${hy - 70}, ${-hrx - 8} ${hy - 20} Z`}
            fill={hair}
            stroke={INK}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <path
            d={`M -10 ${hy - 172} C ${-20 + tuft * 0.3} ${hy - 250}, ${40 + tuft} ${hy - 270}, ${78 + tuft} ${hy - 230} C ${50 + tuft * 0.7} ${hy - 238}, ${30} ${hy - 214}, ${24} ${hy - 176} Z`}
            fill={hair}
            stroke={INK}
            strokeWidth={6}
          />
          <path d={`M -50 ${hy - 150} q 30 -22 60 -16`} stroke={lt(hair, 0.35)} strokeWidth={7} fill="none" strokeLinecap="round" />
          {/* antiparras en la frente */}
          <path d={`M ${-hrx - 4} ${hy - 72} Q 0 ${hy - 100} ${hrx + 4} ${hy - 72}`} stroke="#2b2f3a" strokeWidth={18} fill="none" />
          {[-38, 38].map((gx) => (
            <g key={gx} transform={`translate(${gx} ${hy - 92})`}>
              <ellipse rx={36} ry={26} fill="#8c96a8" stroke={INK} strokeWidth={6} />
              <ellipse rx={26} ry={18} fill={pal.lens} stroke={INK} strokeWidth={4} />
              <path d="M -16 -6 q 8 -8 18 -8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
            </g>
          ))}
          <rect x={-8} y={hy - 98} width={16} height={12} rx={4} fill="#8c96a8" stroke={INK} strokeWidth={4} />
          {eyes}
          {brows}
          {/* nariz */}
          <path d={`M -6 ${hy + 20} Q 6 ${hy + 14} 14 ${hy + 28} Q 10 ${hy + 40} -4 ${hy + 38}`} fill={dk(skin, 0.12)} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {/* pecas */}
          {[[-58, 30], [-48, 40], [-66, 42], [52, 30], [62, 40]].map(([a, b], i) => (
            <circle key={i} cx={a} cy={hy + b} r={3.2} fill={dk(skin, 0.35)} />
          ))}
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
          {(puff > 0.05 || expr === "happy" || expr === "smug") && (
            <>
              <ellipse cx={-62} cy={hy + 50} rx={18 + 10 * puff} ry={11 + 6 * puff} fill="#ff8d8d" opacity={0.4 + 0.3 * puff} />
              <ellipse cx={58} cy={hy + 64} rx={14 + 10 * puff} ry={9 + 6 * puff} fill="#ff8d8d" opacity={0.3 + 0.3 * puff} />
            </>
          )}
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
