import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Celdas, Katana } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Mascara } from "./sets10";
import data from "../data/w9c10.audio.json";

const T = tools(data, "w9c10");
const { w, D } = T;

const susus = (xs: number[]) => xs.map((x) => C("susu", "", x, [{ t: 0, expr: "neutral" }], { facing: -1 }));

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("alpha", "Alfa", 300, [{ t: 0, expr: "neutral" }, { t: w("a", "ahora"), walk: 460, dur: 2.5 }], { holding: () => <Mascara /> }), ...susus([700, 880, 1040])],
    sfx: [{ t: 0.3, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🎭 *DISFRAZADOS DE MUERTOS*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "neutral" }, { t: 0.3, pose: "hold", dur: 1 }], { holding: () => <Mascara /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "es") - 0.2} text="🎭 *SE SACA LA MÁSCARA*" />
        <Card t={t} t0={w("b", "es") - 0.2} t1={D("b") + 0.2} text="🧊 *UNA MIRADA FRÍA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("alpha", "Alfa", 340, [{ t: 0, expr: "anger" }, { t: w("c", "quiero"), talk: 2.2 }, { t: w("c", "quiero"), pose: "point", dur: 1.8 }]),
      C("daryl9", "Daryl", 720, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "o") - 0.2} text="👧 «*QUIERO A MI HIJA*»" />
        <Card t={t} t0={w("c", "o") - 0.2} t1={D("c") + 0.2} text="💀 «*O DESTRUIMOS TODO*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("daryl9", "Daryl", 340, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "think", dur: 99 }]),
      C("michonne", "Michonne", 700, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "si") - 0.2} text="🤔 *NO SABEN QUÉ HACER*" />
        <Card t={t} t0={w("d", "si") - 0.2} t1={D("d") + 0.2} text="⚠️ *SI VUELVE, LA LASTIMAN*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("lydia", "Lydia", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: 0.2, talk: D("e") - 0.6 }], { y: 1640 }),
      C("henry9", "Henry", 720, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("e") + 0.2} text="🗣️ *LA VERDAD SOBRE SU PAPÁ*" />,
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("alpha", "", 340, [{ t: 0, alpha: 0.5, dur: 0.01 }, { t: 0, expr: "anger" }]),
      C("lydia", "", 700, [{ t: 0, alpha: 0.5, dur: 0.01 }, { t: 0, expr: "surprise" }, { t: 0.3, pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "mató"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "porque") - 0.2} text="💭 *ALFA MATÓ A SU PAPÁ*" color={RED} />
        <Card t={t} t0={w("f", "porque") - 0.2} t1={D("f") + 0.2} text="❤️ *ÉL QUERÍA PROTEGERLA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("henry9", "Henry", 380, [{ t: 0, expr: "focus" }, { t: 0.2, talk: D("g") - 0.6 }]),
      C("lydia", "Lydia", 700, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("g", "acá"), expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "acá") - 0.2} text="🙅 «*NO TENÉS QUE VOLVER*»" />
        <Card t={t} t0={w("g", "acá") - 0.2} t1={D("g") + 0.2} text="🏡 «*ACÁ ESTÁS A SALVO*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "neutral" }, { t: 0.3, pose: "crossed", dur: 99 }])],
    sfx: [{ t: 0.3, s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "es") - 0.2} text="🧍 *BETA, EL SEGUNDO DE ALFA*" />
        <Card t={t} t0={w("h", "es") - 0.2} t1={D("h") + 0.2} text="🤫 *ENORME Y SILENCIOSO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("daryl9", "Daryl", 220, [{ t: 0, expr: "focus" }]),
      C("michonne", "Michonne", 400, [{ t: 0, expr: "focus" }]),
      C("alpha", "Alfa", 680, [{ t: 0, expr: "joy" }, { t: w("i", "alfa", 1), pose: "point", dur: 1.6 }], { facing: -1 }),
      C("ken", "", 900, [{ t: 0, expr: "surprise" }, { t: 0, pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "alfa", 1) - 0.2} text="🗣️ *HABLAN CON ALFA*" />
        <Card t={t} t0={w("i", "alfa", 1) - 0.2} t1={D("i") + 0.2} text="⛓️ *TIENE REHENES*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "neutral" }, { t: 0.2, talk: 2 }, { t: 0.2, pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("j") + 0.2} text="🔄 *REHENES POR LYDIA*" color={RED} />,
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("lydia", "Lydia", 340, [{ t: 0, expr: "sadness" }, { t: 0.4, walk: 700, dur: 3 }]),
      C("henry9", "Henry", 160, [{ t: 0, expr: "sadness" }, { t: w("k", "henry"), pose: "sad", dur: 99 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "henry") - 0.2} text="💔 *LYDIA ELIGE VOLVER*" />
        <Card t={t} t0={w("k", "henry") - 0.2} t1={D("k") + 0.2} text="😢 *HENRY, DESTROZADO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("alpha", "Alfa", 400, [{ t: 0, expr: "joy" }, { t: w("l", "pero"), expr: "anger" }, { t: w("l", "pero"), pose: "point", dur: 0.6 }]),
      C("lydia", "Lydia", 620, [{ t: 0, expr: "neutral" }, { t: w("l", "pero") + 0.3, expr: "sadness" }, { t: w("l", "pero") + 0.3, pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "pero") + 0.3, s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "pero") - 0.2} text="🤗 *ALFA LA ABRAZA*" />
        <Card t={t} t0={w("l", "pero") - 0.2} t1={D("l") + 0.2} text="😠 *DESPUÉS LE PEGA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("henry9", "Henry", 540, [{ t: 0, expr: "sadness" }, { t: w("m", "y"), expr: "focus" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="👀 *HENRY LA VE IRSE*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="🏃 *VA A IR A BUSCARLA*" />
      </>
    ),
  },
};

export const w9c10: HorrorDef = {
  id: "w9c10",
  audio: T.audio,
  scenes,
  hook: "Alfa llegó a Hilltop… y quiere a su hija de vuelta.",
  hookScene: "c",
  hookAt: w("c", "quiero"),
  hookSfx: "heartbeat",
  question: "¿Lydia debería volver con su mamá? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T9 · CAP 10",
  dyn: true,
};

void hide;
void showAt;
void W;
