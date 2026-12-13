import React from "react";
import { interpolate, Easing, staticFile } from "remotion";
import { W } from "../twd3/kit";

const SIZE: Record<string, [number, number]> = {
  rick: [195, 663], shane: [214, 647], lori: [155, 610], carl: [133, 501], glenn: [170, 607], daryl: [187, 634],
  carol: [149, 599], andrea: [152, 597], dale: [181, 629], tdog: [201, 640], merle: [188, 644],
};
export type SprP = {
  n: keyof typeof SIZE | string; x: number; t: number; y?: number; h?: number;
  in?: number; from?: number; flip?: boolean; out?: number; to?: number; run?: boolean; hop?: number; alpha?: number;
};
const ease = Easing.bezier(0.3, 0, 0.2, 1);
/** Personaje recortado de la ilustración: entra deslizando, respira, se mueve. */
export const Spr: React.FC<SprP> = ({ n, x, t, y = 1600, h, in: tin = 0, from, flip, out, to, run, hop, alpha = 1 }) => {
  const [w0, h0] = SIZE[n];
  const H = (h ?? 760) * (n === "carl" ? 0.8 : 1) * (h0 / 650);
  const Wd = (H * w0) / h0;
  let cx = from === undefined ? x : interpolate(t, [tin, tin + (run ? 0.7 : 1.1)], [from, x], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  if (out !== undefined && to !== undefined) cx = interpolate(t, [out, out + (run ? 0.7 : 1.1)], [cx, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const moving = (from !== undefined && t > tin && t < tin + 1.1) || (out !== undefined && t > out && t < out + 1.1);
  const step = moving ? Math.abs(Math.sin(t * (run ? 14 : 9))) * (run ? 26 : 14) : 0;
  const breathe = 1 + Math.sin(t * 2.2 + x) * 0.008;
  const jump = hop !== undefined && t > hop && t < hop + 0.5 ? Math.sin(((t - hop) / 0.5) * Math.PI) * 60 : 0;
  const op = from === undefined && tin > 0 ? interpolate(t, [tin, tin + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const tilt = moving ? Math.sin(t * (run ? 14 : 9)) * 2 : 0;
  return (
    <g opacity={op * alpha} transform={`translate(${cx} ${y - step - jump}) rotate(${tilt}) scale(${flip ? -1 : 1} ${breathe})`}>
      <ellipse cx={0} cy={step + jump} rx={Wd * 0.45} ry={14} fill="rgba(0,0,0,0.35)" />
      <image href={staticFile(`t1clips/${n}.png`)} x={-Wd / 2} y={-H} width={Wd} height={H} />
    </g>
  );
};
export const Sprs: React.FC<{ t: number; list: Omit<SprP, "t">[] }> = ({ t, list }) => (
  <W>{[...list].sort((a, b) => (a.y ?? 1600) - (b.y ?? 1600)).map((p, i) => <Spr key={i} {...p} t={t} />)}</W>
);
