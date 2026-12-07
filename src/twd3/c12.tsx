import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bar, Ruta } from "../twd/sets3";
import { Bolsa, Cuchillo, Pistola, Rifle } from "../twd/weapons";
import { INK } from "../characters/cast";
import { C, Card, RED, hide, lie, showAt, zs } from "./kit";
import { CalleTrampas, CuartoMorgan, Foto, Katana, Negro } from "./sets4";
import data from "../data/w3c12.audio.json";

const T = tools(data, "w3c12");
const { w, D } = T;

const Gato = () => <g stroke={INK} strokeWidth={3}><ellipse cx={30} cy={-24} rx={22} ry={26} fill="#f4f0e4" /><circle cx={30} cy={-58} r={16} fill="#f4f0e4" /><path d="M 18 -70 l 4 -12 l 6 10 M 36 -72 l 6 -10 l 4 12" fill="#f4f0e4" /></g>;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("rick3", "Rick", 300, [{ t: 0.3, walk: 640, dur: D("a") - 1 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 140, [{ t: 0.4, walk: 480, dur: D("a") - 1 }]),
      C("michonne", "Michonne", -20, [{ t: 0.5, walk: 320, dur: D("a") - 1 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏠 *AL PUEBLO DE RICK*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("woodbury2", "Mochilero", 600, [{ t: 0.2, pose: "wave", dur: 99 }, { t: 0.2, talk: 3 }, { t: 0, expr: "surprise" }], { facing: -1, holding: () => <Bolsa /> }),
      C("carl3", "Carl", 200, [{ t: w("b", "carl"), look: 1 }, { t: w("b", "carl"), expr: "sadness" }, { t: w("b", "frena"), walk: -300, dur: 2 }]),
    ],
    sfx: [{ t: w("b", "frena"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🎒 «*¡AYUDA, PAREN!*»" />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={D("b") + 0.2} text="🚗 *RICK NO FRENA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CalleTrampas t={t} />,
    chars: [
      C("rick3", "Rick", 160, [{ t: 0.3, walk: 400, dur: 1.6 }, { t: w("c", "trampas"), expr: "surprise" }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 20, [{ t: 0.4, walk: 260, dur: 1.6 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "trampas") - 0.2} text="🚓 *LA COMISARÍA*" />
        <Card t={t} t0={w("c", "trampas") - 0.2} t1={w("c", "tiza") - 0.2} text="⚠️ *TRAMPAS POR TODOS LADOS*" color={RED} />
        <Card t={t} t0={w("c", "tiza") - 0.2} t1={D("c") + 0.2} text="✍️ «*ALÉJENSE*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CalleTrampas t={t} />,
    chars: [
      C("rick3", "Rick", 400, [{ t: 0, expr: "focus" }, { t: w("d", "cae") - 0.2, rot: -90, dur: 0.4 }, { t: w("d", "cae"), expr: "surprise" }, { t: w("d", "chaleco"), rot: -60, dur: 0.6 }]),
      C("morgan3", "", 900, [{ t: w("d", "disparo") - 0.3, pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, y: 1050, s: 0.7, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("d", "disparo"), s: "shot", v: 0.9 }, { t: w("d", "dispara"), s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "disparo") - 0.2} t1={w("d", "rick") - 0.2} text="🎯 *DESDE UNA TERRAZA*" color={RED} />
        <Card t={t} t0={w("d", "chaleco") - 0.6} t1={D("d") + 0.2} text="🦺 *¡EL CHALECO LO SALVA!*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CalleTrampas t={t} />,
    chars: [
      C("carl3", "Carl", 200, [{ t: 0.2, pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("morgan3", "Morgan", 700, [lie(90), { t: 0, expr: "sleep" }], { y: 1560 }),
      C("rick3", "Rick", 320, [{ t: w("e", "corre"), walk: 540, dur: 0.8, run: true }, { t: w("e", "saca"), pose: "hold", dur: 1 }, { t: w("e", "helado"), expr: "surprise" }, { t: w("e", "helado"), pose: "surprised", dur: 99 }]),
    ],
    sfx: [{ t: 0.3, s: "shot", v: 0.8 }, { t: w("e", "morgan"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "morgan") - 0.2} text="🔫 *CARL LO TIRA*" />
        <Card t={t} t0={w("e", "morgan") - 0.2} t1={D("e") + 0.2} text="😱 *¡ES MORGAN!*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CuartoMorgan t={t} />,
    chars: [
      C("morgan3", "Morgan", 640, [lie(90), { t: 0, expr: "sleep" }], { y: 1560 }),
      C("rick3", "Rick", 300, [{ t: 0, expr: "sadness" }, { t: w("f", "paredes"), look: -1 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "paredes") - 0.2} text="🚪 *SU DEPARTAMENTO*" />
        <Card t={t} t0={w("f", "paredes") - 0.2} t1={D("f") + 0.2} text="✍️ *PAREDES ESCRITAS CON TIZA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CuartoMorgan t={t} />,
    chars: [
      C("morgan3", "Morgan", 640, [{ t: 0, rot: 90, dur: 0.01 }, { t: 0, move: { y: 1560 }, dur: 0.01 }, { t: w("g", "despierta"), rot: 0, dur: 0.4 }, { t: w("g", "despierta"), move: { y: 1600 }, dur: 0.4 }, { t: w("g", "ataca"), pose: "armsUp", dur: 1 }, { t: 0, expr: "anger" }, { t: w("g", "reconoce"), expr: "sadness" }], { facing: -1, holding: (t) => (t > w("g", "ataca") - 0.4 && t < w("g", "reconoce") ? <Cuchillo /> : null) }),
      C("rick3", "Rick", 360, [{ t: w("g", "frena"), pose: "hold", dur: 1.4 }, { t: w("g", "dice"), talk: 3 }, { t: 0, expr: "focus" }]),
    ],
    sfx: [{ t: w("g", "ataca"), s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("g", "despierta") - 0.2} t1={w("g", "dice") - 0.2} text="🔪 *NO LO RECONOCE*" color={RED} />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={w("g", "reconoce") - 0.2} text="«*SOY RICK… SOY RICK*»" />
        <Card t={t} t0={w("g", "reconoce") - 0.2} t1={D("g") + 0.2} text="🥺 *LO RECONOCE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CuartoMorgan t={t} />,
    chars: [
      C("morgan3", "Morgan", 600, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: D("h") - 2 }, { t: 0, expr: "sadness" }], { y: 1640, facing: -1 }),
      C("rick3", "Rick", 340, [{ t: 0, expr: "sadness" }]),
      C("duane", "Duane", 860, [{ t: 0, alpha: 0, dur: 0.01 }, { t: w("h", "duane"), alpha: 0.45, dur: 0.5 }, { t: w("h", "esposa"), alpha: 0, dur: 0.5 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "esposa") - 0.2} text="💔 *DUANE MURIÓ*" color={RED} />
        <Card t={t} t0={w("h", "esposa") - 0.2} t1={w("h", "desde") - 0.2} text="😢 *NO PUDO DISPARARLE*" />
        <Card t={t} t0={w("h", "desde") - 0.2} t1={D("h") + 0.2} text="🧹 *VIVE SOLO, LIMPIANDO*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CalleTrampas t={t} />,
    chars: [
      C("carl3", "Carl", 300, [{ t: 0.2, walk: 700, dur: 2 }, { t: w("i", "carl", 1), talk: 3 }]),
      C("michonne", "Michonne", 140, [{ t: 0.3, walk: 520, dur: 2 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "foto") - 0.2} text="🍺 *A UN BAR DEL PUEBLO*" />
        <Card t={t} t0={w("i", "foto") - 0.2} t1={D("i") + 0.2} text="🖼️ *UNA FOTO DE SU MAMÁ*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bar t={t} />,
    chars: [
      C("michonne", "Michonne", 420, [{ t: w("j", "cubre"), pose: "armsUp", dur: 0.5 }, { t: w("j", "cubre") + 0.8, pose: "armsUp", dur: 0.5 }, { t: w("j", "gato"), pose: "hold", dur: 99 }, { t: 0, expr: "focus" }, { t: w("j", "gato"), expr: "joy" }], { holding: (t) => (t > w("j", "gato") ? <Gato /> : <Katana />) }),
      C("carl3", "Carl", 200, [{ t: w("j", "foto"), pose: "hold", dur: 99 }, { t: w("j", "ríe"), expr: "joy" }], { holding: (t) => (t > w("j", "foto") ? <Foto /> : null) }),
      ...zs(3, 1200, 620, 0, 2, { hideAt: w("j", "cubre") + 1.4 }),
    ],
    sfx: [{ t: w("j", "cubre"), s: "whoosh", v: 0.7 }, { t: w("j", "cubre") + 0.8, s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "foto") - 0.2} text="🧟 *LLENO DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("j", "foto") - 0.2} t1={w("j", "gato") - 0.2} text="🖼️ *¡TIENE LA FOTO!*" />
        <Card t={t} t0={w("j", "gato") - 0.2} t1={D("j") + 0.2} text="🐱 *¿UN GATO DE CERÁMICA?*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CalleTrampas t={t} />,
    chars: [
      C("carl3", "Carl", 360, [{ t: 0, expr: "joy" }], { holding: () => <Foto /> }),
      C("michonne", "Michonne", 600, [{ t: w("k", "michonne", 1), expr: "joy" }], { facing: -1, holding: () => <Gato /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "michonne", 1) - 0.2} text="🤝 *CARL CONFÍA EN MICHONNE*" />
        <Card t={t} t0={w("k", "michonne", 1) - 0.2} t1={D("k") + 0.2} text="💛 *Y ELLA EN ÉL*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CuartoMorgan t={t} />,
    chars: [
      C("rick3", "Rick", 340, [{ t: 0.2, talk: 3 }, { t: 0, expr: "sadness" }]),
      C("morgan3", "Morgan", 620, [{ t: w("l", "morgan") , expr: "sadness" }, { t: w("l", "dice") - 0.1, talk: 3 }, { t: w("l", "fuertes") - 0.1, talk: 3 }, { t: w("l", "fuertes"), expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "morgan") - 0.2} text="🙏 «*VENÍ CON NOSOTROS*»" />
        <Card t={t} t0={w("l", "morgan") - 0.2} t1={w("l", "fuertes") - 0.2} text="😢 «*TODOS LOS QUE QUIERO MUEREN*»" color={RED} />
        <Card t={t} t0={w("l", "fuertes") - 0.2} t1={D("l") + 0.2} text="«LOS FUERTES… *SE LOS COMEN*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CalleTrampas t={t} />,
    chars: [
      C("rick3", "Rick", 300, [{ t: 0.2, walk: -300, dur: 2.4 }], { facing: -1, holding: () => <Rifle /> }),
      C("carl3", "Carl", 160, [{ t: 0.3, walk: -400, dur: 2.4 }], { facing: -1 }),
      C("morgan3", "Morgan", 760, [{ t: 0, expr: "sadness" }, hide(w("m", "cierra") + 0.3)], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "cierra") + 0.3, s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "morgan") - 0.2} text="🔫 *CARGAN LAS ARMAS*" />
        <Card t={t} t0={w("m", "morgan") - 0.2} t1={D("m") + 0.2} text="🚪 *MORGAN SE QUEDA SOLO*" color={RED} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("woodbury2", "", 640, [lie(90), { t: 0, expr: "sleep" }], { y: 1560 }),
      C("rick3", "Rick", 100, [{ t: w("n", "frena"), walk: 460, dur: 1 }, { t: w("n", "agarra"), pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { holding: (t) => (t > w("n", "agarra") ? <Bolsa /> : null) }),
    ],
    sfx: [{ t: w("n", "frena") - 0.3, s: "engine", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "frena") - 0.2} text="💀 *EL HOMBRE DE LA MOCHILA*" color={RED} />
        <Card t={t} t0={w("n", "agarra") - 0.2} t1={D("n") + 0.2} text="🎒 *SE LLEVA LA MOCHILA*" />
      </>
    ),
  },
};
void [showAt, Negro];

export const w3c12: HorrorDef = {
  id: "w3c12",
  audio: T.audio,
  scenes,
  hook: "Volvieron al pueblo de Rick… y encontraron a MORGAN.",
  hookScene: "e",
  hookAt: w("e", "saca"),
  hookSfx: "heartbeat",
  question: "¿Morgan tenía razón en quedarse? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T3 · CAP 12",
  dyn: true,
};
