import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { BosqueNoche } from "../twd/sets3";
import { Ballesta, Cuchillo } from "../twd/weapons";
import { Deposito, Negro } from "../twd3/sets4";
import { Perro } from "../twd9/sets10";
import { Commonwealth } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c3.audio.json";

const T = tools(data, "w11c3");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "surprise" }]), C("segador", "", 820, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    sfx: [{ t: w("a", "aparecen"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="💀 *APARECEN LOS SEGADORES*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("segador", "", 360, [{ t: 0, expr: "neutral" }, { t: w("b", "atacan"), walk: 540, dur: 1 }]), C("segador", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "atacan") - 0.2} text="🎭 *MÁSCARAS Y CAPAS*" />
        <Card t={t} t0={w("b", "atacan") - 0.2} t1={D("b") + 0.2} text="🤫 *ATACAN SIN RUIDO*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("maggie10", "Maggie", 200, [{ t: 0, expr: "surprise" }, { t: w("c", "corren"), walk: 500, dur: 1.5, run: true }]), C("negan9", "Negan", 380, [{ t: 0, expr: "surprise" }, { t: w("c", "corren"), walk: 780, dur: 1.5, run: true }]), C("gabriel", "Gabriel", 560, [{ t: 0, expr: "surprise" }, { t: w("c", "corren"), walk: -100, dur: 1.5, run: true }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "se") - 0.2} text="🏃 *CORREN POR EL BOSQUE*" />
        <Card t={t} t0={w("c", "se") - 0.2} t1={D("c") + 0.2} text="💨 *SE SEPARAN*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("alden", "Alden", 360, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sit", dur: 99 }]), C("maggie10", "Maggie", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "maggie") - 0.2} text="🦵 *ALDEN SE LASTIMA*" />
        <Card t={t} t0={w("d", "maggie") - 0.2} t1={D("d") + 0.2} text="😣 *MAGGIE NO PUEDE CARGARLO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("gabriel", "Gabriel", 360, [{ t: 0, expr: "focus" }, { t: w("e", "pelea"), pose: "hold", dur: 2 }], { holding: () => <Cuchillo /> }), C("segador", "", 720, [{ t: 0, expr: "surprise" }, { t: w("e", "gana"), rot: -90, dur: 0.4 }], { facing: -1 })],
    sfx: [{ t: w("e", "pelea"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "gabriel", 1) - 0.2} text="🫣 *GABRIEL SE ESCONDE*" />
        <Card t={t} t0={w("e", "gabriel", 1) - 0.2} t1={D("e") + 0.2} text="💪 *PELEA Y GANA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [C("daryl9", "Daryl", 300, [{ t: 0, expr: "joy" }], { holding: () => <Ballesta /> }), C("rosita", "Rosita", 540, [{ t: 0, expr: "joy" }]), C("carol9", "Carol", 780, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "encuentran") - 0.2} text="🏚️ *LLEGAN A LA BASE*" />
        <Card t={t} t0={w("f", "encuentran") - 0.2} t1={D("f") + 0.2} text="🥫 *¡ENCUENTRAN COMIDA!*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    fx: ({ t }) => <W><Perro x={660} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "daryl") - 0.2} text="🧟 *LOS MUERTOS LOS RODEAN*" color={RED} />
        <Card t={t} t0={w("g", "daryl") - 0.2} t1={D("g") + 0.2} text="🐕 *DARYL Y SU PERRO PELEAN*" />
        <Negro t={t} t0={w("g", "pantalla")} t1={D("g") + 0.3} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 240, [{ t: 0, expr: "focus" }]), C("ezequiel", "Ezequiel", 460, [{ t: 0, expr: "focus" }]), C("yumiko", "Yumiko", 680, [{ t: 0, expr: "focus" }]), C("princess", "Princess", 880, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "hacen") - 0.2} text="🏙️ *EN LA COMMONWEALTH…*" />
        <Card t={t} t0={w("h", "hacen") - 0.2} t1={D("h") + 0.2} text="📋 *UNA PRUEBA MÁS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "surprise" }, { t: w("i", "está"), expr: "joy" }]), C("agatha", "Mujer del Reino", 720, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "es") - 0.2} text="👀 *EZEQUIEL VE A ALGUIEN*" />
        <Card t={t} t0={w("i", "es") - 0.2} t1={D("i") + 0.2} text="👑 *¡ALGUIEN DEL REINO, VIVA!*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("princess", "Princess", 360, [{ t: 0, expr: "joy" }, { t: w("j", "hace"), pose: "wave", dur: 1.6 }]), C("trooper", "", 760, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pero") - 0.2} text="🤗 *PRINCESS HACE AMIGOS*" />
        <Card t={t} t0={w("j", "pero") - 0.2} t1={D("j") + 0.2} text="🤨 *UN SOLDADO LA MIRA RARO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "focus" }, { t: w("k", "encuentra"), walk: 460, dur: 1 }]), C("alden", "Alden", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "lo") - 0.2} text="🔎 *MAGGIE ENCUENTRA A ALDEN*" />
        <Card t={t} t0={w("k", "lo") - 0.2} t1={D("k") + 0.2} text="🌳 *LO ESCONDE EN UN ÁRBOL*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "neutral" }, { t: w("l", "desaparece"), walk: 1300, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "nadie") - 0.2} text="🌲 *NEGAN DESAPARECE*" />
        <Card t={t} t0={w("l", "nadie") - 0.2} t1={D("l") + 0.2} text="❓ *NADIE SABE DÓNDE*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("m", "mira"), look: 1 }])],
    sfx: [{ t: w("m", "los"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "los") - 0.2} text="👀 *MAGGIE MIRA EL BOSQUE*" />
        <Card t={t} t0={w("m", "los") - 0.2} t1={D("m") + 0.2} text="💀 *LOS SEGADORES SIGUEN CERCA*" color={RED} />
      </>
    ),
  },
};

export const w11c3: HorrorDef = {
  id: "w11c3",
  audio: T.audio,
  scenes,
  hook: "Los Segadores los cazaron en el bosque… uno por uno.",
  hookScene: "b",
  hookAt: w("b", "segadores"),
  hookSfx: "heartbeat",
  question: "¿Los Segadores dan miedo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T11 · CAP 3",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
