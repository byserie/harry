import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Baston } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { CasitaCarol, Corona, Reino, Tigre, Trono } from "./sets8";
import data from "../data/w7c2.audio.json";

const T = tools(data, "w7c2");
const { w, D } = T;

const Shiva = ({ t, x = 260, roar = false }: { t: number; x?: number; roar?: boolean }) => (
  <W>
    <Tigre x={x} t={t} roar={roar} />
  </W>
);

const Cerdos = ({ n = 4 }: { n?: number }) => (
  <W>
    {Array.from({ length: n }).map((_, i) => (
      <g key={i} transform={`translate(${200 + i * 220} 1700)`} stroke="#141418" strokeWidth={4}>
        <ellipse cx={0} cy={-50} rx={70} ry={44} fill="#f0a8b0" />
        <circle cx={62} cy={-64} r={30} fill="#f0a8b0" />
        <ellipse cx={84} cy={-60} rx={12} ry={9} fill="#e08890" />
        <circle cx={60} cy={-74} r={4} fill="#141418" />
        {[-40, -10, 20, 45].map((k) => <rect key={k} x={k - 6} y={-14} width={12} height={20} fill="#f0a8b0" />)}
      </g>
    ))}
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carol5", "Carol", 320, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("morgan5", "Morgan", 560, [{ t: 0, expr: "focus" }, { t: w("a", "rescatan"), expr: "surprise" }], { holding: () => <Baston /> }),
      C("reino", "", 1100, [hide(0), showAt(w("a", "rescatan")), { t: w("a", "rescatan"), walk: 860, dur: 1.2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={w("a", "rescatan") - 0.2} text="👀 *CAROL Y MORGAN*" />
        <Card t={t} t0={w("a", "rescatan") - 0.2} t1={D("a") + 0.2} text="🛡️ *HOMBRES CON ARMADURA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("carol5", "Carol", 300, [{ t: 0, expr: "surprise" }, { t: 0.4, look: 1 }]),
      C("morgan5", "Morgan", 520, [{ t: 0, expr: "joy" }], { holding: () => <Baston /> }),
      C("reino", "", 860, [{ t: 0, expr: "joy" }, { t: w("b", "música"), pose: "wave", dur: 1.5 }], { facing: -1 }),
    ],
    sfx: [{ t: w("b", "música"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "huertas") - 0.2} text="👑 *EL REINO*" />
        <Card t={t} t0={w("b", "huertas") - 0.2} t1={D("b") + 0.2} text="🌻 *COMO DE CUENTO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Trono t={t} />,
    fx: ({ t }) => (t > w("c", "tigre") ? <Shiva t={t} x={330} roar={t > w("c", "shiva") && t < w("c", "shiva") + 0.8} /> : null),
    chars: [
      C("ezequiel", "Ezequiel", 800, [{ t: 0, expr: "joy" }, { t: w("c", "habla"), talk: 2 }, { t: w("c", "habla"), pose: "pointUp", dur: 2 }], { holding: () => <Corona /> }),
    ],
    sfx: [{ t: w("c", "shiva"), s: "roar", v: 0.6 }, { t: w("c", "rey"), s: "fanfare", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "tigre") - 0.2} text="👑 *EL REY EZEQUIEL*" />
        <Card t={t} t0={w("c", "tigre") - 0.2} t1={D("c") + 0.2} text="🐯 *SU MASCOTA: SHIVA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Trono t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0, expr: "surprise" }, { t: w("d", "tonta"), expr: "joy" }, { t: w("d", "tonta"), pose: "wave", dur: 1.5 }, { t: w("d", "piensa"), expr: "anger" }]),
      C("ezequiel", "Ezequiel", 760, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "piensa") - 0.2} text="😇 *CAROL SE HACE LA BUENITA*" />
        <Card t={t} t0={w("d", "piensa") - 0.2} t1={D("d") + 0.2} text="🤡 «*ES UN PAYASO*»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "focus" }, { t: w("e", "enseña"), pose: "hold", dur: 2 }, { t: w("e", "enseña"), talk: 1.4 }], { holding: () => <Baston /> }),
      C("benjamin", "Benjamín", 720, [{ t: 0, expr: "focus" }, { t: w("e", "pelear"), pose: "hold", dur: 2 }, { t: w("e", "admira"), expr: "joy" }], { facing: -1, holding: () => <Baston /> }),
    ],
    sfx: [{ t: w("e", "pelear"), s: "clank", v: 0.4 }, { t: w("e", "pelear") + 0.5, s: "clank", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "benjamín") - 0.2} text="🥋 *MORGAN SE QUEDA*" />
        <Card t={t} t0={w("e", "benjamín") - 0.2} t1={D("e") + 0.2} text="🧒 *BENJAMÍN LO ADMIRA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    under: ({ t }) => (t > w("f", "cerdos") ? <Cerdos n={3} /> : null),
    chars: [
      C("ezequiel", "Ezequiel", 300, [{ t: 0, expr: "neutral" }, { t: w("f", "paga"), expr: "sadness" }]),
      C("salv1", "", 860, [hide(0), showAt(w("f", "salvadores")), { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "cerdos") - 0.2} text="🤫 *EL SECRETO DEL REY*" color={RED} />
        <Card t={t} t0={w("f", "cerdos") - 0.2} t1={D("f") + 0.2} text="🐷 *LES PAGA CON CERDOS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    under: () => <Cerdos n={4} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "focus" }, { t: w("g", "venganza"), expr: "joy" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "venganza") - 0.2} text="🤢 *LOS CERDOS COMEN MUERTOS*" color={RED} />
        <Card t={t} t0={w("g", "venganza") - 0.2} t1={D("g") + 0.2} text="😏 *SU VENGANZA SECRETA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0, expr: "sadness" }, { t: w("h", "dice"), talk: 2.4 }]),
      C("morgan5", "Morgan", 720, [{ t: 0, expr: "sadness" }], { facing: -1, holding: () => <Baston /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "quiero", 1) - 0.2} text="🚪 *CAROL QUIERE IRSE*" />
        <Card t={t} t0={w("h", "quiero", 1) - 0.2} t1={D("h") + 0.2} text="🍃 «*QUIERO ESTAR SOLA*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("carol5", "Carol", 260, [{ t: 0.1, walk: 360, dur: 1 }, { t: w("i", "encuentra"), expr: "surprise" }]),
      C("ezequiel", "Ezequiel", 760, [{ t: 0, expr: "neutral" }, { t: w("i", "verdad"), talk: 2.4 }, { t: w("i", "zoológico"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "verdad") - 0.2} text="👀 *LA ATRAPA ESCAPÁNDOSE*" />
        <Card t={t} t0={w("i", "verdad") - 0.2} t1={D("i") + 0.2} text="🦁 *ERA GUARDIÁN DE UN ZOO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Trono t={t} />,
    fx: ({ t }) => <Shiva t={t} x={330} />,
    chars: [C("ezequiel", "Ezequiel", 820, [{ t: 0.2, talk: D("j") - 0.6 }, { t: 0, expr: "joy" }, { t: w("j", "actor"), pose: "pointUp", dur: 1.5 }, { t: w("j", "creer"), pose: "wave", dur: 1 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "gente") - 0.2} text="🎭 *ERA ACTOR DE TEATRO*" />
        <Card t={t} t0={w("j", "gente") - 0.2} t1={D("j") + 0.2} text="✨ *LA GENTE NECESITA CREER*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0, expr: "joy" }, { t: w("k", "payaso"), talk: 0.8 }, { t: w("k", "payaso"), pose: "point", dur: 1 }]),
      C("ezequiel", "Ezequiel", 720, [{ t: 0, expr: "joy" }, { t: w("k", "funciona"), talk: 1 }, { t: w("k", "funciona"), pose: "shrug", dur: 1.5 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "funciona") - 0.2} text="😂 «*SOS UN PAYASO*»" />
        <Card t={t} t0={w("k", "funciona") - 0.2} t1={D("k") + 0.2} text="👑 «*SÍ. PERO FUNCIONA*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 780, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }, { t: w("l", "casa"), pose: "point", dur: 1.5 }], { facing: -1 }),
      C("carol5", "Carol", 260, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "casa") - 0.2} text="🚶‍♀️ *LA DEJA IRSE*" />
        <Card t={t} t0={w("l", "casa") - 0.2} t1={D("l") + 0.2} text="🏡 *UNA CASITA PARA ELLA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [C("carol5", "Carol", 540, [{ t: 0, expr: "joy" }, { t: w("m", "tranquila"), pose: "sit", dur: 99 }, { t: w("m", "tranquila"), move: { y: 1640 }, dur: 0.4 }])],
    sfx: [{ t: w("m", "tranquila"), s: "crickets", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "tranquila") - 0.2} text="🏡 *CAROL ACEPTA*" />
        <Card t={t} t0={w("m", "tranquila") - 0.2} t1={D("m") + 0.2} text="🍃 *TRANQUILA, LEJOS DE TODOS*" />
      </>
    ),
  },
};

export const w7c2: HorrorDef = {
  id: "w7c2",
  audio: T.audio,
  scenes,
  hook: "Carol llegó a un reino… con un rey y un tigre.",
  hookScene: "c",
  hookAt: w("c", "tigre"),
  hookSfx: "roar",
  question: "¿Te gustaría vivir en el Reino? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T7 · CAP 2",
  dyn: true,
};
