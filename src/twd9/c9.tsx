import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pueblo } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Celdas } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Hilltop } from "../twd6/sets7";
import { CeldaOscura } from "../twd7/sets8";
import { Cementerio, Perro } from "./sets10";
import data from "../data/w9c9.audio.json";

const T = tools(data, "w9c9");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Cementerio t={t} night={false} />,
    chars: [
      C("tara", "Tara", 300, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "sad", dur: 99 }]),
      C("daryl9", "Daryl", 540, [{ t: 0, expr: "sadness" }]),
      C("michonne", "Michonne", 780, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌧️ *DESPIDEN A JESÚS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("lydia", "Lydia", 380, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "sit", dur: 99 }], { y: 1640 }),
      C("daryl9", "Daryl", 740, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "es") - 0.2} text="🔒 *DARYL ATRAPÓ A UNA*" />
        <Card t={t} t0={w("b", "es") - 0.2} t1={D("b") + 0.2} text="👧 *SE LLAMA LYDIA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [C("lydia", "Lydia", 540, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "su") - 0.2} text="😨 *NO QUIERE HABLAR*" />
        <Card t={t} t0={w("c", "su") - 0.2} t1={D("c") + 0.2} text="👑 *SU MAMÁ ES LA LÍDER*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CeldaOscura t={t} open={t > w("d", "encuentra") ? 1 : 0} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "surprise" }, { t: w("d", "y"), walk: 1100, dur: 2 }, { t: w("d", "y"), expr: "joy" }])],
    sfx: [{ t: w("d", "encuentra"), s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "y") - 0.2} text="🔓 *LA CELDA, ABIERTA*" />
        <Card t={t} t0={w("d", "y") - 0.2} t1={D("d") + 0.2} text="🏃 *NEGAN ESCAPA*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Pueblo t={t} />,
    chars: [C("negan9", "Negan", 200, [{ t: 0, expr: "joy" }, { t: 0.3, walk: 700, dur: 4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "está") - 0.2} text="🏚️ *UN PUEBLO VACÍO*" />
        <Card t={t} t0={w("e", "está") - 0.2} t1={D("e") + 0.2} text="🕊️ *LIBRE, DESPUÉS DE AÑOS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Pueblo t={t} />,
    under: () => <W><Perro x={780} facing={-1} /></W>,
    chars: [C("negan9", "Negan", 420, [{ t: 0, expr: "joy" }, { t: w("f", "le"), talk: 2 }, { t: w("f", "le"), pose: "wave", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "le") - 0.2} text="🐕 *ENCUENTRA UN PERRO*" />
        <Card t={t} t0={w("f", "le") - 0.2} t1={D("f") + 0.2} text="😊 «*¿QUERÉS VENIR CONMIGO?*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Pueblo t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "sadness" }, { t: 0.4, pose: "sad", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "nadie") - 0.2} text="😔 *NO TIENE A DÓNDE IR*" />
        <Card t={t} t0={w("g", "nadie") - 0.2} t1={D("g") + 0.2} text="💔 *NADIE LO ESPERA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("negan9", "Negan", 200, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 460, dur: 2 }]),
      C("judith", "Judith", 780, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "y") - 0.2} text="🔙 *NEGAN VUELVE SOLO*" />
        <Card t={t} t0={w("h", "y") - 0.2} t1={D("h") + 0.2} text="🔒 *ENTRA A SU CELDA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("henry9", "Henry", 340, [{ t: 0, expr: "joy" }, { t: w("i", "le", 1), talk: 1.4 }]),
      C("lydia", "Lydia", 700, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }, { t: w("i", "le", 1), expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le", 1) - 0.2} text="🍞 *HENRY LE LLEVA COMIDA*" />
        <Card t={t} t0={w("i", "le", 1) - 0.2} t1={D("i") + 0.2} text="❤️ *LE HABLA CON CARIÑO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("lydia", "Lydia", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: 0.2, talk: D("j") - 0.6 }], { y: 1640 }),
      C("henry9", "Henry", 700, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "su", 1) - 0.2} text="💔 *SU PAPÁ MURIÓ*" />
        <Card t={t} t0={w("j", "su", 1) - 0.2} t1={D("j") + 0.2} text="🧊 *SU MAMÁ LA HIZO DURA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("henry9", "Henry", 340, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "point", dur: 1.4 }]),
      C("tara", "Tara", 680, [{ t: 0, expr: "neutral" }, { t: w("k", "los"), pose: "crossed", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "los") - 0.2} text="🤝 *HENRY QUIERE AYUDARLA*" />
        <Card t={t} t0={w("k", "los") - 0.2} t1={D("k") + 0.2} text="🤨 *LOS DEMÁS NO CONFÍAN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("magna", "Magna", 300, [{ t: 0, expr: "sadness" }]),
      C("yumiko", "Yumiko", 520, [{ t: 0, expr: "sadness" }]),
      C("luke", "Luke", 740, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "lo") - 0.2} text="🏕️ *SU VIEJO CAMPAMENTO*" />
        <Card t={t} t0={w("l", "lo") - 0.2} t1={D("l") + 0.2} text="🧟 *DESTRUIDO*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "neutral" }, hide(0), showAt(w("m", "y"))])],
    sfx: [{ t: w("m", "y"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "la") - 0.2} text="🚪 *ALGUIEN LLEGA*" />
        <Card t={t} t0={w("m", "la") - 0.2} t1={D("m") + 0.2} text="😱 *ES ALFA, LA MAMÁ DE LYDIA*" color={RED} />
      </>
    ),
  },
};

export const w9c9: HorrorDef = {
  id: "w9c9",
  audio: T.audio,
  scenes,
  hook: "Negan escapó de su celda… y volvió solo.",
  hookScene: "d",
  hookAt: w("d", "y"),
  hookSfx: "heartbeat",
  question: "¿Negan merecía salir libre? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T9 · CAP 9",
  dyn: true,
};
