import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Rifle } from "../twd/weapons";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Bate, Hilltop } from "../twd6/sets7";
import { Ataud, Reino, Santuario } from "../twd7/sets8";
import { Alcantarilla, Granada, Llamas } from "./sets9";
import data from "../data/w8c8.audio.json";

const T = tools(data, "w8c8");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("negan", "Negan", 540, [{ t: 0, expr: "joy" }, { t: w("a", "ahora"), pose: "point", dur: 1.6 }], { holding: () => <Bate /> }),
      C("salv1", "", 300, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("salv2", "", 780, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚔️ *ATACAN LOS TRES REINOS*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("simon", "Simon", 300, [{ t: 0, expr: "joy" }, { t: w("b", "simon"), pose: "point", dur: 1.4 }], { holding: () => <Rifle /> }),
      C("gavin", "Gavin", 760, [{ t: 0, expr: "neutral" }, { t: w("b", "gavin"), walk: 1100, dur: 2.5 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "negan") - 0.2} text="🏰 *SIMON ATACA HILLTOP*" color={RED} />
        <Card t={t} t0={w("b", "negan") - 0.2} t1={w("b", "gavin") - 0.2} text="🏡 *NEGAN VA A ALEXANDRIA*" />
        <Card t={t} t0={w("b", "gavin") - 0.2} t1={D("b") + 0.2} text="👑 *GAVIN VA AL REINO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 380, [{ t: 0, expr: "sadness" }, { t: w("c", "entrega"), pose: "armsUp", dur: 99 }]),
      C("gavin", "Gavin", 720, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ezequiel") - 0.2} text="👑 *TOMAN EL REINO*" color={RED} />
        <Card t={t} t0={w("c", "ezequiel") - 0.2} t1={D("c") + 0.2} text="🙌 *EZEQUIEL SE ENTREGA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hilltop t={t} />,
    under: ({ t }) => (t > w("d", "responde") ? <W><Ataud x={760} /></W> : null),
    chars: [C("maggie6", "Maggie", 380, [{ t: 0, expr: "sadness" }, { t: w("d", "responde"), expr: "anger" }, { t: w("d", "responde"), pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "responde") - 0.2} text="😠 *MATARON A UN PRISIONERO*" color={RED} />
        <Card t={t} t0={w("d", "responde") - 0.2} t1={D("d") + 0.2} text="⚰️ *MAGGIE LE MANDA UN ATAÚD*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("negan", "Negan", 540, [{ t: 0, expr: "joy" }, { t: w("e", "grita"), talk: 1.8 }, { t: w("e", "grita"), pose: "armsUp", dur: 1.6 }], { holding: () => <Bate /> }),
      C("salv1", "", 260, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("salv2", "", 820, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "grita") - 0.2} text="🚚 *NEGAN LLEGA A ALEXANDRIA*" color={RED} />
        <Card t={t} t0={w("e", "grita") - 0.2} t1={D("e") + 0.2} text="📢 «*¿DÓNDE ESTÁ RICK?*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("carl6", "Carl", 340, [{ t: 0, expr: "focus" }, { t: w("f", "vine"), talk: 1.4 }]),
      C("negan", "Negan", 740, [{ t: 0, expr: "surprise" }, { t: w("f", "mientras"), expr: "joy" }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "mientras") - 0.2} text="🤝 «*VINE A NEGOCIAR*»" />
        <Card t={t} t0={w("f", "mientras") - 0.2} t1={D("f") + 0.2} text="🤫 *TODOS SE ESCONDEN*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    fx: ({ t }) => (t > w("g", "alexandria") ? <W><Llamas t={t} k={Math.min(1, (t - w("g", "alexandria")) * 1.5)} /></W> : null),
    chars: [
      C("salv1", "", 300, [{ t: 0, expr: "focus" }, { t: w("g", "tiran"), pose: "point", dur: 1 }], { holding: () => <Granada /> }),
      C("salv2", "", 760, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("g", "tiran") + 0.6, s: "boom", v: 0.7 }, { t: w("g", "disparan"), s: "shot", v: 0.5 }, { t: w("g", "alexandria"), s: "boom", v: 0.8 }],
    shake: [[w("g", "tiran") + 0.6, 10, 0.6], [w("g", "alexandria"), 12, 0.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "alexandria") - 0.2} text="💣 *GRANADAS Y DISPAROS*" color={RED} />
        <Card t={t} t0={w("g", "alexandria") - 0.2} t1={D("g") + 0.2} text="🔥 *ALEXANDRIA EN LLAMAS*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    fx: ({ t }) => <W><Llamas t={t} k={0.7} /></W>,
    chars: [
      C("carl6", "Carl", 300, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 120, run: true, dur: 1.5 }]),
      C("michonne", "Michonne", 680, [{ t: 0, expr: "focus" }, { t: w("h", "michonne"), pose: "point", dur: 1.4 }], { holding: () => <Katana /> }),
      C("siddiq", "", 900, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "michonne") - 0.2} text="🏃 *CARL DISTRAE A NEGAN*" />
        <Card t={t} t0={w("h", "michonne") - 0.2} t1={D("h") + 0.2} text="🕳️ *A LAS ALCANTARILLAS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    fx: ({ t }) => <W><Llamas t={t} k={1} /></W>,
    chars: [C("rick5", "Rick", 200, [{ t: 0, expr: "surprise" }, { t: w("i", "corre"), walk: 800, run: true, dur: 1.6 }], { holding: () => <Pistola /> })],
    sfx: [{ t: w("i", "ve"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "corre") - 0.2} text="😱 *RICK LLEGA TARDE*" color={RED} />
        <Card t={t} t0={w("i", "corre") - 0.2} t1={D("i") + 0.2} text="🏃 *BUSCA A CARL*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} night />,
    fx: ({ t }) => <W><Llamas t={t} k={0.6} /></W>,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "anger" }, { t: w("j", "dispara"), pose: "point", dur: 1 }], { holding: () => <Pistola /> }),
      C("negan", "Negan", 720, [{ t: 0, expr: "anger" }, { t: w("j", "escapa"), walk: 1200, run: true, dur: 1.4 }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("j", "pelean"), s: "hit", v: 0.6 }, { t: w("j", "dispara"), s: "shot", v: 0.6 }],
    shake: [[w("j", "pelean"), 8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "rick", 1) - 0.2} text="⚔️ *RICK VS NEGAN*" color={RED} />
        <Card t={t} t0={w("j", "rick", 1) - 0.2} t1={D("j") + 0.2} text="💨 *NEGAN ESCAPA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [
      C("rick5", "Rick", 260, [{ t: 0, expr: "focus" }, { t: w("k", "encuentra"), expr: "joy" }]),
      C("michonne", "Michonne", 520, [{ t: 0, expr: "neutral" }], { facing: -1 }),
      C("carl6", "Carl", 800, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "y") - 0.2} text="🕳️ *TODOS A SALVO*" />
        <Card t={t} t0={w("k", "y") - 0.2} t1={D("k") + 0.2} text="🤐 *CARL, EN SILENCIO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [
      C("carl6", "Carl", 360, [{ t: 0, expr: "sadness" }, { t: w("l", "muestra"), pose: "shrug", dur: 99 }]),
      C("rick5", "Rick", 720, [{ t: 0, expr: "neutral" }, { t: w("l", "mordida"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "mordida"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "lo") - 0.2} text="💔 *CARL TIENE UNA MORDIDA*" color={RED} />
        <Card t={t} t0={w("l", "lo") - 0.2} t1={D("l") + 0.2} text="🤝 *POR AYUDAR A SIDDIQ*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "sad", dur: 99 }]),
      C("carl6", "Carl", 560, [{ t: 0, expr: "sadness" }, { t: w("m", "sonríe"), expr: "joy" }, { t: w("m", "dice"), talk: 1.2 }]),
      C("michonne", "Michonne", 820, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "carl") - 0.2} text="😢 *RICK NO LO PUEDE CREER*" />
        <Card t={t} t0={w("m", "carl") - 0.2} t1={D("m") + 0.2} text="🙂 «*ESTÁ BIEN, PAPÁ*»" />
      </>
    ),
  },
};

export const w8c8: HorrorDef = {
  id: "w8c8",
  audio: T.audio,
  scenes,
  hook: "Los Salvadores escaparon… y Carl tenía un secreto.",
  hookScene: "l",
  hookAt: w("l", "mordida"),
  hookSfx: "heartbeat",
  question: "¿Carl es el más valiente de todos? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T8 · CAP 8",
  dyn: true,
};

void hide;
void showAt;
