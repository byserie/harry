import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Iglesia } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Camara } from "../twd5/sets6";
import { Hilltop } from "../twd6/sets7";
import { Basto, Basural, Santuario } from "../twd7/sets8";
import { Carta, Contenedor } from "./sets9";
import data from "../data/w8c14.audio.json";

const T = tools(data, "w8c14");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Basural t={t} />,
    under: () => <W><Contenedor x={540} /></W>,
    chars: [],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="📦 *NEGAN, ENCERRADO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("jadis", "Jadis", 720, [{ t: 0, expr: "neutral" }, { t: w("b", "le", 1), pose: "hold", dur: 1.4 }, { t: w("b", "y"), talk: 1.8 }], { facing: -1, holding: () => <Camara /> }),
    ],
    sfx: [{ t: w("b", "le", 1) + 0.2, s: "chime", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "y") - 0.2} text="📸 *JADIS LE SACA FOTOS*" />
        <Card t={t} t0={w("b", "y") - 0.2} t1={D("b") + 0.2} text="🧟 *LO QUIERE CONVERTIR*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }, { t: 0.2, talk: D("c") - 0.6 }], { y: 1640 }),
      C("jadis", "Jadis", 720, [{ t: 0, expr: "neutral" }, { t: w("c", "la"), expr: "joy" }, { t: w("c", "dudar"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "la") - 0.2} text="🗣️ *NEGAN HABLA, COMO SIEMPRE*" />
        <Card t={t} t0={w("c", "la") - 0.2} t1={D("c") + 0.2} text="😏 *LA HACE DUDAR*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "focus" }, { t: w("d", "y"), pose: "point", dur: 99 }, { t: w("d", "pero"), expr: "neutral" }], { holding: () => <Rifle /> }),
      C("jadis", "Jadis", 720, [{ t: 0, expr: "surprise" }, { t: w("d", "y"), pose: "armsUp", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pero") - 0.2} text="🔄 *NEGAN SE SUELTA*" color={RED} />
        <Card t={t} t0={w("d", "pero") - 0.2} t1={D("d") + 0.2} text="🤚 *PERO NO LA MATA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("negan", "Negan", 200, [{ t: 0, expr: "joy" }, { t: w("e", "y"), walk: 480, dur: 2.5 }]),
      C("jadis", "Jadis", 60, [{ t: 0, expr: "neutral" }, { t: w("e", "y") + 0.2, walk: 700, dur: 2.5 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "y") - 0.2} text="🤝 «*VENÍ CONMIGO*»" />
        <Card t={t} t0={w("e", "y") - 0.2} t1={D("e") + 0.2} text="🏭 *JUNTOS AL SANTUARIO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("rick5", "Rick", 200, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 760, dur: 4 }], { holding: () => <Pistola /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "que") - 0.2} text="🔎 *RICK SALE A BUSCAR*" />
        <Card t={t} t0={w("f", "que") - 0.2} t1={D("f") + 0.2} text="👦 *TODOS BUSCAN A HENRY*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "surprise" }, { t: w("g", "ya"), pose: "cower", dur: 99 }], { holding: () => <Basto /> }),
      C("gavin", "", 760, [hide(0), showAt(w("g", "ve")), { t: 0, alpha: 0.4, dur: 0.01 }, { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "ya") - 0.2} text="👻 *MORGAN VE FANTASMAS*" />
        <Card t={t} t0={w("g", "ya") - 0.2} t1={D("g") + 0.2} text="😵 *YA NO DISTINGUE LO REAL*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("henry", "Henry", 380, [{ t: 0, expr: "surprise" }, { t: 0, pose: "cower", dur: 99 }, { t: w("h", "lo"), expr: "joy" }]),
      ...zs(2, 900, 760, 0.2, 2, { gap: 150 }),
      C("carol5", "Carol", 120, [{ t: 0, expr: "focus" }, { t: w("h", "lo"), pose: "point", dur: 1.6 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("h", "lo") + 0.2, s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "lo") - 0.2} text="🧟 *HENRY, RODEADO*" color={RED} />
        <Card t={t} t0={w("h", "lo") - 0.2} t1={D("h") + 0.2} text="🦸‍♀️ *CAROL LO SALVA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 260, [{ t: 0, expr: "focus" }, { t: w("i", "rick", 1), talk: 1.2 }], { holding: () => <Pistola /> }),
      C("morgan5", "Morgan", 480, [{ t: 0, expr: "anger" }, { t: w("i", "morgan", 1), pose: "point", dur: 1.4 }], { holding: () => <Basto /> }),
      C("salv1", "", 780, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1, y: 1640 }),
      C("salv2", "", 960, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "morgan", 1) - 0.2} text="❓ *RICK QUIERE INTERROGARLOS*" />
        <Card t={t} t0={w("i", "morgan", 1) - 0.2} t1={D("i") + 0.2} text="😠 *MORGAN QUIERE OTRA COSA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, expr: "anger" }, { t: w("j", "desde"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "desde") - 0.2} text="🪞 *RICK YA NO ES EL MISMO*" />
        <Card t={t} t0={w("j", "desde") - 0.2} t1={D("j") + 0.2} text="😈 *SE PARECE A NEGAN*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("michonne", "Michonne", 340, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "hold", dur: 1.6 }], { holding: () => <Carta /> }),
      C("rick5", "Rick", 720, [{ t: 0, expr: "neutral" }, { t: w("k", "rick"), pose: "hold", dur: 99 }], { facing: -1, holding: (t) => (t > w("k", "rick") ? <Carta /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "rick") - 0.2} text="🕊️ «*CARL QUERÍA PAZ*»" />
        <Card t={t} t0={w("k", "rick") - 0.2} t1={D("k") + 0.2} text="✉️ *RICK LEE LA CARTA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Iglesia t={t} statue={false} dusk={0.5} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { holding: () => <Carta /> }),
      C("carl6", "Carl", 760, [{ t: 0, alpha: 0.5, dur: 0.01 }, { t: 0, expr: "joy" }, { t: 0.3, talk: D("l") - 0.6 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "construye") - 0.2} text="✉️ «*PAPÁ, PERDONÁ A NEGAN*»" />
        <Card t={t} t0={w("l", "construye") - 0.2} t1={D("l") + 0.2} text="❤️ «*HACELO POR MÍ*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Iglesia t={t} statue={false} dusk={0.8} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, expr: "sadness" }, { t: w("m", "y"), pose: "think", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="✉️ *RICK GUARDA LA CARTA*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="🤔 *EMPIEZA A DUDAR*" />
      </>
    ),
  },
};

export const w8c14: HorrorDef = {
  id: "w8c14",
  audio: T.audio,
  scenes,
  hook: "Negan estaba atrapado con Jadis… y logró darlo vuelta.",
  hookScene: "d",
  hookAt: w("d", "y"),
  hookSfx: "heartbeat",
  question: "¿Jadis merece una segunda oportunidad? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T8 · CAP 14",
  dyn: true,
};
