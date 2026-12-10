import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Cuchillo, Pistola } from "../twd/weapons";
import { Bebe } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c10.audio.json";

const T = tools(data, "w10c10");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "anger" }, { t: w("a", "llega"), walk: 700, dur: 2 }], { holding: () => <Cuchillo /> })],
    sfx: [{ t: w("a", "llega"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🧔 *BETA LLEGA A ALEXANDRIA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("susu", "", 300, [{ t: 0, expr: "neutral" }, { t: w("b", "atacan"), walk: 500, dur: 1.5 }]), C("susu", "", 560, [{ t: 0, expr: "neutral" }, { t: w("b", "atacan"), walk: 740, dur: 1.5 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "atacan") - 0.2} text="🤫 *ENTRAN SIN RUIDO*" />
        <Card t={t} t0={w("b", "atacan") - 0.2} t1={D("b") + 0.2} text="⚔️ *ATACAN A LOS GUARDIAS*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("gabriel", "Gabriel", 320, [{ t: 0, expr: "focus" }], { holding: () => <Pistola /> }), C("rosita", "Rosita", 640, [{ t: 0, expr: "focus" }, { t: w("c", "protege"), pose: "hold", dur: 99 }], { holding: () => <Bebe /> })],
    sfx: [{ t: 0.2, s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "rosita") - 0.2} text="💥 *GABRIEL PELEA*" />
        <Card t={t} t0={w("c", "rosita") - 0.2} t1={D("c") + 0.2} text="👶 *ROSITA PROTEGE A SU BEBÉ*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "anger" }, { t: w("d", "quiere"), pose: "point", dur: 1.6 }], { holding: () => <Cuchillo /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "quiere") - 0.2} text="🔎 *BETA BUSCA A LYDIA*" />
        <Card t={t} t0={w("d", "quiere") - 0.2} t1={D("d") + 0.2} text="🎭 *SE LA QUIERE LLEVAR*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("lydia", "Lydia", 360, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "cower", dur: 2 }]), C("beta", "Beta", 860, [{ t: 0, expr: "anger" }, { t: w("e", "pero"), walk: 620, dur: 1 }], { facing: -1 })],
    sfx: [{ t: w("e", "pero"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="🫣 *LYDIA SE ESCONDE*" />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="😱 *BETA LA ENCUENTRA*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("daryl9", "Daryl", 160, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 380, dur: 0.8, run: true }], { holding: () => <Cuchillo /> }), C("beta", "Beta", 700, [{ t: 0, expr: "anger" }], { facing: -1 })],
    sfx: [{ t: w("f", "pelea"), s: "hit", v: 0.7 }],
    shake: [[w("f", "pelea"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pelea") - 0.2} text="🏍️ *DARYL LLEGA A TIEMPO*" />
        <Card t={t} t0={w("f", "pelea") - 0.2} t1={D("f") + 0.2} text="⚔️ *PELEA CON BETA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("daryl9", "Daryl", 340, [{ t: 0, expr: "focus" }, { t: w("g", "dispara"), pose: "hold", dur: 1.5 }], { holding: () => <Ballesta /> }), C("beta", "Beta", 760, [{ t: 0, expr: "anger" }, { t: w("g", "dispara"), expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("g", "dispara"), s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pero") - 0.2} text="💪 *BETA ES MÁS FUERTE*" />
        <Card t={t} t0={w("g", "pero") - 0.2} t1={D("g") + 0.2} text="🏹 *DARYL LE DISPARA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("beta", "Beta", 540, [{ t: 0, expr: "sadness" }, { t: w("h", "escapa"), walk: 1300, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "los") - 0.2} text="🏃 *BETA ESCAPA, HERIDO*" />
        <Card t={t} t0={w("h", "los") - 0.2} t1={D("h") + 0.2} text="🌲 *SE VAN TODOS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 400, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 520, dur: 3 }]), C("alpha", "Alfa", 160, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 280, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "negan") - 0.2} text="🌲 *EN EL BOSQUE…*" />
        <Card t={t} t0={w("i", "negan") - 0.2} t1={D("i") + 0.2} text="🚶 *NEGAN Y ALFA JUNTOS*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "joy" }, { t: w("j", "le"), talk: 2.5 }, { t: w("j", "le"), pose: "point", dur: 1.6 }]), C("alpha", "Alfa", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "un") - 0.2} text="🗣️ «*TE VOY A MOSTRAR ALGO*»" />
        <Card t={t} t0={w("j", "un") - 0.2} t1={D("j") + 0.2} text="📍 «*UN LUGAR ESPECIAL*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("alpha", "Alfa", 360, [{ t: 0, expr: "joy" }, { t: w("k", "alfa"), walk: 560, dur: 2 }]), C("negan9", "Negan", 760, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "confía") - 0.2} text="🚶 *ALFA LO SIGUE*" />
        <Card t={t} t0={w("k", "confía") - 0.2} t1={D("k") + 0.2} text="🤝 *CONFÍA EN ÉL*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("lydia", "Lydia", 400, [{ t: 0, expr: "joy" }, { t: w("l", "abraza"), walk: 500, dur: 0.6 }]), C("daryl9", "Daryl", 640, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "le") - 0.2} text="🫂 *LYDIA ABRAZA A DARYL*" />
        <Card t={t} t0={w("l", "le") - 0.2} t1={D("l") + 0.2} text="❤️ «*GRACIAS POR VOLVER*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "focus" }, { t: w("m", "tiene"), look: 1 }])],
    sfx: [{ t: w("m", "tiene"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "tiene") - 0.2} text="👀 *NEGAN MIRA A ALFA*" />
        <Card t={t} t0={w("m", "tiene") - 0.2} t1={D("m") + 0.2} text="🤫 *TIENE UN PLAN SECRETO*" color={RED} />
      </>
    ),
  },
};

export const w10c10: HorrorDef = {
  id: "w10c10",
  audio: T.audio,
  scenes,
  hook: "Beta atacó Alexandria… disfrazado entre los muertos.",
  hookScene: "a",
  hookAt: w("a", "beta"),
  hookSfx: "heartbeat",
  question: "¿Beta es el villano más fuerte? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T10 · CAP 10",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
