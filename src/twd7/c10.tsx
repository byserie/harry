import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Basural, CasitaCarol } from "./sets8";
import data from "../data/w7c10.audio.json";

const T = tools(data, "w7c10");
const { w, D } = T;

/** Armadura con púas que lleva Winslow. */
const Puas = () => (
  <g stroke="#141418" strokeWidth={3}>
    {[-40, -10, 20, 50].map((x) => <polygon key={x} points={`${x},0 ${x + 14},0 ${x + 7},-50`} fill="#9aa0a8" />)}
    <rect x={-46} y={-4} width={110} height={18} fill="#6a6a70" />
  </g>
);

const Fierro = () => (
  <g stroke="#141418" strokeWidth={3}>
    <line x1={0} y1={0} x2={20} y2={-150} stroke="#7a7a80" strokeWidth={12} />
  </g>
);

const Balcon = () => (
  <W>
    <g stroke="#141418" strokeWidth={6}>
      <rect x={600} y={900} width={480} height={30} fill="#5a5048" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={620 + i * 60} y1={840} x2={620 + i * 60} y2={900} strokeWidth={4} />)}
      <line x1={600} y1={840} x2={1080} y2={840} />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("carro", "", 300, [{ t: 0, expr: "neutral" }]),
      C("carro", "", 780, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🗑️ *LOS CARROÑEROS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("jadis", "Jadis", 540, [hide(0), showAt(w("b", "jadis")), { t: 0, expr: "neutral" }, { t: w("b", "jadis") + 0.3, talk: 1.2 }]),
      C("carro", "", 220, [{ t: 0, expr: "neutral" }, { t: 0.3, talk: 1.6 }]),
      C("carro", "", 860, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "jadis") - 0.2} text="🗣️ *HABLAN RARO, CON FRASES CORTAS*" />
        <Card t={t} t0={w("b", "jadis") - 0.2} t1={D("b") + 0.2} text="🧊 *JADIS, LA LÍDER*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("gabriel", "Gabriel", 400, [{ t: 0, expr: "neutral" }, { t: w("c", "arrepiente"), expr: "sadness" }]),
      C("jadis", "Jadis", 760, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "les") - 0.2} text="⛪ *¡GABRIEL ESTÁ CON ELLOS!*" />
        <Card t={t} t0={w("c", "les") - 0.2} t1={D("c") + 0.2} text="🥫 *LES DIO LA COMIDA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "focus" }, { t: w("d", "únanse"), talk: 2 }]),
      C("jadis", "Jadis", 720, [{ t: 0, expr: "neutral" }, { t: w("d", "piensa"), pose: "think", dur: 1 }, { t: w("d", "no"), talk: 0.5 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "no") - 0.2} text="🤝 «*ÚNANSE A NOSOTROS*»" />
        <Card t={t} t0={w("d", "no") - 0.2} t1={D("d") + 0.2} text="🧊 «*NO*»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Basural t={t} pit />,
    under: () => <Balcon />,
    chars: [
      C("rick5", "Rick", 760, [{ t: 0, expr: "surprise" }, { t: w("e", "tiran"), move: { x: 540, y: 1600 }, dur: 0.8 }, { t: w("e", "cae"), pose: "cower", dur: 1.5 }], { y: 860 }),
      C("jadis", "Jadis", 960, [{ t: 0, expr: "neutral" }], { facing: -1, y: 860 }),
    ],
    sfx: [{ t: w("e", "tiran") + 0.7, s: "crash", v: 0.7 }],
    shake: [[w("e", "tiran") + 0.7, 10, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "tiran") - 0.2} text="⚠️ *UN CASTIGO*" color={RED} />
        <Card t={t} t0={w("e", "tiran") - 0.2} t1={D("e") + 0.2} text="🕳️ *¡AL POZO DE BASURA!*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Basural t={t} pit />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "surprise" }]),
      C("zombi4", "Winslow", 760, [{ t: 0, expr: "neutral" }, { t: 0, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Puas /> }),
    ],
    sfx: [{ t: 0.4, s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "púas") - 0.2} text="🧟 *UN MUERTO CON ARMADURA*" color={RED} />
        <Card t={t} t0={w("f", "púas") - 0.2} t1={D("f") + 0.2} text="🔩 *SE LLAMA WINSLOW*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Basural t={t} pit />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "focus" }, { t: w("g", "cae"), move: { x: 300 }, dur: 0.3 }, { t: w("g", "esquiva"), move: { x: 420 }, dur: 0.3 }, { t: w("g", "basura"), pose: "armsUp", dur: 1 }]),
      C("zombi4", "Winslow", 700, [{ t: 0.3, walk: 560, dur: 1.4 }, { t: 0, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Puas /> }),
    ],
    sfx: [{ t: w("g", "corta"), s: "clank", v: 0.5 }, { t: w("g", "cae"), s: "crash", v: 0.4 }, { t: w("g", "esquiva"), s: "whoosh", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "usa") - 0.2} text="👊 *RICK PELEA SIN ARMAS*" color={RED} />
        <Card t={t} t0={w("g", "usa") - 0.2} t1={D("g") + 0.2} text="🗑️ *USA LA BASURA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Basural t={t} pit />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "anger" }, { t: w("h", "clava"), pose: "point", dur: 0.6 }, { t: w("h", "vence"), expr: "joy" }], { holding: () => <Fierro /> }),
      C("zombi4", "", 640, [{ t: w("h", "clava") + 0.3, rot: 85, dur: 0.4 }, { t: 0, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Puas /> }),
      C("jadis", "Jadis", 960, [hide(0), showAt(w("h", "jadis")), { t: 0, expr: "surprise" }, { t: w("h", "bien"), talk: 0.5 }], { facing: -1, y: 1100 }),
    ],
    sfx: [{ t: w("h", "clava"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "jadis") - 0.2} text="💪 *¡RICK LO VENCE!*" />
        <Card t={t} t0={w("h", "jadis") - 0.2} t1={D("h") + 0.2} text="🧊 «*BIEN*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("jadis", "Jadis", 720, [{ t: 0, expr: "neutral" }, { t: w("i", "quiere"), talk: 2 }], { facing: -1 }),
      C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: w("i", "sí"), pose: "point", dur: 1 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "quiere") - 0.2} text="🤝 *JADIS ACEPTA*" />
        <Card t={t} t0={w("i", "quiere") - 0.2} t1={D("i") + 0.2} text="🔫 *A CAMBIO DE ARMAS*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [
      C("daryl7", "Daryl", 160, [{ t: 0.2, walk: 460, dur: 1.4 }, { t: 0, expr: "neutral" }, { t: w("j", "abrazan"), expr: "sadness" }]),
      C("carol5", "Carol", 720, [{ t: 0, expr: "surprise" }, { t: w("j", "abrazan") - 0.3, walk: 560, dur: 0.4 }, { t: w("j", "abrazan"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "abrazan") - 0.2} text="🏹 *DARYL ENCUENTRA A CAROL*" />
        <Card t={t} t0={w("j", "abrazan") - 0.2} t1={D("j") + 0.2} text="🫂 *SE ABRAZAN*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0, expr: "neutral" }, { t: w("k", "pregunta"), talk: 1.4 }]),
      C("daryl7", "Daryl", 700, [{ t: 0, expr: "neutral" }, { t: w("k", "miente"), expr: "joy" }, { t: w("k", "dice"), talk: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "daryl") - 0.2} text="❓ «*¿ESTÁN TODOS BIEN?*»" />
        <Card t={t} t0={w("k", "daryl") - 0.2} t1={D("k") + 0.2} text="🤥 *DARYL MIENTE PARA PROTEGERLA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [
      C("carol5", "Carol", 760, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("daryl7", "Daryl", 500, [{ t: 0, expr: "sadness" }, { t: w("l", "sale"), walk: 60, dur: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "sale") - 0.2} text="😊 *CAROL SONRÍE*" />
        <Card t={t} t0={w("l", "sale") - 0.2} t1={D("l") + 0.2} text="😔 *NO LE DIJO LA VERDAD*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, expr: "focus" }, { t: w("m", "armas"), pose: "point", dur: 1.4 }])],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={D("m") - 0.3} t1={D("m") + 1} />
        <Card t={t} t0={0.2} t1={w("m", "ahora") - 0.2} text="🗺️ *RICK TIENE UN PLAN*" />
        <Card t={t} t0={w("m", "ahora") - 0.2} t1={D("m") + 0.2} text="🔫 *NECESITA ARMAS. MUCHAS*" color={RED} />
      </>
    ),
  },
};

export const w7c10: HorrorDef = {
  id: "w7c10",
  audio: T.audio,
  scenes,
  hook: "Rick encontró un basural lleno de gente rara… y tuvo que pelear.",
  hookScene: "f",
  hookAt: w("f", "muerto"),
  hookSfx: "clank",
  question: "¿Los del basural son de confianza? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T7 · CAP 10",
  dyn: true,
};
