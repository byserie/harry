import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Radio } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Ballesta, Pistola } from "../twd/weapons";
import { Katana, Libreta, Linterna } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Cueva } from "./sets11";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c9.audio.json";

const T = tools(data, "w10c9");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("a", "quiere"), pose: "point", dur: 1.6 }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🕳️ *DARYL QUIERE VOLVER POR CONNIE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("kelly", "Kelly", 540, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sad", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "no") - 0.2} text="💔 *KELLY, DESTROZADA*" />
        <Card t={t} t0={w("b", "no") - 0.2} t1={D("b") + 0.2} text="😢 *NO PARA DE LLORAR*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("magna", "Magna", 340, [{ t: 0, expr: "anger" }, { t: w("c", "le"), talk: 2 }, { t: w("c", "le"), pose: "point", dur: 1.6 }]), C("carol9", "Carol", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "le") - 0.2} text="😠 *MAGNA CULPA A CAROL*" />
        <Card t={t} t0={w("c", "le") - 0.2} t1={D("c") + 0.2} text="💬 «*VOS NOS TRAJISTE*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Cueva t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("d", "escucha"), look: 1 }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "no") - 0.2} text="👂 *ESCUCHA MUERTOS…*" />
        <Card t={t} t0={w("d", "no") - 0.2} t1={D("d") + 0.2} text="❓ *PERO NO A CONNIE*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Cueva t={t} closed={0.6} />,
    chars: [C("connie", "Connie", 540, [{ t: 0, expr: "focus" }, { t: w("e", "camina"), walk: 700, dur: 3 }], { holding: () => <Linterna /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "camina") - 0.2} text="🔦 *CONNIE, SOLA*" />
        <Card t={t} t0={w("e", "camina") - 0.2} t1={D("e") + 0.2} text="🌑 *CAMINA EN LA OSCURIDAD*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Cueva t={t} closed={0.6} />,
    chars: [C("connie", "Connie", 540, [{ t: 0, expr: "surprise" }, { t: w("f", "esconde"), pose: "cower", dur: 3 }])],
    sfx: [{ t: w("f", "pero"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pero") - 0.2} text="🦻 *NO LOS OYE…*" />
        <Card t={t} t0={w("f", "pero") - 0.2} t1={D("f") + 0.2} text="🫣 *PERO LOS SIENTE*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "focus" }, { t: w("g", "va"), walk: 900, dur: 2.5 }], { holding: () => <Katana /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "va") - 0.2} text="🚶 *MICHONNE SE VA*" />
        <Card t={t} t0={w("g", "va") - 0.2} t1={D("g") + 0.2} text="🏝️ *A UNA ISLA, POR ARMAS*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("michonne", "Michonne", 380, [{ t: 0, expr: "joy" }, { t: w("h", "le"), talk: 1.5 }], { holding: () => <Katana /> }), C("judith", "Judith", 640, [{ t: 0, expr: "joy" }, { t: w("h", "judith"), walk: 480, dur: 0.8 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "judith") - 0.2} text="🗣️ «*VUELVO PRONTO*»" />
        <Card t={t} t0={w("h", "judith") - 0.2} t1={D("h") + 0.2} text="🤗 *JUDITH LA ABRAZA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("gabriel", "Gabriel", 340, [{ t: 0, expr: "focus" }], { holding: () => <Pistola /> }), C("rosita", "Rosita", 700, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "saben") - 0.2} text="🛡️ *SE PREPARAN*" />
        <Card t={t} t0={w("i", "saben") - 0.2} t1={D("i") + 0.2} text="⚔️ *ALFA VA A ATACAR*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Radio t={t} />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "joy" }, { t: w("j", "le"), talk: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "le") - 0.2} text="📻 *EUGENE Y STEPHANIE*" />
        <Card t={t} t0={w("j", "le") - 0.2} t1={D("j") + 0.2} text="🤞 *LE PROMETE CONOCERLA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("k", "busca"), walk: 800, dur: 2 }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "busca") - 0.2} text="💪 *DARYL NO SE RINDE*" />
        <Card t={t} t0={w("k", "busca") - 0.2} t1={D("k") + 0.2} text="🔎 *BUSCA OTRA ENTRADA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sit", dur: 99 }])],
    sfx: [{ t: 0.2, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "piensa") - 0.2} text="🥀 *CAROL, SOLA*" />
        <Card t={t} t0={w("l", "piensa") - 0.2} t1={D("l") + 0.2} text="💭 *PIENSA EN LO QUE PERDIÓ*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Cueva t={t} closed={0.7} />,
    chars: [C("connie", "Connie", 540, [{ t: 0, expr: "focus" }, { t: w("m", "escribe"), pose: "hold", dur: 99 }], { holding: () => <Libreta /> })],
    sfx: [{ t: w("m", "sigue"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "sigue") - 0.2} text="📝 *CONNIE ESCRIBE*" />
        <Card t={t} t0={w("m", "sigue") - 0.2} t1={D("m") + 0.2} text="💚 *¡SIGUE VIVA!*" />
      </>
    ),
  },
};

export const w10c9: HorrorDef = {
  id: "w10c9",
  audio: T.audio,
  scenes,
  hook: "Connie quedó atrapada en la cueva… y nadie sabe si está viva.",
  hookScene: "e",
  hookAt: w("e", "connie"),
  hookSfx: "heartbeat",
  question: "¿Connie sigue viva? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T10 · CAP 9",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
