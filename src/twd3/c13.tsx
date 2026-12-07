import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { GraneroFrente } from "../twd/sets3";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { INK } from "../characters/cast";
import { C, Card, RED, W } from "./kit";
import { Celdas, Deposito, Libreta, Prision, Woodbury } from "./sets4";
import data from "../data/w3c13.audio.json";

const T = tools(data, "w3c13");
const { w, D } = T;

const Mesa: React.FC = () => (
  <W>
    <g stroke={INK} strokeWidth={6}>
      <rect x={300} y={1470} width={480} height={36} rx={6} fill="#7a5a3a" />
      <line x1={330} y1={1506} x2={330} y2={1640} strokeWidth={12} />
      <line x1={750} y1={1506} x2={750} y2={1640} strokeWidth={12} />
    </g>
  </W>
);
const PistolaMesa: React.FC<{ x: number; on: boolean }> = ({ x, on }) => (on ? <W><rect x={x} y={1452} width={70} height={20} rx={4} fill="#2a2a30" stroke={INK} strokeWidth={4} /></W> : null);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [C("rick3", "Rick", 100, [{ t: 0.4, walk: 520, dur: D("a") - 1.5 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🕊️ *UNA REUNIÓN DE PAZ*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [
      C("rick3", "Rick", 100, [{ t: 0.2, walk: 380, dur: 2 }, { t: 0.2, pose: "point", dur: 3 }, { t: w("b", "gobernador"), expr: "surprise" }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("gob2", "Gobernador", 760, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,10,0.35)" }} />
        <Card t={t} t0={0.2} t1={w("b", "oscuridad") - 0.2} text="🔦 *REVISA CADA RINCÓN*" />
        <Card t={t} t0={w("b", "oscuridad") - 0.2} t1={D("b") + 0.2} text="😈 *LO ESPERA EL GOBERNADOR*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Deposito t={t} />,
    under: ({ t }) => (
      <>
        <Mesa />
        <PistolaMesa x={620} on={t > w("c", "deja")} />
        <PistolaMesa x={390} on={t > w("c", "rick")} />
      </>
    ),
    chars: [
      C("rick3", "Rick", 260, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }], { y: 1640 }),
      C("gob2", "Gobernador", 820, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    sfx: [{ t: w("c", "deja"), s: "clank", v: 0.6 }, { t: w("c", "rick"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "deja") - 0.2} text="🪑 *FRENTE A FRENTE*" />
        <Card t={t} t0={w("c", "deja") - 0.2} t1={w("c", "nadie") - 0.2} text="🔫 *PISTOLAS SOBRE LA MESA*" color={RED} />
        <Card t={t} t0={w("c", "nadie") - 0.2} t1={D("c") + 0.2} text="🤨 *NADIE CONFÍA EN NADIE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0, expr: "anger" }], { holding: () => <Ballesta /> }),
      C("hershel3", "Hershel", 120, [{ t: 0, expr: "focus" }]),
      C("martinez", "Martínez", 620, [{ t: 0, expr: "anger" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "daryl", 1) - 0.2} text="🚗 *AFUERA ESPERAN*" />
        <Card t={t} t0={w("d", "daryl", 1) - 0.2} t1={D("d") + 0.2} text="🐕 *COMO DOS PERROS*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [
      C("daryl3", "Daryl", 380, [{ t: w("e", "daryl", 1) - 0.1, talk: 1.2 }, { t: 0, expr: "anger" }, { t: w("e", "piñas"), move: { x: 440 }, dur: 0.3 }], { holding: () => <Ballesta /> }),
      C("martinez", "Martínez", 620, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }, { t: w("e", "piñas"), expr: "anger" }, { t: w("e", "piñas"), move: { x: 560 }, dur: 0.3 }], { facing: -1 }),
      C("hershel3", "Hershel", 120, [{ t: w("e", "hershel") - 0.1, talk: 1.6 }, { t: w("e", "hershel"), pose: "point", dur: 1.4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "daryl", 1) - 0.2} text="«¿*CUÁNTOS MATASTE*?»" />
        <Card t={t} t0={w("e", "daryl", 1) - 0.2} t1={w("e", "hershel") - 0.2} text="😏 «*MÁS QUE VOS*»" color={RED} />
        <Card t={t} t0={w("e", "hershel") - 0.2} t1={D("e") + 0.2} text="✋ «*CALMENSE*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <GraneroFrente t={t} />,
    chars: [
      C("hershel3", "Hershel", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: w("f", "hershel", 1) - 0.1, talk: 3 }, { t: 0, expr: "joy" }], { y: 1640 }),
      C("milton", "Milton", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: w("f", "milton") + 0.6, talk: 1.6 }, { t: w("f", "anota"), expr: "focus" }], { y: 1640, facing: -1, holding: () => <Libreta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "hershel", 1) - 0.2} text="🦵 «*¿Y LA PIERNA?*»" />
        <Card t={t} t0={w("f", "hershel", 1) - 0.2} t1={D("f") + 0.2} text="📝 *MILTON ANOTA TODO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Deposito t={t} />,
    under: () => <Mesa />,
    chars: [
      C("rick3", "Rick", 260, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("gob2", "Gobernador", 820, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: D("g") * 0.6 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "rick") - 0.2} text="🚗 *SU ESPOSA MURIÓ ANTES*" />
        <Card t={t} t0={w("g", "rick") - 0.2} t1={D("g") + 0.2} text="🤐 *RICK NO HABLA DE LORI*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Deposito t={t} />,
    under: () => <Mesa />,
    chars: [
      C("rick3", "Rick", 260, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }], { y: 1640 }),
      C("gob2", "Gobernador", 820, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: D("h") - 1.5 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "condición") - 0.4} text="🕊️ *PAZ TOTAL*" />
        <Card t={t} t0={w("h", "condición") - 0.4} t1={D("h") + 0.2} text="⚠️ *CON UNA CONDICIÓN*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Deposito t={t} />,
    under: () => <Mesa />,
    chars: [
      C("rick3", "Rick", 260, [{ t: 0, pose: "sit", dur: 99 }, { t: w("i", "michonne"), expr: "surprise" }], { y: 1640 }),
      C("gob2", "Gobernador", 820, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.1, talk: 3 }, { t: 0, expr: "anger" }], { facing: -1, y: 1640 }),
    ],
    sfx: [{ t: w("i", "michonne"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={D("i") + 0.2} text="⚔️ *QUIERE A MICHONNE*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Deposito t={t} />,
    under: () => <Mesa />,
    chars: [
      C("rick3", "Rick", 260, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }], { y: 1640 }),
      C("gob2", "Gobernador", 820, [{ t: 0, rot: 0, dur: 0.01 }, { t: 0, pose: "sit", dur: w("j", "levanta") }, { t: w("j", "levanta"), move: { y: 1600 }, dur: 0.4 }, { t: w("j", "dice") - 0.1, talk: 2.4 }, { t: w("j", "dice"), pose: "point", dur: 1.6 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("j", "dice") - 0.2} t1={D("j") + 0.2} text="⏳ «*TENÉS DOS DÍAS*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("merle3", "Merle", 360, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "joy" }, { t: w("k", "planta"), expr: "anger" }, { t: w("k", "pelean"), move: { x: 420 }, dur: 0.3 }], { holding: () => <Rifle /> }),
      C("glenn3", "Glenn", 680, [{ t: w("k", "glenn") - 0.4, walk: 600, dur: 0.6 }, { t: w("k", "dice") - 0.1, talk: 1.4 }, { t: w("k", "dice"), pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "glenn") - 0.2} text="💣 MERLE *QUIERE ATACAR*" />
        <Card t={t} t0={w("k", "glenn") - 0.2} t1={D("k") + 0.2} text="✋ *GLENN SE PLANTA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Celdas t={t} dark={0.3} />,
    chars: [
      C("glenn3", "Glenn", 420, [{ t: 0, expr: "sadness" }, { t: w("l", "pide") - 0.1, talk: 2 }, { t: w("l", "abraza"), pose: "armsUp", dur: 99 }, { t: w("l", "abraza"), expr: "joy" }]),
      C("maggie", "Maggie", 640, [{ t: 0, expr: "sadness" }, { t: w("l", "abraza") - 0.2, walk: 520, dur: 0.4 }, { t: w("l", "abraza"), pose: "armsUp", dur: 99 }, { t: w("l", "abraza"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "abraza"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "pide") - 0.2} text="🌙 *ESA NOCHE*" />
        <Card t={t} t0={w("l", "pide") - 0.2} t1={D("l") + 0.2} text="💑 *SE RECONCILIAN*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("rick3", "Rick", 360, [{ t: 0.2, talk: 3 }, { t: w("m", "guerra"), pose: "point", dur: 1.4 }, { t: w("m", "hershel"), walk: 560, dur: 1 }, { t: w("m", "verdad") - 0.1, talk: 3 }, { t: w("m", "verdad"), expr: "sadness" }]),
      C("hershel3", "Hershel", 760, [{ t: w("m", "michonne"), expr: "surprise" }], { facing: -1 }),
      C("glenn3", "Glenn", 120, [{ t: 0, expr: "focus" }, { t: w("m", "hershel") - 0.2, walk: -300, dur: 1.2 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "hershel") - 0.2} text="⚔️ «*VAMOS A LA GUERRA*»" />
        <Card t={t} t0={w("m", "hershel") - 0.2} t1={D("m") + 0.2} text="🤫 *QUIERE ENTREGAR A MICHONNE*" color={RED} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Woodbury t={t} night />,
    chars: [
      C("gob2", "Gobernador", 360, [{ t: 0.2, talk: 2 }, { t: w("n", "aunque") - 0.1, talk: 3 }, { t: 0, expr: "anger" }, { t: w("n", "matar") , expr: "joy" }]),
      C("martinez", "Martínez", 640, [{ t: 0, expr: "focus" }, { t: w("n", "matar"), expr: "surprise" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "aunque") - 0.2} text="🔫 *PREPARÁ A LOS HOMBRES*" />
        <Card t={t} t0={w("n", "aunque") - 0.2} t1={D("n") + 0.2} text="😈 *LOS VA A MATAR IGUAL*" color={RED} />
      </>
    ),
  },
};

export const w3c13: HorrorDef = {
  id: "w3c13",
  audio: T.audio,
  scenes,
  hook: "Rick y el Gobernador CARA a CARA… en un granero.",
  hookScene: "i",
  hookAt: 0.1,
  hookSfx: "heartbeat",
  question: "¿Entregarías a Michonne? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T3 · CAP 13",
  dyn: true,
};
