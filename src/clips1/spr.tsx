import React from "react";
import { interpolate, Easing, staticFile } from "remotion";
import { W } from "../twd3/kit";

const SIZE: Record<string, [number, number]> = {
  rick: [195, 663], shane: [214, 647], lori: [155, 610], carl: [133, 501], glenn: [170, 607], daryl: [187, 634],
  carol: [149, 599], andrea: [152, 597], dale: [181, 629], tdog: [201, 640], merle: [188, 644],
};
export type SprP = {
  n: keyof typeof SIZE | string; x: number; t: number; y?: number; h?: number;
  in?: number; from?: number; flip?: boolean; out?: number; to?: number; run?: boolean; hop?: number; alpha?: number; quiet?: boolean; dur?: number;
};
const ease = Easing.bezier(0.3, 0, 0.2, 1);
/** Marioneta: la misma ilustración recortada en cabeza, torso, brazos y piernas, cada parte con su giro. */
const seed = (n: string) => [...n].reduce((a, c) => a + c.charCodeAt(0), 0);
export const Rig: React.FC<{ href: string; w: number; h: number; t: number; walk: number; talk?: boolean; zombie?: boolean; id: string }> = ({ href, w, h, t, walk, talk = true, zombie }) => {
  const k = seed(href);
  const ph = t * (zombie ? 4 : 8);
  const legA = walk * Math.sin(ph) * (zombie ? 12 : 20);
  // gestos al hablar: cada personaje con su ritmo
  const g = talk ? Math.max(0, Math.sin(t * 1.3 + k)) ** 3 : 0;
  const armL = walk * -Math.sin(ph) * 16 + Math.sin(t * 1.7 + k) * 3 + g * 22;
  const armR = walk * Math.sin(ph) * 16 - Math.sin(t * 1.5 + k * 2) * 3 - (talk ? Math.max(0, Math.sin(t * 1.1 + k * 3)) ** 3 * 14 : 0);
  const head = Math.sin(t * 1.9 + k) * 4 + (talk ? Math.sin(t * 7 + k) * 2.5 : 0) + (zombie ? Math.sin(t * 2.3) * 7 : 0);
  const nod = talk ? Math.abs(Math.sin(t * 6 + k)) * 3 : 0;
  const x0 = -w / 2, y0 = -h;
  const U = (u: number) => x0 + u * w, V = (v: number) => y0 + v * h;
  const part = (cid: string, u0: number, v0: number, u1: number, v1: number, rot: number, pu: number, pv: number, dy = 0) => (
    <g transform={`translate(0 ${dy}) rotate(${rot} ${U(pu)} ${V(pv)})`}>
      <clipPath id={cid}><rect x={U(u0)} y={V(v0)} width={(u1 - u0) * w} height={(v1 - v0) * h} /></clipPath>
      <image href={href} x={x0} y={y0} width={w} height={h} clipPath={`url(#${cid})`} />
    </g>
  );
  const id = `r${k}${Math.round(w)}`;
  return (
    <g>
      {part(id + "ll", -0.2, 0.5, 0.5, 1.05, legA, 0.42, 0.52)}
      {part(id + "lr", 0.5, 0.5, 1.2, 1.05, -legA, 0.58, 0.52)}
      {part(id + "to", 0.2, 0.17, 0.8, 0.56, walk * Math.sin(ph * 2) * 1.5, 0.5, 0.55)}
      {part(id + "al", -0.3, 0.17, 0.3, 0.62, armL, 0.27, 0.21)}
      {part(id + "ar", 0.7, 0.17, 1.3, 0.62, armR, 0.73, 0.21)}
      {part(id + "hd", -0.3, -0.05, 1.3, 0.2, head, 0.5, 0.19, nod)}
    </g>
  );
};

/** Personaje recortado de la ilustración: entra deslizando, respira, se mueve. */
export const Spr: React.FC<SprP> = ({ n, x, t, y = 1600, h, in: tin = 0, from, flip, out, to, run, hop, alpha = 1, quiet, dur }) => {
  const DUR = dur ?? (run ? 0.7 : 1.1);
  const [w0, h0] = SIZE[n];
  const H = (h ?? 760) * (n === "carl" ? 0.8 : 1) * (h0 / 650);
  const Wd = (H * w0) / h0;
  let cx = from === undefined ? x : interpolate(t, [tin, tin + DUR], [from, x], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  if (out !== undefined && to !== undefined) cx = interpolate(t, [out, out + DUR], [cx, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const moving = (from !== undefined && t > tin && t < tin + DUR) || (out !== undefined && t > out && t < out + DUR);
  const step = moving ? Math.abs(Math.sin(t * 8)) * (run ? 22 : 10) : 0;
  const breathe = 1 + Math.sin(t * 2.2 + x) * 0.008;
  const jump = hop !== undefined && t > hop && t < hop + 0.5 ? Math.sin(((t - hop) / 0.5) * Math.PI) * 60 : 0;
  const op = from === undefined && tin > 0 ? interpolate(t, [tin, tin + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const tilt = moving ? Math.sin(t * 8) * 2 + (run ? 6 : 0) * Math.sign((out !== undefined && t > out ? (to ?? 0) - cx : x - (from ?? x))) : Math.sin(t * 0.9 + x) * 1.2;
  const walk = moving ? (run ? 1.3 : 1) : 0;
  return (
    <g opacity={op * alpha} transform={`translate(${cx} ${y - step - jump}) rotate(${tilt}) scale(${flip ? -1 : 1} ${breathe})`}>
      <ellipse cx={0} cy={step + jump} rx={Wd * 0.45} ry={14} fill="rgba(0,0,0,0.35)" />
      <Rig href={staticFile(`t1clips/${n}.png`)} w={Wd} h={H} t={t} walk={walk} talk={!quiet && !moving} id={n} />
    </g>
  );
};
export const Sprs: React.FC<{ t: number; list: Omit<SprP, "t">[] }> = ({ t, list }) => (
  <W>{[...list].sort((a, b) => (a.y ?? 1600) - (b.y ?? 1600)).map((p, i) => <Spr key={i} {...p} t={t} />)}</W>
);

const PSIZE: Record<string, [number, number]> = {
  rv: [489, 300], caballo: [273, 295], tanque: [465, 259], patrullero: [471, 223], zombi1: [167, 347], zombi2: [176, 346], carpa2: [250, 151],
  zombi3: [148, 334], mochila: [275, 323], carpa: [313, 186], reptante: [343, 306], fogata: [291, 179], bate: [258, 281], hacha: [273, 277],
  bidon: [210, 276], caballo_corre: [339, 273], ballesta: [351, 264], latas: [245, 257],
};
export type PropP = { n: string; x: number; y?: number; w: number; in?: number; from?: number; dur?: number; flip?: boolean; shamble?: boolean; alpha?: number };
/** Objeto o muerto recortado de la ilustración de props. Los muertos (shamble) se balancean al caminar. */
export const Prop: React.FC<PropP & { t: number }> = ({ n, x, y = 1600, w, t, in: tin = 0, from, dur = 1.2, flip, shamble, alpha = 1 }) => {
  const [w0, h0] = PSIZE[n];
  const H = (w * h0) / w0;
  const cx = from === undefined ? x : interpolate(t, [tin, tin + dur], [from, x], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: shamble ? undefined : ease });
  const op = interpolate(t, [tin, tin + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sway = shamble ? Math.sin(t * 3 + x) * 4 : 0;
  const bob = shamble ? Math.abs(Math.sin(t * 3 + x)) * 8 : n === "caballo_corre" ? Math.abs(Math.sin(t * 12)) * 18 : 0;
  return (
    <g opacity={op * alpha} transform={`translate(${cx} ${y - bob}) rotate(${sway}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={bob} rx={w * 0.42} ry={12} fill="rgba(0,0,0,0.3)" />
      {n.startsWith("zombi") ? <Rig href={staticFile(`t1clips/props/${n}.png`)} w={w} h={H} t={t} walk={1} talk={false} zombie id={n} /> : <image href={staticFile(`t1clips/props/${n}.png`)} x={-w / 2} y={-H} width={w} height={H} />}
    </g>
  );
};
export const Props: React.FC<{ t: number; list: PropP[] }> = ({ t, list }) => (
  <W>{[...list].sort((a, b) => (a.y ?? 1600) - (b.y ?? 1600)).map((p, i) => <Prop key={i} {...p} t={t} />)}</W>
);
