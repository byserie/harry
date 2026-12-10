import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Pose } from "../lib/pose";
import { CAST, CharId, INK } from "./cast";
import { FONT } from "../lib/font";
import type { Expression } from "./Stickman";

/**
 * Personaje "con cuerpo" (para Avatar): torso con ropa, brazos y piernas con volumen,
 * cara con ojos de verdad, sombras. Usa la misma cinemática (Pose) que los palitos,
 * así funciona con todo el motor de escenas.
 */
export type Body = {
  kind: "human" | "navi";
  skin: string;
  shade: string;
  top: string | null; // null = torso desnudo (piel)
  bottom: string;
  shoes?: string; // humanos
  hair: string;
  hairStyle: "braid" | "buzz" | "short" | "bob" | "bun" | "long" | "bald" | "wavy" | "shaggy";
  hairHi?: string; // mechones/canas
  beardStyle?: "full" | "stubble"; // barba tupida o de varios días
  lines?: boolean; // arrugas (frente, ojos, surcos)
  eye: string;
  female?: boolean;
  mask?: boolean;
  blind?: boolean;
  bleed?: boolean;
  stripes?: string;
  beads?: string;
  headdress?: string;
  paint?: string; // pintura de guerra
  scar?: boolean;
  bandage?: boolean; // vendaje con sangre en el costado (herida de bala)
  vest?: string;
  tie?: string;
  glasses?: boolean;
  hat?: "sheriff" | "cap" | "bucket";
  hatColor?: string;
  headphones?: string; // color de los audífonos (el protagonista del canal)
  build?: number; // 0 flaco … 1 ancho
  wheelchair?: boolean; // siempre sentado en silla de ruedas
  beard?: string; // color de barba
  sleeveless?: boolean; // brazos al aire (sin mangas)
  belly?: boolean; // panza de embarazada
  oneLeg?: boolean; // le falta la pierna de adelante (pantalón doblado)
  patch?: boolean; // parche en el ojo
  bag?: boolean; // bolsa de tela en la cabeza
};

const NAVI = (o: Partial<Body>): Body => ({
  kind: "navi",
  skin: "#4f9be8",
  shade: "#3477c4",
  top: null,
  bottom: "#7a5232",
  hair: "#121218",
  hairStyle: "braid",
  eye: "#f2c230",
  stripes: "#2a5aa8",
  beads: "#e8e2c8",
  ...o,
});
const HUMAN = (o: Partial<Body>): Body => ({
  kind: "human",
  skin: "#f1c9a5",
  shade: "#d6a47c",
  top: "#4a5d3a",
  bottom: "#33402a",
  shoes: "#1e1e22",
  hair: "#3a2a1a",
  hairStyle: "short",
  eye: "#5a7fa8",
  ...o,
});

export const FIGS: Partial<Record<CharId, Body>> = {
  jake: HUMAN({ top: "#3d4a2e", bottom: "#2b3324", hairStyle: "buzz", build: 0.5, wheelchair: true }),
  jakenavi: NAVI({ beads: "#e8e2c8", build: 0.5 }),
  neytiri: NAVI({ skin: "#58aaee", shade: "#3a88d2", female: true, top: "#c9873e", beads: "#e2553a", headdress: "#e2553a" }),
  grace: HUMAN({ female: true, skin: "#f3d6bd", shade: "#dcb393", top: "#b8a274", bottom: "#5c5a48", hair: "#a34e2a", hairStyle: "bob", eye: "#4a8a5a" }),
  gracenavi: NAVI({ female: true, top: "#b8a274", hairStyle: "bob", hair: "#2a1a14" }),
  quaritch: HUMAN({ skin: "#e3ad88", shade: "#c48c66", top: "#56562f", bottom: "#46462a", hair: "#9a9a90", hairStyle: "buzz", eye: "#8a9aaa", scar: true, build: 1 }),
  quaritchnavi: NAVI({ skin: "#4384c4", shade: "#2c64a0", top: "#4c4c2c", vest: "#3a3a24", bottom: "#3e3e2c", hairStyle: "buzz", build: 0.9 }),
  norm: HUMAN({ top: "#3a7ab8", bottom: "#44485a", hair: "#2a1a10", glasses: true }),
  trudy: HUMAN({ female: true, skin: "#d9a07a", shade: "#b87e58", top: "#5c5c38", bottom: "#46462a", hair: "#161010", hairStyle: "bun", eye: "#5a3a2a" }),
  selfridge: HUMAN({ top: "#f2f2f6", tie: "#2a4a8a", bottom: "#33344a", hair: "#c9a050", eye: "#5a7fa8" }),
  eytukan: NAVI({ skin: "#438cd4", shade: "#2c6cb0", beads: "#e0b030", headdress: "#e0b030", build: 0.7 }),
  moat: NAVI({ female: true, skin: "#4a90d8", shade: "#3070b8", top: "#8a4ab0", beads: "#b06ad8", headdress: "#b06ad8" }),
  tsutey: NAVI({ skin: "#3d86d0", shade: "#2a66ac", paint: "#e04a3a", beads: "#e04a3a", build: 0.7 }),
  recom: NAVI({ skin: "#4384c4", shade: "#2c64a0", top: "#4c4c2c", vest: "#3a3a24", bottom: "#3e3e2c", hairStyle: "buzz", paint: "#2a2a24", build: 0.8 }),
  scoresby: HUMAN({ top: "#2a3a5a", bottom: "#2a2a3a", hair: "#9a9a90", hairStyle: "buzz", eye: "#5a7fa8", build: 0.7 }),
  yo: HUMAN({ top: "#5f7048", bottom: "#4f5f3c", hair: "#5a3a20", hairStyle: "short", eye: "#5a4030", build: 0.6 }),
  dani: HUMAN({ top: "#1f2a4a", bottom: "#2f4a8a", hair: "#5a3a20", hairStyle: "buzz", eye: "#5a4030", build: 0.4, tie: "#e8e8e8" }),
  mama: HUMAN({ female: true, top: "#c8607e", bottom: "#3a3a5a", skin: "#f3d2b6", shade: "#dcb393", hair: "#6a4028", hairStyle: "bob", eye: "#4a7a5a" }),
  papa: HUMAN({ top: "#8a6a3a", bottom: "#3a3a40", skin: "#e8bf9a", shade: "#c99c78", hair: "#a0a098", hairStyle: "short", eye: "#5a7fa8", build: 0.8, glasses: true }),
  vecino: HUMAN({ top: "#5a7a9a", bottom: "#3a3a4a", hair: "#3a2a1a", hairStyle: "short", build: 0.4 }),
  narr: HUMAN({ top: "#3a6ab8", bottom: "#2a3a5a", hair: "#6a4028", hairStyle: "short", eye: "#5a4030", build: 0.5 }),
  ex: HUMAN({ female: true, top: "#d8508a", bottom: "#2a3a6a", skin: "#f3d2b6", shade: "#dcb393", hair: "#7a4a2a", hairStyle: "long", eye: "#4a7a5a" }),
  suegra: HUMAN({ female: true, top: "#8a4ab0", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#5a3a2a", hairStyle: "bun", eye: "#5a4030", build: 0.6, glasses: true }),
  companero: HUMAN({ top: "#c8a03a", bottom: "#3a3a3a", skin: "#e8b48f", hair: "#1a1a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.4 }),
  amigo1: HUMAN({ top: "#3ab88a", bottom: "#d8c8a0", skin: "#d9a07a", shade: "#b87e58", hair: "#2a1a10", hairStyle: "buzz", build: 0.5 }),
  amigo2: HUMAN({ top: "#e8803a", bottom: "#3a5a8a", hair: "#c8903a", hairStyle: "short", build: 0.3 }),
  prota: HUMAN({ top: "#2f6fc0", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.4, shoes: "#a8743a" }),
  guero: HUMAN({ top: "#f4f4f0", bottom: "#3a4a6a", skin: "#f3d2b6", shade: "#dcb393", hair: "#e8c860", hairStyle: "short", eye: "#4a7aa8", build: 0.5, shoes: "#8a5a2a" }),
  flaco: HUMAN({ top: "#4a9a5a", bottom: "#4a4a5a", skin: "#d9a07a", shade: "#b87e58", hair: "#1a1410", hairStyle: "buzz", eye: "#3a2a1a", build: 0.1 }),
  lic: HUMAN({ female: true, top: "#5a5a64", bottom: "#4a4a54", skin: "#f0c8a8", shade: "#d0a080", hair: "#2a1a14", hairStyle: "bun", eye: "#3a2a1a", build: 0.3, tie: "#f0f0f0" }),
  jefe: HUMAN({ top: "#d8c060", bottom: "#3a3a3a", skin: "#d9a07a", shade: "#b87e58", hair: "#2a2a2a", hairStyle: "bald", eye: "#3a2a1a", build: 1 }),
  ramiro: HUMAN({ top: "#c8a030", bottom: "#4a4a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#d8d8d0", hairStyle: "short", eye: "#3a2a1a", build: 0.6, glasses: true, vest: "#5a4a3a" }),
  guardia: HUMAN({ top: "#c8102e", bottom: "#1a1a1a", skin: "#d9a07a", shade: "#b87e58", hair: "#1a1410", hairStyle: "buzz", eye: "#3a2a1a", build: 0.1 }),
  abuelo: HUMAN({ top: "#d8d0c0", bottom: "#4a3a2a", skin: "#e0b090", shade: "#c09070", hair: "#e8e8e0", hairStyle: "short", eye: "#3a2a1a", build: 0.6, vest: "#6a5a4a" }),
  tiarosa: HUMAN({ female: true, top: "#c8507a", bottom: "#3a2a3a", skin: "#f0c8a8", shade: "#d0a080", hair: "#2a1a14", hairStyle: "bun", eye: "#1a1010", build: 0.4 }),
  nino: HUMAN({ top: "#2f6fc0", bottom: "#3a4a6a", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.2 }),
  cajero: HUMAN({ top: "#c8102e", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.3, vest: "#e8202e" }),
  encargado: HUMAN({ top: "#4a5a6a", bottom: "#2a2a2a", skin: "#d9a07a", shade: "#b87e58", hair: "#2a2a2a", hairStyle: "short", eye: "#3a2a1a", build: 0.7 }),
  senora: HUMAN({ female: true, top: "#e8e8e8", bottom: "#e0e0e0", skin: "#e8e4dc", shade: "#c8c4bc", hair: "#101014", hairStyle: "long", eye: "#0a0a0a", build: 0.1, shoes: "#e8e4dc" }),
  cobrador: HUMAN({ top: "#ff7a1a", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.3, vest: "#ff8a2a" }),
  companero2: HUMAN({ top: "#ff7a1a", bottom: "#3a3a3a", skin: "#c89070", shade: "#a87050", hair: "#2a2018", hairStyle: "buzz", eye: "#3a2a1a", build: 0.2, vest: "#ff8a2a" }),
  trailero: HUMAN({ top: "#5a6a7a", bottom: "#2a3a5a", skin: "#d9a07a", shade: "#b87e58", hair: "#2a2018", hairStyle: "buzz", eye: "#3a2a1a", build: 0.6 }),
  senor: HUMAN({ top: "#7a5030", bottom: "#3a3a3a", skin: "#3a3030", shade: "#2a2020", hair: "#1a1410", hairStyle: "short", eye: "#e8e0d0", build: 0.4 }),
  recep: HUMAN({ top: "#3a7a6a", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.3 }),
  duena: HUMAN({ female: true, top: "#8a4a6a", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#9a9a9a", hairStyle: "bun", eye: "#3a2a1a", build: 0.4, glasses: true }),
  traje: HUMAN({ top: "#141418", bottom: "#141418", skin: "#b8b8c0", shade: "#98989f", hair: "#0a0a0a", hairStyle: "short", eye: "#0a0a0a", build: 0.3, tie: "#3a3a3a" }),
  velador: HUMAN({ top: "#3a5a3a", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.4 }),
  ingeniero: HUMAN({ top: "#f4f4f0", bottom: "#3a4a6a", skin: "#e0b090", shade: "#c09070", hair: "#3a2a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.5 }),
  beto: HUMAN({ top: "#a87a4a", bottom: "#4a4a5a", skin: "#c89070", shade: "#a87050", hair: "#2a2018", hairStyle: "buzz", eye: "#3a2a1a", build: 0.6 }),
  guardia2: HUMAN({ top: "#2a4a8a", bottom: "#1a2a4a", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "buzz", eye: "#3a2a1a", build: 0.4 }),
  abuela: HUMAN({ female: true, top: "#6a3a5a", bottom: "#3a2a3a", skin: "#c89070", shade: "#a87050", hair: "#e8e8e0", hairStyle: "braid", eye: "#3a2a1a", build: 0.4 }),
  dueno: HUMAN({ top: "#5a5a4a", bottom: "#3a3a3a", skin: "#e0c0a0", shade: "#c0a080", hair: "#3a3a3a", hairStyle: "short", eye: "#3a2a1a", build: 0.0 }),
  gris: HUMAN({ top: "#8a8a92", bottom: "#6a6a72", skin: "#d8d0c8", shade: "#b8b0a8", hair: "#5a5a5a", hairStyle: "bald", eye: "#0a0a0a", build: 0.3, tie: "#4a4a52" }),
  licha: HUMAN({ female: true, top: "#6a8a7a", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2414", hairStyle: "bob", eye: "#0a0a0a", build: 0.2, glasses: true }),
  ivan: HUMAN({ top: "#4a4a4a", bottom: "#2a2a34", skin: "#d9a07a", shade: "#b87e58", hair: "#1a1410", hairStyle: "short", eye: "#0a0a0a", build: 0.0 }),
  chofer: HUMAN({ top: "#3a3a4a", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.4 }),
  pasajero: HUMAN({ top: "#2a2a34", bottom: "#2a2a34", skin: "#e0c0a0", shade: "#c0a080", hair: "#1a1a1a", hairStyle: "short", eye: "#0a0a0a", build: 0.5, tie: "#c8102e" }),
  repartidor: HUMAN({ top: "#ff6a1a", bottom: "#2a2a34", skin: "#d9a07a", shade: "#b87e58", hair: "#141418", hairStyle: "buzz", eye: "#3a2a1a", build: 0.3 }),
  nino2: HUMAN({ top: "#4ab86a", bottom: "#4ab86a", skin: "#f0d0b0", shade: "#d0b090", hair: "#3a2414", hairStyle: "short", eye: "#0a0a0a", build: 0.1 }),
  efrain: HUMAN({ top: "#e8e0c8", bottom: "#6a5a4a", skin: "#d9a07a", shade: "#b87e58", hair: "#d8d8d0", hairStyle: "short", eye: "#3a2a1a", build: 0.5 }),
  licen: HUMAN({ top: "#2a3a5a", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a3a3a", hairStyle: "short", eye: "#3a2a1a", build: 0.6, tie: "#8a1a1a", glasses: true }),
  gemelo: HUMAN({ top: "#2f6fc0", bottom: "#3a4a6a", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#0a0a0a", build: 0.1 }),
  aerop: HUMAN({ top: "#1a5a8a", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.4, vest: "#e8d020" }),
  trajeo: HUMAN({ top: "#141418", bottom: "#141418", skin: "#d9b090", shade: "#b89070", hair: "#0a0a0a", hairStyle: "buzz", eye: "#000000", build: 0.6, glasses: true, tie: "#2a2a2a" }),
  yobz: HUMAN({ top: "#3a7ad8", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "short", eye: "#3a2a1a", build: 0.4, headphones: "#e8302e" }),
  pancho: HUMAN({ top: "#3a6a9a", bottom: "#2a2a34", skin: "#c89070", shade: "#a87050", hair: "#d0d0c8", hairStyle: "short", eye: "#3a2a1a", build: 0.8 }),
  mayra: HUMAN({ female: true, top: "#5ac8c0", bottom: "#5ac8c0", skin: "#d9a07a", shade: "#b87e58", hair: "#1a1410", hairStyle: "bun", eye: "#3a2a1a", build: 0.3 }),
  ramos: HUMAN({ top: "#6a6a5a", bottom: "#2a2a34", skin: "#f0d0b0", shade: "#d0b090", hair: "#e8c860", hairStyle: "buzz", eye: "#4a6a9a", build: 0.6 }),
  tere: HUMAN({ female: true, top: "#e8641a", bottom: "#2a2a34", skin: "#e0b088", shade: "#c09068", hair: "#9a9aa0", hairStyle: "bun", eye: "#3a2a1a", build: 0.8, glasses: true, vest: "#8a3ab8" }),
  kevin: HUMAN({ top: "#f0c030", bottom: "#3a4a6a", skin: "#e8b48f", shade: "#c99070", hair: "#2a1a10", hairStyle: "short", eye: "#3a2a1a", build: 0.1 }),
  chamarra: HUMAN({ top: "#5a4030", bottom: "#2a2a2a", skin: "#d0c0a8", shade: "#b0a088", hair: "#1a1410", hairStyle: "short", eye: "#3a2a1a", build: 0.4 }),
  rick: HUMAN({ top: "#c8a868", bottom: "#5a4030", skin: "#e8c4a4", shade: "#c9a080", hair: "#5a3a20", hairStyle: "short", eye: "#4a7aa8", build: 0.5, hat: "sheriff", hatColor: "#c8a060" }),
  rickbata: HUMAN({ bandage: true, top: "#c8d8e0", bottom: "#c8d8e0", skin: "#e8c4a4", shade: "#c9a080", hair: "#5a3a20", hairStyle: "short", eye: "#4a7aa8", build: 0.4 }),
  shane: HUMAN({ top: "#5a80c8", bottom: "#2a3a6a", skin: "#e0b890", shade: "#c09870", hair: "#141418", hairStyle: "buzz", eye: "#3a2a1a", build: 0.7, hat: "cap", hatColor: "#2a3a7a" }),
  lori: HUMAN({ female: true, top: "#c84a4a", bottom: "#2a3a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#3a2414", hairStyle: "long", eye: "#4a6a5a", build: 0.2 }),
  carl: HUMAN({ top: "#7aa8e0", bottom: "#2a3a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "short", eye: "#4a7aa8", build: 0.1, hat: "sheriff", hatColor: "#c8a060" }),
  morgan: HUMAN({ vest: "#8a3a2a", top: "#e8e0d0", bottom: "#3a3a3a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "buzz", eye: "#1a1010", build: 0.5 }),
  duane: HUMAN({ top: "#c84a3a", bottom: "#3a3a4a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "buzz", eye: "#1a1010", build: 0.1 }),
  zombi1: HUMAN({ top: "#6a6a5a", bottom: "#4a4a3a", skin: "#8ab07a", shade: "#6a9060", hair: "#3a3a2a", hairStyle: "short", eye: "#f0f0d0", build: 0.4 }),
  zombi2: HUMAN({ female: true, top: "#8a5a6a", bottom: "#4a3a3a", skin: "#90b880", shade: "#709860", hair: "#2a2a1a", hairStyle: "long", eye: "#f0f0d0", build: 0.2 }),
  zombi3: HUMAN({ top: "#4a5a7a", bottom: "#3a3a3a", skin: "#7aa070", shade: "#5a8050", hair: "#1a1a10", hairStyle: "buzz", eye: "#f0f0d0", build: 0.6 }),
  glenn: HUMAN({ top: "#3aa060", bottom: "#2a3a6a", skin: "#f0d0a8", shade: "#d0b088", hair: "#141418", hairStyle: "short", eye: "#1a1010", build: 0.2, hat: "cap", hatColor: "#2a6ab0", tie: "#6a4a2a" }),
  daryl: HUMAN({ top: "#8a7a5a", bottom: "#4a4a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#6a4a2a", hairStyle: "bob", eye: "#4a6a9a", build: 0.5, vest: "#4a3a2a" }),
  merle: HUMAN({ top: "#6a7a6a", bottom: "#3a4a3a", skin: "#e8b48f", shade: "#c99070", hair: "#c8a080", hairStyle: "bald", eye: "#0a0a0a", build: 0.7, glasses: true }),
  andrea: HUMAN({ female: true, top: "#8a4ac8", bottom: "#2a3a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#e8c860", hairStyle: "long", eye: "#4a7aa8", build: 0.2 }),
  amy: HUMAN({ female: true, top: "#e8a0c0", bottom: "#3a4a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#e8c860", hairStyle: "bob", eye: "#4a7aa8", build: 0.1 }),
  dale: HUMAN({ top: "#5a9ad8", bottom: "#a8987a", skin: "#f0d0b0", shade: "#d0b090", hair: "#f0f0f0", hairStyle: "short", eye: "#4a7aa8", build: 0.5, hat: "bucket", hatColor: "#e8e0c0" }),
  jenner: HUMAN({ top: "#f4f4f4", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#7a6a5a", hairStyle: "short", eye: "#3a2a1a", build: 0.4, glasses: true, tie: "#c8302e" }),
  tdog: HUMAN({ top: "#c8c8c8", bottom: "#3a3a4a", skin: "#7a5038", shade: "#5a3a28", hair: "#141418", hairStyle: "bald", eye: "#1a1010", build: 0.8 }),
  jim: HUMAN({ top: "#c8b8a0", bottom: "#4a4a5a", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.3 }),
  carol: HUMAN({ female: true, top: "#8a9ab0", bottom: "#4a4a5a", skin: "#f0d0b0", shade: "#d0b090", hair: "#9a9aa0", hairStyle: "buzz", eye: "#4a7aa8", build: 0.2 }),
  ed: HUMAN({ top: "#6a5a4a", bottom: "#3a3a3a", skin: "#e8b48f", shade: "#c99070", hair: "#5a4a3a", hairStyle: "short", eye: "#3a2a1a", build: 0.8 }),
  vato: HUMAN({ top: "#f4f4f4", bottom: "#2a2a34", skin: "#c89070", shade: "#a87050", hair: "#141418", hairStyle: "buzz", eye: "#1a1010", build: 0.5 }),
  sophia: HUMAN({ female: true, top: "#6aa8e0", bottom: "#4a5a8a", skin: "#f0d0b0", shade: "#d0b090", hair: "#d8b878", hairStyle: "long", eye: "#4a7aa8", build: 0.05 }),
  otis: HUMAN({ top: "#8a7a5a", bottom: "#3a3a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#5a4a3a", hairStyle: "short", eye: "#3a2a1a", build: 1, hat: "cap", hatColor: "#c8b080" }),
  hershel: HUMAN({ top: "#e8e8e0", bottom: "#4a4a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#f4f4f4", hairStyle: "short", eye: "#4a7aa8", build: 0.4, vest: "#6a5a4a" }),
  maggie: HUMAN({ female: true, top: "#5a8a4a", bottom: "#2a3a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "bob", eye: "#4a8a5a", build: 0.2 }),
  patricia: HUMAN({ female: true, top: "#c8a0b8", bottom: "#4a4a5a", skin: "#f0d0b0", shade: "#d0b090", hair: "#8a6a4a", hairStyle: "bun", eye: "#3a2a1a", build: 0.5 }),
  jimmy: HUMAN({ top: "#e0d040", bottom: "#3a4a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#c8a060", hairStyle: "short", eye: "#4a7aa8", build: 0.1 }),
  beth: HUMAN({ female: true, top: "#f0e0a0", bottom: "#4a5a8a", skin: "#f0d0b0", shade: "#d0b090", hair: "#e8d080", hairStyle: "braid", eye: "#4a7aa8", build: 0.1 }),
  randall: HUMAN({ top: "#8a8a6a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#3a2a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.2 }),
  shaneb: HUMAN({ top: "#4a4a4a", bottom: "#2a3a6a", skin: "#e0b890", shade: "#c09870", hair: "#d0a888", hairStyle: "bald", eye: "#3a2a1a", build: 0.7 }),
  michonne: HUMAN({ female: true, top: "#5a5040", bottom: "#3a3a2a", skin: "#5a3a28", shade: "#3a2418", hair: "#141010", hairStyle: "braid", eye: "#1a1010", build: 0.3, vest: "#3a3428" }),
  zsophia: HUMAN({ female: true, top: "#5a7890", bottom: "#3a4a5a", skin: "#90b880", shade: "#709860", hair: "#a89060", hairStyle: "long", eye: "#f0f0d0", build: 0.05 }),
  zshane: HUMAN({ top: "#3a3a3a", bottom: "#2a3a5a", skin: "#90b880", shade: "#709860", hair: "#80a070", hairStyle: "bald", eye: "#f0f0d0", build: 0.7 }),
  rick3: HUMAN({ top: "#c8a868", bottom: "#3a4a6a", skin: "#e8c0a0", shade: "#c99c7c", hair: "#3a2c22", hairHi: "#a8a49c", hairStyle: "wavy", eye: "#5a9ad8", build: 0.5, beard: "#5a5048", beardStyle: "stubble", lines: true }),
  carl3: HUMAN({ top: "#5a7ac0", bottom: "#2a3a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "short", eye: "#4a7aa8", build: 0.12, hat: "sheriff", hatColor: "#c8a060" }),
  lori3: HUMAN({ female: true, top: "#8a96a8", bottom: "#2a3a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#3a2414", hairStyle: "long", eye: "#4a6a5a", build: 0.25, belly: true }),
  lorib: HUMAN({ female: true, top: "#f4f4f4", bottom: "#f4f4f4", skin: "#f4e8e0", shade: "#e0d0c8", hair: "#3a2414", hairStyle: "long", eye: "#4a6a5a", build: 0.2 }),
  daryl3: HUMAN({ top: "#3a3430", bottom: "#4a4a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#6a4a2a", hairStyle: "shaggy", eye: "#4a6a9a", build: 0.5, vest: "#5a4028", sleeveless: true, beard: "#5a3e24", beardStyle: "stubble" }),
  glenn3: HUMAN({ top: "#4a5a6a", bottom: "#2a3a5a", skin: "#f0d0a8", shade: "#d0b088", hair: "#141418", hairStyle: "short", eye: "#1a1010", build: 0.25, hat: "cap", hatColor: "#2a6ab0" , lines: false}),
  hershel3: HUMAN({ top: "#a8c0d8", bottom: "#4a4a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#f4f4f4", hairStyle: "short", eye: "#4a7aa8", build: 0.4, beard: "#f4f4f4", oneLeg: true , lines: true}),
  hershel3b: HUMAN({ top: "#a8c0d8", bottom: "#4a4a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#f4f4f4", hairStyle: "short", eye: "#4a7aa8", build: 0.4, beard: "#f4f4f4" , lines: true}),
  carol3: HUMAN({ female: true, top: "#8a6a4a", bottom: "#3a4a3a", skin: "#f0d0b0", shade: "#d0b090", hair: "#9a9aa0", hairStyle: "buzz", eye: "#4a7aa8", build: 0.2 }),
  gob: HUMAN({ top: "#7a90a8", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#4a3020", hairStyle: "short", eye: "#3a2a1a", build: 0.5 , beard: "#3a3028", beardStyle: "stubble"}),
  gob2: HUMAN({ top: "#7a90a8", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#4a3020", hairStyle: "short", eye: "#3a2a1a", build: 0.5, patch: true , beard: "#3a3028", beardStyle: "stubble"}),
  merle3: HUMAN({ top: "#5a6a4a", bottom: "#3a4a3a", skin: "#e8b48f", shade: "#c99070", hair: "#c8a080", hairStyle: "bald", eye: "#3a2a1a", build: 0.65, beard: "#9a7a5a" , lines: true}),
  milton: HUMAN({ top: "#7a9a5a", bottom: "#6a5a40", skin: "#f0d0b0", shade: "#d0b090", hair: "#7a5030", hairStyle: "short", eye: "#3a2a1a", build: 0.2, glasses: true }),
  martinez: HUMAN({ top: "#3a3a3a", bottom: "#2a2a34", skin: "#c8946a", shade: "#a8744a", hair: "#141418", hairStyle: "buzz", eye: "#1a1010", build: 0.55, beard: "#141418" , lines: false}),
  tyreese: HUMAN({ top: "#8a8a8a", bottom: "#2a2a30", skin: "#5a3a28", shade: "#3a2418", hair: "#141010", hairStyle: "buzz", eye: "#1a1010", build: 0.9 , lines: false}),
  sasha: HUMAN({ female: true, top: "#8a4a4a", bottom: "#2a2a34", skin: "#6a4430", shade: "#4a2c1c", hair: "#141010", hairStyle: "bun", eye: "#1a1010", build: 0.2 }),
  axel: HUMAN({ top: "#e8781a", bottom: "#e8781a", skin: "#e8c4a4", shade: "#c9a080", hair: "#a8a8a8", hairStyle: "short", eye: "#3a2a1a", build: 0.3, beard: "#b8b8b8" , lines: true}),
  oscar: HUMAN({ top: "#e8781a", bottom: "#e8781a", skin: "#7a5038", shade: "#5a3a28", hair: "#141418", hairStyle: "bald", eye: "#1a1010", build: 0.5 }),
  tomas: HUMAN({ top: "#e8781a", bottom: "#e8781a", skin: "#c8946a", shade: "#a8744a", hair: "#141418", hairStyle: "short", eye: "#1a1010", build: 0.6 , lines: false}),
  andrew: HUMAN({ top: "#e8781a", bottom: "#e8781a", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.2 }),
  bigtiny: HUMAN({ top: "#e8781a", bottom: "#e8781a", skin: "#7a5038", shade: "#5a3a28", hair: "#141418", hairStyle: "bald", eye: "#1a1010", build: 1.0 }),
  penny: HUMAN({ female: true, top: "#8ac0e8", bottom: "#8ac0e8", hair: "#5a3a20", hairStyle: "long", build: 0.05, skin: "#90b880", shade: "#709860", eye: "#f0f0d0" }),
  pennyb: HUMAN({ female: true, top: "#8ac0e8", bottom: "#8ac0e8", hair: "#5a3a20", hairStyle: "long", build: 0.05, bag: true, skin: "#90b880", shade: "#709860", eye: "#f0f0d0" }),
  morgan3: HUMAN({ vest: "#3a3a3a", top: "#6a6a5a", bottom: "#3a3a3a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "buzz", eye: "#1a1010", build: 0.5, beard: "#2a2420" , lines: false}),
  zguardia: HUMAN({ top: "#3a4a6a", bottom: "#2a2a3a", hair: "#3a3a2a", hairStyle: "short", build: 0.4, skin: "#90b880", shade: "#709860", eye: "#f0f0d0" }),
  zpreso: HUMAN({ top: "#c8682a", bottom: "#c8682a", hair: "#3a3a2a", hairStyle: "buzz", build: 0.4, skin: "#90b880", shade: "#709860", eye: "#f0f0d0" }),
  zmerle: HUMAN({ top: "#5a6a4a", bottom: "#3a4a3a", hair: "#80a070", hairStyle: "bald", build: 0.65, beard: "#7a8a6a", skin: "#90b880", shade: "#709860", eye: "#f0f0d0" , lines: true}),
  zmilton: HUMAN({ top: "#7a9a5a", bottom: "#6a5a40", hair: "#5a6040", hairStyle: "short", build: 0.2, glasses: true, skin: "#90b880", shade: "#709860", eye: "#f0f0d0" }),
  soldado3: HUMAN({ top: "#5a6a3a", bottom: "#4a5a30", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "buzz", eye: "#3a2a1a", build: 0.5, hat: "cap", hatColor: "#4a5a30" }),
  woodbury1: HUMAN({ top: "#c8a060", bottom: "#4a4a5a", skin: "#e8c4a4", shade: "#c9a080", hair: "#8a6a3a", hairStyle: "short", eye: "#3a2a1a", build: 0.4 }),
  woodbury2: HUMAN({ female: true, top: "#d87a6a", bottom: "#4a5a7a", skin: "#f0d0b0", shade: "#d0b090", hair: "#a86a3a", hairStyle: "bun", eye: "#3a2a1a", build: 0.3 }),
  chico: HUMAN({ top: "#6a8ac0", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#8a6a3a", hairStyle: "short", eye: "#3a2a1a", build: 0.1 }),
  zrandall: HUMAN({ top: "#6a6a52", bottom: "#2a2a3a", skin: "#90b880", shade: "#709860", hair: "#3a2a1a", hairStyle: "short", eye: "#f0f0d0", build: 0.3 }),
  dave: HUMAN({ top: "#a83a2a", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#2a2018", hairStyle: "short", eye: "#3a2a1a", build: 0.5 }),
  tony: HUMAN({ top: "#3a3a3a", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#141418", hairStyle: "buzz", eye: "#3a2a1a", build: 0.8 }),
  zombi4: HUMAN({ top: "#7a6a4a", bottom: "#4a3a2a", skin: "#88a878", shade: "#688858", hair: "#4a3a2a", hairStyle: "bald", eye: "#f0f0d0", build: 1 }),
  zombi5: HUMAN({ female: true, top: "#5a6a4a", bottom: "#3a3a3a", skin: "#8ab07a", shade: "#6a9060", hair: "#6a5a3a", hairStyle: "bun", eye: "#f0f0d0", build: 0.3 }),
  vecina: HUMAN({ female: true, top: "#3ab0c8", bottom: "#2a3a5a", skin: "#d9a07a", shade: "#b87e58", hair: "#1a1410", hairStyle: "long", eye: "#3a2a1a", build: 0.3 }),
  soldado: HUMAN({ top: "#5a5a36", bottom: "#46462a", hairStyle: "buzz", mask: true, build: 0.7 }),
  rick4: HUMAN({ top: "#5a6a7a", bottom: "#3a4a6a", skin: "#e8c0a0", shade: "#c99c7c", hair: "#3a2c22", hairHi: "#a8a49c", hairStyle: "wavy", eye: "#5a9ad8", build: 0.5, beard: "#5a5048", beardStyle: "full", lines: true }),
  carol4: HUMAN({ female: true, top: "#7a8a6a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#9a9aa0", hairStyle: "short", eye: "#4a7aa8", build: 0.2, vest: "#5a5a4a" }),
  bob: HUMAN({ top: "#6a7a5a", bottom: "#3a3a3a", skin: "#6a4430", shade: "#4a2c1c", hair: "#141010", hairStyle: "buzz", eye: "#1a1010", build: 0.3, beard: "#2a2420", beardStyle: "stubble" }),
  lizzie: HUMAN({ female: true, top: "#c87a9a", bottom: "#4a4a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#d8c080", hairStyle: "long", eye: "#4a7aa8", build: 0.05 }),
  mika: HUMAN({ female: true, top: "#e8c060", bottom: "#4a5a7a", skin: "#f0d0b0", shade: "#d0b090", hair: "#8a6a3a", hairStyle: "bob", eye: "#4a7aa8", build: 0.05, glasses: true }),
  lilly: HUMAN({ female: true, top: "#8aa0c0", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#6a4a2a", hairStyle: "long", eye: "#4a6a8a", build: 0.2 }),
  tara: HUMAN({ female: true, top: "#3a3a4a", bottom: "#2a3a5a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "bun", eye: "#4a6a8a", build: 0.35, hat: "cap", hatColor: "#2a2a3a" }),
  meghan: HUMAN({ female: true, top: "#f0a0b0", bottom: "#4a4a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#6a4a2a", hairStyle: "braid", eye: "#4a6a8a", build: 0.05 }),
  gob4: HUMAN({ top: "#6a5a4a", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#4a3020", hairStyle: "shaggy", eye: "#3a2a1a", build: 0.5, patch: true, beard: "#3a3028", beardStyle: "full", lines: true }),
  pete: HUMAN({ top: "#8a7a5a", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#5a4a3a", hairStyle: "short", eye: "#3a5a7a", build: 0.4 }),
  mitch: HUMAN({ top: "#4a5a3a", bottom: "#3a3a2a", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "buzz", eye: "#3a2a1a", build: 0.6, beard: "#3a2a1a", beardStyle: "stubble", hat: "cap", hatColor: "#5a4a3a" }),
  clara: HUMAN({ female: true, top: "#6a6a5a", bottom: "#3a3a3a", skin: "#e8d0b8", shade: "#c8b098", hair: "#8a7a6a", hairStyle: "long", eye: "#4a5a6a", build: 0.05, lines: true }),
  patrick: HUMAN({ top: "#7a9ac0", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#d8b060", hairStyle: "short", eye: "#4a7aa8", build: 0.15, glasses: true }),
  zpatrick: HUMAN({ top: "#7a9ac0", bottom: "#3a3a4a", skin: "#90b880", shade: "#709860", hair: "#b8a060", hairStyle: "short", eye: "#f0f0d0", build: 0.15, glasses: true }),
  zach: HUMAN({ top: "#c86a3a", bottom: "#3a4a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#7a5a3a", hairStyle: "short", eye: "#4a6a8a", build: 0.25 }),
  abraham: HUMAN({ top: "#5a6a3a", bottom: "#4a4a3a", skin: "#f0c8a8", shade: "#d0a888", hair: "#c84a1a", hairStyle: "buzz", eye: "#4a6a8a", build: 0.9, beard: "#c84a1a", beardStyle: "full", vest: "#6a5a3a" }),
  rosita: HUMAN({ female: true, top: "#4a6a8a", bottom: "#3a3a3a", skin: "#d8a880", shade: "#b88860", hair: "#2a1a10", hairStyle: "braid", eye: "#3a2a1a", build: 0.2, hat: "cap", hatColor: "#3a3a3a" }),
  eugene: HUMAN({ top: "#5a7a9a", bottom: "#4a4a3a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "bob", eye: "#4a5a6a", build: 0.6 }),
  joe: HUMAN({ top: "#5a4a3a", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#9a9a9a", hairStyle: "short", eye: "#3a2a1a", build: 0.6, beard: "#9a9a9a", beardStyle: "full", lines: true }),
  len: HUMAN({ top: "#3a3a3a", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "buzz", eye: "#3a2a1a", build: 0.6, beard: "#3a2a1a", beardStyle: "stubble", vest: "#5a4028", sleeveless: true }),
  reclamador: HUMAN({ top: "#4a4a3a", bottom: "#2a2a34", skin: "#e8b48f", shade: "#c99070", hair: "#2a2018", hairStyle: "short", eye: "#3a2a1a", build: 0.7, beard: "#2a2018", beardStyle: "stubble" }),
  mary: HUMAN({ female: true, top: "#d8c8a0", bottom: "#5a4a3a", skin: "#f0d0b0", shade: "#d0b090", hair: "#9a8a7a", hairStyle: "bun", eye: "#4a5a6a", build: 0.4, lines: true }),
  gareth: HUMAN({ top: "#8a8a8a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#3a2a1a", hairStyle: "short", eye: "#4a6a8a", build: 0.35 }),
  glenn4: HUMAN({ top: "#2a3a5a", bottom: "#2a2a34", skin: "#e8c8a0", shade: "#c8a880", hair: "#141418", hairStyle: "short", eye: "#2a1a10", build: 0.3, vest: "#1a1a24" }),
  beth4: HUMAN({ female: true, top: "#e8c890", bottom: "#4a5a8a", skin: "#f0d0b0", shade: "#d0b090", hair: "#e8d080", hairStyle: "braid", eye: "#4a7aa8", build: 0.1, vest: "#a85a3a" }),
  rick5: HUMAN({ top: "#c8b890", bottom: "#4a4a3a", skin: "#e8c0a0", shade: "#c99c7c", hair: "#3a2c22", hairHi: "#a8a49c", hairStyle: "wavy", eye: "#5a9ad8", build: 0.5, beard: "#5a5048", beardStyle: "stubble", lines: true, vest: "#6a5a3a" }),
  carol5: HUMAN({ female: true, top: "#b8a8c8", bottom: "#4a4a5a", skin: "#f0d0b0", shade: "#d0b090", hair: "#9a9aa0", hairStyle: "short", eye: "#4a7aa8", build: 0.2, vest: "#8a6a8a" }),
  gabriel: HUMAN({ top: "#18181c", bottom: "#18181c", skin: "#6a4430", shade: "#4a2c1c", hair: "#141010", hairStyle: "bald", eye: "#1a1010", build: 0.4, tie: "#f4f4f4", glasses: false }),
  dawn: HUMAN({ female: true, top: "#2a3448", bottom: "#1c2230", skin: "#f0d0b0", shade: "#d0b090", hair: "#d8b878", hairStyle: "bun", eye: "#4a6a8a", build: 0.3, vest: "#1c2230" }),
  gorman: HUMAN({ top: "#2a3448", bottom: "#1c2230", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "buzz", eye: "#3a2a1a", build: 0.7, vest: "#1c2230" }),
  lamson: HUMAN({ top: "#2a3448", bottom: "#1c2230", skin: "#e8c4a4", shade: "#c9a080", hair: "#7a5a3a", hairStyle: "short", eye: "#4a6a8a", build: 0.5, vest: "#1c2230" }),
  edwards: HUMAN({ top: "#f0f0f0", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#5a4a3a", hairStyle: "short", eye: "#3a2a1a", build: 0.3, glasses: true, tie: "#3a4a6a" }),
  noah: HUMAN({ top: "#8a8a8a", bottom: "#3a3a4a", skin: "#6a4430", shade: "#4a2c1c", hair: "#141010", hairStyle: "buzz", eye: "#1a1010", build: 0.2 }),
  aaron: HUMAN({ top: "#5a7a9a", bottom: "#4a4a3a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "short", eye: "#4a6a8a", build: 0.45, beard: "#5a3a20", beardStyle: "full", vest: "#8a6a3a" }),
  eric: HUMAN({ top: "#c8a878", bottom: "#4a4a5a", skin: "#e8c4a4", shade: "#c9a080", hair: "#2a1a10", hairStyle: "short", eye: "#3a2a1a", build: 0.3, beard: "#2a1a10", beardStyle: "stubble" }),
  deanna: HUMAN({ female: true, top: "#c8c0b0", bottom: "#4a4a5a", skin: "#f0d0b0", shade: "#d0b090", hair: "#c8c8c8", hairStyle: "bob", eye: "#4a5a6a", build: 0.35, lines: true, vest: "#6a5a4a" }),
  jessie: HUMAN({ female: true, top: "#e8a8a8", bottom: "#3a4a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#e8d090", hairStyle: "long", eye: "#4a7aa8", build: 0.25 }),
  peteA: HUMAN({ top: "#6a7a8a", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#6a4a2a", hairStyle: "short", eye: "#3a2a1a", build: 0.65, beard: "#6a4a2a", beardStyle: "full" }),
  sam: HUMAN({ top: "#7a9ac8", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#e8d090", hairStyle: "short", eye: "#4a7aa8", build: 0.05 }),
  enid: HUMAN({ female: true, top: "#3a3a3a", bottom: "#2a2a34", skin: "#f0d0b0", shade: "#d0b090", hair: "#1a1410", hairStyle: "long", eye: "#3a2a1a", build: 0.1, vest: "#5a3a2a" }),
  aiden: HUMAN({ top: "#6a7a5a", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#a87a4a", hairStyle: "short", eye: "#4a6a8a", build: 0.45, vest: "#3a3a3a" }),
  nicholas: HUMAN({ top: "#8a7a6a", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.3, beard: "#3a2a1a", beardStyle: "stubble" }),
  reg: HUMAN({ top: "#a8b8c8", bottom: "#4a4a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#c8c8c8", hairStyle: "bald", eye: "#3a2a1a", build: 0.45, glasses: true }),
  morgan5: HUMAN({ vest: "#6a5a4a", top: "#8a7a5a", bottom: "#4a4a3a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "buzz", eye: "#1a1010", build: 0.5, beard: "#5a5450", beardStyle: "full", lines: true }),
  carter: HUMAN({ top: "#a8b8c8", bottom: "#4a4a5a", skin: "#e8c4a4", shade: "#c9a080", hair: "#6a4a2a", hairStyle: "short", eye: "#3a2a1a", build: 0.4, glasses: true }),
  spencer: HUMAN({ top: "#3a4a6a", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#2a1a10", hairStyle: "short", eye: "#3a2a1a", build: 0.45 }),
  ronA: HUMAN({ top: "#7a8a5a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#8a6a3a", hairStyle: "short", eye: "#4a6a8a", build: 0.15 }),
  carl6: HUMAN({ top: "#6a6a7a", bottom: "#2a3a5a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "shaggy", eye: "#4a7aa8", build: 0.2, hat: "sheriff", hatColor: "#c8a060", patch: true }),
  denise: HUMAN({ female: true, top: "#8a6a4a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#3a2414", hairStyle: "wavy", eye: "#4a3a2a", build: 0.3, glasses: true }),
  eastman: HUMAN({ top: "#7a6a5a", bottom: "#4a4a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#a8a8a0", hairStyle: "short", eye: "#4a6a8a", build: 0.55, beard: "#b0b0a8", beardStyle: "full", lines: true }),
  lobo: HUMAN({ top: "#3a3430", bottom: "#2a2a24", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "long", eye: "#3a2a1a", build: 0.45, paint: "#a83030" }),
  jesus: HUMAN({ top: "#2a2a30", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#6a4a2a", hairStyle: "long", eye: "#4a6a8a", build: 0.35, beard: "#6a4a2a", beardStyle: "full", hat: "cap", hatColor: "#3a3a40" }),
  gregory: HUMAN({ top: "#c8c0b0", bottom: "#4a4a5a", skin: "#e8c4a4", shade: "#c9a080", hair: "#b8b8b0", hairStyle: "short", eye: "#4a5a6a", build: 0.55, lines: true, vest: "#7a5a3a" }),
  ethan: HUMAN({ top: "#6a5a4a", bottom: "#3a3a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.5, beard: "#3a2a1a", beardStyle: "stubble" }),
  dwight: HUMAN({ top: "#5a5040", bottom: "#3a3a2a", skin: "#e8c4a4", shade: "#c9a080", hair: "#c8a060", hairStyle: "shaggy", eye: "#4a6a8a", build: 0.4, scar: true, vest: "#6a4a2a" }),
  sherry: HUMAN({ female: true, top: "#6a7a5a", bottom: "#3a3a3a", skin: "#f0d0b0", shade: "#d0b090", hair: "#e0c080", hairStyle: "bob", eye: "#4a6a8a", build: 0.3 }),
  tina: HUMAN({ female: true, top: "#8a6a7a", bottom: "#3a3a3a", skin: "#f0d0b0", shade: "#d0b090", hair: "#6a4a2a", hairStyle: "long", eye: "#4a3a2a", build: 0.3 }),
  paula: HUMAN({ female: true, top: "#4a4a40", bottom: "#2a2a24", skin: "#e8c4a4", shade: "#c9a080", hair: "#5a3a20", hairStyle: "bun", eye: "#3a2a1a", build: 0.35, vest: "#2a2a24" }),
  negan: HUMAN({ top: "#2a2420", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#2a2420", hairHi: "#8a8a84", hairStyle: "short", eye: "#5a4a3a", build: 0.6, beard: "#5a5450", beardStyle: "stubble", lines: true, tie: "#a82828" }),
  tobin: HUMAN({ top: "#c88a3a", bottom: "#4a4a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#6a5a4a", hairStyle: "short", eye: "#3a2a1a", build: 0.6, beard: "#6a5a4a", beardStyle: "full" }),
  heath: HUMAN({ top: "#6a6a5a", bottom: "#3a3a3a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "braid", eye: "#1a1010", build: 0.35, glasses: true }),
  salv1: HUMAN({ top: "#3a3430", bottom: "#2a2a2a", skin: "#e8c4a4", shade: "#c9a080", hair: "#2a1a10", hairStyle: "buzz", eye: "#3a2a1a", build: 0.6, vest: "#1a1a1a" }),
  salv2: HUMAN({ top: "#4a4038", bottom: "#2a2a2a", skin: "#c99a74", shade: "#a87a54", hair: "#1a1410", hairStyle: "short", eye: "#3a2a1a", build: 0.5, beard: "#1a1410", beardStyle: "stubble" }),
  reino: HUMAN({ top: "#8a8a90", bottom: "#4a4a50", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "buzz", eye: "#1a1010", build: 0.7, vest: "#a8a8b0" }),
  maggie6: HUMAN({ female: true, top: "#6a7a8a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "short", eye: "#4a7a5a", build: 0.3, belly: true }),
  ezequiel: HUMAN({ top: "#5a3a6a", bottom: "#3a2a3a", skin: "#6a4430", shade: "#4a2c1c", hair: "#1a1410", hairStyle: "braid", eye: "#1a1010", build: 0.6, beard: "#2a2420", beardStyle: "full", vest: "#c8a040" }),
  benjamin: HUMAN({ top: "#6a8aa8", bottom: "#3a3a4a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "buzz", eye: "#1a1010", build: 0.2 }),
  richard: HUMAN({ top: "#5a6a4a", bottom: "#3a3a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#5a4a3a", hairStyle: "short", eye: "#3a2a1a", build: 0.55, beard: "#5a4a3a", beardStyle: "stubble", vest: "#8a8a90" }),
  jerry: HUMAN({ top: "#c8a040", bottom: "#4a3a2a", skin: "#c9a080", shade: "#a87a54", hair: "#1a1410", hairStyle: "buzz", eye: "#1a1010", build: 1, beard: "#2a2420", beardStyle: "full" }),
  simon: HUMAN({ top: "#3a3430", bottom: "#2a2a2a", skin: "#e8c4a4", shade: "#c9a080", hair: "#2a1a10", hairStyle: "short", eye: "#3a2a1a", build: 0.5, beard: "#2a1a10", beardStyle: "stubble", vest: "#1a1a1a" }),
  arat: HUMAN({ female: true, top: "#2a2a2a", bottom: "#2a2a2a", skin: "#c99a74", shade: "#a87a54", hair: "#1a1410", hairStyle: "bun", eye: "#1a1010", build: 0.3, vest: "#3a3a3a" }),
  cyndie: HUMAN({ female: true, top: "#5a8a9a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a3a20", hairStyle: "braid", eye: "#4a6a8a", build: 0.25 }),
  natania: HUMAN({ female: true, top: "#7a8a9a", bottom: "#4a4a5a", skin: "#f0d0b0", shade: "#d0b090", hair: "#d8d8d0", hairStyle: "bun", eye: "#4a6a8a", build: 0.35, lines: true }),
  jadis: HUMAN({ female: true, top: "#3a3a3a", bottom: "#2a2a2a", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "buzz", eye: "#3a2a1a", build: 0.3, vest: "#5a5a5a" }),
  carro: HUMAN({ top: "#5a5a5a", bottom: "#3a3a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#2a2a2a", hairStyle: "buzz", eye: "#3a2a1a", build: 0.45, vest: "#3a3a3a" }),
  olivia: HUMAN({ female: true, top: "#c87a9a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#3a2414", hairStyle: "bob", eye: "#4a3a2a", build: 0.6, glasses: true }),
  daryl7: HUMAN({ top: "#7a7a6a", bottom: "#5a5a4a", skin: "#e0bc9c", shade: "#c09878", hair: "#6a4a2a", hairStyle: "shaggy", eye: "#4a6a9a", build: 0.45, beard: "#5a3e24", beardStyle: "stubble" }),
  eugene7: HUMAN({ top: "#3a3a40", bottom: "#2a2a30", skin: "#f0d0b0", shade: "#d0b090", hair: "#6a4a2a", hairStyle: "short", eye: "#4a6a8a", build: 0.5, vest: "#1a1a1a" }),
  siddiq: HUMAN({ top: "#8a6a4a", bottom: "#4a3a2a", skin: "#a87050", shade: "#885a3a", hair: "#1a1410", hairStyle: "shaggy", eye: "#2a1a10", build: 0.3, beard: "#1a1410", beardStyle: "full" }),
  morales: HUMAN({ top: "#3a3a40", bottom: "#2a2a30", skin: "#c89870", shade: "#a87a58", hair: "#1a1410", hairStyle: "short", eye: "#2a1a10", build: 0.5, beard: "#2a2420", beardStyle: "full" }),
  henry: HUMAN({ top: "#7a5a3a", bottom: "#3a3a4a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "buzz", eye: "#1a1010", build: 0.15 }),
  georgie: HUMAN({ female: true, top: "#e8c040", bottom: "#4a4a5a", skin: "#6a4430", shade: "#4a2c1c", hair: "#1a1410", hairStyle: "bun", eye: "#1a1010", build: 0.4 }),
  gavin: HUMAN({ top: "#2a2a30", bottom: "#2a2a30", skin: "#e8c4a4", shade: "#c9a080", hair: "#8a8a8a", hairStyle: "short", eye: "#4a6a8a", build: 0.5, beard: "#8a8a8a", beardStyle: "stubble" }),
  carson: HUMAN({ top: "#e8e8f0", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#4a3a2a", hairStyle: "short", eye: "#4a6a8a", build: 0.4 }),
  magna: HUMAN({ female: true, top: "#5a4a3a", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.45, vest: "#3a3a2a" }),
  yumiko: HUMAN({ female: true, top: "#6a3a3a", bottom: "#2a2a34", skin: "#f0d4b0", shade: "#d0b090", hair: "#141010", hairStyle: "long", eye: "#2a1a10", build: 0.2 }),
  connie: HUMAN({ female: true, top: "#4a6a8a", bottom: "#3a3a4a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "long", eye: "#1a1010", build: 0.2 }),
  kelly: HUMAN({ female: true, top: "#8a6a3a", bottom: "#3a3a4a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "braid", eye: "#1a1010", build: 0.2 }),
  luke: HUMAN({ top: "#6a7a5a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#5a4030", hairStyle: "short", eye: "#3a5a7a", build: 0.3, glasses: true, beard: "#5a4030", beardStyle: "stubble" }),
  alpha: HUMAN({ female: true, top: "#5a5040", bottom: "#3a3a2a", skin: "#e8c8a8", shade: "#c8a888", hair: "#e8c8a8", hairStyle: "bald", eye: "#6a7a7a", build: 0.3 }),
  beta: HUMAN({ top: "#4a4038", bottom: "#2a2a24", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "bald", eye: "#3a2a1a", build: 0.9, beard: "#3a2a1a", beardStyle: "stubble" }),
  lydia: HUMAN({ female: true, top: "#6a5a4a", bottom: "#3a3a2a", skin: "#f0d4b4", shade: "#d0b094", hair: "#d8b860", hairStyle: "long", eye: "#4a6a8a", build: 0.1 }),
  henry9: HUMAN({ top: "#7a5a3a", bottom: "#3a3a4a", skin: "#7a5038", shade: "#5a3a28", hair: "#1a1410", hairStyle: "short", eye: "#1a1010", build: 0.25 }),
  judith: HUMAN({ female: true, top: "#8a5a5a", bottom: "#3a4a6a", skin: "#f0d4b4", shade: "#d0b094", hair: "#d8b860", hairStyle: "long", eye: "#4a7aa8", build: 0.1, hat: "sheriff", hatColor: "#c8a060" }),
  earl: HUMAN({ top: "#7a6a5a", bottom: "#3a3a3a", skin: "#e8c4a4", shade: "#c9a080", hair: "#9a9a9a", hairStyle: "short", eye: "#3a5a7a", build: 0.5, beard: "#9a9a9a", beardStyle: "full", lines: true, vest: "#6a4a2a" }),
  ken: HUMAN({ top: "#6a8a6a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#c8a060", hairStyle: "short", eye: "#3a5a7a", build: 0.2 }),
  daryl9: HUMAN({ top: "#3a3a3a", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#4a3420", hairStyle: "long", eye: "#4a6a8a", build: 0.35, vest: "#1a1a1a", beard: "#4a3420", beardStyle: "stubble" }),
  negan9: HUMAN({ top: "#3a3a40", bottom: "#2a2a30", skin: "#e8c4a4", shade: "#c9a080", hair: "#4a4040", hairStyle: "long", hairHi: "#8a8a8a", eye: "#5a4a3a", build: 0.4, beard: "#5a5050", beardStyle: "full" }),
  carol9: HUMAN({ female: true, top: "#6a5a7a", bottom: "#3a3a4a", skin: "#f0d0b0", shade: "#d0b090", hair: "#c8c8c8", hairStyle: "bob", eye: "#4a6a8a", build: 0.2 }),
  alden: HUMAN({ top: "#7a6a4a", bottom: "#3a3a3a", skin: "#f0d0b0", shade: "#d0b090", hair: "#4a3a2a", hairStyle: "short", eye: "#3a5a7a", build: 0.3, beard: "#4a3a2a", beardStyle: "stubble" }),
  tammy: HUMAN({ female: true, top: "#7a5a6a", bottom: "#3a3a4a", skin: "#e8c4a4", shade: "#c9a080", hair: "#7a6a5a", hairStyle: "bun", eye: "#3a5a7a", build: 0.4, lines: true }),
  jocelyn: HUMAN({ female: true, top: "#5a6a7a", bottom: "#3a3a4a", skin: "#f0d4b4", shade: "#d0b094", hair: "#c8a870", hairStyle: "wavy", eye: "#4a6a8a", build: 0.2 }),
  gamma: HUMAN({ female: true, top: "#5a5040", bottom: "#3a3a2a", skin: "#f0d4b4", shade: "#d0b094", hair: "#d8b878", hairStyle: "long", eye: "#4a6a8a", build: 0.25 }),
  dante: HUMAN({ top: "#5a6a4a", bottom: "#2a2a34", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "short", eye: "#3a2a1a", build: 0.5, beard: "#3a2a1a", beardStyle: "full" }),
  brandon: HUMAN({ top: "#3a4a6a", bottom: "#2a2a34", skin: "#f0d4b4", shade: "#d0b094", hair: "#8a6a3a", hairStyle: "shaggy", eye: "#4a6a3a", build: 0.3 }),
  margo: HUMAN({ female: true, top: "#8a5a6a", bottom: "#3a3a4a", skin: "#f0d4b4", shade: "#d0b094", hair: "#6a3a1a", hairStyle: "bun", eye: "#3a2a1a", build: 0.3 }),
  princess: HUMAN({ female: true, top: "#c83a8a", bottom: "#4a2a6a", skin: "#c89870", shade: "#a87850", hair: "#a83a9a", hairStyle: "bob", eye: "#3a2a1a", build: 0.3 }),
  virgil: HUMAN({ top: "#7a6a5a", bottom: "#3a3a3a", skin: "#a87850", shade: "#885830", hair: "#2a2a2a", hairStyle: "buzz", eye: "#3a2a1a", build: 0.4, beard: "#5a5a5a", beardStyle: "stubble" }),
  maggie10: HUMAN({ female: true, top: "#3a3a44", bottom: "#2a2a30", skin: "#f0d4b4", shade: "#d0b094", hair: "#5a3a2a", hairStyle: "short", eye: "#4a6a3a", build: 0.3, vest: "#2a2a2a" }),
  dee: HUMAN({ female: true, top: "#7a8aa8", bottom: "#3a3a4a", skin: "#e8c8a8", shade: "#c8a888", hair: "#6a4a2a", hairStyle: "long", eye: "#6a7a7a", build: 0.3 }),
  lydiakid: HUMAN({ female: true, top: "#c8a8d8", bottom: "#4a4a6a", skin: "#f0d4b4", shade: "#d0b094", hair: "#e8d080", hairStyle: "long", eye: "#4a6a8a", build: 0.2 }),
  elijah: HUMAN({ top: "#3a3a3a", bottom: "#2a2a2a", skin: "#a87850", shade: "#885830", hair: "#1a1410", hairStyle: "buzz", eye: "#3a2a1a", build: 0.6, mask: true }),
  cole: HUMAN({ top: "#7a5a3a", bottom: "#3a3a3a", skin: "#f0d4b4", shade: "#d0b094", hair: "#5a3a1a", hairStyle: "short", eye: "#3a5a3a", build: 0.5, beard: "#5a3a1a", beardStyle: "full" }),
  agatha: HUMAN({ female: true, top: "#6a5a7a", bottom: "#3a3a3a", skin: "#a87850", shade: "#885830", hair: "#1a1410", hairStyle: "bun", eye: "#3a2a1a", build: 0.4 }),
  mercer: HUMAN({ top: "#c8ccd4", bottom: "#4a4e58", skin: "#8a5a3a", shade: "#6a3a1a", hair: "#1a1410", hairStyle: "bald", eye: "#3a2a1a", build: 0.9, vest: "#a8acb4" }),
  tomi: HUMAN({ top: "#e8eef4", bottom: "#4a5a6a", skin: "#f0d0b0", shade: "#d0b090", hair: "#1a1410", hairStyle: "short", eye: "#2a2a2a", build: 0.3, glasses: true }),
  max: HUMAN({ female: true, top: "#5a8aa8", bottom: "#3a3a4a", skin: "#8a5a3a", shade: "#6a3a1a", hair: "#1a1410", hairStyle: "braid", eye: "#3a2a1a", build: 0.2 }),
  pope: HUMAN({ top: "#2a2a2a", bottom: "#1a1a1a", skin: "#e8c4a4", shade: "#c9a080", hair: "#6a5a4a", hairStyle: "bald", eye: "#5a5a5a", build: 0.7, beard: "#7a6a5a", beardStyle: "full" }),
  leah: HUMAN({ female: true, top: "#3a3a3a", bottom: "#2a2a2a", skin: "#f0d4b4", shade: "#d0b094", hair: "#c8a870", hairStyle: "braid", eye: "#4a6a8a", build: 0.3 }),
  lance: HUMAN({ top: "#3a4a6a", bottom: "#2a2a34", skin: "#f0d4b4", shade: "#d0b094", hair: "#c8a870", hairStyle: "short", eye: "#4a6a8a", build: 0.3, tie: "#8a2a2a" }),
  pamela: HUMAN({ female: true, top: "#e8e0d0", bottom: "#c8c0b0", skin: "#f0d4b4", shade: "#d0b094", hair: "#d8c098", hairStyle: "bob", eye: "#4a6a8a", build: 0.3, lines: true }),
  sebastian: HUMAN({ top: "#8a3a5a", bottom: "#2a2a34", skin: "#f0d4b4", shade: "#d0b094", hair: "#d8b878", hairStyle: "wavy", eye: "#4a6a8a", build: 0.3 }),
  annie: HUMAN({ female: true, top: "#8a6a5a", bottom: "#3a3a4a", skin: "#f0d4b4", shade: "#d0b094", hair: "#8a4a2a", hairStyle: "long", eye: "#4a6a3a", build: 0.3 }),
  toby: HUMAN({ top: "#5a6a3a", bottom: "#3a3a2a", skin: "#e8c4a4", shade: "#c9a080", hair: "#3a2a1a", hairStyle: "shaggy", eye: "#3a2a1a", build: 0.5, beard: "#3a2a1a", beardStyle: "full" }),
  rj: HUMAN({ top: "#c8a040", bottom: "#3a4a6a", skin: "#a87850", shade: "#885830", hair: "#1a1410", hairStyle: "buzz", eye: "#3a2a1a", build: 0.1 }),
  hershelkid: HUMAN({ top: "#6a8a5a", bottom: "#3a3a4a", skin: "#f0d4b4", shade: "#d0b094", hair: "#2a1a10", hairStyle: "shaggy", eye: "#3a2a1a", build: 0.1 }),
  jules: HUMAN({ female: true, top: "#7a5a8a", bottom: "#3a3a4a", skin: "#f0d4b4", shade: "#d0b094", hair: "#c8a050", hairStyle: "long", eye: "#4a6a3a", build: 0.2 }),
  trooper: HUMAN({ top: "#e8eaee", bottom: "#c8ccd4", skin: "#e8c4a4", shade: "#c9a080", hair: "#e8eaee", hairStyle: "buzz", eye: "#3a2a1a", build: 0.6, mask: true, vest: "#d8dce4" }),
  segador: HUMAN({ top: "#2a2a2a", bottom: "#1a1a1a", skin: "#e8c4a4", shade: "#c9a080", hair: "#2a2a2a", hairStyle: "buzz", eye: "#3a2a1a", build: 0.6, mask: true, hat: "bucket", hatColor: "#2a2a2a" }),
  susu: HUMAN({ top: "#5a5040", bottom: "#3a3a2a", skin: "#9aa08a", shade: "#7a8070", hair: "#4a4a3a", hairStyle: "shaggy", eye: "#6a6a5a", build: 0.3 }),
  neteyam: NAVI({ beads: "#e8e2c8", build: 0.4 }),
  loak: NAVI({ beads: "#e0a02a", build: 0.3 }),
  kiri: NAVI({ female: true, skin: "#5aa4e8", top: "#8fd14f", beads: "#8fd14f", hairStyle: "long" }),
  tuk: NAVI({ female: true, top: "#ff8fc7", beads: "#ff8fc7" }),
  spider: HUMAN({ top: null, skin: "#efc59c", shade: "#d4a27a", bottom: "#7a5232", hair: "#d0903a", hairStyle: "long", mask: true, shoes: undefined }),
  tonowari: NAVI({ skin: "#5fb8b0", shade: "#3f9890", stripes: "#2a7a8a", beads: "#1aa3a3", paint: "#1a7a8a", build: 0.8 }),
  ronal: NAVI({ female: true, skin: "#5fb8b0", shade: "#3f9890", stripes: "#2a7a8a", top: "#1a8fa3", beads: "#1a8fa3", headdress: "#1a8fa3" }),
  tsireya: NAVI({ female: true, skin: "#6fc0b8", shade: "#4fa098", stripes: "#2a7a8a", top: "#3ac9b8", beads: "#3ac9b8", hairStyle: "long" }),
  aonung: NAVI({ skin: "#5fb8b0", shade: "#3f9890", stripes: "#2a7a8a", beads: "#1a8f7a", build: 0.4 }),
  varang: NAVI({ female: true, skin: "#5a6a80", shade: "#3e4a5c", stripes: "#2a2a34", top: "#3a1a14", bottom: "#2a1410", beads: "#c0392b", headdress: "#c0392b", paint: "#c0392b", eye: "#ff7a2a" }),
};

type P = { x: number; y: number };
const rad = (d: number) => (d * Math.PI) / 180;
const down = (a: number): P => ({ x: Math.sin(rad(a)), y: Math.cos(rad(a)) });
const add = (p: P, d: P, k: number): P => ({ x: p.x + d.x * k, y: p.y + d.y * k });
const OUT = 5.5; // grosor del contorno

/** Aclara (k>0) u oscurece (k<0) un color hex. */
export const tone = (hex: string, k: number) => {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(k > 0 ? c + (255 - c) * k : c * (1 + k)));
  return `#${ch.map((c) => Math.max(0, Math.min(255, c)).toString(16).padStart(2, "0")).join("")}`;
};

/** Segmento con volumen: contorno, relleno, luz de un lado y sombra del otro. */
const Seg: React.FC<{ a: P; b: P; w: number; col: string }> = ({ a, b, w, col }) => {
  const dx = b.x - a.x, dy = b.y - a.y;
  const L = Math.hypot(dx, dy) || 1;
  const px = -dy / L, py = dx / L;
  const o = w * 0.24;
  return (
    <>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={INK} strokeWidth={w + OUT} strokeLinecap="round" />
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={col} strokeWidth={w} strokeLinecap="round" />
      <line x1={a.x + px * o} y1={a.y + py * o} x2={b.x + px * o} y2={b.y + py * o} stroke={tone(col, -0.28)} strokeWidth={w * 0.34} strokeLinecap="round" opacity={0.7} />
      <line x1={a.x - px * o * 1.1} y1={a.y - py * o * 1.1} x2={b.x - px * o * 1.1} y2={b.y - py * o * 1.1} stroke={tone(col, 0.35)} strokeWidth={w * 0.18} strokeLinecap="round" opacity={0.75} />
    </>
  );
};

/** Brazo/pierna con forma real: se afina hacia la punta, tiene músculo y un solo contorno continuo. */
const segPath = (a: P, b: P, wa: number, wb: number, bulge: number) => {
  const dx = b.x - a.x, dy = b.y - a.y;
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L, uy = dy / L, px = -uy, py = ux;
  const ra = wa / 2, rb = wb / 2, rm = Math.max(ra, rb) * bulge;
  const m = { x: a.x + dx * 0.42, y: a.y + dy * 0.42 };
  return `M ${a.x + px * ra} ${a.y + py * ra} Q ${m.x + px * rm * 1.08} ${m.y + py * rm * 1.08} ${b.x + px * rb} ${b.y + py * rb} A ${rb} ${rb} 0 0 0 ${b.x - px * rb} ${b.y - py * rb} Q ${m.x - px * rm} ${m.y - py * rm} ${a.x - px * ra} ${a.y - py * ra} A ${ra} ${ra} 0 0 0 ${a.x + px * ra} ${a.y + py * ra} Z`;
};
const Chain: React.FC<{ pts: P[]; ws: number[]; cols: string[]; bulge?: number[] }> = ({ pts, ws, cols, bulge = [] }) => {
  const segs = pts.slice(0, -1).map((a, i) => ({ d: segPath(a, pts[i + 1], ws[i], ws[i + 1], bulge[i] ?? 1.05), a, b: pts[i + 1], i }));
  return (
    <>
      {segs.map((g) => <path key={`o${g.i}`} d={g.d} fill={INK} stroke={INK} strokeWidth={OUT * 2} strokeLinejoin="round" />)}
      {segs.map((g) => <path key={`f${g.i}`} d={g.d} fill={cols[g.i]} />)}
      {segs.map((g) => {
        const dx = g.b.x - g.a.x, dy = g.b.y - g.a.y, L = Math.hypot(dx, dy) || 1;
        const px = -dy / L, py = dx / L, o = ws[g.i] * 0.26, o2 = ws[g.i + 1] * 0.26;
        return (
          <g key={`s${g.i}`} strokeLinecap="round">
            <path d={`M ${g.a.x + px * o} ${g.a.y + py * o} L ${g.b.x + px * o2} ${g.b.y + py * o2}`} stroke={tone(cols[g.i], -0.3)} strokeWidth={ws[g.i + 1] * 0.32} opacity={0.55} />
            <path d={`M ${g.a.x - px * o * 1.15} ${g.a.y - py * o * 1.15} L ${g.b.x - px * o2 * 1.15} ${g.b.y - py * o2 * 1.15}`} stroke={tone(cols[g.i], 0.32)} strokeWidth={ws[g.i + 1] * 0.14} opacity={0.6} />
          </g>
        );
      })}
      {/* puño de manga / borde del pantalón donde cambia el color */}
      {segs.slice(1).map((g) => (cols[g.i] !== cols[g.i - 1] ? (() => {
        const dx = g.b.x - g.a.x, dy = g.b.y - g.a.y, L = Math.hypot(dx, dy) || 1;
        const px = -dy / L, py = dx / L, r = ws[g.i] * 0.62;
        return <path key={`c${g.i}`} d={`M ${g.a.x + px * r} ${g.a.y + py * r} L ${g.a.x - px * r} ${g.a.y - py * r}`} stroke={tone(cols[g.i - 1], -0.35)} strokeWidth={5} strokeLinecap="round" />;
      })() : null))}
    </>
  );
};

/** Mano con pulgar y dedos. */
const Hand: React.FC<{ p: P; r: number; col: string; dir: P }> = ({ p, r, col, dir }) => {
  const a = (Math.atan2(dir.y, dir.x) * 180) / Math.PI - 90;
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${a})`}>
      <ellipse cx={r * 0.55} cy={r * 0.1} rx={r * 0.38} ry={r * 0.26} fill={col} stroke={INK} strokeWidth={3.5} transform={`rotate(-35 ${r * 0.55} ${r * 0.1})`} />
      <path d={`M ${-r * 0.75} ${-r * 0.2} Q ${-r * 0.9} ${r * 1.15} 0 ${r * 1.25} Q ${r * 0.9} ${r * 1.15} ${r * 0.75} ${-r * 0.2} Q 0 ${-r * 0.75} ${-r * 0.75} ${-r * 0.2} Z`} fill={col} stroke={INK} strokeWidth={4} />
      {[-0.35, 0, 0.35].map((k, i) => (
        <line key={i} x1={k * r} y1={r * 0.55} x2={k * r * 1.1} y2={r * 1.05} stroke={tone(col, -0.35)} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      <ellipse cx={-r * 0.25} cy={r * 0.25} rx={r * 0.25} ry={r * 0.35} fill={tone(col, 0.3)} opacity={0.6} />
    </g>
  );
};

type Props = {
  who: CharId;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose: Pose;
  expression?: Expression;
  showName?: boolean;
  label?: string;
  opacity?: number;
  rotate?: number;
  holding?: React.ReactNode;
  stone?: boolean;
  talking?: boolean;
  mask?: boolean;
  blind?: boolean;
  bleed?: boolean;
  say?: string | null;
  sayK?: number;
};

export const Figure: React.FC<Props> = ({ who, x, y, scale = 2, facing = 1, pose: pose0, expression = "neutral", showName = true, label, opacity = 1, rotate = 0, holding, stone = false, talking = false, mask, blind, bleed, say = null, sayK = 0 }) => {
  const frame = useCurrentFrame();
  const c = CAST[who];
  const b0 = FIGS[who]!;
  const b = { ...b0, ...(mask === undefined ? {} : { mask }), ...(blind ? { blind } : {}), ...(bleed ? { bleed } : {}) };
  const chair = !!b.wheelchair;
  // en silla: muslos hacia adelante, rodillas dobladas, sin caminar ni saltar
  const seed0 = who.length * 13 + (c.name.charCodeAt(0) || 7);
  // vida: respiración, balanceo de brazos, cabeza que se mueve; al hablar, gestos y cabeceo
  const f0 = frame + seed0 * 11;
  const still = Math.abs(pose0.rHip) < 25 && Math.abs(pose0.lHip) < 25;
  const gest = talking ? Math.sin(f0 * 0.22) : 0;
  const live = {
    ...pose0,
    rSh: pose0.rSh + (still ? 5 * Math.sin(f0 * 0.06) + 22 * gest : 0),
    rEl: pose0.rEl + (still ? 6 * Math.sin(f0 * 0.05 + 1) + 30 * Math.max(0, gest) : 0),
    lSh: pose0.lSh + (still ? -4 * Math.sin(f0 * 0.055 + 2) + (talking ? 10 * Math.sin(f0 * 0.17 + 1) : 0) : 0),
    lEl: pose0.lEl + (still ? 5 * Math.sin(f0 * 0.045) : 0),
    lean: pose0.lean + (still ? 1.6 * Math.sin(f0 * 0.04) : 0),
    headTilt: pose0.headTilt + 3 * Math.sin(f0 * 0.035) + (talking ? 4 * Math.sin(f0 * 0.5) : 0),
    bob: pose0.bob + (still ? 2.2 * Math.sin(f0 * 0.09) : 0),
  };
  const pose = chair ? { ...live, rHip: 88, rKn: 88, lHip: 84, lKn: 86, lean: Math.max(-4, Math.min(6, live.lean)), bob: 0 } : live;
  const navi = b.kind === "navi";
  const s = scale * c.height * 0.76;
  const seed = who.length * 13 + (c.name.charCodeAt(0) || 7);
  const build = b.build ?? 0.3;

  // proporciones: los na'vi son más estilizados (piernas largas, cuello largo, cabeza chica)
  const TH = navi ? 92 : 80, SH = navi ? 92 : 78, TORSO = navi ? 118 : 116, NECK = navi ? 22 : 12;
  const UA = navi ? 68 : 60, FA = navi ? 66 : 58;
  const HR = navi ? 40 : 44; // radio de la cabeza
  const limbW = navi ? 17 : 22, legW = navi ? 21 : 26;
  const armW = 27 + (b.build ?? 0.3) * 8 - (b.female ? 3 : 0), lgW = 36 + (b.build ?? 0.3) * 8;

  const hip0: P = { x: 0, y: 0 };
  const kneeR = add(hip0, down(pose.rHip), TH);
  const ankR = add(kneeR, down(pose.rHip - pose.rKn), SH);
  const kneeL = add(hip0, down(pose.lHip), TH);
  const ankL = add(kneeL, down(pose.lHip - pose.lKn), SH);
  const ground = Math.max(ankR.y, ankL.y) + (chair ? 40 : 10);
  const off = -ground + pose.bob;
  const sh = (p: P): P => ({ x: p.x, y: p.y + off });
  const hip = sh(hip0), kR = sh(kneeR), aR = sh(ankR), kL = sh(kneeL), aL = sh(ankL);
  const up: P = { x: Math.sin(rad(pose.lean)), y: -Math.cos(rad(pose.lean)) };
  const shoulder = add(hip, up, TORSO);
  const neck = add(shoulder, up, NECK);
  const head = add(neck, up, HR + 4);
  // torso (antes de los miembros: brazos y piernas salen de los costados)
  const perp: P = { x: -up.y, y: up.x };
  const shW = (navi ? 34 : b.female ? 38 : 45) + build * 14;
  const waW = (navi ? 20 : b.female ? 30 : 36) + build * 8;
  const hpW = (navi ? 28 : 36) + build * 8 + (b.female ? 6 : 0);
  const shR = add(add(shoulder, perp, shW * 0.72), up, -6);
  const shL = add(add(shoulder, perp, -shW * 0.72), up, -6);
  const hipR = add(hip, perp, hpW * 0.42);
  const hipL = add(hip, perp, -hpW * 0.42);
  const elbR = add(shR, down(pose.rSh), UA);
  const handR = add(elbR, down(pose.rSh + pose.rEl), FA);
  const elbL = add(shL, down(pose.lSh), UA);
  const handL = add(elbL, down(pose.lSh + pose.lEl), FA);
  const kRr: P = { x: kR.x + hipR.x - hip.x, y: kR.y }, aRr: P = { x: aR.x + hipR.x - hip.x, y: aR.y };
  const kLl: P = { x: kL.x + hipL.x - hip.x, y: kL.y }, aLl: P = { x: aL.x + hipL.x - hip.x, y: aL.y };

  const sleeve = b.top ?? b.skin;
  const pantsLong = !navi && b.bottom !== b.skin;
  const thigh = navi ? b.skin : b.bottom;
  const shin = pantsLong ? b.bottom : b.skin;

  const arm = (sh0: P, el: P, hd: P, far: boolean) => (
    <g opacity={far ? 0.96 : 1}>
      {navi ? (
        <>
          <Seg a={sh0} b={el} w={limbW + 2} col={b.skin} />
          <Seg a={el} b={hd} w={limbW} col={b.skin} />
        </>
      ) : (
        <Chain pts={[sh0, el, hd]} ws={[armW * 1.12, armW * 0.84, armW * 0.66]} cols={[b.top && !b.sleeveless ? sleeve : b.skin, b.skin]} bulge={[1.08, 1.12]} />
      )}
      <Hand p={hd} r={limbW * 0.72} col={b.skin} dir={{ x: hd.x - el.x, y: hd.y - el.y }} />
      {navi && b.beads ? <circle cx={el.x * 0.4 + hd.x * 0.6} cy={el.y * 0.4 + hd.y * 0.6} r={limbW * 0.5} fill="none" stroke={b.beads} strokeWidth={5} /> : null}
    </g>
  );
  const leg = (k: P, a: P, h0: P) => (
    <g>
      {navi ? (
        <>
          <Seg a={h0} b={k} w={legW + 3} col={thigh} />
          <Seg a={k} b={a} w={legW - 2} col={shin} />
        </>
      ) : (
        <Chain pts={[h0, k, a]} ws={pantsLong ? [lgW * 1.18, lgW * 0.94, lgW * 0.9] : [lgW * 1.12, lgW * 0.84, lgW * 0.6]} cols={[thigh, shin]} bulge={[1.04, pantsLong ? 1.02 : 1.12]} />
      )}
      {navi ? (
        <ellipse cx={a.x + 12} cy={a.y + 2} rx={20} ry={9} fill={b.skin} stroke={INK} strokeWidth={4} />
      ) : (
        <g>
          <path d={`M ${a.x - 17} ${a.y - 12} Q ${a.x + 4} ${a.y - 16} ${a.x + 14} ${a.y - 8} Q ${a.x + 38} ${a.y - 4} ${a.x + 40} ${a.y + 8} L ${a.x + 40} ${a.y + 13} L ${a.x - 18} ${a.y + 13} Z`} fill={b.shoes ?? "#3a2e26"} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d={`M ${a.x - 17} ${a.y + 8} L ${a.x + 40} ${a.y + 8}`} stroke={tone(b.shoes ?? "#3a2e26", 0.35)} strokeWidth={3.5} />
          <path d={`M ${a.x + 6} ${a.y - 9} q 10 2 16 6`} stroke={tone(b.shoes ?? "#3a2e26", 0.3)} strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );

  // torso
  const pt = (base: P, w: number, side: number) => add(base, perp, w * side);
  const waist = add(hip, up, TORSO * 0.42);
  const torsoPath = `M ${pt(shoulder, shW, -1).x} ${pt(shoulder, shW, -1).y}
    Q ${pt(waist, waW, -1).x} ${pt(waist, waW, -1).y} ${pt(hip, hpW, -1).x} ${pt(hip, hpW, -1).y}
    L ${pt(hip, hpW, 1).x} ${pt(hip, hpW, 1).y}
    Q ${pt(waist, waW, 1).x} ${pt(waist, waW, 1).y} ${pt(shoulder, shW, 1).x} ${pt(shoulder, shW, 1).y}
    Q ${shoulder.x + up.x * 10} ${shoulder.y + up.y * 10} ${pt(shoulder, shW, -1).x} ${pt(shoulder, shW, -1).y} Z`;
  const beltY = add(hip, up, 14);
  const sway = Math.sin(frame * 0.12 + seed) * 6;

  // cola na'vi
  const tail = navi ? (
    <g>
      <path d={`M ${hip.x - 10} ${hip.y - 6} Q ${hip.x - 70} ${hip.y + 30 + sway} ${hip.x - 60 + sway} ${hip.y + 120} Q ${hip.x - 50} ${hip.y + 160} ${hip.x - 80 - sway} ${hip.y + 170}`} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />
      <path d={`M ${hip.x - 10} ${hip.y - 6} Q ${hip.x - 70} ${hip.y + 30 + sway} ${hip.x - 60 + sway} ${hip.y + 120} Q ${hip.x - 50} ${hip.y + 160} ${hip.x - 80 - sway} ${hip.y + 170}`} stroke={b.skin} strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  ) : null;

  // trenza (detrás de la cabeza)
  const braid =
    b.hairStyle === "braid" || b.hairStyle === "long" ? (
      <g>
        <path d={`M ${head.x - HR * 0.6} ${head.y} Q ${head.x - HR - 18} ${head.y + 90} ${head.x - HR - 4 + sway} ${head.y + (b.hairStyle === "long" ? 150 : 210)}`} stroke={INK} strokeWidth={b.hairStyle === "long" ? 44 : 22} fill="none" strokeLinecap="round" />
        <path d={`M ${head.x - HR * 0.6} ${head.y} Q ${head.x - HR - 18} ${head.y + 90} ${head.x - HR - 4 + sway} ${head.y + (b.hairStyle === "long" ? 150 : 210)}`} stroke={b.hair} strokeWidth={b.hairStyle === "long" ? 36 : 14} fill="none" strokeLinecap="round" />
        {b.hairStyle === "braid"
          ? [0.3, 0.5, 0.7, 0.9].map((k, i) => (
              <circle key={i} cx={head.x - HR - 10 + sway * k} cy={head.y + 210 * k} r={4} fill={b.beads ?? "#e8e2c8"} />
            ))
          : null}
      </g>
    ) : null;

  const labelX = x + facing * head.x * s;
  const labelY = y + (head.y - HR - (b.headdress ? 70 : 40)) * s;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity, filter: stone ? "grayscale(1) brightness(1.15)" : undefined }}>
      <ellipse cx={x} cy={y + 4} rx={62 * s} ry={11 * s} fill="rgba(0,0,0,0.25)" />
      <g transform={`translate(${x} ${y}) scale(${facing * s} ${s}) translate(0 ${(TH + SH - 24) * Math.abs(Math.sin((rotate * Math.PI) / 180))}) rotate(${rotate} 0 ${-(TH + SH)})`}>
        {chair ? (
          <g>
            {/* respaldo y rueda grande (detrás del cuerpo) */}
            <path d={`M ${hip.x - 34} ${hip.y + 6} L ${hip.x - 40} ${hip.y - 110} L ${hip.x - 26} ${hip.y - 116}`} stroke="#2a2a30" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x={hip.x - 46} y={hip.y - 100} width={22} height={80} rx={6} fill="#3a4a6a" stroke={INK} strokeWidth={4} />
            <circle cx={hip.x - 6} cy={hip.y + 40} r={62} fill="none" stroke={INK} strokeWidth={14} />
            <circle cx={hip.x - 6} cy={hip.y + 40} r={62} fill="none" stroke="#5a5a66" strokeWidth={7} />
            <circle cx={hip.x - 6} cy={hip.y + 40} r={50} fill="none" stroke="#9a9aa8" strokeWidth={3} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={hip.x - 6} y1={hip.y + 40} x2={hip.x - 6 + Math.cos(i * 1.047 + frame * 0.02) * 50} y2={hip.y + 40 + Math.sin(i * 1.047 + frame * 0.02) * 50} stroke="#8a8a96" strokeWidth={3} />
            ))}
            <circle cx={hip.x - 6} cy={hip.y + 40} r={8} fill="#2a2a30" />
          </g>
        ) : null}
        {tail}
        {braid}
        {arm(shL, elbL, handL, true)}
        {leg(kLl, aLl, hipL)}
        {/* cuello */}
        <Seg a={shoulder} b={neck} w={navi ? 16 : 27} col={b.skin} />
        {/* torso */}
        <defs>
          <linearGradient id={`tg-${who}`} x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0" stopColor={tone(b.top ?? b.skin, -0.22)} />
            <stop offset="0.55" stopColor={b.top ?? b.skin} />
            <stop offset="1" stopColor={tone(b.top ?? b.skin, 0.22)} />
          </linearGradient>
        </defs>
        <path d={torsoPath} fill={`url(#tg-${who})`} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
        {/* músculos / pliegues */}
        {!b.female && !b.top ? (
          <g stroke={tone(b.skin, -0.3)} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7}>
            <path d={`M ${shoulder.x - shW * 0.55} ${shoulder.y + 34} Q ${shoulder.x - shW * 0.2} ${shoulder.y + 52} ${shoulder.x} ${shoulder.y + 36}`} />
            <path d={`M ${shoulder.x + shW * 0.55} ${shoulder.y + 34} Q ${shoulder.x + shW * 0.2} ${shoulder.y + 52} ${shoulder.x} ${shoulder.y + 36}`} />
            <path d={`M ${waist.x} ${waist.y - 30} L ${waist.x} ${waist.y + 20}`} />
          </g>
        ) : null}
        {b.top && !navi ? (
          <g stroke={tone(b.top, -0.3)} strokeWidth={3} fill="none" opacity={0.8}>
            <path d={`M ${shoulder.x - 10} ${shoulder.y + 6} L ${shoulder.x} ${shoulder.y + 26} L ${shoulder.x + 10} ${shoulder.y + 6}`} />
            <rect x={shoulder.x + shW * 0.25} y={shoulder.y + 30} width={18} height={14} rx={3} />
          </g>
        ) : null}
        {/* sombra lateral del torso */}
        <path d={torsoPath} fill="rgba(0,0,0,0.13)" stroke="none" clipPath="none" transform={`translate(${-perp.x * shW * 0.9} ${-perp.y * shW * 0.9})`} opacity={0.0} />
        <path
          d={`M ${pt(shoulder, shW * 0.15, -1).x} ${pt(shoulder, shW * 0.15, -1).y} Q ${pt(waist, waW * 0.5, -1).x} ${pt(waist, waW * 0.5, -1).y} ${pt(hip, hpW * 0.3, -1).x} ${pt(hip, hpW * 0.3, -1).y} L ${pt(hip, hpW * 0.95, -1).x} ${pt(hip, hpW * 0.95, -1).y} Q ${pt(waist, waW * 0.95, -1).x} ${pt(waist, waW * 0.95, -1).y} ${pt(shoulder, shW * 0.95, -1).x} ${pt(shoulder, shW * 0.95, -1).y} Z`}
          fill="rgba(0,0,0,0.14)"
        />
        {b.vest ? <path d={`M ${pt(shoulder, shW * 0.7, -1).x} ${pt(shoulder, shW * 0.7, -1).y} L ${pt(hip, hpW * 0.8, -1).x} ${pt(hip, hpW * 0.8, -1).y} L ${pt(hip, hpW * 0.8, 1).x} ${pt(hip, hpW * 0.8, 1).y} L ${pt(shoulder, shW * 0.7, 1).x} ${pt(shoulder, shW * 0.7, 1).y} Z`} fill={b.vest} stroke={INK} strokeWidth={4} opacity={0.95} /> : null}
        {b.belly ? <ellipse cx={pt(waist, waW * 1.15, 1).x} cy={waist.y + 16} rx={waW * 0.85} ry={46} fill={tone(b.top ?? b.skin, 0.08)} stroke={INK} strokeWidth={OUT} /> : null}
        {b.bandage ? (
          <g>
            <path d={`M ${pt(waist, waW + 3, -1).x} ${waist.y - 16} L ${pt(waist, waW + 3, 1).x} ${waist.y - 16} L ${pt(waist, waW + 3, 1).x} ${waist.y + 14} L ${pt(waist, waW + 3, -1).x} ${waist.y + 14} Z`} fill="#f4f0e8" stroke={INK} strokeWidth={4} />
            <ellipse cx={pt(waist, waW * 0.45, 1).x} cy={waist.y - 1} rx={13} ry={10} fill="#c3121e" opacity={0.9} />
          </g>
        ) : null}
        {b.tie ? <path d={`M ${shoulder.x} ${shoulder.y + 4} l -7 14 l 7 60 l 7 -60 Z`} fill={b.tie} stroke={INK} strokeWidth={3} /> : null}
        {/* rayas na'vi en el pecho */}
        {navi && b.stripes && !b.top ? (
          <g stroke={b.stripes} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75}>
            <path d={`M ${pt(shoulder, shW * 0.6, 1).x} ${pt(shoulder, shW * 0.6, 1).y + 20} q -10 30 -2 60`} />
            <path d={`M ${pt(shoulder, shW * 0.2, -1).x} ${pt(shoulder, shW * 0.2, -1).y + 30} q 8 28 0 54`} />
          </g>
        ) : null}
        {/* top de mujer na'vi / collar */}
        {navi && b.female && b.top ? <path d={`M ${pt(shoulder, shW, -1).x} ${shoulder.y + 34} Q ${shoulder.x} ${shoulder.y + 58} ${pt(shoulder, shW, 1).x} ${shoulder.y + 34}`} stroke={b.beads ?? INK} strokeWidth={6} fill="none" /> : null}
        {navi && b.beads ? (
          <path d={`M ${pt(shoulder, shW * 0.8, -1).x} ${shoulder.y + 4} Q ${shoulder.x} ${shoulder.y + 40} ${pt(shoulder, shW * 0.8, 1).x} ${shoulder.y + 4}`} stroke={b.beads} strokeWidth={7} fill="none" strokeDasharray="2 9" strokeLinecap="round" />
        ) : null}
        {/* cinturón / taparrabos */}
        {navi ? (
          <g>
            <path d={`M ${pt(beltY, hpW + 2, -1).x} ${beltY.y} L ${pt(beltY, hpW + 2, 1).x} ${beltY.y} L ${pt(hip, hpW, 1).x} ${hip.y + 14} L ${hip.x + 10} ${hip.y + 60} L ${hip.x - 6} ${hip.y + 20} L ${pt(hip, hpW, -1).x} ${hip.y + 14} Z`} fill={b.bottom} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </g>
        ) : (
          <g>
            <path d={`M ${pt(beltY, hpW, -1).x} ${beltY.y} L ${pt(beltY, hpW, 1).x} ${beltY.y} L ${pt(hip, hpW, 1).x} ${hip.y + 12} L ${pt(hip, hpW, -1).x} ${hip.y + 12} Z`} fill={b.bottom} stroke={INK} strokeWidth={5} />
            <line x1={pt(beltY, hpW, -1).x} y1={beltY.y + 3} x2={pt(beltY, hpW, 1).x} y2={beltY.y + 3} stroke="#2a2018" strokeWidth={6} />
          </g>
        )}
        {b.oneLeg ? <Seg a={hipR} b={{ x: hipR.x + (kRr.x - hipR.x) * 0.45, y: hipR.y + (kRr.y - hipR.y) * 0.45 }} w={legW + 4} col={b.bottom} /> : leg(kRr, aRr, hipR)}
        {chair ? (
          <g>
            {/* asiento, apoyapiés y ruedita delantera */}
            <rect x={hip.x - 40} y={hip.y + 4} width={100} height={14} rx={5} fill="#3a4a6a" stroke={INK} strokeWidth={4} />
            <path d={`M ${hip.x + 50} ${hip.y + 16} L ${aR.x + 6} ${aR.y + 14} L ${aR.x + 40} ${aR.y + 14}`} stroke="#2a2a30" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={aR.x + 2} cy={aR.y + 36} r={14} fill="#3a3a44" stroke={INK} strokeWidth={4} />
          </g>
        ) : null}
        <Face b={b} c={{ name: c.name }} p={head} HR={HR} turn={pose.headTurn} tilt={pose.headTilt} expression={expression} seed={seed} talking={talking} />
        {arm(shR, elbR, handR, false)}
        {holding ? <g transform={`translate(${handR.x} ${handR.y})`}>{holding}</g> : null}
      </g>
      {showName && !say && (label ?? c.name) ? <Tag x={labelX} y={labelY} name={label ?? c.name} color={c.color} /> : null}
      {say ? <Bubble x={labelX} y={labelY + 20} text={say} k={sayK} color={c.color} name={c.name} /> : null}
    </svg>
  );
};

/** Globo de diálogo sobre la cabeza. */
const Bubble: React.FC<{ x: number; y: number; text: string; k: number; color: string; name: string }> = ({ x, y, text, k, color, name }) => {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const wd of words) {
    if ((cur + " " + wd).trim().length > 20) {
      lines.push(cur.trim());
      cur = wd;
    } else cur += " " + wd;
  }
  if (cur.trim()) lines.push(cur.trim());
  const w = Math.max(...lines.map((l) => l.length)) * 26 + 70;
  const h = lines.length * 56 + 40;
  let bx = Math.max(-380 + w / 2, Math.min(1460 - w / 2, x));
  let top = y - h - 30;
  // si no entra arriba de la cabeza, va al costado
  if (top < 520) {
    top = 520;
    bx = x < 540 ? x + w / 2 + 70 : x - w / 2 - 70;
  }
  return (
    <g transform={`translate(${bx} ${top}) scale(${0.6 + 0.4 * k})`} opacity={k}>
      <path d={`M ${-w / 2 + 24} 0 H ${w / 2 - 24} Q ${w / 2} 0 ${w / 2} 24 V ${h - 24} Q ${w / 2} ${h} ${w / 2 - 24} ${h} H ${Math.min(30, w / 2 - 30) + (x - bx)} L ${x - bx} ${h + 34} L ${Math.max(-30, -w / 2 + 30) + (x - bx) + 20} ${h} H ${-w / 2 + 24} Q ${-w / 2} ${h} ${-w / 2} ${h - 24} V 24 Q ${-w / 2} 0 ${-w / 2 + 24} 0 Z`} fill="#ffffff" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2 + 16} y={-22} width={name.length * 17 + 28} height={36} rx={18} fill={color} stroke={INK} strokeWidth={4} />
      <text x={-w / 2 + 30} y={4} fontFamily={FONT} fontWeight={700} fontSize={24} fill="#fff">{name}</text>
      {lines.map((l, i) => (
        <text key={i} x={0} y={60 + i * 56} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={46} fill={INK}>
          {l}
        </text>
      ))}
    </g>
  );
};

const Tag: React.FC<{ x: number; y: number; name: string; color: string }> = ({ x, y, name, color }) => {
  const w = name.length * 23 + 40;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-30} width={w} height={56} rx={28} fill={color} stroke={INK} strokeWidth={5} />
      <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#ffffff" stroke={INK} strokeWidth={0.5}>
        {name}
      </text>
    </g>
  );
};

/** Pelo ondulado (por mechones), con canas opcionales. */
const WavyHair: React.FC<{ b: Body; rx: number; ry: number; seed: number; shaggy?: boolean }> = ({ b, rx, ry, seed, shaggy }) => {
  const R = (t: number, k = 1) => ({ x: (rx + 8) * k * Math.cos((t * Math.PI) / 180), y: -(ry + 8) * k * Math.sin((t * Math.PI) / 180) });
  const t0 = shaggy ? 212 : 204, t1 = -14, N = 10;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const t = t0 + ((t1 - t0) * i) / N;
    const p = R(t);
    if (i === 0) d += `M ${p.x} ${p.y + (shaggy ? 30 : 16)}`;
    else {
      const tm = t0 + ((t1 - t0) * (i - 0.5)) / N;
      const c = R(tm, shaggy ? 1.05 + 0.03 * Math.sin(i * 2.3 + seed) : 1.13 + 0.04 * Math.sin(i * 2.3 + seed));
      d += ` Q ${c.x} ${c.y} ${p.x} ${p.y}`;
    }
  }
  // línea del pelo con mechones que caen sobre la frente
  d += ` Q ${rx * 0.98} ${-ry * 0.1} ${rx * 0.78} ${-ry * 0.32}`;
  d += ` Q ${rx * 0.62} ${-ry * 0.32} ${rx * 0.52} ${-ry * 0.5}`;
  d += ` Q ${rx * 0.36} ${-ry * 0.36} ${rx * 0.12} ${-ry * 0.58}`;
  d += ` Q ${-rx * 0.1} ${-ry * 0.42} ${-rx * 0.32} ${-ry * 0.56}`;
  d += ` Q ${-rx * 0.62} ${-ry * 0.38} ${-rx * 0.72} ${-ry * 0.08}`;
  d += ` Q ${-rx * 0.78} ${ry * 0.1} ${-rx * 0.74} ${ry * 0.3} Z`;
  const dark = tone(b.hair, -0.3);
  const hi = b.hairHi ?? tone(b.hair, 0.35);
  // mechones de atrás (nuca, tapan la oreja lejana)
  const back = [0, 1, 2, 3].map((i) => {
    const x0 = -rx * (0.98 - i * 0.05), y0 = ry * (0.05 + i * 0.12);
    const len = (shaggy ? 46 : 30) + i * 4;
    return `M ${x0} ${y0} q ${-14 + i * 2} ${len * 0.5} ${-2 + (i % 2) * 6} ${len} q 8 -6 12 -${len * 0.7}`;
  });
  return (
    <g strokeLinejoin="round">
      {back.map((bd, i) => <path key={i} d={bd} fill={b.hair} stroke={INK} strokeWidth={3.5} />)}
      <path d={d} fill={b.hair} stroke={INK} strokeWidth={4} />
      {/* rulos (Rick) o mechones lacios desprolijos (Daryl) */}
      {shaggy ? [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = -rx * 0.75 + i * rx * 0.26;
        return <path key={`s${i}`} d={`M ${x} ${-ry * 0.95 + Math.abs(i - 3) * 6} Q ${x + 6} ${-ry * 0.55} ${x + 2 + (i % 2) * 6} ${-ry * 0.3 + (i % 3) * 8}`} stroke={dark} strokeWidth={3} fill="none" strokeLinecap="round" />;
      }) : [0, 1, 2, 3, 4, 5].map((i) => {
        const a = 160 - i * 26;
        const p = R(a, 0.82);
        return <path key={i} d={`M ${p.x - 8} ${p.y + 2} q 6 -10 14 -2 q 4 6 -2 10`} stroke={dark} strokeWidth={3} fill="none" strokeLinecap="round" />;
      })}
      {/* canas / brillo */}
      {[0, 1, 2, 3].map((i) => {
        const a = 150 - i * 34;
        const p = R(a, 0.94), q = R(a - 14, 0.72);
        return <path key={`h${i}`} d={`M ${p.x} ${p.y} Q ${(p.x + q.x) / 2 + 6} ${(p.y + q.y) / 2 - 6} ${q.x} ${q.y}`} stroke={hi} strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={0.85} />;
      })}
    </g>
  );
};

/** Barba tupida o de varios días (con textura y bigote). */
const Beard: React.FC<{ b: Body; rx: number; ry: number; fx: number; seed: number }> = ({ b, rx, ry, fx, seed }) => {
  const col = b.beard as string;
  if (b.beardStyle !== "stubble") {
    return (
      <g>
        <path d={`M ${-rx * 0.88} ${ry * 0.05} Q ${-rx * 0.8} ${ry * 1.05} ${fx * 0.5} ${ry * 1.08} Q ${rx * 0.8} ${ry * 1.05} ${rx * 0.88} ${ry * 0.05} Q ${fx * 0.5} ${ry * 0.55} ${-rx * 0.88} ${ry * 0.05} Z`} fill={col} stroke={INK} strokeWidth={3} opacity={0.95} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-rx * 0.5 + i * rx * 0.25 + fx * 0.4} ${ry * 0.6} l ${2 - i} 12`} stroke={tone(col, 0.3)} strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />)}
      </g>
    );
  }
  const area = `M ${-rx * 0.86} ${-ry * 0.02} Q ${-rx * 0.82} ${ry * 0.92} ${fx * 0.5} ${ry * 1.02} Q ${rx * 0.82} ${ry * 0.92} ${rx * 0.86} ${-ry * 0.02} Q ${rx * 0.62} ${ry * 0.3} ${fx + 18} ${ry * 0.22} Q ${fx} ${ry * 0.12} ${fx - 18} ${ry * 0.22} Q ${-rx * 0.62} ${ry * 0.3} ${-rx * 0.86} ${-ry * 0.02} Z`;
  const dots = Array.from({ length: 70 }).map((_, i) => {
    const u = random(seed * 13 + i) * 2 - 1, v = random(seed * 29 + i * 3);
    const x = u * rx * 0.8, y = ry * (0.25 + v * 0.72) - Math.abs(u) * ry * 0.18;
    return { x, y, c: i % 3 === 0 ? (b.hairHi ?? tone(col, 0.45)) : tone(col, -0.25) };
  });
  return (
    <g>
      <path d={area} fill={col} opacity={0.5} />
      <path d={area} fill={b.hairHi ?? col} opacity={b.hairHi ? 0.18 : 0} />
      {dots.slice(0, 14).map((d, i) => <path key={i} d={`M ${d.x} ${d.y} l ${i % 2 ? 1.5 : -1.5} 4`} stroke={tone(col, -0.15)} strokeWidth={1.6} strokeLinecap="round" opacity={0.45} />)}
      {/* bigote */}
      <path d={`M ${fx - 17} ${ry * 0.31} Q ${fx} ${ry * 0.17} ${fx + 17} ${ry * 0.31} Q ${fx} ${ry * 0.25} ${fx - 17} ${ry * 0.31} Z`} fill={tone(col, -0.1)} stroke={tone(col, -0.35)} strokeWidth={1.5} />
    </g>
  );
};

const Face: React.FC<{ b: Body; c: { name: string }; p: P; HR: number; turn: number; tilt: number; expression: Expression; seed: number; talking?: boolean }> = ({ b, p, HR, turn, tilt, expression, seed, talking = false }) => {
  const frame = useCurrentFrame();
  const navi = b.kind === "navi";
  const undead = b.eye === "#f0f0d0";
  const period = 90 + Math.floor(random(seed) * 40);
  const ph = (frame + seed * 7) % period;
  const blink = expression === "sleep" ? 1 : ph < 5 ? 1 - Math.abs(ph - 2.5) / 2.5 : 0;
  const fx = turn * 14;
  const rx = HR * (navi ? 0.86 : 0.95);
  const ry = HR * (navi ? 1.12 : 1.05);
  const eyeSp = navi ? 17 : 16;
  const eyeRx = navi ? 11 : 8;
  const eyeRy = (navi ? 12 : 9.2) * (1 - blink * 0.92) * (expression === "surprise" ? 1.12 : expression === "focus" ? 0.75 : 1);
  const eyeY = navi ? -6 : -4;

  const brow = (side: -1 | 1) => {
    const bx = fx + side * eyeSp;
    let y1 = -22, y2 = -22;
    if (expression === "surprise") { y1 = -32; y2 = -32; }
    if (expression === "anger") { y1 = -13; y2 = -25; }
    if (expression === "sadness") { y1 = -28; y2 = -18; }
    if (expression === "focus") { y1 = -16; y2 = -20; }
    if (expression === "joy") { y1 = -25; y2 = -24; }
    if (navi) return <path d={`M ${bx - side * 3} ${y1 + eyeY + 4} L ${bx + side * 13} ${y2 + eyeY + 4}`} stroke="#1c2a4a" strokeWidth={6} strokeLinecap="round" />;
    const a = { x: bx - side * 5, y: y1 + eyeY + 5 }, c = { x: bx + side * 14, y: y2 + eyeY + 3 };
    const browCol = b.hairStyle === "bald" && b.beard ? b.beard : tone(b.hair, -0.25);
    return <path d={`M ${a.x} ${a.y + 3} Q ${(a.x + c.x) / 2} ${Math.min(a.y, c.y) - 5} ${c.x} ${c.y} Q ${(a.x + c.x) / 2} ${Math.min(a.y, c.y) - 1} ${a.x} ${a.y - 3} Z`} fill={browCol} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />;
  };
  const mouth = () => {
    const m = fx * 1.05;
    const my = navi ? 26 : 22;
    if (undead) {
      const o = 6 + Math.abs(Math.sin(frame * 0.12 + seed)) * 6;
      return (
        <g>
          <path d={`M ${m - 14} ${my - 2} Q ${m} ${my - 6} ${m + 14} ${my} L ${m + 10} ${my + o} Q ${m} ${my + o + 4} ${m - 12} ${my + o - 2} Z`} fill="#2a0e14" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M ${m - 9} ${my - 3} l 2 6 l 3 -6 l 3 6 l 3 -6 l 3 6 l 2 -6`} stroke="#d8d0a8" strokeWidth={2.5} fill="none" strokeLinejoin="round" />
        </g>
      );
    }
    if (talking && expression !== "sleep") {
      const o = Math.abs(Math.sin(frame * 0.85 + seed)) * 0.8 + 0.15 * Math.abs(Math.sin(frame * 2.1));
      return <ellipse cx={m} cy={my + 2} rx={11 - o * 2} ry={2 + o * 10} fill="#6a1a2a" stroke={INK} strokeWidth={4} />;
    }
    switch (expression) {
      case "joy":
        return <path d={`M ${m - 15} ${my - 4} Q ${m} ${my + 16} ${m + 15} ${my - 4} Z`} fill="#6a1a2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "surprise":
        return <ellipse cx={m} cy={my + 2} rx={8} ry={11} fill="#6a1a2a" stroke={INK} strokeWidth={4} />;
      case "anger":
        return (
          <g>
            <path d={`M ${m - 15} ${my + 4} Q ${m} ${my - 8} ${m + 15} ${my + 4} L ${m + 15} ${my + 8} L ${m - 15} ${my + 8} Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            {navi ? <path d={`M ${m - 9} ${my + 2} l 3 7 l 3 -7 M ${m + 3} ${my + 2} l 3 7 l 3 -7`} stroke={INK} strokeWidth={2} fill="#fff" /> : null}
          </g>
        );
      case "sadness":
        return <path d={`M ${m - 11} ${my + 6} Q ${m} ${my - 4} ${m + 11} ${my + 6}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case "focus":
        return <path d={`M ${m - 9} ${my + 2} L ${m + 10} ${my}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      default:
        return <path d={`M ${m - 10} ${my} Q ${m} ${my + 6} ${m + 10} ${my}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    }
  };

  const eye = (side: -1 | 1) => {
    const ex = fx + side * eyeSp;
    if (!navi && !undead) {
      // ojos simples y relajados: óvalo oscuro con brillo, sin blanco alrededor
      const ry2 = Math.max(1.2, 7 * (1 - blink * 0.85) * (expression === "surprise" ? 1.15 : expression === "focus" ? 0.7 : 1));
      if (ry2 < 2.5) return <path d={`M ${ex - 6} ${eyeY + 1} Q ${ex} ${eyeY + 4} ${ex + 6} ${eyeY + 1}`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />;
      return (
        <g>
          <ellipse cx={ex + turn * 2} cy={eyeY + 1} rx={5.4} ry={ry2} fill={tone(b.eye, -0.62)} />
          <circle cx={ex + turn * 2 - 1.6} cy={eyeY - ry2 * 0.35} r={2} fill="#fff" />
          {expression === "joy" ? <path d={`M ${ex - 7} ${eyeY + 6} Q ${ex} ${eyeY + 1} ${ex + 7} ${eyeY + 6}`} stroke={b.skin} strokeWidth={4} fill="none" /> : null}
        </g>
      );
    }
    return (
      <g>
        <ellipse cx={ex} cy={eyeY} rx={eyeRx} ry={Math.max(1, eyeRy)} fill={navi ? b.eye : undead ? "#e4e6c4" : "#ffffff"} stroke={INK} strokeWidth={navi ? 3.5 : 2.6} />
        {eyeRy > 3 && undead ? <circle cx={ex + turn * 2} cy={eyeY + 1} r={2.2} fill="#8a8a70" /> : null}
        {eyeRy > 3 && !undead ? (
          <>
            {!navi ? <ellipse cx={ex + turn * 2} cy={eyeY + 1.5} rx={Math.min(eyeRx - 1.2, 7.2)} ry={Math.min(Math.max(1, eyeRy) - 1, 8.2)} fill={tone(b.eye, -0.25)} /> : null}
            <ellipse cx={ex + turn * 2} cy={eyeY + 2} rx={navi ? 3.6 : 4.2} ry={navi ? 3.6 : Math.min(5, Math.max(1, eyeRy) - 3)} fill={INK} />
            <circle cx={ex + turn * 2 - 2.4} cy={eyeY - 2} r={2.6} fill="#fff" />
            <circle cx={ex + turn * 2 + 2.4} cy={eyeY + 4} r={1.2} fill="#fff" opacity={0.85} />
          </>
        ) : null}
        {!navi && !undead ? <path d={`M ${ex - eyeRx} ${eyeY - Math.max(1, eyeRy) * 0.45} Q ${ex} ${eyeY - Math.max(1, eyeRy) - 2} ${ex + eyeRx} ${eyeY - Math.max(1, eyeRy) * 0.45}`} fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" /> : null}
      </g>
    );
  };

  // orejas
  const earX = -rx * 0.75 + fx * 0.3;
  const ear = navi ? (
    <g>
      <path d={`M ${earX} ${-6} Q ${earX - 34} ${-40} ${earX - 26} ${-70} Q ${earX - 4} ${-40} ${earX + 10} ${-14} Z`} fill={b.skin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${earX - 2} ${-14} Q ${earX - 22} ${-38} ${earX - 22} ${-58} Q ${earX - 6} ${-38} ${earX + 4} ${-18} Z`} fill={tone(b.skin, -0.25)} />
    </g>
  ) : (
    <ellipse cx={earX - 2} cy={2} rx={8} ry={12} fill={b.skin} stroke={INK} strokeWidth={4} />
  );

  const hair = () => {
    switch (b.hairStyle) {
      case "buzz":
        return <path d={`M ${-rx} ${-8} Q ${-rx} ${-ry - 4} 0 ${-ry - 4} Q ${rx} ${-ry - 4} ${rx} ${-8} Q ${rx * 0.6} ${-ry * 0.62} 0 ${-ry * 0.66} Q ${-rx * 0.7} ${-ry * 0.62} ${-rx} ${-8} Z`} fill={b.hair} stroke={INK} strokeWidth={4} />;
      case "short":
        return <path d={`M ${-rx - 2} ${-2} Q ${-rx - 6} ${-ry - 10} 4 ${-ry - 8} Q ${rx + 6} ${-ry - 6} ${rx + 2} ${-10} L ${rx * 0.4} ${-ry * 0.6} L ${rx * 0.1} ${-ry * 0.5} L ${-rx * 0.3} ${-ry * 0.62} Q ${-rx * 0.8} ${-ry * 0.4} ${-rx - 2} ${-2} Z`} fill={b.hair} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "bob":
        return <path d={`M ${-rx - 6} ${30} Q ${-rx - 12} ${-ry - 10} 0 ${-ry - 8} Q ${rx + 12} ${-ry - 10} ${rx + 6} ${16} Q ${rx * 0.5} ${-ry * 0.5} ${-rx * 0.2} ${-ry * 0.58} Q ${-rx * 0.6} ${-10} ${-rx * 0.65} ${32} Z`} fill={b.hair} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "bun":
        return (
          <g fill={b.hair} stroke={INK} strokeWidth={4}>
            <circle cx={-rx * 0.6} cy={-ry * 0.95} r={16} />
            <path d={`M ${-rx} ${-4} Q ${-rx} ${-ry - 4} 0 ${-ry - 4} Q ${rx} ${-ry - 4} ${rx} ${-6} Q ${rx * 0.4} ${-ry * 0.7} ${-rx * 0.6} ${-ry * 0.5} Z`} />
          </g>
        );
      case "braid":
      case "long":
        return <path d={`M ${-rx - 3} ${6} Q ${-rx - 6} ${-ry - 8} 0 ${-ry - 6} Q ${rx + 4} ${-ry - 6} ${rx + 1} ${-14} Q ${rx * 0.3} ${-ry * 0.75} ${-rx * 0.45} ${-ry * 0.55} Q ${-rx * 0.8} ${-ry * 0.2} ${-rx - 3} ${6} Z`} fill={b.hair} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "wavy":
      case "shaggy":
        return <WavyHair b={b} rx={rx} ry={ry} seed={seed} shaggy={b.hairStyle === "shaggy"} />;
      default:
        return null;
    }
  };
  const sheen = !navi && b.hairStyle !== "bald" && b.hairStyle !== "wavy" && b.hairStyle !== "shaggy" ? (
    <path d={`M ${-rx * 0.45} ${-ry * 0.92} Q ${rx * 0.05} ${-ry * 1.08} ${rx * 0.5} ${-ry * 0.86}`} stroke={b.hairHi ?? tone(b.hair, 0.35)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
  ) : null;

  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${tilt})`}>
      {ear}
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={b.skin} stroke={INK} strokeWidth={OUT} />
      {/* sombra de la cara */}
      <path d={`M ${-rx * 0.2} ${-ry} Q ${-rx * 1.15} ${0} ${-rx * 0.2} ${ry} Q ${-rx * 0.95} ${0} ${-rx * 0.2} ${-ry} Z`} fill={b.shade} opacity={0.0} />
      <ellipse cx={-rx * 0.45} cy={ry * 0.1} rx={rx * 0.5} ry={ry * 0.85} fill="rgba(0,0,0,0.09)" />
      <ellipse cx={rx * 0.3} cy={-ry * 0.45} rx={rx * 0.35} ry={ry * 0.22} fill="#ffffff" opacity={0.14} />
      {/* mejillas */}
      {undead ? (
        <g>
          <ellipse cx={fx - eyeSp} cy={eyeY + 1} rx={15} ry={14} fill="#2a3a22" opacity={0.55} />
          <ellipse cx={fx + eyeSp} cy={eyeY + 1} rx={15} ry={14} fill="#2a3a22" opacity={0.55} />
          <path d={`M ${fx - rx * 0.7} ${ry * 0.1} l 8 6 l -2 8 l 7 5 M ${fx + rx * 0.45} ${-ry * 0.6} l -6 8 l 4 6`} stroke="#4a5a3a" strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.8} />
          <ellipse cx={fx + 24} cy={16} rx={9} ry={6} fill="#5a3a3a" opacity={0.35} />
        </g>
      ) : (
        <g>
          <ellipse cx={fx - 26} cy={12} rx={10} ry={6} fill={navi ? tone(b.skin, -0.2) : "#e88a8a"} opacity={0.45} />
          <ellipse cx={fx + 26} cy={12} rx={10} ry={6} fill={navi ? tone(b.skin, -0.2) : "#e88a8a"} opacity={0.45} />
        </g>
      )}
      {/* rayas y pecas fosforescentes na'vi */}
      {navi && b.stripes ? (
        <g stroke={b.stripes} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.8}>
          <path d={`M ${fx - 4} ${-ry * 0.9} q -6 18 -2 34`} />
          <path d={`M ${fx + 14} ${-ry * 0.85} q 4 16 2 30`} />
          <path d={`M ${fx - 24} ${-ry * 0.75} q -6 16 -4 28`} />
          <path d={`M ${fx + rx * 0.55} ${10} q 6 10 2 22`} />
        </g>
      ) : null}
      {navi
        ? [0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={fx - 22 + i * 11 + (i % 2) * 3} cy={8 + (i % 2) * 6} r={2.2} fill="#bff4ff" opacity={0.9} />
          ))
        : null}
      {b.paint ? <path d={`M ${fx - 34} ${-2} L ${fx - 8} ${4} M ${fx + 8} ${4} L ${fx + 34} ${-2}`} stroke={b.paint} strokeWidth={6} strokeLinecap="round" /> : null}
      {hair()}
      {sheen}
      {b.headdress ? (
        <g>
          <path d={`M ${-rx} ${-ry * 0.55} Q 0 ${-ry * 0.85} ${rx} ${-ry * 0.55}`} stroke={b.headdress} strokeWidth={7} fill="none" strokeDasharray="3 8" strokeLinecap="round" />
          {[-1, 0, 1].map((k) => (
            <path key={k} d={`M ${k * 16} ${-ry - 2} q ${k * 8 - 4} -40 ${k * 14} -64`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />
          ))}
          {[-1, 0, 1].map((k) => (
            <path key={`f${k}`} d={`M ${k * 16} ${-ry - 2} q ${k * 8 - 4} -40 ${k * 14} -64`} stroke={b.headdress} strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ) : null}
      {b.beard ? <Beard b={b} rx={rx} ry={ry} fx={fx} seed={seed} /> : null}
      {!navi && b.lines ? (
        <g stroke={tone(b.skin, -0.22)} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.4}>
          <path d={`M ${fx - 22} ${-ry * 0.62} q 22 -7 44 0`} />
          <path d={`M ${fx - 16} ${-ry * 0.5} q 16 -5 32 0`} />
          <path d={`M ${fx - eyeSp - 13} ${eyeY + 8} l -7 4 M ${fx + eyeSp + 13} ${eyeY + 8} l 7 4`} />
          <path d={`M ${fx - 9} ${8} q -9 8 -10 18 M ${fx + 15} ${8} q 9 8 10 18`} />
        </g>
      ) : null}
      {eye(-1)}
      {eye(1)}
      {brow(-1)}
      {brow(1)}
      {/* nariz */}
      {navi ? (
        <path d={`M ${fx + 2} ${-4} L ${fx + 6} ${12} Q ${fx} ${17} ${fx - 7} ${12}`} fill="none" stroke={b.stripes ?? INK} strokeWidth={4} strokeLinecap="round" />
      ) : (
        <g>
          <path d={`M ${fx + 3} ${-6} Q ${fx + 10} ${10} ${fx + 2} ${13}`} fill="none" stroke={tone(b.skin, -0.22)} strokeWidth={4} strokeLinecap="round" />
          <circle cx={fx - 1} cy={12} r={1.8} fill={tone(b.skin, -0.4)} />
          <path d={`M ${fx + 6} ${-2} q 2 4 1 7`} stroke="#ffffff" strokeWidth={2} opacity={0.35} fill="none" strokeLinecap="round" />
        </g>
      )}
      {mouth()}
      {b.scar ? <path d={`M ${fx - 26} ${-30} L ${fx - 8} ${10} M ${fx - 22} ${-18} l 6 -3 M ${fx - 17} ${-6} l 6 -3`} stroke="#b05a4a" strokeWidth={3.5} strokeLinecap="round" /> : null}
      {b.glasses ? (
        <g stroke={INK} strokeWidth={3.5} fill="rgba(255,255,255,0.15)">
          <rect x={fx - eyeSp - 12} y={eyeY - 10} width={24} height={20} rx={6} />
          <rect x={fx + eyeSp - 12} y={eyeY - 10} width={24} height={20} rx={6} />
          <line x1={fx - eyeSp + 12} y1={eyeY} x2={fx + eyeSp - 12} y2={eyeY} />
        </g>
      ) : null}
      {b.hat ? (
        <g stroke={INK} strokeWidth={4}>
          {b.hat === "sheriff" ? (
            <>
              <ellipse cx={0} cy={-ry * 0.72} rx={rx * 1.75} ry={ry * 0.22} fill={b.hatColor ?? "#c8a060"} />
              <path d={`M ${-rx * 0.85} ${-ry * 0.72} Q ${-rx * 0.85} ${-ry * 1.55} 0 ${-ry * 1.5} Q ${rx * 0.85} ${-ry * 1.55} ${rx * 0.85} ${-ry * 0.72} Z`} fill={b.hatColor ?? "#c8a060"} />
              <rect x={-rx * 0.85} y={-ry * 0.95} width={rx * 1.7} height={ry * 0.16} fill="#6a4a2a" />
            </>
          ) : b.hat === "cap" ? (
            <>
              <path d={`M ${-rx * 0.95} ${-ry * 0.55} Q ${-rx} ${-ry * 1.4} 0 ${-ry * 1.38} Q ${rx} ${-ry * 1.4} ${rx * 0.95} ${-ry * 0.55} Z`} fill={b.hatColor ?? "#2a3a7a"} />
              <path d={`M ${fx > 0 ? rx * 0.6 : -rx * 0.6} ${-ry * 0.62} L ${fx > 0 ? rx * 1.6 : -rx * 1.6} ${-ry * 0.5} L ${fx > 0 ? rx * 0.7 : -rx * 0.7} ${-ry * 0.4} Z`} fill={b.hatColor ?? "#2a3a7a"} />
            </>
          ) : (
            <>
              <path d={`M ${-rx * 1.3} ${-ry * 0.45} Q 0 ${-ry * 0.75} ${rx * 1.3} ${-ry * 0.45} L ${rx * 0.85} ${-ry * 0.8} Q 0 ${-ry * 1.55} ${-rx * 0.85} ${-ry * 0.8} Z`} fill={b.hatColor ?? "#e8e0c0"} />
            </>
          )}
        </g>
      ) : null}
      {b.headphones ? (
        <g stroke={INK} strokeWidth={4}>
          <path d={`M ${-rx * 0.92} ${-4} Q ${-rx * 0.9} ${-ry * 1.25} 0 ${-ry * 1.22} Q ${rx * 0.9} ${-ry * 1.25} ${rx * 0.92} ${-4}`} fill="none" stroke={INK} strokeWidth={9} />
          <rect x={-rx - 9} y={-16} width={18} height={34} rx={7} fill={b.headphones} />
          <rect x={rx - 9} y={-16} width={18} height={34} rx={7} fill={b.headphones} />
        </g>
      ) : null}
      {b.patch ? <g><path d={`M ${-rx * 0.95} ${eyeY - 26} L ${rx * 0.95} ${eyeY - 4}`} stroke={INK} strokeWidth={5} /><ellipse cx={fx - eyeSp} cy={eyeY} rx={19} ry={16} fill={INK} /></g> : null}
      {b.bag ? <path d={`M ${-rx * 1.08} ${ry * 0.6} Q ${-rx * 1.25} ${-ry * 1.3} 0 ${-ry * 1.25} Q ${rx * 1.25} ${-ry * 1.3} ${rx * 1.08} ${ry * 0.6} Q 0 ${ry * 0.85} ${-rx * 1.08} ${ry * 0.6} Z`} fill="#c8b890" stroke={INK} strokeWidth={4} /> : null}
      {b.blind ? <rect x={-rx * 1.02} y={-ry * 0.42} width={rx * 2.04} height={ry * 0.42} rx={6} fill="#f4f2ea" stroke={INK} strokeWidth={4} /> : null}
      {b.bleed ? <path d={`M ${fx - 6} ${ry * 0.22} q -4 22 2 40 q 8 -16 6 -40 Z M ${fx + 10} ${ry * 0.24} q -2 16 3 28`} fill="#c3121e" stroke="#c3121e" strokeWidth={5} strokeLinecap="round" /> : null}
      {b.mask ? (
        <g>
          <path d={`M ${fx - rx * 0.85} ${-2} Q ${fx} ${-12} ${fx + rx * 0.85} ${-2} L ${fx + rx * 0.7} ${ry * 0.75} Q ${fx} ${ry * 1.05} ${fx - rx * 0.7} ${ry * 0.75} Z`} fill="rgba(190,230,255,0.35)" stroke={INK} strokeWidth={4} />
          <path d={`M ${fx - rx * 0.6} ${ry * 0.8} q -20 30 -40 60`} stroke="#3a3a44" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};
