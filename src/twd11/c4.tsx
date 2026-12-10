import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta } from "../twd/weapons";
import { Escoba } from "../twd3/sets4";
import { Perro } from "../twd9/sets10";
import { Commonwealth } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c4.audio.json";

const T = tools(data, "w11c4");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 300, [{ t: 0, expr: "surprise" }, { t: w("a", "entra"), walk: 420, dur: 2 }]), C("princess", "Princess", 560, [{ t: 0, expr: "joy" }, { t: w("a", "entra"), walk: 680, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏙️ *ENTRAN A LA COMMONWEALTH*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("ezequiel", "Ezequiel", 360, [{ t: 0, expr: "surprise" }, { t: w("b", "hay"), look: 1 }]), C("yumiko", "Yumiko", 700, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "hay") - 0.2} text="🏙️ *UNA CIUDAD ENORME Y LIMPIA*" />
        <Card t={t} t0={w("b", "hay") - 0.2} t1={D("b") + 0.2} text="🍔 *¡HASTA RESTAURANTES!*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("yumiko", "Yumiko", 360, [{ t: 0, expr: "surprise" }, { t: w("c", "corre"), walk: 900, dur: 1, run: true }]), C("trooper", "", 760, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "corre") - 0.2} text="❓ *YUMIKO PREGUNTA POR TOMI*" />
        <Card t={t} t0={w("c", "corre") - 0.2} t1={D("c") + 0.2} text="🏃 *¡VIVE AHÍ! CORRE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("yumiko", "Yumiko", 400, [{ t: 0, expr: "joy" }, { t: w("d", "abrazan"), walk: 500, dur: 0.6 }]), C("tomi", "Tomi", 660, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("d", "abrazan"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "los") - 0.2} text="👨‍⚕️ *TOMI ES MÉDICO*" />
        <Card t={t} t0={w("d", "los") - 0.2} t1={D("d") + 0.2} text="🫂 *SE ABRAZAN*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "sadness" }, { t: w("e", "no"), look: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "nadie") - 0.2} text="🔎 *EUGENE BUSCA A STEPHANIE*" />
        <Card t={t} t0={w("e", "nadie") - 0.2} t1={D("e") + 0.2} text="❓ *NADIE SABE DÓNDE ESTÁ*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "sadness" }, { t: w("f", "limpiar"), pose: "hold", dur: 3 }], { holding: () => <Escoba /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "lo") - 0.2} text="🧹 *EZEQUIEL TIENE QUE TRABAJAR*" />
        <Card t={t} t0={w("f", "lo") - 0.2} t1={D("f") + 0.2} text="🧽 *LIMPIA CALLES*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("princess", "Princess", 360, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "wave", dur: 1.6 }]), C("mercer", "Mercer", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "es") - 0.2} text="💜 *PRINCESS CONOCE A MERCER*" />
        <Card t={t} t0={w("g", "es") - 0.2} t1={D("g") + 0.2} text="🛡️ *EL JEFE DE LOS SOLDADOS*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("maggie10", "Maggie", 300, [{ t: 0, expr: "sadness" }]), C("gabriel", "Gabriel", 540, [{ t: 0, expr: "sadness" }]), C("alden", "Alden", 780, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sit", dur: 99 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "están") - 0.2} text="🌲 *MAGGIE Y SU GRUPO SE JUNTAN*" />
        <Card t={t} t0={w("h", "están") - 0.2} t1={D("h") + 0.2} text="😓 *CANSADOS Y HERIDOS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("gabriel", "Gabriel", 360, [{ t: 0, expr: "focus" }, { t: w("i", "le"), talk: 2.5 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "tenemos") - 0.2} text="🗣️ *GABRIEL LE DICE:*" />
        <Card t={t} t0={w("i", "tenemos") - 0.2} t1={D("i") + 0.2} text="🥫 «*TENEMOS QUE LLEGAR A LA BASE*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 400, [{ t: 0, expr: "joy" }, { t: w("j", "aparece"), walk: 540, dur: 1 }], { holding: () => <Ballesta /> }), C("maggie10", "Maggie", 760, [{ t: 0, expr: "joy" }], { facing: -1 })],
    fx: ({ t }) => <W><Perro x={220} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "todos") - 0.2} text="🐕 *DARYL APARECE CON SU PERRO*" />
        <Card t={t} t0={w("j", "todos") - 0.2} t1={D("j") + 0.2} text="😃 *TODOS SE ALEGRAN*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: w("k", "nadie"), look: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "nadie") - 0.2} text="❓ *PERO…*" />
        <Card t={t} t0={w("k", "nadie") - 0.2} t1={D("k") + 0.2} text="🌲 *¿DÓNDE ESTÁ NEGAN?*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "surprise" }, { t: w("l", "es"), expr: "joy" }]), C("max", "Stephanie", 720, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("l", "es"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "es") - 0.2} text="👀 *EUGENE VE UNA CARA*" />
        <Card t={t} t0={w("l", "es") - 0.2} t1={D("l") + 0.2} text="💖 *¡ES STEPHANIE!*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Commonwealth t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "joy" }]), C("max", "Stephanie", 720, [{ t: 0, expr: "neutral" }, { t: w("m", "pero"), look: -1 }], { facing: -1 })],
    sfx: [{ t: w("m", "pero"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "pero") - 0.2} text="😊 *EUGENE SONRÍE*" />
        <Card t={t} t0={w("m", "pero") - 0.2} t1={D("m") + 0.2} text="🤫 *PERO ELLA ESCONDE ALGO*" color={RED} />
      </>
    ),
  },
};

export const w11c4: HorrorDef = {
  id: "w11c4",
  audio: T.audio,
  scenes,
  hook: "Llegaron a la Commonwealth… y era una ciudad perfecta.",
  hookScene: "b",
  hookAt: w("b", "ciudad"),
  hookSfx: "heartbeat",
  question: "¿Vivirías en la Commonwealth? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T11 · CAP 4",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
