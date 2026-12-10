import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Cuchillo } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Alexandria, CasaAlex } from "../twd5/sets6";
import { CampSusu, Tronco } from "./sets10";
import data from "../data/w9c12.audio.json";

const T = tools(data, "w9c12");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 160, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 360, run: true, dur: 3 }]),
      C("henry9", "Henry", 0, [{ t: 0, expr: "surprise" }, { t: 0.3, walk: 560, run: true, dur: 3 }]),
      C("lydia", "Lydia", -160, [{ t: 0, expr: "surprise" }, { t: 0.4, walk: 760, run: true, dur: 3 }]),
      C("connie", "Connie", -300, [{ t: 0, expr: "focus" }, { t: 0.5, walk: 940, run: true, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏃 *CORREN POR EL BOSQUE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("beta", "Beta", 300, [{ t: 0, expr: "anger" }, { t: 0.2, walk: 700, run: true, dur: 2.5 }], { holding: () => <Cuchillo /> })],
    sfx: [{ t: 0.3, s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "es") - 0.2} text="🔪 *BETA LOS PERSIGUE*" color={RED} />
        <Card t={t} t0={w("b", "es") - 0.2} t1={D("b") + 0.2} text="💨 *RÁPIDO Y SILENCIOSO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 360, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "armsUp", dur: 0.5 }]),
      C("beta", "Beta", 680, [{ t: 0, expr: "anger" }, { t: 0.6, pose: "armsUp", dur: 0.5 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.5, s: "hit", v: 0.6 }, { t: 1.1, s: "hit", v: 0.6 }],
    shake: [[0.5, 8, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "beta", 1) - 0.2} text="👊 *DARYL VS BETA*" color={RED} />
        <Card t={t} t0={w("c", "beta", 1) - 0.2} t1={D("c") + 0.2} text="💪 *CASI IMPOSIBLE DE VENCER*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("d", "golpea"), pose: "armsUp", dur: 0.5 }], { holding: () => <g transform="scale(0.35) rotate(-60)"><Tronco x={0} y={0} /></g> }),
      C("beta", "Beta", 680, [{ t: 0, expr: "anger" }, { t: w("d", "golpea") + 0.3, move: { y: 1760 }, dur: 0.3 }, { t: w("d", "golpea") + 0.3, expr: "sleep" }], { facing: -1 }),
    ],
    sfx: [{ t: w("d", "golpea") + 0.3, s: "hit", v: 0.8 }],
    shake: [[w("d", "golpea") + 0.3, 12, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "golpea") - 0.2} text="🪵 *DARYL USA UN TRONCO*" />
        <Card t={t} t0={w("d", "golpea") - 0.2} t1={D("d") + 0.2} text="💥 *BETA CAE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [
      C("alpha", "Alfa", 400, [{ t: 0, expr: "neutral" }, { t: 0.2, talk: D("e") - 0.6 }, { t: 0.2, pose: "armsUp", dur: 1.6 }]),
      C("susu", "", 760, [{ t: 0, expr: "neutral" }], { facing: -1 }),
      C("susu", "", 940, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "los", 1) - 0.2} text="🗣️ «*SOMOS LOS MUERTOS*»" color={RED} />
        <Card t={t} t0={w("e", "los", 1) - 0.2} t1={D("e") + 0.2} text="🚫 «*SIN NOMBRE*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CampSusu t={t} />,
    chars: [C("alpha", "Alfa", 540, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "ni") - 0.2} text="🤐 *NADIE DICE SU NOMBRE*" />
        <Card t={t} t0={w("f", "ni") - 0.2} t1={D("f") + 0.2} text="👧 *NI SIQUIERA LYDIA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("negan9", "Negan", 340, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "hold", dur: 99 }]),
      C("michonne", "Michonne", 720, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "crossed", dur: 99 }], { facing: -1, holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "michonne") - 0.2} text="🛠️ *NEGAN SALE A TRABAJAR*" />
        <Card t={t} t0={w("g", "michonne") - 0.2} t1={D("g") + 0.2} text="👀 *MICHONNE LO VIGILA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("negan9", "Negan", 340, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 1.2 }]),
      C("judith", "Judith", 680, [{ t: 0, expr: "neutral" }, { t: w("h", "judith", 1), talk: 1.4 }, { t: w("h", "judith", 1), pose: "crossed", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "judith", 1) - 0.2} text="😊 «*¿CÓMO ESTÁS?*»" />
        <Card t={t} t0={w("h", "judith", 1) - 0.2} t1={D("h") + 0.2} text="🙅 «*NO SOMOS AMIGOS*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("judith", "Judith", 380, [{ t: 0, expr: "neutral" }, { t: 0.3, talk: 1.6 }, { t: w("i", "le"), expr: "joy" }]),
      C("negan9", "Negan", 700, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le") - 0.2} text="🗣️ *PERO EMPIEZAN A HABLAR*" />
        <Card t={t} t0={w("i", "le") - 0.2} t1={D("i") + 0.2} text="📜 *COSAS DE ANTES*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }], { y: 1640 }),
      C("henry9", "Henry", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }], { y: 1640 }),
      C("lydia", "Lydia", 760, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "descansan") - 0.2} text="🏚️ *UN CAMPAMENTO VACÍO*" />
        <Card t={t} t0={w("j", "descansan") - 0.2} t1={D("j") + 0.2} text="😮‍💨 *DESCANSAN*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("lydia", "Lydia", 400, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: 0.2, talk: 1.8 }], { y: 1640 }),
      C("henry9", "Henry", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("k", "henry"), expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "henry") - 0.2} text="💔 «*MI MAMÁ NUNCA ME QUISO*»" />
        <Card t={t} t0={w("k", "henry") - 0.2} t1={D("k") + 0.2} text="🤝 *HENRY LE TOMA LA MANO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("connie", "Connie", 540, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "crossed", dur: 99 }])],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("l") + 0.2} text="🌙 *CONNIE HACE GUARDIA*" />,
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl9", "Daryl", 300, [{ t: 0, expr: "focus" }, { t: w("m", "y"), expr: "surprise" }], { holding: () => <Ballesta /> }),
      C("susu", "", 860, [{ t: 0, expr: "neutral" }, { t: w("m", "y"), walk: 1200, dur: 2.5 }]),
      C("susu", "", 1000, [{ t: 0, expr: "neutral" }, { t: w("m", "y"), walk: 1300, dur: 2.5 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="👀 *SUSURRADORES A LO LEJOS*" color={RED} />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="❓ *SE VAN SIN ATACAR*" />
      </>
    ),
  },
};

export const w9c12: HorrorDef = {
  id: "w9c12",
  audio: T.audio,
  scenes,
  hook: "Escaparon de los Susurradores… pero Beta los alcanzó.",
  hookScene: "c",
  hookAt: 0.4,
  hookSfx: "heartbeat",
  question: "¿Beta da miedo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T9 · CAP 12",
  dyn: true,
};

void hide;
void showAt;
void W;
