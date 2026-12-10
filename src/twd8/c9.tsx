import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Iglesia, Tumba } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Basto, Reino } from "../twd7/sets8";
import { Alcantarilla, Carta } from "./sets9";
import data from "../data/w8c9.audio.json";

const T = tools(data, "w8c9");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "sadness" }]),
      C("carl6", "Carl", 560, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("michonne", "Michonne", 820, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🕳️ *ESCONDIDOS ABAJO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [C("carl6", "Carl", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("b", "y"), expr: "focus" }], { y: 1640 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "y") - 0.2} text="🤒 *CARL TIENE FIEBRE*" />
        <Card t={t} t0={w("b", "y") - 0.2} t1={D("b") + 0.2} text="⏳ *QUIERE HACER ALGO ANTES*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [C("carl6", "Carl", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }], { y: 1640, holding: () => <Carta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "para") - 0.2} text="✉️ *CARL ESCRIBE CARTAS*" />
        <Card t={t} t0={w("c", "para") - 0.2} t1={w("c", "y") - 0.2} text="❤️ *PAPÁ, MICHONNE, JUDITH*" />
        <Card t={t} t0={w("c", "y") - 0.2} t1={D("c") + 0.2} text="😮 *¡Y HASTA PARA NEGAN!*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [C("carl6", "Carl", 200, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 540, dur: 3 }, { t: w("d", "recuerda"), expr: "joy" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "recuerda") - 0.2} text="🏚️ *ALEXANDRIA QUEMADA*" />
        <Card t={t} t0={w("d", "recuerda") - 0.2} t1={D("d") + 0.2} text="💭 *CUANDO TODO ERA TRANQUILO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [
      C("carl6", "Carl", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }, { t: w("e", "tenés"), talk: D("e") - w("e", "tenés") - 0.3 }], { y: 1640 }),
      C("rick5", "Rick", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "tenés", 1) - 0.2} text="🕊️ «*HACÉ LAS PACES*»" />
        <Card t={t} t0={w("e", "tenés", 1) - 0.2} t1={D("e") + 0.2} text="🏗️ «*CONSTRUÍ ALGO, PARA JUDITH*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [
      C("carl6", "Carl", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("f", "sonríe"), expr: "joy" }, { t: w("f", "dice", 1), talk: 1.4 }], { y: 1640 }),
      C("rick5", "Rick", 720, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sad", dur: 99 }, { t: w("f", "le"), talk: 1.2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "carl") - 0.2} text="😢 «*NO TE VAYAS*»" />
        <Card t={t} t0={w("f", "carl") - 0.2} t1={D("f") + 0.2} text="❤️ «*TE QUIERO, PAPÁ*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("carl6", "Carl", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }, { t: w("g", "carl"), expr: "sleep" }], { y: 1640 }),
      C("michonne", "Michonne", 780, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "carl") - 0.2} text="🌙 *TODA LA NOCHE CON ÉL*" />
        <Card t={t} t0={w("g", "carl") - 0.2} t1={D("g") + 0.2} text="🕊️ *CARL SE VA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Iglesia t={t} statue={false} dusk={0.6} />,
    under: () => <W><Tumba x={720} y={1640} /></W>,
    chars: [C("rick5", "Rick", 400, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "sad", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "y") - 0.2} text="⛪ *AL LADO DE LA IGLESIA*" />
        <Card t={t} t0={w("h", "y") - 0.2} t1={D("h") + 0.2} text="🤐 *RICK NO HABLA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("carol5", "Carol", 200, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 400, dur: 2 }], { holding: () => <Pistola /> }),
      C("morgan5", "Morgan", 120, [{ t: 0, expr: "focus" }, { t: 0.5, walk: 640, dur: 2 }], { holding: () => <Basto /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "los") - 0.2} text="👑 *A RESCATAR A EZEQUIEL*" />
        <Card t={t} t0={w("i", "los") - 0.2} t1={D("i") + 0.2} text="🔒 *LO TIENEN PRESO*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "armsUp", dur: 0.8 }], { holding: () => <Basto /> }),
      C("salv1", "", 760, [{ t: 0, expr: "surprise" }, { t: 0.6, pose: "cower", dur: 99 }], { facing: -1 }),
      C("carol5", "Carol", 120, [{ t: 0, expr: "surprise" }, { t: w("j", "carol"), walk: 220, dur: 1 }, { t: w("j", "carol"), pose: "point", dur: 1.4 }]),
    ],
    sfx: [{ t: 0.4, s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "carol") - 0.2} text="🥋 *MORGAN SIN CONTROL*" color={RED} />
        <Card t={t} t0={w("j", "carol") - 0.2} t1={D("j") + 0.2} text="✋ *CAROL LO FRENA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("carol5", "Carol", 260, [{ t: 0, expr: "joy" }]),
      C("ezequiel", "Ezequiel", 480, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("morgan5", "Morgan", 720, [{ t: 0, expr: "anger" }], { holding: () => <Basto /> }),
      C("gavin", "Gavin", 940, [{ t: 0, expr: "surprise" }, { t: w("k", "gavin"), pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "y") - 0.2} text="🔓 *EZEQUIEL, LIBRE*" />
        <Card t={t} t0={w("k", "y") - 0.2} t1={D("k") + 0.2} text="😨 *MORGAN ENCUENTRA A GAVIN*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("henry", "Henry", 300, [{ t: 0, expr: "anger" }, { t: w("l", "quiere"), pose: "point", dur: 1.6 }], { holding: () => <Basto /> }),
      C("morgan5", "Morgan", 640, [{ t: 0, expr: "anger" }, { t: w("l", "pero"), pose: "armsUp", dur: 0.6 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "quiere") - 0.2} text="👦 *LLEGA HENRY*" />
        <Card t={t} t0={w("l", "quiere") - 0.2} t1={w("l", "pero") - 0.2} text="😤 *QUIERE VENGAR A BENJAMÍN*" />
        <Card t={t} t0={w("l", "pero") - 0.2} t1={D("l") + 0.2} text="⚡ *MORGAN SE ADELANTA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Iglesia t={t} statue={false} dusk={0.9} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640, holding: () => <Carta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="✉️ *LA CARTA DE CARL*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="🤐 *TODAVÍA NO LA ABRE*" />
      </>
    ),
  },
};

export const w8c9: HorrorDef = {
  id: "w8c9",
  audio: T.audio,
  scenes,
  hook: "Carl se estaba despidiendo… y Rick no podía hacer nada.",
  hookScene: "f",
  hookAt: w("f", "sonríe"),
  hookSfx: "heartbeat",
  question: "¿Es la despedida más triste de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T8 · CAP 9",
  dyn: true,
};

void hide;
void showAt;
