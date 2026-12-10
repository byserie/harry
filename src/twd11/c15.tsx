import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Rifle } from "../twd/weapons";
import { Commonwealth, Oficina } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c15.audio.json";

const T = tools(data, "w11c15");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("max", "Max", 360, [{ t: 0, expr: "surprise" }]), C("eugene", "Eugene", 700, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😬 *LA COMMONWEALTH, NERVIOSA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("woodbury1", "", 300, [{ t: 0, expr: "anger" }, { t: w("b", "pide"), pose: "armsUp", dur: 2 }]), C("woodbury2", "", 560, [{ t: 0, expr: "anger" }, { t: w("b", "pide"), pose: "armsUp", dur: 2 }]), C("chico", "", 800, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "quieren") - 0.2} text="📢 *LA GENTE PIDE JUSTICIA*" />
        <Card t={t} t0={w("b", "quieren") - 0.2} t1={D("b") + 0.2} text="⚖️ *QUIEREN CASTIGO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "anger" }, { t: w("c", "dice"), talk: 2 }, { t: w("c", "dice"), pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "dice") - 0.2} text="🛡️ *PAMELA PROTEGE A SU HIJO*" />
        <Card t={t} t0={w("c", "dice") - 0.2} t1={D("c") + 0.2} text="🙅 «*TODO ES MENTIRA*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "focus" }, { t: w("d", "sospecha"), pose: "think", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "sospecha") - 0.2} text="🔎 *LANCE BUSCA CULPABLES*" />
        <Card t={t} t0={w("d", "sospecha") - 0.2} t1={D("d") + 0.2} text="🤓 *SOSPECHA DE EUGENE*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("max", "Max", 360, [{ t: 0, expr: "sadness" }]), C("eugene", "Eugene", 700, [{ t: 0, expr: "joy" }, { t: w("e", "eugene"), talk: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "eugene") - 0.2} text="😰 *MAX TIENE MIEDO*" />
        <Card t={t} t0={w("e", "eugene") - 0.2} t1={D("e") + 0.2} text="🫂 «*YO TE CUIDO*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("yumiko", "Yumiko", 360, [{ t: 0, expr: "focus" }]), C("pamela", "Pamela", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "ve") - 0.2} text="💼 *YUMIKO TRABAJA CON PAMELA*" />
        <Card t={t} t0={w("f", "ve") - 0.2} t1={D("f") + 0.2} text="🧠 *VE CÓMO PIENSA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("yumiko", "Yumiko", 360, [{ t: 0, expr: "sadness" }, { t: w("g", "le"), talk: 2 }]), C("tomi", "Tomi", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "esta") - 0.2} text="🗣️ *YUMIKO A TOMI:*" />
        <Card t={t} t0={w("g", "esta") - 0.2} t1={D("g") + 0.2} text="⚠️ «*NO ES GENTE BUENA*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "joy" }, { t: w("h", "hace"), pose: "hold", dur: 2 }]), C("lance", "Lance", 720, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "para") - 0.2} text="🎁 *CAROL LE HACE UN FAVOR A LANCE*" />
        <Card t={t} t0={w("h", "para") - 0.2} t1={D("h") + 0.2} text="🎲 *PARA GANAR SU CONFIANZA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "hold", dur: 3 }], { holding: () => <Rifle /> }), C("rosita", "Rosita", 640, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "llevar") - 0.2} text="📦 *ÓRDENES EXTRAÑAS*" />
        <Card t={t} t0={w("i", "llevar") - 0.2} t1={D("i") + 0.2} text="🔫 *LLEVAR ARMAS A UN LUGAR SECRETO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("rosita", "Rosita", 360, [{ t: 0, expr: "focus" }, { t: w("j", "le"), talk: 2 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "esto") - 0.2} text="🗣️ *ROSITA A DARYL:*" />
        <Card t={t} t0={w("j", "esto") - 0.2} t1={D("j") + 0.2} text="👃 «*ESTO HUELE MAL*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("mercer", "Mercer", 540, [{ t: 0, expr: "focus" }, { t: w("k", "duda"), pose: "think", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "debe") - 0.2} text="🤔 *MERCER DUDA*" />
        <Card t={t} t0={w("k", "debe") - 0.2} t1={D("k") + 0.2} text="❓ *¿PAMELA O SU GENTE?*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("sebastian", "Sebastian", 540, [{ t: 0, expr: "joy" }, { t: w("l", "sale"), walk: 700, dur: 2 }, { t: w("l", "burla"), pose: "shrug", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "se") - 0.2} text="🚶 *SEBASTIAN SALE COMO SI NADA*" />
        <Card t={t} t0={w("l", "se") - 0.2} t1={D("l") + 0.2} text="😏 *SE BURLA DE TODOS*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "focus" }, { t: w("m", "mira"), look: 1 }])],
    sfx: [{ t: w("m", "algo"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "algo") - 0.2} text="👀 *EUGENE LO MIRA*" />
        <Card t={t} t0={w("m", "algo") - 0.2} t1={D("m") + 0.2} text="⚠️ *ALGO VA A PASAR*" color={RED} />
      </>
    ),
  },
};

export const w11c15: HorrorDef = {
  id: "w11c15",
  audio: T.audio,
  scenes,
  hook: "Pamela se enfureció… y la ciudad empezó a romperse.",
  hookScene: "h",
  hookAt: w("h", "favor"),
  hookSfx: "heartbeat",
  question: "¿La Commonwealth va a caer? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 16 👆",
  part: "T11 · CAP 15",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
