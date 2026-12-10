import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Huellas } from "../twd/sets3";
import { Ballesta, Cuchillo } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Hilltop } from "../twd6/sets7";
import { Reino } from "../twd7/sets8";
import { CampSusu } from "./sets10";
import data from "../data/w9c11.audio.json";

const T = tools(data, "w9c11");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("henry9", "Henry", 340, [{ t: 0, expr: "focus" }, { t: w("a", "ahora"), walk: 1100, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚶 *HENRY SALE SOLO*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Huellas t={t} />,
    chars: [C("henry9", "Henry", 300, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 720, dur: 4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "sigue") - 0.2} text="🌲 *POR EL BOSQUE*" />
        <Card t={t} t0={w("b", "sigue") - 0.2} t1={D("b") + 0.2} text="👣 *SIGUE LAS HUELLAS*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "joy" }, { t: w("c", "quiere"), pose: "armsUp", dur: 1.6 }])],
    sfx: [{ t: 0.3, s: "fanfare", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "quiere") - 0.2} text="🎪 *EZEQUIEL PREPARA UNA FERIA*" />
        <Card t={t} t0={w("c", "quiere") - 0.2} t1={D("c") + 0.2} text="🤝 *PARA UNIR A TODOS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 340, [{ t: 0, expr: "sadness" }]),
      C("carol9", "Carol", 720, [{ t: 0, expr: "sadness" }, { t: w("d", "carol"), pose: "sad", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "carol") - 0.2} text="💔 *DISTANCIADOS*" />
        <Card t={t} t0={w("d", "carol") - 0.2} t1={D("d") + 0.2} text="😢 *CAROL EXTRAÑA A HENRY*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [
      C("henry9", "Henry", 300, [{ t: 0, expr: "focus" }, { t: w("e", "y"), expr: "surprise" }, { t: w("e", "y"), pose: "armsUp", dur: 99 }]),
      C("susu", "", 700, [hide(0), showAt(w("e", "y")), { t: 0, expr: "neutral" }], { facing: -1 }),
      C("susu", "", 880, [hide(0), showAt(w("e", "y")), { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "y"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "y") - 0.2} text="🏕️ *EL CAMPAMENTO*" />
        <Card t={t} t0={w("e", "y") - 0.2} t1={D("e") + 0.2} text="😱 *¡LO ATRAPAN!*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [
      C("alpha", "Alfa", 260, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "point", dur: 1.4 }]),
      C("henry9", "Henry", 600, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
      C("lydia", "Lydia", 820, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "lo", 1) - 0.2} text="⛓️ *ALFA LO ATA*" color={RED} />
        <Card t={t} t0={w("f", "lo", 1) - 0.2} t1={D("f") + 0.2} text="⚠️ *LOS DOS EN PELIGRO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("daryl9", "Daryl", 340, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 900, dur: 3 }], { holding: () => <Ballesta /> }),
      C("connie", "Connie", 140, [{ t: 0, expr: "focus" }, { t: 0.5, walk: 700, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "lleva") - 0.2} text="🔎 *DARYL VA A BUSCARLO*" />
        <Card t={t} t0={w("g", "lleva") - 0.2} t1={D("g") + 0.2} text="🤟 *CON CONNIE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 360, [{ t: 0, expr: "joy" }, { t: w("h", "daryl", 1), pose: "wave", dur: 1.6 }]),
      C("connie", "Connie", 680, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "talk", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "daryl", 1) - 0.2} text="🤟 *SE ENTIENDEN CON SEÑAS*" />
        <Card t={t} t0={w("h", "daryl", 1) - 0.2} t1={D("h") + 0.2} text="😊 *DARYL APRENDIÓ UN POCO*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [
      C("daryl9", "Daryl", 200, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "focus" }]),
      C("connie", "Connie", 380, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "ven") - 0.2} text="🤫 *SE ESCONDEN*" />
        <Card t={t} t0={w("i", "ven") - 0.2} t1={D("i") + 0.2} text="👀 *VEN EL CAMPAMENTO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [
      C("lydia", "Lydia", 380, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 1 }, { t: w("j", "le"), talk: 1.8 }], { holding: () => <Cuchillo /> }),
      C("henry9", "Henry", 680, [{ t: 0, pose: "sit", dur: 0.6 }, { t: 0.8, pose: "stand", dur: 0.6 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "le") - 0.2} text="🔓 *LYDIA LIBERA A HENRY*" />
        <Card t={t} t0={w("j", "le") - 0.2} t1={D("j") + 0.2} text="⚠️ «*SI TE QUEDÁS, TE MATAN*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [
      C("henry9", "Henry", 380, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 1.2 }, { t: 0.2, pose: "wave", dur: 1.4 }]),
      C("lydia", "Lydia", 700, [{ t: 0, expr: "sadness" }, { t: w("k", "y"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "lydia") - 0.2} text="❤️ «*VENÍ CONMIGO*»" />
        <Card t={t} t0={w("k", "lydia") - 0.2} t1={D("k") + 0.2} text="✅ *LYDIA ACEPTA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 500, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 900, run: true, dur: 2 }]),
      C("henry9", "Henry", 300, [{ t: 0, expr: "surprise" }, { t: 0.3, walk: 700, run: true, dur: 2 }]),
      C("lydia", "Lydia", 120, [{ t: 0, expr: "surprise" }, { t: 0.4, walk: 520, run: true, dur: 2 }]),
      C("beta", "Beta", -200, [hide(0), showAt(w("l", "beta")), { t: 0, expr: "anger" }, { t: w("l", "beta"), walk: 200, run: true, dur: 2 }]),
    ],
    sfx: [{ t: w("l", "beta"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "beta") - 0.2} text="🏃 *ESCAPAN*" />
        <Card t={t} t0={w("l", "beta") - 0.2} t1={D("l") + 0.2} text="😱 *BETA LOS PERSIGUE*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 380, [{ t: 0, expr: "focus" }, { t: 0.2, talk: 1.2 }, { t: 0.2, pose: "point", dur: 1.4 }], { holding: () => <Ballesta /> }),
      C("henry9", "Henry", 640, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="🏃 «*AHORA CORREMOS*»" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="👣 *LOS SUSURRADORES LOS SIGUEN*" color={RED} />
      </>
    ),
  },
};

export const w9c11: HorrorDef = {
  id: "w9c11",
  audio: T.audio,
  scenes,
  hook: "Henry siguió a Lydia… y cayó en manos de los Susurradores.",
  hookScene: "e",
  hookAt: w("e", "y"),
  hookSfx: "heartbeat",
  question: "¿Henry fue valiente o tonto? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T9 · CAP 11",
  dyn: true,
};

void W;
