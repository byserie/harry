import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Alexandria } from "../twd5/sets6";
import { Lago } from "../twd6/sets7";
import { Oficina } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c13.audio.json";

const T = tools(data, "w11c13");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("lance", "Lance", 360, [{ t: 0, expr: "joy" }, { t: w("a", "manda"), talk: 2.5 }]), C("aaron", "Aaron", 620, [{ t: 0, expr: "neutral" }]), C("gabriel", "Gabriel", 840, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="📋 *LANCE LOS MANDA EN MISIÓN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    chars: [C("aaron", "Aaron", 360, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 460, dur: 2 }]), C("gabriel", "Gabriel", 620, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 720, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "algo") - 0.2} text="🏞️ *A RIVERBEND, AL LADO DEL RÍO*" />
        <Card t={t} t0={w("b", "algo") - 0.2} t1={D("b") + 0.2} text="❓ *ALGO RARO PASA AHÍ*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    chars: [C("toby", "", 360, [{ t: 0, expr: "neutral" }]), C("woodbury1", "", 600, [{ t: 0, expr: "neutral" }]), C("woodbury2", "", 840, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "los") - 0.2} text="👥 *UN GRUPO EXTRAÑO*" />
        <Card t={t} t0={w("c", "los") - 0.2} t1={D("c") + 0.2} text="⚔️ *LOS SEÑORES DE LA GUERRA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    chars: [C("toby", "Toby", 540, [{ t: 0, expr: "joy" }, { t: w("d", "sonríe"), pose: "crossed", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "sonríe") - 0.2} text="👑 *EL JEFE: TOBY*" />
        <Card t={t} t0={w("d", "sonríe") - 0.2} t1={D("d") + 0.2} text="😏 *SONRÍE, PERO NO ES BUENO*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    chars: [C("toby", "Toby", 360, [{ t: 0, expr: "joy" }, { t: w("e", "recibe"), pose: "wave", dur: 1.6 }]), C("aaron", "Aaron", 720, [{ t: 0, expr: "focus" }, { t: w("e", "pero"), expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="🍽️ *LOS RECIBE CON UNA CENA*" />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="🤨 *AARON SIENTE ALGO MAL*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Lago t={t} />,
    chars: [C("aaron", "Aaron", 360, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "armsUp", dur: 99 }]), C("gabriel", "Gabriel", 640, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "armsUp", dur: 99 }], { facing: -1 })],
    sfx: [{ t: w("f", "encierran"), s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "es") - 0.2} text="🔒 *¡LOS ENCIERRAN!*" />
        <Card t={t} t0={w("f", "es") - 0.2} t1={D("f") + 0.2} text="⚠️ *ES UNA TRAMPA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Lago t={t} />,
    chars: [C("toby", "Toby", 540, [{ t: 0, expr: "joy" }, { t: w("g", "quiere"), talk: 2.5 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "usar") - 0.2} text="🤝 *TOBY QUIERE UN TRATO CON LANCE*" />
        <Card t={t} t0={w("g", "usar") - 0.2} t1={D("g") + 0.2} text="⛓️ *USARLOS COMO REHENES*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Lago t={t} />,
    chars: [C("gabriel", "Gabriel", 360, [{ t: 0, expr: "focus" }, { t: w("h", "le"), talk: 2 }]), C("aaron", "Aaron", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "tenemos") - 0.2} text="🗣️ *GABRIEL A AARON:*" />
        <Card t={t} t0={w("h", "tenemos") - 0.2} t1={D("h") + 0.2} text="🏃 «*TENEMOS QUE SALIR*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "joy" }, { t: w("i", "no"), pose: "crossed", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "y") - 0.2} text="📞 *LANCE SE ENTERA DE TODO*" />
        <Card t={t} t0={w("i", "y") - 0.2} t1={D("i") + 0.2} text="😶 *Y NO HACE NADA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "joy" }, { t: w("j", "pero"), pose: "shrug", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pero") - 0.2} text="🎯 *QUIERE QUE TOBY PIERDA*" />
        <Card t={t} t0={w("j", "pero") - 0.2} t1={D("j") + 0.2} text="🧼 *SIN ENSUCIARSE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Lago t={t} />,
    chars: [C("aaron", "Aaron", 360, [{ t: 0, expr: "anger" }, { t: w("k", "escapan"), walk: 900, dur: 1.5, run: true }]), C("gabriel", "Gabriel", 160, [{ t: 0, expr: "anger" }, { t: w("k", "escapan"), walk: 700, dur: 1.5, run: true }])],
    sfx: [{ t: w("k", "pelean"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "pelean") - 0.2} text="🌙 *ESCAPAN DE NOCHE*" />
        <Card t={t} t0={w("k", "pelean") - 0.2} t1={D("k") + 0.2} text="⚔️ *PELEAN CON LOS GUARDIAS*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("aaron", "Aaron", 300, [{ t: 0, expr: "sadness" }, { t: w("l", "cuentan"), talk: 2 }]), C("gabriel", "Gabriel", 520, [{ t: 0, expr: "sadness" }]), C("maggie10", "Maggie", 780, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "le") - 0.2} text="🏠 *LLEGAN A ALEXANDRIA*" />
        <Card t={t} t0={w("l", "le") - 0.2} t1={D("l") + 0.2} text="🗣️ *LE CUENTAN TODO A MAGGIE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "anger" }, { t: w("m", "aprieta"), pose: "crossed", dur: 3 }])],
    sfx: [{ t: w("m", "lance"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "lance") - 0.2} text="😤 *MAGGIE APRIETA LOS DIENTES*" />
        <Card t={t} t0={w("m", "lance") - 0.2} t1={D("m") + 0.2} text="🎭 *LANCE LOS USÓ*" color={RED} />
      </>
    ),
  },
};

export const w11c13: HorrorDef = {
  id: "w11c13",
  audio: T.audio,
  scenes,
  hook: "Aaron y Gabriel viajaron a una aldea… y era una trampa.",
  hookScene: "f",
  hookAt: w("f", "trampa"),
  hookSfx: "heartbeat",
  question: "¿Lance es el verdadero villano? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T11 · CAP 13",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
