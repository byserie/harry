import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Ballesta, Cuchillo, Hacha } from "../twd/weapons";
import { Katana } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Llamas } from "../twd8/sets9";
import { CampSusu, Mascara } from "../twd9/sets10";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c11.audio.json";

const T = tools(data, "w10c11");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "anger" }, { t: w("a", "manda"), pose: "point", dur: 1.6 }], { holding: () => <Mascara /> })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🧟 *LA MANADA VA A HILLTOP*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("susu", "", 300, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 700, dur: 4 }]), C("susu", "", 100, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 500, dur: 4 }])],
    under: ({ t }) => <W><Horda t={t} k={1} spread={1.2} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "los") - 0.2} text="🧟 *MILES DE MUERTOS*" />
        <Card t={t} t0={w("b", "los") - 0.2} t1={D("b") + 0.2} text="🎭 *LOS GUÍAN LOS SUSURRADORES*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("ezequiel", "Ezequiel", 260, [{ t: 0, expr: "focus" }]), C("carol9", "Carol", 500, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("daryl9", "Daryl", 740, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ezequiel") - 0.2} text="🏰 *HILLTOP SE PREPARA*" />
        <Card t={t} t0={w("c", "ezequiel") - 0.2} t1={D("c") + 0.2} text="⚔️ *TODOS LISTOS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "sadness" }, { t: w("d", "pero"), expr: "focus" }, { t: w("d", "pero"), pose: "hold", dur: 2 }], { holding: () => <Katana /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pero") - 0.2} text="😟 *EZEQUIEL TIENE MIEDO*" />
        <Card t={t} t0={w("d", "pero") - 0.2} t1={D("d") + 0.2} text="💪 *PERO VA A PELEAR*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("earl", "Earl", 340, [{ t: 0, expr: "surprise" }]), C("alden", "Alden", 660, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    sfx: [{ t: w("e", "rompen"), s: "crash", v: 0.8 }],
    shake: [[w("e", "rompen"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "rompen") - 0.2} text="🧟 *LLEGAN LOS MUERTOS*" />
        <Card t={t} t0={w("e", "rompen") - 0.2} t1={D("e") + 0.2} text="🚪 *¡ROMPEN LA PUERTA!*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("susu", "", 540, [{ t: 0, expr: "anger" }, { t: w("f", "tiran"), pose: "point", dur: 1.6 }])],
    fx: ({ t }) => <W><g transform="translate(0 200)"><Llamas t={t} k={0.9} /></g></W>,
    sfx: [{ t: w("f", "tiran"), s: "fire", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "hilltop") - 0.2} text="🔥 *TIRAN ANTORCHAS*" />
        <Card t={t} t0={w("f", "hilltop") - 0.2} t1={D("f") + 0.2} text="🔥 *¡HILLTOP SE QUEMA!*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("daryl9", "Daryl", 300, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> }), C("carol9", "Carol", 560, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("magna", "Magna", 800, [{ t: 0, expr: "focus" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    fx: ({ t }) => <W><g transform="translate(0 200)"><Llamas t={t} k={0.9} /></g></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "es") - 0.2} text="⚔️ *PELEAN ENTRE LLAMAS*" />
        <Card t={t} t0={w("g", "es") - 0.2} t1={D("g") + 0.2} text="🌪️ *CAOS TOTAL*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("daryl9", "Daryl", 280, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 3 }], { holding: () => <Ballesta /> }), C("carol9", "Carol", 560, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("ezequiel", "Ezequiel", 800, [{ t: 0, expr: "focus" }], { holding: () => <Katana />, facing: -1 })],
    fx: ({ t }) => <W><g transform="translate(0 200)"><Llamas t={t} k={0.9} /></g></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "carol") - 0.2} text="🦸 *DARYL SALVA A VARIOS*" />
        <Card t={t} t0={w("h", "carol") - 0.2} t1={D("h") + 0.2} text="🤝 *CAROL CON EZEQUIEL*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("earl", "Earl", 540, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 3 }], { holding: () => <Hacha /> })],
    fx: ({ t }) => <W><g transform="translate(0 200)"><Llamas t={t} k={0.9} /></g></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "lucha") - 0.2} text="🔨 *EARL, EL HERRERO*" />
        <Card t={t} t0={w("i", "lucha") - 0.2} t1={D("i") + 0.2} text="🛡️ *PROTEGE A SU FAMILIA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "sadness" }]), C("carol9", "Carol", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    fx: ({ t }) => <W><g transform="translate(0 100)"><Llamas t={t} k={1} /></g></W>,
    sfx: [{ t: 0.2, s: "fire", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "todo") - 0.2} text="🏚️ *LA CASA GRANDE SE QUEMA*" />
        <Card t={t} t0={w("j", "todo") - 0.2} t1={D("j") + 0.2} text="💔 *SE PIERDE TODO*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "sadness" }, { t: w("k", "cae"), rot: -30, dur: 0.4 }, { t: w("k", "carol"), rot: 0, dur: 0.4 }]), C("carol9", "Carol", 640, [{ t: 0, expr: "focus" }, { t: w("k", "carol"), walk: 480, dur: 0.8 }], { facing: -1 })],
    fx: ({ t }) => <W><g transform="translate(0 200)"><Llamas t={t} k={0.9} /></g></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "carol") - 0.2} text="😫 *EZEQUIEL CAE*" />
        <Card t={t} t0={w("k", "carol") - 0.2} t1={D("k") + 0.2} text="🤝 *CAROL LO LEVANTA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("earl", "Earl", 200, [{ t: 0, expr: "sadness" }, { t: w("l", "huyen"), walk: 500, dur: 2 }]), C("alden", "Alden", 420, [{ t: 0, expr: "sadness" }, { t: w("l", "huyen"), walk: 720, dur: 2 }]), C("daryl9", "Daryl", 640, [{ t: 0, expr: "sadness" }, { t: w("l", "huyen"), walk: 940, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "todos") - 0.2} text="🌅 *HILLTOP, DESTRUIDO*" color={RED} />
        <Card t={t} t0={w("l", "todos") - 0.2} t1={D("l") + 0.2} text="🌲 *HUYEN AL BOSQUE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("m", "se"), look: 1 }], { holding: () => <Ballesta /> })],
    sfx: [{ t: 0.2, s: "wind", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "se") - 0.2} text="💨 *DARYL MIRA EL HUMO*" />
        <Card t={t} t0={w("m", "se") - 0.2} t1={D("m") + 0.2} text="❓ *¿DÓNDE ESTÁ NEGAN?*" color={RED} />
      </>
    ),
  },
};

export const w10c11: HorrorDef = {
  id: "w10c11",
  audio: T.audio,
  scenes,
  hook: "Los Susurradores atacaron Hilltop… con una manada de muertos.",
  hookScene: "e",
  hookAt: w("e", "rompen"),
  hookSfx: "heartbeat",
  question: "¿Hilltop puede resistir? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T10 · CAP 11",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
