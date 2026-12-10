import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { CeldaOscura } from "../twd7/sets8";
import { Puente, Tronco } from "./sets10";
import data from "../data/w9c2.audio.json";

const T = tools(data, "w9c2");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "joy" }, { t: w("a", "ahora"), pose: "point", dur: 1.6 }]),
      C("salv1", "", 640, [{ t: 0, expr: "focus" }]),
      C("salv2", "", 860, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌉 *UN GRAN PUENTE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: w("b", "rick"), pose: "point", dur: 1.4 }]),
      C("daryl7", "Daryl", 720, [{ t: 0, expr: "focus" }, { t: w("b", "daryl"), pose: "crossed", dur: 99 }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🤝 *UNE A TODAS LAS COMUNIDADES*" />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={D("b") + 0.2} text="👀 *DARYL VIGILA A LOS SALVADORES*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("daryl7", "Daryl", 340, [{ t: 0, expr: "anger" }], { holding: () => <Ballesta /> }),
      C("salv1", "Justin", 720, [{ t: 0, expr: "joy" }, { t: w("c", "justin"), pose: "crossed", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "justin") - 0.2} text="🤨 *DARYL NO CONFÍA*" />
        <Card t={t} t0={w("c", "justin") - 0.2} t1={D("c") + 0.2} text="😤 *JUSTIN NO QUIERE TRABAJAR*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "neutral" }, { t: 0.2, talk: 1.2 }]),
      C("daryl7", "Daryl", 720, [{ t: 0, expr: "anger" }, { t: w("d", "daryl", 1), talk: D("d") - w("d", "daryl", 1) - 0.3 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "y") - 0.2} text="😠 «*ES PARA QUE NEGAN SIGA VIVO*»" />
        <Card t={t} t0={w("d", "y") - 0.2} t1={D("d") + 0.2} text="💢 «*NO LO SOPORTO*»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      ...zs(3, 1150, 800, 0.2, 3, { gap: 140 }),
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("e", "todos"), pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: 0.3, s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "todos") - 0.2} text="🧟 *SE ACERCAN MUERTOS*" color={RED} />
        <Card t={t} t0={w("e", "todos") - 0.2} t1={D("e") + 0.2} text="⚔️ *A PELEAR*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Puente t={t} />,
    under: ({ t }) => <W><Tronco x={600} y={t < w("f", "cae") ? 1100 : Math.min(1600, 1100 + (t - w("f", "cae")) * 2000)} rot={8} /></W>,
    chars: [C("aaron", "Aaron", 560, [{ t: 0, expr: "neutral" }, { t: w("f", "cae"), expr: "surprise" }, { t: w("f", "grita"), pose: "cower", dur: 99 }])],
    sfx: [{ t: w("f", "cae") + 0.2, s: "crash", v: 0.8 }],
    shake: [[w("f", "cae") + 0.2, 14, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "cae") - 0.2} text="😵 *CAOS EN LA OBRA*" />
        <Card t={t} t0={w("f", "cae") - 0.2} t1={D("f") + 0.2} text="🪵 *UN TRONCO SOBRE AARON*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [C("enid", "Enid", 540, [{ t: 0, expr: "focus" }, { t: w("g", "le"), pose: "point", dur: 1 }])],
    sfx: [{ t: w("g", "pantalla") - 0.3, s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "le") - 0.2} text="🩺 *ENID ACTÚA RÁPIDO*" />
        <Card t={t} t0={w("g", "le") - 0.2} t1={w("g", "pantalla") - 0.1} text="💔 *TIENE QUE CORTAR EL BRAZO*" color={RED} />
        <Negro t={t} t0={w("g", "pantalla")} t1={D("g") + 0.3} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("aaron", "Aaron", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sleep" }, { t: w("h", "vivo"), expr: "sadness" }], { y: 1640 }),
      C("enid", "Enid", 700, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "enid") - 0.2} text="❤️ *AARON SOBREVIVE*" />
        <Card t={t} t0={w("h", "enid") - 0.2} t1={D("h") + 0.2} text="🌙 *ENID LO CUIDA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }, { t: w("i", "negan", 1), expr: "joy" }], { y: 1640 }),
      C("michonne", "Michonne", 740, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "negan", 1) - 0.2} text="🔒 *MICHONNE VISITA A NEGAN*" />
        <Card t={t} t0={w("i", "negan", 1) - 0.2} t1={D("i") + 0.2} text="😏 *QUIERE HABLAR*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }, { t: 0.2, talk: 1.4 }], { y: 1640 }),
      C("michonne", "Michonne", 740, [{ t: 0, expr: "anger" }, { t: w("j", "se"), walk: 1200, dur: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "michonne") - 0.2} text="👶 «*¿CÓMO ESTÁ JUDITH?*»" />
        <Card t={t} t0={w("j", "michonne") - 0.2} t1={D("j") + 0.2} text="😠 *MICHONNE SE VA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("salv1", "Justin", 380, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 1.4 }, { t: w("k", "y"), move: { x: 300 }, dur: 0.3 }, { t: w("k", "y"), expr: "surprise" }]),
      C("daryl7", "Daryl", 700, [{ t: 0, expr: "anger" }, { t: w("k", "golpea"), pose: "point", dur: 0.6 }], { facing: -1 }),
    ],
    sfx: [{ t: w("k", "golpea"), s: "hit", v: 0.7 }],
    shake: [[w("k", "golpea"), 8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "y") - 0.2} text="😒 *JUSTIN FALTA EL RESPETO*" />
        <Card t={t} t0={w("k", "y") - 0.2} t1={D("k") + 0.2} text="👊 *DARYL LO GOLPEA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "point", dur: 1.6 }]),
      C("daryl7", "Daryl", 720, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "los") - 0.2} text="😠 *RICK SE ENOJA*" />
        <Card t={t} t0={w("l", "los") - 0.2} t1={D("l") + 0.2} text="💔 *YA NO PIENSAN IGUAL*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [C("daryl7", "Daryl", 540, [{ t: 0, expr: "sadness" }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="🌉 *DARYL MIRA EL PUENTE*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="⏳ *¿CUÁNTO MÁS AGUANTA?*" />
      </>
    ),
  },
};

export const w9c2: HorrorDef = {
  id: "w9c2",
  audio: T.audio,
  scenes,
  hook: "Construían un puente… y alguien perdió el brazo.",
  hookScene: "f",
  hookAt: w("f", "cae"),
  hookSfx: "heartbeat",
  question: "¿Aaron es el más fuerte del grupo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T9 · CAP 2",
  dyn: true,
};

void hide;
void showAt;
