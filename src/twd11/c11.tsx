import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta } from "../twd/weapons";
import { Libreta } from "../twd3/sets4";
import { Hospital } from "../twd5/sets6";
import { Commonwealth, Oficina } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c11.audio.json";

const T = tools(data, "w11c11");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 300, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> }), C("rosita", "Rosita", 540, [{ t: 0, expr: "focus" }]), C("trooper", "", 780, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🛡️ *DARYL Y ROSITA, EN MISIÓN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("b", "buscar"), look: 1 }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "fuera") - 0.2} text="🔎 *BUSCAR A ALGUIEN PERDIDO*" />
        <Card t={t} t0={w("b", "fuera") - 0.2} t1={D("b") + 0.2} text="🌲 *FUERA DE LA CIUDAD*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "surprise" }, { t: w("c", "encuentran"), pose: "point", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "alguien") - 0.2} text="👣 *ENCUENTRAN PISTAS*" />
        <Card t={t} t0={w("c", "alguien") - 0.2} t1={D("c") + 0.2} text="🏃 *ALGUIEN SE ESCAPÓ A PROPÓSITO*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "anger" }, { t: w("d", "sospecha"), pose: "think", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "los") - 0.2} text="🤨 *DARYL SOSPECHA*" />
        <Card t={t} t0={w("d", "los") - 0.2} t1={D("d") + 0.2} text="🤥 *LOS JEFES MIENTEN*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 300, [{ t: 0, expr: "joy" }]), C("max", "Max", 540, [{ t: 0, expr: "joy" }]), C("mercer", "Mercer", 820, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "su") - 0.2} text="👨‍👩‍👧 *EL HERMANO DE MAX…*" />
        <Card t={t} t0={w("e", "su") - 0.2} t1={D("e") + 0.2} text="🛡️ *¡ES MERCER!*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("mercer", "Mercer", 540, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "crossed", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pero") - 0.2} text="🛡️ *MERCER CUIDA A MAX*" />
        <Card t={t} t0={w("f", "pero") - 0.2} t1={D("f") + 0.2} text="👑 *PERO ES LEAL A PAMELA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "surprise" }, { t: w("g", "descubre"), look: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "los", 1) - 0.2} text="🏥 *EN EL HOSPITAL…*" />
        <Card t={t} t0={w("g", "los", 1) - 0.2} t1={D("g") + 0.2} text="💰 *LOS RICOS VAN PRIMERO*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "anger" }, { t: w("h", "le"), talk: 2 }, { t: w("h", "le"), pose: "point", dur: 1.6 }]), C("tomi", "Tomi", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "esto") - 0.2} text="😠 *EZEQUIEL SE ENOJA*" />
        <Card t={t} t0={w("h", "esto") - 0.2} t1={D("h") + 0.2} text="⚖️ «*ESTO NO ES JUSTO*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "neutral" }]), C("cole", "Desaparecido", 720, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "cower", dur: 99 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "está") - 0.2} text="🔎 *LO ENCUENTRAN*" />
        <Card t={t} t0={w("i", "está") - 0.2} t1={D("i") + 0.2} text="😰 *ESTÁ ASUSTADO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("cole", "Desaparecido", 360, [{ t: 0, expr: "sadness" }, { t: w("j", "les"), talk: 3 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("j", "hay"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "hay") - 0.2} text="⚠️ «*NO ES LO QUE PARECE*»" />
        <Card t={t} t0={w("j", "hay") - 0.2} t1={D("j") + 0.2} text="👻 «*HAY GENTE QUE DESAPARECE*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("rosita", "Rosita", 360, [{ t: 0, expr: "focus" }, { t: w("k", "le"), talk: 2 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "hay") - 0.2} text="🗣️ *ROSITA A DARYL:*" />
        <Card t={t} t0={w("k", "hay") - 0.2} t1={D("k") + 0.2} text="⚠️ «*HAY QUE TENER CUIDADO*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("l", "volverán"), walk: 600, dur: 2 }]), C("rosita", "Rosita", 160, [{ t: 0, expr: "focus" }, { t: w("l", "volverán"), walk: 400, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "volverán") - 0.2} text="😐 *DARYL, SERIO*" />
        <Card t={t} t0={w("l", "volverán") - 0.2} t1={D("l") + 0.2} text="🤐 *VUELVEN CALLADOS*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "joy" }, { t: w("m", "tiene"), pose: "hold", dur: 3 }], { holding: () => <Libreta /> })],
    sfx: [{ t: w("m", "tiene"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "tiene") - 0.2} text="📄 *LANCE MIRA UNOS PAPELES*" />
        <Card t={t} t0={w("m", "tiene") - 0.2} t1={D("m") + 0.2} text="😏 *TIENE UN PLAN PARA TODOS*" color={RED} />
      </>
    ),
  },
};

export const w11c11: HorrorDef = {
  id: "w11c11",
  audio: T.audio,
  scenes,
  hook: "Daryl y Rosita en una misión… y descubrieron un secreto.",
  hookScene: "j",
  hookAt: w("j", "desaparece"),
  hookSfx: "heartbeat",
  question: "¿La Commonwealth esconde algo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T11 · CAP 11",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
