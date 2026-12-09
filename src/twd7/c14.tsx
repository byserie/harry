import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola, Rifle } from "../twd/weapons";
import { Ruinas, Sotano } from "../twd5/sets6";
import { C, Card, RED, hide, showAt } from "../twd3/kit";
import { Bate, Hilltop, PasilloBase } from "../twd6/sets7";
import { Santuario } from "./sets8";
import data from "../data/w7c14.audio.json";

const T = tools(data, "w7c14");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("simon", "Simon", 1100, [hide(0), showAt(w("a", "llegan")), { t: w("a", "llegan"), walk: 700, dur: 1.4 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("salv1", "", 1100, [hide(0), showAt(w("a", "llegan") + 0.3), { t: w("a", "llegan") + 0.3, walk: 920, dur: 1.2 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😈 *SIMON EN HILLTOP*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => (t < w("b", "maggie") ? <Hilltop t={t} /> : <Sotano t={t} />),
    chars: [
      C("simon", "Simon", 760, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 1.6 }, hide(w("b", "maggie"))], { facing: -1 }),
      C("gregory", "Gregory", 360, [{ t: 0, expr: "surprise" }, hide(w("b", "maggie"))]),
      C("maggie6", "Maggie", 380, [hide(0), showAt(w("b", "maggie")), { t: 0, expr: "surprise" }]),
      C("daryl7", "Daryl", 680, [hide(0), showAt(w("b", "maggie")), { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "maggie") - 0.2} text="🩺 *QUIEREN AL MÉDICO*" />
        <Card t={t} t0={w("b", "maggie") - 0.2} t1={D("b") + 0.2} text="🤫 *ESCONDIDOS EN UN SÓTANO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Sotano t={t} />,
    chars: [
      C("daryl7", "Daryl", 360, [{ t: 0, expr: "sadness" }, { t: w("c", "pide"), talk: 2.4 }, { t: w("c", "pide"), pose: "sad", dur: 99 }]),
      C("maggie6", "Maggie", 700, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "fue") - 0.2} text="😢 *DARYL LLORA*" />
        <Card t={t} t0={w("c", "fue") - 0.2} t1={D("c") + 0.2} text="💔 «*FUE MI CULPA*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Sotano t={t} />,
    chars: [
      C("daryl7", "Daryl", 460, [{ t: 0, expr: "sadness" }]),
      C("maggie6", "Maggie", 700, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 580, dur: 0.6 }, { t: w("d", "dice"), talk: 2.4 }, { t: w("d", "sabía"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "sos") - 0.2} text="🫂 «*NO ES TU CULPA*»" />
        <Card t={t} t0={w("d", "sos") - 0.2} t1={D("d") + 0.2} text="💛 «*SOS UNO DE LOS BUENOS*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("sasha", "Sasha", 380, [{ t: 0, expr: "focus" }, { t: w("e", "esperan"), pose: "point", dur: 99 }], { holding: () => <Rifle />, y: 1500 }),
      C("rosita", "Rosita", 640, [{ t: 0, expr: "focus" }], { y: 1500 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "suben") - 0.2} text="🏭 *CERCA DEL SANTUARIO*" color={RED} />
        <Card t={t} t0={w("e", "suben") - 0.2} t1={D("e") + 0.2} text="🎯 *ESPERAN A NEGAN*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruinas t={t} dusk />,
    chars: [
      C("sasha", "Sasha", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }, { t: w("f", "abraham"), talk: 1.4 }, { t: w("f", "amigas"), expr: "joy" }], { y: 1640 }),
      C("rosita", "Rosita", 680, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }, { t: w("f", "vida"), talk: 1 }, { t: w("f", "amigas"), expr: "joy" }], { y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "amigas") - 0.2} text="💬 *HABLAN DE ABRAHAM, DE GLENN*" />
        <Card t={t} t0={w("f", "amigas") - 0.2} t1={D("f") + 0.2} text="🤝 *SE HACEN AMIGAS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("eugene7", "Eugene", 540, [{ t: 0, expr: "neutral" }]),
      C("salv1", "", 820, [{ t: 0, expr: "neutral" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "rosita") - 0.2} text="👀 *VEN A EUGENE*" />
        <Card t={t} t0={w("g", "rosita") - 0.2} t1={D("g") + 0.2} text="🆘 *ROSITA QUIERE RESCATARLO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("negan", "Negan", 760, [{ t: 0, expr: "joy" }], { facing: -1, holding: () => <Bate /> }),
      C("sasha", "Sasha", 240, [{ t: 0, expr: "focus" }, { t: w("h", "apunta"), pose: "point", dur: 1.6 }, { t: w("h", "deciden"), expr: "anger" }], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "deciden") - 0.2} text="🎯 *NO HAY UN TIRO LIMPIO*" />
        <Card t={t} t0={w("h", "deciden") - 0.2} t1={D("h") + 0.2} text="🚪 *DECIDEN ENTRAR*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("rosita", "Rosita", 600, [{ t: 0, expr: "focus" }, { t: w("i", "empuja"), move: { x: 300 }, dur: 0.4 }, { t: w("i", "empuja"), expr: "surprise" }]),
      C("sasha", "Sasha", 760, [{ t: 0, expr: "focus" }, { t: w("i", "empuja"), pose: "point", dur: 0.5 }, { t: w("i", "cierra"), expr: "sadness" }, hide(w("i", "cierra") + 0.3)], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("i", "cierra"), s: "clank", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "sasha", 1) - 0.2} text="🚪 *SASHA CIERRA LA PUERTA*" color={RED} />
        <Card t={t} t0={w("i", "sasha", 1) - 0.2} t1={D("i") + 0.2} text="💛 *QUIERE QUE ROSITA VIVA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "sadness" }, { t: w("j", "golpea"), pose: "armsUp", dur: 0.4 }, { t: w("j", "golpea") + 0.6, pose: "armsUp", dur: 0.4 }])],
    sfx: [{ t: w("j", "golpea"), s: "knock", v: 0.8 }, { t: w("j", "golpea") + 0.6, s: "knock", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "golpea") - 0.2} text="😭 *ROSITA LLORA AFUERA*" />
        <Card t={t} t0={w("j", "golpea") - 0.2} t1={D("j") + 0.2} text="🚪 *SASHA YA ESTÁ ADENTRO*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <PasilloBase t={t} alarm />,
    chars: [C("sasha", "Sasha", 540, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "point", dur: 99 }], { holding: () => <Rifle /> })],
    sfx: [{ t: w("k", "escuchan"), s: "shot", v: 0.6 }, { t: w("k", "escuchan") + 0.4, s: "shot", v: 0.6 }, { t: w("k", "escuchan") + 0.9, s: "shot", v: 0.6 }],
    shake: [[w("k", "escuchan"), 6, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "escuchan") - 0.2} text="⚔️ *SASHA LUCHA SOLA*" color={RED} />
        <Card t={t} t0={w("k", "escuchan") - 0.2} t1={D("k") + 0.2} text="💥 *SE ESCUCHAN DISPAROS*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rosita", "Rosita", 300, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 760, dur: 2.2 }]),
      C("dwight", "", 0, [hide(0), showAt(w("l", "sigue")), { t: 0, alpha: 0.35, dur: 0.01 }, { t: w("l", "sigue"), walk: 300, dur: 2 }]),
    ],
    sfx: [{ t: w("l", "sigue"), s: "step", v: 0.5 }, { t: w("l", "figura"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "sigue") - 0.2} text="🚶‍♀️ *ROSITA SE VA SOLA*" />
        <Card t={t} t0={w("l", "sigue") - 0.2} t1={D("l") + 0.2} text="👤 *ALGUIEN LA SIGUE*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rosita", "Rosita", 340, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("dwight", "Dwight", 740, [{ t: 0, expr: "surprise" }, { t: w("m", "dwight"), pose: "armsUp", dur: 99 }, { t: w("m", "dice"), talk: 1.6 }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "dwight"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "dwight") - 0.2} text="🔫 *ROSITA SE DA VUELTA*" />
        <Card t={t} t0={w("m", "dwight") - 0.2} t1={D("m") + 0.2} text="😮 *¡ES DWIGHT! QUIERE AYUDAR*" color={RED} />
      </>
    ),
  },
};

export const w7c14: HorrorDef = {
  id: "w7c14",
  audio: T.audio,
  scenes,
  hook: "Rosita y Sasha fueron a matar a Negan… solas.",
  hookScene: "i",
  hookAt: w("i", "cierra"),
  hookSfx: "clank",
  question: "¿Sasha hizo bien en quedarse adentro? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T7 · CAP 14",
  dyn: true,
};
