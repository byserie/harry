import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { BusAdentro, Ruta } from "../twd/sets3";
import { Horda } from "../twd/sets2";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Camion } from "../twd4/sets5";
import { CasaVacia } from "../twd/sets";
import data from "../data/w5c5.audio.json";

const T = tools(data, "w5c5");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <BusAdentro t={t} />,
    chars: [
      C("abraham", "Abraham", 200, [{ t: 0, pose: "sit", dur: 99 }], { y: 1640 }),
      C("eugene", "Eugene", 380, [{ t: 0, pose: "sit", dur: 99 }], { y: 1640 }),
      C("rosita", "Rosita", 560, [{ t: 0, pose: "sit", dur: 99 }], { y: 1640 }),
      C("glenn4", "Glenn", 740, [{ t: 0, pose: "sit", dur: 99 }], { y: 1640, facing: -1 }),
      C("maggie", "Maggie", 920, [{ t: 0, pose: "sit", dur: 99 }], { y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚌 *RUMBO A WASHINGTON*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      ...zs(4, 1300, 700, 0.3, 3),
      C("abraham", "Abraham", 440, [{ t: w("b", "pelea"), pose: "armsUp", dur: 0.5 }, { t: w("b", "pelea") + 0.7, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("eugene", "Eugene", 160, [{ t: w("b", "esconde"), pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: 0.2, s: "crash", v: 1 }, { t: w("b", "pelea"), s: "hit", v: 0.7 }],
    shake: [[0.2, 1.2, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "eugene") - 0.2} text="💥 *EL COLECTIVO VUELCA*" color={RED} />
        <Card t={t} t0={w("b", "eugene") - 0.2} t1={D("b") + 0.2} text="🙈 EUGENE *SE ESCONDE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("abraham", "Abraham", 300, [{ t: 0, expr: "joy" }]),
      C("rosita", "Rosita", 460, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("eugene", "Eugene", 860, [{ t: w("c", "espía"), look: -1 }, { t: w("c", "nadie"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "espía") - 0.2} text="📚 *UNA BIBLIOTECA*" />
        <Card t={t} t0={w("c", "espía") - 0.2} t1={D("c") + 0.2} text="😔 *NADIE LO MIRA A ÉL*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("abraham", "Abraham", 260, [{ t: 0, expr: "joy" }, { t: w("d", "mató"), expr: "anger" }, { t: w("d", "muertos"), expr: "sadness" }, { t: w("d", "muertos"), pose: "sad", dur: 99 }]),
      C("vecina", "", 560, [{ t: w("d", "miedo"), pose: "cower", dur: 99 }, { t: w("d", "miedo"), expr: "surprise" }, { t: w("d", "escapó"), alpha: 0, dur: 0.5 }], { facing: -1 }),
      C("nino", "", 720, [{ t: w("d", "miedo"), pose: "cower", dur: 99 }, { t: w("d", "escapó"), alpha: 0, dur: 0.5 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "miedo") - 0.2} text="👨‍👩‍👧 *LA FAMILIA DE ABRAHAM*" />
        <Card t={t} t0={w("d", "miedo") - 0.2} t1={D("d") + 0.2} text="💔 *LE TUVIERON MIEDO*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("abraham", "Abraham", 300, [{ t: 0, pose: "sit", dur: w("e", "eugene") }, { t: 0, expr: "sadness" }, { t: w("e", "razón"), expr: "focus" }], { y: 1640, holding: () => <Pistola /> }),
      C("eugene", "Eugene", 1200, [{ t: w("e", "eugene"), run: true, walk: 600, dur: 1 }, { t: w("e", "gritó") - 0.1, talk: 1.6 }, { t: 0, expr: "surprise" }], { facing: -1 }),
      ...zs(2, 1400, 900, w("e", "eugene"), 3),
    ],
    sfx: [{ t: w("e", "eugene"), s: "roar", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "eugene") - 0.2} text="😞 *ABRAHAM SE RENDÍA*" />
        <Card t={t} t0={w("e", "gritó") - 0.2} t1={D("e") + 0.2} text="🏛️ «*¡TENGO QUE LLEGAR A WASHINGTON!*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruta t={t} speed={t < w("f", "secreto") ? 1 : 0} />,
    fx: () => <W><g transform="translate(560 1640) scale(1.3)"><Camion /></g></W>,
    chars: [C("eugene", "Eugene", 200, [{ t: w("f", "rompe"), pose: "hold", dur: 1.4 }, { t: 0, expr: "focus" }])],
    sfx: [{ t: w("f", "rompe"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "secreto") - 0.2} text="🚒 *UN CAMIÓN DE BOMBEROS*" />
        <Card t={t} t0={w("f", "secreto") - 0.2} t1={D("f") + 0.2} text="🔧 EUGENE *LO ROMPE A PROPÓSITO*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Ruta t={t} />,
    fx: ({ t }) => <W><Horda t={t} k={1} /></W>,
    chars: [
      C("abraham", "Abraham", 300, [{ t: w("g", "abraham") - 0.1, talk: 1.4 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("glenn4", "Glenn", 560, [{ t: w("g", "glenn") - 0.1, talk: 1.4 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "glenn") - 0.2} text="🧟‍♂️ *UNA MANADA GIGANTE*" color={RED} />
        <Card t={t} t0={w("g", "glenn") - 0.2} t1={D("g") + 0.2} text="🤯 «*¡ES UNA LOCURA!*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("abraham", "Abraham", 300, [{ t: 0.2, talk: 1.2 }, { t: 0.2, pose: "point", dur: 1 }, { t: w("h", "eugene"), expr: "surprise" }], { holding: () => <Rifle /> }),
      C("eugene", "Eugene", 700, [{ t: w("h", "eugene"), talk: 1.4 }, { t: w("h", "eugene"), pose: "armsUp", dur: 1.4 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "científico"), s: "boom", v: 0.8 }],
    shake: [[w("h", "científico"), 0.8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "eugene") - 0.2} t1={D("h") + 0.2} text="😱 «*¡NO SOY CIENTÍFICO!*»" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("eugene", "Eugene", 540, [{ t: 0.2, talk: 6 }, { t: 0, expr: "sadness" }, { t: 0, pose: "sad", dur: 99 }]),
      C("rosita", "Rosita", 260, [{ t: 0, expr: "surprise" }]),
      C("tara", "Tara", 820, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "sabía") - 0.2} text="🤥 «*MENTÍ*»" color={RED} />
        <Card t={t} t0={w("i", "sabía") - 0.2} t1={D("i") + 0.2} text="🛡️ «*ASÍ ALGUIEN ME PROTEGÍA*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("abraham", "Abraham", 400, [{ t: 0, expr: "surprise" }, { t: w("j", "pega"), pose: "armsUp", dur: 0.4 }, { t: w("j", "pega") + 0.6, pose: "armsUp", dur: 0.4 }, { t: w("j", "pega") + 1.2, pose: "armsUp", dur: 0.4 }, { t: w("j", "pega"), expr: "anger" }]),
      C("eugene", "Eugene", 580, [{ t: 0, expr: "sadness" }, { ...lie(90), t: w("j", "cae") }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "pega"), s: "hit", v: 0.8 }, { t: w("j", "pega") + 0.6, s: "hit", v: 0.8 }, { t: w("j", "pega") + 1.2, s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pega") - 0.2} text="💔 *TODO FUE POR UNA MENTIRA*" />
        <Card t={t} t0={w("j", "pega") - 0.2} t1={D("j") + 0.2} text="👊 *ABRAHAM EXPLOTA*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("eugene", "Eugene", 300, [lie(90), { t: 0, expr: "sleep" }], { y: 1620 }),
      C("rosita", "Rosita", 520, [{ t: 0.2, pose: "point", dur: 1 }, { t: 0, expr: "anger" }]),
      C("abraham", "Abraham", 820, [{ t: w("k", "aleja"), pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "abraham") - 0.2} text="✋ *LO FRENAN*" />
        <Card t={t} t0={w("k", "abraham") - 0.2} t1={D("k") + 0.2} text="😶 *YA NO LE QUEDA NADA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruta t={t} />,
    fx: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    chars: [
      C("abraham", "Abraham", 420, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("maggie", "Maggie", 620, [{ t: w("l", "maggie"), pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "maggie") - 0.2} text="😶 *LA MIRADA VACÍA*" />
        <Card t={t} t0={w("l", "maggie") - 0.2} t1={D("l") + 0.2} text="🤍 MAGGIE *SE SIENTA A SU LADO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("eugene", "Eugene", 380, [lie(90), { t: 0, expr: "sleep" }], { y: 1620 }),
      C("tara", "Tara", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: w("m", "dice") - 0.1, talk: 2.4 }], { y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ruta") - 0.2} text="🤝 «*PERO ESTÁS VIVO*»" />
        <Card t={t} t0={w("m", "ruta") - 0.2} t1={D("m") + 0.2} text="🏛️ WASHINGTON *YA NO TIENE SENTIDO*" color={RED} />
      </>
    ),
  },
};

export const w5c5: HorrorDef = {
  id: "w5c5",
  audio: T.audio,
  scenes,
  hook: "Eugene tenía la cura… o eso decía.",
  hookScene: "h",
  hookAt: w("h", "científico"),
  hookSfx: "boom",
  question: "¿Perdonarías a Eugene? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T5 · CAP 5",
  dyn: true,
};
