import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { CasaAlex } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Bate, Nota, PasilloBase } from "../twd6/sets7";
import { Santuario, SantuarioHall } from "./sets8";
import data from "../data/w7c11.audio.json";

const T = tools(data, "w7c11");
const { w, D } = T;

const Pastilla = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-20} width={44} height={20} rx={10} fill="#f4f0e8" />
    <rect x={22} y={-20} width={22} height={20} rx={10} fill="#c84a3a" />
  </g>
);

const Joystick = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-30} width={70} height={30} rx={14} fill="#3a3a40" />
    <circle cx={50} cy={-15} r={6} fill="#c84a3a" />
    <circle cx={20} cy={-15} r={6} fill="#4a8ac8" />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("eugene7", "Eugene", 300, [{ t: 0, expr: "surprise" }, { t: w("a", "llega"), walk: 540, dur: 1.6 }]),
      C("salv1", "", 100, [{ t: w("a", "llega") + 0.2, walk: 340, dur: 1.6 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⛓️ *EUGENE, PRISIONERO*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("eugene7", "Eugene", 360, [{ t: 0, expr: "surprise" }, { t: 0, pose: "cower", dur: 2 }, { t: w("b", "cuarto"), expr: "joy" }]),
      C("negan", "Negan", 740, [{ t: 0, expr: "joy" }, { t: w("b", "negan"), talk: 1.6 }, { t: w("b", "cuarto"), pose: "wave", dur: 1.2 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "negan") - 0.2} text="😰 *TIENE MIEDO DE TODO*" />
        <Card t={t} t0={w("b", "negan") - 0.2} t1={D("b") + 0.2} text="🛏️ *¡LE DA UN CUARTO LINDO!*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("negan", "Negan", 700, [{ t: 0, expr: "joy" }, { t: 0.2, talk: D("c") - 1.4 }], { facing: -1, holding: () => <Bate /> }),
      C("eugene7", "Eugene", 360, [{ t: 0, expr: "neutral" }, { t: w("c", "acepta"), expr: "joy" }, { t: w("c", "acepta"), pose: "cheer", dur: 1 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "comida") - 0.2} text="😈 «*SI ME AYUDÁS, TENÉS TODO*»" color={RED} />
        <Card t={t} t0={w("c", "comida") - 0.2} t1={D("c") + 0.2} text="🎮 *COMIDA, VIDEOJUEGOS…*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <SantuarioHall t={t} kneel={t > w("d", "soy")} />,
    chars: [
      C("negan", "Negan", 760, [{ t: 0, expr: "joy" }, { t: w("d", "pregunta"), talk: 1.2 }], { facing: -1, holding: () => <Bate /> }),
      C("eugene7", "Eugene", 360, [{ t: 0, expr: "neutral" }, { t: w("d", "soy"), talk: 1 }, { t: w("d", "soy"), pose: "pointUp", dur: 1.4 }]),
    ],
    sfx: [{ t: w("d", "soy"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "soy") - 0.2} text="❓ «*¿QUIÉN SOS?*»" />
        <Card t={t} t0={w("d", "soy") - 0.2} t1={D("d") + 0.2} text="😱 «*SOY NEGAN*»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("eugene7", "Eugene", 400, [{ t: 0, expr: "joy" }, { t: 0, pose: "hold", dur: 99 }, { t: w("e", "enseña"), talk: 1.6 }], { holding: () => <Joystick /> }),
      C("sherry", "", 700, [hide(0), showAt(w("e", "esposas")), { t: 0, expr: "joy" }], { facing: -1 }),
      C("tina", "", 880, [hide(0), showAt(w("e", "esposas")), { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "enseña") - 0.2} text="🍗 *EUGENE LA PASA BÁRBARO*" />
        <Card t={t} t0={w("e", "enseña") - 0.2} t1={D("e") + 0.2} text="🧪 *LES ENSEÑA COSAS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("sherry", "", 300, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 2 }]),
      C("tina", "", 480, [{ t: 0, expr: "sadness" }]),
      C("eugene7", "Eugene", 780, [{ t: 0, expr: "neutral" }, { t: w("f", "fabrica"), pose: "hold", dur: 99 }], { facing: -1, holding: (t) => (t > w("f", "fabrica") ? <Pastilla /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "dicen") - 0.2} text="💊 *LE PIDEN UNA PASTILLA*" color={RED} />
        <Card t={t} t0={w("f", "fabrica") - 0.2} t1={D("f") + 0.2} text="🧪 *EUGENE LA FABRICA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("eugene7", "Eugene", 360, [{ t: 0, expr: "surprise" }, { t: w("g", "cuenta"), talk: 1.4 }]),
      C("negan", "Negan", 760, [hide(0), showAt(w("g", "cuenta") - 0.3), { t: 0, expr: "surprise" }, { t: w("g", "cuenta") + 1, expr: "anger" }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("g", "envenenar"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "cuenta") - 0.2} text="☠️ *¡ERA PARA NEGAN!*" color={RED} />
        <Card t={t} t0={w("g", "cuenta") - 0.2} t1={D("g") + 0.2} text="🐀 *EUGENE LAS DELATA*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("sherry", "Sherry", 300, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 1150, run: true, dur: D("h") - 0.6 }])],
    sfx: [{ t: 0.3, s: "step", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "escapa") - 0.2} text="💔 *SHERRY, LA EX DE DWIGHT*" />
        <Card t={t} t0={w("h", "escapa") - 0.2} t1={D("h") + 0.2} text="🏃‍♀️ *SE ESCAPA*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("negan", "Negan", 720, [{ t: 0, expr: "anger" }, { t: w("i", "pregunta"), talk: 1.4 }, { t: w("i", "pregunta"), pose: "point", dur: 1.4 }], { facing: -1, holding: () => <Bate /> }),
      C("dwight", "Dwight", 360, [{ t: 0, expr: "surprise" }, { t: w("i", "dice"), talk: 1 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "dwight", 1) - 0.2} text="🤨 *NEGAN SOSPECHA*" color={RED} />
        <Card t={t} t0={w("i", "dwight", 1) - 0.2} t1={D("i") + 0.2} text="❓ «*¿LA AYUDASTE?*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} />,
    fx: ({ t }) => (t > w("j", "carta") ? <W><g transform="translate(520 1560) scale(2.2)"><Nota /></g></W> : null),
    chars: [C("dwight", "Dwight", 300, [{ t: 0, expr: "focus" }, { t: w("j", "carta"), expr: "surprise" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "carta") - 0.2} text="🏠 *LA CASA DONDE VIVÍAN*" />
        <Card t={t} t0={w("j", "carta") - 0.2} t1={D("j") + 0.2} text="✉️ *UNA CARTA DE SHERRY*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaAlex t={t} />,
    fx: () => <W><g transform="translate(520 1560) scale(2.2)"><Nota /></g></W>,
    chars: [C("dwight", "Dwight", 300, [{ t: 0, expr: "surprise" }, { t: w("k", "amo"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "amo") - 0.3} text="🔓 «*YO DEJÉ ESCAPAR A DARYL*»" />
        <Card t={t} t0={w("k", "amo") - 0.3} t1={D("k") + 0.2} text="💔 «*NO ME BUSQUES MÁS*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("dwight", "Dwight", 300, [{ t: 0, expr: "sadness" }, { t: w("l", "culpa"), talk: 1.4 }, { t: w("l", "culpa"), pose: "point", dur: 1.2 }]),
      C("negan", "Negan", 760, [{ t: 0, expr: "anger" }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("l", "castiga"), s: "boom", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("l", "castiga")} t1={D("l") + 0.3} />
        <Card t={t} t0={0.2} t1={w("l", "castiga")} text="😢 *CULPA A UN DOCTOR*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("eugene7", "Eugene", 220, [{ t: 0, expr: "neutral" }]),
      C("negan", "Negan", 540, [{ t: 0, expr: "joy" }], { holding: () => <Bate /> }),
      C("dwight", "Dwight", 860, [{ t: 0, expr: "neutral" }, { t: w("m", "odiar"), expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "odiar"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "dwight", 1) - 0.2} text="👀 *SE MIRAN LOS TRES*" />
        <Card t={t} t0={w("m", "dwight", 1) - 0.2} t1={D("m") + 0.2} text="😠 *DWIGHT EMPIEZA A ODIAR A NEGAN*" color={RED} />
      </>
    ),
  },
};

export const w7c11: HorrorDef = {
  id: "w7c11",
  audio: T.audio,
  scenes,
  hook: "Eugene llegó a la casa de Negan… y le gustó.",
  hookScene: "d",
  hookAt: w("d", "soy"),
  hookSfx: "boom",
  question: "¿Eugene es un traidor? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T7 · CAP 11",
  dyn: true,
};
