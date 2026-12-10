import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { BosqueNoche } from "../twd/sets3";
import { Hilltop } from "../twd6/sets7";
import { Meridian } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c5.audio.json";

const T = tools(data, "w11c5");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("aaron", "Aaron", 240, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 360, dur: 2 }]), C("carol9", "Carol", 440, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 560, dur: 2 }]), C("lydia", "Lydia", 640, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 760, dur: 2 }]), C("jerry", "Jerry", 840, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 960, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏰 *VAN AL VIEJO HILLTOP*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "sadness" }, { t: w("b", "solo"), look: 1 }])],
    fx: ({ t }) => <W><g opacity="0.5"><rect x="-460" y="0" width="2000" height="1920" fill="#3a3a3a" /></g></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "solo") - 0.2} text="🏚️ *HILLTOP EN RUINAS*" />
        <Card t={t} t0={w("b", "solo") - 0.2} t1={D("b") + 0.2} text="⚫ *SOLO QUEDA CENIZA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("segador", "", 360, [{ t: 0, expr: "anger" }, { t: w("c", "capturan"), rot: -20, dur: 0.4 }]), C("aaron", "Aaron", 720, [{ t: 0, expr: "anger" }, { t: w("c", "aaron"), talk: 2 }], { facing: -1 })],
    sfx: [{ t: w("c", "ataca"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "lo") - 0.2} text="💀 *UN SEGADOR LOS ATACA*" />
        <Card t={t} t0={w("c", "lo") - 0.2} t1={D("c") + 0.2} text="🪢 *LO CAPTURAN*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "focus" }, { t: w("d", "convence"), talk: 2 }]), C("segador", "", 720, [{ t: 0, expr: "sadness" }, { t: w("d", "se"), talk: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "se") - 0.2} text="🗣️ *CAROL LO HACE HABLAR*" />
        <Card t={t} t0={w("d", "se") - 0.2} t1={D("d") + 0.2} text="🏰 *UNA BASE: MERIDIAN*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "anger" }]), C("segador", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "lo") - 0.2} text="🪢 *DARYL, CAPTURADO*" color={RED} />
        <Card t={t} t0={w("e", "lo") - 0.2} t1={D("e") + 0.2} text="🏰 *LO LLEVAN A MERIDIAN*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("pope", "Pope", 540, [{ t: 0, expr: "anger" }, { t: w("f", "es"), pose: "armsUp", dur: 2 }])],
    sfx: [{ t: w("f", "es"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "es") - 0.2} text="👑 *POPE, EL JEFE*" />
        <Card t={t} t0={w("f", "es") - 0.2} t1={D("f") + 0.2} text="😈 *LOCO Y VIOLENTO*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "surprise" }, { t: w("g", "ve"), look: 1 }]), C("leah", "Leah", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "daryl", 1) - 0.2} text="👀 *DARYL VE A UNA MUJER*" />
        <Card t={t} t0={w("g", "daryl", 1) - 0.2} t1={D("g") + 0.2} text="💔 *¡ES LEAH! LA CONOCE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "sit", dur: 99 }]), C("leah", "Leah", 640, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "sit", dur: 99 }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "crickets", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "fue") - 0.2} text="🌲 *VIVIERON JUNTOS EN EL BOSQUE*" />
        <Card t={t} t0={w("h", "fue") - 0.2} t1={D("h") + 0.2} text="❤️ *FUE SU PAREJA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("leah", "Leah", 360, [{ t: 0, expr: "surprise" }, { t: w("i", "le"), talk: 1.5 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "focus" }, { t: w("i", "daryl"), talk: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "daryl") - 0.2} text="❓ «*¿QUÉ HACÉS ACÁ?*»" />
        <Card t={t} t0={w("i", "daryl") - 0.2} t1={D("i") + 0.2} text="🤥 *DARYL LE MIENTE A POPE*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("pope", "Pope", 360, [{ t: 0, expr: "anger" }, { t: w("j", "le"), talk: 2.5 }, { t: w("j", "le"), pose: "point", dur: 1.6 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "si") - 0.2} text="🧪 *POPE LO PONE A PRUEBA*" />
        <Card t={t} t0={w("j", "si") - 0.2} t1={D("j") + 0.2} text="🔥 «*SI NOS TRAICIONÁS…*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("aaron", "Aaron", 360, [{ t: 0, expr: "sadness" }, { t: w("k", "perdona"), pose: "hold", dur: 2 }]), C("segador", "", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "le") - 0.2} text="😮‍💨 *AARON SE CALMA*" />
        <Card t={t} t0={w("k", "le") - 0.2} t1={D("k") + 0.2} text="🕊️ *LE PERDONA LA VIDA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "joy" }, { t: w("l", "le"), talk: 2.5 }]), C("lydia", "Lydia", 700, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "no") - 0.2} text="🗣️ *CAROL A LYDIA:*" />
        <Card t={t} t0={w("l", "no") - 0.2} t1={D("l") + 0.2} text="💭 «*NO TODOS LOS MALOS SON MALOS*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("m", "mira"), look: 1 }]), C("leah", "Leah", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "no") - 0.2} text="👀 *DARYL MIRA A LEAH*" />
        <Card t={t} t0={w("m", "no") - 0.2} t1={D("m") + 0.2} text="❓ *¿PUEDE CONFIAR EN ELLA?*" color={RED} />
      </>
    ),
  },
};

export const w11c5: HorrorDef = {
  id: "w11c5",
  audio: T.audio,
  scenes,
  hook: "Daryl cayó en manos de los Segadores… y encontró a alguien de su pasado.",
  hookScene: "g",
  hookAt: w("g", "leah"),
  hookSfx: "heartbeat",
  question: "¿Leah es buena o mala? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T11 · CAP 5",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
