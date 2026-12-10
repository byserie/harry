import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pueblo } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Cuchillo } from "../twd/weapons";
import { Negro } from "../twd3/sets4";
import { CampSusu, Mascara } from "../twd9/sets10";
import { BolsaCabeza } from "./sets11";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c12.audio.json";

const T = tools(data, "w10c12");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 400, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 540, dur: 3 }]), C("alpha", "Alfa", 160, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 300, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌲 *NEGAN Y ALFA, SOLOS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 340, [{ t: 0, expr: "joy" }, { t: w("b", "le"), talk: 2.5 }]), C("alpha", "Alfa", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "un") - 0.2} text="🗣️ «*TE QUIERO MOSTRAR ALGO*»" />
        <Card t={t} t0={w("b", "un") - 0.2} t1={D("b") + 0.2} text="🏡 «*UN PUEBLO TRANQUILO*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("alpha", "Alfa", 360, [{ t: 0, expr: "sadness" }, { t: w("c", "le"), talk: 2.5 }]), C("negan9", "Negan", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "le") - 0.2} text="📖 *ALFA CUENTA SU PASADO*" />
        <Card t={t} t0={w("c", "le") - 0.2} t1={D("c") + 0.2} text="👧 *LE HABLA DE LYDIA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("alpha", "Alfa", 360, [{ t: 0, expr: "sadness" }, { t: w("d", "le"), talk: 2.5 }]), C("negan9", "Negan", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "para") - 0.2} text="💭 «*LA DEJÉ IR…*»" />
        <Card t={t} t0={w("d", "para") - 0.2} t1={D("d") + 0.2} text="🕊️ «*PARA QUE FUERA LIBRE*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "neutral" }, { t: w("e", "pero"), pose: "hold", dur: 3 }], { holding: () => <Cuchillo /> })],
    sfx: [{ t: w("e", "pero"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="🙂 *NEGAN ESCUCHA*" />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="🔪 *TIENE UN CUCHILLO*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Pueblo t={t} />,
    chars: [C("alpha", "Alfa", 360, [{ t: 0, expr: "neutral" }, { t: w("f", "alfa"), look: 1 }]), C("negan9", "Negan", 640, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "alfa") - 0.2} text="🏚️ *UN LUGAR ABANDONADO*" />
        <Card t={t} t0={w("f", "alfa") - 0.2} t1={D("f") + 0.2} text="👀 *ALFA MIRA ALREDEDOR*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Pueblo t={t} />,
    chars: [C("alpha", "Alfa", 440, [{ t: 0, expr: "surprise" }, { t: w("g", "pantalla"), rot: -90, dur: 0.4 }], { facing: -1 }), C("negan9", "Negan", 240, [{ t: 0, expr: "anger" }, { t: w("g", "ataca"), walk: 340, dur: 0.4 }], { holding: () => <Cuchillo /> })],
    sfx: [{ t: w("g", "ataca"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pantalla") - 0.2} text="⚡ *NEGAN LA ATACA*" color={RED} />
        <Card t={t} t0={w("g", "pantalla") - 0.2} t1={D("g") + 0.2} text="⚫ *POR LA ESPALDA*" />
        <Negro t={t} t0={w("g", "pantalla")} t1={D("g") + 0.3} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "joy" }]), C("carol9", "Carol", 760, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "era") - 0.2} text="🧠 *LO PLANEÓ TODO*" />
        <Card t={t} t0={w("h", "era") - 0.2} t1={D("h") + 0.2} text="🤝 *UN TRATO SECRETO CON CAROL*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "neutral" }, { t: w("i", "camina"), walk: 900, dur: 3 }], { holding: () => <BolsaCabeza /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "camina") - 0.2} text="🎒 *NEGAN CARGA UNA BOLSA*" />
        <Card t={t} t0={w("i", "camina") - 0.2} t1={D("i") + 0.2} text="🚶 *Y VUELVE*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "neutral" }, { t: w("j", "muestra"), pose: "hold", dur: 2 }], { holding: () => <BolsaCabeza /> }), C("carol9", "Carol", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "le") - 0.2} text="🌲 *SE ENCUENTRA CON CAROL*" />
        <Card t={t} t0={w("j", "le") - 0.2} t1={D("j") + 0.2} text="🎒 *LE MUESTRA LA BOLSA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "focus" }, { t: w("k", "solo"), expr: "neutral" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "solo") - 0.2} text="👀 *CAROL MIRA*" />
        <Card t={t} t0={w("k", "solo") - 0.2} t1={D("k") + 0.2} text="😶 *SOLO ASIENTE*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Pueblo t={t} />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "anger" }, { t: w("l", "grita"), pose: "armsUp", dur: 2 }])],
    sfx: [{ t: w("l", "grita"), s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "grita") - 0.2} text="🧔 *BETA ENCUENTRA EL LUGAR*" />
        <Card t={t} t0={w("l", "grita") - 0.2} t1={D("l") + 0.2} text="😱 *GRITA, DESESPERADO*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "anger" }, { t: w("m", "jura"), pose: "point", dur: 1.6 }], { holding: () => <Mascara /> })],
    sfx: [{ t: w("m", "ahora"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "ahora") - 0.2} text="⚔️ *BETA JURA VENGANZA*" />
        <Card t={t} t0={w("m", "ahora") - 0.2} t1={D("m") + 0.2} text="👑 *AHORA MANDA ÉL*" color={RED} />
      </>
    ),
  },
};

export const w10c12: HorrorDef = {
  id: "w10c12",
  audio: T.audio,
  scenes,
  hook: "Negan llevó a Alfa a un lugar especial… y la traicionó.",
  hookScene: "g",
  hookAt: w("g", "ataca"),
  hookSfx: "heartbeat",
  question: "¿Negan hizo lo correcto? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T10 · CAP 12",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
