import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ruta } from "../twd/sets3";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, hide, zs } from "./kit";
import { Arena, Celdas, Katana, Martillo, Negro, Woodbury } from "./sets4";
import data from "../data/w3c9.audio.json";

const T = tools(data, "w3c9");
const { w, D } = T;

const Humo: React.FC<{ t: number; t0: number; k?: number }> = ({ t, t0, k = 0.55 }) => <div style={{ position: "absolute", inset: 0, background: `rgba(200,200,210,${k})`, opacity: Math.min(1, Math.max(0, (t - t0) / 1)) }} />;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Arena t={t} />,
    chars: [
      C("daryl3", "Daryl", 640, [{ t: 0, expr: "anger" }], { facing: -1 }),
      C("merle3", "Merle", 360, [{ t: 0, expr: "anger" }, { t: 0, pose: "angry", dur: 99 }]),
    ],
    sfx: [{ t: w("a", "peleen") - 0.3, s: "cheer", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="📣 «*¡PELEEN!*»" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Arena t={t} />,
    chars: [
      C("daryl3", "Daryl", 600, [{ t: 0.4, rot: -80, dur: 0.4 }, { t: 0.4, move: { y: 1560 }, dur: 0.4 }, { t: 0, expr: "anger" }, { t: w("b", "susurra"), expr: "surprise" }], { facing: -1 }),
      C("merle3", "Merle", 380, [{ t: 0.2, pose: "armsUp", dur: 0.4 }, { t: w("b", "susurra") - 0.1, talk: 3 }, { t: 0, expr: "anger" }, { t: w("b", "seguime"), expr: "focus" }]),
      ...zs(2, -300, 120, w("b", "muertos"), 3, { who: ["zombi2", "zombi4"] }),
      ...zs(2, 1400, 950, w("b", "muertos"), 3, { who: ["zombi1", "zombi5"] }),
    ],
    sfx: [{ t: 0.4, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "susurra") - 0.2} text="👊 *MERLE LE PEGA*" color={RED} />
        <Card t={t} t0={w("b", "susurra") - 0.2} t1={w("b", "muertos") - 0.2} text="🤫 «*SEGUIME LA CORRIENTE*»" />
        <Card t={t} t0={w("b", "muertos") - 0.2} t1={D("b") + 0.2} text="🧟 *SE ACERCAN*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Arena t={t} smoke={t > w("c", "humo") ? 1 : 0} panic={t > w("c", "explota")} />,
    chars: [
      C("rick3", "Rick", 160, [{ t: w("c", "disparan"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("maggie", "Maggie", 360, [{ t: w("c", "disparan"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("woodbury1", "", 760, [{ t: w("c", "corre"), walk: 1400, dur: 1.4, run: true }, { t: 0, expr: "surprise" }]),
      C("woodbury2", "", 900, [{ t: w("c", "corre") + 0.2, walk: 1500, dur: 1.4, run: true }, { t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: w("c", "explota"), s: "boom", v: 0.8 }, { t: w("c", "disparan"), s: "shot", v: 0.6 }, { t: w("c", "disparan") + 0.4, s: "shot", v: 0.6 }, { t: w("c", "humo"), s: "hiss", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Humo t={t} t0={w("c", "humo")} />
        <Card t={t} t0={w("c", "explota") - 0.2} t1={w("c", "gente") - 0.2} text="💥 *¡EXPLOTA TODO!*" color={RED} />
        <Card t={t} t0={w("c", "gente") - 0.2} t1={D("c") + 0.2} text="💨 *NADIE VE NADA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Woodbury t={t} night panic />,
    chars: [
      C("daryl3", "Daryl", 500, [{ t: 0.2, walk: -300, dur: 2, run: true }], { facing: -1 }),
      C("merle3", "Merle", 680, [{ t: 0.4, walk: -200, dur: 2, run: true }], { facing: -1 }),
      C("rick3", "Rick", 200, [{ t: w("d", "rick"), pose: "point", dur: 1.4 }, { t: w("d", "rick") + 0.6, walk: -400, dur: 2, run: true }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Humo t={t} t0={0} k={0.4} />
        <Card t={t} t0={0.2} t1={w("d", "rick") - 0.2} text="🏃 *ESCAPAN JUNTOS*" />
        <Card t={t} t0={w("d", "rick") - 0.2} t1={D("d") + 0.2} text="🌲 *AL BOSQUE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("merle3", "Merle", 480, [{ t: 0, expr: "joy" }, { t: 0, pose: "crossed", dur: 99 }]),
      C("glenn3", "Glenn", 220, [{ t: w("e", "glenn"), expr: "anger" }, { t: w("e", "glenn"), pose: "point", dur: 3 }, { t: w("e", "glenn") + 0.2, talk: 3 }]),
      C("michonne", "Michonne", 760, [{ t: w("e", "michonne"), expr: "anger" }, { t: w("e", "michonne"), talk: 2 }], { facing: -1, holding: () => <Katana /> }),
      C("daryl3", "Daryl", 900, [{ t: 0, expr: "sadness" }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "glenn") - 0.2} text="🚫 *NO ACEPTAN A MERLE*" color={RED} />
        <Card t={t} t0={w("e", "glenn") - 0.2} t1={w("e", "michonne") - 0.2} text="😡 *GLENN, FURIOSO*" />
        <Card t={t} t0={w("e", "michonne") - 0.2} t1={D("e") + 0.2} text="⚔️ *MICHONNE TAMPOCO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("merle3", "Merle", 680, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }, { t: 0, pose: "crossed", dur: 99 }], { facing: -1 }),
      C("rick3", "Rick", 300, [{ t: w("f", "rick") - 0.1, talk: 2.4 }, { t: w("f", "rick"), expr: "focus" }, { t: w("f", "daryl"), expr: "surprise" }]),
      C("daryl3", "Daryl", 860, [{ t: w("f", "daryl") - 0.1, talk: 2.4 }, { t: w("f", "daryl"), expr: "anger" }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "rick") - 0.2} text="😏 «*SON UNOS BLANDOS*»" />
        <Card t={t} t0={w("f", "rick") - 0.2} t1={w("f", "daryl") - 0.2} text="🚫 MERLE *NO VA A LA PRISIÓN*" />
        <Card t={t} t0={w("f", "daryl") - 0.2} t1={D("f") + 0.2} text="😱 «*YO TAMPOCO*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("carol3", "Carol", 200, [{ t: 0, expr: "sadness" }, { t: 0, pose: "sad", dur: 99 }]),
      C("glenn3", "Glenn", 380, [{ t: 0, expr: "sadness" }]),
      C("daryl3", "Daryl", 620, [{ t: w("g", "hermanos"), walk: 1500, dur: 3 }, { t: 0, expr: "sadness" }], { holding: () => <Ballesta /> }),
      C("merle3", "Merle", 780, [{ t: w("g", "hermanos") + 0.2, walk: 1660, dur: 3 }, { t: 0, expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "hermanos") - 0.2} text="😢 *CAROL LLORA*" />
        <Card t={t} t0={w("g", "hermanos") - 0.2} t1={D("g") + 0.2} text="🚶‍♂️🚶‍♂️ *LOS DIXON SE VAN*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("glenn3", "Glenn", 200, [{ t: w("h", "baja"), walk: 460, dur: 0.8 }, { t: w("h", "aplasta"), pose: "armsUp", dur: 0.4 }, { t: w("h", "aplasta") + 0.6, pose: "armsUp", dur: 0.4 }, { t: 0, expr: "anger" }]),
      C("zombi2", "", 760, [{ t: 0.2, walk: 640, dur: 1.4 }, { t: w("h", "aplasta") + 0.2, rot: 90, dur: 0.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "aplasta") + 0.2, s: "hit", v: 0.8 }, { t: w("h", "aplasta") + 0.8, s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "aplasta") - 0.2} text="🚗 *UN MUERTO EN EL CAMINO*" />
        <Negro t={t} t0={w("h", "aplasta") + 0.3} t1={w("h", "aplasta") + 1.5} />
        <Card t={t} t0={w("h", "como") - 0.2} t1={D("h") + 0.2} text="😡 *COMO SI FUERA MERLE*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Woodbury t={t} crowd={1} />,
    chars: [
      C("gob2", "Gobernador", 300, [{ t: w("i", "gobernador") - 0.6, walk: 420, dur: 0.8 }, { t: 0, expr: "anger" }, { t: w("i", "dispara") - 0.3, pose: "point", dur: 1.6 }], { holding: () => <Pistola /> }),
      C("woodbury1", "Vecino", 700, [{ t: 0, expr: "sadness" }, { t: w("i", "mordido"), pose: "sad", dur: 99 }, hide(w("i", "dispara") + 0.2)], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "dispara"), s: "shot", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "gobernador") - 0.2} text="😰 *EL PUEBLO, ATERRADO*" />
        <Card t={t} t0={w("i", "gobernador") - 0.2} t1={w("i", "dispara") - 0.2} text="🏴‍☠️ *YA NO SONRÍE*" color={RED} />
        <Negro t={t} t0={w("i", "dispara") - 0.05} t1={w("i", "dispara") + 1} />
        <Card t={t} t0={w("i", "dispara") + 0.6} t1={D("i") + 0.2} text="😨 *DELANTE DE TODOS*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Woodbury t={t} crowd={1} />,
    chars: [
      C("andrea", "Andrea", 460, [{ t: 0.2, talk: D("j") * 0.5 }, { t: 0, expr: "focus" }, { t: 0.4, pose: "point", dur: 1.4 }]),
      C("gob2", "Gobernador", 860, [{ t: 0, expr: "focus" }], { facing: -1, y: 1100, s: 0.6 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "gente") - 0.2} text="🗣️ «*JUNTOS ESTAMOS SEGUROS*»" />
        <Card t={t} t0={w("j", "gobernador") - 0.2} t1={D("j") + 0.2} text="👁️ *EL GOBERNADOR MIRA*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("tyreese", "Tyreese", 520, [{ t: 0.2, talk: 3 }, { t: w("k", "ofrecen"), talk: 2.6 }, { t: 0, expr: "sadness" }], { facing: -1, holding: () => <Martillo /> }),
      C("sasha", "Sasha", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
      C("rick3", "Rick", 260, [{ t: 0, expr: "focus" }, { t: 0, pose: "crossed", dur: 99 }]),
      C("hershel3", "Hershel", 80, [{ t: w("k", "hershel") - 0.1, talk: 2 }, { t: w("k", "hershel"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "ofrecen") - 0.2} text="🙏 *PIDEN QUEDARSE*" />
        <Card t={t} t0={w("k", "ofrecen") - 0.2} t1={w("k", "hershel") - 0.2} text="⛏️ «*LO QUE HAGA FALTA*»" />
        <Card t={t} t0={w("k", "hershel") - 0.2} t1={D("k") + 0.2} text="👍 «*SON BUENA GENTE*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("rick3", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("l", "mira"), look: 1 }, { t: w("l", "lori"), expr: "surprise" }]),
      C("tyreese", "Tyreese", 560, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("lorib", "Lori", 820, [{ t: 0, alpha: 0, dur: 0.01 }, { t: w("l", "lori") - 0.1, alpha: 0.7, dur: 0.6 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1120, s: 0.7 }),
    ],
    sfx: [{ t: w("l", "lori"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "pronto") - 0.2} text="🤝 *¿VA A ACEPTAR?*" />
        <Card t={t} t0={w("l", "lori") - 0.1} t1={D("l") + 0.2} text="👻 *LORI, DE BLANCO*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("rick3", "Rick", 300, [{ t: 0, expr: "anger" }, { t: 0.1, talk: 3 }, { t: w("m", "apunta"), pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("tyreese", "Tyreese", 600, [{ t: 0, expr: "surprise" }, { t: w("m", "apunta"), pose: "armsUp", dur: 99 }], { facing: -1 }),
      C("sasha", "Sasha", 780, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("hershel3", "Hershel", 80, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "todos", 1) - 0.2} text="😱 «*¡VÁYANSE!*»" color={RED} />
        <Card t={t} t0={w("m", "nadie") - 0.6} t1={D("m") + 0.2} text="👀 *AHÍ ARRIBA NO HAY NADIE*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("tyreese", "Tyreese", 600, [{ t: 0.2, walk: 1400, dur: 2.4 }], { holding: () => <Martillo /> }),
      C("sasha", "Sasha", 780, [{ t: 0.3, walk: 1560, dur: 2.4 }]),
      C("rick3", "Rick", 360, [{ t: 0, expr: "sadness" }, { t: w("n", "rick"), look: 1 }]),
      C("carl3", "Carl", 140, [{ t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "rick") - 0.2} text="🚪 *TYREESE Y SASHA SE VAN*" />
        <Card t={t} t0={w("n", "carl") - 0.2} t1={D("n") + 0.2} text="😶 *CARL LO MIRA*" />
      </>
    ),
  },
};

export const w3c9: HorrorDef = {
  id: "w3c9",
  audio: T.audio,
  scenes,
  hook: "Rescató a Daryl… pero Daryl eligió a su HERMANO.",
  hookScene: "f",
  hookAt: w("f", "daryl"),
  hookSfx: "heartbeat",
  question: "¿Daryl hizo bien en irse? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T3 · CAP 9",
  dyn: true,
};
