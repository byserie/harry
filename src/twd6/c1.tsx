import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Bocina, Cantera, Moto, RutaFila } from "./sets7";
import data from "../data/w6c1.audio.json";

const T = tools(data, "w6c1");
const { w, D } = T;

const Plano = () => (
  <W>
    <g transform="translate(540 1500)" stroke="#141418" strokeWidth={5}>
      <rect x={-260} y={-140} width={520} height={280} fill="#efe6c8" />
      <path d="M -200 80 Q -60 -100 60 0 T 220 -80" stroke="#c0392b" strokeWidth={10} fill="none" strokeDasharray="24 14" />
      <circle cx={-200} cy={80} r={22} fill="#8a7a62" />
      <rect x={180} y={-110} width={60} height={50} fill="#5a8a3a" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, pose: "hold", dur: 99 }, { t: w("a", "encuentran"), expr: "surprise" }]),
      C("morgan5", "Morgan", 640, [{ t: 0, expr: "neutral" }, { t: w("a", "encuentran"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌲 *RICK Y MORGAN, AFUERA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Cantera t={t} />,
    chars: [],
    sfx: [{ t: 0.3, s: "rumble", v: 0.6 }, { t: w("b", "rompiendo"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "encerrados") - 0.2} text="😱 *MILES DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("b", "encerrados") - 0.2} t1={D("b") + 0.2} text="🚛 *LOS CAMIONES SE ROMPEN*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    fx: () => <Plano />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0.2, pose: "point", dur: 3 }, { t: 0.2, talk: 3 }, { t: 0, expr: "focus" }]),
      C("woodbury1", "", 760, [{ t: w("c", "muchos"), expr: "surprise" }], { facing: -1 }),
      C("spencer", "Spencer", 900, [{ t: w("c", "muchos"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "fila") - 0.2} text="🗺️ *EL PLAN DE RICK*" />
        <Card t={t} t0={w("c", "fila") - 0.2} t1={D("c") + 0.2} text="🚶 *UN DESFILE DE MUERTOS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("carter", "Carter", 360, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "anger" }, { t: w("d", "rick"), expr: "surprise" }, { t: w("d", "rick"), pose: "armsUp", dur: 99 }]),
      C("rick5", "Rick", 820, [{ t: w("d", "rick") - 0.2, walk: 700, dur: 0.8 }, { t: w("d", "enfrenta"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, holding: (t) => (t > w("d", "enfrenta") ? <Pistola /> : null) }),
    ],
    sfx: [{ t: w("d", "enfrenta"), s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "rick") - 0.2} text="🤫 *CARTER PLANEA ALGO*" color={RED} />
        <Card t={t} t0={w("d", "rick") - 0.2} t1={D("d") + 0.2} text="🔫 *RICK LO ESCUCHÓ TODO*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("carter", "Carter", 360, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }]),
      C("rick5", "Rick", 600, [{ t: 0.2, talk: 3 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
      C("morgan5", "Morgan", 880, [{ t: w("e", "morgan"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "morgan") - 0.2} text="⚠️ «*NO TE VOY A PERDONAR*»" color={RED} />
        <Card t={t} t0={w("e", "morgan") - 0.2} t1={D("e") + 0.2} text="😔 *MORGAN NO LO RECONOCE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <RutaFila t={t} n={30} />,
    under: () => <W><Moto x={300} /></W>,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0, pose: "ride", dur: 99 }, { t: 0, expr: "focus" }]),
      C("sasha", "Sasha", 620, [{ t: 0, expr: "focus" }]),
      C("abraham", "Abraham", 800, [{ t: 0, expr: "joy" }]),
    ],
    sfx: [{ t: 0.3, s: "engine", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "muertos") - 0.2} text="🏍️ *EMPIEZA EL PLAN*" />
        <Card t={t} t0={w("f", "muertos") - 0.2} t1={D("f") + 0.2} text="🧟 *LOS MUERTOS LOS SIGUEN*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <RutaFila t={t} n={45} />,
    chars: [
      C("glenn4", "Glenn", 160, [{ t: w("g", "golpeando"), pose: "armsUp", dur: 0.5 }, { t: w("g", "golpeando") + 1, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "focus" }]),
      C("michonne", "Michonne", 920, [{ t: w("g", "golpeando") + 0.5, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "golpeando"), s: "clank", v: 0.5 }, { t: w("g", "golpeando") + 0.5, s: "clank", v: 0.5 }, { t: w("g", "golpeando") + 1, s: "clank", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "todo") - 0.2} text="🥁 *GUIANDO DESDE LOS COSTADOS*" />
        <Card t={t} t0={w("g", "todo") - 0.2} t1={D("g") + 0.2} text="👍 *TODO VA BIEN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <RutaFila t={t} n={30} />,
    chars: [
      C("carter", "Carter", 520, [{ t: w("h", "muerde"), expr: "surprise" }, { t: w("h", "grita"), talk: 1.4 }, { t: w("h", "grita"), pose: "armsUp", dur: 1.4 }]),
      C("rick5", "Rick", 300, [{ t: w("h", "rick") - 0.4, walk: 420, dur: 0.6 }, { t: 0, expr: "focus" }]),
    ],
    sfx: [{ t: w("h", "grita"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "rick") + 0.3} t1={D("h") + 0.2} />
        <Card t={t} t0={0.2} t1={w("h", "rick")} text="📢 *CARTER GRITA Y GRITA*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <RutaFila t={t} n={30} />,
    chars: [
      C("rick5", "Rick", 420, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "anger" }]),
      C("glenn4", "Glenn", 700, [{ t: 0, expr: "sadness" }], { facing: -1 }),
      C("spencer", "Spencer", 880, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "nadie") - 0.2} text="🗣️ «*ESTO ES LO QUE PASA AFUERA*»" />
        <Card t={t} t0={w("i", "nadie") - 0.2} t1={D("i") + 0.2} text="🤐 *NADIE DICE NADA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} />,
    fx: ({ t }) => <W><Bocina t={t} k={t > w("j", "suena") ? 1 : 0} /></W>,
    chars: [],
    sfx: [
      { t: w("j", "suena"), s: "horn", v: 0.7 },
      { t: w("j", "suena") + 1.5, s: "horn", v: 0.7 },
      { t: w("j", "bocina", 1), s: "horn", v: 0.7 },
    ],
    shake: [[w("j", "suena"), 10, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "bocina", 1) - 0.2} text="📯 *¡UNA BOCINA!*" color={RED} />
        <Card t={t} t0={w("j", "bocina", 1) - 0.2} t1={D("j") + 0.2} text="🔊 *QUE NO PARA*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <RutaFila t={t} n={45} />,
    chars: [...zs(4, 1100, 700, w("k", "mitad"), 3, { gap: 160 })],
    sfx: [{ t: 0.2, s: "horn", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "mitad") - 0.2} text="👂 *LOS MUERTOS ESCUCHAN*" />
        <Card t={t} t0={w("k", "mitad") - 0.2} t1={D("k") + 0.2} text="↩️ *SE DAN VUELTA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <RutaFila t={t} n={20} dusk />,
    chars: [C("rick5", "Rick", 540, [{ t: 0.2, look: -1 }, { t: w("l", "atacando"), expr: "surprise" }, { t: w("l", "lejos"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "atacando") - 0.2} text="😨 *RICK MIRA PARA ATRÁS*" />
        <Card t={t} t0={w("l", "atacando") - 0.2} t1={D("l") + 0.2} text="🏘️ *¡ATACAN ALEXANDRIA!*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    fx: ({ t }) => <W><Bocina t={t} /></W>,
    chars: [...zs(5, -150, 300, 0.4, 5, { gap: 120 })],
    sfx: [{ t: 0.3, s: "horn", v: 0.5 }, { t: w("m", "miles"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "miles") - 0.2} text="📯 *LA BOCINA SIGUE*" />
        <Card t={t} t0={w("m", "miles") - 0.2} t1={D("m") + 0.2} text="🧟 *MILES VAN A ALEXANDRIA*" color={RED} />
      </>
    ),
  },
};

void lie;

export const w6c1: HorrorDef = {
  id: "w6c1",
  audio: T.audio,
  scenes,
  hook: "Había miles de muertos en una cantera… y Rick tenía un plan.",
  hookScene: "b",
  hookAt: w("b", "miles"),
  hookSfx: "boom",
  question: "¿El plan de Rick era una locura? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T6 · CAP 1",
  dyn: true,
};
