import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Rifle } from "../twd/weapons";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, hide, showAt, zs } from "../twd3/kit";
import { Oceanside } from "./sets8";
import data from "../data/w7c6.audio.json";

const T = tools(data, "w7c6");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [C("tara", "Tara", 540, [{ t: 0, rot: 80, dur: 0.01 }, { t: 0, expr: "sleep" }, { t: w("a", "despierta"), expr: "surprise" }, { t: w("a", "despierta"), rot: 0, dur: 0.6 }], { y: 1700 })],
    sfx: [{ t: 0.2, s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏖️ *TARA, SOLA EN UNA PLAYA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("tara", "Tara", 380, [{ t: 0, expr: "joy" }, { t: w("b", "desapareció"), expr: "surprise" }]),
      C("heath", "Heath", 680, [{ t: 0, expr: "joy" }, hide(w("b", "desapareció"))], { facing: -1 }),
    ],
    sfx: [{ t: w("b", "cayó"), s: "splash", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "heath", 1) - 0.2} text="🎒 *TARA Y HEATH, DE EXPEDICIÓN*" />
        <Card t={t} t0={w("b", "heath", 1) - 0.2} t1={D("b") + 0.2} text="🌊 *TARA CAE AL MAR*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [
      C("tara", "Tara", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1640 }),
      C("cyndie", "Cyndie", 900, [{ t: 0.2, walk: 680, dur: 1.2 }, { t: 0, expr: "neutral" }, { t: w("c", "agua"), talk: 2 }, { t: w("c", "muevas"), pose: "point", dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "le") - 0.2} text="👧 *LA ENCUENTRA CYNDIE*" />
        <Card t={t} t0={w("c", "le") - 0.2} t1={D("c") + 0.2} text="💧 «*NO TE MUEVAS*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => (t < w("d", "descubre") ? <Bosque t={t} /> : <Oceanside t={t} />),
    chars: [
      C("tara", "Tara", 200, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 360, dur: 2 }, { t: w("d", "descubre"), expr: "surprise" }]),
      C("natania", "", 700, [hide(0), showAt(w("d", "mujeres")), { t: 0, expr: "neutral" }], { facing: -1 }),
      C("cyndie", "", 900, [hide(0), showAt(w("d", "mujeres")), { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "descubre") - 0.2} text="🤫 *LA SIGUE A ESCONDIDAS*" />
        <Card t={t} t0={w("d", "descubre") - 0.2} t1={D("d") + 0.2} text="🏘️ *UN PUEBLO DE MUJERES*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [
      C("tara", "Tara", 300, [{ t: 0, expr: "surprise" }, { t: w("e", "corre"), walk: 60, run: true, dur: 0.8 }, { t: w("e", "atrapan"), pose: "armsUp", dur: 99 }], { facing: -1 }),
      C("natania", "", 860, [{ t: w("e", "disparan"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Rifle /> }),
      C("cyndie", "", 1040, [{ t: w("e", "atrapan"), walk: 500, run: true, dur: 0.6 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "disparan"), s: "shot", v: 0.6 }, { t: w("e", "disparan") + 0.4, s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "corre") - 0.2} text="💥 *¡LE DISPARAN!*" color={RED} />
        <Card t={t} t0={w("e", "corre") - 0.2} t1={D("e") + 0.2} text="🏃‍♀️ *CORRE… LA ATRAPAN*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [
      C("tara", "Tara", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1640 }),
      C("natania", "Natania", 700, [{ t: 0, expr: "anger" }, { t: w("f", "quiere"), talk: 2 }, { t: w("f", "quiere"), pose: "point", dur: 1.4 }], { facing: -1 }),
      C("cyndie", "", 920, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "natania") - 0.2} text="🌊 *OCEANSIDE*" />
        <Card t={t} t0={w("f", "natania") - 0.2} t1={D("f") + 0.2} text="👵 *NATANIA, LA LÍDER*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Oceanside t={t} night />,
    chars: [
      C("natania", "Natania", 380, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 2.6 }]),
      C("cyndie", "Cyndie", 680, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "escondieron") - 0.2} text="💔 *MATARON A TODOS SUS HOMBRES*" color={RED} />
        <Card t={t} t0={w("g", "escondieron") - 0.2} t1={D("g") + 0.2} text="🤫 *SE ESCONDEN DE LOS SALVADORES*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Oceanside t={t} night />,
    chars: [
      C("tara", "Tara", 400, [{ t: 0, expr: "focus" }, { t: w("h", "dice"), talk: 1.6 }, { t: w("h", "dice"), pose: "shrug", dur: 1.2 }]),
      C("natania", "Natania", 760, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "proteger") - 0.2} text="🤥 *TARA MIENTE*" />
        <Card t={t} t0={w("h", "proteger") - 0.2} t1={D("h") + 0.2} text="🏘️ *PARA PROTEGER ALEXANDRIA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Oceanside t={t} night />,
    chars: [
      C("natania", "Natania", 560, [{ t: 0, expr: "anger" }, { t: w("i", "miedo"), expr: "surprise" }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: 0.4, s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "tiene") - 0.2} text="⚠️ *NATANIA QUIERE MATARLA*" color={RED} />
        <Card t={t} t0={w("i", "tiene") - 0.2} t1={D("i") + 0.2} text="😰 *TIENE MIEDO DE QUE HABLE*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Oceanside t={t} night />,
    chars: [
      ...zs(3, 1100, 760, 0.4, 4, { gap: 150 }),
      C("cyndie", "Cyndie", 500, [{ t: 0, expr: "focus" }, { t: w("j", "guía"), pose: "point", dur: 1.5 }]),
      C("tara", "Tara", 200, [{ t: 0.2, walk: 320, run: true, dur: 0.6 }, { t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "cyndie") - 0.2} text="🌙 *TARA ESCAPA DE NOCHE*" />
        <Card t={t} t0={w("j", "cyndie") - 0.2} t1={D("j") + 0.2} text="🤝 *CYNDIE LA AYUDA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("cyndie", "Cyndie", 380, [{ t: 0, expr: "focus" }, { t: w("k", "cuentes"), talk: 1.8 }]),
      C("tara", "Tara", 700, [{ t: 0, expr: "neutral" }, { t: w("k", "jura"), pose: "pointUp", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "jura") - 0.2} text="🤫 «*NO CUENTES QUE EXISTIMOS*»" />
        <Card t={t} t0={w("k", "jura") - 0.2} t1={D("k") + 0.2} text="✋ *TARA LO JURA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("tara", "Tara", 400, [{ t: 0, expr: "joy" }, { t: w("l", "glenn"), expr: "sadness" }]),
      C("rosita", "", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "glenn") - 0.2} text="🏠 *TARA VUELVE A CASA*" />
        <Card t={t} t0={w("l", "glenn") - 0.2} t1={D("l") + 0.2} text="💔 *SE ENTERA DE GLENN Y ABRAHAM*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("rosita", "Rosita", 360, [{ t: 0, expr: "focus" }, { t: 0.2, talk: 2.2 }]),
      C("tara", "Tara", 700, [{ t: 0, expr: "sadness" }, { t: w("m", "dice"), talk: 0.8 }, { t: w("m", "dice"), pose: "shrug", dur: 1.2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "tara") - 0.2} text="❓ «*¿ENCONTRASTE ARMAS?*»" />
        <Card t={t} t0={w("m", "tara") - 0.2} t1={D("m") + 0.2} text="🤐 *TARA DICE QUE NO*" />
      </>
    ),
  },
};

export const w7c6: HorrorDef = {
  id: "w7c6",
  audio: T.audio,
  scenes,
  hook: "Tara encontró un pueblo de mujeres… y prometió un secreto.",
  hookScene: "d",
  hookAt: w("d", "descubre"),
  hookSfx: "whoosh",
  question: "¿Tara hizo bien en guardar el secreto? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T7 · CAP 6",
  dyn: true,
};
