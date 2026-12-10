import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Hospital } from "../twd5/sets6";
import { Commonwealth } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c10.audio.json";

const T = tools(data, "w11c10");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("carol9", "Carol", 300, [{ t: 0, expr: "surprise" }, { t: 0.2, walk: 420, dur: 2 }]), C("daryl9", "Daryl", 560, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 680, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏙️ *SE MUDAN A LA COMMONWEALTH*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("princess", "Princess", 300, [{ t: 0, expr: "joy" }, { t: w("b", "disfrazan"), pose: "cheer", dur: 2 }]), C("ezequiel", "Ezequiel", 560, [{ t: 0, expr: "joy" }]), C("yumiko", "Yumiko", 800, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "cheer", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "es") - 0.2} text="🎉 *FIESTAS, ROPA, MÚSICA*" />
        <Card t={t} t0={w("b", "es") - 0.2} t1={D("b") + 0.2} text="🎃 *¡HALLOWEEN!*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "neutral" }]), C("lance", "Lance", 720, [{ t: 0, expr: "joy" }, { t: w("c", "sonríe"), pose: "wave", dur: 1.6 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "es") - 0.2} text="🤝 *CAROL CONOCE A LANCE*" />
        <Card t={t} t0={w("c", "es") - 0.2} t1={D("c") + 0.2} text="😁 *SONRÍE MUCHO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("lance", "Lance", 360, [{ t: 0, expr: "joy" }, { t: w("d", "le"), talk: 2.5 }]), C("carol9", "Carol", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "acá") - 0.2} text="🗣️ *LANCE LE DICE:*" />
        <Card t={t} t0={w("d", "acá") - 0.2} t1={D("d") + 0.2} text="💰 «*TODO TIENE UN PRECIO*»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "neutral" }]), C("rosita", "Rosita", 640, [{ t: 0, expr: "neutral" }]), C("trooper", "", 880, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "usan") - 0.2} text="🛡️ *DARYL Y ROSITA, SOLDADOS*" />
        <Card t={t} t0={w("e", "usan") - 0.2} t1={D("e") + 0.2} text="🤖 *CON ARMADURAS BLANCAS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "anger" }, { t: w("f", "no"), pose: "crossed", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "no", 1) - 0.2} text="😒 *DARYL NO ESTÁ CÓMODO*" />
        <Card t={t} t0={w("f", "no", 1) - 0.2} t1={D("f") + 0.2} text="🚫 *NO LE GUSTAN LAS ÓRDENES*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("eugene", "Eugene", 400, [{ t: 0, expr: "joy" }, { t: w("g", "paces"), walk: 500, dur: 0.6 }]), C("max", "Max", 660, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "empiezan") - 0.2} text="🤝 *EUGENE Y MAX HACEN LAS PACES*" />
        <Card t={t} t0={w("g", "empiezan") - 0.2} t1={D("g") + 0.2} text="💕 *EMPIEZAN A SALIR*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("sebastian", "Sebastian", 360, [{ t: 0, expr: "joy" }, { t: w("h", "burla"), pose: "point", dur: 1.6 }]), C("princess", "Princess", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "se") - 0.2} text="🎭 *SEBASTIAN, EL HIJO DE LA JEFA*" color={RED} />
        <Card t={t} t0={w("h", "se") - 0.2} t1={D("h") + 0.2} text="😏 *SE BURLA DE TODOS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("sebastian", "Sebastian", 540, [{ t: 0, expr: "joy" }, { t: w("i", "hace"), pose: "shrug", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "hace") - 0.2} text="👶 *UN CHICO MALCRIADO*" />
        <Card t={t} t0={w("i", "hace") - 0.2} t1={D("i") + 0.2} text="👑 *HACE LO QUE QUIERE*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "joy" }, { t: w("j", "ayuda"), pose: "hold", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "ayuda") - 0.2} text="🏥 *EZEQUIEL EN EL HOSPITAL*" />
        <Card t={t} t0={w("j", "ayuda") - 0.2} t1={D("j") + 0.2} text="💙 *AYUDA A LOS QUE NO TIENEN*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "joy" }, { t: w("k", "da"), talk: 2.5 }, { t: w("k", "da"), pose: "wave", dur: 1.6 }])],
    sfx: [{ t: w("k", "todos"), s: "cheer", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "todos") - 0.2} text="👑 *PAMELA, LA JEFA*" />
        <Card t={t} t0={w("k", "todos") - 0.2} t1={D("k") + 0.2} text="👏 *TODOS APLAUDEN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "focus" }, { t: w("l", "mira"), look: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "sospecha") - 0.2} text="👀 *CAROL MIRA A LANCE Y PAMELA*" />
        <Card t={t} t0={w("l", "sospecha") - 0.2} t1={D("l") + 0.2} text="🧐 *SOSPECHA ALGO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "neutral" }, { t: w("m", "mira"), look: -1 }])],
    sfx: [{ t: w("m", "también"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "también") - 0.2} text="👀 *LANCE MIRA A CAROL*" />
        <Card t={t} t0={w("m", "también") - 0.2} t1={D("m") + 0.2} text="🧐 *TAMBIÉN SOSPECHA*" color={RED} />
      </>
    ),
  },
};

export const w11c10: HorrorDef = {
  id: "w11c10",
  audio: T.audio,
  scenes,
  hook: "Se mudaron a la Commonwealth… y apareció un hombre peligroso.",
  hookScene: "c",
  hookAt: w("c", "lance"),
  hookSfx: "heartbeat",
  question: "¿Confías en la Commonwealth? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T11 · CAP 10",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
