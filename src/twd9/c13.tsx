import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Feria, Reino } from "../twd7/sets8";
import { Mascara } from "./sets10";
import data from "../data/w9c13.audio.json";

const T = tools(data, "w9c13");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("daryl9", "Daryl", 280, [{ t: 0, expr: "joy" }]),
      C("henry9", "Henry", 520, [{ t: 0, expr: "joy" }]),
      C("lydia", "Lydia", 760, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏰 *LYDIA, A SALVO EN HILLTOP*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("alpha", "Alfa", 340, [{ t: 0, expr: "anger" }, { t: w("b", "manda"), pose: "point", dur: 1.6 }]),
      C("susu", "", 700, [{ t: 0, expr: "neutral" }, { t: w("b", "manda"), walk: 1200, dur: 2 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "manda") - 0.2} text="😤 *ALFA NO SE RINDE*" color={RED} />
        <Card t={t} t0={w("b", "manda") - 0.2} t1={D("b") + 0.2} text="🔎 *MANDA A BUSCAR A LYDIA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("alpha", "Alfa", 340, [{ t: 0, expr: "anger" }, { t: w("c", "le"), talk: 2 }]),
      C("daryl9", "Daryl", 720, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "le") - 0.2} text="🌲 *ALFA ENCUENTRA A DARYL*" />
        <Card t={t} t0={w("c", "le") - 0.2} t1={D("c") + 0.2} text="😠 «*NO TE QUEDES CON MI HIJA*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: 0.2, talk: D("d") - 0.6 }, { t: 0.2, pose: "point", dur: 1.6 }], { holding: () => <Ballesta /> }),
      C("alpha", "Alfa", 720, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "es") - 0.2} text="🙅 «*LYDIA NO ES TUYA*»" />
        <Card t={t} t0={w("d", "es") - 0.2} t1={D("d") + 0.2} text="🕊️ «*ES LIBRE*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "anger" }, { t: w("e", "pero"), walk: 1200, dur: 2 }], { holding: () => <Mascara /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="😡 *ALFA SE ENOJA*" />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="🧠 *TIENE OTRO PLAN*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "armsUp", dur: 1.6 }])],
    sfx: [{ t: 0.4, s: "fanfare", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "todos") - 0.2} text="📣 *EZEQUIEL ANUNCIA LA FERIA*" />
        <Card t={t} t0={w("f", "todos") - 0.2} t1={D("f") + 0.2} text="🎪 *TODOS VAN A IR*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("carol9", "Carol", 380, [{ t: 0, expr: "joy" }]),
      C("ezequiel", "Ezequiel", 660, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.4, s: "chime", v: 0.4 }],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("g") + 0.2} text="❤️ *CAROL Y EZEQUIEL SE RECONCILIAN*" />,
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0, expr: "joy" }, { t: 0.3, walk: 600, dur: 3 }], { holding: () => <Katana /> }),
      C("judith", "Judith", 200, [{ t: 0, expr: "joy" }, { t: 0.3, walk: 420, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "para") - 0.2} text="🎪 *MICHONNE VA CON JUDITH*" />
        <Card t={t} t0={w("h", "para") - 0.2} t1={D("h") + 0.2} text="🕊️ *PARA HACER LAS PACES*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("tara", "Tara", 280, [{ t: 0, expr: "joy" }, { t: 0.3, walk: 520, dur: 3 }]),
      C("henry9", "Henry", 100, [{ t: 0, expr: "joy" }, { t: 0.4, walk: 720, dur: 3 }]),
      C("lydia", "Lydia", -60, [{ t: 0, expr: "joy" }, { t: 0.5, walk: 900, dur: 3 }]),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("i") + 0.2} text="🏰 *TARA LLEVA A HENRY Y LYDIA*" />,
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("enid", "Enid", 400, [{ t: 0, expr: "joy" }]),
      C("alden", "Alden", 660, [{ t: 0, expr: "joy" }, { t: w("j", "ríen"), pose: "cheer", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("j") + 0.2} text="💕 *ENID Y ALDEN SE ENAMORAN*" />,
  },
  k: {
    bg: ({ t }) => <Feria t={t} />,
    chars: [
      C("henry9", "Henry", 300, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "cheer", dur: 1.4 }]),
      C("lydia", "Lydia", 520, [{ t: 0, expr: "joy" }]),
      C("judith", "Judith", 760, [{ t: 0, expr: "joy" }, { t: 0.5, pose: "wave", dur: 1.4 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "cheer", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "todos") - 0.2} text="🎡 *MÚSICA, COMIDA Y JUEGOS*" />
        <Card t={t} t0={w("k", "todos") - 0.2} t1={D("k") + 0.2} text="😊 *SE OLVIDAN DE LOS MUERTOS*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Feria t={t} />,
    chars: [
      C("alpha", "Alfa", 540, [{ t: 0, expr: "neutral" }]),
      C("salv2", "", 260, [{ t: 0, expr: "joy" }]),
      C("salv1", "", 840, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "pero"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "nadie") - 0.2} text="😱 *¡ALFA ESTÁ EN LA FERIA!*" color={RED} />
        <Card t={t} t0={w("l", "nadie") - 0.2} t1={D("l") + 0.2} text="🎭 *NADIE SE DA CUENTA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Feria t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "neutral" }, { t: w("m", "y"), expr: "anger" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="👀 *ALFA MIRA A TODOS*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="⚠️ *PREPARA ALGO TERRIBLE*" color={RED} />
      </>
    ),
  },
};

export const w9c13: HorrorDef = {
  id: "w9c13",
  audio: T.audio,
  scenes,
  hook: "La feria del Reino iba a ser una fiesta… pero algo salió mal.",
  hookScene: "l",
  hookAt: w("l", "pero"),
  hookSfx: "heartbeat",
  question: "¿Te gustan las ferias del Reino? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T9 · CAP 13",
  dyn: true,
};

void hide;
void showAt;
void W;
