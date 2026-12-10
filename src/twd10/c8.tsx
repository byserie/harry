import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Ballesta, Cuchillo } from "../twd/weapons";
import { CampSusu } from "../twd9/sets10";
import { Cueva } from "./sets11";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c8.audio.json";

const T = tools(data, "w10c8");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "focus" }, { t: w("a", "tiene"), pose: "think", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤫 *CAROL TIENE UN PLAN SECRETO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "anger" }, { t: w("b", "destruirla"), pose: "point", dur: 1.6 }], { holding: () => <Cuchillo /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "destruirla") - 0.2} text="🕳️ *ENCONTRAR LA CUEVA*" />
        <Card t={t} t0={w("b", "destruirla") - 0.2} t1={D("b") + 0.2} text="💣 *Y DESTRUIRLA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 160, [{ t: 0, expr: "focus" }, { t: w("c", "salen"), walk: 300, dur: 2 }], { holding: () => <Ballesta /> }), C("magna", "Magna", 340, [{ t: 0, expr: "focus" }, { t: w("c", "salen"), walk: 480, dur: 2 }]), C("connie", "Connie", 520, [{ t: 0, expr: "joy" }, { t: w("c", "salen"), walk: 660, dur: 2 }]), C("kelly", "Kelly", 700, [{ t: 0, expr: "joy" }, { t: w("c", "salen"), walk: 840, dur: 2 }]), C("aaron", "Aaron", 880, [{ t: 0, expr: "focus" }, { t: w("c", "salen"), walk: 1020, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "salen") - 0.2} text="🗣️ *CONVENCE A TODOS*" />
        <Card t={t} t0={w("c", "salen") - 0.2} t1={D("c") + 0.2} text="🚶 *SALEN JUNTOS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 300, [{ t: 0, expr: "joy" }, { t: w("d", "muestra"), pose: "point", dur: 2 }]), C("negan9", "Negan", 560, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={1} spread={1.2} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "es") - 0.2} text="👀 *ALFA LE MUESTRA SU MANADA*" />
        <Card t={t} t0={w("d", "es") - 0.2} t1={D("d") + 0.2} text="🧟 *¡MILES DE MUERTOS!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "surprise" }, { t: w("e", "pero"), expr: "neutral" }])],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="😳 *NEGAN SE QUEDA HELADO*" />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="🤐 *NO DICE NADA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Cueva t={t} />,
    chars: [C("carol9", "Carol", 300, [{ t: 0, expr: "focus" }, { t: w("f", "entran"), walk: 460, dur: 2 }]), C("daryl9", "Daryl", 520, [{ t: 0, expr: "focus" }, { t: w("f", "entran"), walk: 680, dur: 2 }], { holding: () => <Ballesta /> }), C("magna", "Magna", 740, [{ t: 0, expr: "focus" }, { t: w("f", "entran"), walk: 900, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "entran") - 0.2} text="🕳️ *LLEGAN A LA CUEVA*" />
        <Card t={t} t0={w("f", "entran") - 0.2} t1={D("f") + 0.2} text="🔦 *ENTRAN CON ANTORCHAS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Cueva t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "surprise" }, { t: w("g", "alfa"), look: 1 }]), C("daryl9", "Daryl", 680, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("g", "trampa"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "alfa") - 0.2} text="⚠️ *¡ES UNA TRAMPA!*" color={RED} />
        <Card t={t} t0={w("g", "alfa") - 0.2} t1={D("g") + 0.2} text="🎭 *ALFA SABÍA TODO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Cueva t={t} closed={Math.min(1, Math.max(0, t - w("h", "derrumban")))} />,
    chars: [C("magna", "Magna", 340, [{ t: 0, expr: "surprise" }]), C("connie", "Connie", 560, [{ t: 0, expr: "surprise" }]), C("kelly", "Kelly", 780, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    sfx: [{ t: w("h", "derrumban"), s: "crash", v: 0.8 }],
    shake: [[w("h", "derrumban"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "el") - 0.2} text="🪨 *DERRUMBAN LA ENTRADA*" />
        <Card t={t} t0={w("h", "el") - 0.2} t1={D("h") + 0.2} text="🧟 *ATRAPADOS CON LOS MUERTOS*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Cueva t={t} closed={0.6} />,
    chars: [C("daryl9", "Daryl", 260, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 4 }], { holding: () => <Cuchillo /> }), C("carol9", "Carol", 500, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("magna", "Magna", 740, [{ t: 0, expr: "focus" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.9} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pelean") - 0.2} text="🌑 *TODO OSCURO*" />
        <Card t={t} t0={w("i", "pelean") - 0.2} t1={D("i") + 0.2} text="⚔️ *PELEAN COMO PUEDEN*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Cueva t={t} closed={0.6} />,
    chars: [C("connie", "Connie", 340, [{ t: 0, expr: "surprise" }, { t: w("j", "connie", 1), walk: -200, dur: 2 }]), C("kelly", "Kelly", 700, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "connie", 1) - 0.2} text="💔 *CONNIE Y KELLY SE SEPARAN*" />
        <Card t={t} t0={w("j", "connie", 1) - 0.2} t1={D("j") + 0.2} text="🌀 *CONNIE SE PIERDE*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Cueva t={t} closed={0.6} hole={Math.min(1, Math.max(0, t - w("k", "ve")))} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "surprise" }, { t: w("k", "ve"), pose: "pointUp", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "hay") - 0.2} text="🔦 *DARYL BUSCA SALIDA*" />
        <Card t={t} t0={w("k", "hay") - 0.2} t1={D("k") + 0.2} text="☀️ *¡UN AGUJERO EN EL TECHO!*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Cueva t={t} hole={1} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "pointUp", dur: 2 }]), C("kelly", "Kelly", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "pero") - 0.2} text="🧗 *DARYL LOS SACA*" />
        <Card t={t} t0={w("l", "pero") - 0.2} t1={D("l") + 0.2} text="❓ *CONNIE NO APARECE*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "sadness" }, { t: w("m", "sabe"), pose: "sad", dur: 3 }])],
    sfx: [{ t: 0.2, s: "wind", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "sabe") - 0.2} text="🕳️ *CAROL MIRA LA CUEVA*" />
        <Card t={t} t0={w("m", "sabe") - 0.2} t1={D("m") + 0.2} text="💔 *SABE QUE ES SU CULPA*" color={RED} />
      </>
    ),
  },
};

export const w10c8: HorrorDef = {
  id: "w10c8",
  audio: T.audio,
  scenes,
  hook: "Carol quería vengarse… y metió a todos en una cueva llena de muertos.",
  hookScene: "g",
  hookAt: w("g", "trampa"),
  hookSfx: "heartbeat",
  question: "¿Carol tiene la culpa? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T10 · CAP 8",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
