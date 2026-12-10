import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Radio } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Katana, Telefono } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Botas, Isla } from "./sets11";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c13.audio.json";

const T = tools(data, "w10c13");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Isla t={t} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 640, dur: 3 }], { holding: () => <Katana /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏝️ *MICHONNE VIAJA A UNA ISLA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Isla t={t} />,
    chars: [C("virgil", "Virgil", 360, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 2 }]), C("michonne", "Michonne", 720, [{ t: 0, expr: "neutral" }], { holding: () => <Katana />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "un") - 0.2} text="🧔 *CONOCE A VIRGIL*" />
        <Card t={t} t0={w("b", "un") - 0.2} t1={D("b") + 0.2} text="💔 *PERDIÓ A SU FAMILIA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Isla t={t} />,
    chars: [C("virgil", "Virgil", 360, [{ t: 0, expr: "joy" }, { t: w("c", "pero"), expr: "anger" }]), C("michonne", "Michonne", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("c", "encierra"), s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "pero") - 0.2} text="🤝 *LE PROMETE ARMAS*" />
        <Card t={t} t0={w("c", "pero") - 0.2} t1={D("c") + 0.2} text="🔒 *¡LA ENCIERRA!*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("michonne", "Michonne", 300, [{ t: 0, expr: "joy" }, { t: 0.2, expr: "sleep" }, { t: w("d", "con"), expr: "joy" }]), C("rick5", "Rick", 560, [{ t: 0, expr: "joy" }]), C("judith", "Judith", 800, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "con") - 0.2} text="💭 *MICHONNE SUEÑA*" />
        <Card t={t} t0={w("d", "con") - 0.2} t1={D("d") + 0.2} text="❤️ *CON RICK Y SU FAMILIA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Isla t={t} />,
    chars: [C("michonne", "Michonne", 360, [{ t: 0, expr: "focus" }, { t: w("e", "escapa"), walk: 560, dur: 1 }], { holding: () => <Katana /> }), C("virgil", "Virgil", 800, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "y") - 0.2} text="🏃 *MICHONNE SE ESCAPA*" />
        <Card t={t} t0={w("e", "y") - 0.2} t1={D("e") + 0.2} text="🔓 *LIBERA A LOS PRESOS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Isla t={t} />,
    chars: [C("virgil", "Virgil", 380, [{ t: 0, expr: "sadness" }, { t: w("f", "le"), talk: 2.5 }]), C("michonne", "Michonne", 720, [{ t: 0, expr: "neutral" }], { holding: () => <Katana />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "solo") - 0.2} text="🙏 *VIRGIL PIDE PERDÓN*" />
        <Card t={t} t0={w("f", "solo") - 0.2} t1={D("f") + 0.2} text="🏠 «*QUERÍA VOLVER CON MI FAMILIA*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Isla t={t} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "surprise" }, { t: w("g", "encuentra"), look: 1 }])],
    sfx: [{ t: w("g", "encuentra"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "encuentra") - 0.2} text="🏝️ *EN LA ISLA…*" />
        <Card t={t} t0={w("g", "encuentra") - 0.2} t1={D("g") + 0.2} text="😳 *ALGO LA DEJA HELADA*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Isla t={t} />,
    chars: [C("michonne", "Michonne", 300, [{ t: 0, expr: "surprise" }, { t: w("h", "botas"), pose: "point", dur: 2 }], { holding: () => <Telefono /> })],
    fx: ({ t }) => <W><Botas x={760} y={1650} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "un") - 0.2} text="👢 *LAS BOTAS DE RICK*" />
        <Card t={t} t0={w("h", "un") - 0.2} t1={D("h") + 0.2} text="📱 *Y UN DIBUJO DE JUDITH*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Isla t={t} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "joy" }, { t: w("i", "rick"), pose: "cheer", dur: 2 }])],
    sfx: [{ t: w("i", "rick"), s: "fanfare", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "rick") - 0.2} text="💡 *MICHONNE ENTIENDE*" />
        <Card t={t} t0={w("i", "rick") - 0.2} t1={D("i") + 0.2} text="🤠 *¡RICK ESTÁ VIVO!*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Radio t={t} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "sadness" }, { t: w("j", "le"), talk: 2.5 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "le") - 0.2} text="📻 *LLAMA A JUDITH*" />
        <Card t={t} t0={w("j", "le") - 0.2} t1={D("j") + 0.2} text="😢 «*NO PUEDO VOLVER*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("judith", "Judith", 540, [{ t: 0, expr: "joy" }, { t: w("k", "le"), talk: 2.5 }], { holding: () => <Telefono /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "te") - 0.2} text="💪 «*ANDÁ A BUSCARLO*»" />
        <Card t={t} t0={w("k", "te") - 0.2} t1={D("k") + 0.2} text="❤️ «*TE QUIERO, MAMÁ*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("michonne", "Michonne", 300, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 600, dur: 4 }], { holding: () => <Katana /> }), C("woodbury1", "", 80, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 380, dur: 4 }]), C("woodbury2", "", -120, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 180, dur: 4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "por") - 0.2} text="🚶 *CON DESCONOCIDOS*" />
        <Card t={t} t0={w("l", "por") - 0.2} t1={D("l") + 0.2} text="🛣️ *POR EL CAMINO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "focus" }, { t: w("m", "va"), look: 1 }], { holding: () => <Katana /> })],
    sfx: [{ t: 0.2, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "va") - 0.2} text="👀 *MIRA HACIA ADELANTE*" />
        <Card t={t} t0={w("m", "va") - 0.2} t1={D("m") + 0.2} text="🤠 *VA A BUSCAR A RICK*" />
      </>
    ),
  },
};

export const w10c13: HorrorDef = {
  id: "w10c13",
  audio: T.audio,
  scenes,
  hook: "Michonne encontró algo de Rick… y se tuvo que ir.",
  hookScene: "h",
  hookAt: w("h", "botas"),
  hookSfx: "heartbeat",
  question: "¿Michonne hizo bien en irse? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T10 · CAP 13",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
