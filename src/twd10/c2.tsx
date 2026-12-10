import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { BosqueNoche } from "../twd/sets3";
import { Cuchillo } from "../twd/weapons";
import { Alexandria, Hospital } from "../twd5/sets6";
import { CampSusu, Mascara } from "../twd9/sets10";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c2.audio.json";

const T = tools(data, "w10c2");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "anger" }], { holding: () => <Mascara /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⏮️ *VOLVEMOS AL PASADO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("dee", "Dee", 360, [{ t: 0, expr: "sadness" }]), C("lydiakid", "Lydia", 600, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "tenía") - 0.2} text="👩 *ALFA SE LLAMABA DEE*" />
        <Card t={t} t0={w("b", "tenía") - 0.2} t1={D("b") + 0.2} text="👧 *Y TENÍA UNA HIJA: LYDIA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [C("dee", "Dee", 380, [{ t: 0, expr: "focus" }, { t: w("c", "dee"), pose: "hold", dur: 2 }], { holding: () => <Cuchillo /> }), C("lydiakid", "Lydia", 600, [{ t: 0, expr: "surprise" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "dee") - 0.2} text="🙈 *SE ESCONDEN*" />
        <Card t={t} t0={w("c", "dee") - 0.2} t1={D("c") + 0.2} text="🪨 *DEE SE VUELVE DURA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [C("dee", "Dee", 300, [{ t: 0, expr: "focus" }]), C("beta", "Beta", 760, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    sfx: [{ t: w("d", "era"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "era") - 0.2} text="🧔 *UN HOMBRE GRANDE*" />
        <Card t={t} t0={w("d", "era") - 0.2} t1={D("d") + 0.2} text="🏥 *ERA BETA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [C("dee", "Dee", 320, [{ t: 0, expr: "joy" }, { t: w("e", "le"), talk: 2 }, { t: w("e", "le"), pose: "wave", dur: 1.6 }]), C("beta", "Beta", 760, [{ t: 0, expr: "neutral" }], { holding: () => <Mascara />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "le") - 0.2} text="🎭 *BETA, CON MÁSCARA*" />
        <Card t={t} t0={w("e", "le") - 0.2} t1={D("e") + 0.2} text="🤝 «*VENITE CON NOSOTROS*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 300, [{ t: 0, expr: "neutral" }, { t: w("f", "gente"), walk: 420, dur: 2 }]), C("beta", "Beta", 560, [{ t: 0, expr: "neutral" }]), C("susu", "", 800, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "gente") - 0.2} text="🎭 *NACEN LOS SUSURRADORES*" />
        <Card t={t} t0={w("f", "gente") - 0.2} t1={D("f") + 0.2} text="🧟 *CAMINAN ENTRE MUERTOS*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "anger" }, { t: w("g", "pero"), pose: "crossed", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pero") - 0.2} text="😡 *ALFA, FURIOSA*" />
        <Card t={t} t0={w("g", "pero") - 0.2} t1={D("g") + 0.2} text="⏸️ *PERO NO ATACA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("alpha", "Alfa", 360, [{ t: 0, expr: "sadness" }, { t: w("h", "lo"), walk: 460, dur: 2 }]), C("zombi1", "", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "lo") - 0.2} text="🧟 *UN MUERTO ESPECIAL*" />
        <Card t={t} t0={w("h", "lo") - 0.2} t1={D("h") + 0.2} text="💭 *COMO SU HIJA PERDIDA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 340, [{ t: 0, expr: "focus" }]), C("gamma", "Gama", 700, [{ t: 0, expr: "joy" }, { t: w("i", "pero"), expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pero") - 0.2} text="👱‍♀️ *GAMA QUIERE SER COMO ALFA*" />
        <Card t={t} t0={w("i", "pero") - 0.2} t1={D("i") + 0.2} text="🧪 *ALFA LA PONE A PRUEBA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 340, [{ t: 0, expr: "neutral" }, { t: w("j", "le"), talk: 2.5 }, { t: w("j", "le"), pose: "point", dur: 1.6 }]), C("gamma", "Gama", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "si") - 0.2} text="🗣️ *ALFA LE HABLA*" />
        <Card t={t} t0={w("j", "si") - 0.2} t1={D("j") + 0.2} text="🧊 «*SOLTÁ TODO*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("beta", "Beta", 340, [{ t: 0, expr: "surprise" }, { t: w("k", "ella"), look: 1 }]), C("alpha", "Alfa", 760, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "ella") - 0.2} text="😨 *BETA TIENE MIEDO*" />
        <Card t={t} t0={w("k", "ella") - 0.2} t1={D("k") + 0.2} text="🌀 *ALFA YA NO ES LA MISMA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 340, [{ t: 0, expr: "focus" }, { t: w("l", "le"), talk: 3 }]), C("beta", "Beta", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "solo") - 0.2} text="🚫 «*NO TENEMOS NOMBRE*»" />
        <Card t={t} t0={w("l", "solo") - 0.2} t1={D("l") + 0.2} text="🐺 «*SOLO LA MANADA*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "focus" }, { t: w("m", "empieza"), pose: "point", dur: 2 }])],
    sfx: [{ t: w("m", "empieza"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "empieza") - 0.2} text="🗺️ *ALFA MIRA SU MAPA*" />
        <Card t={t} t0={w("m", "empieza") - 0.2} t1={D("m") + 0.2} text="⚔️ *PLANEA LA GUERRA*" color={RED} />
      </>
    ),
  },
};

export const w10c2: HorrorDef = {
  id: "w10c2",
  audio: T.audio,
  scenes,
  hook: "Así nació Alfa… y nadie se imaginaba su pasado.",
  hookScene: "d",
  hookAt: w("d", "beta"),
  hookSfx: "heartbeat",
  question: "¿Alfa nació mala? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T10 · CAP 2",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
