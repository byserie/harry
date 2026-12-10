import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Rifle } from "../twd/weapons";
import { Libreta, Negro } from "../twd3/sets4";
import { Perro } from "../twd9/sets10";
import { Oficina } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c20.audio.json";

const T = tools(data, "w11c20");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "surprise" }], { holding: () => <Ballesta /> }), C("leah", "Leah", 760, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    sfx: [{ t: w("a", "encuentra"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌲 *DARYL ENCUENTRA A LEAH*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("leah", "Leah", 540, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Rifle /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "es") - 0.2} text="🛡️ *LEAH TRABAJA PARA LANCE*" />
        <Card t={t} t0={w("b", "es") - 0.2} t1={D("b") + 0.2} text="🎯 *ES LA NUEVA CAZADORA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("leah", "Leah", 360, [{ t: 0, expr: "focus" }, { t: w("c", "le"), talk: 3 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "tenés") - 0.2} text="🗣️ «*YO CUIDO A LOS CHICOS*»" />
        <Card t={t} t0={w("c", "tenés") - 0.2} t1={D("c") + 0.2} text="⛓️ «*TENÉS QUE ENTREGARTE*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "sadness" }, { t: w("d", "le"), talk: 2 }]), C("leah", "Leah", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "vos") - 0.2} text="😔 *DARYL NO LO CREE*" />
        <Card t={t} t0={w("d", "vos") - 0.2} t1={D("d") + 0.2} text="💔 «*VOS NO SOS ASÍ*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("leah", "Leah", 360, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Rifle /> }), C("daryl9", "Daryl", 720, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Ballesta />, facing: -1 })],
    sfx: [{ t: w("e", "daryl"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "daryl") - 0.2} text="🎯 *LEAH APUNTA A DARYL*" />
        <Card t={t} t0={w("e", "daryl") - 0.2} t1={D("e") + 0.2} text="🏹 *DARYL APUNTA A LEAH*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("leah", "Leah", 420, [{ t: 0, expr: "anger" }, { t: w("f", "pelean"), walk: 520, dur: 0.5 }]), C("daryl9", "Daryl", 680, [{ t: 0, expr: "anger" }, { t: w("f", "pelean"), walk: 600, dur: 0.5 }], { facing: -1 })],
    sfx: [{ t: w("f", "pelean"), s: "hit", v: 0.6 }],
    shake: [[w("f", "pelean"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "los") - 0.2} text="⚔️ *PELEAN EN EL BOSQUE*" />
        <Card t={t} t0={w("f", "los") - 0.2} t1={D("f") + 0.2} text="💭 *LOS DOS SABEN LO QUE QUIEREN*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "sadness" }]), C("leah", "Leah", 720, [{ t: 0, expr: "surprise" }, { t: w("g", "cae"), rot: -90, dur: 0.4 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "leah") - 0.2} text="🏆 *DARYL GANA*" />
        <Card t={t} t0={w("g", "leah") - 0.2} t1={D("g") + 0.2} text="⚫ *LEAH CAE*" color={RED} />
        <Negro t={t} t0={w("g", "pantalla")} t1={D("g") + 0.3} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sit", dur: 99 }])],
    fx: ({ t }) => <W><Perro x={820} /></W>,
    sfx: [{ t: 0.2, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "triste") - 0.2} text="🐕 *DARYL, SOLO CON SU PERRO*" />
        <Card t={t} t0={w("h", "triste") - 0.2} t1={D("h") + 0.2} text="😢 *TRISTE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "focus" }, { t: w("i", "llega"), walk: 460, dur: 1 }]), C("pamela", "Pamela", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pide") - 0.2} text="🏙️ *CAROL LLEGA A LA COMMONWEALTH*" />
        <Card t={t} t0={w("i", "pide") - 0.2} t1={D("i") + 0.2} text="👑 *PIDE VER A PAMELA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "focus" }, { t: w("j", "cuenta"), talk: 2.5 }]), C("pamela", "Pamela", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pamela", 1) - 0.2} text="🗣️ *LE CUENTA LO QUE HIZO LANCE*" />
        <Card t={t} t0={w("j", "pamela", 1) - 0.2} t1={D("j") + 0.2} text="😮 *PAMELA NO SABÍA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("pamela", "Pamela", 360, [{ t: 0, expr: "anger" }, { t: w("k", "quita"), pose: "point", dur: 1.6 }]), C("lance", "Lance", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "le") - 0.2} text="😡 *PAMELA SE ENOJA CON LANCE*" />
        <Card t={t} t0={w("k", "le") - 0.2} t1={D("k") + 0.2} text="🚫 *LE QUITA EL PODER*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "anger" }, { t: w("l", "huye"), walk: 1300, dur: 1.5 }], { holding: () => <Libreta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "pero") - 0.2} text="🏃 *LANCE HUYE…*" />
        <Card t={t} t0={w("l", "pero") - 0.2} t1={D("l") + 0.2} text="🤫 *PERO SE LLEVA UN SECRETO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("m", "sabe"), look: 1 }], { holding: () => <Ballesta /> })],
    sfx: [{ t: w("m", "sabe"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "sabe") - 0.2} text="👀 *DARYL MIRA EL CAMINO*" />
        <Card t={t} t0={w("m", "sabe") - 0.2} t1={D("m") + 0.2} text="📍 *SABE DÓNDE ESTÁN LOS CHICOS*" />
      </>
    ),
  },
};

export const w11c20: HorrorDef = {
  id: "w11c20",
  audio: T.audio,
  scenes,
  hook: "Daryl encontró a Leah… y tuvo que pelear con ella.",
  hookScene: "e",
  hookAt: w("e", "leah"),
  hookSfx: "heartbeat",
  question: "¿Daryl hizo lo correcto? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 21 👆",
  part: "T11 · CAP 20",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
