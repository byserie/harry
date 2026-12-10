import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bebe } from "../twd3/sets4";
import { Commonwealth, Oficina, Tribunal } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c17.audio.json";

const T = tools(data, "w11c17");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Tribunal t={t} />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚖️ *EMPIEZA EL JUICIO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Tribunal t={t} />,
    chars: [C("pamela", "Pamela", 360, [{ t: 0, expr: "anger" }]), C("lance", "Lance", 720, [{ t: 0, expr: "joy" }, { t: w("b", "tiene"), pose: "crossed", dur: 3 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "lance") - 0.2} text="😡 *PAMELA QUIERE CASTIGO*" />
        <Card t={t} t0={w("b", "lance") - 0.2} t1={D("b") + 0.2} text="📋 *LANCE TIENE TODO LISTO*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Tribunal t={t} />,
    chars: [C("yumiko", "Yumiko", 360, [{ t: 0, expr: "focus" }, { t: w("c", "defiende"), talk: 3 }, { t: w("c", "defiende"), pose: "point", dur: 1.6 }]), C("eugene", "Eugene", 720, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "dice") - 0.2} text="⚖️ *YUMIKO DEFIENDE A EUGENE*" />
        <Card t={t} t0={w("c", "dice") - 0.2} t1={D("c") + 0.2} text="🙏 «*FUE UN ACCIDENTE*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("woodbury1", "", 300, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "armsUp", dur: 99 }]), C("woodbury2", "", 560, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "armsUp", dur: 99 }]), C("chico", "", 800, [{ t: 0, expr: "anger" }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "cheer", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "muchos") - 0.2} text="📢 *LA GENTE GRITA AFUERA*" />
        <Card t={t} t0={w("d", "muchos") - 0.2} t1={D("d") + 0.2} text="💪 *MUCHOS APOYAN A EUGENE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Tribunal t={t} />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "surprise" }, { t: w("e", "pero"), expr: "sadness" }])],
    sfx: [{ t: w("e", "decide"), s: "knock", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="⚖️ *EL JUEZ: CULPABLE*" color={RED} />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="⏸️ *PERO TODAVÍA SIN CASTIGO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("woodbury1", "", 360, [{ t: 0, expr: "anger" }, { t: w("f", "hay"), rot: -10, dur: 0.4 }]), C("trooper", "", 720, [{ t: 0, expr: "anger" }], { facing: -1 })],
    sfx: [{ t: w("f", "hay"), s: "crash", v: 0.6 }],
    shake: [[w("f", "hay"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "hay") - 0.2} text="😡 *LA GENTE SE ENOJA*" />
        <Card t={t} t0={w("f", "hay") - 0.2} t1={D("f") + 0.2} text="💥 *PELEAS EN LA CALLE*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "anger" }, { t: w("g", "cierra"), pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "nadie") - 0.2} text="🔒 *PAMELA CIERRA LA CIUDAD*" />
        <Card t={t} t0={w("g", "nadie") - 0.2} t1={D("g") + 0.2} text="🚫 *NADIE ENTRA NI SALE*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("h", "le"), talk: 2 }]), C("carol9", "Carol", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "tenemos") - 0.2} text="👀 *DARYL VE TODO*" />
        <Card t={t} t0={w("h", "tenemos") - 0.2} t1={D("h") + 0.2} text="🏃 «*TENEMOS QUE IRNOS*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "focus" }, { t: w("i", "le"), talk: 2.5 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "primero") - 0.2} text="✋ «*TODAVÍA NO*»" />
        <Card t={t} t0={w("i", "primero") - 0.2} t1={D("i") + 0.2} text="🤝 «*PRIMERO, AYUDAR A EUGENE*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("mercer", "Mercer", 540, [{ t: 0, expr: "sadness" }, { t: w("j", "duda"), pose: "think", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "duda") - 0.2} text="🛡️ *MERCER NO QUIERE DISPARAR*" />
        <Card t={t} t0={w("j", "duda") - 0.2} t1={D("j") + 0.2} text="🤔 *DUDA OTRA VEZ*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Bebe /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "en") - 0.2} text="👶 *ROSITA PROTEGE A COCO*" />
        <Card t={t} t0={w("k", "en") - 0.2} t1={D("k") + 0.2} text="🌪️ *EN MEDIO DEL CAOS*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "joy" }, { t: w("l", "aprovecha"), pose: "crossed", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "para") - 0.2} text="😏 *LANCE APROVECHA EL CAOS*" />
        <Card t={t} t0={w("l", "para") - 0.2} t1={D("l") + 0.2} text="👑 *PARA GANAR PODER*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "anger" }, { t: w("m", "mira"), look: 1 }])],
    sfx: [{ t: w("m", "ahora"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ahora") - 0.2} text="👀 *PAMELA MIRA DESDE EL BALCÓN*" />
        <Card t={t} t0={w("m", "ahora") - 0.2} t1={D("m") + 0.2} text="⚠️ *AHORA VA POR TODOS*" color={RED} />
      </>
    ),
  },
};

export const w11c17: HorrorDef = {
  id: "w11c17",
  audio: T.audio,
  scenes,
  hook: "Eugene fue a juicio… y la ciudad explotó.",
  hookScene: "e",
  hookAt: w("e", "culpable"),
  hookSfx: "heartbeat",
  question: "¿Eugene debe quedar libre? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 18 👆",
  part: "T11 · CAP 17",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
