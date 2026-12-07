import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ruta } from "../twd/sets3";
import { Ballesta, Cuchillo, Pistola } from "../twd/weapons";
import { INK } from "../characters/cast";
import { C, Card, RED, W, lie } from "./kit";
import { Bebe, Celdas, DeptoGob, Katana, Martillo, Prision, Woodbury } from "./sets4";
import data from "../data/w3c11.audio.json";

const T = tools(data, "w3c11");
const { w, D } = T;

/** Cama del Gobernador (los acostados quedan a y≈1500). */
const Cama: React.FC = () => (
  <W>
    <g stroke={INK} strokeWidth={6}>
      <rect x={220} y={1380} width={70} height={260} rx={10} fill="#5a3a2a" />
      <rect x={240} y={1500} width={640} height={110} rx={16} fill="#e8e0d0" />
      <rect x={250} y={1470} width={150} height={50} rx={20} fill="#ffffff" />
      <rect x={430} y={1490} width={450} height={80} rx={14} fill="#8a3a3a" />
      <line x1={260} y1={1610} x2={260} y2={1660} strokeWidth={12} />
      <line x1={860} y1={1610} x2={860} y2={1660} strokeWidth={12} />
    </g>
  </W>
);
const NocheAzul: React.FC = () => <div style={{ position: "absolute", inset: 0, background: "rgba(10,20,70,0.45)" }} />;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("rick3", "Rick", 200, [{ t: 0, expr: "focus" }]),
      C("glenn3", "Glenn", 380, [{ t: w("a", "vota"), pose: "pointUp", dur: 1.5 }]),
      C("maggie", "Maggie", 540, [{ t: w("a", "vota") + 0.3, pose: "pointUp", dur: 1.5 }], { facing: -1 }),
      C("hershel3", "Hershel", 780, [{ t: w("a", "hershel") - 0.1, talk: 2.4 }, { t: w("a", "hershel"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={w("a", "hershel") - 0.2} text="🗳️ ¿*PELEAR* O *IRSE*?" />
        <Card t={t} t0={w("a", "hershel") - 0.2} t1={D("a") + 0.2} text="«*NO HAY A DÓNDE IR*»" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Celdas t={t} dark={0.3} />,
    chars: [
      C("merle3", "Merle", 520, [{ t: 0, pose: "sit", dur: w("b", "dice") }, { t: w("b", "dice"), talk: 4 }, { t: w("b", "dice"), expr: "joy" }, { t: w("b", "matar"), pose: "point", dur: 1.4 }], { y: 1640 }),
      C("daryl3", "Daryl", 240, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "dice") - 0.2} text="🤨 *NADIE CONFÍA EN MERLE*" />
        <Card t={t} t0={w("b", "dice") - 0.2} t1={D("b") + 0.2} text="🔪 «*MATARLO MIENTRAS DUERME*»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("carl3", "Carl", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: w("c", "dice") - 0.1, talk: 4 }, { t: 0, expr: "focus" }], { y: 1640 }),
      C("rick3", "Rick", 620, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "descanse") - 0.2} text="👦 «*DEJÁ DE SER EL LÍDER*»" />
        <Card t={t} t0={w("c", "descanse") - 0.2} t1={D("c") + 0.2} text="😶 *RICK NO CONTESTA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Woodbury t={t} />,
    chars: [
      C("andrea", "Andrea", 300, [{ t: 0.2, talk: 2.5 }, { t: 0, expr: "focus" }]),
      C("gob2", "Gobernador", 600, [{ t: w("d", "él") - 0.1, talk: 2.5 }, { t: w("d", "vuelva"), expr: "anger" }], { facing: -1 }),
      C("milton", "Milton", 880, [{ t: w("d", "milton"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "él") - 0.2} text="🕊️ *NEGOCIAR LA PAZ*" />
        <Card t={t} t0={w("d", "él") - 0.2} t1={w("d", "milton") - 0.2} text="«*SI TE VAS, NO VUELVAS*»" color={RED} />
        <Card t={t} t0={w("d", "milton") - 0.2} t1={D("d") + 0.2} text="🤫 *MILTON LA LLEVA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("andrea", "Andrea", 480, [{ t: 0, expr: "joy" }, { t: w("e", "rick"), expr: "sadness" }]),
      C("carol3", "Carol", 900, [{ t: w("e", "carol"), walk: 600, dur: 0.8, run: true }, { t: w("e", "abrazarla"), pose: "armsUp", dur: 1.6 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("rick3", "Rick", 160, [{ t: w("e", "rick"), expr: "focus" }, { t: w("e", "rick"), pose: "crossed", dur: 99 }]),
      C("michonne", "Michonne", 0, [{ t: 0, expr: "anger" }], { facing: -1, holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "rick") - 0.2} text="🤗 *¡ANDREA VOLVIÓ!*" />
        <Card t={t} t0={w("e", "rick") - 0.2} t1={D("e") + 0.2} text="😒 *PERO NO TODOS SONRÍEN*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("andrea", "Andrea", 300, [{ t: 0, expr: "neutral" }, { t: w("f", "andrea"), expr: "surprise" }, { t: w("f", "andrea"), pose: "surprised", dur: 2 }]),
      C("glenn3", "Glenn", 560, [{ t: 0.2, talk: 3 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("maggie", "Maggie", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
      C("michonne", "Michonne", 880, [{ t: w("f", "michonne"), talk: 1.4 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "andrea") - 0.2} text="📋 *LE CUENTAN TODO*" />
        <Card t={t} t0={w("f", "andrea") - 0.2} t1={D("f") + 0.2} text="😨 *NO LO PUEDE CREER*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("andrea", "Andrea", 300, [{ t: 0, expr: "joy" }, { t: w("g", "pregunta") - 0.1, talk: 1.2 }, { t: w("g", "nadie"), expr: "sadness" }, { t: w("g", "llenan"), pose: "sad", dur: 99 }]),
      C("beth", "Beth", 560, [{ t: 0, pose: "hold", dur: 99 }, { t: w("g", "nadie"), expr: "sadness" }], { facing: -1, holding: () => <Bebe /> }),
      C("carl3", "Carl", 760, [{ t: w("g", "nadie"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pregunta") - 0.2} text="👶 *CONOCE A JUDITH*" />
        <Card t={t} t0={w("g", "pregunta") - 0.2} t1={w("g", "nadie") - 0.2} text="❓ «¿*Y LORI*?»" />
        <Card t={t} t0={w("g", "nadie") - 0.2} t1={D("g") + 0.2} text="💔 *NADIE CONTESTA*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Celdas t={t} dark={0.3} />,
    chars: [
      C("carol3", "Carol", 360, [{ t: 0.2, talk: D("h") - 2 }, { t: 0, expr: "focus" }]),
      C("andrea", "Andrea", 620, [{ t: 0, expr: "neutral" }, { t: w("h", "matalo"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "matalo"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "matalo") - 0.2} text="🤫 *CAROL LA LLEVA APARTE*" />
        <Card t={t} t0={w("h", "matalo") - 0.2} t1={D("h") + 0.2} text="🔪 «*CUANDO SE DUERMA… MATALO*»" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Woodbury t={t} />,
    chars: [
      C("tyreese", "Tyreese", 360, [{ t: 0, expr: "neutral" }, { t: w("i", "mano"), pose: "point", dur: 1.4 }, { t: w("i", "comida"), expr: "joy" }], { holding: () => <Martillo /> }),
      C("sasha", "Sasha", 180, [{ t: w("i", "comida"), expr: "joy" }]),
      C("gob2", "Gobernador", 640, [{ t: w("i", "gobernador"), expr: "joy" }, { t: w("i", "mano"), pose: "point", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "gobernador") - 0.2} text="🚶 *TYREESE Y SASHA, EN WOODBURY*" />
        <Card t={t} t0={w("i", "gobernador") - 0.2} t1={D("i") + 0.2} text="😈 *NO SABEN QUIÉN ES*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Woodbury t={t} />,
    chars: [
      C("tyreese", "Tyreese", 380, [{ t: w("j", "tyreese") - 0.1, talk: 3 }, { t: 0, expr: "neutral" }], { holding: () => <Martillo /> }),
      C("gob2", "Gobernador", 660, [{ t: 0.2, talk: 3 }, { t: w("j", "tyreese"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "tyreese") - 0.2} text="❓ *¿CUÁNTOS SON? ¿Y LAS ARMAS?*" />
        <Card t={t} t0={w("j", "tyreese") - 0.2} t1={D("j") + 0.2} text="😬 *TYREESE LE CUENTA TODO*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <DeptoGob t={t} />,
    under: () => <Cama />,
    chars: [
      C("gob2", "Gobernador", 580, [lie(-90), { t: 0, expr: "sleep" }], { y: 1500 }),
      C("andrea", "Andrea", 900, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }], { y: 1610, facing: -1 }),
    ],
    sfx: [{ t: 0.4, s: "crickets", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <NocheAzul />
        <Card t={t} t0={0.2} t1={w("k", "respira") - 0.2} text="🌙 *ESA NOCHE*" />
        <Card t={t} t0={w("k", "respira") - 0.2} t1={D("k") + 0.2} text="😴 *ÉL SE DUERME*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <DeptoGob t={t} />,
    under: () => <Cama />,
    chars: [
      C("gob2", "Gobernador", 580, [lie(-90), { t: 0, expr: "sleep" }], { y: 1500 }),
      C("andrea", "Andrea", 860, [{ t: 0, expr: "focus" }, { t: w("l", "levanta"), pose: "armsUp", dur: 99 }, { t: w("l", "temblando"), expr: "sadness" }], { facing: -1, holding: (t) => (t > w("l", "saca") ? <Cuchillo /> : null) }),
    ],
    sfx: [{ t: w("l", "levanta"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <NocheAzul />
        <Card t={t} t0={0.2} t1={w("l", "levanta") - 0.2} text="🔪 *SACA UN CUCHILLO*" color={RED} />
        <Card t={t} t0={w("l", "levanta") - 0.2} t1={D("l") + 0.2} text="😰 *UN SOLO MOVIMIENTO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <DeptoGob t={t} />,
    under: () => <Cama />,
    chars: [
      C("gob2", "Gobernador", 580, [lie(-90), { t: 0, expr: "sleep" }], { y: 1500 }),
      C("andrea", "Andrea", 860, [{ t: 0, pose: "armsUp", dur: w("m", "puede") }, { t: 0, expr: "sadness" }, { t: w("m", "puede"), pose: "sad", dur: 99 }], { facing: -1, holding: () => <Cuchillo /> }),
    ],
    sfx: [{ t: 0.3, s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <NocheAzul />
        <Card t={t} t0={0.2} t1={w("m", "puede") - 0.2} text="🤔 *PIENSA EN EL PUEBLO*" />
        <Card t={t} t0={w("m", "puede") - 0.2} t1={D("m") + 0.2} text="💔 *NO PUEDE*" color={RED} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <DeptoGob t={t} />,
    under: () => <Cama />,
    chars: [
      C("gob2", "Gobernador", 580, [lie(-90), { t: 0, expr: "sleep" }], { y: 1500 }),
      C("andrea", "Andrea", 860, [{ t: 0, expr: "sadness" }, { t: w("n", "acuesta") - 0.4, rot: -90, dur: 0.6 }, { t: w("n", "acuesta") - 0.4, move: { x: 760, y: 1480 }, dur: 0.6 }, { t: w("n", "acuesta"), expr: "sleep" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <NocheAzul />
        <Card t={t} t0={0.2} t1={w("n", "gobernador") - 0.2} text="😢 *GUARDA EL CUCHILLO*" />
        <Card t={t} t0={w("n", "gobernador") - 0.2} t1={D("n") + 0.2} text="⏱️ *A UN SEGUNDO DE MORIR*" color={RED} />
      </>
    ),
  },
};
void [Ruta, Pistola];

export const w3c11: HorrorDef = {
  id: "w3c11",
  audio: T.audio,
  scenes,
  hook: "Andrea tuvo al Gobernador dormido… y un CUCHILLO en la mano.",
  hookScene: "l",
  hookAt: w("l", "levanta"),
  hookSfx: "heartbeat",
  question: "¿Andrea tendría que haberlo hecho? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T3 · CAP 11",
  dyn: true,
};
