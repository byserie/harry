import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ruta } from "../twd/sets3";
import { Ballesta, Cuchillo, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, hide, lie, showAt, zs } from "./kit";
import { CuartoTortura, Foso, Katana, Negro, Pasillo, Pinza, Prision, Woodbury } from "./sets4";
import data from "../data/w3c16.audio.json";

const T = tools(data, "w3c16");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Foso t={t} fire={0.4} night={false} />,
    chars: [
      C("gob2", "Gobernador", 400, [{ t: 0, expr: "neutral" }, { t: w("a", "milton"), expr: "anger" }]),
      C("milton", "Milton", 660, [{ t: w("a", "milton"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔥 *DESCUBRE A MILTON*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("andrea", "Andrea", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1560, facing: -1 }),
      C("gob2", "Gobernador", 160, [{ t: w("b", "cuchillo") - 0.2, pose: "point", dur: 1.2 }, { t: w("b", "ordena"), talk: 1.6 }, { t: 0, expr: "anger" }, { t: w("b", "tira"), rot: -20, dur: 0.3 }]),
      C("milton", "Milton", 380, [{ t: 0, expr: "sadness" }, { t: w("b", "niega"), talk: 1 }, { t: w("b", "tira") - 0.2, move: { x: 240 }, dur: 0.3 }, { t: w("b", "tira"), pose: "armsUp", dur: 0.6 }, { t: w("b", "tira"), expr: "anger" }], { facing: -1, holding: (t) => (t > w("b", "cuchillo") && t < w("b", "tira") ? <Cuchillo /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "cuchillo") - 0.2} text="🦷 *ANDREA, ATADA*" color={RED} />
        <Card t={t} t0={w("b", "cuchillo") - 0.2} t1={w("b", "niega") - 0.2} text="🔪 «*MATALA*»" color={RED} />
        <Card t={t} t0={w("b", "niega") - 0.2} t1={D("b") + 0.2} text="💪 *MILTON SE NIEGA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("andrea", "Andrea", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1560, facing: -1 }),
      C("gob2", "Gobernador", 160, [{ t: 0.1, pose: "armsUp", dur: 0.4 }, { t: w("c", "dice") - 0.1, talk: 4 }, { t: 0, expr: "anger" }, { t: w("c", "dice") + 0.5, walk: -300, dur: 2 }], { holding: () => <Cuchillo /> }),
      C("milton", "Milton", 300, [{ t: 0.4, rot: -90, dur: 0.6 }, { t: 0.4, move: { y: 1560 }, dur: 0.6 }, { t: 0.4, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={0.25} t1={1.4} />
        <Card t={t} t0={1.2} t1={w("c", "dice") - 0.2} text="😨 *LO DEJA AHÍ, CON ANDREA*" color={RED} />
        <Card t={t} t0={w("c", "dice") - 0.2} t1={D("c") + 0.2} text="«*O MATÁS… O MORÍS*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("andrea", "Andrea", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("d", "pinza"), expr: "focus" }], { y: 1560, facing: -1 }),
      C("milton", "Milton", 380, [lie(-90), { t: 0, expr: "sadness" }, { t: w("d", "dice") - 0.1, talk: 2.4 }], { y: 1560 }),
    ],
    sfx: [{ t: 0.3, s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "andrea") - 0.2} text="⏳ *CUANDO MUERA, VA A VOLVER*" color={RED} />
        <Card t={t} t0={w("d", "andrea") - 0.2} t1={w("d", "pinza") - 0.2} text="😰 *A MENOS DE UN METRO*" />
        <Card t={t} t0={w("d", "pinza") - 0.2} t1={D("d") + 0.2} text="🔧 «*HAY UNA PINZA EN EL PISO*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("gob2", "Gobernador", 300, [{ t: 0.2, walk: 900, dur: D("e") - 0.5 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("martinez", "Martínez", 120, [{ t: 0.3, walk: 720, dur: D("e") - 0.5 }], { holding: () => <Rifle /> }),
      C("soldado3", "", -60, [{ t: 0.4, walk: 540, dur: D("e") - 0.5 }], { holding: () => <Rifle /> }),
      C("woodbury1", "", -220, [{ t: 0.5, walk: 380, dur: D("e") - 0.5 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: 0.3, s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "camiones") - 0.2} text="⚔️ *WOODBURY ATACA*" color={RED} />
        <Card t={t} t0={w("e", "camiones") - 0.2} t1={D("e") + 0.2} text="🚚 *CAMIONES, ARMAS, HOMBRES*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Prision t={t} gateOpen smoke={t > w("f", "rompen") ? 0.5 : 0} />,
    chars: [
      C("gob2", "Gobernador", 1300, [{ t: 0.2, walk: 700, dur: 2 }, { t: w("f", "disparando"), pose: "point", dur: 2 }, { t: w("f", "nadie"), expr: "surprise" }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Rifle /> }),
      C("martinez", "Martínez", 1460, [{ t: 0.3, walk: 880, dur: 2 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("f", "disparando"), s: "shot", v: 0.7 }, { t: w("f", "disparando") + 0.4, s: "shot", v: 0.7 }, { t: w("f", "rompen"), s: "boom", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "nadie") - 0.2} text="🔫 *ENTRAN DISPARANDO*" color={RED} />
        <Card t={t} t0={w("f", "nadie") - 0.2} t1={D("f") + 0.2} text="🤫 *NO HAY NADIE*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Pasillo t={t} dark={0.5} alarm />,
    chars: [
      C("soldado3", "", 500, [{ t: 0, expr: "surprise" }, { t: w("g", "muertos"), walk: 860, dur: 1.4, run: true }], { holding: () => <Rifle /> }),
      C("woodbury1", "", 680, [{ t: 0, expr: "surprise" }, { t: w("g", "muertos") + 0.2, walk: 1000, dur: 1.4, run: true }]),
      C("glenn3", "Glenn", 300, [hide(0), showAt(w("g", "glenn")), { t: w("g", "glenn"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("maggie", "Maggie", 460, [hide(0), showAt(w("g", "glenn") + 0.2), { t: w("g", "glenn"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      ...zs(3, -200, 300, w("g", "muertos") - 0.5, 2, { hideAt: w("g", "glenn") }),
    ],
    sfx: [{ t: w("g", "alarmas"), s: "siren", v: 0.7 }, { t: w("g", "humo"), s: "hiss", v: 0.6 }, { t: w("g", "disparan"), s: "shot", v: 0.7 }, { t: w("g", "disparan") + 0.4, s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: "rgba(200,200,210,0.4)", opacity: Math.min(1, Math.max(0, (t - w("g", "humo")) / 1)) }} />
        <Card t={t} t0={0.2} t1={w("g", "trampa") - 0.3} text="🚨 *ALARMAS Y HUMO*" color={RED} />
        <Card t={t} t0={w("g", "trampa") - 0.3} t1={D("g") + 0.2} text="😏 *¡ERA UNA TRAMPA!*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("soldado3", "", 500, [{ t: 0.2, walk: 200, dur: 1.6, run: true }, { t: w("h", "obliga"), walk: 520, dur: 0.6 }, { t: w("h", "niegan"), pose: "crossed", dur: 99 }], { facing: -1 }),
      C("woodbury1", "", 700, [{ t: 0.3, walk: 360, dur: 1.6, run: true }, { t: w("h", "obliga"), walk: 700, dur: 0.6 }, { t: w("h", "niegan"), pose: "crossed", dur: 99 }], { facing: -1 }),
      C("gob2", "Gobernador", 1300, [{ t: w("h", "gobernador") - 0.3, walk: 960, dur: 0.8 }, { t: w("h", "obliga"), talk: 2 }, { t: w("h", "obliga"), pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "gobernador") - 0.2} text="🏃 *ESCAPAN ATERRADOS*" />
        <Card t={t} t0={w("h", "gobernador") - 0.2} t1={w("h", "niegan") - 0.2} text="😡 «*¡VUELVAN!*»" color={RED} />
        <Card t={t} t0={w("h", "niegan") - 0.2} t1={D("h") + 0.2} text="🙅 *SE NIEGAN*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("soldado3", "", 520, [{ t: 0, pose: "crossed", dur: 99 }, hide(w("i", "dispara") + 0.4)], { facing: -1 }),
      C("woodbury1", "", 700, [{ t: 0, expr: "surprise" }, hide(w("i", "dispara") + 0.4)], { facing: -1 }),
      C("gob2", "Gobernador", 960, [{ t: w("i", "dispara") - 0.3, pose: "point", dur: 99 }, { t: 0, expr: "anger" }, { t: w("i", "martínez") + 0.4, walk: 1500, dur: 2 }], { facing: -1, holding: () => <Rifle /> }),
      C("martinez", "Martínez", 1180, [{ t: w("i", "martínez"), look: -1 }, { t: w("i", "martínez") + 0.6, walk: 1600, dur: 2 }, { t: 0, expr: "surprise" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("i", "dispara"), s: "shot", v: 0.9 }, { t: w("i", "dispara") + 0.5, s: "shot", v: 0.9 }, { t: w("i", "dispara") + 1, s: "shot", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("i", "dispara") - 0.05} t1={w("i", "karen") - 0.3} />
        <Card t={t} t0={w("i", "dispara") + 0.2} t1={w("i", "karen") - 0.2} text="💀 *A SU PROPIA GENTE*" color={RED} />
        <Card t={t} t0={w("i", "karen") - 0.2} t1={w("i", "martínez") - 0.2} text="🫣 *SOLO SOBREVIVE KAREN*" />
        <Card t={t} t0={w("i", "martínez") - 0.2} t1={D("i") + 0.2} text="🚙 *MARTÍNEZ SE VA CON ÉL*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("chico", "Chico", 620, [{ t: 0, pose: "cower", dur: w("j", "ofrece") }, { t: w("j", "ofrece"), pose: "point", dur: 1.2 }, { t: 0, expr: "surprise" }, hide(w("j", "dispara") + 0.2)], { facing: -1, holding: (t) => (t < w("j", "dispara") ? <Rifle /> : null) }),
      C("carl3", "Carl", 400, [{ t: 0, expr: "anger" }, { t: w("j", "dispara") - 0.4, pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("hershel3", "Hershel", 120, [{ t: w("j", "hershel"), expr: "surprise" }]),
      C("rick3", "Rick", -40, [{ t: w("j", "rick"), expr: "sadness" }]),
    ],
    sfx: [{ t: w("j", "dispara"), s: "shot", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "dispara") - 0.2} text="🏳️ *UN CHICO SE RINDE*" />
        <Negro t={t} t0={w("j", "dispara") - 0.05} t1={w("j", "dispara") + 0.8} />
        <Card t={t} t0={w("j", "dispara") + 0.6} t1={w("j", "rick") - 0.2} text="😱 *CARL LE DISPARA*" color={RED} />
        <Card t={t} t0={w("j", "rick") - 0.2} t1={D("j") + 0.2} text="💔 *YA NO ES UN NENE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("rick3", "Rick", 0, [{ t: 0.2, walk: 260, dur: 1.4 }, { t: w("k", "andrea"), expr: "surprise" }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", -160, [{ t: 0.3, walk: 100, dur: 1.4 }], { holding: () => <Ballesta /> }),
      C("zmilton", "Milton", 500, [lie(-90), { t: 0, expr: "sleep" }], { y: 1560 }),
      C("andrea", "Andrea", 860, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "milton") - 0.2} text="🚪 *EL CUARTO DE TORTURA*" />
        <Card t={t} t0={w("k", "andrea") - 0.2} t1={D("k") + 0.2} text="💔 *ANDREA, MORDIDA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("andrea", "Andrea", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640, facing: -1 }),
      C("michonne", "Michonne", 400, [{ t: w("l", "michonne") - 0.3, pose: "sit", dur: 99 }, { t: w("l", "michonne") - 0.3, move: { y: 1640 }, dur: 0.3 }, { t: 0, expr: "sadness" }], { holding: (t) => (t < w("l", "michonne") ? <Katana /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "milton") - 0.2} text="🔧 *ALCANZÓ A SOLTARSE*" />
        <Card t={t} t0={w("l", "milton") - 0.2} t1={w("l", "michonne") - 0.2} text="😢 *PERO MILTON VOLVIÓ ANTES*" color={RED} />
        <Card t={t} t0={w("l", "michonne") - 0.2} t1={D("l") + 0.2} text="🤝 *MICHONNE LE DA LA MANO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("andrea", "Andrea", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("m", "sonríe"), expr: "joy" }, { t: w("m", "dice") - 0.1, talk: 1.4 }, { t: w("m", "pide") - 0.1, talk: 2 }], { y: 1640, facing: -1, holding: (t) => (t > w("m", "arma") ? <Pistola /> : null) }),
      C("michonne", "Michonne", 400, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("rick3", "Rick", 160, [{ t: 0, expr: "sadness" }, { t: w("m", "salen"), walk: -300, dur: 1.4 }]),
      C("daryl3", "Daryl", 0, [{ t: 0, expr: "sadness" }, { t: w("m", "salen"), walk: -400, dur: 1.4 }]),
    ],
    sfx: [{ t: w("m", "disparo"), s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "pide") - 0.2} text="🥲 «*LO INTENTÉ*»" />
        <Card t={t} t0={w("m", "pide") - 0.2} t1={w("m", "disparo") - 0.4} text="🔫 *QUIERE HACERLO ELLA*" color={RED} />
        <Negro t={t} t0={w("m", "disparo") - 0.3} t1={D("m") + 0.5} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("rick3", "Rick", 260, [{ t: 0, expr: "neutral" }, { t: w("n", "sonríe"), expr: "joy" }]),
      C("woodbury1", "", 1300, [{ t: w("n", "bajan"), walk: 560, dur: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("chico", "", 1450, [{ t: w("n", "bajan") + 0.3, walk: 720, dur: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("woodbury2", "", 1600, [{ t: w("n", "bajan") + 0.6, walk: 880, dur: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "sonríe") - 0.2} text="🚌 *LLEGAN LOS DE WOODBURY*" />
        <Card t={t} t0={w("n", "sonríe") - 0.2} t1={w("n", "guerra") - 0.3} text="🏠 *AHORA VIVEN TODOS JUNTOS*" />
        <Card t={t} t0={w("n", "guerra") - 0.3} t1={D("n") + 0.2} text="⚔️ *LA GUERRA RECIÉN EMPIEZA*" color={RED} />
      </>
    ),
  },
};
void [Woodbury, Pinza];

export const w3c16: HorrorDef = {
  id: "w3c16",
  audio: T.audio,
  scenes,
  hook: "El Gobernador mató a su PROPIA gente… y Andrea no sobrevivió.",
  hookScene: "i",
  hookAt: w("i", "dispara") - 1,
  hookSfx: "heartbeat",
  question: "¿El mejor final de temporada? SÍ o NO 👇",
  cta: "Sígueme para la Temporada 4 👆",
  part: "T3 · CAP 16",
  dyn: true,
};
