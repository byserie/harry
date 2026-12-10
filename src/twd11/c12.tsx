import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Hacha } from "../twd/weapons";
import { Telefono } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Commonwealth } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c12.audio.json";

const T = tools(data, "w11c12");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("trooper", "", 300, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "hold", dur: 3 }]), C("maggie10", "Maggie", 700, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔨 *LA COMMONWEALTH AYUDA A RECONSTRUIR*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("trooper", "", 300, [{ t: 0, expr: "neutral" }]), C("earl", "Earl", 560, [{ t: 0, expr: "joy" }]), C("alden", "Alden", 800, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "todos") - 0.2} text="🥫 *SOLDADOS, COMIDA, OBREROS*" />
        <Card t={t} t0={w("b", "todos") - 0.2} t1={D("b") + 0.2} text="😊 *TODOS FELICES*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }, { t: w("c", "le"), talk: 2 }]), C("gabriel", "Gabriel", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "esto") - 0.2} text="🤨 *MAGGIE NO CONFÍA*" />
        <Card t={t} t0={w("c", "esto") - 0.2} t1={D("c") + 0.2} text="💸 «*NOS VA A SALIR CARO*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("pamela", "Pamela", 400, [{ t: 0, expr: "joy" }, { t: w("d", "llega"), walk: 500, dur: 2 }]), C("trooper", "", 160, [{ t: 0, expr: "neutral" }, { t: w("d", "llega"), walk: 260, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "con") - 0.2} text="👑 *PAMELA LLEGA A HILLTOP*" />
        <Card t={t} t0={w("d", "con") - 0.2} t1={D("d") + 0.2} text="🛡️ *CON SUS SOLDADOS*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("pamela", "Pamela", 360, [{ t: 0, expr: "joy" }, { t: w("e", "le"), talk: 2.5 }, { t: w("e", "le"), pose: "wave", dur: 1.6 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "juntas") - 0.2} text="🤝 «*PODEMOS SER AMIGAS*»" />
        <Card t={t} t0={w("e", "juntas") - 0.2} t1={D("e") + 0.2} text="💪 «*JUNTAS SOMOS MÁS FUERTES*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }, { t: w("f", "le"), talk: 2 }, { t: w("f", "le"), pose: "point", dur: 1.6 }]), C("pamela", "Pamela", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "hilltop") - 0.2} text="😤 *MAGGIE LE RESPONDE:*" />
        <Card t={t} t0={w("f", "hilltop") - 0.2} t1={D("f") + 0.2} text="🚫 «*HILLTOP NO ESTÁ EN VENTA*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "joy" }]), C("annie", "Annie", 700, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("g", "se"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "se") - 0.2} text="🏡 *NEGAN VIVE LEJOS*" />
        <Card t={t} t0={w("g", "se") - 0.2} t1={D("g") + 0.2} text="💍 *¡SE CASÓ! CON ANNIE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "joy" }, { t: w("h", "trabaja"), pose: "hold", dur: 3 }], { holding: () => <Hacha /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "está") - 0.2} text="🌾 *NEGAN TRABAJA EN EL CAMPO*" />
        <Card t={t} t0={w("h", "está") - 0.2} t1={D("h") + 0.2} text="😌 *YA NO QUIERE PELEAR*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [C("annie", "Annie", 360, [{ t: 0, expr: "joy" }, { t: w("i", "le"), talk: 2 }]), C("negan9", "Negan", 700, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "estoy") - 0.2} text="🗣️ *ANNIE LE DICE:*" />
        <Card t={t} t0={w("i", "estoy") - 0.2} t1={D("i") + 0.2} text="👶 «*ESTOY ESPERANDO UN BEBÉ*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "joy" }, { t: w("j", "va"), pose: "cheer", dur: 2 }])],
    sfx: [{ t: w("j", "va"), s: "fanfare", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "va") - 0.2} text="😮 *NEGAN NO LO PUEDE CREER*" />
        <Card t={t} t0={w("j", "va") - 0.2} t1={D("j") + 0.2} text="👶 *¡VA A SER PAPÁ!*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("sebastian", "Sebastian", 540, [{ t: 0, expr: "joy" }, { t: w("k", "roba"), pose: "shrug", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "nadie") - 0.2} text="🙄 *SEBASTIAN ROBA Y SE RÍE*" />
        <Card t={t} t0={w("k", "nadie") - 0.2} t1={D("k") + 0.2} text="🚫 *NADIE LO PARA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "focus" }]), C("max", "Max", 700, [{ t: 0, expr: "focus" }, { t: w("l", "graba"), pose: "hold", dur: 3 }], { holding: () => <Telefono />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "max", 1) - 0.2} text="👀 *EUGENE Y MAX LO VEN*" />
        <Card t={t} t0={w("l", "max", 1) - 0.2} t1={D("l") + 0.2} text="📹 *MAX GRABA TODO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("m", "mira"), look: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "sabe") - 0.2} text="👀 *PAMELA SE VA*" />
        <Card t={t} t0={w("m", "sabe") - 0.2} t1={D("m") + 0.2} text="⚠️ *VA A VOLVER*" color={RED} />
      </>
    ),
  },
};

export const w11c12: HorrorDef = {
  id: "w11c12",
  audio: T.audio,
  scenes,
  hook: "Pamela visitó Hilltop… y Maggie no la quería ahí.",
  hookScene: "d",
  hookAt: w("d", "pamela"),
  hookSfx: "heartbeat",
  question: "¿Maggie tiene razón? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T11 · CAP 12",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
