import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Ballesta } from "../twd/weapons";
import { Linterna, Negro } from "../twd3/sets4";
import { Tunel, Vagon } from "../twd4/sets5";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c1.audio.json";

const T = tools(data, "w11c1");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("maggie10", "Maggie", 340, [{ t: 0, expr: "sadness" }]), C("aaron", "Aaron", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🍽️ *NO HAY COMIDA PARA TODOS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }, { t: w("b", "cuenta"), talk: 2.5 }]), C("gabriel", "Gabriel", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("b", "los"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "los") - 0.2} text="😠 *ATACARON SU COMUNIDAD*" />
        <Card t={t} t0={w("b", "los") - 0.2} t1={D("b") + 0.2} text="💀 *LOS SEGADORES*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("c", "ir"), pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ir") - 0.2} text="🧠 *MAGGIE TIENE UN PLAN*" />
        <Card t={t} t0={w("c", "ir") - 0.2} t1={D("c") + 0.2} text="🏚️ *UNA BASE LLENA DE COMIDA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Tunel t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("d", "oscuro"), look: 1 }])],
    sfx: [{ t: 0.2, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "oscuro") - 0.2} text="🚇 *HAY QUE CRUZAR UN TÚNEL*" />
        <Card t={t} t0={w("d", "oscuro") - 0.2} t1={D("d") + 0.2} text="🧟 *OSCURO Y LLENO DE MUERTOS*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Tunel t={t} />,
    chars: [C("maggie10", "Maggie", 200, [{ t: 0, expr: "focus" }, { t: w("e", "entran"), walk: 360, dur: 3 }], { holding: () => <Linterna /> }), C("negan9", "Negan", 400, [{ t: 0, expr: "neutral" }, { t: w("e", "entran"), walk: 560, dur: 3 }]), C("gabriel", "Gabriel", 600, [{ t: 0, expr: "focus" }, { t: w("e", "entran"), walk: 760, dur: 3 }]), C("elijah", "Elijah", 800, [{ t: 0, expr: "focus" }, { t: w("e", "entran"), walk: 960, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "entran") - 0.2} text="🔦 *ENTRAN AL TÚNEL*" />
        <Card t={t} t0={w("e", "entran") - 0.2} t1={D("e") + 0.2} text="🚶 *CON LINTERNAS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Tunel t={t} />,
    chars: [C("negan9", "Negan", 340, [{ t: 0, expr: "joy" }, { t: w("f", "hace"), talk: 2 }, { t: w("f", "hace"), pose: "shrug", dur: 1.6 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "maggie") - 0.2} text="😜 *NEGAN HACE CHISTES*" />
        <Card t={t} t0={w("f", "maggie") - 0.2} t1={D("f") + 0.2} text="😠 *MAGGIE LO ODIA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 260, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 400, dur: 3 }], { holding: () => <Ballesta /> }), C("rosita", "Rosita", 460, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 600, dur: 3 }]), C("carol9", "Carol", 660, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 800, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "carol") - 0.2} text="🌲 *MIENTRAS TANTO…*" />
        <Card t={t} t0={w("g", "carol") - 0.2} t1={D("g") + 0.2} text="🚶 *DARYL Y LOS SUYOS VAN POR EL BOSQUE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Tunel t={t} />,
    chars: [C("agatha", "Agatha", 400, [{ t: 0, expr: "surprise" }, { t: w("h", "pantalla"), rot: -90, dur: 0.4 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    sfx: [{ t: w("h", "aparecen"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "agatha") - 0.2} text="🧟 *¡APARECEN LOS MUERTOS!*" />
        <Card t={t} t0={w("h", "agatha") - 0.2} t1={D("h") + 0.2} text="⚫ *AGATHA CAE*" color={RED} />
        <Negro t={t} t0={w("h", "pantalla")} t1={D("h") + 0.3} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "surprise" }]), C("negan9", "Negan", 700, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "rodeados") - 0.2} text="🚃 *ATRAPADOS EN UN VAGÓN*" />
        <Card t={t} t0={w("i", "rodeados") - 0.2} t1={D("i") + 0.2} text="🧟 *RODEADOS DE MUERTOS*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("eugene", "Eugene", 240, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sit", dur: 99 }]), C("ezequiel", "Ezequiel", 460, [{ t: 0, expr: "sadness" }]), C("yumiko", "Yumiko", 680, [{ t: 0, expr: "focus" }]), C("princess", "Princess", 880, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "están") - 0.2} text="🚂 *LEJOS DE AHÍ…*" />
        <Card t={t} t0={w("j", "están") - 0.2} t1={D("j") + 0.2} text="⛓️ *EUGENE Y SU GRUPO, PRESOS*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("trooper", "", 340, [{ t: 0, expr: "neutral" }, { t: w("k", "interrogan"), talk: 2 }]), C("yumiko", "Yumiko", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "los") - 0.2} text="🤖 *SOLDADOS DE BLANCO*" />
        <Card t={t} t0={w("k", "los") - 0.2} t1={D("k") + 0.2} text="❓ *LOS INTERROGAN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("trooper", "", 360, [{ t: 0, expr: "neutral" }, { t: w("l", "les"), talk: 2.5 }]), C("princess", "Princess", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "cuántos") - 0.2} text="🗣️ «*¿DE DÓNDE VIENEN?*»" />
        <Card t={t} t0={w("l", "cuántos") - 0.2} t1={D("l") + 0.2} text="❓ «*¿CUÁNTOS SON?*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }, { t: w("m", "mira"), look: 1 }]), C("negan9", "Negan", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    sfx: [{ t: w("m", "uno"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "uno") - 0.2} text="👀 *MAGGIE MIRA A NEGAN*" />
        <Card t={t} t0={w("m", "uno") - 0.2} t1={D("m") + 0.2} text="⚠️ *UNO NO VA A SALIR*" color={RED} />
      </>
    ),
  },
};

export const w11c1: HorrorDef = {
  id: "w11c1",
  audio: T.audio,
  scenes,
  hook: "Se morían de hambre… y entraron a un túnel lleno de muertos.",
  hookScene: "d",
  hookAt: w("d", "túnel"),
  hookSfx: "heartbeat",
  question: "¿Entrarías al túnel? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T11 · CAP 1",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
