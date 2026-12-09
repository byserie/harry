import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, lie } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Ascensor, Hospital, Ruinas } from "./sets6";
import data from "../data/w5c4.audio.json";

const T = tools(data, "w5c4");
const { w, D } = T;

const Frasco = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-40} width={30} height={40} rx={6} fill="#a8d0c0" />
    <rect x={4} y={-48} width={22} height={10} fill="#5a5a5a" />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("beth4", "Beth", 820, [lie(90), { t: 0, expr: "sleep" }, { t: w("a", "despierta"), expr: "surprise" }], { y: 1170 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏥 BETH, *EN UN HOSPITAL*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [
      C("beth4", "Beth", 820, [lie(90), { t: 0, expr: "surprise" }], { y: 1170 }),
      C("dawn", "Dawn", 340, [{ t: w("b", "dice") - 0.1, talk: 3 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "dice") - 0.2} text="👮‍♀️ *DAWN*, LA POLICÍA" />
        <Card t={t} t0={w("b", "dice") - 0.2} t1={D("b") + 0.2} text="💰 «*AHORA NOS DEBÉS*»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("gorman", "Gorman", 200, [], { holding: () => <Pistola /> }),
      C("edwards", "", 460, [{ t: 0, expr: "neutral" }]),
      C("noah", "", 720, [{ t: 0, pose: "hold", dur: 99 }]),
      C("lamson", "", 940, [], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "nadie") - 0.2} text="💡 *LUZ, COMIDA, MÉDICOS*" />
        <Card t={t} t0={w("c", "nadie") - 0.2} t1={D("c") + 0.2} text="🔒 PERO *NADIE PUEDE IRSE*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [
      C("edwards", "Dr. Edwards", 360, [{ t: 0.3, talk: 2 }, { t: w("d", "dice") - 0.1, talk: 2 }, { t: 0, expr: "joy" }]),
      C("beth4", "Beth", 600, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "dice") - 0.2} text="🩺 *EL DOCTOR EDWARDS*" />
        <Card t={t} t0={w("d", "dice") - 0.2} t1={D("d") + 0.2} text="🤐 «*NO HAGAS PREGUNTAS*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("noah", "Noah", 600, [{ t: 0, pose: "hold", dur: w("e", "dice") }, { t: w("e", "dice") - 0.1, talk: 3 }], { facing: -1 }),
      C("beth4", "Beth", 320, [{ t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "dice") - 0.2} text="🧹 *NOAH*" />
        <Card t={t} t0={w("e", "dice") - 0.2} t1={D("e") + 0.2} text="🚫 «*ACÁ NADIE SALE*»" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("gorman", "Gorman", 760, [{ t: 0.2, walk: 540, dur: 1.6 }, { t: w("f", "debés") - 0.4, talk: 1 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("beth4", "Beth", 320, [{ t: w("f", "pega"), pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }], { holding: () => <Frasco /> }),
    ],
    sfx: [{ t: w("f", "pega"), s: "crash", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("f", "pantalla")} t1={D("f") + 0.3} />
        <Card t={t} t0={0.2} t1={w("f", "pega") - 0.2} text="😠 *GORMAN SE ACERCA*" color={RED} />
        <Card t={t} t0={w("f", "pega") - 0.2} t1={w("f", "pantalla")} text="💥 *BETH LE PEGA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("dawn", "Dawn", 380, [{ t: 0.2, talk: 5 }, { t: 0, expr: "focus" }]),
      C("beth4", "Beth", 680, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "débiles") - 0.2} text="⚖️ «*LOS FUERTES PROTEGEN*»" />
        <Card t={t} t0={w("g", "débiles") - 0.2} t1={D("g") + 0.2} text="💸 «*Y LOS DÉBILES PAGAN*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [
      C("woodbury1", "", 820, [lie(90), { t: 0, expr: "sleep" }], { y: 1170 }),
      C("edwards", "Dr. Edwards", 420, [{ t: 0, expr: "neutral" }]),
      C("beth4", "Beth", 180, [{ t: w("h", "descubre"), expr: "surprise" }, { t: w("h", "entiende"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "entiende") - 0.2} text="💉 *LO DEJÓ MORIR A PROPÓSITO*" color={RED} />
        <Card t={t} t0={w("h", "entiende") - 0.2} t1={D("h") + 0.2} text="😶 *NADIE ES BUENO AHÍ*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ascensor t={t} />,
    chars: [
      C("noah", "Noah", 380, [{ t: 0.2, move: { y: 1300 }, dur: 3 }], { y: 900 }),
      C("beth4", "Beth", 660, [{ t: 0.3, move: { y: 1200 }, dur: 3 }, { t: w("i", "cae"), move: { y: 1320 }, dur: 0.2 }, { t: w("i", "agarra"), pose: "armsUp", dur: 2 }, { t: 0, expr: "surprise" }], { y: 800 }),
    ],
    sfx: [{ t: w("i", "cae"), s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "cae") - 0.2} text="🛗 *POR EL HUECO DEL ASCENSOR*" />
        <Card t={t} t0={w("i", "cae") - 0.2} t1={D("i") + 0.2} text="😰 *BETH CASI CAE*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("noah", "Noah", 300, [{ t: 0.2, run: true, walk: 1200, dur: 2.4 }]),
      C("beth4", "Beth", 160, [{ t: 0.3, run: true, walk: 500, dur: 1.4 }, { t: w("j", "atrapan"), expr: "sadness" }, { t: w("j", "adentro"), walk: -300, dur: 1.6 }]),
      C("gorman", "", -200, [{ t: w("j", "atrapan") - 0.6, run: true, walk: 380, dur: 0.6 }, { t: w("j", "adentro"), walk: -200, dur: 1.6 }], { holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "atrapan") - 0.2} text="🏃 *CORREN HACIA LA REJA*" />
        <Card t={t} t0={w("j", "atrapan") - 0.2} t1={D("j") + 0.2} text="😩 *A BETH LA ATRAPAN*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruinas t={t} dusk />,
    chars: [C("noah", "Noah", 500, [{ t: 0.2, run: true, walk: 700, dur: 1 }, { t: w("k", "mira"), face: -1 }, { t: w("k", "promete"), talk: 1.4 }, { t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "promete") - 0.2} text="🏃 *NOAH ESCAPA*" />
        <Card t={t} t0={w("k", "promete") - 0.2} t1={D("k") + 0.2} text="🤞 «*VUELVO CON AYUDA*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("dawn", "Dawn", 380, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }]),
      C("beth4", "Beth", 680, [{ t: w("l", "odio"), expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "odio") - 0.2} text="🙂 «*AHORA ESTÁS A SALVO*»" />
        <Card t={t} t0={w("l", "odio") - 0.2} t1={D("l") + 0.2} text="😠 *BETH TIENE QUE SALIR*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [
      C("carol4", "Carol", 1300, [lie(90), { t: 0, expr: "sleep" }, { t: 0.2, move: { x: 640 }, dur: 2 }], { y: 1440 }),
      C("beth4", "Beth", 260, [{ t: w("m", "mira"), expr: "focus" }, { t: w("m", "carol"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("m", "carol"), s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "carol") - 0.2} text="🛏️ *UNA NUEVA PACIENTE*" />
        <Card t={t} t0={w("m", "carol") - 0.2} t1={D("m") + 0.2} text="😱 *¡ES CAROL!*" color={RED} />
      </>
    ),
  },
};

export const w5c4: HorrorDef = {
  id: "w5c4",
  audio: T.audio,
  scenes,
  hook: "Beth despertó en un hospital… y no era un lugar seguro.",
  hookScene: "f",
  hookAt: w("f", "pega"),
  hookSfx: "crash",
  question: "¿Beth tenía que quedarse en el hospital? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T5 · CAP 4",
  dyn: true,
};
