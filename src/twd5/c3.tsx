import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Iglesia } from "../twd/sets3";
import { Machete, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Camion } from "../twd4/sets5";
import { IglesiaAdentro } from "./sets6";
import data from "../data/w5c3.audio.json";

const T = tools(data, "w5c3");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Iglesia t={t} statue={false} />,
    chars: [C("bob", "Bob", 540, [lie(90), { t: w("a", "llorando"), expr: "sadness" }, { t: w("a", "riéndose"), expr: "joy" }], { y: 1620 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😵 *DEVUELVEN A BOB*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <IglesiaAdentro t={t} />,
    chars: [
      C("bob", "Bob", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: 4 }, { t: w("b", "hombro"), expr: "sadness" }, { t: w("b", "ríe"), expr: "joy" }], { y: 1640 }),
      C("sasha", "Sasha", 700, [{ t: w("b", "mordida"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("b", "mordida"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "mordida") - 0.2} text="🦵 *SE LLEVARON SU PIERNA*" color={RED} />
        <Card t={t} t0={w("b", "mordida") - 0.2} t1={D("b") + 0.2} text="🤢 «*CARNE CONTAMINADA*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <IglesiaAdentro t={t} />,
    chars: [
      C("rick4", "Rick", 340, [{ t: w("c", "grita") - 0.1, talk: 1.4 }, { t: w("c", "grita"), pose: "point", dur: 1.6 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("gabriel", "Gabriel", 700, [{ t: w("c", "llora"), pose: "cower", dur: 99 }, { t: w("c", "llora"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "llora") - 0.2} text="😡 «*¿QUÉ HICISTE?*»" color={RED} />
        <Card t={t} t0={w("c", "llora") - 0.2} t1={D("c") + 0.2} text="😭 GABRIEL *CONFIESA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Iglesia t={t} statue={false} dusk={1} />,
    chars: [
      C("woodbury1", "", 300, [{ t: w("d", "golpeó"), pose: "armsUp", dur: 0.4 }, { t: w("d", "golpeó") + 0.8, pose: "armsUp", dur: 0.4 }, { t: 0, expr: "sadness" }]),
      C("woodbury2", "", 520, [{ t: w("d", "golpeó") + 0.3, pose: "armsUp", dur: 0.4 }, { t: 0, expr: "sadness" }]),
      C("vecina", "", 740, [{ t: 0, expr: "sadness" }]),
    ],
    sfx: [{ t: w("d", "golpeó"), s: "knock", v: 0.8 }, { t: w("d", "golpeó") + 0.8, s: "knock", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("d", "murieron") + 0.2} t1={D("d") + 0.3} />
        <Card t={t} t0={0.2} t1={w("d", "abrió") - 0.2} text="🚪 *PEDÍAN AYUDA*" />
        <Card t={t} t0={w("d", "abrió") - 0.2} t1={w("d", "murieron") + 0.2} text="🔒 *Y NO LES ABRIÓ*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0.2, talk: 2 }, { t: w("e", "esconden"), pose: "cower", dur: 99 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("michonne", "Michonne", 520, [{ t: w("e", "esconden"), pose: "cower", dur: 99 }], { holding: () => <Katana /> }),
      C("abraham", "Abraham", 740, [{ t: w("e", "esconden"), pose: "cower", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "esconden") - 0.2} text="🧠 *EL PLAN DE RICK*" />
        <Card t={t} t0={w("e", "esconden") - 0.2} t1={D("e") + 0.2} text="🌲 *SE ESCONDEN Y ESPERAN*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <IglesiaAdentro t={t} dark />,
    chars: [
      C("gareth", "Gareth", 200, [{ t: w("f", "entran"), walk: 440, dur: 1.4 }, { t: w("f", "llama") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { holding: () => <Pistola /> }),
      C("woodbury1", "", 40, [{ t: w("f", "entran") + 0.2, walk: 260, dur: 1.4 }], { holding: () => <Rifle /> }),
      C("lamson", "", -100, [{ t: w("f", "entran") + 0.4, walk: 100, dur: 1.4 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("f", "entran"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "llama") - 0.2} text="🌙 *ENTRAN A LA IGLESIA*" color={RED} />
        <Card t={t} t0={w("f", "llama") - 0.2} t1={D("f") + 0.2} text="😈 «*¡NO HAY SALIDA!*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <IglesiaAdentro t={t} dark />,
    fx: ({ t }) => (t > w("g", "apagan") && t < w("g", "disparan") ? <W><rect x={-460} y={0} width={2000} height={1920} fill="#000" opacity={0.85} /></W> : null),
    chars: [
      C("gareth", "Gareth", 440, [{ t: w("g", "caen"), pose: "sit", dur: 99 }, { t: w("g", "caen"), expr: "surprise" }], { y: 1620 }),
      C("woodbury1", "", 260, [{ t: w("g", "caen"), pose: "sit", dur: 99 }], { y: 1620 }),
      C("lamson", "", 100, [{ t: w("g", "caen"), pose: "sit", dur: 99 }], { y: 1620 }),
      C("rick4", "Rick", 900, [{ t: w("g", "disparan"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("g", "disparan"), s: "shot", v: 0.8 }, { t: w("g", "disparan") + 0.3, s: "shot", v: 0.8 }, { t: w("g", "disparan") + 0.6, s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "disparan") - 0.2} text="💡 *SE APAGAN LAS LUCES*" />
        <Card t={t} t0={w("g", "disparan") - 0.2} t1={D("g") + 0.2} text="🔫 *TODOS DE RODILLAS*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <IglesiaAdentro t={t} dark />,
    chars: [
      C("gareth", "Gareth", 440, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: 3 }, { t: 0, expr: "sadness" }], { y: 1620 }),
      C("rick4", "Rick", 760, [{ t: w("h", "responde") - 0.1, talk: 1.6 }, { t: w("h", "machete"), pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }], { facing: -1, holding: (t) => (t > w("h", "machete") - 0.2 ? <Machete /> : <Pistola />) }),
    ],
    sfx: [{ t: w("h", "machete") + 0.3, s: "whoosh", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "pantalla")} t1={D("h") + 0.3} />
        <Card t={t} t0={0.2} t1={w("h", "responde") - 0.2} text="🙏 GARETH *RUEGA*" />
        <Card t={t} t0={w("h", "responde") - 0.2} t1={w("h", "pantalla")} text="⚔️ «*TE DIJE LO QUE IBA A PASAR*»" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <IglesiaAdentro t={t} broken />,
    chars: [
      C("gabriel", "Gabriel", 380, [{ t: 0.2, talk: 1.6 }, { t: 0, expr: "sadness" }]),
      C("maggie", "Maggie", 680, [{ t: w("i", "maggie") - 0.1, talk: 2.4 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "maggie") - 0.2} text="✝️ «*ES LA CASA DE DIOS*»" />
        <Card t={t} t0={w("i", "maggie") - 0.2} t1={D("i") + 0.2} text="🏚️ «*CUATRO PAREDES Y UN TECHO*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <IglesiaAdentro t={t} />,
    chars: [
      C("bob", "Bob", 520, [lie(90), { t: 0.2, talk: 4 }, { t: 0, expr: "joy" }], { y: 1600 }),
      C("rick4", "Rick", 200, [{ t: 0, expr: "sadness" }]),
      C("sasha", "Sasha", 860, [{ t: 0, pose: "sit", dur: 99 }, { t: w("j", "sasha"), expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "sasha") - 0.2} text="👋 BOB *SE DESPIDE*" />
        <Card t={t} t0={w("j", "sasha") - 0.2} t1={D("j") + 0.2} text="💔 «*SOS LO MEJOR QUE ME PASÓ*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <IglesiaAdentro t={t} />,
    chars: [
      C("sasha", "Sasha", 540, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("tyreese", "Tyreese", 820, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "tyreese") - 0.2} text="🕊️ BOB *MUERE SONRIENDO*" />
        <Card t={t} t0={w("k", "tyreese") - 0.2} t1={D("k") + 0.2} text="💔 *SASHA SE QUEDA CON ÉL*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Iglesia t={t} statue={false} />,
    fx: () => <W><g transform="translate(900 1640)"><Camion /></g></W>,
    chars: [
      C("abraham", "Abraham", 620, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("eugene", "Eugene", 780, []),
      C("glenn4", "Glenn", 300, [{ t: w("l", "glenn"), walk: 440, dur: 1 }]),
      C("maggie", "Maggie", 160, [{ t: w("l", "glenn"), walk: 320, dur: 1 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "glenn") - 0.2} text="🚒 ABRAHAM *SE VA A WASHINGTON*" />
        <Card t={t} t0={w("l", "glenn") - 0.2} t1={D("l") + 0.2} text="💔 *EL GRUPO SE SEPARA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 300, [{ t: w("m", "levanta"), pose: "armsUp", dur: 1.4 }, { t: w("m", "daryl"), expr: "surprise" }], { holding: () => <Katana /> }),
      C("daryl3", "Daryl", 900, [{ t: w("m", "aparece"), walk: 640, dur: 1.4 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "daryl"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "daryl") - 0.2} text="🌲 *ALGUIEN APARECE*" color={RED} />
        <Card t={t} t0={w("m", "daryl") - 0.2} t1={D("m") + 0.2} text="❓ DARYL… *¿Y CAROL?*" />
      </>
    ),
  },
};

export const w5c3: HorrorDef = {
  id: "w5c3",
  audio: T.audio,
  scenes,
  hook: "Los cazadores eran ellos… y la iglesia fue la trampa.",
  hookScene: "g",
  hookAt: w("g", "disparan"),
  hookSfx: "shot",
  question: "¿Rick se pasó con los de Terminus? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T5 · CAP 3",
  dyn: true,
};
