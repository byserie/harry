import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, hide, lie, showAt, zs } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { BaseAntenas, Matadero } from "./sets7";
import data from "../data/w6c13.audio.json";

const T = tools(data, "w6c13");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [
      C("carol5", "Carol", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1640 }),
      C("maggie6", "Maggie", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏚️ *UN MATADERO VIEJO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [C("paula", "Paula", 540, [{ t: w("b", "paula"), pose: "crossed", dur: 99 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "paula") - 0.2} text="👩 *CUATRO MUJERES LAS VIGILAN*" />
        <Card t={t} t0={w("b", "paula") - 0.2} t1={D("b") + 0.2} text="🧊 *PAULA: FRÍA Y SIN MIEDO*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [
      C("carol5", "Carol", 380, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("c", "fingiendo"), expr: "focus" }]),
      C("paula", "Paula", 700, [{ t: w("c", "ríe"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "paula") - 0.2} text="😢 *CAROL TIEMBLA Y LLORA*" />
        <Card t={t} t0={w("c", "pero") - 0.2} t1={D("c") + 0.2} text="😏 *¡ESTÁ FINGIENDO!*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [
      C("maggie6", "Maggie", 380, [{ t: 0, expr: "anger" }, { t: w("d", "dice"), expr: "focus" }]),
      C("paula", "Paula", 700, [{ t: w("d", "paula") - 0.1, talk: 1.4 }, { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "dice") - 0.2} text="🤰 *¿ESTÁ EMBARAZADA?*" />
        <Card t={t} t0={w("d", "dice") - 0.2} t1={D("d") + 0.2} text="🧊 *A PAULA NO LE IMPORTA*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [
      C("paula", "Paula", 380, [{ t: 0.2, talk: D("e") - 0.6 }, { t: 0, expr: "sadness" }]),
      C("carol5", "Carol", 680, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "ahora") - 0.2} text="💼 *ANTES ERA SECRETARIA*" />
        <Card t={t} t0={w("e", "ahora") - 0.2} t1={D("e") + 0.2} text="🌑 *AHORA ES OTRA PERSONA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: w("f", "escapan"), walk: 500, run: true, dur: 0.6 }, { t: w("f", "pelean"), pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }]),
      C("maggie6", "Maggie", 560, [{ t: w("f", "pelean") + 0.3, pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }]),
      C("salv1", "", 860, [{ ...lie(-90), t: w("f", "una") }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "pelean"), s: "hit", v: 0.7 }, { t: w("f", "una"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pelean") - 0.2} text="🔓 *SE DESATAN*" />
        <Card t={t} t0={w("f", "pelean") - 0.2} t1={D("f") + 0.2} text="💪 *PELEAN UNA POR UNA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [
      C("carol5", "Carol", 380, [{ t: w("g", "carol", 1) - 0.1, talk: 1 }, { t: 0, expr: "sadness" }]),
      C("paula", "Paula", 680, [{ t: w("g", "paula", 1) - 0.1, talk: 1.6 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "carol", 1) - 0.2} text="❓ «*¿CUÁNTAS VECES LO HICISTE?*»" />
        <Card t={t} t0={w("g", "carol", 1) - 0.2} t1={D("g") + 0.2} text="💔 «*DEMASIADAS*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [
      C("carol5", "Carol", 380, [{ t: w("h", "empuja"), pose: "point", dur: 0.6 }, { t: 0, expr: "anger" }]),
      C("paula", "Paula", 600, [{ t: w("h", "empuja"), walk: 760, dur: 0.4 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "empuja"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "cae") + 0.2} t1={D("h") + 0.2} />
        <Card t={t} t0={0.2} t1={w("h", "cae") + 0.2} text="✋ *CAROL EMPUJA A PAULA*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Matadero t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: w("i", "engañan"), talk: 1.6 }, { t: 0, expr: "focus" }]),
      C("maggie6", "Maggie", 560, [{ t: w("i", "encierran"), pose: "point", dur: 1 }, { t: 0, expr: "focus" }]),
      C("salv1", "", 860, [hide(0), showAt(w("i", "llega")), { t: w("i", "encierran"), walk: 1200, dur: 0.8 }], { facing: -1 }),
      C("salv2", "", 980, [hide(0), showAt(w("i", "llega")), { t: w("i", "encierran"), walk: 1300, dur: 0.8 }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "radio"), s: "static", v: 0.5 }, { t: w("i", "encierran"), s: "clank", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "engañan") - 0.2} text="📻 *LLEGAN MÁS SALVADORES*" color={RED} />
        <Card t={t} t0={w("i", "engañan") - 0.2} t1={D("i") + 0.2} text="🔒 *LOS ENCIERRAN*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Matadero t={t} fire={t > w("j", "prenden") ? Math.min(1, (t - w("j", "prenden")) / 0.8) : 0} />,
    chars: [C("carol5", "Carol", 540, [{ t: w("j", "llora"), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }])],
    sfx: [{ t: w("j", "prenden"), s: "fire", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "carol") - 0.2} text="🔥 *PRENDEN FUEGO EL CUARTO*" color={RED} />
        <Card t={t} t0={w("j", "carol") - 0.2} t1={D("j") + 0.2} text="😢 *CAROL YA NO QUIERE MÁS*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <BaseAntenas t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0.2, walk: 400, run: true, dur: 0.8 }, { t: 0, expr: "joy" }], { holding: () => <Pistola /> }),
      C("carol5", "Carol", 560, [{ t: 0, expr: "sadness" }]),
      C("maggie6", "Maggie", 700, [{ t: 0, expr: "joy" }]),
      C("salv2", "", 940, [{ t: 0, pose: "sit", dur: 99 }, { t: w("k", "negan") - 0.1, talk: 1 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "pero") - 0.2} text="🙌 *¡LAS ENCUENTRAN VIVAS!*" />
        <Card t={t} t0={w("k", "pero") - 0.2} t1={D("k") + 0.2} text="😏 «*YO SOY NEGAN*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <BaseAntenas t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: w("l", "elimina") - 0.3, pose: "point", dur: 0.6 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("salv2", "", 700, [{ t: 0, pose: "sit", dur: 99 }, hide(w("l", "elimina"))], { facing: -1, y: 1640 }),
    ],
    sfx: [{ t: w("l", "elimina"), s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "todos") - 0.2} text="❌ *NO ERA NEGAN*" />
        <Card t={t} t0={w("l", "todos") - 0.2} t1={D("l") + 0.2} text="😈 «*TODOS SOMOS NEGAN*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <BaseAntenas t={t} />,
    chars: [
      C("carol5", "Carol", 400, [{ t: 0.2, talk: 1.4 }, { t: 0, expr: "sadness" }, { t: 0.2, pose: "sad", dur: 99 }]),
      C("daryl3", "Daryl", 660, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "algo") - 0.2} text="🤍 «*NO ESTOY BIEN*»" />
        <Card t={t} t0={w("m", "algo") - 0.2} t1={D("m") + 0.2} text="💔 *ALGO EN CAROL SE ROMPE*" />
      </>
    ),
  },
};

void zs;

export const w6c13: HorrorDef = {
  id: "w6c13",
  audio: T.audio,
  scenes,
  hook: "Carol y Maggie quedaron atrapadas… y se defendieron solas.",
  hookScene: "c",
  hookAt: w("c", "pero"),
  hookSfx: "boom",
  question: "¿Carol y Maggie son las más fuertes? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T6 · CAP 13",
  dyn: true,
};
