import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { PasilloBase } from "../twd6/sets7";
import { Basural, CeldaOscura, Santuario, SantuarioHall } from "../twd7/sets8";
import { Avioncito, Contenedor } from "./sets9";
import data from "../data/w8c7.audio.json";

const T = tools(data, "w8c7");
const { w, D } = T;

const Basurero = ({ x }: { x: number }) => (
  <W>
    <g transform={`translate(${x} 1720)`} stroke="#141418" strokeWidth={6}>
      <rect x={-300} y={-320} width={420} height={250} fill="#4a7a3a" />
      <rect x={120} y={-240} width={180} height={170} rx={14} fill="#4a7a3a" />
      <rect x={150} y={-220} width={110} height={70} fill="#8ab0c8" />
      <circle cx={-200} cy={-60} r={56} fill="#2a2a2a" />
      <circle cx={200} cy={-60} r={56} fill="#2a2a2a" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [C("eugene7", "Eugene", 540, [{ t: 0, expr: "surprise" }, { t: w("a", "nervioso"), pose: "think", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😰 *EUGENE, NERVIOSO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [...zs(6, 1100, 300, 0, 0.1, { gap: 130 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "si") - 0.2} text="🧟 *SACAR A LOS MUERTOS DE LA PUERTA*" />
        <Card t={t} t0={w("b", "si") - 0.2} t1={D("b") + 0.2} text="⚠️ *SI NO, NEGAN LO CASTIGA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Santuario t={t} />,
    fx: ({ t }) => (t > w("c", "avión") ? <W><Avioncito x={300 + (t - w("c", "avión")) * 160} y={700 - Math.sin(t * 2) * 40} rot={Math.sin(t * 2) * 8} /></W> : null),
    chars: [C("eugene7", "Eugene", 300, [{ t: 0, expr: "joy" }, { t: w("c", "avión"), pose: "pointUp", dur: 2 }])],
    sfx: [{ t: w("c", "música"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "avión") - 0.2} text="💡 *EUGENE TIENE UN PLAN*" />
        <Card t={t} t0={w("c", "avión") - 0.2} t1={D("c") + 0.2} text="✈️ *UN AVIÓN CON MÚSICA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Santuario t={t} />,
    fx: ({ t }) => <W><Avioncito x={540 + (t > w("d", "caer") ? (t - w("d", "caer")) * 200 : 0)} y={t > w("d", "caer") ? 700 + (t - w("d", "caer")) * 600 : 700} rot={t > w("d", "caer") ? 40 : 0} /></W>,
    chars: [C("dwight", "Dwight", 200, [{ t: 0, expr: "focus" }, { t: w("d", "dispara"), pose: "point", dur: 1.4 }], { holding: () => <Rifle /> })],
    sfx: [{ t: w("d", "dispara"), s: "shot", v: 0.6 }, { t: w("d", "caer") + 0.6, s: "crash", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "caer") - 0.2} text="🎯 *DWIGHT LO DERRIBA*" color={RED} />
        <Card t={t} t0={w("d", "caer") - 0.2} t1={D("d") + 0.2} text="🤫 *SIGUE AYUDANDO A RICK*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("eugene7", "Eugene", 360, [{ t: 0, expr: "surprise" }, { t: w("e", "miedo"), pose: "cower", dur: 99 }]),
      C("dwight", "Dwight", 720, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pero") - 0.2} text="🕵️ *EUGENE DESCUBRE A DWIGHT*" />
        <Card t={t} t0={w("e", "pero") - 0.2} t1={D("e") + 0.2} text="🤐 *PERO NO DICE NADA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CeldaOscura t={t} open={1} />,
    chars: [
      C("gabriel", "Gabriel", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("f", "gabriel", 1), talk: 1.4 }], { y: 1640 }),
      C("eugene7", "Eugene", 740, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "gabriel", 1) - 0.2} text="🤒 *GABRIEL, MUY ENFERMO*" />
        <Card t={t} t0={w("f", "gabriel", 1) - 0.2} t1={D("f") + 0.2} text="🙏 «*HACÉ LO CORRECTO*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CeldaOscura t={t} open={1} />,
    chars: [C("eugene7", "Eugene", 540, [{ t: 0, expr: "sadness" }, { t: w("g", "dice"), talk: 1.6 }, { t: w("g", "elige"), expr: "neutral" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "elige") - 0.2} text="😢 «*SOLO QUIERO SOBREVIVIR*»" />
        <Card t={t} t0={w("g", "elige") - 0.2} t1={D("g") + 0.2} text="😈 *ELIGE A NEGAN*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Basural t={t} />,
    under: () => <W><Contenedor x={760} open={1} /></W>,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: 0.2, talk: D("h") - 0.6 }]),
      C("jadis", "Jadis", 600, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "le") - 0.2} text="🗣️ *RICK CONVENCE A JADIS*" />
        <Card t={t} t0={w("h", "le") - 0.2} t1={D("h") + 0.2} text="🧟 *WINSLOW FUE SU PRUEBA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("jadis", "Jadis", 700, [{ t: 0, expr: "neutral" }, { t: w("i", "quiere"), talk: 2 }], { facing: -1 }),
      C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: w("i", "jadis"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "quiere") - 0.2} text="🤝 *JADIS ACEPTA*" />
        <Card t={t} t0={w("i", "quiere") - 0.2} t1={D("i") + 0.2} text="🏭 *QUIERE PARTE DEL SANTUARIO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Santuario t={t} />,
    under: ({ t }) => <Basurero x={Math.min(700, -200 + t * 400)} />,
    chars: [],
    sfx: [{ t: 0.2, s: "engine", v: 0.8 }, { t: w("j", "pared"), s: "crash", v: 0.9 }],
    shake: [[w("j", "pared"), 14, 0.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "meten") - 0.2} text="💥 *DARYL Y TARA ATACAN SOLOS*" color={RED} />
        <Card t={t} t0={w("j", "meten") - 0.2} t1={D("j") + 0.2} text="🚛 *UN CAMIÓN CONTRA LA PARED*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      ...zs(5, 1100, 500, 0.3, 3, { gap: 130 }),
      C("salv1", "", 200, [{ t: 0, expr: "surprise" }, { t: 0.4, pose: "cower", dur: 99 }]),
    ],
    sfx: [{ t: w("k", "caos"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "muertos") - 0.2} text="🧱 *LA PARED SE ROMPE*" color={RED} />
        <Card t={t} t0={w("k", "muertos") - 0.2} t1={D("k") + 0.2} text="🧟 *LOS MUERTOS ENTRAN*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("michonne", "Michonne", 360, [{ t: 0, expr: "anger" }, { t: w("l", "enoja"), talk: 1.6 }, { t: w("l", "enoja"), pose: "point", dur: 1.4 }], { holding: () => <Katana /> }),
      C("daryl7", "Daryl", 720, [{ t: 0, expr: "neutral" }], { facing: -1 }),
      C("tara", "Tara", 900, [{ t: 0, expr: "neutral" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "enoja") - 0.2} text="😠 *MICHONNE SE ENOJA*" />
        <Card t={t} t0={w("l", "enoja") - 0.2} t1={D("l") + 0.2} text="👷 *ADENTRO HAY INOCENTES*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: w("m", "vacío"), expr: "surprise" }]),
      C("jadis", "Jadis", 600, [{ t: 0, expr: "neutral" }]),
      C("carro", "", 820, [{ t: 0, expr: "neutral" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("m", "vacío"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "vacío") - 0.2} text="🗑️ *RICK VUELVE CON LOS CARROÑEROS*" />
        <Card t={t} t0={w("m", "vacío") - 0.2} t1={D("m") + 0.2} text="😱 *¡ESTÁ VACÍO! ESCAPARON*" color={RED} />
      </>
    ),
  },
};

export const w8c7: HorrorDef = {
  id: "w8c7",
  audio: T.audio,
  scenes,
  hook: "Eugene tenía que elegir un lado… y eligió a Negan.",
  hookScene: "g",
  hookAt: w("g", "elige"),
  hookSfx: "heartbeat",
  question: "¿Eugene es cobarde o inteligente? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T8 · CAP 7",
  dyn: true,
};

void hide;
void showAt;
