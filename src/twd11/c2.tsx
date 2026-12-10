import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Horda } from "../twd/sets2";
import { Tunel, Vagon } from "../twd4/sets5";
import { Commonwealth } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c2.audio.json";

const T = tools(data, "w11c2");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "focus" }]), C("negan9", "Negan", 700, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚃 *SIGUEN ATRAPADOS, JUNTOS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }]), C("negan9", "Negan", 700, [{ t: 0, expr: "neutral" }, { t: w("b", "pero"), pose: "shrug", dur: 1.6 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "pero") - 0.2} text="🤝 *TIENEN QUE TRABAJAR JUNTOS*" />
        <Card t={t} t0={w("b", "pero") - 0.2} t1={D("b") + 0.2} text="😒 *NO SE TIENEN CONFIANZA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "neutral" }, { t: w("c", "da"), pose: "point", dur: 2 }]), C("maggie10", "Maggie", 680, [{ t: 0, expr: "focus" }, { t: w("c", "agarra"), walk: 520, dur: 1 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "maggie") - 0.2} text="✋ *NEGAN LE DA UNA MANO*" />
        <Card t={t} t0={w("c", "maggie") - 0.2} t1={D("c") + 0.2} text="🤝 *MAGGIE LA AGARRA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("maggie10", "Maggie", 440, [{ t: 0, expr: "surprise" }, { t: w("d", "resbala"), rot: -25, dur: 0.4 }, { t: w("d", "salva"), rot: 0, dur: 0.4 }]), C("negan9", "Negan", 700, [{ t: 0, expr: "focus" }, { t: w("d", "salva"), walk: 560, dur: 0.5 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "negan") - 0.2} text="😱 *MAGGIE RESBALA*" />
        <Card t={t} t0={w("d", "negan") - 0.2} t1={D("d") + 0.2} text="🦸 *NEGAN LA SALVA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Tunel t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "armsUp", dur: 99 }], { y: 1400 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    sfx: [{ t: 0.2, s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "le") - 0.2} text="🧟 *NEGAN, COLGANDO*" color={RED} />
        <Card t={t} t0={w("e", "le") - 0.2} t1={D("e") + 0.2} text="🙏 *LE PIDE AYUDA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Tunel t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "anger" }, { t: w("f", "mira"), look: 1 }, { t: w("f", "se"), walk: 1300, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "y") - 0.2} text="👀 *MAGGIE LO MIRA*" />
        <Card t={t} t0={w("f", "y") - 0.2} t1={D("f") + 0.2} text="🚶 *Y SE VA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Tunel t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "anger" }, { t: 0.2, walk: 640, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "llega") - 0.2} text="💪 *NEGAN SE SALVA SOLO*" />
        <Card t={t} t0={w("g", "llega") - 0.2} t1={D("g") + 0.2} text="🤐 *FURIOSO, PERO CALLADO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("princess", "Princess", 360, [{ t: 0, expr: "surprise" }, { t: w("h", "habla"), talk: 3 }, { t: w("h", "habla"), pose: "wave", dur: 1.6 }]), C("trooper", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "habla") - 0.2} text="😰 *INTERROGAN A PRINCESS*" />
        <Card t={t} t0={w("h", "habla") - 0.2} t1={D("h") + 0.2} text="💬 *HABLA SIN PARAR*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("trooper", "", 360, [{ t: 0, expr: "anger" }, { t: w("i", "le"), talk: 2 }, { t: w("i", "le"), pose: "point", dur: 1.6 }]), C("princess", "Princess", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "si") - 0.2} text="⚠️ *LOS SOLDADOS LE DICEN:*" />
        <Card t={t} t0={w("i", "si") - 0.2} t1={D("i") + 0.2} text="⛓️ «*SI MIENTEN, PRESOS PARA SIEMPRE*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "sadness" }, { t: w("j", "les"), talk: 2.5 }]), C("trooper", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "vino") - 0.2} text="🗣️ *EUGENE DICE LA VERDAD*" />
        <Card t={t} t0={w("j", "vino") - 0.2} t1={D("j") + 0.2} text="📻 «*VINE A VER A STEPHANIE*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "joy" }, { t: w("k", "trata"), pose: "wave", dur: 1.6 }]), C("yumiko", "Yumiko", 700, [{ t: 0, expr: "sadness" }, { t: w("k", "yumiko"), pose: "think", dur: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "yumiko") - 0.2} text="🤗 *EZEQUIEL CALMA A TODOS*" />
        <Card t={t} t0={w("k", "yumiko") - 0.2} t1={D("k") + 0.2} text="💭 *YUMIKO PIENSA EN SU HERMANO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("trooper", "", 400, [{ t: 0, expr: "neutral" }, { t: w("l", "bienvenidos"), pose: "wave", dur: 2 }]), C("eugene", "Eugene", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("l", "bienvenidos"), s: "fanfare", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "bienvenidos") - 0.2} text="🚪 *AL FINAL…*" />
        <Card t={t} t0={w("l", "bienvenidos") - 0.2} t1={D("l") + 0.2} text="🏙️ «*BIENVENIDOS A LA COMMONWEALTH*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Tunel t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "sadness" }, { t: w("m", "mira"), look: 1 }]), C("maggie10", "Maggie", 760, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ahora") - 0.2} text="👀 *NEGAN MIRA A MAGGIE*" />
        <Card t={t} t0={w("m", "ahora") - 0.2} t1={D("m") + 0.2} text="💔 *NO LO PERDONÓ*" color={RED} />
      </>
    ),
  },
};

export const w11c2: HorrorDef = {
  id: "w11c2",
  audio: T.audio,
  scenes,
  hook: "Maggie y Negan atrapados… y Maggie lo dejó colgando.",
  hookScene: "f",
  hookAt: w("f", "maggie"),
  hookSfx: "heartbeat",
  question: "¿Maggie hizo bien? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T11 · CAP 2",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
