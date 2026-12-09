import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Rifle } from "../twd/weapons";
import { Alexandria, CasaAlex } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Bate, Hilltop, Moto, Nota, PasilloBase } from "../twd6/sets7";
import { CeldaOscura, Santuario } from "./sets8";
import data from "../data/w7c8.audio.json";

const T = tools(data, "w7c8");
const { w, D } = T;

const Olla = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-50} width={70} height={50} rx={8} fill="#9aa0a8" />
    <path d="M 10 -50 q 25 -30 50 0" fill="#f4e0a0" />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("negan", "Negan", 540, [{ t: 0, expr: "joy" }, { t: w("a", "cocina"), pose: "hold", dur: 99 }, { t: w("a", "ríe"), talk: 1.2 }], { holding: (t) => (t > w("a", "cocina") ? <Olla /> : <Bate />) })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🍝 *NEGAN COCINA PASTA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("spencer", "Spencer", 360, [{ t: 0.1, walk: 460, dur: 0.8 }, { t: 0, expr: "joy" }, { t: w("b", "rick"), talk: 2.4 }]),
      C("negan", "Negan", 760, [{ t: 0, expr: "neutral" }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "yo") - 0.2} text="🐍 «*RICK NO SIRVE*»" color={RED} />
        <Card t={t} t0={w("b", "yo") - 0.2} t1={D("b") + 0.2} text="👑 «*YO PODRÍA LIDERAR*»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("spencer", "Spencer", 460, [{ t: 0, expr: "joy" }, { t: w("c", "agallas"), expr: "surprise" }]),
      C("negan", "Negan", 760, [{ t: 0, expr: "neutral" }, { t: w("c", "dice"), talk: 1.4 }, { t: w("c", "acaba"), expr: "anger" }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("c", "pantalla"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("c", "acaba")} t1={D("c") + 0.3} />
        <Card t={t} t0={0.2} t1={w("c", "acaba")} text="😈 «*NO TENÉS AGALLAS*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("rosita", "Rosita", 300, [{ t: 0, expr: "anger" }, { t: w("d", "saca"), pose: "point", dur: 99 }], { holding: (t) => (t > w("d", "saca") ? <Pistola /> : null) }),
      C("negan", "Negan", 800, [{ t: 0, expr: "neutral" }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("d", "dispara"), s: "shot", v: 0.8 }],
    shake: [[w("d", "dispara"), 10, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "bala") - 0.2} text="😤 *ROSITA NO AGUANTA MÁS*" color={RED} />
        <Card t={t} t0={w("d", "bala") - 0.2} t1={D("d") + 0.2} text="🔫 *UNA BALA DE EUGENE*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("negan", "Negan", 600, [{ t: 0, expr: "surprise" }, { t: 0.3, pose: "hold", dur: 1.6 }, { t: w("e", "enoja"), expr: "anger" }, { t: w("e", "enoja"), talk: 1 }], { facing: -1, holding: () => <Bate /> }),
      C("rosita", "Rosita", 260, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "negan") - 0.2} text="⚾ *¡LE PEGA A LUCILLE!*" />
        <Card t={t} t0={w("e", "negan") - 0.2} t1={D("e") + 0.2} text="😡 *NEGAN SE ENOJA*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("negan", "Negan", 760, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 1.2 }, { t: 0.2, pose: "point", dur: 1.2 }], { facing: -1, holding: () => <Bate /> }),
      C("arat", "Arat", 520, [{ t: 0, expr: "focus" }, { t: w("f", "dispara"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
      C("olivia", "Olivia", 220, [{ t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: w("f", "dispara"), s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("f", "dispara")} t1={D("f") + 0.3} />
        <Card t={t} t0={0.2} t1={w("f", "dispara")} text="⚠️ *ALGUIEN TIENE QUE PAGAR*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("eugene7", "Eugene", 500, [{ t: 0, expr: "surprise" }, { t: 0.4, walk: 1150, dur: 2.4 }]),
      C("negan", "Negan", 700, [{ t: 0, expr: "joy" }, { t: 0.6, walk: 1150, dur: 2.4 }], { holding: () => <Bate /> }),
      C("rick5", "Rick", 100, [hide(0), showAt(w("g", "rick")), { t: w("g", "rick"), walk: 300, dur: 0.6 }, { t: w("g", "ve"), expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "rick") - 0.2} text="⛓️ *SE LLEVAN A EUGENE*" color={RED} />
        <Card t={t} t0={w("g", "rick") - 0.2} t1={D("g") + 0.2} text="😨 *RICK VUELVE Y VE TODO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CeldaOscura t={t} open={t > w("h", "sale") ? 1 : 0} />,
    fx: ({ t }) => (t > w("h", "nota") && t < w("h", "sale") ? <W><g transform="translate(500 1700) scale(2)"><Nota /></g></W> : null),
    chars: [C("daryl7", "Daryl", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }, { t: w("h", "sale"), pose: "stand", dur: 99 }, { t: w("h", "sale"), move: { y: 1600 }, dur: 0.3 }, { t: w("h", "sale") + 0.4, walk: 1100, run: true, dur: 1 }], { y: 1640 })],
    sfx: [{ t: w("h", "sale"), s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "sale") - 0.2} text="📝 «*VETE AHORA*»" />
        <Card t={t} t0={w("h", "sale") - 0.2} t1={D("h") + 0.2} text="🏃 *DARYL SALE DE LA CELDA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Santuario t={t} />,
    under: ({ t }) => <W><Moto x={300 + Math.max(0, t - w("i", "moto")) * 400} /></W>,
    chars: [
      C("daryl7", "Daryl", 300, [{ t: 0, pose: "ride", dur: 99 }, { t: 0, expr: "focus" }, { t: w("i", "moto"), move: { x: 300 + (D("i") - w("i", "moto")) * 400 }, dur: D("i") - w("i", "moto") }]),
      C("jesus", "Jesús", 600, [{ t: 0, expr: "joy" }, { t: w("i", "moto"), walk: 1100, run: true, dur: 1.2 }]),
    ],
    sfx: [{ t: w("i", "moto"), s: "engine", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "toman") - 0.2} text="🥷 *JESÚS LO AYUDA*" />
        <Card t={t} t0={w("i", "toman") - 0.2} t1={D("i") + 0.2} text="🏍️ *¡ESCAPAN EN MOTO!*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("michonne", "Michonne", 260, [{ t: 0, expr: "focus" }, { t: w("j", "cientos"), expr: "surprise" }], { holding: () => <Katana /> }),
      C("salv1", "", 700, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle /> }),
      C("salv2", "", 880, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle /> }),
      C("salv1", "", 1040, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "cientos") - 0.2} text="👀 *MICHONNE ESPÍA*" />
        <Card t={t} t0={w("j", "cientos") - 0.2} t1={D("j") + 0.2} text="😨 «*NO PODEMOS SOLOS*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0, expr: "focus" }, { t: w("k", "tenemos"), talk: 1.4 }]),
      C("rick5", "Rick", 700, [{ t: 0, expr: "sadness" }, { t: w("k", "sí"), expr: "focus" }, { t: w("k", "sí"), talk: 0.6 }, { t: w("k", "sí"), pose: "point", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("k", "sí"), s: "boom", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "rick", 1) - 0.2} text="⚔️ «*TENEMOS QUE PELEAR*»" />
        <Card t={t} t0={w("k", "rick", 1) - 0.2} t1={D("k") + 0.2} text="🔥 *RICK DICE: SÍ*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("rick5", "Rick", 0, [{ t: 0.2, walk: 260, dur: 2 }, { t: 0, expr: "focus" }]),
      C("michonne", "Michonne", -100, [{ t: 0.3, walk: 420, dur: 2 }, { t: 0, expr: "focus" }]),
      C("carl6", "Carl", -200, [{ t: 0.4, walk: 560, dur: 2 }, { t: 0, expr: "focus" }]),
      C("rosita", "Rosita", -300, [{ t: 0.5, walk: 700, dur: 2 }, { t: 0, expr: "focus" }]),
      C("tara", "Tara", -400, [{ t: 0.6, walk: 840, dur: 2 }, { t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "ahí") - 0.2} text="🏰 *TODOS A HILLTOP*" />
        <Card t={t} t0={w("l", "ahí") - 0.2} t1={D("l") + 0.2} text="🚪 *ALGUIEN LOS ESPERA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("maggie6", "Maggie", 280, [{ t: 0, expr: "joy" }]),
      C("daryl7", "Daryl", 720, [hide(0), showAt(w("m", "daryl")), { t: 0, expr: "joy" }], { facing: -1 }),
      C("rick5", "Rick", 500, [{ t: 0, expr: "joy" }, { t: w("m", "abraza"), walk: 620, dur: 0.5 }]),
    ],
    sfx: [{ t: w("m", "maggie"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "daryl") - 0.2} text="💛 *¡ES MAGGIE!*" />
        <Card t={t} t0={w("m", "daryl") - 0.2} t1={D("m") + 0.2} text="🫂 *Y DARYL, A SALVO*" />
      </>
    ),
  },
};

export const w7c8: HorrorDef = {
  id: "w7c8",
  audio: T.audio,
  scenes,
  hook: "Negan esperó a Rick… y alguien lo traicionó.",
  hookScene: "d",
  hookAt: w("d", "dispara"),
  hookSfx: "shot",
  question: "¿Este fue el mejor final de mitad de temporada? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T7 · CAP 8",
  dyn: true,
};

void PasilloBase;
