import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Cuchillo, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Alexandria, CasaAlex } from "../twd5/sets6";
import data from "../data/w9c6.audio.json";

const T = tools(data, "w9c6");
const { w, D } = T;

const grupo = (sc: string, x0: number) => [
  C("magna", "Magna", x0, [{ t: 0, expr: "neutral" }]),
  C("yumiko", "Yumiko", x0 + 180, [{ t: 0, expr: "neutral" }]),
  C("connie", "Connie", x0 + 360, [{ t: 0, expr: "joy" }]),
  C("kelly", "Kelly", x0 + 540, [{ t: 0, expr: "neutral" }]),
  C("luke", "Luke", x0 + 720, [{ t: 0, expr: "joy" }]),
];

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("judith", "Judith", 200, [{ t: 0, expr: "joy" }, { t: w("a", "judith"), pose: "point", dur: 1.6 }]),
      C("magna", "Magna", 540, [{ t: 0, expr: "neutral" }], { facing: -1 }),
      C("yumiko", "Yumiko", 760, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⏩ *SEIS AÑOS DESPUÉS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: grupo("b", 180),
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "magna") - 0.2} text="👥 *UN GRUPO DE CINCO*" />
        <Card t={t} t0={w("b", "magna") - 0.2} t1={D("b") + 0.2} text="🎒 *MAGNA, YUMIKO, CONNIE, KELLY Y LUKE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "crossed", dur: 99 }], { holding: () => <Katana /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ella") - 0.2} text="🚫 *MICHONNE NO LOS QUIERE*" color={RED} />
        <Card t={t} t0={w("c", "ella") - 0.2} t1={D("c") + 0.2} text="🤐 *ALGO PASÓ CON DARYL*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0, expr: "sadness" }]),
      C("daryl9", "Daryl", 700, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: w("d", "nadie"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "nadie") - 0.2} text="❌ *MARCAS EN LA ESPALDA*" />
        <Card t={t} t0={w("d", "nadie") - 0.2} t1={D("d") + 0.2} text="🤫 *ES UN SECRETO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("gabriel", "Gabriel", 220, [{ t: 0, expr: "focus" }, { t: w("e", "gabriel"), talk: 1.4 }]),
      C("aaron", "Aaron", 420, [{ t: 0, expr: "neutral" }]),
      C("siddiq", "Siddiq", 620, [{ t: 0, expr: "neutral" }]),
      C("magna", "Magna", 880, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "gabriel") - 0.2} text="🗳️ *EL CONSEJO LOS ENTREVISTA*" />
        <Card t={t} t0={w("e", "gabriel") - 0.2} t1={D("e") + 0.2} text="❓ *LES PREGUNTAN TODO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("connie", "Connie", 380, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "wave", dur: 1.6 }]),
      C("kelly", "Kelly", 680, [{ t: 0, expr: "joy" }, { t: w("f", "kelly"), pose: "talk", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "kelly") - 0.2} text="🤟 *CONNIE ES SORDA*" />
        <Card t={t} t0={w("f", "kelly") - 0.2} t1={D("f") + 0.2} text="👭 *KELLY LE TRADUCE CON SEÑAS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("luke", "Luke", 540, [{ t: 0, expr: "joy" }, { t: w("g", "ama"), pose: "cheer", dur: 1.6 }])],
    sfx: [{ t: w("g", "música"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "ama") - 0.2} text="🎵 *LUKE, PROFE DE MÚSICA*" />
        <Card t={t} t0={w("g", "ama") - 0.2} t1={D("g") + 0.2} text="❤️ *AMA LA MÚSICA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("magna", "Magna", 380, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Cuchillo /> }),
      C("michonne", "Michonne", 700, [{ t: 0, expr: "anger" }, { t: w("h", "michonne"), pose: "point", dur: 1.6 }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "michonne"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "michonne") - 0.2} text="🔪 *MAGNA ESCONDE UN CUCHILLO*" color={RED} />
        <Card t={t} t0={w("h", "michonne") - 0.2} t1={D("h") + 0.2} text="😠 *MICHONNE SE ENOJA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("judith", "Judith", 380, [{ t: 0, expr: "focus" }, { t: w("i", "le"), talk: 1.6 }, { t: w("i", "le"), pose: "point", dur: 1.6 }]),
      C("michonne", "Michonne", 700, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le") - 0.2} text="👧 *JUDITH LOS DEFIENDE*" />
        <Card t={t} t0={w("i", "le") - 0.2} t1={D("i") + 0.2} text="🤠 «*PAPÁ HUBIERA AYUDADO*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 260, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 480, dur: 3 }], { holding: () => <Katana /> }),
      C("magna", "Magna", 60, [{ t: 0, expr: "neutral" }, { t: 0.4, walk: 700, dur: 3 }]),
      C("yumiko", "Yumiko", -120, [{ t: 0, expr: "neutral" }, { t: 0.6, walk: 900, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "lejos") - 0.2} text="🚶 *MICHONNE LOS LLEVA A HILLTOP*" />
        <Card t={t} t0={w("j", "lejos") - 0.2} t1={D("j") + 0.2} text="🏡 *LEJOS DE ALEXANDRIA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rosita", "Rosita", 340, [{ t: 0, expr: "focus" }, { t: w("k", "se"), walk: 160, dur: 2 }], { holding: () => <Rifle /> }),
      C("eugene7", "Eugene", 680, [{ t: 0, expr: "focus" }, { t: w("k", "se"), walk: 1000, dur: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "se") - 0.2} text="📻 *BUSCAN UNA SEÑAL*" />
        <Card t={t} t0={w("k", "se") - 0.2} t1={D("k") + 0.2} text="↔️ *SE SEPARAN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rosita", "Rosita", 260, [{ t: 0, expr: "surprise" }, { t: w("l", "los"), pose: "cower", dur: 99 }]),
      ...zs(4, 1100, 700, 0.2, 3, { gap: 130 }),
    ],
    sfx: [{ t: w("l", "susurran"), s: "wind", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "los") - 0.2} text="🧟 *UNA MANADA*" color={RED} />
        <Card t={t} t0={w("l", "los") - 0.2} t1={D("l") + 0.2} text="👂 *¡LOS MUERTOS SUSURRAN!*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rosita", "Rosita", 260, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }]),
      ...zs(3, 700, 700, 0, 0.1, { gap: 150 }),
    ],
    sfx: [{ t: w("m", "y"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="🤫 *ROSITA SE ESCONDE*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="😱 «*¿DÓNDE ESTÁN?*»" color={RED} />
      </>
    ),
  },
};

export const w9c6: HorrorDef = {
  id: "w9c6",
  audio: T.audio,
  scenes,
  hook: "Pasaron seis años… y llegó un grupo nuevo a Alexandria.",
  hookScene: "m",
  hookAt: w("m", "y"),
  hookSfx: "heartbeat",
  question: "¿Confiarías en el grupo de Magna? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T9 · CAP 6",
  dyn: true,
};

void hide;
void showAt;
void W;
