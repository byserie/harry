import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { BosqueNoche, Ruta } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, hide, showAt } from "./kit";
import { CuartoTortura, Deposito, Foso, Martillo, MuroWoodbury, Negro, PrisionLejos, Woodbury } from "./sets4";
import data from "../data/w3c14.audio.json";

const T = tools(data, "w3c14");
const { w, D } = T;

const Bidon = () => <g><rect x={0} y={-50} width={40} height={56} rx={6} fill="#c8302a" stroke="#1b1b2f" strokeWidth={3} /><rect x={26} y={-62} width={10} height={14} fill="#2a2a2a" /></g>;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Woodbury t={t} />,
    chars: [
      C("andrea", "Andrea", 400, [{ t: 0, expr: "neutral" }, { t: w("a", "verdad"), expr: "surprise" }, { t: w("a", "verdad"), pose: "surprised", dur: 1.6 }]),
      C("milton", "Milton", 660, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😨 *LOS VA A MATAR IGUAL*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("milton", "Milton", 160, [{ t: 0.2, pose: "point", dur: 2 }, { t: 0, expr: "sadness" }]),
      C("andrea", "Andrea", 380, [{ t: w("b", "silla"), expr: "surprise" }, { t: w("b", "aire"), pose: "cower", dur: 99 }]),
    ],
    sfx: [{ t: w("b", "cadenas"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "gobernador") - 0.2} text="🚪 *UN CUARTO ESCONDIDO*" />
        <Card t={t} t0={w("b", "gobernador") - 0.2} t1={D("b") + 0.2} text="⛓️ *PREPARADO PARA MICHONNE*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <MuroWoodbury t={t} />,
    chars: [
      C("andrea", "Andrea", 300, [{ t: w("c", "corriendo"), walk: 1500, dur: 2, run: true }, { t: 0, expr: "focus" }]),
      C("soldado3", "", 900, [{ t: w("c", "vio"), look: -1 }, { t: w("c", "vio"), expr: "surprise" }], { facing: -1, y: 1080, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "vio") - 0.2} text="🏃‍♀️ *ANDREA ESCAPA*" />
        <Card t={t} t0={w("c", "vio") - 0.2} t1={D("c") + 0.2} text="👀 *ALGUIEN LA VIO*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [
      C("andrea", "Andrea", 200, [{ t: w("d", "andrea"), walk: 700, dur: 2, run: true }, { t: 0, expr: "surprise" }, { t: w("d", "escondiéndose"), pose: "cower", dur: 99 }]),
      C("gob2", "", 1300, [{ t: 0.4, walk: 1100, dur: 2 }, { t: 0, expr: "anger" }], { facing: -1, opacity: 0.4 }),
    ],
    sfx: [{ t: w("d", "camioneta"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <div style={{ position: "absolute", left: 0, right: 0, top: 900, height: 600, background: "radial-gradient(ellipse at 90% 50%, rgba(255,240,170,0.45), rgba(0,0,0,0) 60%)" }} />
        <Card t={t} t0={0.2} t1={w("d", "andrea") - 0.2} text="🚙 *LA BUSCA SOLO*" color={RED} />
        <Card t={t} t0={w("d", "andrea") - 0.2} t1={D("d") + 0.2} text="🌲 *SE ESCONDE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Deposito t={t} door={t > w("e", "entra") ? 1 : 0} />,
    chars: [C("andrea", "Andrea", 100, [{ t: w("e", "entra"), walk: 460, dur: 1.4 }, { t: w("e", "frena"), expr: "surprise" }, { t: 0, expr: "focus" }])],
    sfx: [{ t: w("e", "frena"), s: "engine", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "frena") - 0.4} text="🏭 *UN DEPÓSITO ABANDONADO*" />
        <Card t={t} t0={w("e", "frena") - 0.4} t1={D("e") + 0.2} text="😰 *LA CAMIONETA FRENA*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Deposito t={t} door={1} />,
    chars: [
      C("gob2", "Gobernador", -200, [{ t: 0.2, walk: 260, dur: 3 }, { t: 0, expr: "joy" }], { holding: () => <Pistola /> }),
      C("andrea", "Andrea", 760, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "silbando"), s: "whistle", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "andrea") - 0.2} text="🎵 *ENTRA SILBANDO*" color={RED} />
        <Card t={t} t0={w("f", "andrea") - 0.2} t1={D("f") + 0.2} text="🤫 *SIN RESPIRAR*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Deposito t={t} door={1} />,
    chars: [
      C("gob2", "Gobernador", 200, [{ t: 0.2, walk: 440, dur: 2 }, { t: w("g", "escucha"), look: 1 }, { t: w("g", "andrea") - 0.1, talk: 2.4 }, { t: 0, expr: "joy" }], { holding: () => <Pistola /> }),
      C("andrea", "Andrea", 800, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.4, s: "whistle", v: 0.5 }, { t: w("g", "silba"), s: "whistle", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "andrea") - 0.2} text="👂 *SE PARA. ESCUCHA.*" />
        <Card t={t} t0={w("g", "andrea") - 0.2} t1={D("g") + 0.2} text="😈 «*NO TENÉS A DÓNDE IR*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Deposito t={t} door={1} />,
    chars: [C("andrea", "Andrea", 500, [{ t: 0.2, walk: 820, dur: 1.6 }, { t: w("h", "trabada"), pose: "hold", dur: 1.4 }, { t: w("h", "gruñidos"), expr: "surprise" }, { t: 0, expr: "focus" }])],
    sfx: [{ t: 0.3, s: "step", v: 0.5 }, { t: w("h", "gruñidos"), s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "gruñidos") - 0.2} text="🪜 *SUBE LA ESCALERA*" />
        <Card t={t} t0={w("h", "gruñidos") - 0.2} t1={D("h") + 0.2} text="🧟 *MUERTOS DEL OTRO LADO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Deposito t={t} door={1} />,
    chars: [
      C("andrea", "Andrea", 860, [{ t: 0, expr: "focus" }, { t: w("i", "abre"), pose: "hold", dur: 1 }, { t: w("i", "abre") + 0.4, move: { x: 1000 }, dur: 0.3 }], { facing: -1 }),
      C("gob2", "Gobernador", 300, [{ t: 0.2, walk: 620, dur: w("i", "abre") - 0.4 }, { t: w("i", "muertos"), expr: "surprise" }, { t: w("i", "muertos"), pose: "cower", dur: 99 }], { holding: () => <Pistola /> }),
      ...[0, 1, 2].map((i) => C(["zombi1", "zombi3", "zombi5"][i] as "zombi1", "", 900 + i * 60, [hide(0), showAt(w("i", "muertos") + i * 0.2), { t: w("i", "muertos") + i * 0.2, walk: 700 + i * 40, dur: 0.8 }], { facing: -1 })),
    ],
    sfx: [{ t: w("i", "abre"), s: "crash", v: 0.8 }, { t: w("i", "muertos"), s: "roar", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "abre") - 0.2} text="⏱️ *EL ÚLTIMO SEGUNDO*" />
        <Card t={t} t0={w("i", "abre") - 0.2} t1={D("i") + 0.2} text="🧟 *¡LOS LARGA ENCIMA DE ÉL!*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Deposito t={t} door={1} />,
    chars: [
      C("gob2", "Gobernador", 600, [{ t: 0, pose: "point", dur: 99 }, { t: 0, expr: "anger" }, { t: 0.2, talk: 1.5 }], { holding: () => <Pistola /> }),
      C("zombi1", "", 760, [{ t: 0.6, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("zombi3", "", 860, [], { facing: -1 }),
      C("andrea", "Andrea", 1000, [{ t: w("j", "andrea"), walk: 1600, dur: 1.6, run: true }, { t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: 0.4, s: "shot", v: 0.7 }, { t: 0.9, s: "shot", v: 0.7 }, { t: 1.4, s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "andrea") - 0.2} text="🔫 *PELEA, DISPARA, GRITA*" color={RED} />
        <Card t={t} t0={w("j", "andrea") - 0.2} t1={D("j") + 0.2} text="🏃‍♀️ *ANDREA SE ESCAPA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Foso t={t} night={false} />,
    chars: [
      C("tyreese", "Tyreese", 300, [{ t: 0, expr: "surprise" }, { t: w("k", "desconfiar"), expr: "anger" }], { holding: () => <Martillo /> }),
      C("sasha", "Sasha", 140, [{ t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: 0.5, s: "roar", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "tyreese", 1) - 0.2} text="🕳️ *EL FOSO DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("k", "tyreese", 1) - 0.2} t1={D("k") + 0.2} text="🤨 *TYREESE DESCONFÍA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Foso t={t} fire={t > w("l", "prende") ? Math.min(1, (t - w("l", "prende")) / 1.5) : 0} />,
    chars: [C("milton", "Milton", 300, [{ t: 0.2, walk: 480, dur: 1.4 }, { t: w("l", "prende") - 0.3, pose: "hold", dur: 0.6 }, { t: w("l", "prende") + 0.5, walk: 160, dur: 1.2 }, { t: 0, expr: "focus" }, { t: w("l", "llamas"), expr: "joy" }], { holding: (t) => (t < w("l", "prende") ? <Bidon /> : null) })],
    sfx: [{ t: w("l", "prende"), s: "fire", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "prende") - 0.2} text="⛽ *MILTON Y UN BIDÓN*" />
        <Card t={t} t0={w("l", "prende") - 0.2} t1={D("l") + 0.2} text="🔥 *¡SE QUEMA EL PLAN!*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <PrisionLejos t={t} walkers={0} />,
    chars: [
      C("andrea", "Andrea", 100, [{ t: 0.3, walk: 600, dur: D("m") - 1, run: true }, { t: 0, expr: "sadness" }]),
      C("rick3", "Rick", 880, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "focus" }], { y: 1050, s: 0.6 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "rick") - 0.2} text="😮‍💨 *¡LLEGA A LA PRISIÓN!*" />
        <Card t={t} t0={w("m", "rick") - 0.2} t1={D("m") + 0.2} text="🔭 *RICK MIRA PARA EL OTRO LADO*" color={RED} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <PrisionLejos t={t} walkers={0} />,
    chars: [
      C("andrea", "Andrea", 600, [{ t: w("n", "levanta"), pose: "wave", dur: 99 }, { t: 0, expr: "joy" }, { t: w("n", "agarra"), expr: "surprise" }, { t: w("n", "agarra") + 0.3, move: { x: 520 }, dur: 0.3 }]),
      C("gob2", "Gobernador", 100, [hide(0), showAt(w("n", "agarra") - 0.6), { t: w("n", "agarra") - 0.6, walk: 440, dur: 0.6, run: true }, { t: w("n", "agarra"), pose: "hold", dur: 99 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("n", "agarra"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "agarra") - 0.2} text="✋ *A METROS DE LA REJA*" />
        <Card t={t} t0={w("n", "agarra") - 0.2} t1={D("n") + 0.2} text="😱 *¡EL GOBERNADOR!*" color={RED} />
        <Negro t={t} t0={D("n") - 0.4} t1={D("n") + 0.6} />
      </>
    ),
  },
};
void [Ruta];

export const w3c14: HorrorDef = {
  id: "w3c14",
  audio: T.audio,
  scenes,
  hook: "Andrea escapó… y el Gobernador la está CAZANDO.",
  hookScene: "g",
  hookAt: w("g", "andrea"),
  hookSfx: "heartbeat",
  question: "¿Andrea va a llegar a la prisión? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T3 · CAP 14",
  dyn: true,
};
