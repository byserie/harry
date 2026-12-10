import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Caballo, Comisaria } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Granja } from "../twd/sets3";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Helicoptero, Prision } from "../twd3/sets4";
import { CeldaOscura } from "../twd7/sets8";
import { Puente } from "./sets10";
import data from "../data/w9c5.audio.json";

const T = tools(data, "w9c5");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    under: ({ t }) => <W><Caballo x={760} y={1650} t={t} down={1} /></W>,
    chars: [C("rick5", "Rick", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 })],
    sfx: [{ t: w("a", "cayó"), s: "crash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤕 *RICK, HERIDO*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, pose: "cower", dur: 0.3 }, { t: 0, expr: "sadness" }, { t: w("b", "pero"), pose: "stand", dur: 0.6 }, { t: w("b", "pero"), expr: "focus" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "pero") - 0.2} text="🩹 *UNA HERIDA GRAVE*" color={RED} />
        <Card t={t} t0={w("b", "pero") - 0.2} t1={D("b") + 0.2} text="💪 *SE LEVANTA IGUAL*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: w("c", "se"), expr: "sleep" }]),
      ...zs(4, 1150, 800, 0.2, 4, { gap: 120 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "se") - 0.2} text="🐴 *RICK, SOLO CON LA MANADA*" />
        <Card t={t} t0={w("c", "se") - 0.2} t1={D("c") + 0.2} text="😵‍💫 *EMPIEZA A VER COSAS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Comisaria t={t} />,
    chars: [
      C("rick", "Rick", 340, [{ t: 0, expr: "surprise" }]),
      C("shane", "Shane", 700, [{ t: 0, expr: "joy" }, { t: w("d", "shane", 1), talk: 1.8 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "shane", 1) - 0.2} text="💭 *RICK SUEÑA CON SHANE*" />
        <Card t={t} t0={w("d", "shane", 1) - 0.2} t1={D("d") + 0.2} text="🗣️ «*VOS ERAS EL BUEN TIPO*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("rick", "Rick", 340, [{ t: 0, expr: "sadness" }]),
      C("hershel", "Hershel", 700, [{ t: 0, expr: "joy" }, { t: w("e", "hershel", 1), talk: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "hershel", 1) - 0.2} text="🌾 *DESPUÉS VE A HERSHEL*" />
        <Card t={t} t0={w("e", "hershel", 1) - 0.2} t1={D("e") + 0.2} text="🕊️ «*YA HICISTE SUFICIENTE*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "sadness" }]),
      C("sasha", "Sasha", 700, [{ t: 0, expr: "joy" }, { t: w("f", "ella"), talk: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "ella") - 0.2} text="💭 *Y DESPUÉS, SASHA*" />
        <Card t={t} t0={w("f", "ella") - 0.2} t1={D("f") + 0.2} text="❤️ *LOS QUE SE FUERON*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 460, dur: 2 }]),
      ...zs(4, 0, 200, 0.3, 4, { gap: 120 }),
      C("daryl7", "Daryl", 960, [{ t: 0, expr: "surprise" }, { t: w("g", "le"), pose: "armsUp", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "del") - 0.2} text="🌉 *RICK LLEGA AL PUENTE*" />
        <Card t={t} t0={w("g", "del") - 0.2} t1={D("g") + 0.2} text="📢 *SUS AMIGOS LE GRITAN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CeldaOscura t={t} open={1} />,
    chars: [
      C("maggie6", "Maggie", 340, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "point", dur: 99 }, { t: w("h", "le", 1), talk: 1.4 }], { holding: () => <Pistola /> }),
      C("negan", "Negan", 740, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.4, s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "le", 1) - 0.2} text="🔫 *MAGGIE LE APUNTA*" color={RED} />
        <Card t={t} t0={w("h", "le", 1) - 0.2} t1={D("h") + 0.2} text="😠 «*PONETE DE RODILLAS*»" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CeldaOscura t={t} open={1} />,
    chars: [
      C("negan", "Negan", 600, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("i", "le"), talk: 1.8 }], { facing: -1, y: 1640 }),
      C("maggie6", "Maggie", 300, [{ t: 0, expr: "surprise" }], { holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le") - 0.2} text="😢 *NEGAN, DESTRUIDO*" />
        <Card t={t} t0={w("i", "le") - 0.2} t1={D("i") + 0.2} text="💔 *QUIERE ESTAR CON SU ESPOSA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CeldaOscura t={t} open={1} />,
    chars: [
      C("maggie6", "Maggie", 340, [{ t: 0, expr: "neutral" }, { t: w("j", "le"), talk: 1.4 }, { t: w("j", "y"), walk: -100, dur: 2 }]),
      C("negan", "Negan", 700, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "le") - 0.2} text="🤚 *MAGGIE LO DEJA VIVO*" />
        <Card t={t} t0={w("j", "le") - 0.2} t1={D("j") + 0.2} text="❄️ «*SERÍA DEMASIADO FÁCIL*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Puente t={t} boom={t > w("k", "explota") ? Math.min(2, (t - w("k", "explota")) * 1.5) : 0} />,
    chars: [C("rick5", "Rick", 220, [{ t: 0, expr: "focus" }, { t: w("k", "dispara"), pose: "point", dur: 1.4 }], { holding: () => <Pistola /> })],
    sfx: [{ t: w("k", "dispara"), s: "shot", v: 0.7 }, { t: w("k", "explota"), s: "boom", v: 1 }],
    shake: [[w("k", "explota"), 18, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "explota") - 0.2} text="🧨 *DINAMITA EN EL PUENTE*" />
        <Card t={t} t0={w("k", "explota") - 0.2} t1={D("k") + 0.2} text="💥 *¡EL PUENTE EXPLOTA!*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Helicoptero t={t} day />,
    chars: [C("jadis", "Anne", 540, [{ t: 0, expr: "focus" }, { t: w("l", "llama"), pose: "wave", dur: 1.6 }])],
    sfx: [{ t: w("l", "llama"), s: "wind", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "se") - 0.2} text="🚁 *ANNE LLAMA AL HELICÓPTERO*" />
        <Card t={t} t0={w("l", "se") - 0.2} t1={D("l") + 0.2} text="😢 *TODOS CREEN QUE RICK MURIÓ*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("judith", "Judith", 360, [{ t: 0, expr: "focus" }, { t: w("m", "y"), pose: "point", dur: 1.6 }], { holding: () => <Pistola /> }),
      C("magna", "Magna", 760, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("yumiko", "Yumiko", 940, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="⏩ *SEIS AÑOS DESPUÉS*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="🤠 *¡ES JUDITH!*" />
      </>
    ),
  },
};

export const w9c5: HorrorDef = {
  id: "w9c5",
  audio: T.audio,
  scenes,
  hook: "Rick estaba herido… y tenía que salvar a todos solo.",
  hookScene: "k",
  hookAt: w("k", "explota"),
  hookSfx: "heartbeat",
  question: "¿Es el mejor capítulo de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T9 · CAP 5",
  dyn: true,
};

void hide;
void showAt;
