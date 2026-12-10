import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Feria } from "../twd7/sets8";
import { CampSusu, Frontera, Mascara } from "./sets10";
import data from "../data/w9c15.audio.json";

const T = tools(data, "w9c15");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Feria t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 260, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "cheer", dur: 1.4 }]),
      C("carol9", "Carol", 480, [{ t: 0, expr: "joy" }]),
      C("tara", "Tara", 700, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("enid", "Enid", 900, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.4, s: "cheer", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🎪 *LA FERIA, LLENA DE GENTE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Feria t={t} />,
    chars: [
      C("henry9", "Henry", 420, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "cheer", dur: 0.8 }, { t: 1.4, pose: "wave", dur: 0.8 }]),
      C("lydia", "Lydia", 640, [{ t: 0, expr: "joy" }, { t: 0.6, pose: "cheer", dur: 0.8 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "henry") - 0.2} text="🎶 *MÚSICA Y JUEGOS*" />
        <Card t={t} t0={w("b", "henry") - 0.2} t1={D("b") + 0.2} text="💃 *HENRY Y LYDIA BAILAN*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Feria t={t} />,
    chars: [
      C("alpha", "Alfa", 300, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 600, dur: 3 }]),
      C("salv1", "", 860, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "nadie") - 0.2} text="🎭 *ALFA CAMINA ENTRE LA GENTE*" color={RED} />
        <Card t={t} t0={w("c", "nadie") - 0.2} t1={D("c") + 0.2} text="🤫 *NADIE SABE QUE ES ELLA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Feria t={t} />,
    chars: [
      C("alpha", "Alfa", 300, [{ t: 0, expr: "neutral" }]),
      C("lydia", "Lydia", 760, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "cheer", dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "no") - 0.2} text="👀 *ALFA MIRA A LYDIA*" />
        <Card t={t} t0={w("d", "no") - 0.2} t1={D("d") + 0.2} text="🤐 *SOLO LA OBSERVA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("e", "hay"), expr: "surprise" }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "hay") - 0.2} text="📩 *DARYL RECIBE UN MENSAJE*" />
        <Card t={t} t0={w("e", "hay") - 0.2} t1={D("e") + 0.2} text="🌲 *ALGUIEN EN EL BOSQUE*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "neutral" }, { t: w("f", "se"), pose: "hold", dur: 1 }, { t: w("f", "su"), expr: "anger" }], { holding: () => <Mascara /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "su") - 0.2} text="🎭 *ALFA VUELVE AL BOSQUE*" />
        <Card t={t} t0={w("f", "su") - 0.2} t1={D("f") + 0.2} text="⚠️ *SU PLAN YA EMPEZÓ*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("tara", "Tara", 300, [{ t: 0, expr: "surprise" }, { t: 0.4, pose: "armsUp", dur: 99 }]),
      C("enid", "Enid", 520, [{ t: 0, expr: "surprise" }, { t: 0.4, pose: "armsUp", dur: 99 }]),
      C("henry9", "Henry", 740, [{ t: 0, expr: "surprise" }, { t: 0.4, pose: "armsUp", dur: 99 }]),
      C("susu", "", 980, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "entre"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "entre") - 0.2} text="⛓️ *CAPTURA A DIEZ PERSONAS*" color={RED} />
        <Card t={t} t0={w("g", "entre") - 0.2} t1={D("g") + 0.2} text="😱 *TARA, ENID Y HENRY*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [
      C("alpha", "Alfa", 360, [{ t: 0, expr: "neutral" }, { t: w("h", "le", 1), pose: "point", dur: 99 }]),
      C("daryl9", "Daryl", 720, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "y") - 0.2} text="🗣️ «*MIRÁ LO QUE HICIMOS*»" color={RED} />
        <Card t={t} t0={w("h", "y") - 0.2} t1={D("h") + 0.2} text="🗺️ *UNA LÍNEA EN EL MAPA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "anger" }, { t: 0.2, talk: w("i", "pantalla") - 0.4 }, { t: 0.2, pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pantalla") - 0.1} text="🚫 «*SI CRUZAN, MUEREN TODOS*»" color={RED} />
        <Negro t={t} t0={w("i", "pantalla")} t1={D("i") + 0.3} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [
      C("daryl9", "Daryl", 300, [{ t: 0, expr: "sadness" }]),
      C("michonne", "Michonne", 540, [{ t: 0, expr: "sadness" }], { holding: () => <Katana /> }),
      C("carol9", "Carol", 780, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "ya") - 0.2} text="🔎 *LOS ENCUENTRAN*" />
        <Card t={t} t0={w("j", "ya") - 0.2} t1={D("j") + 0.2} text="💔 *YA ES TARDE*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [
      C("carol9", "Carol", 380, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "sad", dur: 99 }]),
      C("ezequiel", "Ezequiel", 600, [{ t: 0, expr: "sadness" }, { t: w("k", "ezequiel"), walk: 480, dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "ezequiel") - 0.2} text="😭 *CAROL LLORA POR HENRY*" />
        <Card t={t} t0={w("k", "ezequiel") - 0.2} t1={D("k") + 0.2} text="🤗 *EZEQUIEL LA ABRAZA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [C("lydia", "Lydia", 540, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "sad", dur: 99 }, { t: w("l", "dice"), talk: 1.4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "dice") - 0.2} text="😢 *LYDIA SE CULPA*" />
        <Card t={t} t0={w("l", "dice") - 0.2} t1={D("l") + 0.2} text="💔 «*ESTO ES POR MÍ*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Frontera t={t} />,
    chars: [
      C("daryl9", "Daryl", 260, [{ t: 0, expr: "sadness" }]),
      C("michonne", "Michonne", 460, [{ t: 0, expr: "sadness" }]),
      C("carol9", "Carol", 660, [{ t: 0, expr: "sadness" }]),
      C("ezequiel", "Ezequiel", 860, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "wind", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "la") - 0.2} text="❄️ *EN SILENCIO, EN LA NIEVE*" />
        <Card t={t} t0={w("m", "la") - 0.2} t1={D("m") + 0.2} text="⚔️ *EMPIEZA LA GUERRA*" color={RED} />
      </>
    ),
  },
};

export const w9c15: HorrorDef = {
  id: "w9c15",
  audio: T.audio,
  scenes,
  hook: "La feria terminó… y Alfa cruzó un límite.",
  hookScene: "g",
  hookAt: w("g", "entre"),
  hookSfx: "heartbeat",
  question: "¿Este es el capítulo más triste de TWD? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 16 👆",
  part: "T9 · CAP 15",
  dyn: true,
};

void hide;
void showAt;
void W;
