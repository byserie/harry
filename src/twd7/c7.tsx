import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Rifle } from "../twd/weapons";
import { Camion } from "../twd4/sets5";
import { Alexandria, CasaAlex } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Bebe, Katana, Negro } from "../twd3/sets4";
import { Bate, Lago } from "../twd6/sets7";
import { Santuario, SantuarioHall } from "./sets8";
import data from "../data/w7c7.audio.json";

const T = tools(data, "w7c7");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Santuario t={t} />,
    under: ({ t }) => <W><g transform={`translate(${Math.min(760, 100 + t * 300)} 1700)`}><Camion /></g></W>,
    chars: [],
    sfx: [{ t: 0.2, s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏭 *LLEGAN AL SANTUARIO*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("jesus", "Jesús", 300, [{ t: 0, expr: "focus" }, { t: w("b", "vení"), talk: 1 }, { t: w("b", "vení"), pose: "wave", dur: 1 }, { t: w("b", "carl", 1) + 0.4, walk: -100, run: true, dur: 0.8 }], { facing: -1 }),
      C("carl6", "Carl", 700, [{ t: 0, expr: "anger" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "carl", 1) - 0.2} text="🥷 «*VENÍ CONMIGO*»" />
        <Card t={t} t0={w("b", "carl", 1) - 0.2} t1={D("b") + 0.2} text="🎯 *CARL SE QUEDA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("carl6", "Carl", 260, [{ t: 0, expr: "anger" }, { t: w("c", "dispara"), pose: "point", dur: 99 }], { holding: () => <Rifle /> }),
      C("salv1", "", 700, [{ t: w("c", "elimina"), ...{ rot: 85 }, dur: 99 }, { t: w("c", "elimina"), move: { y: 1720 }, dur: 0.3 }], { facing: -1 }),
      C("salv2", "", 900, [{ t: w("c", "elimina") + 0.4, rot: 85, dur: 99 }, { t: w("c", "elimina") + 0.4, move: { y: 1720 }, dur: 0.3 }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "dispara"), s: "shot", v: 0.7 }, { t: w("c", "elimina") + 0.3, s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "todos") - 0.2} text="💥 *¡CARL DISPARA!*" color={RED} />
        <Card t={t} t0={w("c", "todos") - 0.2} t1={D("c") + 0.2} text="😱 *TODOS AL PISO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("carl6", "Carl", 400, [{ t: 0, expr: "anger" }, { t: w("d", "tira"), rot: 80, dur: 99 }, { t: w("d", "tira"), move: { y: 1720 }, dur: 0.3 }, { t: w("d", "tira"), expr: "surprise" }], { holding: (t) => (t < w("d", "tira") ? <Rifle /> : null) }),
      C("negan", "Negan", 860, [hide(0), showAt(w("d", "aparece")), { t: 0, expr: "joy" }, { t: w("d", "bajá"), talk: 1 }], { facing: -1, holding: () => <Bate /> }),
      C("dwight", "Dwight", 100, [hide(0), showAt(w("d", "dwight") - 0.3), { t: w("d", "dwight") - 0.3, walk: 320, run: true, dur: 0.4 }]),
    ],
    sfx: [{ t: w("d", "tira"), s: "crash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "dwight") - 0.2} text="⚾ «*BAJÁ EL ARMA*»" color={RED} />
        <Card t={t} t0={w("d", "dwight") - 0.2} t1={D("d") + 0.2} text="⛓️ *CARL, ATRAPADO*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("negan", "Negan", 200, [{ t: 0.2, walk: 700, dur: D("e") - 0.5 }, { t: 0, expr: "joy" }, { t: 0.3, talk: D("e") - 0.8 }], { holding: () => <Bate /> }),
      C("carl6", "Carl", 0, [{ t: 0.4, walk: 460, dur: D("e") - 0.6 }, { t: 0, expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "habla") - 0.2} text="🏭 *UN PASEO POR EL SANTUARIO*" />
        <Card t={t} t0={w("e", "habla") - 0.2} t1={D("e") + 0.2} text="😏 *COMO SI FUERAN AMIGOS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("carl6", "Carl", 380, [{ t: 0, expr: "neutral" }, { t: w("f", "lo"), pose: "pointUp", dur: 1 }, { t: w("f", "llora"), expr: "sadness" }]),
      C("negan", "Negan", 720, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }, { t: w("f", "cruel"), talk: 1 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "negan", 1) - 0.2} text="🩹 *SE SACA EL VENDAJE*" />
        <Card t={t} t0={w("f", "negan", 1) - 0.2} t1={D("f") + 0.2} text="😢 *NEGAN ES CRUEL Y CARL LLORA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("carl6", "Carl", 380, [{ t: 0, expr: "sadness" }]),
      C("negan", "Negan", 720, [{ t: 0, expr: "sadness" }, { t: w("g", "perdón"), talk: 1 }, { t: w("g", "valiente") - 1, expr: "joy" }, { t: w("g", "valiente") - 1, talk: 1.4 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "dice") - 0.2} text="😳 *NEGAN PIDE PERDÓN*" />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={D("g") + 0.2} text="💪 «*SOS MUY VALIENTE*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <SantuarioHall t={t} kneel />,
    chars: [
      C("negan", "Negan", 760, [{ t: 0, expr: "anger" }, { t: 0.4, talk: 1.6 }, { t: 0.4, pose: "pointUp", dur: 1.6 }], { facing: -1, holding: () => <Bate /> }),
      C("carl6", "Carl", 300, [{ t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: w("h", "carl"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "regla") + 0.3} t1={w("h", "carl")} />
        <Card t={t} t0={0.2} t1={w("h", "regla")} text="⚠️ *UN CASTIGO DELANTE DE TODOS*" color={RED} />
        <Card t={t} t0={w("h", "carl")} t1={D("h") + 0.2} text="😨 *CARL NO LO PUEDE CREER*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("negan", "Negan", 900, [{ t: 0.2, walk: 620, dur: 1.6 }, { t: 0, expr: "joy" }, { t: w("i", "entra"), walk: 400, dur: 1.2 }], { facing: -1, holding: () => <Bate /> }),
      C("carl6", "Carl", 1050, [{ t: 0.4, walk: 760, dur: 1.6 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "rick") - 0.2} text="🚚 *DE VUELTA A ALEXANDRIA*" />
        <Card t={t} t0={w("i", "rick") - 0.2} t1={D("i") + 0.2} text="🏠 *SE METE EN LA CASA DE RICK*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("negan", "Negan", 600, [{ t: 0, expr: "joy" }, { t: w("j", "agarra"), pose: "hold", dur: 99 }, { t: w("j", "juega"), talk: 1.4 }], { holding: (t) => (t > w("j", "agarra") ? <Bebe /> : <Bate />) }),
      C("carl6", "Carl", 260, [{ t: 0, expr: "surprise" }, { t: w("j", "miedo"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "agarra") - 0.2} text="👶 *ENCUENTRA A JUDITH*" color={RED} />
        <Card t={t} t0={w("j", "agarra") - 0.2} t1={D("j") + 0.2} text="😰 *Y JUEGA CON ELLA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    chars: [
      ...zs(3, 1100, 820, 0.4, 4, { gap: 140 }),
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }]),
      C("aaron", "Aaron", 520, [{ t: 0, expr: "focus" }]),
    ],
    sfx: [{ t: 0.4, s: "splash", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "lago") - 0.2} text="🎒 *RICK Y AARON, AFUERA*" />
        <Card t={t} t0={w("k", "lago") - 0.2} t1={D("k") + 0.2} text="🧟 *UN LAGO LLENO DE MUERTOS*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => (t < w("l", "michonne") ? <Alexandria t={t} /> : <Santuario t={t} />),
    chars: [
      C("spencer", "Spencer", 340, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 2 }, hide(w("l", "michonne"))]),
      C("rosita", "Rosita", 700, [{ t: 0, expr: "neutral" }, hide(w("l", "michonne"))], { facing: -1 }),
      C("michonne", "Michonne", 380, [hide(0), showAt(w("l", "michonne")), { t: 0, expr: "focus" }], { holding: () => <Katana /> }),
      C("salv1", "", 720, [hide(0), showAt(w("l", "michonne")), { t: w("l", "atrapa"), pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "michonne") - 0.2} text="🐍 «*RICK NOS VA A MATAR*»" color={RED} />
        <Card t={t} t0={w("l", "michonne") - 0.2} t1={D("l") + 0.2} text="⚔️ *MICHONNE VA AL SANTUARIO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("negan", "Negan", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { y: 1640, holding: () => <Bate /> })],
    sfx: [{ t: w("m", "espera"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "espera") - 0.2} text="🪑 *NEGAN EN EL PORCHE DE RICK*" color={RED} />
        <Card t={t} t0={w("m", "espera") - 0.2} t1={D("m") + 0.2} text="⏳ *ESPERANDO A RICK*" color={RED} />
      </>
    ),
  },
};

export const w7c7: HorrorDef = {
  id: "w7c7",
  audio: T.audio,
  scenes,
  hook: "Carl entró a la casa de Negan… para matarlo.",
  hookScene: "c",
  hookAt: w("c", "dispara"),
  hookSfx: "shot",
  question: "¿Carl fue valiente o tonto? 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T7 · CAP 7",
  dyn: true,
};
