import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Radio } from "../twd/sets";
import { Bosque, Horda } from "../twd/sets2";
import { Iglesia } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { Commonwealth, Meridian } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c9.audio.json";

const T = tools(data, "w11c9");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Iglesia t={t} />,
    chars: [C("leah", "Leah", 360, [{ t: 0, expr: "anger" }]), C("segador", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⛪ *LOS SEGADORES EN UNA IGLESIA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Iglesia t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "focus" }, { t: w("b", "rodea"), pose: "point", dur: 1.6 }], { holding: () => <Pistola /> }), C("gabriel", "Gabriel", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "quiere") - 0.2} text="⛪ *MAGGIE RODEA LA IGLESIA*" />
        <Card t={t} t0={w("b", "quiere") - 0.2} t1={D("b") + 0.2} text="🏁 *QUIERE TERMINAR ESTO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Radio t={t} />,
    chars: [C("leah", "Leah", 540, [{ t: 0, expr: "anger" }, { t: w("c", "le"), talk: 2.5 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "vos") - 0.2} text="📻 *LEAH LE HABLA A DARYL*" />
        <Card t={t} t0={w("c", "vos") - 0.2} t1={D("c") + 0.2} text="💔 «*VOS ME TRAICIONASTE*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Iglesia t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("d", "usa"), pose: "point", dur: 2 }])],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "para") - 0.2} text="🧟 *MAGGIE USA A LOS MUERTOS…*" />
        <Card t={t} t0={w("d", "para") - 0.2} t1={D("d") + 0.2} text="⛪ *PARA ATACAR LA IGLESIA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Iglesia t={t} />,
    chars: [C("segador", "", 360, [{ t: 0, expr: "surprise" }, { t: w("e", "salen"), walk: 500, dur: 1 }]), C("maggie10", "Maggie", 760, [{ t: 0, expr: "anger" }], { holding: () => <Pistola />, facing: -1 })],
    sfx: [{ t: w("e", "pelean"), s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "maggie") - 0.2} text="🚪 *LOS SEGADORES SALEN*" />
        <Card t={t} t0={w("e", "maggie") - 0.2} t1={D("e") + 0.2} text="⚔️ *PELEAN*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("leah", "Leah", 540, [{ t: 0, expr: "focus" }, { t: w("f", "escapa"), walk: 1300, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "por") - 0.2} text="🏃 *LEAH ESCAPA OTRA VEZ*" />
        <Card t={t} t0={w("f", "por") - 0.2} t1={D("f") + 0.2} text="🌲 *POR UN CAMINO ESCONDIDO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Iglesia t={t} />,
    chars: [C("gabriel", "Gabriel", 540, [{ t: 0, expr: "sadness" }, { t: w("g", "sigue"), pose: "hold", dur: 3 }], { holding: () => <Rifle /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pero") - 0.2} text="🤕 *GABRIEL SE LASTIMA*" />
        <Card t={t} t0={w("g", "pero") - 0.2} t1={D("g") + 0.2} text="💪 *PERO SIGUE PELEANDO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "surprise" }]), C("max", "Max", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    sfx: [{ t: w("h", "su"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "su") - 0.2} text="😮 *EUGENE DESCUBRE LA VERDAD*" />
        <Card t={t} t0={w("h", "su") - 0.2} t1={D("h") + 0.2} text="🎭 *SU NOMBRE REAL ES MAX*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("max", "Max", 360, [{ t: 0, expr: "sadness" }, { t: w("i", "le"), talk: 2.5 }]), C("eugene", "Eugene", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pero") - 0.2} text="📻 «*HABLÉ CON VOS POR RADIO…*»" />
        <Card t={t} t0={w("i", "pero") - 0.2} t1={D("i") + 0.2} text="🎭 «*PERO ME HICE PASAR POR OTRA*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "anger" }]), C("max", "Max", 720, [{ t: 0, expr: "sadness" }, { t: w("j", "max"), talk: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "lo") - 0.2} text="😠 *EUGENE SE ENOJA*" />
        <Card t={t} t0={w("j", "lo") - 0.2} t1={D("j") + 0.2} text="💖 «*LO QUE TE DIJE ERA REAL*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "joy" }, { t: w("k", "ganan"), pose: "cheer", dur: 2 }]), C("daryl9", "Daryl", 700, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("k", "ganan"), s: "cheer", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "meridian") - 0.2} text="🏆 *¡GANAN!*" />
        <Card t={t} t0={w("k", "meridian") - 0.2} t1={D("k") + 0.2} text="🏰 *MERIDIAN ES DE ELLOS*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("maggie10", "Maggie", 300, [{ t: 0, expr: "joy" }, { t: w("l", "volver"), walk: 500, dur: 3 }]), C("gabriel", "Gabriel", 500, [{ t: 0, expr: "joy" }, { t: w("l", "volver"), walk: 700, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "llevan") - 0.2} text="🏠 *HAY QUE VOLVER*" />
        <Card t={t} t0={w("l", "llevan") - 0.2} t1={D("l") + 0.2} text="🥫 *LLEVAN COMIDA A ALEXANDRIA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("m", "mira"), look: 1 }])],
    sfx: [{ t: 0.2, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "la") - 0.2} text="👀 *MAGGIE MIRA EL HORIZONTE*" />
        <Card t={t} t0={w("m", "la") - 0.2} t1={D("m") + 0.2} text="🏙️ *LA COMMONWEALTH LOS ESPERA*" />
      </>
    ),
  },
};

export const w11c9: HorrorDef = {
  id: "w11c9",
  audio: T.audio,
  scenes,
  hook: "La última batalla contra los Segadores… en una iglesia.",
  hookScene: "a",
  hookAt: w("a", "iglesia"),
  hookSfx: "heartbeat",
  question: "¿Maggie es la mejor líder? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T11 · CAP 9",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
