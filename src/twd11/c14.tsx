import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bolsa } from "../twd/weapons";
import { Deposito, Telefono } from "../twd3/sets4";
import { Hospital } from "../twd5/sets6";
import { Commonwealth, Oficina } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c14.audio.json";

const T = tools(data, "w11c14");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("sebastian", "Sebastian", 540, [{ t: 0, expr: "joy" }, { t: w("a", "hace"), pose: "shrug", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😏 *SEBASTIAN HACE DE LAS SUYAS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("sebastian", "Sebastian", 540, [{ t: 0, expr: "joy" }, { t: w("b", "roba"), walk: 1200, dur: 2 }], { holding: () => <Bolsa /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "para") - 0.2} text="💊 *ROBA MEDICINAS*" color={RED} />
        <Card t={t} t0={w("b", "para") - 0.2} t1={D("b") + 0.2} text="😎 *PARA ÉL Y SUS AMIGOS*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "surprise" }, { t: w("c", "faltan"), look: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "hay") - 0.2} text="🔎 *FALTAN MEDICINAS*" />
        <Card t={t} t0={w("c", "hay") - 0.2} t1={D("c") + 0.2} text="🤒 *HAY GENTE QUE LAS NECESITA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "anger" }, { t: w("d", "queja"), talk: 2 }, { t: w("d", "queja"), pose: "point", dur: 1.6 }]), C("lance", "Lance", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pero") - 0.2} text="😠 *EZEQUIEL SE QUEJA*" />
        <Card t={t} t0={w("d", "pero") - 0.2} t1={D("d") + 0.2} text="🤐 «*NO TE METAS*»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [C("max", "Max", 540, [{ t: 0, expr: "surprise" }, { t: w("e", "encuentra"), pose: "point", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "sebastian") - 0.2} text="🔎 *MAX ENCUENTRA PRUEBAS*" />
        <Card t={t} t0={w("e", "sebastian") - 0.2} t1={D("e") + 0.2} text="📦 *UN DEPÓSITO DE COSAS ROBADAS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 240, [{ t: 0, expr: "focus" }]), C("max", "Max", 460, [{ t: 0, expr: "focus" }]), C("yumiko", "Yumiko", 680, [{ t: 0, expr: "focus" }]), C("princess", "Princess", 880, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "hacen") - 0.2} text="🧠 *ARMAN UN PLAN*" />
        <Card t={t} t0={w("f", "hacen") - 0.2} t1={D("f") + 0.2} text="📢 *MOSTRAR LA VERDAD*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("princess", "Princess", 540, [{ t: 0, expr: "joy" }, { t: w("g", "graba"), pose: "hold", dur: 3 }], { holding: () => <Telefono /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "graba") - 0.2} text="🎭 *PRINCESS ENTRA A LA FIESTA*" />
        <Card t={t} t0={w("g", "graba") - 0.2} t1={D("g") + 0.2} text="📹 *GRABA TODO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Commonwealth t={t} night party />,
    chars: [C("sebastian", "Sebastian", 360, [{ t: 0, expr: "anger" }, { t: w("h", "descubre"), pose: "point", dur: 1.6 }]), C("princess", "Princess", 700, [{ t: 0, expr: "surprise" }, { t: w("h", "pero"), walk: 1300, dur: 1, run: true }], { facing: -1 })],
    sfx: [{ t: w("h", "pero"), s: "whoosh", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pero") - 0.2} text="😡 *SEBASTIAN LA DESCUBRE*" />
        <Card t={t} t0={w("h", "pero") - 0.2} t1={D("h") + 0.2} text="🏃 *PERO ELLA ESCAPA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("daryl9", "Daryl", 380, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "sit", dur: 99 }]), C("carol9", "Carol", 640, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "sit", dur: 99 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "hablan") - 0.2} text="🪑 *MIENTRAS TANTO…*" />
        <Card t={t} t0={w("i", "hablan") - 0.2} t1={D("i") + 0.2} text="🗣️ *DARYL Y CAROL HABLAN*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("carol9", "Carol", 380, [{ t: 0, expr: "focus" }, { t: w("j", "le"), talk: 3 }, { t: 0.2, pose: "sit", dur: 99 }]), C("daryl9", "Daryl", 640, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "sit", dur: 99 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pero") - 0.2} text="🎲 «*JUEGO EL JUEGO DE LANCE*»" />
        <Card t={t} t0={w("j", "pero") - 0.2} t1={D("j") + 0.2} text="🏆 «*PERO VOY A GANAR*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("daryl9", "Daryl", 380, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "sit", dur: 99 }]), C("carol9", "Carol", 640, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "sit", dur: 99 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "siempre") - 0.2} text="🤝 *DARYL CONFÍA EN CAROL*" />
        <Card t={t} t0={w("k", "siempre") - 0.2} t1={D("k") + 0.2} text="💙 *SIEMPRE LO HIZO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("max", "Max", 540, [{ t: 0, expr: "focus" }, { t: w("l", "sube"), pose: "hold", dur: 2 }], { holding: () => <Telefono /> })],
    sfx: [{ t: w("l", "sube"), s: "zap", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "a") - 0.2} text="📢 *MAX SUBE EL VIDEO…*" />
        <Card t={t} t0={w("l", "a") - 0.2} t1={D("l") + 0.2} text="🔊 *A TODOS LOS PARLANTES*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "anger" }, { t: w("m", "está"), pose: "crossed", dur: 3 }])],
    sfx: [{ t: w("m", "pamela"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "pamela") - 0.2} text="👂 *TODOS ESCUCHAN LA VERDAD*" />
        <Card t={t} t0={w("m", "pamela") - 0.2} t1={D("m") + 0.2} text="😡 *PAMELA, FURIOSA*" color={RED} />
      </>
    ),
  },
};

export const w11c14: HorrorDef = {
  id: "w11c14",
  audio: T.audio,
  scenes,
  hook: "El hijo de Pamela robó medicinas… y nadie lo castigó.",
  hookScene: "b",
  hookAt: w("b", "medicinas"),
  hookSfx: "heartbeat",
  question: "¿Sebastian es el peor? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T11 · CAP 14",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
