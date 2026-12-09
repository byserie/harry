import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Tumba } from "../twd/sets3";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Baston, CasaAlex } from "../twd5/sets6";
import { CabanaEastman } from "./sets7";
import data from "../data/w6c4.audio.json";

const T = tools(data, "w6c4");
const { w, D } = T;

const Bandeja = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={-10} y={-20} width={80} height={14} fill="#a8a8a8" />
    <circle cx={30} cy={-30} r={14} fill="#c8a060" />
  </g>
);

const Tumbas = () => (
  <W>
    <Tumba x={200} y={1560} />
    <Tumba x={420} y={1580} />
    <Tumba x={880} y={1560} />
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0.2, talk: 3 }, { t: 0, expr: "neutral" }]),
      C("lobo", "Lobo", 720, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="📖 *LA HISTORIA DE MORGAN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("morgan3", "Morgan", 540, [{ t: 0, expr: "anger" }, { t: w("b", "perdido"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "había") - 0.2} text="😶 *MORGAN, SOLO Y PERDIDO*" />
        <Card t={t} t0={w("b", "había") - 0.2} t1={D("b") + 0.2} text="💔 *PERDIÓ A SU FAMILIA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CabanaEastman t={t} cell={false} />,
    chars: [
      C("morgan3", "Morgan", 200, [{ t: 0.2, walk: 340, dur: 1.6 }, { t: 0, expr: "anger" }]),
      C("eastman", "Eastman", 620, [hide(0), showAt(w("c", "eastman") - 0.6), { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "tabitha"), s: "cluck", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "eastman") - 0.2} text="🏠 *UNA CABAÑA EN EL BOSQUE*" />
        <Card t={t} t0={w("c", "eastman") - 0.2} t1={D("c") + 0.2} text="🐐 *EASTMAN Y LA CABRA TABITHA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CabanaEastman t={t} />,
    chars: [
      C("morgan3", "Morgan", 280, [{ t: w("d", "matame") - 0.1, talk: 1 }, { t: w("d", "matame"), pose: "armsUp", dur: 1 }, { t: 0, expr: "anger" }]),
      C("eastman", "Eastman", 760, [{ t: w("d", "comida"), pose: "hold", dur: 99 }, { t: 0, expr: "neutral" }], { facing: -1, holding: (t) => (t > w("d", "comida") ? <Bandeja /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "matame") - 0.2} text="🔒 *LO ENCIERRA EN UNA CELDA*" />
        <Card t={t} t0={w("d", "matame") - 0.2} t1={w("d", "pero") - 0.1} text="😡 «*MATAME*»" color={RED} />
        <Card t={t} t0={w("d", "pero") - 0.1} t1={D("d") + 0.2} text="🍲 *EASTMAN LE DA COMIDA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CabanaEastman t={t} />,
    chars: [
      C("eastman", "Eastman", 760, [{ t: 0.2, talk: D("e") - 0.6 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("morgan3", "Morgan", 280, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }], { y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "aikido") - 1.6} text="🧠 *ERA PSIQUIATRA*" />
        <Card t={t} t0={w("e", "aikido") - 1.6} t1={D("e") + 0.2} text="🥋 *EL AIKIDO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("eastman", "Eastman", 360, [{ t: 0.3, pose: "armsUp", dur: 0.6 }, { t: w("f", "dice") - 0.1, talk: 3 }, { t: 0, expr: "joy" }], { holding: () => <Baston /> }),
      C("morgan3", "Morgan", 660, [{ t: 1.2, pose: "armsUp", dur: 0.6 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Baston /> }),
    ],
    sfx: [{ t: 0.6, s: "hit", v: 0.4 }, { t: 1.5, s: "hit", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "dice") - 0.2} text="🦯 *PELEAR SIN MATAR*" />
        <Card t={t} t0={w("f", "dice") - 0.2} t1={D("f") + 0.2} text="🕊️ «*TODA VIDA ES PRECIOSA*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CabanaEastman t={t} cell={false} />,
    chars: [C("morgan3", "Morgan", 540, [{ t: w("g", "sonríe"), expr: "joy" }, { t: w("g", "cabra"), walk: 700, dur: 1.4 }])],
    sfx: [{ t: w("g", "respirar"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "habla") - 0.2} text="🌱 *MORGAN VUELVE A SER MORGAN*" />
        <Card t={t} t0={w("g", "habla") - 0.2} t1={D("g") + 0.2} text="😊 *HABLA, SONRÍE, RESPIRA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("morgan3", "Morgan", 420, [{ t: w("h", "paralizado"), pose: "cower", dur: 2 }, { t: 0, expr: "surprise" }]),
      C("eastman", "Eastman", 200, [{ t: w("h", "salva") - 0.3, walk: 560, run: true, dur: 0.5 }, { t: w("h", "muerde"), expr: "sadness" }]),
      ...zs(1, 1100, 740, w("h", "muerto"), 2, { hideAt: w("h", "muerde") + 0.6 }),
    ],
    sfx: [{ t: w("h", "muerde"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "salva") - 0.2} text="😨 *MORGAN SE PARALIZA*" color={RED} />
        <Card t={t} t0={w("h", "salva") - 0.2} t1={D("h") + 0.2} text="💔 *EASTMAN LO SALVA… Y LO MUERDEN*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CabanaEastman t={t} cell={false} />,
    chars: [
      C("eastman", "Eastman", 380, [{ ...lie(90), t: 0 }, { t: w("i", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "sadness" }], { y: 1500 }),
      C("morgan3", "Morgan", 680, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "dice") - 0.2} text="🕯️ *EASTMAN SABE QUE SE VA*" />
        <Card t={t} t0={w("i", "dice") - 0.2} t1={D("i") + 0.2} text="🤍 «*NO TE CULPES*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: () => <Tumbas />,
    chars: [C("morgan3", "Morgan", 640, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "llora") - 0.2} text="🪦 *ADIÓS, EASTMAN*" />
        <Card t={t} t0={w("j", "llora") - 0.2} t1={D("j") + 0.2} text="🙏 *MORGAN LE AGRADECE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("morgan5", "Morgan", 300, [{ t: 0.2, walk: 460, dur: 2 }, { t: w("k", "perdona"), expr: "joy" }], { holding: () => <Baston /> }),
      C("woodbury2", "", 800, [{ t: 0, expr: "anger" }, { t: w("k", "perdona"), walk: 1200, dur: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "perdona") - 0.2} text="🦯 *EL BASTÓN DE EASTMAN*" />
        <Card t={t} t0={w("k", "perdona") - 0.2} t1={D("k") + 0.2} text="🕊️ *POR PRIMERA VEZ, PERDONA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: w("l", "morgan") - 0.1, talk: 2 }, { t: 0, expr: "joy" }]),
      C("lobo", "Lobo", 720, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "morgan") - 0.2} text="⏩ *DE VUELTA AL PRESENTE*" />
        <Card t={t} t0={w("l", "morgan") - 0.2} t1={D("l") + 0.2} text="🌱 «*VOS TAMBIÉN PODÉS CAMBIAR*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("lobo", "Lobo", 720, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: 2 }, { t: 0, expr: "anger" }], { facing: -1, y: 1640 }),
      C("morgan5", "Morgan", 360, [{ t: w("m", "deja"), walk: 0, dur: 2 }, { t: 0, expr: "neutral" }]),
    ],
    sfx: [{ t: w("m", "matar"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "deja") - 0.2} text="😠 «*YO TE VOY A MATAR*»" color={RED} />
        <Card t={t} t0={w("m", "deja") - 0.2} t1={D("m") + 0.2} text="🤍 *MORGAN TODAVÍA TIENE ESPERANZA*" />
      </>
    ),
  },
};

void Negro;

export const w6c4: HorrorDef = {
  id: "w6c4",
  audio: T.audio,
  scenes,
  hook: "Morgan conoció a un hombre… que le enseñó a no matar.",
  hookScene: "f",
  hookAt: w("f", "dice"),
  hookSfx: "chime",
  question: "¿Morgan tiene razón con su bastón? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T6 · CAP 4",
  dyn: true,
};
