import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { Baston, CasaAlex, RutaSeca } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Bebe } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Ametralladora } from "./sets9";
import data from "../data/w8c3.audio.json";

const T = tools(data, "w8c3");
const { w, D } = T;

const Corral = () => (
  <W>
    <g stroke="#141418" strokeWidth={5}>
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={80 + i * 85} y1={1500} x2={80 + i * 85} y2={1760} strokeWidth={8} stroke="#7a5a3a" />)}
      <line x1={60} y1={1540} x2={1020} y2={1540} stroke="#7a5a3a" strokeWidth={10} />
      <line x1={60} y1={1680} x2={1020} y2={1680} stroke="#7a5a3a" strokeWidth={10} />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "surprise" }, { t: 0, pose: "armsUp", dur: 99 }]),
      C("morales", "Morales", 800, [{ t: 0, expr: "neutral" }, { t: 0, pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔫 *MORALES APUNTA A RICK*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "surprise" }, { t: w("b", "respira"), expr: "neutral" }]),
      C("morales", "", 800, [{ t: 0, expr: "neutral" }, { t: w("b", "dispara"), rot: -85, dur: 0.4 }, { t: w("b", "dispara"), move: { y: 1720 }, dur: 0.3 }], { facing: -1 }),
      C("daryl7", "Daryl", 1050, [hide(0), showAt(w("b", "daryl")), { t: 0, expr: "focus" }, { t: w("b", "dispara"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: w("b", "dispara"), s: "arrow", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "dispara") - 0.2} text="🏹 *¡ENTRA DARYL!*" />
        <Card t={t} t0={w("b", "dispara") - 0.2} t1={D("b") + 0.2} text="😮‍💨 *RICK RESPIRA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("eric", "Eric", 400, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("aaron", "Aaron", 640, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "lleva") - 0.2} text="💔 *ERIC, HERIDO*" />
        <Card t={t} t0={w("c", "lleva") - 0.2} t1={D("c") + 0.2} text="🌳 *A UN LUGAR TRANQUILO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("eric", "Eric", 400, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("d", "eric"), talk: 2 }], { y: 1640 }),
      C("aaron", "Aaron", 640, [{ t: 0, expr: "sadness" }, { t: w("d", "llora"), pose: "sad", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "llora") - 0.2} text="💛 «*TERMINÁ LA PELEA. TE AMO*»" />
        <Card t={t} t0={w("d", "llora") - 0.2} t1={D("d") + 0.2} text="😢 *AARON TIENE QUE DEJARLO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("jesus", "Jesús", 360, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 560, dur: 2 }]),
      C("salv1", "", 160, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0.2, walk: 360, dur: 2 }]),
      C("morgan5", "Morgan", 900, [{ t: 0, expr: "anger" }, { t: w("e", "morgan"), talk: 1.4 }], { facing: -1, holding: () => <Baston /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "morgan") - 0.2} text="⛓️ *JESÚS LLEVA PRISIONEROS*" />
        <Card t={t} t0={w("e", "morgan") - 0.2} t1={D("e") + 0.2} text="😠 *MORGAN QUIERE MATARLOS*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("jesus", "Jesús", 400, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "armsUp", dur: 0.5 }, { t: 1.1, pose: "armsUp", dur: 0.5 }, { t: w("f", "gana"), expr: "joy" }, { t: w("f", "dice"), talk: 2 }], { holding: () => <Baston /> }),
      C("morgan5", "Morgan", 680, [{ t: 0, expr: "anger" }, { t: 0.7, pose: "armsUp", dur: 0.5 }, { t: w("f", "gana"), rot: -80, dur: 0.4 }, { t: w("f", "gana"), move: { y: 1720 }, dur: 0.3 }], { facing: -1, holding: () => <Baston /> }),
    ],
    sfx: [{ t: 0.4, s: "clank", v: 0.6 }, { t: 0.8, s: "clank", v: 0.6 }, { t: 1.2, s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "gana") - 0.2} text="🥋 *PALO CONTRA PALO*" />
        <Card t={t} t0={w("f", "gana") - 0.2} t1={D("f") + 0.2} text="🕊️ «*NO SEAMOS COMO ELLOS*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("gregory", "Gregory", 760, [{ t: 0, expr: "sadness" }, { t: w("g", "pide"), talk: 1.4 }, { t: w("g", "pide"), pose: "armsUp", dur: 1.4 }], { facing: -1 }),
      C("jesus", "Jesús", 300, [{ t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "gregory") - 0.2} text="🏰 *LLEGAN A HILLTOP*" />
        <Card t={t} t0={w("g", "gregory") - 0.2} t1={D("g") + 0.2} text="🐔 *GREGORY PIDE ENTRAR*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("maggie6", "Maggie", 380, [{ t: 0, expr: "focus" }, { t: w("h", "jefa"), pose: "crossed", dur: 99 }]),
      C("gregory", "Gregory", 760, [{ t: 0, expr: "surprise" }, { t: w("h", "nada"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "jefa") - 0.2} text="🚪 *MAGGIE LO DEJA ENTRAR*" />
        <Card t={t} t0={w("h", "jefa") - 0.2} t1={D("h") + 0.2} text="👑 *AHORA MANDA MAGGIE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Hilltop t={t} />,
    under: () => <Corral />,
    chars: [
      C("salv1", "", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("salv2", "", 520, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("maggie6", "Maggie", 860, [{ t: 0, expr: "focus" }, { t: w("i", "sabe"), pose: "think", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "sabe") - 0.2} text="🔒 *LOS PRISIONEROS, EN UN CORRAL*" />
        <Card t={t} t0={w("i", "sabe") - 0.2} t1={D("i") + 0.2} text="🤔 *¿QUÉ HACER CON ELLOS?*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, expr: "neutral" }, { t: w("j", "envuelve"), pose: "hold", dur: 99 }, { t: w("j", "gracie"), expr: "joy" }], { holding: (t) => (t > w("j", "envuelve") ? <Bebe /> : null) })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "gracie") - 0.2} text="👶 *RICK VUELVE POR LA BEBÉ*" />
        <Card t={t} t0={w("j", "gracie") - 0.2} t1={D("j") + 0.2} text="💛 *SE LLAMA GRACIE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "neutral" }]),
      C("salv1", "", 720, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("k", "dice"), talk: 2.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "dice") - 0.2} text="🙌 *UN SALVADOR SE RINDE*" />
        <Card t={t} t0={w("k", "dice") - 0.2} t1={D("k") + 0.2} text="👶 «*HAY GENTE BUENA ALLÁ*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "neutral" }, { t: w("l", "enoja"), expr: "anger" }]),
      C("salv1", "", 720, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0, expr: "sadness" }, hide(w("l", "dispara") + 0.1)], { facing: -1 }),
      C("daryl7", "Daryl", 980, [{ t: 0, expr: "anger" }, { t: w("l", "dispara"), pose: "point", dur: 1 }, { t: w("l", "guerra") - 1, talk: 1 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("l", "dispara"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "dispara")} text="🤨 *DARYL NO LE CREE*" color={RED} />
        <Card t={t} t0={w("l", "enoja") - 0.2} t1={D("l") + 0.2} text="⚔️ «*ES LA GUERRA*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: ({ t }) => (t > w("m", "ven") ? <W><Ametralladora x={720} t={t} /></W> : null),
    chars: [
      C("ezequiel", "Ezequiel", 300, [{ t: 0, expr: "joy" }, { t: w("m", "ven"), expr: "surprise" }]),
      C("jerry", "Jerry", 120, [{ t: 0, expr: "joy" }, { t: w("m", "ven"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("m", "ametralladora"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ven") - 0.2} text="😊 *EL REINO AVANZA FELIZ*" />
        <Card t={t} t0={w("m", "ven") - 0.2} t1={D("m") + 0.2} text="😱 *¡UNA AMETRALLADORA!*" color={RED} />
      </>
    ),
  },
};

export const w8c3: HorrorDef = {
  id: "w8c3",
  audio: T.audio,
  scenes,
  hook: "Morales apuntaba a Rick… y alguien llegó justo a tiempo.",
  hookScene: "b",
  hookAt: w("b", "daryl"),
  hookSfx: "boom",
  question: "¿Jesús tiene razón con los prisioneros? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T8 · CAP 3",
  dyn: true,
};
