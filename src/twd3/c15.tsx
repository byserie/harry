import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { GraneroFrente, Ruta } from "../twd/sets3";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, hide, lie, showAt, zs } from "./kit";
import { Anillo, Bayoneta, Botella, Celdas, Katana, Negro, Prision } from "./sets4";
import data from "../data/w3c15.audio.json";

const T = tools(data, "w3c15");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("rick3", "Rick", 360, [{ t: 0, expr: "sadness" }, { t: w("a", "decide") - 0.1, talk: 3 }]),
      C("hershel3", "Hershel", 620, [{ t: w("a", "hershel"), expr: "sadness" }], { facing: -1 }),
      C("merle3", "Merle", 800, [{ t: w("a", "merle"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😔 *VA A ENTREGAR A MICHONNE*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("rick3", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("b", "lori"), expr: "surprise" }, { t: w("b", "entiende"), expr: "sadness" }, { t: w("b", "entiende"), pose: "sad", dur: 99 }]),
      C("lorib", "Lori", 820, [{ t: 0, alpha: 0, dur: 0.01 }, { t: w("b", "lori") - 0.1, alpha: 0.55, dur: 0.6 }, { t: w("b", "entiende") + 1, alpha: 0, dur: 1 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: w("b", "lori"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "lori") - 0.2} text="🪢 *BUSCA UN ALAMBRE*" />
        <Card t={t} t0={w("b", "lori") - 0.2} t1={w("b", "entiende") - 0.2} text="👻 *VE A LORI OTRA VEZ*" />
        <Card t={t} t0={w("b", "entiende") - 0.2} t1={D("b") + 0.2} text="🙅 *NO PUEDE HACERLO*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("merle3", "Merle", 360, [{ t: 0.2, talk: 1.4 }, { t: w("c", "golpea"), pose: "armsUp", dur: 0.4 }, { t: w("c", "ata"), pose: "hold", dur: 1.4 }, { t: w("c", "sube"), walk: 1400, dur: 2.4 }, { t: 0, expr: "anger" }]),
      C("michonne", "Michonne", 560, [{ t: w("c", "golpea") + 0.2, rot: -60, dur: 0.3 }, { t: w("c", "ata"), rot: 0, dur: 0.4 }, { t: w("c", "ata"), pose: "crossed", dur: 99 }, { t: 0, expr: "anger" }, { t: w("c", "sube"), walk: 1500, dur: 2.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "golpea") + 0.2, s: "hit", v: 0.8 }, { t: w("c", "auto"), s: "engine", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ata") - 0.2} text="😠 *MERLE NO ESPERA*" color={RED} />
        <Card t={t} t0={w("c", "ata") - 0.2} t1={D("c") + 0.2} text="🪢 *SE LLEVA A MICHONNE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("merle3", "Merle", 380, [{ t: 0.2, talk: D("d") - 2.5 }, { t: 0, expr: "joy" }, { t: w("d", "cuenta", 1), expr: "sadness" }]),
      C("michonne", "Michonne", 620, [{ t: 0, pose: "crossed", dur: 99 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "ahora") - 0.2} text="🗣️ *MERLE HABLA Y HABLA*" />
        <Card t={t} t0={w("d", "ahora") - 0.2} t1={D("d") + 0.2} text="😶 «*PERDÍ LA CUENTA*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("merle3", "Merle", 380, [{ t: w("e", "robar"), pose: "hold", dur: 1.4 }, { t: w("e", "alarma"), expr: "surprise" }, { t: w("e", "matarlos"), pose: "armsUp", dur: 0.5 }], { holding: () => <Rifle /> }),
      C("michonne", "Michonne", 620, [{ t: 0, pose: "crossed", dur: w("e", "michonne") }, { t: w("e", "michonne"), expr: "anger" }, { t: w("e", "matarlos") + 0.3, pose: "armsUp", dur: 0.5 }], { facing: -1 }),
      ...zs(3, 1400, 820, w("e", "muertos"), 2.4, { hideAt: w("e", "matarlos") + 1.2 }),
    ],
    sfx: [{ t: w("e", "alarma"), s: "siren", v: 0.6 }, { t: w("e", "matarlos"), s: "hit", v: 0.7 }, { t: w("e", "matarlos") + 0.5, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "alarma") - 0.2} text="🏨 *PARAN EN UN MOTEL*" />
        <Card t={t} t0={w("e", "alarma") - 0.2} t1={w("e", "michonne") - 0.2} text="🚨 *¡LA ALARMA!*" color={RED} />
        <Card t={t} t0={w("e", "michonne") - 0.2} t1={D("e") + 0.2} text="🤝 *MICHONNE LO AYUDA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("michonne", "Michonne", 620, [{ t: 0.2, talk: 2.4 }, { t: 0, pose: "crossed", dur: 99 }, { t: 0, expr: "focus" }], { facing: -1 }),
      C("merle3", "Merle", 380, [{ t: 0, expr: "neutral" }, { t: w("f", "callado"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "merle") - 0.2} text="«VOS NO SOS COMO ÉL. *PODÉS VOLVER*»" />
        <Card t={t} t0={w("f", "merle") - 0.2} t1={D("f") + 0.2} text="🤐 *MERLE SE QUEDA CALLADO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("merle3", "Merle", 380, [{ t: w("g", "corta"), pose: "hold", dur: 1 }, { t: w("g", "dice") - 0.1, talk: 3 }, { t: 0, expr: "sadness" }]),
      C("michonne", "Michonne", 620, [{ t: 0, pose: "crossed", dur: w("g", "corta") + 0.3 }, { t: w("g", "corta") + 0.3, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "dice") - 0.2} text="✂️ *LE CORTA LA SOGA*" />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={D("g") + 0.2} text="«VOLVÉ. *YO TENGO ALGO QUE HACER*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("merle3", "Merle", 300, [{ t: w("h", "trago"), pose: "hold", dur: 1.4 }, { t: w("h", "maneja"), walk: 800, dur: D("h") - w("h", "maneja") }, { t: 0, expr: "joy" }], { holding: () => <Botella /> }),
      ...zs(5, -200, 500, w("h", "manada"), D("h") - w("h", "manada"), { gap: 120 }),
    ],
    sfx: [{ t: w("h", "música"), s: "organ", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "música") - 0.2} text="🥃 *UN TRAGO LARGO*" />
        <Card t={t} t0={w("h", "música") - 0.2} t1={D("h") + 0.2} text="🎶 *Y UNA MANADA LO SIGUE*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [
      C("merle3", "Merle", 140, [{ t: w("i", "merle"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("soldado3", "", 600, [{ t: w("i", "atacan"), pose: "surprised", dur: 1 }, { t: w("i", "dispara") + 0.2, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("woodbury1", "", 820, [{ t: w("i", "atacan"), pose: "surprised", dur: 1 }, { t: w("i", "dispara") + 0.7, rot: 90, dur: 0.4 }], { facing: -1 }),
      ...zs(3, 1500, 1000, w("i", "muertos"), 2),
    ],
    sfx: [{ t: w("i", "atacan"), s: "roar", v: 0.6 }, { t: w("i", "dispara"), s: "shot", v: 0.7 }, { t: w("i", "dispara") + 0.5, s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "atacan") - 0.2} text="🎯 *EL LUGAR DEL ENCUENTRO*" />
        <Card t={t} t0={w("i", "atacan") - 0.2} t1={D("i") + 0.2} text="🔫 *UNO POR UNO*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [
      C("gob2", "Gobernador", 640, [{ t: w("j", "encuentra") - 0.6, walk: 520, dur: 0.6 }, { t: w("j", "pelean"), pose: "armsUp", dur: 0.5 }, { t: w("j", "fuerte") - 0.2, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("merle3", "Merle", 360, [{ t: 0, expr: "surprise" }, { t: w("j", "bayoneta"), pose: "armsUp", dur: 0.5 }, { t: w("j", "fuerte"), rot: -80, dur: 0.4 }, { t: w("j", "fuerte"), move: { y: 1560 }, dur: 0.4 }], { holding: () => <Bayoneta /> }),
    ],
    sfx: [{ t: w("j", "pelean") + 0.2, s: "hit", v: 0.7 }, { t: w("j", "bayoneta") + 0.2, s: "hit", v: 0.7 }, { t: w("j", "fuerte"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pelean") - 0.2} text="😈 *LO ENCUENTRA*" color={RED} />
        <Card t={t} t0={w("j", "pelean") - 0.2} t1={D("j") + 0.2} text="👊 *PELEAN EN EL PISO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [
      C("merle3", "Merle", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.1, talk: 2 }, { t: 0, expr: "anger" }], { y: 1640 }),
      C("gob2", "Gobernador", 640, [{ t: w("k", "dispara") - 0.5, pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("k", "dispara"), s: "shot", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "dispara") - 0.3} text="💪 «*NO ME VOY A ARRODILLAR*»" />
        <Negro t={t} t0={w("k", "dispara") - 0.05} t1={D("k") + 0.5} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [
      C("daryl3", "Daryl", 100, [{ t: 0.3, walk: 400, dur: 1.6 }, { t: w("l", "encuentra"), expr: "joy" }, { t: w("l", "muerto"), expr: "surprise" }, { t: w("l", "muerto"), pose: "surprised", dur: 99 }], { holding: () => <Ballesta /> }),
      C("zmerle", "Merle", 700, [{ t: 0, face: 1 }, { t: w("l", "vuelta"), face: -1 }, { t: w("l", "vuelta"), expr: "anger" }]),
    ],
    sfx: [{ t: w("l", "muerto"), s: "roar", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "vuelta") - 0.2} text="🏹 *DARYL BUSCA A SU HERMANO*" />
        <Card t={t} t0={w("l", "vuelta") - 0.2} t1={D("l") + 0.2} text="💔 *YA NO ES MERLE*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0, expr: "sadness" }, { t: w("m", "empuja"), pose: "armsUp", dur: 0.5 }, { t: w("m", "terminar"), pose: "armsUp", dur: 0.5 }, { t: w("m", "queda"), pose: "sit", dur: 99 }, { t: w("m", "queda"), move: { y: 1640 }, dur: 0.3 }]),
      C("zmerle", "", 600, [{ t: w("m", "empuja") + 0.2, rot: 90, dur: 0.4 }, { t: w("m", "empuja") + 0.2, move: { y: 1560 }, dur: 0.4 }, hide(w("m", "queda"))], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "empuja") + 0.2, s: "crash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "terminar") - 0.2} text="😭 *DARYL LLORA, GRITA*" color={RED} />
        <Negro t={t} t0={w("m", "terminar")} t1={w("m", "terminar") + 1.4} />
        <Card t={t} t0={w("m", "queda") - 0.2} t1={D("m") + 0.2} text="💔 *DESTRUIDO*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("glenn3", "Glenn", 360, [{ t: 0.2, talk: 1.6 }, { t: w("n", "arrodilla") - 0.3, walk: 460, dur: 0.4 }, { t: w("n", "arrodilla"), pose: "sit", dur: 99 }, { t: w("n", "arrodilla"), move: { y: 1660 }, dur: 0.3 }, { t: w("n", "sí"), expr: "joy" }], { holding: (t) => (t > w("n", "anillo") - 0.3 ? <Anillo /> : null) }),
      C("hershel3", "Hershel", 120, [{ t: w("n", "hershel"), expr: "joy" }]),
      C("maggie", "Maggie", 700, [hide(0), showAt(w("n", "arrodilla") - 0.4), { t: 0, expr: "surprise" }, { t: w("n", "llorando"), expr: "joy" }, { t: w("n", "sí"), pose: "cheer", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("n", "sí"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "arrodilla") - 0.2} text="🙏 *PIDE PERMISO A HERSHEL*" />
        <Card t={t} t0={w("n", "arrodilla") - 0.2} t1={w("n", "sí") - 0.2} text="💍 *UN ANILLO*" />
        <Card t={t} t0={w("n", "sí") - 0.2} t1={D("n") + 0.2} text="💛 *¡DIJO QUE SÍ!*" />
      </>
    ),
  },
};
void [lie, Katana];

export const w3c15: HorrorDef = {
  id: "w3c15",
  audio: T.audio,
  scenes,
  hook: "Merle hizo lo correcto… y lo pagó con su VIDA.",
  hookScene: "k",
  hookAt: 0.1,
  hookSfx: "heartbeat",
  question: "¿Merle se redimió? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 16 👆",
  part: "T3 · CAP 15",
  dyn: true,
};
