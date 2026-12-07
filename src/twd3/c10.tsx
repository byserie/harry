import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ruta } from "../twd/sets3";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, lie, zs } from "./kit";
import { Negro, Prision, PrisionLejos, Puente } from "./sets4";
import data from "../data/w3c10.audio.json";

const T = tools(data, "w3c10");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <PrisionLejos t={t} walkers={0} />,
    chars: [C("rick3", "Rick", 200, [{ t: 0.4, walk: 760, dur: D("a") - 1 }, { t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚶 *RICK BUSCA A LORI*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick3", "Rick", 300, [{ t: w("b", "sigue"), walk: 700, dur: 2.4 }, { t: 0, expr: "sadness" }]),
      C("lorib", "Lori", 760, [{ t: 0, alpha: 0.6, dur: 0.01 }, { t: w("b", "sigue"), walk: 1200, dur: 2.6 }, { t: 0, expr: "sadness" }]),
      C("hershel3", "Hershel", 0, [{ t: w("b", "hershel"), talk: 2 }, { t: w("b", "hershel"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "hershel") - 0.2} text="👻 *LORI, ENTRE LOS ÁRBOLES*" color={RED} />
        <Card t={t} t0={w("b", "hershel") - 0.2} t1={D("b") + 0.2} text="🙉 *YA NO ESCUCHA A NADIE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("glenn3", "Glenn", 440, [{ t: 0.2, talk: 3 }, { t: 0.3, pose: "point", dur: 1.4 }, { t: 2, pose: "point", dur: 1.2 }, { t: 0, expr: "anger" }]),
      C("maggie", "Maggie", 700, [{ t: w("c", "maggie"), expr: "sadness" }], { facing: -1 }),
      C("carol3", "Carol", 180, [], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "enojado") - 0.2} text="🎖️ *GLENN TOMA EL MANDO*" />
        <Card t={t} t0={w("c", "enojado") - 0.2} t1={D("c") + 0.2} text="😠 *QUIERE VENGANZA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("daryl3", "Daryl", 200, [{ t: w("d", "corre"), walk: 520, dur: 0.8, run: true }, { t: w("d", "corre") + 0.8, pose: "point", dur: 99 }], { holding: () => <Ballesta /> }),
      C("merle3", "Merle", 40, [{ t: w("d", "merle", 1), talk: 2 }, { t: 0, expr: "joy" }]),
      C("woodbury1", "", 860, [{ t: 0, expr: "surprise" }, { t: 0, pose: "armsUp", dur: 99 }], { facing: -1 }),
      C("chico", "", 980, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      ...zs(3, 1500, 1100, 0.2, 3),
    ],
    sfx: [{ t: w("d", "corre") + 1, s: "arrow", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "corre") - 0.2} text="🌉 *UNA FAMILIA ATRAPADA*" />
        <Card t={t} t0={w("d", "merle", 1) - 0.2} t1={D("d") + 0.2} text="🚗 MERLE *QUIERE EL AUTO*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0, expr: "anger" }, { t: 0.3, talk: 2 }, { t: w("e", "muestra"), face: -1 }, { t: w("e", "dice") - 0.3, face: 1 }, { t: w("e", "dice"), talk: 2.4 }, { t: w("e", "dice"), pose: "point", dur: 2 }]),
      C("merle3", "Merle", 640, [{ t: 0, expr: "anger" }, { t: 0.4, talk: 1.6 }, { t: w("e", "cicatrices"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "muestra") - 0.2} text="💢 *DISCUTEN COMO NUNCA*" color={RED} />
        <Card t={t} t0={w("e", "muestra") - 0.2} t1={w("e", "dice") - 0.2} text="💔 *LAS CICATRICES*" />
        <Card t={t} t0={w("e", "dice") - 0.2} t1={D("e") + 0.2} text="«VOS TE FUISTE, *YO ME QUEDÉ*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("daryl3", "Daryl", 500, [{ t: 0.4, walk: 900, dur: D("f") - 1 }], { holding: () => <Ballesta /> }),
      C("merle3", "Merle", 260, [{ t: 0, expr: "sadness" }, { t: w("f", "sigue") - 0.2, walk: 700, dur: 2 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "merle") - 0.2} text="🏠 *DARYL VUELVE*" />
        <Card t={t} t0={w("f", "sigue") - 0.2} t1={D("f") + 0.2} text="🚶 *MERLE LO SIGUE*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("axel", "Axel", 380, [{ t: 0.2, talk: 3 }, { t: 0, expr: "joy" }, { t: w("g", "ríe"), pose: "shrug", dur: 1 }]),
      C("carol3", "Carol", 620, [{ t: w("g", "reír"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "tranquilo") - 0.4} text="😄 *AXEL LA HACE REÍR*" />
        <Card t={t} t0={w("g", "tranquilo") - 0.4} t1={D("g") + 0.2} text="☀️ *UN DÍA TRANQUILO*…" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("axel", "Axel", 380, [{ t: 0, expr: "joy" }, { t: w("h", "disparo") + 0.1, rot: -90, dur: 0.5 }, { t: w("h", "disparo") + 0.1, expr: "sleep" }]),
      C("carol3", "Carol", 620, [{ t: w("h", "disparo") + 0.1, expr: "surprise" }, { t: w("h", "disparo") + 0.1, pose: "surprised", dur: 99 }], { facing: -1 }),
      C("gob2", "Gobernador", 1300, [{ t: w("h", "gobernador"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, y: 1250, s: 0.7, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("h", "disparo"), s: "shot", v: 0.9 }, { t: w("h", "disparar"), s: "shot", v: 0.6 }, { t: w("h", "disparar") + 0.4, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "disparo")} t1={w("h", "disparo") + 0.5} />
        <Card t={t} t0={w("h", "disparo") + 0.3} t1={w("h", "gobernador") - 0.2} text="💥 *UN DISPARO*" color={RED} />
        <Card t={t} t0={w("h", "gobernador") - 0.2} t1={D("h") + 0.2} text="😈 *ATACA EL GOBERNADOR*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Prision t={t} smoke={0.4} />,
    chars: [
      C("carol3", "Carol", 560, [lie(-90), { t: 0, expr: "surprise" }], { y: 1560 }),
      C("glenn3", "Glenn", 160, [{ t: w("i", "glenn"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { y: 1150, s: 0.75, holding: () => <Rifle /> }),
      C("maggie", "Maggie", 900, [{ t: w("i", "glenn"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { y: 1150, s: 0.75, facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: 0.4, s: "shot", v: 0.5 }, { t: 1, s: "shot", v: 0.5 }, { t: w("i", "balas"), s: "clank", v: 0.6 }, { t: w("i", "glenn") + 0.3, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "balas") - 0.2} text="🛡️ *CAROL SE CUBRE*" />
        <Card t={t} t0={w("i", "balas") - 0.2} t1={D("i") + 0.2} text="🔫 *BALAS POR TODOS LADOS*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <PrisionLejos t={t} walkers={1} />,
    chars: [
      C("rick3", "Rick", 0, [{ t: w("j", "corre"), walk: 900, dur: 2.4, run: true }, { t: 0, expr: "surprise" }], { holding: () => <Pistola /> }),
      ...zs(3, -500, 600, w("j", "corre") + 0.3, 3),
    ],
    sfx: [{ t: w("j", "muertos"), s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "corre") - 0.2} text="😰 RICK, *AFUERA*" color={RED} />
        <Card t={t} t0={w("j", "corre") - 0.2} t1={D("j") + 0.2} text="🏃 *CORRE AL PORTÓN*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Prision t={t} truck={t < w("k", "aparece") ? -1 : 1900 - 1250 * Math.min(1, (t - w("k", "aparece")) / 2)} gateOpen={t > w("k", "rompe")} />,
    chars: [C("rick3", "Rick", 300, [{ t: w("k", "aparece"), expr: "surprise" }, { t: w("k", "rompe"), pose: "cower", dur: 1.4 }], { holding: () => <Pistola /> })],
    sfx: [{ t: w("k", "aparece"), s: "engine", v: 0.8 }, { t: w("k", "rompe"), s: "crash", v: 0.9 }, { t: w("k", "abre"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "aparece") - 0.2} t1={w("k", "rompe") - 0.2} text="🚚 *¡UN CAMIÓN!*" color={RED} />
        <Card t={t} t0={w("k", "rompe") - 0.2} t1={D("k") + 0.2} text="💥 *ROMPE EL PORTÓN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Prision t={t} truck={650} gateOpen />,
    chars: [
      C("rick3", "Rick", 200, [{ t: w("l", "dispara"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }, { t: w("l", "balas"), expr: "surprise" }], { holding: () => <Pistola /> }),
      ...zs(5, 1200, 520, 0.2, D("l") - 0.5, { gap: 120 }),
    ],
    sfx: [{ t: w("l", "dispara"), s: "shot", v: 0.6 }, { t: w("l", "dispara") + 0.4, s: "shot", v: 0.6 }, { t: w("l", "dispara") + 0.8, s: "shot", v: 0.6 }, { t: w("l", "balas"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "dispara") - 0.2} text="🧟 *LLENO DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("l", "balas") - 0.2} t1={D("l") + 0.2} text="😱 *SIN BALAS*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Prision t={t} truck={650} gateOpen />,
    chars: [
      C("rick3", "Rick", 200, [{ t: 0, pose: "cower", dur: w("m", "flecha") + 0.4 }, { t: w("m", "flecha") + 0.3, expr: "surprise" }]),
      C("zombi3", "", 420, [{ t: 0.1, walk: 300, dur: 0.6 }, { t: w("m", "flecha") + 0.1, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("daryl3", "Daryl", 1300, [{ t: w("m", "daryl") - 0.6, walk: 760, dur: 1, run: true }, { t: w("m", "disparan"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Ballesta /> }),
      C("merle3", "Merle", 1460, [{ t: w("m", "daryl") - 0.4, walk: 940, dur: 1, run: true }, { t: w("m", "disparan"), pose: "point", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Rifle /> }),
      ...zs(2, 640, 560, 0, 2, { who: ["zombi1", "zombi5"], hideAt: w("m", "disparan") + 0.8 }),
    ],
    sfx: [{ t: w("m", "flecha"), s: "arrow", v: 0.9 }, { t: w("m", "disparan"), s: "shot", v: 0.7 }, { t: w("m", "disparan") + 0.5, s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("m", "flecha") - 0.2} t1={w("m", "daryl") - 0.2} text="🏹 *¡UNA FLECHA!*" />
        <Card t={t} t0={w("m", "daryl") - 0.2} t1={D("m") + 0.2} text="🔥 *¡VOLVIERON LOS DIXON!*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [C("gob2", "Gobernador", 540, [{ t: 0, expr: "joy" }, { t: w("n", "sube"), walk: 860, dur: 2.5 }], { holding: () => <Rifle /> })],
    sfx: [{ t: w("n", "sube") + 0.5, s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "vino") - 0.2} text="😏 *SE VA SONRIENDO*" />
        <Card t={t} t0={w("n", "vino", 1) - 0.2} t1={D("n") + 0.2} text="⚠️ *VA A VOLVER*" color={RED} />
      </>
    ),
  },
};

export const w3c10: HorrorDef = {
  id: "w3c10",
  audio: T.audio,
  scenes,
  hook: "El Gobernador atacó con un camión… lleno de MUERTOS.",
  hookScene: "l",
  hookAt: 0.2,
  hookSfx: "crash",
  question: "¿El Gobernador es el peor villano de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T3 · CAP 10",
  dyn: true,
};
