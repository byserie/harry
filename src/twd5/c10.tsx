import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Rifle } from "../twd/weapons";
import { C, Card, RED, hide, showAt, zs } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Granero, RutaSeca } from "./sets6";
import data from "../data/w5c10.audio.json";

const T = tools(data, "w5c10");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("rick4", "Rick", 200, [{ t: 0.2, walk: 360, dur: 6 }, { t: 0, expr: "sadness" }]),
      C("michonne", "Michonne", 380, [{ t: 0.2, walk: 540, dur: 6 }], { holding: () => <Katana /> }),
      C("carl3", "Carl", 560, [{ t: 0.2, walk: 720, dur: 6 }]),
      C("daryl3", "Daryl", 760, [{ t: 0.2, walk: 920, dur: 6 }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="☀️ *SIN AGUA, SIN COMIDA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("glenn4", "Glenn", 300, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("maggie", "Maggie", 500, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("carol4", "Carol", 700, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "camioneta") - 0.2} text="😩 *FLACOS Y AGOTADOS*" />
        <Card t={t} t0={w("b", "camioneta") - 0.2} t1={D("b") + 0.2} text="🚚 *LA CAMIONETA NO ANDA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [C("daryl3", "Daryl", 540, [{ t: w("c", "piensa"), expr: "sadness" }, { t: w("c", "llora"), pose: "sad", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "beth") - 0.2} text="🚬 *DARYL, SOLO*" />
        <Card t={t} t0={w("c", "beth") - 0.2} t1={D("c") + 0.2} text="😢 *LLORA POR BETH*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      ...zs(2, 1200, 760, 0.2, 2, { hideAt: w("d", "michonne") }),
      C("sasha", "Sasha", 500, [{ t: 0.3, pose: "armsUp", dur: 0.4 }, { t: 0.9, pose: "armsUp", dur: 0.4 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("michonne", "Michonne", 200, [{ t: w("d", "michonne") - 0.1, talk: 1.4 }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: 0.3, s: "hit", v: 0.7 }, { t: 0.9, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "michonne") - 0.2} text="😡 *SASHA PELEA CON RABIA*" color={RED} />
        <Card t={t} t0={w("d", "michonne") - 0.2} t1={D("d") + 0.2} text="⚠️ «*TE VAS A LASTIMAR*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [C("maggie", "Maggie", 540, [{ t: w("e", "maggie"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "maggie") - 0.2} text="🌉 *UN PUENTE*" />
        <Card t={t} t0={w("e", "maggie") - 0.2} t1={D("e") + 0.2} text="😶 «*YA NO SIENTO NADA*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <RutaSeca t={t} bottles />,
    chars: [
      C("rick4", "Rick", 860, [{ t: w("f", "rick") - 0.1, talk: 2 }, { t: w("f", "rick"), pose: "point", dur: 1.4 }, { t: 0, expr: "focus" }], { facing: -1 }),
      C("eugene", "Eugene", 200, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "rick") - 0.2} text="💧 «*DE UN AMIGO*»" />
        <Card t={t} t0={w("f", "rick") - 0.2} t1={D("f") + 0.2} text="⚠️ «*NO LA TOQUEN*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <RutaSeca t={t} storm />,
    chars: [
      C("glenn4", "Glenn", 200, [{ t: w("g", "abren"), pose: "armsUp", dur: 3 }, { t: w("g", "ríen"), expr: "joy" }]),
      C("maggie", "Maggie", 400, [{ t: w("g", "abren"), pose: "armsUp", dur: 3 }, { t: w("g", "ríen"), expr: "joy" }]),
      C("carl3", "Carl", 600, [{ t: w("g", "abren"), pose: "cheer", dur: 3 }, { t: w("g", "ríen"), expr: "joy" }]),
      C("rosita", "Rosita", 800, [{ t: w("g", "abren"), pose: "armsUp", dur: 3 }, { t: w("g", "ríen"), expr: "joy" }]),
    ],
    sfx: [{ t: 0.2, s: "thunder", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "abren") - 0.2} text="⛈️ *¡LLUEVE!*" />
        <Card t={t} t0={w("g", "abren") - 0.2} t1={D("g") + 0.2} text="😄 *POR FIN, AGUA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Granero t={t} />,
    chars: [
      C("rick4", "Rick", 260, [{ t: w("h", "sostienen"), pose: "armsUp", dur: 99 }, { t: 0, expr: "anger" }]),
      C("daryl3", "Daryl", 420, [{ t: w("h", "sostienen"), pose: "armsUp", dur: 99 }, { t: 0, expr: "anger" }]),
      C("abraham", "Abraham", 580, [{ t: w("h", "sostienen"), pose: "armsUp", dur: 99 }, { t: 0, expr: "anger" }]),
      C("michonne", "Michonne", 740, [{ t: w("h", "sostienen"), pose: "armsUp", dur: 99 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("h", "manada"), s: "roar", v: 0.6 }, { t: w("h", "empuja"), s: "knock", v: 0.9 }, { t: w("h", "empuja") + 1, s: "knock", v: 0.9 }, { t: 0.4, s: "thunder", v: 0.6 }],
    shake: [[w("h", "empuja"), 0.6, 0.3], [w("h", "empuja") + 1, 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "manada") - 0.2} text="🏚️ *SE METEN EN UN GRANERO*" />
        <Card t={t} t0={w("h", "manada") - 0.2} t1={D("h") + 0.2} text="💪 *SOSTIENEN LA PUERTA TODA LA NOCHE*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("maggie", "Maggie", 380, [{ t: w("i", "maggie"), expr: "joy" }], { facing: 1 }),
      C("sasha", "Sasha", 580, [{ t: w("i", "maggie"), expr: "joy" }], { facing: 1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "salvo") - 0.2} text="🌳 *LOS ÁRBOLES CAYERON SOBRE LOS MUERTOS*" />
        <Card t={t} t0={w("i", "salvo") - 0.2} t1={D("i") + 0.2} text="🌅 *EL AMANECER*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Granero t={t} storm={false} />,
    chars: [
      C("rick4", "Rick", 540, [{ t: 0.2, talk: 7 }, { t: 0, expr: "focus" }]),
      C("carl3", "Carl", 260, [{ t: 0, pose: "sit", dur: 99 }], { y: 1660 }),
      C("daryl3", "Daryl", 820, [{ t: 0, pose: "sit", dur: 99 }], { y: 1660, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "rick", 1) - 0.2} text="🎖️ «*YA ESTOY MUERTO*»" />
        <Card t={t} t0={w("j", "rick", 1) - 0.2} t1={D("j") + 0.2} text="🧟 «*SOMOS LOS MUERTOS QUE CAMINAN*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Granero t={t} storm={false} />,
    chars: [
      C("daryl3", "Daryl", 700, [{ t: 0.2, talk: 2 }, { t: 0, expr: "focus" }], { facing: -1 }),
      C("rick4", "Rick", 380, [{ t: w("k", "sonríe"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "rick") - 0.2} text="✋ «*NO. NO SOMOS ELLOS*»" />
        <Card t={t} t0={w("k", "rick") - 0.2} t1={D("k") + 0.2} text="🙂 *RICK SONRÍE*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("maggie", "Maggie", 300, [{ t: w("l", "aparece"), expr: "surprise" }]),
      C("sasha", "Sasha", 140, [{ t: w("l", "aparece"), expr: "surprise" }], { holding: () => <Rifle /> }),
      C("aaron", "", 760, [hide(0), showAt(w("l", "aparece")), { t: w("l", "levanta"), pose: "armsUp", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "aparece"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "aparece") - 0.2} text="🌾 *MIRAN EL CAMPO*" />
        <Card t={t} t0={w("l", "aparece") - 0.2} t1={D("l") + 0.2} text="🙋 *UN HOMBRE LIMPIO Y PEINADO*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("aaron", "Aaron", 680, [{ t: 0, pose: "armsUp", dur: 1 }, { t: 0.2, talk: 4 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("maggie", "Maggie", 300, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "tengo") - 0.2} text="👋 «*ME LLAMO AARON*»" />
        <Card t={t} t0={w("m", "tengo") - 0.2} t1={D("m") + 0.2} text="🏡 «*HAY UN LUGAR PARA USTEDES*»" />
      </>
    ),
  },
};

export const w5c10: HorrorDef = {
  id: "w5c10",
  audio: T.audio,
  scenes,
  hook: "No había agua, ni comida… y apareció un desconocido.",
  hookScene: "h",
  hookAt: w("h", "empuja"),
  hookSfx: "roar",
  question: "¿Confiarías en Aaron? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T5 · CAP 10",
  dyn: true,
};
