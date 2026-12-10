import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Bebe, Katana, Linterna, Negro } from "../twd3/sets4";
import { Alexandria, Hospital } from "../twd5/sets6";
import { Moto } from "../twd6/sets7";
import { Commonwealth } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c24.audio.json";

const T = tools(data, "w11c24");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "sadness" }]), C("ezequiel", "Ezequiel", 720, [{ t: 0, expr: "focus" }, { t: w("a", "opera"), pose: "hold", dur: 3 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏥 *EZEQUIEL OPERA A JUDITH*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("judith", "Judith", 360, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "sit", dur: 99 }]), C("daryl9", "Daryl", 700, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("b", "salva"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "daryl") - 0.2} text="💚 *¡JUDITH SE SALVA!*" />
        <Card t={t} t0={w("b", "daryl") - 0.2} t1={D("b") + 0.2} text="😮‍💨 *DARYL SUSPIRA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "surprise" }, { t: w("c", "quiere"), walk: 900, dur: 1.5 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "pero") - 0.2} text="🏃 *PAMELA QUIERE ESCAPAR*" />
        <Card t={t} t0={w("c", "pero") - 0.2} t1={D("c") + 0.2} text="👥 *PERO LA GENTE LA RODEA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "surprise" }, { t: w("d", "pantalla"), rot: -90, dur: 0.4 }])],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pamela") - 0.2} text="🧟 *PAMELA CAE…*" color={RED} />
        <Card t={t} t0={w("d", "pamela") - 0.2} t1={D("d") + 0.2} text="⚫ *ENTRE LOS MUERTOS*" />
        <Negro t={t} t0={w("d", "pantalla")} t1={D("d") + 0.3} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("daryl9", "Daryl", 200, [{ t: 0, expr: "focus" }, { t: w("e", "llevan"), walk: 400, dur: 3 }], { holding: () => <Linterna /> }), C("carol9", "Carol", 420, [{ t: 0, expr: "focus" }, { t: w("e", "llevan"), walk: 620, dur: 3 }]), C("maggie10", "Maggie", 640, [{ t: 0, expr: "focus" }, { t: w("e", "llevan"), walk: 840, dur: 3 }])],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "con") - 0.2} text="🔥 *LLEVAN LA MANADA AFUERA*" />
        <Card t={t} t0={w("e", "con") - 0.2} t1={D("e") + 0.2} text="🔥 *CON ANTORCHAS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("princess", "Princess", 300, [{ t: 0, expr: "joy" }, { t: w("f", "festeja"), pose: "cheer", dur: 2 }]), C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "joy" }, { t: w("f", "festeja"), pose: "cheer", dur: 2 }]), C("yumiko", "Yumiko", 780, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("f", "festeja"), s: "cheer", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "la", 1) - 0.2} text="🏙️ *¡LA COMMONWEALTH SE SALVA!*" />
        <Card t={t} t0={w("f", "la", 1) - 0.2} t1={D("f") + 0.2} text="🎉 *LA GENTE FESTEJA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "sadness" }, { t: w("g", "revela"), talk: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "no") - 0.2} text="😢 *ROSITA REVELA SU HERIDA*" />
        <Card t={t} t0={w("g", "no") - 0.2} t1={D("g") + 0.2} text="💔 «*NO ME QUEDA MUCHO*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("rosita", "Rosita", 360, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Bebe /> }), C("eugene", "Eugene", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "se") - 0.2} text="🫂 *SE DESPIDE DE COCO Y EUGENE*" />
        <Card t={t} t0={w("h", "se") - 0.2} t1={D("h") + 0.2} text="🕊️ *SE VA EN PAZ*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("judith", "Judith", 240, [{ t: 0, expr: "joy" }]), C("maggie10", "Maggie", 460, [{ t: 0, expr: "joy" }]), C("carol9", "Carol", 680, [{ t: 0, expr: "joy" }]), C("ezequiel", "Ezequiel", 880, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "la") - 0.2} text="⏩ *UN AÑO DESPUÉS*" />
        <Card t={t} t0={w("i", "la") - 0.2} t1={D("i") + 0.2} text="⚖️ *UN LUGAR JUSTO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "joy" }, { t: w("j", "quiere"), walk: 1300, dur: 3 }])],
    fx: ({ t }) => <W><Moto x={420} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "quiere") - 0.2} text="🏍️ *DARYL SE VA EN MOTO*" />
        <Card t={t} t0={w("j", "quiere") - 0.2} t1={D("j") + 0.2} text="🌍 *QUIERE VER QUÉ HAY MÁS ALLÁ*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "joy" }, { t: w("k", "le"), talk: 2 }, { t: w("k", "le"), pose: "wave", dur: 2 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "le") - 0.2} text="👋 *CAROL LO DESPIDE*" />
        <Card t={t} t0={w("k", "le") - 0.2} t1={D("k") + 0.2} text="💙 «*VOLVÉ PRONTO*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("rick5", "Rick", 360, [{ t: 0, expr: "joy" }, { t: w("l", "se"), look: 1 }]), C("michonne", "Michonne", 720, [{ t: 0, expr: "joy" }], { holding: () => <Katana />, facing: -1 })],
    sfx: [{ t: w("l", "rick"), s: "fanfare", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "rick") - 0.2} text="🌍 *Y LEJOS, MUY LEJOS…*" />
        <Card t={t} t0={w("l", "rick") - 0.2} t1={D("l") + 0.2} text="🤠 *¡RICK Y MICHONNE, VIVOS!*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("daryl9", "Daryl", 240, [{ t: 0, expr: "joy" }]), C("carol9", "Carol", 440, [{ t: 0, expr: "joy" }]), C("maggie10", "Maggie", 640, [{ t: 0, expr: "joy" }]), C("negan9", "Negan", 840, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("m", "pero"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "pero") - 0.2} text="🧟 *ASÍ TERMINA THE WALKING DEAD*" />
        <Card t={t} t0={w("m", "pero") - 0.2} t1={D("m") + 0.2} text="♾️ *PERO LA HISTORIA SIGUE*" />
      </>
    ),
  },
};

export const w11c24: HorrorDef = {
  id: "w11c24",
  audio: T.audio,
  scenes,
  hook: "El último capítulo de la serie… y un final que nadie esperaba.",
  hookScene: "l",
  hookAt: w("l", "rick"),
  hookSfx: "heartbeat",
  question: "¿Te gustó el final de la serie? SÍ o NO 👇",
  cta: "Sígueme para más resúmenes 👆",
  part: "T11 · CAP 24",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
