import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Granero } from "../twd5/sets6";
import { Hilltop } from "../twd6/sets7";
import { Cementerio, Mascara, Perro } from "./sets10";
import data from "../data/w9c8.audio.json";

const T = tools(data, "w9c8");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 260, [{ t: 0, expr: "focus" }, { t: w("a", "ahora"), walk: 460, dur: 3 }], { holding: () => <Ballesta /> }),
      C("aaron", "Aaron", 100, [{ t: 0, expr: "focus" }, { t: w("a", "ahora") + 0.2, walk: 660, dur: 3 }]),
      C("jesus", "Jesús", -60, [{ t: 0, expr: "focus" }, { t: w("a", "ahora") + 0.4, walk: 860, dur: 3 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔎 *A BUSCAR A EUGENE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Granero t={t} storm={false} />,
    chars: [
      C("eugene7", "Eugene", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("b", "sus"), expr: "joy" }], { y: 1640 }),
      C("daryl9", "Daryl", 740, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "sus") - 0.2} text="🦵 *EUGENE, LASTIMADO*" />
        <Card t={t} t0={w("b", "sus") - 0.2} t1={D("b") + 0.2} text="🤗 *LO ENCUENTRAN*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 300, [{ t: 0, expr: "focus" }, { t: w("c", "los"), expr: "surprise" }]),
      ...zs(3, 1100, 800, 0.3, 3, { gap: 140 }),
    ],
    sfx: [{ t: w("c", "susurran"), s: "wind", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "los") - 0.2} text="👂 *ALGO RARO*" />
        <Card t={t} t0={w("c", "los") - 0.2} t1={D("c") + 0.2} text="😱 *LOS MUERTOS HABLAN*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Cementerio t={t} night={false} />,
    chars: [
      C("daryl9", "Daryl", 200, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 360, run: true, dur: 1.4 }]),
      C("eugene7", "Eugene", 60, [{ t: 0, expr: "surprise" }, { t: 0.3, walk: 200, dur: 1.4 }]),
      ...zs(3, 1150, 860, 0.3, 3, { gap: 140 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "los") - 0.2} text="🪦 *ESCAPAN AL CEMENTERIO*" />
        <Card t={t} t0={w("d", "los") - 0.2} t1={D("d") + 0.2} text="🧟 *LOS SIGUEN*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Cementerio t={t} night={false} />,
    under: () => <W><Perro x={200} /></W>,
    chars: [
      C("daryl9", "Daryl", 420, [{ t: 0, expr: "anger" }], { holding: () => <Ballesta /> }),
      C("jesus", "Jesús", 640, [{ t: 0, expr: "focus" }, { t: w("e", "jesús"), move: { y: 1500 }, dur: 0.3 }, { t: w("e", "jesús") + 0.3, move: { y: 1700 }, dur: 0.3 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "jesús") - 0.2} text="🐕 *DARYL Y SU PERRO*" />
        <Card t={t} t0={w("e", "jesús") - 0.2} t1={D("e") + 0.2} text="⚔️ *JESÚS PELEA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Cementerio t={t} night={false} />,
    chars: [
      C("jesus", "Jesús", 380, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "point", dur: 1 }, { t: w("f", "pero"), expr: "surprise" }], { holding: () => <Katana /> }),
      C("susu", "", 700, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "es"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pero") - 0.2} text="🧟 *UN MUERTO RARO*" />
        <Card t={t} t0={w("f", "pero") - 0.2} t1={D("f") + 0.2} text="😱 *¡ES UNA PERSONA DISFRAZADA!*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Cementerio t={t} night={false} />,
    chars: [
      C("jesus", "Jesús", 540, [{ t: 0, expr: "surprise" }]),
      C("susu", "", 300, [hide(0), showAt(w("g", "ataca")), { t: 0, expr: "neutral" }]),
    ],
    sfx: [{ t: w("g", "ataca"), s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pantalla") - 0.1} text="😨 *POR LA ESPALDA*" color={RED} />
        <Negro t={t} t0={w("g", "jesús", 1)} t1={D("g") + 0.3} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Cementerio t={t} night={false} />,
    chars: [
      C("daryl9", "Daryl", 380, [{ t: 0, expr: "surprise" }, { t: w("h", "son"), expr: "anger" }]),
      C("susu", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "son") - 0.2} text="💡 *DARYL SE DA CUENTA*" />
        <Card t={t} t0={w("h", "son") - 0.2} t1={D("h") + 0.2} text="🎭 *PERSONAS CON PIELES DE MUERTOS*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Cementerio t={t} night={false} />,
    chars: [C("daryl9", "Daryl", 460, [{ t: 0, expr: "anger" }, { t: w("i", "le"), pose: "hold", dur: 99 }], { holding: () => <Mascara /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le") - 0.2} text="🎯 *DARYL GANA*" />
        <Card t={t} t0={w("i", "le") - 0.2} t1={D("i") + 0.2} text="🎭 *DEBAJO HAY UN HOMBRE*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("aaron", "Aaron", 380, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 700, dur: 4 }]),
      C("daryl9", "Daryl", 200, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 520, dur: 4 }]),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("j") + 0.2} text="💔 *LLEVAN A JESÚS A HILLTOP*" />,
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 340, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 560, dur: 3 }], { holding: () => <Katana /> }),
      C("magna", "Magna", 140, [{ t: 0, expr: "neutral" }, { t: 0.4, walk: 360, dur: 3 }]),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("k") + 0.2} text="🚶 *MICHONNE, SIN CONFIAR*" />,
  },
  l: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("tara", "Tara", 300, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "sad", dur: 99 }]),
      C("aaron", "Aaron", 540, [{ t: 0, expr: "sadness" }]),
      C("henry9", "Henry", 780, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "fue") - 0.2} text="😢 *TODOS LLORAN A JESÚS*" />
        <Card t={t} t0={w("l", "fue") - 0.2} t1={D("l") + 0.2} text="❤️ *EL QUE LOS UNIÓ*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("susu", "", 200, [{ t: 0, expr: "neutral" }]),
      C("susu", "", 540, [{ t: 0, expr: "neutral" }]),
      C("susu", "", 880, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "wind", v: 0.6 }, { t: w("m", "y"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="👁️ *LOS SUSURRADORES*" color={RED} />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="😱 *AHORA SABEN QUE EXISTEN*" color={RED} />
      </>
    ),
  },
};

export const w9c8: HorrorDef = {
  id: "w9c8",
  audio: T.audio,
  scenes,
  hook: "Buscaban a Eugene… y los muertos empezaron a hablar.",
  hookScene: "f",
  hookAt: w("f", "es"),
  hookSfx: "heartbeat",
  question: "¿Sabías que los muertos podían hablar? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T9 · CAP 8",
  dyn: true,
};

void Pistola;
