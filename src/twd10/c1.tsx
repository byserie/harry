import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { BosqueNoche } from "../twd/sets3";
import { Ballesta, Rifle } from "../twd/weapons";
import { Katana } from "../twd3/sets4";
import { Llamas } from "../twd8/sets9";
import { Frontera, Mascara } from "../twd9/sets10";
import { Playa, Satelite } from "./sets11";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c1.audio.json";

const T = tools(data, "w10c1");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Playa t={t} />,
    chars: [C("ezequiel", "Ezequiel", 300, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 2 }]), C("michonne", "Michonne", 560, [{ t: 0, expr: "focus" }], { holding: () => <Katana /> }), C("daryl9", "Daryl", 800, [{ t: 0, expr: "neutral" }], { holding: () => <Ballesta />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏖️ *ENTRENAN EN LA PLAYA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Playa t={t} />,
    chars: [C("carol9", "Carol", 300, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "point", dur: 1.6 }]), C("susu", "", 620, [{ t: 0, expr: "neutral" }, { t: w("b", "nadie"), walk: 820, dur: 2 }]), C("ezequiel", "Ezequiel", 820, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "nadie") - 0.2} text="💪 *PREPARAN A LA GENTE*" />
        <Card t={t} t0={w("b", "nadie") - 0.2} t1={D("b") + 0.2} text="❓ *¿CUÁNDO VUELVEN?*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Playa t={t} fall={Math.max(0, (t - w("c", "cae")) / 1.6)} />,
    chars: [C("michonne", "Michonne", 320, [{ t: 0, expr: "surprise" }, { t: w("c", "cae"), pose: "pointUp", dur: 2 }]), C("carol9", "Carol", 620, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("c", "cae"), s: "whoosh", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "satélite") - 0.2} text="☄️ *ALGO CAE DEL CIELO*" />
        <Card t={t} t0={w("c", "satélite") - 0.2} t1={D("c") + 0.2} text="🛰️ *¡UN SATÉLITE!*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [C("daryl9", "Daryl", 300, [{ t: 0, expr: "surprise" }, { t: w("d", "bosque"), pose: "point", dur: 2 }], { holding: () => <Ballesta /> })],
    fx: ({ t }) => <W><g transform="translate(0 300)"><Llamas t={t} k={0.8} /></g><Satelite x={760} y={1500} t={t} /></W>,
    sfx: [{ t: 0.2, s: "boom", v: 0.7 }, { t: w("d", "bosque"), s: "fire", v: 0.6 }],
    shake: [[0.2, 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "bosque") - 0.2} text="💥 *CAE DEL OTRO LADO*" />
        <Card t={t} t0={w("d", "bosque") - 0.2} t1={D("d") + 0.2} text="🔥 *¡EL BOSQUE SE QUEMA!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Playa t={t} />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 2 }]), C("carol9", "Carol", 680, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "tienen") - 0.2} text="🌊 *SI LLEGA A OCEANSIDE…*" />
        <Card t={t} t0={w("e", "tienen") - 0.2} t1={D("e") + 0.2} text="🧯 *¡HAY QUE APAGARLO!*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "anger" }, { t: w("f", "alfa"), pose: "point", dur: 1.6 }], { holding: () => <Mascara /> })],
    sfx: [{ t: w("f", "alfa"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "alfa") - 0.2} text="⚠️ *CRUZAR ES PELIGROSO*" />
        <Card t={t} t0={w("f", "alfa") - 0.2} t1={D("f") + 0.2} text="☠️ «*SI CRUZAN, MUEREN*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [C("michonne", "Michonne", 200, [{ t: 0, expr: "focus" }, { t: w("g", "todos"), walk: 700, dur: 1.5, run: true }], { holding: () => <Katana /> }), C("daryl9", "Daryl", 80, [{ t: 0, expr: "focus" }, { t: w("g", "todos"), walk: 560, dur: 1.5, run: true }]), C("ezequiel", "Ezequiel", -40, [{ t: 0, expr: "focus" }, { t: w("g", "todos"), walk: 420, dur: 1.5, run: true }])],
    fx: ({ t }) => <W><g transform="translate(300 300)"><Llamas t={t} k={0.6} /></g></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "todos") - 0.2} text="🗡️ *MICHONNE CRUZA IGUAL*" />
        <Card t={t} t0={w("g", "todos") - 0.2} t1={D("g") + 0.2} text="🏃 *TODOS AL FUEGO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("carol9", "Carol", 280, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 3 }]), C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }]), C("michonne", "Michonne", 800, [{ t: 0, expr: "joy" }, { t: w("h", "apagan"), expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("h", "apagan"), s: "cheer", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "apagan") - 0.2} text="🌙 *TODA LA NOCHE*" />
        <Card t={t} t0={w("h", "apagan") - 0.2} t1={D("h") + 0.2} text="✅ *¡APAGAN EL FUEGO!*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Playa t={t} dusk />,
    chars: [C("carol9", "Carol", 300, [{ t: 0, expr: "surprise" }, { t: w("i", "es"), look: 1 }]), C("alpha", "Alfa", 900, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    sfx: [{ t: w("i", "es"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "es") - 0.2} text="👀 *CAROL VE ALGO*" />
        <Card t={t} t0={w("i", "es") - 0.2} t1={D("i") + 0.2} text="🎭 *¡ES ALFA!*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Playa t={t} dusk />,
    chars: [C("carol9", "Carol", 300, [{ t: 0, expr: "anger" }, { t: w("j", "dispara"), pose: "hold", dur: 1.6 }], { holding: () => <Rifle /> }), C("alpha", "Alfa", 900, [{ t: 0, expr: "surprise" }, hide(w("j", "pero"))], { facing: -1 })],
    sfx: [{ t: w("j", "dispara"), s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pero") - 0.2} text="🔫 *CAROL LE DISPARA*" />
        <Card t={t} t0={w("j", "pero") - 0.2} t1={D("j") + 0.2} text="🌲 *ALFA DESAPARECE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Playa t={t} />,
    chars: [C("daryl9", "Daryl", 320, [{ t: 0, expr: "anger" }, { t: w("k", "le"), talk: 2.5 }, { t: w("k", "le"), pose: "point", dur: 1.6 }]), C("carol9", "Carol", 680, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "si") - 0.2} text="😠 *DARYL SE ENOJA*" />
        <Card t={t} t0={w("k", "si") - 0.2} t1={D("k") + 0.2} text="⚔️ «*VIENE LA GUERRA*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Playa t={t} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "sadness" }, { t: w("l", "bulto"), pose: "think", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "no") - 0.2} text="🩺 *UN BULTO EN EL CUELLO*" />
        <Card t={t} t0={w("l", "no") - 0.2} t1={D("l") + 0.2} text="🤐 *NO SE LO DICE A NADIE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Playa t={t} dusk />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "sadness" }, { t: w("m", "quiere"), expr: "focus" }])],
    sfx: [{ t: 0.2, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "quiere") - 0.2} text="🌊 *CAROL, SOLA*" />
        <Card t={t} t0={w("m", "quiere") - 0.2} t1={D("m") + 0.2} text="💔 *QUIERE VENGAR A HENRY*" color={RED} />
      </>
    ),
  },
};

export const w10c1: HorrorDef = {
  id: "w10c1",
  audio: T.audio,
  scenes,
  hook: "Un satélite cayó del cielo… justo en la frontera de Alfa.",
  hookScene: "c",
  hookAt: w("c", "satélite"),
  hookSfx: "heartbeat",
  question: "¿Cruzarías la frontera? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T10 · CAP 1",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
