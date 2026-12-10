import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Arroyo } from "../twd/sets3";
import { Ballesta, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana, Martillo } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Perro, Violin } from "./sets10";
import data from "../data/w9c7.audio.json";

const T = tools(data, "w9c7");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carol9", "Carol", 200, [{ t: 0, expr: "joy" }, { t: w("a", "ahora"), walk: 420, dur: 3 }]),
      C("henry9", "Henry", 60, [{ t: 0, expr: "joy" }, { t: w("a", "ahora") + 0.2, walk: 640, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="👦 *HENRY YA CRECIÓ*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("henry9", "Henry", 360, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "hold", dur: 99 }], { holding: () => <Martillo /> }),
      C("carol9", "Carol", 680, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "carol") - 0.2} text="🔨 *QUIERE SER HERRERO*" />
        <Card t={t} t0={w("b", "carol") - 0.2} t1={D("b") + 0.2} text="😟 *CAROL, NERVIOSA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Arroyo t={t} hole={false} />,
    under: () => <W><Perro x={820} facing={-1} /></W>,
    chars: [
      C("carol9", "Carol", 300, [{ t: 0, expr: "joy" }, { t: 0.2, walk: 380, dur: 1.5 }]),
      C("daryl9", "Daryl", 620, [{ t: 0, expr: "surprise" }, { t: w("c", "daryl", 1), expr: "joy" }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "daryl", 1) - 0.2} text="🤗 *CAROL VISITA A DARYL*" />
        <Card t={t} t0={w("c", "daryl", 1) - 0.2} t1={D("c") + 0.2} text="🐕 *VIVE SOLO CON UN PERRO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Arroyo t={t} hole={false} />,
    under: () => <W><Perro x={860} facing={-1} /></W>,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "neutral" }, { t: w("d", "ya"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "ya") - 0.2} text="💇 *PELO LARGO*" />
        <Card t={t} t0={w("d", "ya") - 0.2} t1={D("d") + 0.2} text="🤐 *YA NO HABLA MUCHO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Arroyo t={t} hole={false} />,
    chars: [
      C("carol9", "Carol", 340, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 1.4 }]),
      C("daryl9", "Daryl", 700, [{ t: 0, expr: "sadness" }, { t: w("e", "daryl"), talk: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "daryl") - 0.2} text="❓ «*¿POR QUÉ NO VOLVISTE?*»" />
        <Card t={t} t0={w("e", "daryl") - 0.2} t1={D("e") + 0.2} text="💔 «*TODO ME RECUERDA A RICK*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Arroyo t={t} hole={false} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "sadness" }, { t: 0.3, walk: 760, dur: 4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "busca") - 0.2} text="🔎 *TODAVÍA BUSCA A RICK*" />
        <Card t={t} t0={w("f", "busca") - 0.2} t1={D("f") + 0.2} text="🌊 *NUNCA LO ENCONTRÓ*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 300, [{ t: 0, expr: "neutral" }], { holding: () => <Katana /> }),
      C("magna", "Magna", 680, [{ t: 0, expr: "focus" }, { t: w("g", "magna", 1), talk: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "magna", 1) - 0.2} text="🚶 *RUMBO A HILLTOP*" />
        <Card t={t} t0={w("g", "magna", 1) - 0.2} t1={D("g") + 0.2} text="❓ «*¿Y MAGGIE?*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 300, [{ t: 0, expr: "neutral" }, { t: 0.2, talk: D("h") - 0.6 }]),
      C("magna", "Magna", 680, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("h") + 0.2} text="👶 *MAGGIE SE FUE CON SU HIJO*" />,
  },
  i: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("henry9", "Henry", 340, [{ t: 0, expr: "joy" }]),
      C("earl", "Earl", 700, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Martillo /> }),
    ],
    sfx: [{ t: 0.6, s: "clank", v: 0.5 }, { t: 1.4, s: "clank", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "henry", 1) - 0.2} text="🔨 *EARL, EL HERRERO*" />
        <Card t={t} t0={w("i", "henry", 1) - 0.2} t1={D("i") + 0.2} text="⚡ *HENRY QUIERE APRENDER YA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("henry9", "Henry", 380, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "angry", dur: 1 }, { t: w("j", "termina"), expr: "sadness" }]),
      C("salv2", "", 700, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.5, s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "termina") - 0.2} text="👊 *HENRY SE PELEA*" color={RED} />
        <Card t={t} t0={w("j", "termina") - 0.2} t1={D("j") + 0.2} text="😔 *CASTIGADO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("luke", "Luke", 540, [{ t: 0, expr: "joy" }, { t: w("k", "lo"), pose: "hold", dur: 99 }, { t: w("k", "lo"), expr: "sleep" }], { holding: () => <Violin /> })],
    sfx: [{ t: w("k", "lo"), s: "chime", v: 0.6 }, { t: w("k", "lo") + 1, s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "lo") - 0.2} text="🎻 *¡UN STRADIVARIUS!*" />
        <Card t={t} t0={w("k", "lo") - 0.2} t1={D("k") + 0.2} text="🎶 *TODOS LO ESCUCHAN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    under: () => <W><Perro x={100} /></W>,
    chars: [
      C("daryl9", "Daryl", 300, [{ t: 0, expr: "neutral" }, { t: 0.3, walk: 520, dur: 3 }], { holding: () => <Ballesta /> }),
      C("carol9", "Carol", 520, [{ t: 0, expr: "joy" }, { t: 0.3, walk: 740, dur: 3 }]),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("l") + 0.2} text="🤝 *DARYL VA A HILLTOP*" />,
  },
  m: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("rosita", "Rosita", 300, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 500, dur: 2 }, { t: w("m", "grita"), pose: "cower", dur: 99 }, { t: w("m", "grita"), talk: 1.4 }], { holding: () => <Rifle /> })],
    sfx: [{ t: w("m", "grita"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "grita") - 0.2} text="🤕 *ROSITA LLEGA HERIDA*" color={RED} />
        <Card t={t} t0={w("m", "grita") - 0.2} t1={D("m") + 0.2} text="😱 «*EUGENE ESTÁ SOLO*»" color={RED} />
      </>
    ),
  },
};

export const w9c7: HorrorDef = {
  id: "w9c7",
  audio: T.audio,
  scenes,
  hook: "Carol volvió a ver a Daryl… y él ya no era el mismo.",
  hookScene: "e",
  hookAt: w("e", "daryl"),
  hookSfx: "heartbeat",
  question: "¿Daryl debería volver al grupo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T9 · CAP 7",
  dyn: true,
};

void hide;
void showAt;
