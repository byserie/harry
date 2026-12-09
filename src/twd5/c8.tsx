import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Hospital, Ruinas, Tijeras } from "./sets6";
import data from "../data/w5c8.audio.json";

const T = tools(data, "w5c8");
const { w, D } = T;

const Silla = () => (
  <W>
    <g transform="translate(540 1620)" stroke="#141418" strokeWidth={6}>
      <circle cx={-60} cy={0} r={40} fill="none" />
      <circle cx={60} cy={0} r={40} fill="none" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [C("lamson", "Lamson", 300, [{ t: w("a", "ahora"), run: true, walk: 1200, dur: 3 }, { t: 0, expr: "surprise" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏃 *LAMSON SE ESCAPA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [C("lamson", "Lamson", 540, [{ t: 0.2, run: true, walk: 800, dur: 1.4 }, { ...lie(90), t: w("b", "atropella") }], { y: 1600 })],
    sfx: [{ t: w("b", "atropella"), s: "crash", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("b", "termina")} t1={D("b") + 0.3} />
        <Card t={t} t0={0.2} t1={w("b", "termina")} text="🚗 «*¡PARÁ!*»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("rick4", "Rick", 360, [{ t: w("c", "dice") - 0.1, talk: 1 }, { t: 0, expr: "sadness" }], { holding: () => <Pistola /> }),
      C("tyreese", "Tyreese", 680, [{ t: w("c", "tyreese"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "tyreese") - 0.2} text="😔 «*LO INTENTÉ*»" />
        <Card t={t} t0={w("c", "pero") - 0.2} t1={D("c") + 0.2} text="➡️ *EL PLAN SIGUE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("beth4", "Beth", 320, [{ t: 0, expr: "focus" }]),
      C("dawn", "Dawn", 680, [{ t: w("d", "dawn", 1) - 0.1, talk: 3 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "piensa") - 0.2} text="👮‍♀️ «*NO ME RESPETAN*»" />
        <Card t={t} t0={w("d", "piensa") - 0.2} t1={D("d") + 0.2} text="😨 *ELLA TAMBIÉN TIENE MIEDO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("beth4", "Beth", 340, [{ t: w("e", "dice") - 0.1, talk: 2 }, { t: 0, expr: "anger" }]),
      C("dawn", "Dawn", 680, [{ t: w("e", "dice"), expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "dice") - 0.2} text="🔍 *DAWN MATÓ A SU JEFE*" color={RED} />
        <Card t={t} t0={w("e", "dice") - 0.2} t1={D("e") + 0.2} text="😠 «*NO SOS LA BUENA*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("rick4", "Rick", 160, [{ t: w("f", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("gorman", "", 320, [{ t: 0, expr: "neutral" }]),
      C("dawn", "Dawn", 700, [{ t: w("f", "dawn"), walk: 640, dur: 0.8 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Pistola /> }),
      C("lamson", "", 880, [], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "dice") - 0.2} text="🏥 *LLEGAN AL HOSPITAL*" />
        <Card t={t} t0={w("f", "dice") - 0.2} t1={D("f") + 0.2} text="🔄 «*DOS DE LOS TUYOS… DOS DE LOS MÍOS*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hospital t={t} />,
    fx: () => <Silla />,
    chars: [
      C("carol4", "Carol", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { y: 1600 }),
      C("beth4", "Beth", 760, [hide(0), showAt(w("g", "beth")), { t: 0, expr: "joy" }], { facing: -1 }),
      C("rick4", "Rick", 200, [{ t: w("g", "bien"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "cambian") - 0.2} text="🦽 *TRAEN A CAROL Y A BETH*" />
        <Card t={t} t0={w("g", "cambian") - 0.2} t1={D("g") + 0.2} text="✅ *TODO SALE BIEN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("dawn", "Dawn", 760, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("noah", "Noah", 400, [{ t: w("h", "noah", 1), walk: 520, dur: 0.6 }, { t: 0, expr: "sadness" }]),
      C("rick4", "Rick", 160, [{ t: w("h", "noah"), expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "noah", 1) - 0.2} text="😠 «*NOAH TAMBIÉN ES MÍO*»" color={RED} />
        <Card t={t} t0={w("h", "noah", 1) - 0.2} t1={D("h") + 0.2} text="😢 *NOAH DA UN PASO*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("beth4", "Beth", 420, [{ t: w("i", "acerca"), walk: 560, dur: 0.6 }, { t: w("i", "clava"), pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }], { holding: () => <Tijeras /> }),
      C("dawn", "Dawn", 700, [{ t: w("i", "clava"), expr: "surprise" }, { t: w("i", "dispara"), pose: "point", dur: 1 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("i", "dispara") + 0.2, s: "shot", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("i", "dispara") + 0.15} t1={D("i") + 0.3} />
        <Card t={t} t0={0.2} t1={w("i", "dispara")} text="✂️ *BETH NO LO SOPORTA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={0} t1={D("j") + 0.3} />
        <Card t={t} t0={0.2} t1={D("j")} text="🕊️ *BETH*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0.1, pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("dawn", "Dawn", 600, [{ ...lie(90), t: 0.3 }], { facing: -1, y: 1620 }),
      C("gorman", "", 820, [{ t: w("k", "policías"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
      C("rick4", "Rick", 120, [{ t: w("k", "rick") - 0.1, talk: 1 }, { t: w("k", "rick"), pose: "armsUp", dur: 1 }]),
    ],
    sfx: [{ t: 0.15, s: "shot", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "policías") - 0.2} text="💥 *DARYL REACCIONA*" color={RED} />
        <Card t={t} t0={w("k", "policías") - 0.2} t1={D("k") + 0.2} text="✋ «*¡BASTA!*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0.2, walk: 500, dur: 3 }, { t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("maggie", "Maggie", 1100, [{ t: w("l", "maggie"), run: true, walk: 820, dur: 1.4 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("glenn4", "Glenn", 1300, [{ t: w("l", "maggie") + 0.2, run: true, walk: 980, dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "maggie") - 0.2} text="😢 *DARYL SALE CON BETH*" />
        <Card t={t} t0={w("l", "maggie") - 0.2} t1={D("l") + 0.2} text="🏃‍♀️ *MAGGIE LLEGA FELIZ*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Ruinas t={t} dusk />,
    chars: [
      C("maggie", "Maggie", 620, [{ t: w("m", "cae"), pose: "sit", dur: 99 }, { t: w("m", "ve"), expr: "surprise" }, { t: w("m", "cae"), expr: "sadness" }], { facing: -1 }),
      C("daryl3", "Daryl", 340, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }]),
    ],
    sfx: [{ t: w("m", "gritando"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "cae") - 0.2} text="💔 *MAGGIE LO VE*" />
        <Card t={t} t0={w("m", "cae") - 0.2} t1={D("m") + 0.2} text="😭 *LLEGÓ TARDE*" color={RED} />
      </>
    ),
  },
};

export const w5c8: HorrorDef = {
  id: "w5c8",
  audio: T.audio,
  scenes,
  hook: "El intercambio salió bien… hasta el último segundo.",
  hookScene: "h",
  hookAt: w("h", "noah", 1),
  hookSfx: "boom",
  question: "¿Daryl tenía que hacer lo que hizo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T5 · CAP 8",
  dyn: true,
};
