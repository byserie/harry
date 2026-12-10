import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Horda } from "../twd/sets2";
import { Celdas, Deposito, Negro } from "../twd3/sets4";
import { Commonwealth, Oficina } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c16.audio.json";

const T = tools(data, "w11c16");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [C("sebastian", "Sebastian", 360, [{ t: 0, expr: "joy" }, { t: w("a", "va"), walk: 460, dur: 2 }]), C("eugene", "Eugene", 640, [{ t: 0, expr: "neutral" }, { t: w("a", "va"), walk: 740, dur: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="📦 *SEBASTIAN Y EUGENE, AL DEPÓSITO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [C("sebastian", "Sebastian", 360, [{ t: 0, expr: "joy" }, { t: w("b", "obliga"), talk: 2 }, { t: w("b", "obliga"), pose: "point", dur: 1.6 }]), C("eugene", "Eugene", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "obliga") - 0.2} text="💰 *BUSCA UN TESORO*" />
        <Card t={t} t0={w("b", "obliga") - 0.2} t1={D("b") + 0.2} text="😰 *OBLIGA A EUGENE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "surprise" }, { t: w("c", "hay"), look: 1 }])],
    sfx: [{ t: w("c", "hay"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "hay") - 0.2} text="📦 *ADENTRO DEL DEPÓSITO…*" />
        <Card t={t} t0={w("c", "hay") - 0.2} t1={D("c") + 0.2} text="🧟 *HAY MUERTOS ENCERRADOS*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Deposito t={t} door={Math.min(1, Math.max(0, t - w("d", "abre")))} />,
    chars: [C("sebastian", "Sebastian", 360, [{ t: 0, expr: "surprise" }, { t: w("d", "abre"), pose: "hold", dur: 1 }]), C("eugene", "Eugene", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    sfx: [{ t: w("d", "abre"), s: "creak", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "los") - 0.2} text="🚪 *ABRE UNA PUERTA SIN QUERER*" />
        <Card t={t} t0={w("d", "los") - 0.2} t1={D("d") + 0.2} text="🧟 *¡LOS MUERTOS SALEN!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "surprise" }, { t: w("e", "intenta"), walk: 500, dur: 0.6 }]), C("sebastian", "Sebastian", 720, [{ t: 0, expr: "surprise" }, { t: w("e", "cae"), rot: -90, dur: 0.4 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="🙋 *EUGENE INTENTA AYUDAR*" />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="⚫ *SEBASTIAN CAE*" color={RED} />
        <Negro t={t} t0={w("e", "pantalla")} t1={D("e") + 0.3} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "sadness" }, { t: w("f", "le"), talk: 2.5 }]), C("max", "Max", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "le") - 0.2} text="🚶 *EUGENE VUELVE SOLO*" />
        <Card t={t} t0={w("f", "le") - 0.2} t1={D("f") + 0.2} text="🗣️ *CUENTA LO QUE PASÓ*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "sadness" }, { t: w("g", "llora"), pose: "sad", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "su") - 0.2} text="😭 *PAMELA LLORA*" />
        <Card t={t} t0={w("g", "su") - 0.2} t1={D("g") + 0.2} text="💔 *SU HIJO YA NO ESTÁ*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("pamela", "Pamela", 360, [{ t: 0, expr: "anger" }, { t: w("h", "le"), talk: 2 }]), C("lance", "Lance", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "quiero") - 0.2} text="😡 *PAMELA A LANCE:*" />
        <Card t={t} t0={w("h", "quiero") - 0.2} t1={D("h") + 0.2} text="⚖️ «*QUIERO UN CULPABLE*»" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("lance", "Lance", 360, [{ t: 0, expr: "anger" }, { t: w("i", "arresta"), pose: "point", dur: 1.6 }]), C("eugene", "Eugene", 720, [{ t: 0, expr: "surprise" }, { t: w("i", "arresta"), pose: "armsUp", dur: 3 }], { facing: -1 })],
    sfx: [{ t: w("i", "arresta"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "dice") - 0.2} text="⛓️ *LANCE ARRESTA A EUGENE*" />
        <Card t={t} t0={w("i", "dice") - 0.2} t1={D("i") + 0.2} text="🤥 «*FUE ÉL*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("max", "Max", 540, [{ t: 0, expr: "sadness" }, { t: w("j", "llora"), pose: "sad", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "sabe") - 0.2} text="😢 *MAX LLORA*" />
        <Card t={t} t0={w("j", "sabe") - 0.2} t1={D("j") + 0.2} text="💙 *SABE QUE NO FUE EUGENE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("ezequiel", "Ezequiel", 300, [{ t: 0, expr: "focus" }]), C("yumiko", "Yumiko", 540, [{ t: 0, expr: "focus" }]), C("princess", "Princess", 780, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "quieren") - 0.2} text="🤝 *SUS AMIGOS…*" />
        <Card t={t} t0={w("k", "quieren") - 0.2} t1={D("k") + 0.2} text="💪 *QUIEREN AYUDARLO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("yumiko", "Yumiko", 360, [{ t: 0, expr: "focus" }, { t: w("l", "le"), talk: 2 }, { t: w("l", "le"), pose: "point", dur: 1.6 }]), C("eugene", "Eugene", 720, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "voy") - 0.2} text="🗣️ *YUMIKO LE DICE:*" />
        <Card t={t} t0={w("l", "voy") - 0.2} t1={D("l") + 0.2} text="⚖️ «*VOY A SER TU ABOGADA*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sit", dur: 99 }])],
    sfx: [{ t: 0.2, s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "lo") - 0.2} text="🔒 *EUGENE EN LA CELDA*" />
        <Card t={t} t0={w("m", "lo") - 0.2} t1={D("m") + 0.2} text="⚖️ *LO VAN A JUZGAR*" color={RED} />
      </>
    ),
  },
};

export const w11c16: HorrorDef = {
  id: "w11c16",
  audio: T.audio,
  scenes,
  hook: "Hubo un accidente con el hijo de Pamela… y culparon a Eugene.",
  hookScene: "e",
  hookAt: w("e", "sebastian"),
  hookSfx: "heartbeat",
  question: "¿Eugene es culpable? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 17 👆",
  part: "T11 · CAP 16",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
