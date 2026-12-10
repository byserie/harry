import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Radio } from "../twd/sets";
import { Bosque, Horda } from "../twd/sets2";
import { Ballesta, Cuchillo } from "../twd/weapons";
import { Negro } from "../twd3/sets4";
import { Enfermeria } from "../twd8/sets9";
import { CampSusu, Mascara } from "../twd9/sets10";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c6.audio.json";

const T = tools(data, "w10c6");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 340, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "point", dur: 1.6 }]), C("negan9", "Negan", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🧪 *ALFA PONE A PRUEBA A NEGAN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 300, [{ t: 0, expr: "sadness" }, { t: w("b", "caminar"), walk: 540, dur: 3 }], { holding: () => <Mascara /> }), C("susu", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "caminar") - 0.2} text="🎭 *CON PIEL DE MUERTO*" />
        <Card t={t} t0={w("b", "caminar") - 0.2} t1={D("b") + 0.2} text="🧟 *CAMINA CON LA MANADA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("negan9", "Negan", 340, [{ t: 0, expr: "joy" }, { t: w("c", "hace"), talk: 2.5 }, { t: w("c", "hace"), pose: "shrug", dur: 1.6 }]), C("susu", "", 680, [{ t: 0, expr: "neutral" }], { facing: -1 }), C("susu", "", 860, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "los") - 0.2} text="😜 *NEGAN HACE CHISTES*" />
        <Card t={t} t0={w("c", "los") - 0.2} t1={D("c") + 0.2} text="😐 *NADIE SE RÍE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("beta", "Beta", 340, [{ t: 0, expr: "anger" }, { t: w("d", "quiere"), pose: "point", dur: 1.6 }]), C("alpha", "Alfa", 720, [{ t: 0, expr: "neutral" }, { t: w("d", "alfa"), pose: "crossed", dur: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "alfa") - 0.2} text="😠 *BETA LO ODIA*" color={RED} />
        <Card t={t} t0={w("d", "alfa") - 0.2} t1={D("d") + 0.2} text="✋ *ALFA NO LO DEJA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Radio t={t} />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 2 }])],
    sfx: [{ t: 0.2, s: "zap", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "se") - 0.2} text="📻 *EUGENE Y UNA RADIO*" />
        <Card t={t} t0={w("e", "se") - 0.2} t1={D("e") + 0.2} text="👩 *UNA VOZ: STEPHANIE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Radio t={t} />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "joy" }, { t: w("f", "pero"), expr: "joy" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pero") - 0.2} text="❓ *NO SABE DÓNDE ESTÁ*" />
        <Card t={t} t0={w("f", "pero") - 0.2} t1={D("f") + 0.2} text="💬 *HABLAN CADA NOCHE*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 280, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("susu", "", 540, [{ t: 0, expr: "surprise" }, { t: w("g", "capturan"), rot: -20, dur: 0.4 }]), C("daryl9", "Daryl", 800, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "capturan") - 0.2} text="🏹 *CAROL Y DARYL CAZAN*" />
        <Card t={t} t0={w("g", "capturan") - 0.2} t1={D("g") + 0.2} text="🪢 *CAPTURAN A UN SUSURRADOR*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("susu", "", 360, [{ t: 0, expr: "sadness" }, { t: w("h", "les"), talk: 2.5 }]), C("carol9", "Carol", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "tiene") - 0.2} text="🗣️ *EL SUSURRADOR HABLA*" />
        <Card t={t} t0={w("h", "tiene") - 0.2} t1={D("h") + 0.2} text="🕳️ *UNA MANADA EN UNA CUEVA*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 340, [{ t: 0, expr: "anger" }, { t: w("i", "quiere"), pose: "point", dur: 1.6 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "anger" }, { t: w("i", "daryl"), talk: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "daryl") - 0.2} text="🔥 *CAROL QUIERE IR*" />
        <Card t={t} t0={w("i", "daryl") - 0.2} t1={D("i") + 0.2} text="⚠️ «*ES UNA TRAMPA*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("siddiq", "Siddiq", 540, [{ t: 0, expr: "sadness" }, { t: w("j", "algo"), expr: "surprise" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "algo") - 0.2} text="😰 *PESADILLAS CADA NOCHE*" />
        <Card t={t} t0={w("j", "algo") - 0.2} t1={D("j") + 0.2} text="🌀 *ALGO RARO CON DANTE*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("dante", "Dante", 340, [{ t: 0, expr: "joy" }, { t: 0.2, pose: "wave", dur: 1.6 }]), C("siddiq", "Siddiq", 720, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "es") - 0.2} text="🧔 *DANTE, SU AYUDANTE*" />
        <Card t={t} t0={w("k", "es") - 0.2} t1={D("k") + 0.2} text="😊 *TODOS LO QUIEREN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "anger" }], { holding: () => <Cuchillo /> }), C("susu", "", 600, [{ t: 0, expr: "surprise" }, { t: w("l", "mata"), rot: -90, dur: 0.4 }]), C("alpha", "Alfa", 880, [{ t: 0, expr: "joy" }, { t: w("l", "alfa"), expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "alfa") - 0.2} text="😤 *NEGAN SE DEFIENDE*" />
        <Card t={t} t0={w("l", "alfa") - 0.2} t1={D("l") + 0.2} text="😏 *ALFA SONRÍE*" />
        <Negro t={t} t0={w("l", "mata")} t1={D("l") + 0.3} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 340, [{ t: 0, expr: "joy" }, { t: w("m", "le"), talk: 2 }]), C("negan9", "Negan", 720, [{ t: 0, expr: "joy" }, { t: w("m", "negan"), expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("m", "negan"), s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "negan") - 0.2} text="🤝 «*SOS UNO DE NOSOTROS*»" />
        <Card t={t} t0={w("m", "negan") - 0.2} t1={D("m") + 0.2} text="😉 *NEGAN LE GUIÑA EL OJO*" color={RED} />
      </>
    ),
  },
};

export const w10c6: HorrorDef = {
  id: "w10c6",
  audio: T.audio,
  scenes,
  hook: "Negan se unió a los Susurradores… y tuvo que caminar entre muertos.",
  hookScene: "b",
  hookAt: w("b", "caminar"),
  hookSfx: "heartbeat",
  question: "¿Negan está jugando un juego doble? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T10 · CAP 6",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
