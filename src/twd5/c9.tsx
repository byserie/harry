import React from "react";
import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Auto, Ruta, Tumba } from "../twd/sets3";
import { Katana } from "../twd3/sets4";
import { C, Card, RED, W, hide, lie, showAt } from "../twd3/kit";
import { CasaAlex, Ruinas } from "./sets6";
import data from "../data/w5c9.audio.json";

const T = tools(data, "w5c9");
const { w, D } = T;

const Vision: React.FC<{ t: number }> = ({ t }) => <W><rect x={-460} y={0} width={2000} height={1920} fill="#f8f0ff" opacity={0.18 + Math.sin(t * 2) * 0.04} /></W>;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: () => <W><Tumba x={540} y={1620} /></W>,
    chars: [
      C("maggie", "Maggie", 300, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("daryl3", "Daryl", 780, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🕊️ *ENTIERRAN A BETH*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("noah", "Noah", 600, [{ t: 0.2, talk: 3 }], { facing: -1 }),
      C("rick4", "Rick", 300, [{ t: w("b", "rick"), talk: 2.4 }, { t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🏘️ *RICHMOND, CON MUROS*" />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={D("b") + 0.2} text="🤞 «*TENEMOS QUE INTENTARLO*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Ruinas t={t} />,
    fx: () => <W><Auto x={760} y={1620} c="#6a7a5a" s={1.3} /></W>,
    chars: [
      C("rick4", "Rick", 200, [{ t: w("c", "destruidos"), expr: "sadness" }]),
      C("noah", "Noah", 400, [{ t: w("c", "destruidos"), expr: "surprise" }]),
      C("michonne", "Michonne", 560, [], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "destruidos") - 0.2} text="🚗 *LLEGAN A RICHMOND*" />
        <Card t={t} t0={w("c", "destruidos") - 0.2} t1={D("c") + 0.2} text="🔥 *TODO DESTRUIDO*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("noah", "Noah", 540, [{ t: 0.2, run: true, walk: 600, dur: 1 }, { t: w("d", "sienta"), pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "sienta") - 0.2} text="🏠 *SU MADRE NO ESTÁ*" />
        <Card t={t} t0={w("d", "sienta") - 0.2} t1={D("d") + 0.2} text="😭 *NOAH LLORA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("tyreese", "Tyreese", 420, [{ t: w("e", "fotos"), pose: "hold", dur: 2 }, { t: w("e", "muerde"), pose: "cower", dur: 99 }, { t: w("e", "muerde"), expr: "surprise" }]),
      C("zombi4", "", 800, [{ t: w("e", "hermano") - 0.4, walk: 580, dur: 0.5 }], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "muerde"), s: "roar", v: 0.7 }],
    shake: [[w("e", "muerde"), 0.8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "muerde") - 0.2} text="🖼️ *LAS FOTOS DE LA FAMILIA*" />
        <Card t={t} t0={w("e", "muerde") - 0.2} t1={D("e") + 0.2} text="😱 *MUERDEN A TYREESE*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasaAlex t={t} />,
    fx: ({ t }) => <Vision t={t} />,
    chars: [
      C("tyreese", "Tyreese", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("martinez", "", 560, [hide(0), showAt(w("f", "martínez"))], { facing: -1 }),
      C("bob", "", 700, [hide(0), showAt(w("f", "bob"))], { facing: -1 }),
      C("gob4", "", 860, [hide(0), showAt(w("f", "gobernador"))], { facing: -1 }),
      C("lizzie", "", 980, [hide(0), showAt(w("f", "lizzie"))], { facing: -1 }),
      C("mika", "", 1080, [hide(0), showAt(w("f", "mika"))], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "aparecen") - 0.2} text="🌀 *TYREESE VE COSAS*" />
        <Card t={t} t0={w("f", "aparecen") - 0.2} t1={D("f") + 0.2} text="👻 *LOS QUE YA MURIERON*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaAlex t={t} />,
    fx: ({ t }) => <Vision t={t} />,
    chars: [
      C("tyreese", "Tyreese", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("martinez", "", 600, [{ t: 0.2, talk: 1.6 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("bob", "", 760, [{ t: w("g", "bob") - 0.1, talk: 1.4 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("lizzie", "", 900, [{ t: w("g", "lizzie") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("mika", "", 1020, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "bob") - 0.2} text="😠 «*NO HAY LUGAR PARA VOS*»" color={RED} />
        <Card t={t} t0={w("g", "bob") - 0.2} t1={D("g") + 0.2} text="🕊️ «*YA PODÉS DESCANSAR*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CasaAlex t={t} />,
    fx: ({ t }) => <Vision t={t} />,
    chars: [
      C("tyreese", "Tyreese", 300, [{ t: 0, pose: "sit", dur: w("h", "grita") }, { t: w("h", "grita"), talk: 2.4 }, { t: w("h", "grita"), expr: "anger" }], { y: 1640 }),
      C("gob4", "Gobernador", 700, [{ t: 0.2, talk: 3 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "grita") - 0.2} text="😈 «*VOS TAMBIÉN DEJASTE MORIR GENTE*»" color={RED} />
        <Card t={t} t0={w("h", "grita") - 0.2} t1={D("h") + 0.2} text="💪 «*YO SIEMPRE INTENTÉ AYUDAR*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ruta t={t} speed={t > w("i", "maneja") ? 1 : 0} />,
    fx: () => <W><Auto x={540} y={1640} c="#6a7a5a" s={1.6} /></W>,
    chars: [C("michonne", "Michonne", 200, [{ t: w("i", "corta"), pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }, { t: w("i", "cargan"), alpha: 0, dur: 0.3 }], { holding: () => <Katana /> })],
    sfx: [{ t: w("i", "corta"), s: "whoosh", v: 0.7 }, { t: w("i", "maneja"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "cargan") - 0.2} text="⚔️ *MICHONNE FRENA LA INFECCIÓN*" color={RED} />
        <Card t={t} t0={w("i", "cargan") - 0.2} t1={D("i") + 0.2} text="🚗 *RICK MANEJA RÁPIDO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Ruta t={t} speed={1} />,
    fx: ({ t }) => <><W><Auto x={540} y={1640} c="#6a7a5a" s={1.6} /></W><Vision t={t} /></>,
    chars: [C("tyreese", "Tyreese", 540, [lie(90), { t: 0, expr: "sadness" }, { t: w("j", "dice") - 0.1, talk: 2 }], { y: 1380 })],
    sfx: [{ t: 0.2, s: "static", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "dice") - 0.2} text="📻 *NOTICIAS DE ANTES*" />
        <Card t={t} t0={w("j", "dice") - 0.2} t1={D("j") + 0.2} text="😔 «*YO NO QUIERO ESTO*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: ({ t }) => <Vision t={t} />,
    chars: [
      C("beth4", "Beth", 760, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("tyreese", "Tyreese", 400, [{ t: 0, expr: "joy" }]),
      C("lizzie", "", 240, [{ t: 0, expr: "joy" }]),
      C("mika", "", 560, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "lizzie") - 0.2} text="🎵 *BETH CANTA*" />
        <Card t={t} t0={w("k", "lizzie") - 0.2} t1={D("k") + 0.2} text="🕊️ «*YA PODÉS SOLTAR*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruta t={t} />,
    fx: () => <W><Auto x={540} y={1640} c="#6a7a5a" s={1.6} /></W>,
    chars: [
      C("rick4", "Rick", 200, [{ t: w("l", "rick"), expr: "sadness" }, { t: w("l", "silencio"), pose: "sad", dur: 99 }]),
      C("michonne", "Michonne", 900, [{ t: w("l", "silencio"), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "rick") - 0.2} text="🕊️ *TYREESE MUERE EN PAZ*" />
        <Card t={t} t0={w("l", "rick") - 0.2} t1={D("l") + 0.2} text="🤫 *TODOS EN SILENCIO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Ruta t={t} />,
    fx: () => <W><Tumba x={540} y={1600} /></W>,
    chars: [C("sasha", "Sasha", 300, [{ t: w("m", "sasha"), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "sasha") - 0.2} text="⚰️ *LO ENTIERRAN EN LA RUTA*" />
        <Card t={t} t0={w("m", "sasha") - 0.2} t1={D("m") + 0.2} text="💔 *SASHA SE QUEDA SOLA*" color={RED} />
      </>
    ),
  },
};

export const w5c9: HorrorDef = {
  id: "w5c9",
  audio: T.audio,
  scenes,
  hook: "Tyreese vio a los que perdió… antes de irse.",
  hookScene: "f",
  hookAt: w("f", "aparecen"),
  hookSfx: "boom",
  question: "¿La despedida más triste de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T5 · CAP 9",
  dyn: true,
};
