import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Cuchillo, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, zs } from "./kit";
import { Cafeteria, Celdas, Escoba, Machete, Negro, Pasillo, Prision } from "./sets4";
import data from "../data/w3c2.audio.json";

const T = tools(data, "w3c2");
const { w, D } = T;

const Linea: React.FC = () => <W><path d="M 540 1460 L 540 1760" stroke="#f4f0e0" strokeWidth={10} strokeDasharray="30 18" /></W>;
const Libro: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={0} y={-40} width={60} height={46} fill="#3a6aa8" /><line x1={30} y1={-40} x2={30} y2={6} /></g>;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Cafeteria t={t} bars={false} />,
    chars: [
      C("rick3", "Rick", 240, [{ t: 0, expr: "anger" }, { t: w("a", "apuntan"), pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 80, [{ t: w("a", "apuntan"), pose: "point", dur: 99 }], { holding: () => <Ballesta /> }),
      C("tomas", "Tomás", 760, [{ t: 0, expr: "anger" }, { t: w("a", "apuntan"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
      C("andrew", "Andrew", 920, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("a", "apuntan"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔫 *FRENTE A FRENTE*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Prision t={t} walkers={1} />,
    chars: [
      C("axel", "Axel", 360, [{ t: 0, expr: "neutral" }, { t: w("b", "ventana"), expr: "surprise" }, { t: w("b", "abierta"), pose: "surprised", dur: 2 }]),
      C("oscar", "Oscar", 560, [{ t: w("b", "ventana"), expr: "surprise" }]),
      C("bigtiny", "Big Tiny", 760, [{ t: w("b", "ventana") + 0.2, expr: "surprise" }]),
    ],
    sfx: [{ t: w("b", "muertos"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "ventana") - 0.2} text="⏳ *10 MESES* ENCERRADOS" />
        <Card t={t} t0={w("b", "ventana") - 0.2} t1={D("b") + 0.2} text="😮 NO SABÍAN *NADA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Cafeteria t={t} bars={false} />,
    chars: [
      C("axel", "Axel", 420, [{ t: 0.2, talk: D("c") - 1 }, { t: 0, expr: "sadness" }]),
      C("rick3", "Rick", 720, [{ t: 0, expr: "focus" }], { facing: -1 }),
      C("zguardia", "", 160, [hide(w("c", "volvió") - 0.2), { t: 0, expr: "joy" }], { opacity: 0.55 }),
    ],
    sfx: [{ t: w("c", "volvió"), s: "creak", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "nunca") - 0.2} text="👮 «EL GUARDIA *IBA A VOLVER*»" />
        <Card t={t} t0={w("c", "nunca") - 0.2} t1={w("c", "comieron") - 0.2} text="🚫 *NUNCA VOLVIÓ*" color={RED} />
        <Card t={t} t0={w("c", "comieron") - 0.2} t1={D("c") + 0.2} text="🥫 *LATAS*, DIEZ MESES" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Cafeteria t={t} bars={false} />,
    under: () => <Linea />,
    chars: [
      C("tomas", "Tomás", 720, [{ t: w("d", "tomás") - 0.1, talk: 2 }, { t: 0, expr: "anger" }, { t: w("d", "trato") + 0.5, pose: "crossed", dur: 99 }], { facing: -1 }),
      C("rick3", "Rick", 360, [{ t: 0, expr: "focus" }, { t: w("d", "trato"), talk: 3.5 }, { t: w("d", "trato"), pose: "point", dur: 1.4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "rick") - 0.2} text="😠 TOMÁS, *EL JEFE*" color={RED} />
        <Card t={t} t0={w("d", "rick") - 0.2} t1={D("d") + 0.2} text="🤝 *UN TRATO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Pasillo t={t} dark={0.3} />,
    chars: [
      C("rick3", "Rick", 160, [{ t: w("e", "cabeza") - 0.1, talk: 2 }, { t: w("e", "cabeza"), pose: "point", dur: 1.4 }]),
      C("daryl3", "Daryl", 20, [], { holding: () => <Ballesta /> }),
      C("tomas", "Tomás", 520, [{ t: w("e", "violento"), pose: "armsUp", dur: 0.4 }, { t: w("e", "violento") + 0.6, pose: "armsUp", dur: 0.4 }, { t: 0, expr: "anger" }], { holding: () => <Escoba /> }),
      C("zguardia", "", 760, [{ t: w("e", "violento") + 0.3, rot: 90, dur: 0.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "violento") + 0.2, s: "hit", v: 0.7 }, { t: w("e", "violento") + 0.8, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "tomás") - 0.2} text="🎯 «*A LA CABEZA*»" />
        <Card t={t} t0={w("e", "tomás") - 0.2} t1={D("e") + 0.2} text="💢 TOMÁS PEGA *DONDE SEA*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Pasillo t={t} dark={0.35} />,
    chars: [
      C("bigtiny", "Big Tiny", 460, [{ t: w("f", "araña"), expr: "surprise" }, { t: w("f", "araña") + 0.2, pose: "hold", dur: 99 }, { t: w("f", "dice"), talk: 2 }]),
      C("zguardia", "", 700, [{ t: w("f", "araña") - 0.3, move: { x: 600 }, dur: 0.3 }, { t: w("f", "araña") + 0.3, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("rick3", "Rick", 180, [{ t: w("f", "todos"), expr: "sadness" }]),
      C("tomas", "Tomás", 900, [{ t: w("f", "todos"), expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "araña"), s: "scratch", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "araña") - 0.2} t1={w("f", "todos") - 0.2} text="😰 ARAÑAZO A *BIG TINY*" color={RED} />
        <Card t={t} t0={w("f", "todos") - 0.2} t1={D("f") + 0.2} text="🧟 TODOS SABEN *QUÉ SIGNIFICA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Pasillo t={t} dark={0.4} />,
    chars: [
      C("tomas", "Tomás", 560, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "armsUp", dur: 0.4 }, { t: 0.8, pose: "armsUp", dur: 0.4 }, { t: 1.4, pose: "armsUp", dur: 0.4 }], { holding: () => <Escoba /> }),
      C("bigtiny", "Big Tiny", 760, [{ t: 0.4, rot: 90, dur: 0.45 }], { facing: -1 }),
      C("rick3", "Rick", 200, [{ t: w("g", "rick"), expr: "anger" }, { t: w("g", "peligroso"), look: 1 }]),
    ],
    sfx: [{ t: 0.3, s: "hit", v: 0.7 }, { t: 0.9, s: "hit", v: 0.7 }, { t: 1.5, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={0.35} t1={w("g", "moverse") + 0.3} />
        <Card t={t} t0={0.2} t1={w("g", "rick") - 0.2} text="😨 *A SU PROPIO AMIGO*" color={RED} />
        <Card t={t} t0={w("g", "rick") - 0.2} t1={D("g") + 0.2} text="⚠️ ESE HOMBRE ES *PELIGROSO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Pasillo t={t} dark={0.4} />,
    chars: [
      C("tomas", "Tomás", 300, [{ t: w("h", "tira") - 0.2, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }]),
      C("zguardia", "", 420, [{ t: w("h", "tira"), move: { x: 700 }, dur: 0.4 }, { t: w("h", "tira") + 0.4, rot: 90, dur: 0.3 }]),
      C("rick3", "Rick", 700, [{ t: w("h", "esquiva") - 0.1, move: { x: 860 }, dur: 0.25 }, { t: w("h", "esquiva"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "tira"), s: "whoosh", v: 0.7 }, { t: w("h", "esquiva") + 0.2, s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "tira") - 0.2} t1={w("h", "esquiva") - 0.2} text="🤔 ¿*UN ACCIDENTE*?" color={RED} />
        <Card t={t} t0={w("h", "esquiva") - 0.2} t1={D("h") + 0.2} text="😮 *POR CENTÍMETROS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Pasillo t={t} dark={0.4} />,
    chars: [
      C("tomas", "Tomás", 420, [{ t: 0, expr: "anger" }, { t: w("i", "levanta"), pose: "armsUp", dur: 1.2 }], { holding: () => <Machete /> }),
      C("rick3", "Rick", 680, [{ t: 0, expr: "anger" }, { t: w("i", "rápido"), pose: "armsUp", dur: 0.5 }], { facing: -1, holding: () => <Machete /> }),
    ],
    sfx: [{ t: w("i", "clava") + 0.1, s: "hit", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "levanta") - 0.2} t1={w("i", "clava")} text="🔪 *MACHETE CONTRA MACHETE*" color={RED} />
        <Negro t={t} t0={w("i", "clava")} t1={w("i", "clava") + 1.1} />
        <Card t={t} t0={w("i", "clava") + 0.2} t1={D("i") + 0.2} text="💀 RICK *FUE MÁS RÁPIDO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Prision t={t} walkers={0.8} gateOpen={t < w("j", "cierra")} />,
    chars: [
      C("andrew", "Andrew", 300, [{ t: 0.2, walk: 900, dur: 1.6, run: true }, { t: 0, expr: "surprise" }, { t: w("j", "rodeado"), pose: "cower", dur: 99 }]),
      C("rick3", "Rick", 0, [{ t: w("j", "persigue") - 0.2, walk: 460, dur: 1, run: true }, { t: w("j", "cierra"), pose: "hold", dur: 1 }, { t: 0, expr: "anger" }], { holding: () => <Machete /> }),
      ...zs(4, 1500, 1060, w("j", "afuera") - 1, 2),
    ],
    sfx: [{ t: w("j", "cierra") + 0.1, s: "clank", v: 0.9 }, { t: w("j", "rodeado"), s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "cierra") - 0.2} text="🏃 ANDREW *ESCAPA*" />
        <Card t={t} t0={w("j", "cierra") - 0.2} t1={D("j") + 0.2} text="🔒 *AFUERA, CON LOS MUERTOS*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Celdas t={t} dark={0.3} />,
    chars: [
      C("axel", "Axel", 520, [{ t: 0, pose: "cower", dur: w("k", "rick") + 1 }, { t: w("k", "ruegan"), talk: 2 }, { t: 0, expr: "sadness" }], { facing: -1 }),
      C("oscar", "Oscar", 720, [{ t: 0, pose: "armsUp", dur: w("k", "rick") + 1 }, { t: 0, expr: "surprise" }], { facing: -1 }),
      C("rick3", "Rick", 240, [{ t: 0, expr: "anger" }, { t: w("k", "encierra"), pose: "point", dur: 1.5 }, { t: w("k", "encierra"), talk: 2 }], { holding: () => <Machete /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "encierra") - 0.2} text="🙏 «*NO QUEREMOS PELEAR*»" />
        <Card t={t} t0={w("k", "encierra") - 0.2} t1={D("k") + 0.2} text="🧹 *QUE SE LO GANEN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Celdas t={t} dark={0.4} />,
    chars: [
      C("zguardia", "", 600, [lie(-90), { t: 0, expr: "sleep" }], { y: 1500 }),
      C("carol3", "Carol", 380, [{ t: 0, expr: "focus" }, { t: w("l", "practica"), pose: "hold", dur: 3 }, { t: w("l", "lori"), expr: "sadness" }], { holding: (t) => (t < w("l", "lori") ? <Cuchillo /> : <Libro />) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "lori") - 0.2} text="📕 CAROL *PRACTICA*" />
        <Card t={t} t0={w("l", "lori") - 0.2} t1={D("l") + 0.2} text="🤰 *POR SI LORI LO NECESITA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Celdas t={t} dark={0.2} />,
    chars: [
      C("hershel3", "Hershel", 520, [lie(-90), { t: 0, expr: "sleep" }, { t: w("m", "abre"), expr: "neutral" }, { t: w("m", "sonríe"), expr: "joy" }], { y: 1520 }),
      C("maggie", "Maggie", 260, [{ t: 0, expr: "sadness" }, { t: w("m", "abre"), expr: "joy" }]),
      C("glenn3", "Glenn", 100, [{ t: w("m", "abre"), expr: "joy" }]),
      C("lori3", "Lori", 820, [{ t: w("m", "mano") - 0.3, walk: 740, dur: 0.4 }, { t: w("m", "mano"), pose: "hold", dur: 2 }, { t: w("m", "sonríe"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "abre"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "abre") - 0.2} text="🌡️ LE *BAJA LA FIEBRE*" />
        <Card t={t} t0={w("m", "abre") - 0.2} t1={D("m") + 0.2} text="😊 HERSHEL *DESPIERTA*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Celdas t={t} dark={0.3} />,
    chars: [
      C("lori3", "Lori", 300, [{ t: 0, expr: "joy" }, { t: w("n", "lori"), expr: "sadness" }, { t: w("n", "lori"), look: 1 }]),
      C("rick3", "Rick", 860, [{ t: 0, expr: "sadness" }], { facing: 1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "lori") - 0.2} text="🎉 *FESTEJAN EN SILENCIO*" />
        <Card t={t} t0={w("n", "lori") - 0.2} t1={D("n") + 0.2} text="💔 *¿TIENE ARREGLO?*" color={RED} />
      </>
    ),
  },
};

export const w3c2: HorrorDef = {
  id: "w3c2",
  audio: T.audio,
  scenes,
  hook: "Los presos querían la prisión… y Rick tuvo que DECIDIR.",
  hookScene: "i",
  hookAt: w("i", "levanta"),
  hookSfx: "hit",
  question: "¿Rick hizo bien con Tomás? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T3 · CAP 2",
  dyn: true,
};
