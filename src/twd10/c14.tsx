import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Ballesta } from "../twd/weapons";
import { CampSusu, Mascara } from "../twd9/sets10";
import { Torre } from "./sets11";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c14.audio.json";

const T = tools(data, "w10c14");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "anger" }, { t: w("a", "junta"), pose: "armsUp", dur: 2 }])],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😡 *BETA JUNTA A TODOS*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "sadness" }, { t: w("b", "la"), talk: 2.5 }], { holding: () => <Mascara /> })],
    sfx: [{ t: 0.2, s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "la") - 0.2} text="🎭 *CON LA MÁSCARA DE ALFA*" />
        <Card t={t} t0={w("b", "la") - 0.2} t1={D("b") + 0.2} text="🗣️ *LE HABLA COMO SI VIVIERA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "anger" }, { t: w("c", "les"), talk: 2 }, { t: w("c", "les"), pose: "point", dur: 1.6 }])],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "vamos") - 0.2} text="📢 *BETA LES DICE:*" />
        <Card t={t} t0={w("c", "vamos") - 0.2} t1={D("c") + 0.2} text="⚔️ «*TERMINEMOS LO QUE EMPEZÓ*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("aaron", "Aaron", 260, [{ t: 0, expr: "focus" }]), C("gabriel", "Gabriel", 500, [{ t: 0, expr: "sadness" }]), C("rosita", "Rosita", 740, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "se") - 0.2} text="🏃 *MIENTRAS TANTO…*" />
        <Card t={t} t0={w("d", "se") - 0.2} t1={D("d") + 0.2} text="🏥 *SE ESCONDEN EN UNA TORRE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("earl", "Earl", 300, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sit", dur: 99 }]), C("alden", "Alden", 560, [{ t: 0, expr: "sadness" }]), C("kelly", "Kelly", 800, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "sin") - 0.2} text="😓 *CANSADOS Y HERIDOS*" />
        <Card t={t} t0={w("e", "sin") - 0.2} t1={D("e") + 0.2} text="🍽️ *SIN COMIDA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("carol9", "Carol", 340, [{ t: 0, expr: "focus" }, { t: w("f", "necesitan"), pose: "point", dur: 1.6 }]), C("daryl9", "Daryl", 700, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "necesitan") - 0.2} text="🧠 *CAROL Y DARYL PLANEAN*" />
        <Card t={t} t0={w("f", "necesitan") - 0.2} t1={D("f") + 0.2} text="🧟 *ALEJAR LA MANADA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("lydia", "Lydia", 360, [{ t: 0, expr: "focus" }, { t: w("g", "les"), talk: 2.5 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "puedo") - 0.2} text="🙋 *LYDIA LOS CONOCE*" />
        <Card t={t} t0={w("g", "puedo") - 0.2} t1={D("g") + 0.2} text="🧭 «*PUEDO GUIARLOS*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("eugene", "Eugene", 200, [{ t: 0, expr: "joy" }, { t: 0.2, walk: 340, dur: 3 }]), C("ezequiel", "Ezequiel", 400, [{ t: 0, expr: "joy" }, { t: 0.2, walk: 540, dur: 3 }]), C("yumiko", "Yumiko", 600, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 740, dur: 3 }]), C("princess", "Princess", 800, [{ t: 0, expr: "joy" }, { t: 0.2, walk: 940, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "para") - 0.2} text="🚶 *EUGENE Y SU GRUPO VIAJAN*" />
        <Card t={t} t0={w("h", "para") - 0.2} t1={D("h") + 0.2} text="📻 *A BUSCAR A STEPHANIE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("princess", "Princess", 360, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 3 }, { t: 0.2, pose: "wave", dur: 1.6 }]), C("yumiko", "Yumiko", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pero") - 0.2} text="💜 *PRINCESS, HABLA MUCHO*" />
        <Card t={t} t0={w("i", "pero") - 0.2} t1={D("i") + 0.2} text="😊 *PERO ES BUENA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("negan9", "Negan", 300, [{ t: 0, expr: "joy" }, { t: 0.2, walk: 420, dur: 1.5 }]), C("daryl9", "Daryl", 660, [{ t: 0, expr: "anger" }]), C("carol9", "Carol", 860, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "nadie") - 0.2} text="🚶 *NEGAN LLEGA*" />
        <Card t={t} t0={w("j", "nadie") - 0.2} t1={D("j") + 0.2} text="🤨 *NADIE CONFÍA EN ÉL*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "focus" }, { t: w("k", "les"), talk: 2.5 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "y") - 0.2} text="🗣️ «*MATÉ A ALFA*»" />
        <Card t={t} t0={w("k", "y") - 0.2} t1={D("k") + 0.2} text="🎒 *LES MUESTRA LA VERDAD*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("daryl9", "Daryl", 340, [{ t: 0, expr: "anger" }, { t: w("l", "le"), talk: 2 }, { t: w("l", "le"), pose: "point", dur: 1.6 }], { holding: () => <Ballesta /> }), C("negan9", "Negan", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "te") - 0.2} text="😠 *DARYL LO ADVIERTE*" />
        <Card t={t} t0={w("l", "te") - 0.2} t1={D("l") + 0.2} text="⚠️ «*SI TRAICIONÁS, TE MATO*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "anger" }, { t: 0.2, walk: 640, dur: 3 }])],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    sfx: [{ t: w("m", "la"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "la") - 0.2} text="🧟 *BETA Y LA MANADA SE ACERCAN*" />
        <Card t={t} t0={w("m", "la") - 0.2} t1={D("m") + 0.2} text="⚔️ *EMPIEZA LA BATALLA FINAL*" color={RED} />
      </>
    ),
  },
};

export const w10c14: HorrorDef = {
  id: "w10c14",
  audio: T.audio,
  scenes,
  hook: "Beta quería vengar a Alfa… y juntó la manada más grande.",
  hookScene: "b",
  hookAt: w("b", "cabeza"),
  hookSfx: "heartbeat",
  question: "¿Beta da más miedo que Alfa? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T10 · CAP 14",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
