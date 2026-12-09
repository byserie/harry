import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Rifle } from "../twd/weapons";
import { Camion } from "../twd4/sets5";
import { RutaSeca } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Hilltop } from "../twd6/sets7";
import data from "../data/w7c5.audio.json";

const T = tools(data, "w7c5");
const { w, D } = T;

const Tractor = ({ x }: { x: number }) => (
  <W>
    <g transform={`translate(${x} 1720)`} stroke="#141418" strokeWidth={6}>
      <rect x={-200} y={-230} width={300} height={150} fill="#4a9a3a" />
      <rect x={-40} y={-380} width={150} height={160} fill="#4a9a3a" />
      <rect x={-20} y={-360} width={110} height={90} fill="#9ac0d8" />
      <circle cx={-130} cy={-70} r={70} fill="#2a2a2a" />
      <circle cx={60} cy={-90} r={90} fill="#2a2a2a" />
      <circle cx={60} cy={-90} r={30} fill="#f4d040" />
    </g>
  </W>
);

const Cama = () => (
  <W>
    <g transform="translate(540 1700)" stroke="#141418" strokeWidth={6}>
      <rect x={-320} y={-120} width={640} height={110} fill="#f4f0e8" />
      <rect x={-340} y={-220} width={40} height={220} fill="#8a6a4a" />
      <rect x={300} y={-160} width={40} height={160} fill="#8a6a4a" />
    </g>
  </W>
);

const Patineta = () => (
  <W>
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i ? 640 : 420} 1740)`} stroke="#141418" strokeWidth={4}>
        <rect x={-70} y={-14} width={140} height={14} rx={7} fill="#c84a3a" />
        <circle cx={-44} cy={8} r={10} fill="#f4d040" />
        <circle cx={44} cy={8} r={10} fill="#f4d040" />
      </g>
    ))}
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    under: () => <Cama />,
    chars: [C("maggie6", "Maggie", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("a", "bebé"), expr: "joy" }], { y: 1600 })],
    sfx: [{ t: w("a", "bebé"), s: "heartbeat", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={w("a", "bebé") - 0.2} text="🏰 *HILLTOP*" />
        <Card t={t} t0={w("a", "bebé") - 0.2} t1={D("a") + 0.2} text="👶 *EL BEBÉ ESTÁ BIEN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("maggie6", "Maggie", 380, [{ t: 0, expr: "sadness" }]),
      C("sasha", "Sasha", 680, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "perdieron") - 0.2} text="😢 *LLORAN JUNTAS*" />
        <Card t={t} t0={w("b", "perdieron") - 0.2} t1={D("b") + 0.2} text="💔 *GLENN Y ABRAHAM*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [...zs(4, 1100, 600, w("c", "entran"), 3, { gap: 140 })],
    sfx: [{ t: w("c", "abierta"), s: "creak", v: 0.6 }, { t: w("c", "música"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "entran") - 0.2} text="🚪 *LA PUERTA, ABIERTA*" color={RED} />
        <Card t={t} t0={w("c", "entran") - 0.2} t1={D("c") + 0.2} text="🎵 *MUERTOS Y UN AUTO CON MÚSICA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hilltop t={t} night />,
    under: ({ t }) => <Tractor x={Math.min(700, 100 + t * 260)} />,
    chars: [
      C("maggie6", "Maggie", 100, [{ t: 0.1, move: { x: 700 }, dur: 2.4 }, { t: 0, pose: "ride", dur: 99 }, { t: 0, expr: "focus" }], { y: 1440 }),
      C("gregory", "Gregory", 1000, [{ t: 0, expr: "surprise" }, { t: w("d", "asustado"), pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "engine", v: 0.7 }, { t: w("d", "aplasta"), s: "crash", v: 0.7 }],
    shake: [[w("d", "aplasta"), 10, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "gregory") - 0.2} text="🚜 *¡MAGGIE EN TRACTOR!*" />
        <Card t={t} t0={w("d", "gregory") - 0.2} t1={D("d") + 0.2} text="😨 *GREGORY, ASUSTADO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("simon", "Simon", 1100, [{ t: 0.2, walk: 600, dur: 1.6 }, { t: 0, expr: "joy" }, { t: w("e", "sonríe"), talk: 1.4 }]),
      C("salv1", "", 1100, [hide(0), showAt(0.8), { t: 0.8, walk: 880, dur: 1.4 }], { facing: -1, holding: () => <Rifle /> }),
      C("gregory", "Gregory", 260, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "simon", 1) - 0.2} text="🚚 *LLEGAN LOS SALVADORES*" color={RED} />
        <Card t={t} t0={w("e", "simon", 1) - 0.2} t1={D("e") + 0.2} text="😈 *SIMON, EL SEGUNDO DE NEGAN*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("gregory", "Gregory", 760, [{ t: 0, expr: "surprise" }, { t: w("f", "armario"), pose: "point", dur: 1 }], { facing: -1 }),
      C("maggie6", "Maggie", 300, [{ t: 0, expr: "anger" }, hide(w("f", "armario") + 0.6)]),
      C("sasha", "Sasha", 480, [{ t: 0, expr: "anger" }, hide(w("f", "armario") + 0.6)]),
    ],
    sfx: [{ t: w("f", "armario") + 0.6, s: "knock", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "quiere") - 0.2} text="🚪 *ESCONDIDAS EN UN ARMARIO*" />
        <Card t={t} t0={w("f", "quiere") - 0.2} t1={D("f") + 0.2} text="🙄 *GREGORY NO QUIERE PROBLEMAS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("simon", "Simon", 600, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 1.6 }]),
      C("jesus", "Jesús", 220, [{ t: 0, expr: "anger" }]),
      C("salv2", "", 900, [{ t: 0.4, walk: 1150, dur: 2 }], { facing: 1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "médico") - 0.2} text="🥃 *SE LLEVAN HASTA EL WHISKY*" />
        <Card t={t} t0={w("g", "médico") - 0.2} t1={D("g") + 0.2} text="😠 *JESÚS LOS MIRA CON ODIO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("jesus", "Jesús", 380, [{ t: 0, expr: "focus" }, { t: 0.2, talk: 2.4 }, { t: w("h", "liderar"), pose: "point", dur: 1 }]),
      C("maggie6", "Maggie", 700, [{ t: 0, expr: "neutral" }, { t: w("h", "piensa"), pose: "think", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "tenés") - 0.2} text="🐔 «*GREGORY ES UN COBARDE*»" />
        <Card t={t} t0={w("h", "tenés") - 0.2} t1={D("h") + 0.2} text="👑 «*LIDERÁ VOS*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <RutaSeca t={t} />,
    under: () => <Patineta />,
    chars: [
      C("carl6", "Carl", 420, [{ t: 0, expr: "joy" }], { y: 1716 }),
      C("enid", "Enid", 640, [{ t: 0, expr: "joy" }, { t: w("i", "mano"), pose: "wave", dur: 99 }], { facing: -1, y: 1716 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "patinan") - 0.2} text="🤫 *CARL Y ENID, A ESCONDIDAS*" />
        <Card t={t} t0={w("i", "patinan") - 0.2} t1={D("i") + 0.2} text="🛹 *DE LA MANO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("enid", "Enid", 360, [{ t: 0, expr: "neutral" }, { t: 0.2, talk: 1 }, { t: w("j", "negan"), expr: "surprise" }]),
      C("carl6", "Carl", 700, [{ t: 0, expr: "focus" }, { t: w("j", "voy"), talk: 1.4 }, { t: w("j", "negan"), expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "negan"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "voy") - 0.2} text="❓ «*¿A QUÉ VAMOS?*»" />
        <Card t={t} t0={w("j", "voy") - 0.2} t1={D("j") + 0.2} text="😠 «*VOY A MATAR A NEGAN*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    under: () => <W><g transform="translate(760 1700)"><Camion /></g></W>,
    chars: [C("carl6", "Carl", 200, [{ t: 0, expr: "focus" }, { t: w("k", "mete"), walk: 640, dur: 1 }, hide(w("k", "mete") + 1.1)], { holding: () => <Rifle /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "mete") - 0.2} text="🚚 *UN CAMIÓN DE LOS SALVADORES*" />
        <Card t={t} t0={w("k", "mete") - 0.2} t1={D("k") + 0.2} text="🤫 *CARL SE ESCONDE ADENTRO*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hilltop t={t} />,
    under: () => <W><g transform="translate(760 1700)"><Camion /></g></W>,
    chars: [C("jesus", "Jesús", 240, [{ t: 0, expr: "focus" }, { t: 0.4, walk: 640, dur: 1 }, hide(1.5)])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "dos") - 0.2} text="🥷 *JESÚS TAMBIÉN SE ESCONDE*" />
        <Card t={t} t0={w("l", "dos") - 0.2} t1={D("l") + 0.2} text="🏭 *RUMBO AL SANTUARIO*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <RutaSeca t={t} />,
    under: ({ t }) => <W><g transform={`translate(${200 + t * 160} 1700)`}><Camion /></g></W>,
    chars: [],
    sfx: [{ t: 0.2, s: "engine", v: 0.7 }, { t: w("m", "carl"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "carl") - 0.2} text="🚚 *EL CAMIÓN ARRANCA*" />
        <Card t={t} t0={w("m", "carl") - 0.2} t1={D("m") + 0.2} text="😱 *DIRECTO A LA CASA DE NEGAN*" color={RED} />
      </>
    ),
  },
};

export const w7c5: HorrorDef = {
  id: "w7c5",
  audio: T.audio,
  scenes,
  hook: "Los Salvadores llegaron a Hilltop… y Maggie estaba escondida.",
  hookScene: "f",
  hookAt: w("f", "armario"),
  hookSfx: "heartbeat",
  question: "¿Maggie tiene que ser la líder de Hilltop? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T7 · CAP 5",
  dyn: true,
};
