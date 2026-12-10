import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Anillo, Katana, Negro } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Hilltop } from "../twd6/sets7";
import { Reino } from "../twd7/sets8";
import { Carreta, Cementerio, Museo } from "./sets10";
import data from "../data/w9c1.audio.json";

const T = tools(data, "w9c1");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "joy" }]),
      C("michonne", "Michonne", 540, [{ t: 0, expr: "joy" }]),
      C("salv1", "", 800, [{ t: 0, expr: "joy" }, { t: w("a", "los"), pose: "wave", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏩ *UN AÑO Y MEDIO DESPUÉS*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🕊️ *TODOS EN PAZ*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Museo t={t} />,
    chars: [
      C("rick5", "Rick", 160, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 300, dur: 3 }], { holding: () => <Pistola /> }),
      C("michonne", "Michonne", 340, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 480, dur: 3 }], { holding: () => <Katana /> }),
      C("daryl7", "Daryl", 520, [{ t: 0, expr: "focus" }, { t: 0.4, walk: 660, dur: 3 }], { holding: () => <Ballesta /> }),
      C("ezequiel", "Ezequiel", 700, [{ t: 0, expr: "joy" }, { t: 0.5, walk: 840, dur: 3 }]),
      C("carol5", "Carol", 880, [{ t: 0, expr: "neutral" }, { t: 0.6, walk: 1000, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "entran") - 0.2} text="🏛️ *VIAJE A WASHINGTON*" />
        <Card t={t} t0={w("b", "entran") - 0.2} t1={D("b") + 0.2} text="🖼️ *UN MUSEO VIEJO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Museo t={t} />,
    under: () => <W><Carreta x={760} /></W>,
    chars: [C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: w("c", "pero"), expr: "surprise" }, { t: w("c", "pero"), pose: "point", dur: 1.4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "pero") - 0.2} text="🌱 *SEMILLAS Y UNA CARRETA*" />
        <Card t={t} t0={w("c", "pero") - 0.2} t1={D("c") + 0.2} text="⚠️ *¡UN PISO DE VIDRIO!*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Museo t={t} crack={Math.min(1, t / 3)} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "surprise" }, { t: 0.2, walk: 420, dur: 4 }]),
      C("michonne", "Michonne", 560, [{ t: 0, expr: "surprise" }, { t: 0.3, walk: 660, dur: 4 }]),
    ],
    sfx: [{ t: w("d", "cruje"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "el") - 0.2} text="🧟 *MUERTOS ABAJO*" color={RED} />
        <Card t={t} t0={w("d", "el") - 0.2} t1={D("d") + 0.2} text="🤫 *SIN RESPIRAR*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Museo t={t} crack={1} />,
    chars: [
      C("ezequiel", "Ezequiel", 420, [{ t: 0, expr: "surprise" }, { t: 0.3, pose: "armsUp", dur: 1 }, { t: w("e", "michonne"), expr: "joy" }]),
      C("michonne", "Michonne", 720, [{ t: 0, expr: "focus" }, { t: w("e", "michonne"), pose: "point", dur: 1.6 }], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "vidrio"), s: "crash", v: 0.6 }],
    shake: [[w("e", "vidrio"), 8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "michonne") - 0.2} text="😱 *EZEQUIEL SE TROPIEZA*" color={RED} />
        <Card t={t} t0={w("e", "michonne") - 0.2} t1={D("e") + 0.2} text="🤝 *MICHONNE LO SALVA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Museo t={t} />,
    under: () => <W><Carreta x={300} /></W>,
    chars: [C("ken", "Ken", 760, [{ t: 0, expr: "joy" }, { t: w("f", "ken"), expr: "surprise" }, { t: w("f", "muerde"), pose: "cower", dur: 99 }], { facing: -1 })],
    sfx: [{ t: w("f", "muerde"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pero") - 0.2} text="✅ *SALEN CON LA CARRETA*" />
        <Card t={t} t0={w("f", "pero") - 0.2} t1={D("f") + 0.2} text="💔 *A KEN LO MUERDEN*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("earl", "Earl", 360, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "sad", dur: 99 }]),
      C("tammy", "Tammy", 640, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "sad", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "sus") - 0.2} text="🕊️ *KEN SE VA*" />
        <Card t={t} t0={w("g", "sus") - 0.2} t1={D("g") + 0.2} text="😢 *SUS PAPÁS, DESTROZADOS*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("gregory", "Gregory", 540, [{ t: 0, expr: "anger" }, { t: w("h", "quiere"), pose: "crossed", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "quiere") - 0.2} text="😒 *GREGORY ODIA A MAGGIE*" />
        <Card t={t} t0={w("h", "quiere") - 0.2} t1={D("h") + 0.2} text="👑 *QUIERE VOLVER A MANDAR*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [
      C("gregory", "Gregory", 340, [{ t: 0, expr: "joy" }, { t: w("i", "le"), talk: 2 }]),
      C("earl", "Earl", 700, [{ t: 0, expr: "sadness" }, { t: w("i", "maggie"), expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le") - 0.2} text="🍷 *GREGORY EMBORRACHA A EARL*" />
        <Card t={t} t0={w("i", "le") - 0.2} t1={D("i") + 0.2} text="🗣️ «*ES CULPA DE MAGGIE*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Cementerio t={t} />,
    chars: [
      C("earl", "Earl", 360, [{ t: 0, expr: "anger" }, { t: 0.3, walk: 500, run: true, dur: 0.8 }, { t: w("j", "pero"), pose: "cower", dur: 99 }]),
      C("maggie6", "Maggie", 720, [{ t: 0, expr: "surprise" }, { t: w("j", "pero"), expr: "anger" }, { t: w("j", "pero"), pose: "point", dur: 1.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "ataca"), s: "hit", v: 0.6 }],
    shake: [[w("j", "ataca"), 8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pero") - 0.2} text="⚠️ *EARL ATACA A MAGGIE*" color={RED} />
        <Card t={t} t0={w("j", "pero") - 0.2} t1={D("j") + 0.2} text="💪 *MAGGIE SE DEFIENDE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("maggie6", "Maggie", 340, [{ t: 0, expr: "anger" }, { t: w("k", "y"), pose: "point", dur: 99 }]),
      C("gregory", "Gregory", 700, [{ t: 0, expr: "surprise" }, { t: w("k", "y"), pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "y") - 0.2} text="🕵️ *GREGORY LO PLANEÓ TODO*" color={RED} />
        <Card t={t} t0={w("k", "y") - 0.2} t1={w("k", "pantalla") - 0.1} text="⚖️ *MAGGIE LO CASTIGA*" />
        <Negro t={t} t0={w("k", "pantalla")} t1={D("k") + 0.3} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "hold", dur: 99 }], { holding: () => <Anillo /> }),
      C("carol5", "Carol", 700, [{ t: 0, expr: "surprise" }, { t: w("l", "carol", 1), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.4, s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "carol", 1) - 0.2} text="💍 *EZEQUIEL LE PROPONE*" />
        <Card t={t} t0={w("l", "carol", 1) - 0.2} t1={D("l") + 0.2} text="🤔 *CAROL GUARDA EL ANILLO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("maggie6", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("m", "ahora"), pose: "crossed", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ahora") - 0.2} text="🪟 *MAGGIE MIRA HILLTOP*" />
        <Card t={t} t0={w("m", "ahora") - 0.2} t1={D("m") + 0.2} text="👑 *AHORA MANDA ELLA*" />
      </>
    ),
  },
};

export const w9c1: HorrorDef = {
  id: "w9c1",
  audio: T.audio,
  scenes,
  hook: "Pasó un año y medio… y alguien quiere a Maggie muerta.",
  hookScene: "j",
  hookAt: w("j", "ataca"),
  hookSfx: "heartbeat",
  question: "¿Maggie hizo bien con Gregory? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T9 · CAP 1",
  dyn: true,
};

void hide;
void showAt;
