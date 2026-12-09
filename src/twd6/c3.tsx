import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Machete } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Ruinas } from "../twd5/sets6";
import { Callejon, CasaRodante, RutaFila } from "./sets7";
import data from "../data/w6c3.audio.json";

const T = tools(data, "w6c3");
const { w, D } = T;

const Radio = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-60} width={34} height={60} rx={6} fill="#2a2a2a" />
    <line x1={8} y1={-60} x2={8} y2={-90} strokeWidth={4} />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <RutaFila t={t} n={20} />,
    chars: [
      C("rick5", "Rick", 260, [{ t: 0.2, walk: 380, dur: 2 }, { t: 0, expr: "focus" }]),
      C("glenn4", "Glenn", 480, [{ t: 0.2, walk: 600, dur: 2 }]),
      C("michonne", "Michonne", 700, [{ t: 0.2, walk: 820, dur: 2 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏃 *VOLVER A CASA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("glenn4", "Glenn", 380, [{ t: w("b", "idea"), pose: "pointUp", dur: 1.2 }, { t: w("b", "idea") - 0.1, talk: 2 }, { t: 0, expr: "joy" }]),
      C("nicholas", "Nicholas", 660, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "va") - 0.2} text="💡 *PRENDER FUEGO UN DEPÓSITO*" />
        <Card t={t} t0={w("b", "va") - 0.2} t1={D("b") + 0.2} text="👥 *GLENN Y NICHOLAS*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Callejon t={t} crowd={0} />,
    chars: [
      C("glenn4", "Glenn", 380, [{ t: w("c", "tarde"), expr: "sadness" }, { t: w("c", "rodean"), expr: "surprise" }]),
      C("nicholas", "Nicholas", 600, [{ t: w("c", "rodean"), expr: "surprise" }], { facing: -1 }),
      ...zs(3, 1100, 860, w("c", "rodean"), 1.6, {}),
      ...zs(2, -100, 140, w("c", "rodean") + 0.2, 1.6, {}),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "rodean") - 0.2} text="⏰ *LLEGAN TARDE*" />
        <Card t={t} t0={w("c", "rodean") - 0.2} t1={D("c") + 0.2} text="🧟 *RODEADOS EN UN CALLEJÓN*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Callejon t={t} />,
    chars: [
      C("glenn4", "Glenn", 450, [{ t: 0, expr: "surprise" }], { y: 1110 }),
      C("nicholas", "Nicholas", 630, [{ t: 0, expr: "surprise" }], { y: 1110, facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "roar", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "abajo") - 0.2} text="🗑️ *ARRIBA DEL CONTENEDOR*" />
        <Card t={t} t0={w("d", "abajo") - 0.2} t1={D("d") + 0.2} text="😱 *CIENTOS DE MUERTOS ABAJO*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Callejon t={t} />,
    chars: [
      C("glenn4", "Glenn", 450, [{ t: 0, expr: "surprise" }], { y: 1110 }),
      C("nicholas", "Nicholas", 630, [{ t: w("e", "gracias") - 0.1, talk: 0.8 }, { t: 0, expr: "sadness" }], { y: 1110, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("e", "rinde") + 0.3} t1={D("e") + 0.2} />
        <Card t={t} t0={0.2} t1={w("e", "rinde") + 0.2} text="💬 «*GRACIAS*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Callejon t={t} />,
    chars: [C("glenn4", "Glenn", 450, [{ t: 0, expr: "surprise" }, { t: w("f", "cae", 1), move: { y: 1650 }, dur: 0.5 }, { t: w("f", "grita") - 0.1, talk: 1.2 }], { y: 1110 })],
    sfx: [{ t: w("f", "cae", 1), s: "crash", v: 0.8 }],
    shake: [[w("f", "cae", 1), 20, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "cae", 1) - 0.2} text="⬇️ *NICHOLAS LO EMPUJA AL CAER*" color={RED} />
        <Card t={t} t0={w("f", "cae", 1) - 0.2} t1={D("f") + 0.2} text="😱 *GLENN, ENTRE LOS MUERTOS*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Callejon t={t} crowd={1.4} />,
    chars: [],
    sfx: [{ t: w("g", "grita"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("g", "corta")} t1={D("g") + 0.2} />
        <Card t={t} t0={0.2} t1={w("g", "corta")} text="❓ *¿GLENN ESTÁ VIVO?*" color={RED} />
        <Card t={t} t0={w("g", "nadie")} t1={D("g") + 0.2} text="❓ *NADIE LO SABE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CasaRodante t={t} />,
    chars: [C("rick5", "Rick", -100, [{ t: 0.2, walk: 260, run: true, dur: 2.4 }, { t: 0, expr: "focus" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "llega") - 0.2} text="🏃 *RICK CORRE SOLO*" />
        <Card t={t} t0={w("h", "llega") - 0.2} t1={D("h") + 0.2} text="🚐 *LA CASA RODANTE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaRodante t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: w("i", "pelea"), pose: "armsUp", dur: 0.5 }, { t: w("i", "pelea") + 0.9, pose: "point", dur: 0.5 }, { t: 0, expr: "anger" }, { t: w("i", "arranca"), expr: "surprise" }], { holding: () => <Machete /> }),
      C("lobo", "", 640, [{ ...lie(-90), t: w("i", "mata") }], { facing: -1 }),
      C("lobo", "", 160, [{ ...lie(90), t: w("i", "mata") + 0.3 }]),
    ],
    sfx: [{ t: w("i", "pelea"), s: "hit", v: 0.7 }, { t: w("i", "mata"), s: "hit", v: 0.7 }, { t: w("i", "arranca"), s: "engine", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "arranca") - 0.4} text="🐺 *¡LOS LOBOS!*" color={RED} />
        <Card t={t} t0={w("i", "arranca") - 0.4} t1={D("i") + 0.2} text="🔧 *NO ARRANCA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <RutaFila t={t} n={20} />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0.2, pose: "point", dur: 1.4 }, { t: 0, expr: "focus" }], { holding: () => <Katana /> }),
      C("spencer", "Spencer", 620, [{ t: 0, expr: "surprise" }]),
      C("woodbury1", "", 820, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pierden") - 0.2} text="⚔️ *MICHONNE LOS GUÍA*" />
        <Card t={t} t0={w("j", "pierden") - 0.2} t1={D("j") + 0.2} text="😔 *NO SABEN PELEAR*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaRodante t={t} crowd={1.2} />,
    chars: [C("rick5", "Rick", 860, [{ t: 0, expr: "surprise" }, { t: w("k", "cierra"), expr: "sleep" }])],
    sfx: [{ t: w("k", "miles"), s: "rumble", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "miles") - 0.2} text="🚐 *RICK, ENCERRADO*" />
        <Card t={t} t0={w("k", "miles") - 0.2} t1={D("k") + 0.2} text="🧟 *LA HORDA PASA AL LADO*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <RutaFila t={t} n={0} dusk />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0, expr: "sadness" }]),
      C("maggie", "Maggie", 640, [{ t: w("l", "llegan"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "michonne") - 0.2} text="❓ *¿Y GLENN?*" />
        <Card t={t} t0={w("l", "michonne") - 0.2} t1={D("l") + 0.2} text="💔 *LLEGAN SIN ÉL*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasaRodante t={t} night crowd={1.4} />,
    chars: [C("rick5", "Rick", 860, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { holding: () => <Radio /> })],
    sfx: [{ t: w("m", "radio"), s: "static", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "glenn") - 0.2} text="📻 *RICK, SOLO Y RODEADO*" />
        <Card t={t} t0={w("m", "glenn") - 0.2} t1={D("m") + 0.2} text="❓ *A GLENN NADIE LO VIO MÁS*" color={RED} />
      </>
    ),
  },
};

void Pistola;
void W;

export const w6c3: HorrorDef = {
  id: "w6c3",
  audio: T.audio,
  scenes,
  hook: "Glenn quedó atrapado arriba de un contenedor… rodeado de muertos.",
  hookScene: "d",
  hookAt: w("d", "abajo"),
  hookSfx: "boom",
  question: "¿Glenn sobrevivió? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T6 · CAP 3",
  dyn: true,
};
