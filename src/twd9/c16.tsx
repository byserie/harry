import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Anillo, Katana, Telefono } from "../twd3/sets4";
import { LagoHelado, Nieve } from "./sets10";
import data from "../data/w9c16.audio.json";

const T = tools(data, "w9c16");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Nieve t={t} storm={0.9} />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "sadness" }, { t: w("a", "ahora"), pose: "cower", dur: 99 }])],
    sfx: [{ t: 0.2, s: "wind", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌨️ *UNA TORMENTA GIGANTE*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Nieve t={t} storm={0.7} />,
    chars: [
      C("ezequiel", "Ezequiel", 300, [{ t: 0, expr: "sadness" }, { t: 0.3, walk: 700, dur: 4 }]),
      C("salv1", "", 100, [{ t: 0, expr: "sadness" }, { t: 0.5, walk: 500, dur: 4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "sus") - 0.2} text="👑 *ABANDONAN EL REINO*" />
        <Card t={t} t0={w("b", "sus") - 0.2} t1={D("b") + 0.2} text="🏚️ *SUS CASAS, ROTAS*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Nieve t={t} storm={0.8} />,
    chars: [
      C("ezequiel", "Ezequiel", 340, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 600, dur: 4 }]),
      C("carol9", "Carol", 160, [{ t: 0, expr: "focus" }, { t: 0.4, walk: 400, dur: 4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "pero") - 0.2} text="🚶 *RUMBO A HILLTOP*" />
        <Card t={t} t0={w("c", "pero") - 0.2} t1={D("c") + 0.2} text="❄️ *MUCHA NIEVE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <LagoHelado t={t} crack={Math.min(1, t / 4)} />,
    chars: [
      C("daryl9", "Daryl", 300, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 460, dur: 4 }]),
      C("michonne", "Michonne", 560, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 700, dur: 4 }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: w("d", "hielo"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "hielo") - 0.2} text="🧊 *UN LAGO CONGELADO*" />
        <Card t={t} t0={w("d", "hielo") - 0.2} t1={D("d") + 0.2} text="⚠️ *EL HIELO CRUJE*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <LagoHelado t={t} crack={1} />,
    chars: [
      C("carol9", "Carol", 300, [{ t: 0, expr: "surprise" }]),
      C("ezequiel", "Ezequiel", 500, [{ t: 0, expr: "surprise" }]),
      ...[1].map(() => C("zombi1", "", 860, [hide(0), showAt(w("e", "un")), { t: w("e", "un"), walk: 760, dur: 2 }], { facing: -1 })),
    ],
    sfx: [{ t: w("e", "se"), s: "crash", v: 0.6 }],
    shake: [[w("e", "se"), 8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "un") - 0.2} text="🤫 *CAMINAN DESPACIO*" />
        <Card t={t} t0={w("e", "un") - 0.2} t1={D("e") + 0.2} text="💥 *¡EL HIELO SE ROMPE!*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <LagoHelado t={t} crack={1} />,
    chars: [
      C("daryl9", "Daryl", 340, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "point", dur: 1.6 }]),
      C("michonne", "Michonne", 700, [{ t: 0, expr: "focus" }, { t: 0.5, pose: "wave", dur: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "nadie") - 0.2} text="🤝 *AYUDAN A CRUZAR*" />
        <Card t={t} t0={w("f", "nadie") - 0.2} t1={D("f") + 0.2} text="✅ *NADIE SE CAE*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Nieve t={t} storm={1} />,
    chars: [C("judith", "Judith", 400, [{ t: 0, expr: "focus" }, { t: w("g", "judith"), walk: 900, dur: 3 }])],
    sfx: [{ t: 0.2, s: "wind", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "judith") - 0.2} text="🏡 *ALEXANDRIA, TAPADA DE NIEVE*" />
        <Card t={t} t0={w("g", "judith") - 0.2} t1={D("g") + 0.2} text="🐕 *JUDITH BUSCA A SU PERRO*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Nieve t={t} storm={1} />,
    chars: [
      C("negan9", "Negan", 200, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 480, run: true, dur: 2 }]),
      C("judith", "Judith", 720, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "sleep" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "la") - 0.2} text="🏃 *NEGAN VA DETRÁS*" />
        <Card t={t} t0={w("h", "la") - 0.2} t1={D("h") + 0.2} text="🥶 *JUDITH, MUERTA DE FRÍO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Nieve t={t} storm={0.8} night />,
    chars: [C("negan9", "Negan", 300, [{ t: 0, expr: "focus" }, { t: 0, pose: "hold", dur: 99 }, { t: 0.2, walk: 760, dur: 4 }], { holding: () => <g transform="translate(10 -60) scale(0.45)"><circle cx={0} cy={-40} r={40} fill="#f0d4b4" stroke="#141418" strokeWidth={6} /><rect x={-40} y={0} width={80} height={110} rx={20} fill="#8a5a5a" stroke="#141418" strokeWidth={6} /></g> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le") - 0.2} text="🤲 *LA CARGA EN BRAZOS*" />
        <Card t={t} t0={w("i", "le") - 0.2} t1={D("i") + 0.2} text="❤️ *LE SALVA LA VIDA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Nieve t={t} storm={0.5} night />,
    chars: [
      C("michonne", "Michonne", 340, [{ t: 0, expr: "surprise" }, { t: w("j", "pero"), expr: "neutral" }]),
      C("negan9", "Negan", 640, [{ t: 0, expr: "sadness" }], { facing: -1 }),
      C("judith", "Judith", 820, [{ t: 0, expr: "sleep" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pero") - 0.2} text="👀 *MICHONNE LO VE*" />
        <Card t={t} t0={w("j", "pero") - 0.2} t1={D("j") + 0.2} text="💭 *ALGO CAMBIÓ*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Nieve t={t} storm={0.3} />,
    chars: [
      C("carol9", "Carol", 340, [{ t: 0, expr: "sadness" }, { t: w("k", "carol", 1), walk: 100, dur: 2.5 }]),
      C("ezequiel", "Ezequiel", 700, [{ t: 0, expr: "sadness" }, { t: w("k", "ezequiel", 1), walk: 1000, dur: 2.5 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "carol", 1) - 0.2} text="💔 *CAROL Y EZEQUIEL SE SEPARAN*" />
        <Card t={t} t0={w("k", "carol", 1) - 0.2} t1={D("k") + 0.2} text="↔️ *ALEXANDRIA Y HILLTOP*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Nieve t={t} storm={0.3} />,
    chars: [
      C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "hold", dur: 1.4 }], { holding: () => <Anillo /> }),
      C("carol9", "Carol", 680, [{ t: 0, expr: "sadness" }, { t: w("l", "ella"), pose: "hold", dur: 99 }], { facing: -1, holding: (t) => (t > w("l", "ella") ? <Anillo /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "ella") - 0.2} text="💍 *LE DEVUELVE EL ANILLO*" />
        <Card t={t} t0={w("l", "ella") - 0.2} t1={D("l") + 0.2} text="🤍 *CAROL LO GUARDA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Nieve t={t} storm={0.2} night />,
    chars: [C("judith", "Judith", 540, [{ t: 0, expr: "neutral" }, { t: 0, pose: "hold", dur: 99 }, { t: w("m", "hay"), expr: "surprise" }], { holding: () => <Telefono /> })],
    sfx: [{ t: 0.4, s: "zap", v: 0.4 }, { t: w("m", "hay"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "hay") - 0.2} text="📻 *UNA VOZ EN LA RADIO*" />
        <Card t={t} t0={w("m", "hay") - 0.2} t1={D("m") + 0.2} text="❓ «*¿HAY ALGUIEN AHÍ?*»" color={RED} />
      </>
    ),
  },
};

export const w9c16: HorrorDef = {
  id: "w9c16",
  audio: T.audio,
  scenes,
  hook: "Llegó una tormenta de nieve… y tenían que cruzar un lago congelado.",
  hookScene: "e",
  hookAt: w("e", "se"),
  hookSfx: "heartbeat",
  question: "¿Negan se ganó una segunda oportunidad? SÍ o NO 👇",
  cta: "Sígueme para la Temporada 10 👆",
  part: "T9 · CAP 16",
  dyn: true,
};

void W;
