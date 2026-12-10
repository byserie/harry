import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Horda } from "../twd/sets2";
import { Ballesta, Bate, Rifle } from "../twd/weapons";
import { Bebe, Negro } from "../twd3/sets4";
import { Hospital } from "../twd5/sets6";
import { Commonwealth, Oficina } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c23.audio.json";

const T = tools(data, "w11c23");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("trooper", "", 540, [{ t: 0, expr: "surprise" }, { t: w("a", "entra"), look: 1 }], { holding: () => <Rifle /> })],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🧟 *LA MANADA ENTRA A LA CIUDAD*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "anger" }, { t: w("b", "abre"), pose: "point", dur: 1.6 }])],
    sfx: [{ t: w("b", "abre"), s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "un") - 0.2} text="🚪 *PAMELA ABRE LAS PUERTAS*" />
        <Card t={t} t0={w("b", "un") - 0.2} t1={D("b") + 0.2} text="❌ *UN ERROR ENORME*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("woodbury1", "", 360, [{ t: 0, expr: "surprise" }, { t: w("c", "corre"), walk: -200, dur: 1.5, run: true }]), C("woodbury2", "", 640, [{ t: 0, expr: "surprise" }, { t: w("c", "corre"), walk: 1300, dur: 1.5, run: true }])],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    sfx: [{ t: w("c", "entran"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "la") - 0.2} text="🧟 *LOS MUERTOS ENTRAN*" />
        <Card t={t} t0={w("c", "la") - 0.2} t1={D("c") + 0.2} text="😱 *LA GENTE CORRE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("daryl9", "Daryl", 200, [{ t: 0, expr: "focus" }, { t: w("d", "entran"), walk: 340, dur: 2 }], { holding: () => <Ballesta /> }), C("carol9", "Carol", 400, [{ t: 0, expr: "focus" }, { t: w("d", "entran"), walk: 540, dur: 2 }]), C("maggie10", "Maggie", 600, [{ t: 0, expr: "focus" }, { t: w("d", "entran"), walk: 740, dur: 2 }]), C("negan9", "Negan", 800, [{ t: 0, expr: "focus" }, { t: w("d", "entran"), walk: 940, dur: 2 }], { holding: () => <Bate /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "para") - 0.2} text="🚶 *ENTRAN A LA CIUDAD*" />
        <Card t={t} t0={w("d", "para") - 0.2} t1={D("d") + 0.2} text="🤝 *PARA AYUDAR*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "focus" }, { t: w("e", "salva"), pose: "hold", dur: 2 }], { holding: () => <Bebe /> })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="🦸 *ROSITA SALVA A COCO*" />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="😟 *PERO ALGO LE PASA*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "sadness" }, { t: w("f", "no"), pose: "sad", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "no") - 0.2} text="🩹 *ROSITA TIENE UNA HERIDA*" />
        <Card t={t} t0={w("f", "no") - 0.2} t1={D("f") + 0.2} text="🤐 *NO LE DICE A NADIE*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("luke", "Luke", 540, [{ t: 0, expr: "sadness" }, { t: w("g", "pantalla"), rot: -90, dur: 0.4 }])],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "le") - 0.2} text="🎵 *LUKE SE QUEDA ATRÁS*" />
        <Card t={t} t0={w("g", "le") - 0.2} t1={D("g") + 0.2} text="⚫ *LLEGA SU FINAL*" color={RED} />
        <Negro t={t} t0={w("g", "pantalla")} t1={D("g") + 0.3} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("jules", "Jules", 540, [{ t: 0, expr: "sadness" }, { t: w("h", "llora"), pose: "sad", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "todos") - 0.2} text="😭 *JULES LLORA POR LUKE*" />
        <Card t={t} t0={w("h", "todos") - 0.2} t1={D("h") + 0.2} text="💔 *TODOS SUFREN*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "surprise" }]), C("max", "Max", 700, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "se") - 0.2} text="🏢 *EUGENE Y MAX…*" />
        <Card t={t} t0={w("i", "se") - 0.2} t1={D("i") + 0.2} text="🫣 *SE REFUGIAN*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, expr: "focus" }, { t: w("j", "cuida"), pose: "hold", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "cuida") - 0.2} text="🏥 *EN EL HOSPITAL*" />
        <Card t={t} t0={w("j", "cuida") - 0.2} t1={D("j") + 0.2} text="💙 *EZEQUIEL CUIDA HERIDOS*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("judith", "Judith", 540, [{ t: 0, expr: "focus" }, { t: w("k", "busca"), walk: 900, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "busca") - 0.2} text="😟 *JUDITH SE SEPARA*" />
        <Card t={t} t0={w("k", "busca") - 0.2} t1={D("k") + 0.2} text="🔎 *BUSCA A DARYL*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("judith", "Judith", 440, [{ t: 0, expr: "surprise" }, { t: w("l", "cae"), rot: -90, dur: 0.4 }]), C("daryl9", "Daryl", 760, [{ t: 0, expr: "surprise" }, { t: w("l", "carga"), walk: 560, dur: 0.6, run: true }], { facing: -1 })],
    sfx: [{ t: w("l", "dispara"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "daryl") - 0.2} text="💥 *UN DISPARO POR ERROR*" color={RED} />
        <Card t={t} t0={w("l", "daryl") - 0.2} t1={D("l") + 0.2} text="🦸 *DARYL LA CARGA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("daryl9", "Daryl", 300, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 900, dur: 3, run: true }])],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    sfx: [{ t: w("m", "tiene"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "tiene") - 0.2} text="🏃 *DARYL CORRE CON JUDITH*" />
        <Card t={t} t0={w("m", "tiene") - 0.2} t1={D("m") + 0.2} text="🏥 *TIENE QUE SALVARLA*" color={RED} />
      </>
    ),
  },
};

export const w11c23: HorrorDef = {
  id: "w11c23",
  audio: T.audio,
  scenes,
  hook: "Una manada gigante entró a la Commonwealth… y todo cambió.",
  hookScene: "c",
  hookAt: w("c", "muertos"),
  hookSfx: "heartbeat",
  question: "¿Pueden salvar la Commonwealth? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 24 👆",
  part: "T11 · CAP 23",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
