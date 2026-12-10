import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Bate, Hacha } from "../twd/weapons";
import { CampoPresos } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c19.audio.json";

const T = tools(data, "w11c19");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampoPresos t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "surprise" }, { t: w("a", "ve"), look: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="👀 *NEGAN VE ALGO RARO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CampoPresos t={t} />,
    chars: [C("zombi1", "", 360, [{ t: 0, expr: "neutral" }, { t: w("b", "abre"), pose: "hold", dur: 2 }]), C("zombi2", "", 720, [{ t: 0, expr: "neutral" }, { t: w("b", "trepa"), pose: "pointUp", dur: 2 }], { facing: -1 })],
    sfx: [{ t: w("b", "abre"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "otro") - 0.2} text="🚪 *UN MUERTO ABRE UNA PUERTA*" />
        <Card t={t} t0={w("b", "otro") - 0.2} t1={D("b") + 0.2} text="🧗 *OTRO TREPA UNA PARED*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CampoPresos t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "surprise" }, { t: w("c", "le"), talk: 2.5 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "los") - 0.2} text="🗣️ *NEGAN A MAGGIE:*" />
        <Card t={t} t0={w("c", "los") - 0.2} t1={D("c") + 0.2} text="🧟 «*LOS MUERTOS ESTÁN CAMBIANDO*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CampoPresos t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "surprise" }, { t: w("d", "hasta"), expr: "surprise" }]), C("zombi3", "", 760, [{ t: 0, expr: "neutral" }], { holding: () => <Bate />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "hasta") - 0.2} text="🙄 *MAGGIE NO LE CREE…*" />
        <Card t={t} t0={w("d", "hasta") - 0.2} t1={D("d") + 0.2} text="😳 *HASTA QUE VE UNO CON UN PALO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CampoPresos t={t} night />,
    chars: [C("maggie10", "Maggie", 300, [{ t: 0, expr: "focus" }]), C("negan9", "Negan", 540, [{ t: 0, expr: "focus" }]), C("gabriel", "Gabriel", 780, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "escapar") - 0.2} text="🤫 *TIENEN UN PLAN*" />
        <Card t={t} t0={w("e", "escapar") - 0.2} t1={D("e") + 0.2} text="🌙 *ESCAPAR DE NOCHE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CampoPresos t={t} night />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Hacha /> }), C("maggie10", "Maggie", 640, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 99 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "detrás") - 0.2} text="⛏️ *CAVAN UN POZO*" />
        <Card t={t} t0={w("f", "detrás") - 0.2} t1={D("f") + 0.2} text="⛺ *DETRÁS DE UNA CARPA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 500, dur: 2 }]), C("daryl9", "Daryl", 160, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 300, dur: 2 }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "buscan") - 0.2} text="🌲 *MIENTRAS TANTO…*" />
        <Card t={t} t0={w("g", "buscan") - 0.2} t1={D("g") + 0.2} text="🔎 *CAROL Y DARYL BUSCAN A LOS CHICOS*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("h", "encuentran"), pose: "point", dur: 2 }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "de") - 0.2} text="👣 *ENCUENTRAN PISTAS*" />
        <Card t={t} t0={w("h", "de") - 0.2} t1={D("h") + 0.2} text="🛡️ *DE LOS SOLDADOS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CampoPresos t={t} night />,
    chars: [C("annie", "Annie", 360, [{ t: 0, expr: "focus" }, { t: w("i", "pasa"), talk: 2 }]), C("negan9", "Negan", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le") - 0.2} text="🫣 *ANNIE SE ESCONDE*" />
        <Card t={t} t0={w("i", "le") - 0.2} t1={D("i") + 0.2} text="📝 *LE PASA DATOS A NEGAN*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CampoPresos t={t} night />,
    chars: [C("trooper", "", 360, [{ t: 0, expr: "anger" }, { t: w("j", "descubre"), pose: "point", dur: 1.6 }]), C("lance", "Lance", 820, [{ t: 0, expr: "anger" }, { t: w("j", "lance"), walk: 640, dur: 1 }], { facing: -1 })],
    sfx: [{ t: w("j", "descubre"), s: "siren", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "lance") - 0.2} text="🚨 *UN SOLDADO LOS DESCUBRE*" />
        <Card t={t} t0={w("j", "lance") - 0.2} t1={D("j") + 0.2} text="😠 *APARECE LANCE*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CampoPresos t={t} night />,
    chars: [C("lance", "Lance", 360, [{ t: 0, expr: "anger" }, { t: w("k", "le"), talk: 2.5 }, { t: w("k", "le"), pose: "point", dur: 1.6 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "si") - 0.2} text="🗣️ *LANCE A MAGGIE:*" />
        <Card t={t} t0={w("k", "si") - 0.2} t1={D("k") + 0.2} text="⚠️ «*SI ESCAPAN, LOS CHICOS PAGAN*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CampoPresos t={t} night />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "anger" }, { t: w("l", "aprieta"), pose: "crossed", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "no") - 0.2} text="✊ *MAGGIE APRIETA LOS PUÑOS*" />
        <Card t={t} t0={w("l", "no") - 0.2} t1={D("l") + 0.2} text="😣 *NO PUEDE HACER NADA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CampoPresos t={t} night />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "focus" }, { t: w("m", "le"), talk: 3 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    sfx: [{ t: w("m", "vamos"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "vamos") - 0.2} text="🗣️ *NEGAN LE DICE:*" />
        <Card t={t} t0={w("m", "vamos") - 0.2} t1={D("m") + 0.2} text="🤝 «*VAMOS A SALIR, TE LO PROMETO*»" />
      </>
    ),
  },
};

export const w11c19: HorrorDef = {
  id: "w11c19",
  audio: T.audio,
  scenes,
  hook: "Los muertos aprendieron cosas nuevas… y Negan lo vio primero.",
  hookScene: "b",
  hookAt: w("b", "abre"),
  hookSfx: "heartbeat",
  question: "¿Los muertos están evolucionando? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 20 👆",
  part: "T11 · CAP 19",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
