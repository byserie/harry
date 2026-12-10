import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { BosqueNoche } from "../twd/sets3";
import { Negro } from "../twd3/sets4";
import { Meridian } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c7.audio.json";

const T = tools(data, "w11c7");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("a", "prepara"), pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚔️ *MAGGIE PREPARA EL ATAQUE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("maggie10", "Maggie", 200, [{ t: 0, expr: "focus" }, { t: w("b", "acercan"), walk: 360, dur: 3 }]), C("gabriel", "Gabriel", 400, [{ t: 0, expr: "focus" }, { t: w("b", "acercan"), walk: 560, dur: 3 }]), C("elijah", "Elijah", 600, [{ t: 0, expr: "focus" }, { t: w("b", "acercan"), walk: 760, dur: 3 }]), C("negan9", "Negan", 800, [{ t: 0, expr: "neutral" }, { t: w("b", "acercan"), walk: 960, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "acercan") - 0.2} text="🌙 *DE NOCHE*" />
        <Card t={t} t0={w("b", "acercan") - 0.2} t1={D("b") + 0.2} text="🏰 *SE ACERCAN A LA BASE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "joy" }, { t: w("c", "dice"), talk: 2 }, { t: w("c", "dice"), pose: "shrug", dur: 1.6 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "maggie") - 0.2} text="🧔 *NEGAN VOLVIÓ*" />
        <Card t={t} t0={w("c", "maggie") - 0.2} t1={D("c") + 0.2} text="🤨 *MAGGIE NO LE CREE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("pope", "Pope", 360, [{ t: 0, expr: "anger" }, { t: w("d", "castiga"), pose: "point", dur: 1.6 }]), C("segador", "", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "castiga") - 0.2} text="🏰 *EN MERIDIAN…*" />
        <Card t={t} t0={w("d", "castiga") - 0.2} t1={D("d") + 0.2} text="😠 *POPE CASTIGA A UN SEGADOR*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Meridian t={t} fire={1} />,
    chars: [C("pope", "Pope", 340, [{ t: 0, expr: "anger" }]), C("daryl9", "Daryl", 760, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("e", "empuja"), s: "fire", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "daryl") - 0.2} text="🔥 *LO EMPUJA AL FUEGO*" color={RED} />
        <Card t={t} t0={w("e", "daryl") - 0.2} t1={D("e") + 0.2} text="😨 *DARYL, HORRORIZADO*" />
        <Negro t={t} t0={w("e", "pantalla")} t1={D("e") + 0.3} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("pope", "Pope", 540, [{ t: 0, expr: "anger" }, { t: w("f", "les"), talk: 2.5 }, { t: w("f", "les"), pose: "armsUp", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "así") - 0.2} text="📢 *POPE LES DICE:*" />
        <Card t={t} t0={w("f", "así") - 0.2} t1={D("f") + 0.2} text="😈 «*ASÍ TERMINAN LOS DÉBILES*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("g", "le"), talk: 2.5 }]), C("leah", "Leah", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "tenemos") - 0.2} text="🗣️ «*POPE ESTÁ LOCO*»" />
        <Card t={t} t0={w("g", "tenemos") - 0.2} t1={D("g") + 0.2} text="🏃 «*TENEMOS QUE IRNOS*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("leah", "Leah", 540, [{ t: 0, expr: "sadness" }, { t: w("h", "duda"), pose: "think", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "los") - 0.2} text="🤔 *LEAH DUDA*" />
        <Card t={t} t0={w("h", "los") - 0.2} t1={D("h") + 0.2} text="👪 *SON SU FAMILIA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("i", "ve"), look: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "prepara") - 0.2} text="💡 *MAGGIE VE LAS LUCES*" />
        <Card t={t} t0={w("i", "prepara") - 0.2} t1={D("i") + 0.2} text="⚔️ *PREPARA A SU GRUPO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("gabriel", "Gabriel", 360, [{ t: 0, expr: "focus" }, { t: w("j", "le"), talk: 2 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "esta") - 0.2} text="🗣️ *GABRIEL LE DICE:*" />
        <Card t={t} t0={w("j", "esta") - 0.2} t1={D("j") + 0.2} text="🚫 «*NO HAY VUELTA ATRÁS*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "focus" }, { t: w("k", "yo"), pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "yo") - 0.2} text="🧔 *NEGAN DICE:*" />
        <Card t={t} t0={w("k", "yo") - 0.2} t1={D("k") + 0.2} text="💪 «*YO VOY PRIMERO*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("l", "abre"), walk: 700, dur: 1 }])],
    sfx: [{ t: w("l", "abre"), s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "para") - 0.2} text="🚪 *DARYL ABRE UNA PUERTA*" />
        <Card t={t} t0={w("l", "para") - 0.2} t1={D("l") + 0.2} text="🤫 *PARA QUE ENTRE MAGGIE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("pope", "Pope", 540, [{ t: 0, expr: "joy" }, { t: w("m", "ve"), look: 1 }])],
    sfx: [{ t: w("m", "y"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="👀 *POPE VE A DARYL*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="😏 *YA SABE TODO*" color={RED} />
      </>
    ),
  },
};

export const w11c7: HorrorDef = {
  id: "w11c7",
  audio: T.audio,
  scenes,
  hook: "Pope quemó a su propio Segador… y Daryl tuvo que elegir.",
  hookScene: "e",
  hookAt: w("e", "fuego"),
  hookSfx: "heartbeat",
  question: "¿Daryl tiene que traicionar a Pope? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T11 · CAP 7",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
