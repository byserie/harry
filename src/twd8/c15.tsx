import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Bate, PasilloBase } from "../twd6/sets7";
import { Oceanside, Santuario, SantuarioHall } from "../twd7/sets8";
import data from "../data/w8c15.audio.json";

const T = tools(data, "w8c15");
const { w, D } = T;

const Cajas = () => (
  <W>
    <g transform="translate(760 1600)" stroke="#141418" strokeWidth={4}>
      {[0, 1, 2].map((i) => <rect key={i} x={-180 + i * 120} y={-80} width={110} height={80} fill="#7a6a4a" />)}
      {[0, 1].map((i) => <rect key={"b" + i} x={-120 + i * 120} y={-160} width={110} height={80} fill="#7a6a4a" />)}
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("negan", "Negan", 200, [{ t: 0, expr: "joy" }, { t: w("a", "ahora"), walk: 540, dur: 2.5 }], { holding: () => <Rifle /> }),
      C("jadis", "Jadis", 60, [{ t: 0, expr: "neutral" }, { t: w("a", "ahora") + 0.2, walk: 300, dur: 2.5 }]),
      C("salv1", "", 860, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😲 *¡NEGAN VUELVE!*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [C("simon", "Simon", 540, [{ t: 0, expr: "surprise" }, { t: w("b", "ahora"), expr: "anger" }])],
    sfx: [{ t: 0.3, s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "ahora") - 0.2} text="🥶 *SIMON SE QUEDA HELADO*" />
        <Card t={t} t0={w("b", "ahora") - 0.2} t1={D("b") + 0.2} text="👑 *ADIÓS AL MANDO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("simon", "Simon", 340, [{ t: 0, expr: "focus" }, { t: w("c", "le"), talk: 1.8 }]),
      C("dwight", "Dwight", 720, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "le") - 0.2} text="🤫 *SIMON QUIERE MATAR A NEGAN*" color={RED} />
        <Card t={t} t0={w("c", "le") - 0.2} t1={D("c") + 0.2} text="🤝 *LE PIDE AYUDA A DWIGHT*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("dwight", "Dwight", 340, [{ t: 0, expr: "neutral" }, { t: w("d", "pero"), talk: 1.8 }]),
      C("negan", "Negan", 720, [{ t: 0, expr: "neutral" }, { t: w("d", "negan"), expr: "joy" }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pero") - 0.2} text="👍 *DWIGHT DICE QUE SÍ*" />
        <Card t={t} t0={w("d", "pero") - 0.2} t1={D("d") + 0.2} text="🗣️ *PERO SE LO CUENTA A NEGAN*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("simon", "Simon", 300, [{ t: 0, expr: "joy" }, { t: w("e", "cuando"), pose: "point", dur: 1.4 }, { t: w("e", "todos"), expr: "surprise" }], { holding: () => <Pistola /> }),
      C("salv1", "", 640, [{ t: 0, expr: "neutral" }, { t: w("e", "todos"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
      C("salv2", "", 860, [{ t: 0, expr: "neutral" }, { t: w("e", "todos"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "todos") - 0.2} text="⚠️ *SIMON ATACA*" color={RED} />
        <Card t={t} t0={w("e", "todos") - 0.2} t1={D("e") + 0.2} text="😈 *TODOS CON NEGAN*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "anger" }, { t: 0.4, pose: "armsUp", dur: 0.5 }, { t: w("f", "negan", 1), expr: "joy" }]),
      C("simon", "Simon", 700, [{ t: 0, expr: "anger" }, { t: 0.8, pose: "armsUp", dur: 0.5 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.6, s: "hit", v: 0.6 }, { t: 1.2, s: "hit", v: 0.6 }],
    shake: [[0.6, 8, 0.3], [1.2, 8, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "negan", 1) - 0.2} text="👊 *PELEA DELANTE DE TODOS*" color={RED} />
        <Card t={t} t0={w("f", "negan", 1) - 0.2} t1={w("f", "pantalla") - 0.1} text="🏆 *NEGAN GANA*" />
        <Negro t={t} t0={w("f", "pantalla")} t1={D("f") + 0.3} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "neutral" }, { t: w("g", "y"), talk: 1.8 }, { t: w("g", "y"), pose: "point", dur: 1.6 }], { holding: () => <Bate /> }),
      C("dwight", "Dwight", 720, [{ t: 0, expr: "neutral" }, { t: w("g", "ya"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "ya"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "ya") - 0.2} text="👀 *NEGAN MIRA A DWIGHT*" />
        <Card t={t} t0={w("g", "ya") - 0.2} t1={D("g") + 0.2} text="😱 «*YA SÉ QUE SOS EL TRAIDOR*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "hold", dur: 99 }], { holding: () => <g><rect x={0} y={-50} width={60} height={50} fill="#f4f0e0" stroke="#141418" strokeWidth={3} /></g> }),
      C("dwight", "Dwight", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "dwight") - 0.2} text="📄 *LA PRUEBA*" />
        <Card t={t} t0={w("h", "dwight") - 0.2} t1={D("h") + 0.2} text="🕵️ *LE PASABA DATOS A RICK*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "joy" }, { t: w("i", "le"), talk: D("i") - w("i", "le") - 0.3 }], { holding: () => <Bate /> }),
      C("dwight", "Dwight", 720, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "le") - 0.2} text="🤚 *NO LO MATA. LO USA*" />
        <Card t={t} t0={w("i", "le") - 0.2} t1={D("i") + 0.2} text="🪤 «*LLEVÁ A RICK A UNA TRAMPA*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [
      C("aaron", "Aaron", 260, [{ t: 0, expr: "focus" }, { t: w("j", "les"), talk: 1.4 }]),
      C("enid", "Enid", 460, [{ t: 0, expr: "focus" }]),
      C("cyndie", "Cyndie", 800, [{ t: 0, expr: "neutral" }, { t: w("j", "las"), pose: "crossed", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "las") - 0.2} text="🌊 *AARON Y ENID EN OCEANSIDE*" />
        <Card t={t} t0={w("j", "las") - 0.2} t1={D("j") + 0.2} text="🙅‍♀️ *DICEN QUE NO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [
      C("enid", "Enid", 360, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "point", dur: 1.4 }]),
      C("cyndie", "Cyndie", 760, [{ t: 0, expr: "surprise" }, { t: w("k", "y"), expr: "joy" }, { t: w("k", "y"), pose: "stand", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "y") - 0.2} text="🦸‍♀️ *ENID SALVA A UNA DE ELLAS*" />
        <Card t={t} t0={w("k", "y") - 0.2} t1={D("k") + 0.2} text="🤝 *CYNDIE CAMBIA DE OPINIÓN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <PasilloBase t={t} />,
    under: () => <Cajas />,
    chars: [C("eugene7", "Eugene", 360, [{ t: 0, expr: "joy" }, { t: w("l", "pero"), expr: "focus" }, { t: w("l", "pero"), pose: "think", dur: 99 }])],
    sfx: [{ t: w("l", "pero"), s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "pero") - 0.2} text="🔫 *MILES DE BALAS*" />
        <Card t={t} t0={w("l", "pero") - 0.2} t1={D("l") + 0.2} text="🤫 *PERO TIENE UN SECRETO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [C("negan", "Negan", 540, [{ t: 0, expr: "joy" }, { t: w("m", "y"), pose: "armsUp", dur: 99 }], { holding: () => <Bate /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="😏 *TIENE A DWIGHT Y LAS BALAS*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="⚔️ *VA A TERMINAR LA GUERRA*" color={RED} />
      </>
    ),
  },
};

export const w8c15: HorrorDef = {
  id: "w8c15",
  audio: T.audio,
  scenes,
  hook: "Dwight fue descubierto… y Negan preparó su castigo.",
  hookScene: "g",
  hookAt: w("g", "ya"),
  hookSfx: "heartbeat",
  question: "¿Dwight merecía salir vivo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 16 👆",
  part: "T8 · CAP 15",
  dyn: true,
};

void hide;
void showAt;
