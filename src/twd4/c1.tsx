import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { BosqueNoche } from "../twd/sets3";
import { Ballesta, Cuchillo, Pala, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Celdas, Katana, Negro, Pasillo, Prision } from "../twd3/sets4";
import { Fogata } from "../twd3/c1";
import { Bolsa, Huerta, Super } from "./sets5";
import data from "../data/w4c1.audio.json";

const T = tools(data, "w4c1");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Prision t={t} walkers={1} />,
    under: ({ t }) => <Huerta t={t} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("a", "ahora"), walk: 420, dur: 2 }, { t: w("a", "pueblo"), expr: "joy" }], { holding: () => <Pala /> }),
      C("carl3", "Carl", 640, [{ t: w("a", "ahora"), expr: "joy" }], { facing: -1 }),
      C("beth4", "Beth", 820, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN LA TEMPORADA *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏡 LA PRISIÓN ES *UN PUEBLO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Prision t={t} walkers={1} />,
    under: ({ t }) => <Huerta t={t} pigs={4} />,
    chars: [
      C("rick4", "Rick", 200, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { holding: () => <Pala /> }),
      C("daryl3", "Daryl", 480, [hide(0), showAt(w("b", "consejo") - 0.1), { t: w("b", "daryl"), pose: "crossed", dur: 3 }], { holding: () => <Ballesta /> }),
      C("carol4", "Carol", 640, [hide(0), showAt(w("b", "consejo") - 0.1)], { facing: -1 }),
      C("hershel3b", "Hershel", 800, [hide(0), showAt(w("b", "consejo") - 0.1), { t: w("b", "hershel"), expr: "joy" }], { facing: -1 }),
      C("glenn4", "Glenn", 940, [hide(0), showAt(w("b", "consejo") - 0.1)], { facing: -1 }),
    ],
    sfx: [{ t: w("b", "chanchos"), s: "pop", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "consejo") - 0.2} text="🍅 RICK, *GRANJERO*" />
        <Card t={t} t0={w("b", "consejo") - 0.2} t1={D("b") + 0.2} text="🗳️ MANDA *EL CONSEJO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Prision t={t} walkers={0} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0, expr: "surprise" }, { t: w("c", "meterse") - 0.5, expr: "neutral" }], { holding: () => <Ballesta /> }),
      C("patrick", "Patrick", 560, [{ t: 0.3, walk: 500, dur: 1 }, { t: 0, expr: "joy" }, { t: 1.4, pose: "wave", dur: 1.5 }], { facing: -1 }),
      C("lizzie", "Lizzie", 700, [hide(0), showAt(w("c", "carol") - 0.2), { t: w("c", "cuchillos"), pose: "hold", dur: 99 }], { holding: () => <Cuchillo />, facing: -1 }),
      C("carol4", "Carol", 900, [hide(0), showAt(w("c", "carol") - 0.2), { t: w("c", "cuchillos"), pose: "point", dur: 2 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "cuchillos"), s: "whoosh", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "carol") - 0.2} text="🏹 DARYL, *EL HÉROE*" />
        <Card t={t} t0={w("c", "carol") - 0.2} t1={D("c") + 0.2} text="🔪 CLASES *SECRETAS*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Prision t={t} walkers={0} gateOpen />,
    chars: [
      C("daryl3", "Daryl", 160, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> }),
      C("glenn4", "Glenn", 330, []),
      C("michonne", "Michonne", 500, [], { holding: () => <Katana /> }),
      C("tyreese", "Tyreese", 680, []),
      C("bob", "Bob", 860, [hide(0), showAt(w("d", "bob") - 0.2), { t: w("d", "bob"), pose: "wave", dur: 1.2 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("zach", "Zach", 1000, [hide(0), showAt(w("d", "zach") - 0.2), { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "engine", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "bob") - 0.2} text="🛒 A BUSCAR *COMIDA*" />
        <Card t={t} t0={w("d", "bob") - 0.2} t1={D("d") + 0.2} text="🩺 BOB, *MÉDICO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Super t={t} crack={t > w("e", "techo") ? Math.min(1, (t - w("e", "techo")) / 1.5) : 0} />,
    chars: [
      C("bob", "Bob", 360, [{ t: 0.5, pose: "hold", dur: 1.4 }, { t: w("e", "tira") - 0.1, expr: "surprise" }, { t: w("e", "techo"), look: -0.6 }]),
      C("daryl3", "Daryl", 640, [{ t: w("e", "helicóptero"), expr: "surprise" }], { holding: () => <Ballesta />, facing: -1 }),
      C("zach", "Zach", 840, [{ t: w("e", "helicóptero"), expr: "surprise" }], { facing: -1 }),
    ],
    fx: ({ t }) => (t > w("e", "tira") && t < w("e", "tira") + 2 ? <W><g transform={`translate(420 ${1460 - Math.max(0, 1 - (t - w("e", "tira")) * 3) * 120})`} stroke="#141418" strokeWidth={3}><rect x={-10} y={-50} width={20} height={50} fill="#5a1a2a" /></g></W> : null),
    sfx: [{ t: w("e", "tira") + 0.3, s: "crash", v: 0.7 }, { t: w("e", "manada"), s: "roar", v: 0.5 }],
    shake: [[w("e", "manada"), 0.6, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "tira") - 0.2} text="🛒 LLENO DE *COSAS*" />
        <Card t={t} t0={w("e", "techo") - 0.2} t1={D("e") + 0.2} text="🚁 *UN HELICÓPTERO* ARRIBA" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Super t={t} crack={1} />,
    chars: [
      ...zs(4, 300, 300, 0.2, 0.1, { gap: 200 }).map((z, i) => ({ ...z, acts: [hide(0), showAt(0.3 + i * 0.5), { t: 0.3 + i * 0.5, move: { y: 1600 }, dur: 0.3 }], y: 900 })),
      C("bob", "Bob", 420, [{ t: 0, expr: "surprise" }, { t: w("f", "atrapado"), pose: "cower", dur: 1.5 }, { t: w("f", "tirón"), walk: 900, dur: 0.8, run: true }]),
      C("daryl3", "Daryl", 760, [{ t: w("f", "tirón") - 0.3, walk: 520, dur: 0.3, run: true }, { t: w("f", "tirón") + 0.1, walk: 1000, dur: 0.8, run: true }], { holding: () => <Ballesta />, facing: -1 }),
      C("zach", "Zach", 640, [{ t: 0, expr: "surprise" }, { t: w("f", "zach") - 0.2, expr: "sadness" }, hide(w("f", "salir"))], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "crash", v: 0.8 }, { t: 1.3, s: "crash", v: 0.6 }, { t: w("f", "corren"), s: "roar", v: 0.6 }],
    shake: [[0.3, 1, 0.5], [1.3, 0.6, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "zach") - 0.2} text="💥 LLUEVEN *MUERTOS*" color={RED} />
        <Card t={t} t0={w("f", "zach") - 0.2} t1={D("f") + 0.2} text="💔 ZACH *NO SALE*" color={RED} />
        <Negro t={t} t0={w("f", "salir") - 0.1} t1={D("f") + 0.1} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0, expr: "sadness" }, { t: 0.3, talk: 2 }]),
      C("beth4", "Beth", 700, [{ t: 0, expr: "neutral" }, { t: w("g", "llora"), talk: 2.2 }, { t: w("g", "fácil"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "llora") - 0.2} text="😶 BETH *NO LLORA*" />
        <Card t={t} t0={w("g", "llora") - 0.2} t1={D("g") + 0.2} text="🥶 «ASÍ ES *MÁS FÁCIL*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick4", "Rick", 260, [{ t: 0, pose: "hold", dur: 1.4 }, { t: w("h", "clara") - 0.2, expr: "surprise" }, { t: w("h", "clara"), look: 1 }], { holding: () => <Pistola /> }),
      C("clara", "Clara", 820, [hide(0), showAt(w("h", "mujer") - 0.2), { t: w("h", "mujer"), walk: 640, dur: 1.4 }, { t: 0, expr: "sadness" }, { t: w("h", "ayuda"), pose: "point", dur: 1.6 }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "mujer"), s: "creak", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "mujer") - 0.2} text="🌲 RICK, *SOLO* EN EL BOSQUE" />
        <Card t={t} t0={w("h", "mujer") - 0.2} t1={D("h") + 0.2} text="🥺 «AYUDAME… *A MÍ Y A MI MARIDO*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [
      C("rick4", "Rick", 260, [{ t: 0, expr: "neutral" }, { t: w("i", "cabeza") - 0.2, expr: "surprise" }, { t: w("i", "cuchillo"), pose: "surprised", dur: 1.4 }]),
      C("clara", "Clara", 680, [{ t: 0, expr: "sadness" }, { t: w("i", "cuchillo") - 0.2, pose: "hold", dur: 99 }, { t: w("i", "cuchillo"), expr: "anger" }], { facing: -1, holding: (t) => (t > w("i", "cuchillo") - 0.2 ? <Cuchillo /> : null) }),
    ],
    fx: ({ t }) => (t > w("i", "marido") - 0.3 ? <W><g transform="translate(820 1600)"><Bolsa /></g></W> : null),
    under: ({ t }) => <Fogata t={t} x={480} y={1610} s={0.7} />,
    sfx: [{ t: 0.2, s: "fire", v: 0.4 }, { t: w("i", "cabeza"), s: "hiss", v: 0.5 }, { t: w("i", "cuchillo"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "cabeza") - 0.2} text="🔥 EL *CAMPAMENTO* DE CLARA" />
        <Card t={t} t0={w("i", "cabeza") - 0.2} t1={D("i") + 0.2} text="😨 EL MARIDO… *ES UNA CABEZA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0, pose: "point", dur: 1.2 }, { t: 0, expr: "anger" }, { t: w("j", "conteste") - 0.2, expr: "surprise" }]),
      C("clara", "Clara", 640, [{ t: 0.4, talk: 2.4 }, { t: 0, expr: "sadness" }, hide(w("j", "negra") + 0.3)], { facing: -1, holding: () => <Cuchillo /> }),
    ],
    under: ({ t }) => <Fogata t={t} x={480} y={1610} s={0.7} />,
    sfx: [{ t: w("j", "clava") + 0.1, s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "clava") - 0.3} text="❓ «¿NO HICISTE *COSAS MALAS*?»" />
        <Negro t={t} t0={w("j", "clava")} t1={w("j", "rick") + 0.2} />
        <Card t={t} t0={w("j", "rick") + 0.1} t1={D("j") + 0.2} text="😶 RICK VUELVE *EN SILENCIO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Pasillo t={t} lights={[100]} />,
    chars: [
      C("patrick", "Patrick", 300, [{ t: 0, expr: "sadness" }, { t: 0.4, walk: 520, dur: 2.4 }, { t: w("k", "tose"), pose: "sad", dur: 2 }, { t: w("k", "cae"), rot: -90, dur: 0.5 }]),
    ],
    sfx: [{ t: w("k", "tose"), s: "hiss", v: 0.4 }, { t: w("k", "cae"), s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "tose") - 0.2} text="🤒 PATRICK *SE SIENTE MAL*" />
        <Card t={t} t0={w("k", "tose") - 0.2} t1={D("k") + 0.2} text="🚿 CAE EN *LAS DUCHAS*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Pasillo t={t} lights={[100]} />,
    chars: [
      C("zpatrick", "", 520, [lie(-90), { t: w("l", "ojos"), rot: 0, dur: 0.8 }, { t: w("l", "caminando") - 0.2, walk: 980, dur: 5 }], { y: 1600 }),
    ],
    sfx: [{ t: w("l", "ojos"), s: "heartbeat", v: 0.8 }, { t: w("l", "caminando"), s: "hiss", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("l", "ojos") - 0.2} t1={w("l", "caminando") - 0.2} text="😱 *ABRE LOS OJOS*" color={RED} />
        <Card t={t} t0={w("l", "caminando") - 0.2} t1={D("l") + 0.2} text="🛌 VA HACIA *LAS CELDAS*" color={RED} />
      </>
    ),
  },
};

export const w4c1: HorrorDef = {
  id: "w4c1",
  audio: T.audio,
  scenes,
  hook: "Vivían en paz en la prisión… hasta que alguien TOSIÓ.",
  hookScene: "l",
  hookAt: w("l", "ojos"),
  hookSfx: "heartbeat",
  question: "¿Rick tendría que haber dejado las armas? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T4 · CAP 1",
  dyn: true,
};
