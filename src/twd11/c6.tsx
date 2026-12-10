import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Ballesta } from "../twd/weapons";
import { Martillo } from "../twd3/sets4";
import { Meridian } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c6.audio.json";

const T = tools(data, "w11c6");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("connie", "Connie", 540, [{ t: 0, expr: "focus" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🕳️ *VOLVEMOS CON CONNIE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("connie", "Connie", 360, [{ t: 0, expr: "joy" }]), C("virgil", "Virgil", 700, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "vive") - 0.2} text="💚 *¡CONNIE ESTÁ VIVA!*" />
        <Card t={t} t0={w("b", "vive") - 0.2} t1={D("b") + 0.2} text="🏝️ *CON VIRGIL, EL DE LA ISLA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [C("connie", "Connie", 360, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 460, dur: 2 }]), C("virgil", "Virgil", 660, [{ t: 0, expr: "surprise" }, { t: w("c", "hay"), look: 1 }], { facing: -1 })],
    sfx: [{ t: w("c", "hay"), s: "knock", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "hay") - 0.2} text="🏚️ *ENTRAN A UNA CASA VIEJA*" />
        <Card t={t} t0={w("c", "hay") - 0.2} t1={D("c") + 0.2} text="🔊 *RUIDOS EN LAS PAREDES*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [C("virgil", "Virgil", 540, [{ t: 0, expr: "surprise" }, { t: w("d", "viven"), pose: "pointUp", dur: 2 }])],
    sfx: [{ t: w("d", "personas"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "personas") - 0.2} text="🏚️ *EN LA CASA VIVEN…*" />
        <Card t={t} t0={w("d", "personas") - 0.2} t1={D("d") + 0.2} text="👤 *PERSONAS SALVAJES*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [C("connie", "Connie", 540, [{ t: 0, expr: "surprise" }, { t: w("e", "atacan"), pose: "cower", dur: 2 }])],
    sfx: [{ t: w("e", "atacan"), s: "crash", v: 0.7 }],
    shake: [[w("e", "atacan"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "los") - 0.2} text="🤚 *CONNIE SIENTE ALGO*" />
        <Card t={t} t0={w("e", "los") - 0.2} t1={D("e") + 0.2} text="😱 *¡LOS ATACAN!*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [C("connie", "Connie", 360, [{ t: 0, expr: "focus" }, { t: w("f", "pelean"), pose: "hold", dur: 2 }], { holding: () => <Martillo /> }), C("virgil", "Virgil", 700, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pelean") - 0.2} text="🫣 *SE ESCONDEN*" />
        <Card t={t} t0={w("f", "pelean") - 0.2} t1={D("f") + 0.2} text="⚔️ *PELEAN COMO PUEDEN*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("kelly", "Kelly", 300, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 420, dur: 2 }]), C("magna", "Magna", 520, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 640, dur: 2 }]), C("daryl9", "Daryl", 740, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 860, dur: 2 }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "con") - 0.2} text="🔎 *KELLY LA BUSCA*" />
        <Card t={t} t0={w("g", "con") - 0.2} t1={D("g") + 0.2} text="🚶 *CON MAGNA Y DARYL*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("connie", "Connie", 300, [{ t: 0, expr: "sadness" }, { t: w("h", "corre"), walk: 480, dur: 1, run: true }]), C("kelly", "Kelly", 780, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "y") - 0.2} text="🚪 *CONNIE SALE DE LA CASA*" />
        <Card t={t} t0={w("h", "y") - 0.2} t1={D("h") + 0.2} text="👀 *¡Y VE A KELLY!*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("connie", "Connie", 440, [{ t: 0, expr: "joy" }, { t: w("i", "abrazan"), pose: "hold", dur: 3 }]), C("kelly", "Kelly", 620, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("i", "abrazan"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "lloran") - 0.2} text="🫂 *LAS HERMANAS SE ABRAZAN*" />
        <Card t={t} t0={w("i", "lloran") - 0.2} t1={D("i") + 0.2} text="😭 *LLORAN COMO NUNCA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("j", "hablan"), talk: 2 }]), C("leah", "Leah", 700, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "hablan") - 0.2} text="🏰 *EN MERIDIAN…*" />
        <Card t={t} t0={w("j", "hablan") - 0.2} t1={D("j") + 0.2} text="🤫 *DARYL Y LEAH HABLAN*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("leah", "Leah", 360, [{ t: 0, expr: "sadness" }, { t: w("k", "le"), talk: 2.5 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "algún") - 0.2} text="😟 «*POPE PERDIÓ LA CABEZA*»" />
        <Card t={t} t0={w("k", "algún") - 0.2} t1={D("k") + 0.2} text="⏳ «*ALGÚN DÍA SE TERMINA*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "joy" }, { t: w("l", "le"), talk: 1.5 }, { t: w("l", "le"), pose: "wave", dur: 1.6 }]), C("leah", "Leah", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "pero") - 0.2} text="🤝 «*VENÍ CONMIGO*»" />
        <Card t={t} t0={w("l", "pero") - 0.2} t1={D("l") + 0.2} text="🙅 *LEAH NO PUEDE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("connie", "Connie", 360, [{ t: 0, expr: "joy" }, { t: w("m", "escribe"), pose: "point", dur: 2 }]), C("kelly", "Kelly", 640, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "te") - 0.2} text="✍️ *CONNIE ESCRIBE EN SU MANO*" />
        <Card t={t} t0={w("m", "te") - 0.2} t1={D("m") + 0.2} text="💚 «*TE ENCONTRÉ*»" />
      </>
    ),
  },
};

export const w11c6: HorrorDef = {
  id: "w11c6",
  audio: T.audio,
  scenes,
  hook: "Connie estaba viva… y escapó de una casa llena de sombras.",
  hookScene: "d",
  hookAt: w("d", "salvajes"),
  hookSfx: "heartbeat",
  question: "¿Te gustó volver a ver a Connie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T11 · CAP 6",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
