import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Cuchillo } from "../twd/weapons";
import { Celdas, Negro } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Lago } from "../twd6/sets7";
import { Reino } from "../twd7/sets8";
import { CampSusu, Mascara } from "../twd9/sets10";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c5.audio.json";

const T = tools(data, "w10c5");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "surprise" }, { t: w("a", "abre"), walk: 800, dur: 1.5 }])],
    sfx: [{ t: w("a", "abre"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⛈️ *TORMENTA: LA CELDA SE ABRE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("negan9", "Negan", 340, [{ t: 0, expr: "focus" }, { t: w("b", "brandon"), walk: 700, dur: 1.5, run: true }]), C("brandon", "Brandon", 160, [{ t: 0, expr: "joy" }, { t: w("b", "brandon"), walk: 520, dur: 1.5, run: true }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "brandon") - 0.2} text="🏃 *NEGAN ESCAPA*" color={RED} />
        <Card t={t} t0={w("b", "brandon") - 0.2} t1={D("b") + 0.2} text="🤝 *BRANDON LO AYUDA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 400, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 560, dur: 3 }]), C("brandon", "Brandon", 160, [{ t: 0, expr: "joy" }, { t: 0.2, walk: 320, dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "brandon") - 0.2} text="🌲 *POR EL BOSQUE*" />
        <Card t={t} t0={w("c", "brandon") - 0.2} t1={D("c") + 0.2} text="🤩 *BRANDON, SU FAN*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("brandon", "Brandon", 360, [{ t: 0, expr: "anger" }], { holding: () => <Cuchillo /> }), C("negan9", "Negan", 740, [{ t: 0, expr: "anger" }, { t: w("d", "negan"), expr: "anger" }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "negan") - 0.2} text="😱 *BRANDON HACE ALGO TERRIBLE*" color={RED} />
        <Card t={t} t0={w("d", "negan") - 0.2} t1={D("d") + 0.2} text="😡 *NEGAN SE ENOJA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "anger" }, { t: w("e", "le"), talk: 2 }]), C("brandon", "Brandon", 720, [{ t: 0, expr: "surprise" }, { t: w("e", "pantalla"), rot: -90, dur: 0.4 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "no") - 0.2} text="🗣️ «*NO SOMOS IGUALES*»" />
        <Card t={t} t0={w("e", "no") - 0.2} t1={D("e") + 0.2} text="⚫ *Y LO DEJA ATRÁS*" color={RED} />
        <Negro t={t} t0={w("e", "pantalla")} t1={D("e") + 0.3} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("negan9", "Negan", 300, [{ t: 0, expr: "surprise" }]), C("susu", "", 680, [{ t: 0, expr: "neutral" }], { facing: -1 }), C("susu", "", 860, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    sfx: [{ t: w("f", "hasta"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "hasta") - 0.2} text="🚶 *NEGAN SIGUE SOLO*" />
        <Card t={t} t0={w("f", "hasta") - 0.2} t1={D("f") + 0.2} text="🎭 *¡LOS SUSURRADORES!*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("negan9", "Negan", 340, [{ t: 0, expr: "joy" }, { t: w("g", "les"), talk: 2.5 }, { t: w("g", "les"), pose: "wave", dur: 1.6 }]), C("susu", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "quiero", 1) - 0.2} text="🙋 «*QUIERO HABLAR CON ALFA*»" />
        <Card t={t} t0={w("g", "quiero", 1) - 0.2} t1={D("g") + 0.2} text="🤝 «*QUIERO UNIRME*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("negan9", "Negan", 400, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "hold", dur: 3 }]), C("beta", "Beta", 760, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "lo") - 0.2} text="🪢 *LO ATAN*" />
        <Card t={t} t0={w("h", "lo") - 0.2} t1={D("h") + 0.2} text="🧔 *LO LLEVAN CON BETA*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [C("ezequiel", "Ezequiel", 340, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 2 }]), C("siddiq", "Siddiq", 700, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "es") - 0.2} text="🩺 *EZEQUIEL SE LO CUENTA*" />
        <Card t={t} t0={w("i", "es") - 0.2} t1={D("i") + 0.2} text="💔 *ES CÁNCER*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [C("siddiq", "Siddiq", 340, [{ t: 0, expr: "focus" }, { t: w("j", "le"), talk: 2 }]), C("ezequiel", "Ezequiel", 700, [{ t: 0, expr: "sadness" }, { t: w("j", "ezequiel"), pose: "think", dur: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "ezequiel") - 0.2} text="🏥 «*HAY QUE BUSCAR AYUDA*»" />
        <Card t={t} t0={w("j", "ezequiel") - 0.2} t1={D("j") + 0.2} text="🤐 «*NO SE LO DIGAS A NADIE*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    chars: [C("gamma", "Gama", 360, [{ t: 0, expr: "surprise" }]), C("aaron", "Aaron", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "se") - 0.2} text="🌊 *EN UN RÍO…*" />
        <Card t={t} t0={w("k", "se") - 0.2} t1={D("k") + 0.2} text="👀 *GAMA SE CRUZA CON AARON*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    chars: [C("aaron", "Aaron", 380, [{ t: 0, expr: "joy" }, { t: w("l", "ayuda"), pose: "hold", dur: 2 }]), C("gamma", "Gama", 680, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "gama") - 0.2} text="🩹 *AARON LA AYUDA*" />
        <Card t={t} t0={w("l", "gama") - 0.2} t1={D("l") + 0.2} text="😶 *GAMA NO SABE QUÉ DECIR*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("negan9", "Negan", 340, [{ t: 0, expr: "surprise" }]), C("alpha", "Alfa", 720, [{ t: 0, expr: "neutral" }, { t: w("m", "pone"), pose: "hold", dur: 1.6 }], { holding: () => <Mascara />, facing: -1 })],
    sfx: [{ t: w("m", "pone"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "pone") - 0.2} text="👑 *NEGAN FRENTE A ALFA*" />
        <Card t={t} t0={w("m", "pone") - 0.2} t1={D("m") + 0.2} text="🎭 *LE PONE UNA MÁSCARA*" color={RED} />
      </>
    ),
  },
};

export const w10c5: HorrorDef = {
  id: "w10c5",
  audio: T.audio,
  scenes,
  hook: "Negan escapó… y fue directo a buscar a Alfa.",
  hookScene: "b",
  hookAt: w("b", "escapa"),
  hookSfx: "heartbeat",
  question: "¿Negan traicionó a todos? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T10 · CAP 5",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
