import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { BusAdentro } from "../twd/sets3";
import { Ballesta, Granada, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Katana, Negro, Prision } from "../twd3/sets4";
import { Sillita, Tanque } from "./sets5";
import data from "../data/w4c8.audio.json";

const T = tools(data, "w4c8");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Prision t={t} walkers={0} />,
    fx: ({ t }) => <W><g transform="translate(860 1560)"><Tanque t={t} /></g></W>,
    chars: [C("gob4", "Gobernador", 560, [{ t: w("a", "ahora"), talk: 2 }, { t: 0, expr: "anger" }], { facing: -1 })],
    sfx: [{ t: w("a", "tanque"), s: "rumble", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="💣 VUELVE *CON UN TANQUE*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Prision t={t} walkers={0} />,
    fx: ({ t }) => <W><g transform="translate(900 1560)"><Tanque t={t} /></g></W>,
    chars: [
      C("hershel3b", "Hershel", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1660, facing: -1 }),
      C("michonne", "Michonne", 700, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1660, facing: -1 }),
      C("rick4", "Rick", 200, [{ t: w("b", "dice") - 0.2, talk: 3 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "dice") - 0.2} text="🪢 HERSHEL Y MICHONNE, *REHENES*" color={RED} />
        <Card t={t} t0={w("b", "dice") - 0.2} t1={D("b") + 0.2} text="✋ «*QUE NADIE DISPARE*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Prision t={t} walkers={0} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0.2, talk: 4 }, { t: w("c", "cambiamos"), pose: "shrug", dur: 1.4 }, { t: 0, expr: "sadness" }]),
      C("gob4", "Gobernador", 780, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "cambiamos") - 0.2} text="🤝 «VIVAMOS *TODOS JUNTOS*»" />
        <Card t={t} t0={w("c", "cambiamos") - 0.2} t1={D("c") + 0.2} text="🕊️ «TODOS *YA CAMBIAMOS*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Prision t={t} walkers={0} />,
    chars: [
      C("hershel3b", "Hershel", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: w("d", "sonríe"), expr: "joy" }], { y: 1660, facing: -1 }),
      C("rick4", "Rick", 300, [{ t: w("d", "rick", 1), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "sabe") - 0.2} text="😌 *UNA SONRISA EN PAZ*" />
        <Card t={t} t0={w("d", "sabe") - 0.2} t1={D("d") + 0.2} text="💔 ÉL *YA SABE*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Prision t={t} walkers={0} />,
    chars: [
      C("gob4", "Gobernador", 540, [{ t: w("e", "duda"), expr: "sadness" }, { t: w("e", "mentiroso") - 0.2, talk: 0.8 }, { t: w("e", "mentiroso"), expr: "anger" }]),
    ],
    sfx: [{ t: w("e", "mentiroso"), s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "mentiroso") - 0.2} text="🤔 *DUDA*…" />
        <Card t={t} t0={w("e", "mentiroso") - 0.2} t1={D("e") + 0.2} text="😡 «*MENTIROSO*»" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Prision t={t} walkers={0} />,
    chars: [
      C("gob4", "Gobernador", 420, [{ t: w("f", "ataca"), pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }], { holding: () => <Katana /> }),
      C("hershel3b", "Hershel", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { y: 1660, facing: -1 }),
      C("rick4", "Rick", 160, [{ t: w("f", "grita"), pose: "armsUp", dur: 1 }, { t: w("f", "grita"), expr: "anger" }]),
    ],
    sfx: [{ t: w("f", "ataca"), s: "whoosh", v: 0.6 }, { t: w("f", "grita"), s: "roar", v: 0.4 }, { t: w("f", "guerra"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("f", "ataca") + 0.15} t1={w("f", "grita") - 0.1} />
        <Card t={t} t0={0.2} t1={w("f", "ataca")} text="⚔️ *LA ESPADA DE MICHONNE*" color={RED} />
        <Card t={t} t0={w("f", "grita")} t1={D("f") + 0.2} text="💥 *EMPIEZA LA GUERRA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Prision t={t} walkers={4} smoke={1} />,
    fx: ({ t }) => <W><g transform="translate(900 1560)"><Tanque t={t} boom={0} /></g></W>,
    chars: [
      ...zs(3, 1300, 820, w("g", "muertos"), 3),
      C("lizzie", "Lizzie", 220, [{ t: w("g", "disparan"), pose: "point", dur: 3 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("mika", "Mika", 380, [{ t: w("g", "disparan"), pose: "point", dur: 3 }, { t: 0, expr: "surprise" }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: 0.3, s: "crash", v: 0.8 }, { t: w("g", "balas"), s: "shot", v: 0.6 }, { t: w("g", "balas") + 0.4, s: "shot", v: 0.6 }, { t: w("g", "disparan"), s: "shot", v: 0.6 }],
    shake: [[0.3, 1, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "lizzie") - 0.2} text="🧱 EL TANQUE *DERRIBA LA CERCA*" color={RED} />
        <Card t={t} t0={w("g", "lizzie") - 0.2} t1={D("g") + 0.2} text="👧👧 LAS NENAS *DISPARAN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Prision t={t} walkers={2} smoke={1} />,
    chars: [
      C("meghan", "Meghan", 520, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }]),
      C("zombi3", "", 900, [{ t: w("h", "encuentra") - 0.6, walk: 640, dur: 0.6 }], { facing: -1 }),
      C("lilly", "Lilly", 100, [{ t: w("h", "lilly"), run: true, walk: 300, dur: 0.6 }, { t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "pantalla")} t1={w("h", "gobernador") - 0.2} />
        <Card t={t} t0={0.2} t1={w("h", "pantalla")} text="😨 MEGHAN *SE ESCONDE*" color={RED} />
        <Card t={t} t0={w("h", "gobernador") - 0.2} t1={D("h") + 0.2} text="💔 *ALGO SE LE ROMPE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Prision t={t} walkers={2} smoke={1} />,
    fx: ({ t }) => <W><g transform="translate(860 1560)"><Tanque t={t} boom={w("i", "granada")} /></g></W>,
    chars: [
      C("zombi1", "", 460, [{ t: 0.2, move: { x: 600 }, dur: 1 }], { facing: 1 }),
      C("daryl3", "Daryl", 360, [{ t: 0.2, walk: 500, dur: 1 }, { t: w("i", "granada") - 0.3, pose: "armsUp", dur: 0.4 }], { holding: (t) => (t < w("i", "granada") ? <Granada /> : <Ballesta />) }),
      C("lizzie", "Lizzie", 140, [hide(0), showAt(w("i", "lizzie")), { t: w("i", "disparándole"), pose: "point", dur: 2 }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("i", "granada") + 0.3, s: "boom", v: 1 }, { t: w("i", "disparándole"), s: "shot", v: 0.6 }, { t: w("i", "disparándole") + 0.4, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "granada") + 0.3} text="🛡️ UN MUERTO *COMO ESCUDO*" />
        <Card t={t} t0={w("i", "granada") + 0.3} t1={w("i", "lizzie") - 0.2} text="💥 *ADIÓS TANQUE*" color={RED} />
        <Card t={t} t0={w("i", "lizzie") - 0.2} t1={D("i") + 0.2} text="👧 LIZZIE *SALVA A TYREESE*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Prision t={t} walkers={1} smoke={1} />,
    chars: [
      C("rick4", "Rick", 460, [{ t: 0.2, pose: "armsUp", dur: 0.5 }, { t: w("j", "ahorca"), pose: "cower", dur: 99 }, { t: w("j", "ahorca"), expr: "sadness" }]),
      C("gob4", "Gobernador", 640, [{ t: 0.4, pose: "armsUp", dur: 0.5 }, { t: w("j", "ahorca"), pose: "hold", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "hit", v: 0.7 }, { t: 0.9, s: "hit", v: 0.7 }, { t: w("j", "ahorca"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "ahorca") - 0.2} text="👊 *CUERPO A CUERPO*" />
        <Card t={t} t0={w("j", "ahorca") - 0.2} t1={D("j") + 0.2} text="😵 RICK *NO PUEDE RESPIRAR*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Prision t={t} walkers={1} smoke={1} />,
    chars: [
      C("rick4", "Rick", 360, [{ t: 0, pose: "cower", dur: w("k", "clava") }, { t: 0, expr: "sadness" }]),
      C("gob4", "Gobernador", 560, [{ t: 0, pose: "hold", dur: w("k", "clava") }, { t: 0, expr: "anger" }, { t: w("k", "clava"), expr: "surprise" }, { ...lie(90), t: w("k", "tirado") }], { facing: -1 }),
      C("michonne", "Michonne", 900, [{ t: w("k", "michonne") - 0.2, walk: 680, dur: 0.4, run: true }, { t: w("k", "clava"), pose: "armsUp", dur: 0.5 }], { facing: -1, holding: () => <Katana /> }),
      C("lilly", "Lilly", 1200, [{ t: w("k", "lilly") - 0.4, walk: 820, dur: 0.6 }, { t: w("k", "dispara"), pose: "point", dur: 2 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("k", "clava"), s: "whoosh", v: 0.7 }, { t: w("k", "dispara"), s: "shot", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "lilly") - 0.2} text="⚔️ *MICHONNE*" />
        <Card t={t} t0={w("k", "lilly") - 0.2} t1={D("k") + 0.2} text="🔫 *LILLY* TERMINA CON TODO" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Prision t={t} walkers={6} smoke={1} fire={1} />,
    chars: [
      ...zs(4, 1300, 700, 0.2, 4),
      C("carl3", "Carl", 500, [{ t: w("l", "corren"), run: true, walk: -200, dur: 1.4 }], { facing: -1 }),
      C("beth4", "Beth", 640, [{ t: w("l", "corren") + 0.2, run: true, walk: -200, dur: 1.4 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "fire", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "corren") - 0.2} text="🔥 *LA PRISIÓN ESTÁ PERDIDA*" color={RED} />
        <Card t={t} t0={w("l", "corren") - 0.2} t1={D("l") + 0.2} text="🏃 *CADA UNO POR SU LADO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => (t < w("m", "glenn") ? <Bosque t={t} /> : <BusAdentro t={t} />),
    chars: [
      C("beth4", "Beth", 300, [{ t: 0.2, walk: 520, dur: 2 }, { t: w("m", "maggie"), alpha: 0, dur: 0.1 }]),
      C("daryl3", "Daryl", 160, [{ t: 0.2, walk: 380, dur: 2 }, { t: w("m", "maggie"), alpha: 0, dur: 0.1 }], { holding: () => <Ballesta /> }),
      C("maggie", "Maggie", 300, [{ t: 0, alpha: 0 }, { t: w("m", "maggie"), alpha: 1, dur: 0.1 }, { t: w("m", "glenn"), alpha: 0, dur: 0.1 }]),
      C("bob", "Bob", 500, [{ t: 0, alpha: 0 }, { t: w("m", "maggie"), alpha: 1, dur: 0.1 }, { t: w("m", "glenn"), alpha: 0, dur: 0.1 }]),
      C("sasha", "Sasha", 700, [{ t: 0, alpha: 0 }, { t: w("m", "maggie"), alpha: 1, dur: 0.1 }, { t: w("m", "glenn"), alpha: 0, dur: 0.1 }]),
      C("glenn4", "Glenn", 540, [{ t: 0, alpha: 0 }, { t: w("m", "glenn"), alpha: 1, dur: 0.1 }, lie(90), { t: 0, expr: "sleep" }, { t: w("m", "michonne"), alpha: 0, dur: 0.1 }], { y: 1540 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "glenn") - 0.2} text="🌲 *EL GRUPO SE SEPARA*" />
        <Card t={t} t0={w("m", "glenn") - 0.2} t1={w("m", "carol") - 0.2} text="🚌 GLENN, *DESMAYADO*" />
        <Card t={t} t0={w("m", "carol") - 0.2} t1={D("m") + 0.2} text="❓ ¿Y *CAROL*?" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Prision t={t} walkers={2} smoke={1} />,
    fx: () => <W><g transform="translate(560 1640) scale(1.6)"><Sillita empty /></g></W>,
    chars: [
      C("rick4", "Rick", 300, [{ t: w("n", "encuentran"), expr: "surprise" }, { t: w("n", "rodillas"), pose: "sit", dur: 99 }, { t: w("n", "rodillas"), expr: "sadness" }]),
      C("carl3", "Carl", 820, [{ t: w("n", "grita"), pose: "armsUp", dur: 1.2 }, { t: w("n", "grita"), expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: w("n", "vacía"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "vacía") - 0.2} text="👶 BUSCAN *A JUDITH*" />
        <Card t={t} t0={w("n", "vacía") - 0.2} t1={D("n") + 0.2} text="💺 LA SILLITA… *VACÍA*" color={RED} />
      </>
    ),
  },
  o: {
    bg: ({ t }) => <Prision t={t} walkers={3} fire={1} smoke={1} dusk />,
    chars: [
      C("rick4", "Rick", 500, [{ t: 0.2, walk: -200, dur: 5 }, { t: 0, expr: "sadness" }], { facing: -1 }),
      C("carl3", "Carl", 640, [{ t: 0.3, walk: -100, dur: 5 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: 0, s: "fire", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("o", "grupo") - 0.2} text="🔥 *LA PRISIÓN ARDE*" />
        <Card t={t} t0={w("o", "grupo") - 0.2} t1={D("o") + 0.2} text="💔 *EL GRUPO SE ROMPIÓ*" color={RED} />
      </>
    ),
  },
};

export const w4c8: HorrorDef = {
  id: "w4c8",
  audio: T.audio,
  scenes,
  hook: "El Gobernador volvió con un tanque… y la prisión cayó.",
  hookScene: "g",
  hookAt: 0.3,
  hookSfx: "crash",
  question: "¿El mejor capítulo de toda la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T4 · CAP 8",
  dyn: true,
};
