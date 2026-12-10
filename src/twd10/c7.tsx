import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Cuchillo } from "../twd/weapons";
import { Bebe, Negro } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Enfermeria } from "../twd8/sets9";
import { Mascara } from "../twd9/sets10";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c7.audio.json";

const T = tools(data, "w10c7");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("rosita", "Rosita", 340, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sad", dur: 3 }]), C("gabriel", "Gabriel", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤒 *LA GENTE SE ENFERMA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("siddiq", "Siddiq", 540, [{ t: 0, expr: "focus" }, { t: w("b", "alguien"), pose: "think", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "alguien") - 0.2} text="💧 *EL AGUA, CONTAMINADA*" />
        <Card t={t} t0={w("b", "alguien") - 0.2} t1={D("b") + 0.2} text="🕵️ *¡A PROPÓSITO!*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("siddiq", "Siddiq", 540, [{ t: 0, expr: "surprise" }, { t: w("c", "encuentra"), expr: "surprise" }])],
    sfx: [{ t: w("c", "encuentra"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "encuentra") - 0.2} text="🔎 *REVISA LOS TANQUES*" />
        <Card t={t} t0={w("c", "encuentra") - 0.2} t1={D("c") + 0.2} text="🤢 *¡HAY RESTOS DE MUERTOS!*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("siddiq", "Siddiq", 360, [{ t: 0, expr: "surprise" }]), C("dante", "Dante", 720, [{ t: 0, expr: "neutral" }], { holding: () => <Mascara />, facing: -1 })],
    sfx: [{ t: w("d", "dante", 1), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "dante", 1) - 0.2} text="🎡 *SIDDIQ RECUERDA LA FERIA*" />
        <Card t={t} t0={w("d", "dante", 1) - 0.2} t1={D("d") + 0.2} text="🎭 *¡DANTE ERA UN SUSURRADOR!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("dante", "Dante", 360, [{ t: 0, expr: "anger" }, { t: w("e", "le"), talk: 2.5 }]), C("siddiq", "Siddiq", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "sí") - 0.2} text="😈 *DANTE LO DESCUBRE*" />
        <Card t={t} t0={w("e", "sí") - 0.2} t1={D("e") + 0.2} text="🕵️ «*SOY UN ESPÍA*»" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("siddiq", "Siddiq", 420, [{ t: 0, expr: "surprise" }, { t: w("f", "intenta"), walk: 700, dur: 1 }]), C("dante", "Dante", 200, [{ t: 0, expr: "anger" }, { t: w("f", "pero"), walk: 520, dur: 0.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pero") - 0.2} text="🏃 *SIDDIQ INTENTA ESCAPAR*" />
        <Card t={t} t0={w("f", "pero") - 0.2} t1={D("f") + 0.2} text="⚫ *DANTE LO ATACA*" color={RED} />
        <Negro t={t} t0={w("f", "pantalla")} t1={D("f") + 0.3} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "sadness" }, { t: w("g", "llora"), pose: "sad", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "ya") - 0.2} text="😢 *ROSITA LO ENCUENTRA*" />
        <Card t={t} t0={w("g", "ya") - 0.2} t1={D("g") + 0.2} text="💔 *YA ES TARDE*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("dante", "Dante", 360, [{ t: 0, expr: "surprise" }, { t: w("h", "intenta"), walk: 600, dur: 1 }]), C("rosita", "Rosita", 760, [{ t: 0, expr: "anger" }], { holding: () => <Cuchillo />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "y") - 0.2} text="🏃 *DANTE QUIERE ESCAPAR*" />
        <Card t={t} t0={w("h", "y") - 0.2} t1={D("h") + 0.2} text="⚔️ *ROSITA LO DESCUBRE*" />
        <Negro t={t} t0={w("h", "pierde")} t1={D("h") + 0.3} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 280, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 420, dur: 2 }]), C("daryl9", "Daryl", 100, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 260, dur: 2 }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "llegan") - 0.2} text="👣 *SIGUEN AL SUSURRADOR*" />
        <Card t={t} t0={w("i", "llegan") - 0.2} t1={D("i") + 0.2} text="🕳️ *LLEGAN A UNA CUEVA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 340, [{ t: 0, expr: "anger" }, { t: w("j", "quiere"), pose: "point", dur: 1.6 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "anger" }, { t: w("j", "daryl"), talk: 1.5 }], { holding: () => <Ballesta />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "daryl") - 0.2} text="🔥 *CAROL QUIERE ENTRAR*" />
        <Card t={t} t0={w("j", "daryl") - 0.2} t1={D("j") + 0.2} text="🙅 *DARYL: NO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "sadness" }, { t: w("k", "le"), talk: 2.5 }]), C("carol9", "Carol", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "le") - 0.2} text="👑 *EZEQUIEL LA ENCUENTRA*" />
        <Card t={t} t0={w("k", "le") - 0.2} t1={D("k") + 0.2} text="❓ «*¿POR QUÉ TE VAS SOLA?*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "anger" }, { t: w("l", "le"), talk: 3 }]), C("ezequiel", "Ezequiel", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "alguien") - 0.2} text="💔 «*HENRY ESTÁ MUERTO*»" />
        <Card t={t} t0={w("l", "alguien") - 0.2} t1={D("l") + 0.2} text="⚖️ «*ALGUIEN TIENE QUE PAGAR*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Bebe /> })],
    sfx: [{ t: 0.2, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "siddiq") - 0.2} text="👶 *ROSITA MIRA A SU BEBÉ*" />
        <Card t={t} t0={w("m", "siddiq") - 0.2} t1={D("m") + 0.2} text="🕊️ *SIDDIQ ERA EL PAPÁ*" />
      </>
    ),
  },
};

export const w10c7: HorrorDef = {
  id: "w10c7",
  audio: T.audio,
  scenes,
  hook: "Siddiq descubrió un secreto… y lo pagó caro.",
  hookScene: "d",
  hookAt: w("d", "dante"),
  hookSfx: "heartbeat",
  question: "¿Sospechabas de Dante? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T10 · CAP 7",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
