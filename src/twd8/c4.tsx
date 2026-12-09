import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Hacha, Pistola, Rifle } from "../twd/weapons";
import { Reino, Tigre } from "../twd7/sets8";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Barrera } from "../twd6/sets7";
import { Ametralladora } from "./sets9";
import data from "../data/w8c4.audio.json";

const T = tools(data, "w8c4");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: ({ t }) => <W><Ametralladora x={720} t={t} fire={t > w("a", "dispara")} /></W>,
    chars: [
      C("ezequiel", "Ezequiel", 300, [{ t: 0, expr: "surprise" }]),
      C("jerry", "", 120, [{ t: 0, expr: "surprise" }, { t: w("a", "dispara") + 0.3, pose: "cower", dur: 99 }]),
    ],
    sfx: [{ t: w("a", "dispara"), s: "shot", v: 0.6 }, { t: w("a", "dispara") + 0.2, s: "shot", v: 0.6 }, { t: w("a", "dispara") + 0.4, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="💥 *¡LA AMETRALLADORA DISPARA!*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "surprise" }, { t: w("b", "ezequiel"), rot: 80, dur: 0.4 }, { t: w("b", "ezequiel"), move: { y: 1720 }, dur: 0.3 }])],
    sfx: [{ t: w("b", "pantalla"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("b", "pantalla")} t1={D("b") + 0.3} />
        <Card t={t} t0={0.2} t1={w("b", "pantalla")} text="😨 *EL EJÉRCITO DEL REINO CAE*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      ...zs(3, 1100, 800, 0.4, 4, { gap: 140 }),
      C("ezequiel", "Ezequiel", 300, [{ t: 0, expr: "sadness" }, { t: 0.3, walk: 460, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "cojea") - 0.2} text="🤕 *EZEQUIEL SE LEVANTA, HERIDO*" />
        <Card t={t} t0={w("c", "cojea") - 0.2} t1={D("c") + 0.2} text="😔 *YA NO HABLA COMO UN REY*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 400, [{ t: 0, expr: "surprise" }, { t: 0, pose: "sit", dur: 99 }], { y: 1640 }),
      C("salv1", "", 760, [{ t: 0, expr: "anger" }, { t: w("d", "apunta"), pose: "point", dur: 1 }, { t: w("d", "salva"), rot: -80, dur: 0.4 }, { t: w("d", "salva"), move: { y: 1720 }, dur: 0.3 }], { facing: -1, holding: () => <Pistola /> }),
      C("jerry", "Jerry", 1100, [hide(0), showAt(w("d", "jerry")), { t: w("d", "jerry"), walk: 900, run: true, dur: 0.5 }, { t: w("d", "salva"), pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Hacha /> }),
    ],
    sfx: [{ t: w("d", "salva"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "jerry") - 0.2} text="🔫 *UN SALVADOR LO ENCUENTRA*" color={RED} />
        <Card t={t} t0={w("d", "jerry") - 0.2} t1={D("d") + 0.2} text="🪓 *¡JERRY LO SALVA!*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol5", "Carol", 300, [{ t: 0, expr: "focus" }, { t: w("e", "esquiva"), move: { x: 420 }, dur: 0.3 }, { t: w("e", "corre"), walk: 700, run: true, dur: 0.6 }, { t: w("e", "dispara"), pose: "point", dur: 99 }], { holding: () => <Rifle /> })],
    sfx: [{ t: w("e", "dispara"), s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "esquiva") - 0.2} text="💪 *CAROL PELEA SOLA*" />
        <Card t={t} t0={w("e", "esquiva") - 0.2} t1={D("e") + 0.2} text="🏃‍♀️ *ESQUIVA, CORRE, DISPARA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carol5", "Carol", 400, [{ t: 0, expr: "focus" }, { t: w("f", "escapan"), expr: "anger" }], { holding: () => <Rifle /> }),
      C("salv1", "", 760, [{ t: w("f", "escapan"), walk: 1150, run: true, dur: 1 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "escapan") - 0.2} text="🚚 *DETIENE EL CAMIÓN*" />
        <Card t={t} t0={w("f", "escapan") - 0.2} t1={D("f") + 0.2} text="😠 *PERO ALGUNOS ESCAPAN*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Barrera t={t} kind="cadena" />,
    chars: [
      ...zs(4, 1100, 700, 0.3, 3, { gap: 130 }),
      C("ezequiel", "Ezequiel", 400, [{ t: 0, expr: "surprise" }]),
      C("jerry", "Jerry", 220, [{ t: 0, expr: "surprise" }], { holding: () => <Hacha /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "muertos") - 0.2} text="🏃 *INTENTAN ESCAPAR*" />
        <Card t={t} t0={w("g", "muertos") - 0.2} t1={D("g") + 0.2} text="🚧 *RODEADOS EN UN PORTÓN*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Barrera t={t} kind="cadena" />,
    chars: [
      C("ezequiel", "Ezequiel", 640, [{ t: 0, expr: "sadness" }, { t: w("h", "andá"), talk: 2 }, { t: w("h", "andá"), pose: "wave", dur: 1.4 }], { facing: -1 }),
      C("jerry", "Jerry", 300, [{ t: 0, expr: "sadness" }], { holding: () => <Hacha /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "andá") - 0.2} text="🚧 *EZEQUIEL QUEDA DEL OTRO LADO*" />
        <Card t={t} t0={w("h", "andá") - 0.2} t1={D("h") + 0.2} text="💔 «*SALVATE. YO ME QUEDO*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Barrera t={t} kind="cadena" />,
    fx: ({ t }) => (t > w("i", "shiva") ? <W><Tigre x={Math.min(560, 200 + (t - w("i", "shiva")) * 600)} t={t} roar={t > w("i", "ruge")} /></W> : null),
    chars: [...zs(4, 1100, 760, 0.2, 3, { gap: 120 })],
    sfx: [{ t: w("i", "ruge"), s: "roar", v: 0.8 }],
    shake: [[w("i", "salta"), 8, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "salta") - 0.2} text="🐯 *¡APARECE SHIVA!*" />
        <Card t={t} t0={w("i", "salta") - 0.2} t1={D("i") + 0.2} text="💪 *PELEA POR EZEQUIEL*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Barrera t={t} kind="cadena" />,
    fx: ({ t }) => (t < w("j", "pierde") ? <W><Tigre x={560} t={t} roar /></W> : null),
    chars: [...zs(6, 1100, 600, 0, 1.5, { gap: 90 })],
    sfx: [{ t: w("j", "pantalla"), s: "boom", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("j", "pierde")} t1={D("j") + 0.3} />
        <Card t={t} t0={0.2} t1={w("j", "pierde")} text="😢 *SON DEMASIADOS*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "sadness" }, { t: 0, pose: "sad", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "su") - 0.2} text="😭 *EZEQUIEL LLORA*" />
        <Card t={t} t0={w("k", "su") - 0.2} t1={D("k") + 0.2} text="🐯 *SHIVA DIO LA VIDA POR ÉL*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carol5", "Carol", 100, [{ t: 0.2, walk: 600, dur: D("l") - 0.4 }, { t: 0, expr: "sadness" }], { holding: () => <Rifle /> }),
      C("ezequiel", "Ezequiel", -60, [{ t: 0.3, walk: 440, dur: D("l") - 0.4 }, { t: 0, expr: "sadness" }]),
      C("jerry", "Jerry", -220, [{ t: 0.4, walk: 280, dur: D("l") - 0.4 }, { t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "despacio") - 0.2} text="🚶 *VUELVEN AL REINO*" />
        <Card t={t} t0={w("l", "despacio") - 0.2} t1={D("l") + 0.2} text="🤐 *SIN HABLAR*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "sadness" }, { t: w("m", "ezequiel"), pose: "sad", dur: 99 }]),
      C("reino", "", 200, [{ t: 0, expr: "sadness" }]),
      C("benjamin", "", 880, [hide(0)], { facing: -1 }),
      C("reino", "", 900, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ezequiel") - 0.2} text="👀 *LA GENTE LO MIRA*" />
        <Card t={t} t0={w("m", "ezequiel") - 0.2} t1={D("m") + 0.2} text="👑 *YA NO SE SIENTE UN REY*" />
      </>
    ),
  },
};

export const w8c4: HorrorDef = {
  id: "w8c4",
  audio: T.audio,
  scenes,
  hook: "Ezequiel quedó solo… y Shiva lo dio todo.",
  hookScene: "i",
  hookAt: w("i", "shiva"),
  hookSfx: "roar",
  question: "¿Shiva fue la mejor de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T8 · CAP 4",
  dyn: true,
};
