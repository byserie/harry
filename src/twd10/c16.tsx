import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Cuchillo, Rifle } from "../twd/weapons";
import { Negro } from "../twd3/sets4";
import { CampSusu } from "../twd9/sets10";
import { Parlantes, Torre } from "./sets11";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c16.audio.json";

const T = tools(data, "w10c16");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 340, [{ t: 0, expr: "anger" }], { holding: () => <Cuchillo /> }), C("beta", "Beta", 720, [{ t: 0, expr: "anger" }], { holding: () => <Cuchillo />, facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚔️ *DARYL VS BETA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("beta", "Beta", 700, [{ t: 0, expr: "anger" }, { t: w("b", "pero"), walk: 620, dur: 0.5 }], { holding: () => <Cuchillo />, facing: -1 }), C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("b", "pero"), walk: 440, dur: 0.4 }], { holding: () => <Cuchillo /> })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    sfx: [{ t: w("b", "pero"), s: "hit", v: 0.6 }],
    shake: [[w("b", "pero"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "pero") - 0.2} text="💪 *BETA ES MÁS GRANDE*" />
        <Card t={t} t0={w("b", "pero") - 0.2} t1={D("b") + 0.2} text="⚡ *DARYL, MÁS RÁPIDO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 160, [{ t: 0, expr: "anger" }, { t: w("c", "negan"), walk: 340, dur: 0.8, run: true }]), C("daryl9", "Daryl", 440, [{ t: 0, expr: "anger" }], { holding: () => <Cuchillo /> }), C("beta", "Beta", 760, [{ t: 0, expr: "surprise" }, { t: w("c", "empujan"), walk: 900, dur: 0.6 }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    sfx: [{ t: w("c", "empujan"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "juntos") - 0.2} text="🧔 *NEGAN AYUDA*" />
        <Card t={t} t0={w("c", "juntos") - 0.2} t1={D("c") + 0.2} text="💥 *EMPUJAN A BETA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("beta", "Beta", 720, [{ t: 0, expr: "surprise" }, { t: w("d", "pantalla"), rot: -90, dur: 0.4 }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "y") - 0.2} text="🏆 *DARYL LE GANA A BETA*" />
        <Card t={t} t0={w("d", "y") - 0.2} t1={D("d") + 0.2} text="🧟 *LOS MUERTOS LO RODEAN*" color={RED} />
        <Negro t={t} t0={w("d", "pantalla")} t1={D("d") + 0.3} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("carol9", "Carol", 340, [{ t: 0, expr: "joy" }, { t: w("e", "salvan"), pose: "cheer", dur: 2 }]), C("gabriel", "Gabriel", 700, [{ t: 0, expr: "joy" }], { facing: -1 })],
    fx: ({ t }) => <W><Parlantes x={900} y={1650} t={t} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "todos") - 0.2} text="🎵 *LA MANADA SIGUE LA MÚSICA*" />
        <Card t={t} t0={w("e", "todos") - 0.2} t1={D("e") + 0.2} text="🙌 *¡TODOS SE SALVAN!*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("lydia", "Lydia", 400, [{ t: 0, expr: "joy" }, { t: w("f", "abraza"), walk: 500, dur: 0.6 }]), C("daryl9", "Daryl", 640, [{ t: 0, expr: "joy" }], { facing: -1 }), C("negan9", "Negan", 880, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "negan") - 0.2} text="🫂 *LYDIA ABRAZA A DARYL*" />
        <Card t={t} t0={w("f", "negan") - 0.2} t1={D("f") + 0.2} text="🎭 *NEGAN SE SACA LA MÁSCARA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("susu", "", 300, [{ t: 0, expr: "sadness" }, { t: w("g", "van"), walk: -200, dur: 3 }]), C("susu", "", 560, [{ t: 0, expr: "sadness" }, { t: w("g", "van"), walk: 0, dur: 3 }]), C("susu", "", 800, [{ t: 0, expr: "sadness" }, { t: w("g", "van"), walk: 200, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "se") - 0.2} text="🎭 *LOS SUSURRADORES SIN LÍDER*" />
        <Card t={t} t0={w("g", "se") - 0.2} t1={D("g") + 0.2} text="🚶 *SE VAN, PERDIDOS*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("soldado", "", 240, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 400, dur: 3 }], { holding: () => <Rifle /> }), C("eugene", "Eugene", 460, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 620, dur: 3 }]), C("princess", "Princess", 680, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 840, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "los") - 0.2} text="⛓️ *EUGENE Y SU GRUPO, PRESOS*" />
        <Card t={t} t0={w("h", "los") - 0.2} t1={D("h") + 0.2} text="🤖 *LOS LLEVAN LEJOS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("carol9", "Carol", 260, [{ t: 0, expr: "joy" }, { t: w("i", "celebran"), pose: "cheer", dur: 2 }]), C("aaron", "Aaron", 500, [{ t: 0, expr: "joy" }, { t: w("i", "celebran"), pose: "cheer", dur: 2 }]), C("rosita", "Rosita", 740, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("i", "celebran"), s: "cheer", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "por") - 0.2} text="🎉 *TODOS CELEBRAN*" />
        <Card t={t} t0={w("i", "por") - 0.2} t1={D("i") + 0.2} text="🕊️ *TERMINÓ LA GUERRA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sad", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "nadie") - 0.2} text="🧔 *NEGAN, SOLO*" />
        <Card t={t} t0={w("j", "nadie") - 0.2} t1={D("j") + 0.2} text="🚫 *NADIE LO QUIERE CERCA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("maggie10", "Maggie", 900, [{ t: 0, expr: "neutral" }, { t: w("k", "llega"), walk: 620, dur: 2 }], { facing: -1 })],
    sfx: [{ t: w("k", "llega"), s: "step", v: 0.6 }, { t: w("k", "es", 1), s: "fanfare", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "es", 1) - 0.2} text="🐴 *ALGUIEN LLEGA A CABALLO*" />
        <Card t={t} t0={w("k", "es", 1) - 0.2} t1={D("k") + 0.2} text="😱 *¡ES MAGGIE!*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "surprise" }, { t: w("l", "mira"), look: -1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "mira") - 0.2} text="⏳ *VUELVE DESPUÉS DE AÑOS*" />
        <Card t={t} t0={w("l", "mira") - 0.2} t1={D("l") + 0.2} text="👀 *MIRA A TODOS*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "surprise" }, { t: w("m", "cambia"), expr: "anger" }]), C("negan9", "Negan", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("m", "cambia"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "cambia") - 0.2} text="👀 *MAGGIE VE A NEGAN*" />
        <Card t={t} t0={w("m", "cambia") - 0.2} t1={D("m") + 0.2} text="😠 *SU CARA CAMBIA*" color={RED} />
      </>
    ),
  },
};

export const w10c16: HorrorDef = {
  id: "w10c16",
  audio: T.audio,
  scenes,
  hook: "Daryl y Beta pelearon… y la manada se lo comió todo.",
  hookScene: "d",
  hookAt: w("d", "daryl"),
  hookSfx: "heartbeat",
  question: "¿Es el mejor final de temporada? SÍ o NO 👇",
  cta: "Sígueme para la Temporada 11 👆",
  part: "T10 · CAP 16",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
