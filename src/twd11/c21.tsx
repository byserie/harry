import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Auto, BosqueNoche } from "../twd/sets3";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { Bebe } from "../twd3/sets4";
import { CampoPresos, Puesto } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c21.audio.json";

const T = tools(data, "w11c21");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampoPresos t={t} night />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "focus" }, { t: w("a", "escapan"), walk: 900, dur: 1.5, run: true }]), C("negan9", "Negan", 160, [{ t: 0, expr: "focus" }, { t: w("a", "escapan"), walk: 700, dur: 1.5, run: true }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏃 *LOS PRESOS ESCAPAN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("negan9", "Negan", 300, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 800, dur: 3, run: true }]), C("maggie10", "Maggie", 120, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 620, dur: 3, run: true }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "corren") - 0.2} text="💪 *NEGAN Y MAGGIE LIDERAN LA FUGA*" />
        <Card t={t} t0={w("b", "corren") - 0.2} t1={D("b") + 0.2} text="🌙 *CORREN DE NOCHE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("trooper", "", 300, [{ t: 0, expr: "anger" }], { holding: () => <Rifle /> }), C("trooper", "", 560, [{ t: 0, expr: "anger" }], { holding: () => <Rifle /> })],
    sfx: [{ t: w("c", "hay"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "hay") - 0.2} text="🛡️ *LOS SOLDADOS LOS PERSIGUEN*" />
        <Card t={t} t0={w("c", "hay") - 0.2} t1={D("c") + 0.2} text="💥 *HAY DISPAROS*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("gabriel", "Gabriel", 360, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 500, dur: 2 }]), C("aaron", "Aaron", 620, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 760, dur: 2 }]), C("earl", "Earl", 860, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 1000, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "ayudan") - 0.2} text="🤝 *GABRIEL Y AARON…*" />
        <Card t={t} t0={w("d", "ayudan") - 0.2} t1={D("d") + 0.2} text="💙 *AYUDAN A LOS MÁS DÉBILES*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "joy" }, { t: w("e", "sube"), pose: "wave", dur: 2 }])],
    fx: ({ t }) => <W><Auto x={860} y={1650} c="#5a6a5a" /></W>,
    sfx: [{ t: w("e", "aparece"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "los") - 0.2} text="🚚 *DARYL APARECE CON UN CAMIÓN*" />
        <Card t={t} t0={w("e", "los") - 0.2} t1={D("e") + 0.2} text="🙌 *LOS SUBE A TODOS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("f", "le"), talk: 3 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "en") - 0.2} text="📍 «*SÉ DÓNDE ESTÁN LOS CHICOS*»" />
        <Card t={t} t0={w("f", "en") - 0.2} t1={D("f") + 0.2} text="🏭 «*EN EL PUESTO 22*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "anger" }, { t: w("g", "tiene"), pose: "think", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "tiene") - 0.2} text="🫣 *LANCE SE ESCONDE*" />
        <Card t={t} t0={w("g", "tiene") - 0.2} t1={D("g") + 0.2} text="👑 *QUIERE SER EL JEFE*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("judith", "Judith", 360, [{ t: 0, expr: "focus" }]), C("rj", "RJ", 600, [{ t: 0, expr: "sadness" }]), C("hershelkid", "Hershel", 800, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "judith") - 0.2} text="🏭 *EN EL PUESTO 22…*" />
        <Card t={t} t0={w("h", "judith") - 0.2} t1={D("h") + 0.2} text="👧 *JUDITH CUIDA A LOS CHICOS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("judith", "Judith", 360, [{ t: 0, expr: "joy" }, { t: w("i", "le"), talk: 2.5 }]), C("rj", "RJ", 640, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "van") - 0.2} text="🗣️ *JUDITH A RJ:*" />
        <Card t={t} t0={w("i", "van") - 0.2} t1={D("i") + 0.2} text="💪 «*VAN A VENIR A BUSCARNOS*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("hershelkid", "Hershel", 540, [{ t: 0, expr: "sadness" }, { t: w("j", "abraza"), pose: "hold", dur: 99 }], { holding: () => <Bebe /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "hershel") - 0.2} text="😢 *COCO LLORA*" />
        <Card t={t} t0={w("j", "hershel") - 0.2} t1={D("j") + 0.2} text="🫂 *HERSHEL LA ABRAZA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("maggie10", "Maggie", 200, [{ t: 0, expr: "focus" }, { t: w("k", "llegan"), walk: 340, dur: 2 }]), C("negan9", "Negan", 400, [{ t: 0, expr: "focus" }, { t: w("k", "llegan"), walk: 540, dur: 2 }]), C("daryl9", "Daryl", 600, [{ t: 0, expr: "focus" }, { t: w("k", "llegan"), walk: 740, dur: 2 }], { holding: () => <Ballesta /> }), C("carol9", "Carol", 800, [{ t: 0, expr: "focus" }, { t: w("k", "llegan"), walk: 940, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "de") - 0.2} text="🚶 *LLEGAN AL PUESTO*" />
        <Card t={t} t0={w("k", "de") - 0.2} t1={D("k") + 0.2} text="🌙 *DE NOCHE*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("trooper", "", 400, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle /> }), C("trooper", "", 700, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "preparan") - 0.2} text="👀 *VEN A LOS GUARDIAS*" />
        <Card t={t} t0={w("l", "preparan") - 0.2} t1={D("l") + 0.2} text="⚔️ *PREPARAN EL ATAQUE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "anger" }, { t: w("m", "aprieta"), pose: "hold", dur: 3 }], { holding: () => <Pistola /> })],
    sfx: [{ t: w("m", "ahora"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ahora") - 0.2} text="🔫 *MAGGIE APRIETA SU ARMA*" />
        <Card t={t} t0={w("m", "ahora") - 0.2} t1={D("m") + 0.2} text="⚡ *AHORA O NUNCA*" color={RED} />
      </>
    ),
  },
};

export const w11c21: HorrorDef = {
  id: "w11c21",
  audio: T.audio,
  scenes,
  hook: "Rescataron a los presos… y fueron directo a buscar a los chicos.",
  hookScene: "b",
  hookAt: w("b", "fuga"),
  hookSfx: "heartbeat",
  question: "¿El plan va a funcionar? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 22 👆",
  part: "T11 · CAP 21",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
