import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Horda } from "../twd/sets2";
import { Ballesta, Cuchillo, Pistola } from "../twd/weapons";
import { Celdas, Negro } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Hilltop } from "../twd6/sets7";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c3.audio.json";

const T = tools(data, "w10c3");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("carol9", "Carol", 300, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("daryl9", "Daryl", 560, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🧟 *LOS MUERTOS ATACAN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("gabriel", "Gabriel", 300, [{ t: 0, expr: "surprise" }], { holding: () => <Pistola /> }), C("rosita", "Rosita", 560, [{ t: 0, expr: "focus" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.9} /></W>,
    sfx: [{ t: 0.2, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "nadie") - 0.2} text="📅 *TODOS LOS DÍAS*" />
        <Card t={t} t0={w("b", "nadie") - 0.2} t1={D("b") + 0.2} text="😵 *NADIE DUERME*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "sadness" }, { t: w("c", "ve"), pose: "think", dur: 2 }], { holding: () => <Cuchillo /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ve") - 0.2} text="😪 *CAROL NO DUERME*" />
        <Card t={t} t0={w("c", "ve") - 0.2} t1={D("c") + 0.2} text="🌀 *VE COSAS RARAS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("carol9", "Carol", 300, [{ t: 0, expr: "surprise" }, { t: w("d", "corre"), walk: 600, dur: 1.5, run: true }]), C("henry9", "Henry", 860, [{ t: 0, expr: "joy" }, hide(w("d", "pero"))], { facing: -1 })],
    sfx: [{ t: w("d", "pero"), s: "whoosh", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pero") - 0.2} text="👦 *VE A HENRY*" />
        <Card t={t} t0={w("d", "pero") - 0.2} t1={D("d") + 0.2} text="💨 *PERO NO ESTÁ*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("daryl9", "Daryl", 340, [{ t: 0, expr: "focus" }, { t: 0.2, talk: 2 }]), C("michonne", "Michonne", 700, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "para") - 0.2} text="🤔 *TODOS SOSPECHAN*" />
        <Card t={t} t0={w("e", "para") - 0.2} t1={D("e") + 0.2} text="🎭 *ALFA LOS QUIERE CANSAR*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "hold", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "le") - 0.2} text="🌾 *NEGAN EN EL CAMPO*" />
        <Card t={t} t0={w("f", "le") - 0.2} t1={D("f") + 0.2} text="🔓 *LO DEJARON SALIR*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("margo", "Margo", 320, [{ t: 0, expr: "anger" }, { t: w("g", "le"), talk: 2 }, { t: w("g", "le"), pose: "point", dur: 1.6 }]), C("lydia", "Lydia", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "le") - 0.2} text="😠 *MARGO ODIA A LYDIA*" />
        <Card t={t} t0={w("g", "le") - 0.2} t1={D("g") + 0.2} text="💬 «*ES TU CULPA*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("margo", "Margo", 300, [{ t: 0, expr: "anger" }]), C("lydia", "Lydia", 560, [{ t: 0, expr: "sadness" }, { t: w("h", "empujan"), rot: -12, dur: 0.4 }]), C("negan9", "Negan", 900, [{ t: 0, expr: "surprise" }, { t: w("h", "negan"), walk: 720, dur: 1 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "negan") - 0.2} text="👊 *EMPUJAN A LYDIA*" />
        <Card t={t} t0={w("h", "negan") - 0.2} t1={D("h") + 0.2} text="🧔 *NEGAN LA DEFIENDE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("negan9", "Negan", 400, [{ t: 0, expr: "anger" }]), C("margo", "Margo", 700, [{ t: 0, expr: "surprise" }, { t: w("i", "cae"), rot: -90, dur: 0.4 }], { facing: -1 })],
    sfx: [{ t: w("i", "pega"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "margo") - 0.2} text="😤 *NEGAN SE METE*" />
        <Card t={t} t0={w("i", "margo") - 0.2} t1={D("i") + 0.2} text="⚫ *MARGO CAE*" color={RED} />
        <Negro t={t} t0={w("i", "pantalla")} t1={D("i") + 0.3} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("gabriel", "Gabriel", 300, [{ t: 0, expr: "anger" }]), C("aaron", "Aaron", 540, [{ t: 0, expr: "anger" }, { t: w("j", "dicen"), pose: "point", dur: 1.6 }]), C("rosita", "Rosita", 780, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "dicen") - 0.2} text="😡 *TODOS FURIOSOS*" />
        <Card t={t} t0={w("j", "dicen") - 0.2} t1={D("j") + 0.2} text="🔪 «*ES UN ASESINO*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("lydia", "Lydia", 340, [{ t: 0, expr: "sadness" }, { t: w("k", "les"), talk: 2 }]), C("aaron", "Aaron", 720, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "pero") - 0.2} text="🙋 «*ÉL ME SALVÓ*»" />
        <Card t={t} t0={w("k", "pero") - 0.2} t1={D("k") + 0.2} text="🙉 *NADIE LA ESCUCHA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [C("negan9", "Negan", 380, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sit", dur: 99 }]), C("gabriel", "Gabriel", 760, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "gabriel") - 0.2} text="🔒 *NEGAN, ENCERRADO*" />
        <Card t={t} t0={w("l", "gabriel") - 0.2} t1={D("l") + 0.2} text="👁️ *GABRIEL LO VIGILA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "sadness" }, { t: w("m", "cierra"), expr: "sleep" }]), C("henry9", "Henry", 760, [{ t: 0, expr: "joy" }, hide(0), showAt(w("m", "ve"))], { facing: -1 })],
    sfx: [{ t: w("m", "ve"), s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ve") - 0.2} text="😴 *CAROL CIERRA LOS OJOS*" />
        <Card t={t} t0={w("m", "ve") - 0.2} t1={D("m") + 0.2} text="👦 *Y VE A HENRY*" />
      </>
    ),
  },
};

export const w10c3: HorrorDef = {
  id: "w10c3",
  audio: T.audio,
  scenes,
  hook: "Los muertos atacaron Alexandria… y no paraban nunca.",
  hookScene: "b",
  hookAt: w("b", "llegan"),
  hookSfx: "heartbeat",
  question: "¿Carol está perdiendo la cabeza? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T10 · CAP 3",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
