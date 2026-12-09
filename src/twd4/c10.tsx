import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { BusAdentro, Ruta } from "../twd/sets3";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Bebe, Celdas, Prision } from "../twd3/sets4";
import { Camion, Vias } from "./sets5";
import data from "../data/w4c10.audio.json";

const T = tools(data, "w4c10");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("beth4", "Beth", 360, [{ t: w("a", "beth"), walk: 560, dur: 3 }]),
      C("daryl3", "Daryl", 200, [{ t: w("a", "beth"), walk: 400, dur: 3 }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌲 BETH Y DARYL, *SOLOS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Vias t={t} />,
    chars: [
      C("beth4", "Beth", 360, [{ t: 0.2, talk: 1.4 }, { t: w("b", "llora"), expr: "sadness" }]),
      C("daryl3", "Daryl", 620, [{ t: 0, expr: "neutral" }, { t: w("b", "también"), expr: "sadness" }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "persiguen") - 0.2} text="🤷 DARYL *YA NO QUIERE NADA*" />
        <Card t={t} t0={w("b", "persiguen") - 0.2} t1={D("b") + 0.2} text="🛤️ *UN RASTRO EN LAS VÍAS*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("beth4", "Beth", 420, [{ t: w("c", "ríe"), pose: "cheer", dur: 1.2 }, { t: 0, expr: "joy" }, { t: w("c", "dice") - 0.1, talk: 2.4 }]),
      C("daryl3", "Daryl", 720, [{ t: 0, expr: "neutral" }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "dice") - 0.2} text="🍪 GALLETAS Y *JUGO DE UVA*" />
        <Card t={t} t0={w("c", "dice") - 0.2} t1={D("c") + 0.2} text="🌼 «TODAVÍA HAY *COSAS LINDAS*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Vias t={t} />,
    chars: [
      C("lizzie", "Lizzie", 260, [{ t: 0.2, walk: 460, dur: 4 }]),
      C("mika", "Mika", 400, [{ t: 0.2, walk: 600, dur: 4 }]),
      C("tyreese", "Tyreese", 560, [{ t: 0.2, walk: 760, dur: 4 }, { t: 0, pose: "hold", dur: 99 }, { t: w("d", "viva"), expr: "joy" }], { holding: () => <Bebe /> }),
    ],
    sfx: [{ t: w("d", "viva"), s: "sparkle", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "judith") - 0.2} text="👶 TYREESE *CON UN BEBÉ*" />
        <Card t={t} t0={w("d", "judith") - 0.2} t1={D("d") + 0.2} text="💖 ¡JUDITH *ESTÁ VIVA*!" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Vias t={t} walkers={3} />,
    chars: [
      ...zs(3, 1300, 820, 0.2, 3, { hideAt: w("e", "carol") + 1.4 }),
      ...zs(2, -300, 120, 0.4, 3, { hideAt: w("e", "carol") + 1.4 }),
      C("tyreese", "Tyreese", 560, [{ t: w("e", "pelea"), pose: "armsUp", dur: 0.5 }, { t: w("e", "pelea") + 0.8, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }]),
      C("lizzie", "", 360, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }]),
      C("carol4", "Carol", 1300, [{ t: w("e", "carol") - 0.3, run: true, walk: 860, dur: 0.6 }, { t: w("e", "mata"), pose: "point", dur: 2 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("e", "pelea"), s: "hit", v: 0.7 }, { t: w("e", "mata"), s: "shot", v: 0.7 }, { t: w("e", "mata") + 0.4, s: "shot", v: 0.7 }, { t: w("e", "mata") + 0.8, s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "carol") - 0.2} text="🧟 *LOS RODEAN*" color={RED} />
        <Card t={t} t0={w("e", "carol") - 0.2} t1={D("e") + 0.2} text="🦸‍♀️ ¡APARECE *CAROL*!" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Vias t={t} dusk />,
    chars: [
      C("carol4", "Carol", 360, [{ t: 0, expr: "sadness" }, { t: w("f", "decide"), expr: "focus" }]),
      C("tyreese", "Tyreese", 660, [{ t: 0, expr: "joy" }, { t: 0, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Bebe /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "decide") - 0.2} text="🤐 ÉL NO SABE *LO DE KAREN*" color={RED} />
        <Card t={t} t0={w("f", "decide") - 0.2} t1={D("f") + 0.2} text="🤫 *NO LE CUENTA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Vias t={t} sign />,
    chars: [
      C("carol4", "Carol", 300, [{ t: w("g", "vamos") - 0.2, talk: 0.8 }, { t: 0, expr: "focus" }]),
      C("tyreese", "Tyreese", 820, [{ t: 0, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Bebe /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "llegan") - 0.2} text="🪧 *TERMINUS*" />
        <Card t={t} t0={w("g", "llegan") - 0.2} t1={D("g") + 0.2} text="🏁 «LOS QUE LLEGAN, *SOBREVIVEN*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <BusAdentro t={t} />,
    chars: [
      C("maggie", "Maggie", 460, [{ t: w("h", "revisa"), walk: 620, dur: 1.4 }, { t: w("h", "muertos"), expr: "sadness" }, { t: w("h", "esperanza"), expr: "focus" }], { holding: () => <Pistola /> }),
      C("zombi5", "", 820, [lie(90)], { y: 1560 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "revisa") - 0.2} text="🔎 MAGGIE *BUSCA A GLENN*" />
        <Card t={t} t0={w("h", "revisa") - 0.2} t1={w("h", "esperanza") - 0.2} text="🚌 *NO ESTÁ*" color={RED} />
        <Card t={t} t0={w("h", "esperanza") - 0.2} t1={D("h") + 0.2} text="💪 *NO PIERDE LA ESPERANZA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Celdas t={t} dark={0.4} />,
    chars: [C("glenn4", "Glenn", 540, [lie(90), { t: 0, expr: "sleep" }, { t: w("i", "despierta"), rot: 0, dur: 0.4 }, { t: w("i", "despierta") + 0.1, expr: "surprise" }, { t: w("i", "sale"), walk: 1100, dur: 2 }], { y: 1620 })],
    sfx: [{ t: w("i", "despierta"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "todo") - 0.2} text="😳 GLENN *SE DESPIERTA SOLO*" />
        <Card t={t} t0={w("i", "todo") - 0.2} t1={D("i") + 0.2} text="🛡️ CON *ARMADURA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Prision t={t} walkers={2} smoke={1} />,
    chars: [
      C("tara", "Tara", 640, [{ t: 0, pose: "sit", dur: w("j", "juntos") }, { t: 0, expr: "sadness" }], { y: 1660, facing: -1 }),
      C("glenn4", "Glenn", 300, [{ t: w("j", "pide") - 0.2, talk: 1.6 }, { t: w("j", "juntos"), walk: 1200, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "gobernador") + 0.4} text="😢 *TARA, SOLA*" />
        <Card t={t} t0={w("j", "gobernador") + 0.4} t1={D("j") + 0.2} text="🤝 *JUNTOS A BUSCAR A MAGGIE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruta t={t} />,
    fx: ({ t }) => (t > w("k", "camión") - 0.4 ? <W><g transform={`translate(${Math.max(900, 1500 - (t - w("k", "camión") + 0.4) * 1200)} 1640)`}><Camion /></g></W> : null),
    chars: [
      ...zs(3, 1200, 760, 0.2, 3, { hideAt: w("k", "disparos") + 0.8 }),
      C("glenn4", "Glenn", 300, [{ ...lie(90), t: w("k", "desmaya") }, { t: 0, expr: "sleep" }], { y: 1600 }),
      C("tara", "Tara", 480, [{ t: w("k", "pelea"), pose: "armsUp", dur: 0.6 }, { t: w("k", "pelea") + 0.9, pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }]),
      C("abraham", "Abraham", 900, [{ t: 0, alpha: 0 }, { t: w("k", "baja"), alpha: 1, dur: 0.2 }, { t: w("k", "baja"), pose: "crossed", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("k", "disparos"), s: "shot", v: 0.8 }, { t: w("k", "disparos") + 0.3, s: "shot", v: 0.8 }, { t: w("k", "frena"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "disparos") - 0.2} text="😵 *TARA PELEA SOLA*" color={RED} />
        <Card t={t} t0={w("k", "abraham") - 0.4} t1={D("k") + 0.2} text="🧔‍♂️ *ABRAHAM*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("rosita", "Rosita", 200, [{ t: w("l", "rosita"), pose: "wave", dur: 0.8 }]),
      C("eugene", "Eugene", 400, [{ t: w("l", "eugene"), pose: "shrug", dur: 1 }, { t: 0, expr: "neutral" }]),
      C("abraham", "Abraham", 620, [{ t: w("l", "dice") - 0.1, talk: 4 }, { t: w("l", "cura"), pose: "point", dur: 1 }], { holding: () => <Rifle /> }),
      C("glenn4", "Glenn", 880, [{ t: w("l", "quieren"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "dice") - 0.2} text="🍄 ROSITA Y *EUGENE*" />
        <Card t={t} t0={w("l", "dice") - 0.2} t1={w("l", "quieren") - 0.2} text="💉 «TIENE *LA CURA*»" color={RED} />
        <Card t={t} t0={w("l", "quieren") - 0.2} t1={D("l") + 0.2} text="🏛️ ¿VAMOS *A WASHINGTON*?" />
      </>
    ),
  },
};

export const w4c10: HorrorDef = {
  id: "w4c10",
  audio: T.audio,
  scenes,
  hook: "Judith está viva… y nadie lo sabía.",
  hookScene: "d",
  hookAt: w("d", "viva"),
  hookSfx: "boom",
  question: "¿Tyreese es el mejor papá de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T4 · CAP 10",
  dyn: true,
};
