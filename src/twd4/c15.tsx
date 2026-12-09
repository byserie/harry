import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, zs } from "../twd3/kit";
import { Foto } from "../twd3/sets4";
import { Terminus, Tunel, Vias } from "./sets5";
import data from "../data/w4c15.audio.json";

const T = tools(data, "w4c15");
const { w, D } = T;

const Cartel = () => (
  <W>
    <g transform="translate(820 1200)" stroke="#141418" strokeWidth={6}>
      <rect x={-14} y={0} width={28} height={460} fill="#6a5a4a" />
      <rect x={-200} y={-120} width={400} height={160} rx={8} fill="#e8e0c8" />
      <text x={0} y={-50} fontSize={40} fontWeight={800} textAnchor="middle" fill="#c83a3a" stroke="none">GLENN → TERMINUS</text>
      <text x={0} y={0} fontSize={34} fontWeight={800} textAnchor="middle" fill="#3a3a3a" stroke="none">— MAGGIE</text>
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Vias t={t} />,
    chars: [
      C("glenn4", "Glenn", 160, [{ t: w("a", "ahora"), walk: 300, dur: 4 }]),
      C("tara", "Tara", 300, [{ t: w("a", "ahora"), walk: 440, dur: 4 }]),
      C("abraham", "Abraham", 480, [{ t: w("a", "ahora"), walk: 620, dur: 4 }], { holding: () => <Rifle /> }),
      C("rosita", "Rosita", 640, [{ t: w("a", "ahora"), walk: 780, dur: 4 }]),
      C("eugene", "Eugene", 800, [{ t: w("a", "ahora"), walk: 940, dur: 4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔎 *BUSCANDO A MAGGIE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Vias t={t} />,
    fx: () => <Cartel />,
    chars: [C("glenn4", "Glenn", 420, [{ t: w("b", "sonríe"), expr: "joy" }, { t: w("b", "sonríe"), pose: "cheer", dur: 1.2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "sonríe") - 0.2} text="🪧 *LOS CARTELES DE MAGGIE*" />
        <Card t={t} t0={w("b", "sonríe") - 0.2} t1={D("b") + 0.2} text="😊 GLENN *SONRÍE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Vias t={t} />,
    chars: [
      C("abraham", "Abraham", 320, [{ t: 0.2, talk: 1.6 }, { t: w("c", "discuten"), pose: "point", dur: 1 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("glenn4", "Glenn", 620, [{ t: w("c", "glenn") - 0.1, talk: 1 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("eugene", "Eugene", 860, [{ t: w("c", "ayudando"), pose: "shrug", dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "pero") - 0.2} text="🏛️ WASHINGTON VS *TERMINUS*" />
        <Card t={t} t0={w("c", "pero") - 0.2} t1={D("c") + 0.2} text="🍄 EUGENE *AYUDA A GLENN*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Vias t={t} dusk />,
    chars: [
      C("abraham", "Abraham", 300, [{ t: 0.2, talk: 3 }, { t: 0.2, pose: "point", dur: 2 }]),
      C("eugene", "Eugene", 560, [{ t: w("d", "asiente"), pose: "hold", dur: 99 }, { t: 0, expr: "focus" }]),
      C("rosita", "Rosita", 820, [{ t: w("d", "ríe"), pose: "cheer", dur: 1.4 }, { t: w("d", "ríe"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "asiente") - 0.2} text="🌎 «*EL MÁS IMPORTANTE DEL MUNDO*»" />
        <Card t={t} t0={w("d", "asiente") - 0.2} t1={D("d") + 0.2} text="🥫 *COMIENDO DE UNA LATA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Vias t={t} sign />,
    chars: [
      C("maggie", "Maggie", 300, [{ t: w("e", "corre"), run: true, walk: 1100, dur: 2 }, { t: 0, expr: "joy" }]),
      C("sasha", "Sasha", 160, [{ t: w("e", "sigue"), run: true, walk: 900, dur: 2.4 }], { holding: () => <Rifle /> }),
      C("bob", "Bob", 60, [{ t: w("e", "bob") - 0.2, walk: 600, dur: 2.4 }, { t: w("e", "bob"), talk: 1.6 }, { t: 0, expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "corre") - 0.2} text="🪧 *CARTELES DE TERMINUS*" />
        <Card t={t} t0={w("e", "corre") - 0.2} t1={D("e") + 0.2} text="🏃‍♀️ MAGGIE, *CON ESPERANZA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Tunel t={t} light={0} />,
    chars: [
      C("glenn4", "Glenn", 400, [{ t: 0.2, walk: 560, dur: 2 }, { t: 0, expr: "focus" }]),
      C("tara", "Tara", 260, [{ t: 0.3, walk: 400, dur: 2 }, { t: w("f", "lastima"), pose: "cower", dur: 1 }, { t: w("f", "lastima"), expr: "sadness" }]),
    ],
    sfx: [{ t: w("f", "lastima"), s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "tara") - 0.2} text="🚇 *UN TÚNEL OSCURO*" />
        <Card t={t} t0={w("f", "tara") - 0.2} t1={D("f") + 0.2} text="🦵 TARA *SE LASTIMA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Tunel t={t} light={0} />,
    chars: [
      ...zs(5, 1400, 760, 0.2, 5),
      C("glenn4", "Glenn", 380, [{ t: w("g", "toman"), expr: "sadness" }, { t: 0, expr: "surprise" }]),
      C("tara", "Tara", 520, [{ t: w("g", "toman"), expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "roar", v: 0.6 }, { t: w("g", "toman"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "balas") - 0.2} text="🧟‍♂️ *CIENTOS DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("g", "balas") - 0.2} t1={D("g") + 0.2} text="🤝 SIN BALAS… *SE TOMAN DE LA MANO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Tunel t={t} light={t > w("h", "luces") ? 1 : 0} />,
    chars: [
      ...zs(4, 600, 600, 0, 1, { hideAt: w("h", "disparos") + 0.8 }),
      C("maggie", "Maggie", 1300, [{ t: w("h", "maggie") - 0.4, walk: 900, dur: 0.6 }, { t: w("h", "maggie"), pose: "point", dur: 2 }], { facing: -1, holding: () => <Pistola /> }),
      C("sasha", "Sasha", 1400, [{ t: w("h", "sasha") - 0.4, walk: 1040, dur: 0.6 }, { t: w("h", "sasha"), pose: "point", dur: 2 }], { facing: -1, holding: () => <Rifle /> }),
      C("abraham", "Abraham", 1500, [{ t: w("h", "abraham") - 0.4, walk: 1180, dur: 0.6 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("h", "disparos"), s: "shot", v: 0.8 }, { t: w("h", "disparos") + 0.3, s: "shot", v: 0.8 }, { t: w("h", "disparos") + 0.6, s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "maggie") - 0.2} text="💡 ¡LUCES Y *DISPAROS*!" />
        <Card t={t} t0={w("h", "maggie") - 0.2} t1={D("h") + 0.2} text="🦸‍♀️ *¡MAGGIE!*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Tunel t={t} light={1} />,
    fx: ({ t }) => (t > w("i", "besan") && t < w("i", "besan") + 2 ? <W><text x={540} y={980} fontSize={110} textAnchor="middle">❤️</text></W> : null),
    chars: [
      C("glenn4", "Glenn", 200, [{ t: w("i", "corren"), run: true, walk: 470, dur: 0.8 }, { t: w("i", "abrazan"), pose: "hold", dur: 99 }, { t: 0, expr: "joy" }]),
      C("maggie", "Maggie", 880, [{ t: w("i", "corren"), run: true, walk: 610, dur: 0.8 }, { t: w("i", "abrazan"), pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "besan"), s: "sparkle", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "abrazan") - 0.2} text="👀 *SE MIRAN*" />
        <Card t={t} t0={w("i", "abrazan") - 0.2} t1={D("i") + 0.2} text="💑 *EL REENCUENTRO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Vias t={t} />,
    chars: [
      C("glenn4", "Glenn", 400, [{ t: 0.2, pose: "hold", dur: 1.6 }, { t: 0, expr: "joy" }], { holding: (t) => (t < w("j", "quema") ? <Foto /> : null) }),
      C("maggie", "Maggie", 640, [{ t: w("j", "dice") - 0.1, talk: 3 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "quema"), s: "fire", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "quema") - 0.2} text="📷 *LA FOTO QUE GUARDÓ*" />
        <Card t={t} t0={w("j", "quema") - 0.2} t1={D("j") + 0.2} text="🔥 «*AHORA ESTAMOS JUNTOS*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Vias t={t} dusk />,
    chars: [
      C("eugene", "Eugene", 380, [{ t: 0.2, talk: 4 }, { t: 0, expr: "sadness" }]),
      C("glenn4", "Glenn", 680, [{ t: w("k", "glenn", 1) - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "glenn", 1) - 0.2} text="🧠 «*SOLO SÉ PENSAR*»" />
        <Card t={t} t0={w("k", "glenn", 1) - 0.2} t1={D("k") + 0.2} text="👍 «*ESO TAMBIÉN SIRVE*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Terminus t={t} />,
    chars: [
      C("glenn4", "Glenn", 160, [{ t: 0.2, walk: 300, dur: 2 }]),
      C("maggie", "Maggie", 300, [{ t: 0.2, walk: 440, dur: 2 }]),
      C("mary", "Mary", 820, [{ t: w("l", "mary"), pose: "wave", dur: 1 }, { t: 0, expr: "joy" }, { t: w("l", "ofrece"), pose: "hold", dur: 2 }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "demasiado"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "mary") - 0.2} text="🌻 *TERMINUS*" />
        <Card t={t} t0={w("l", "mary") - 0.2} t1={w("l", "demasiado") - 0.2} text="🍖 MARY *LES OFRECE COMIDA*" />
        <Card t={t} t0={w("l", "demasiado") - 0.2} t1={D("l") + 0.2} text="😨 *DEMASIADO TRANQUILO*" color={RED} />
      </>
    ),
  },
};

export const w4c15: HorrorDef = {
  id: "w4c15",
  audio: T.audio,
  scenes,
  hook: "Glenn y Maggie se reencontraron… en un túnel lleno de muertos.",
  hookScene: "g",
  hookAt: 0.3,
  hookSfx: "roar",
  question: "¿El reencuentro más lindo de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 16 👆",
  part: "T4 · CAP 15",
  dyn: true,
};
