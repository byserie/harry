import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ruta } from "../twd/sets3";
import { PozoAdentro } from "../twd/sets3";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Foto, Woodbury } from "../twd3/sets4";
import { Depto } from "./sets5";
import { Fogata } from "../twd3/c1";
import data from "../data/w4c6.audio.json";

const T = tools(data, "w4c6");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Woodbury t={t} night />,
    chars: [
      C("gob2", "Gobernador", 540, [{ t: 0, expr: "anger" }, { t: w("a", "ahora"), pose: "sad", dur: 99 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔙 ¿QUÉ LE PASÓ AL *GOBERNADOR*?" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruta t={t} speed={0} />,
    chars: [
      C("martinez", "Martínez", 760, [{ t: 0.3, walk: 1300, dur: 2 }], { facing: 1 }),
      C("gob4", "Gobernador", 200, [{ t: w("b", "camina"), walk: 500, dur: 3 }, { t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "camina") - 0.2} text="🚶 *LO ABANDONAN*" />
        <Card t={t} t0={w("b", "camina") - 0.2} t1={D("b") + 0.2} text="🧔 SOLO, SUCIO, *SIN NADA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Ruta t={t} night />,
    fx: ({ t }) => <W><g transform="translate(420 1600)"><Fogata t={t} x={0} y={0} /></g></W>,
    chars: [
      C("gob4", "Gobernador", 600, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { holding: (t) => (t < w("c", "quema") ? <Foto /> : null), y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "noche") - 0.2} text="🔥 QUEMA *LAS FOTOS DE PENNY*" />
        <Card t={t} t0={w("c", "noche") - 0.2} t1={D("c") + 0.2} text="⏳ ESPERA A LOS MUERTOS… *NADIE VIENE*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Depto t={t} />,
    chars: [
      C("lilly", "Lilly", 360, [{ t: w("d", "lilly"), pose: "wave", dur: 1 }]),
      C("tara", "Tara", 540, [{ t: w("d", "tara"), pose: "crossed", dur: 3 }]),
      C("meghan", "Meghan", 700, [{ t: w("d", "meghan"), pose: "wave", dur: 1 }, { t: 0, expr: "joy" }]),
      C("gob4", "Brian", 920, [{ t: w("d", "brian") - 0.3, talk: 1.2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "brian") - 0.2} text="🏢 *UNA FAMILIA* EN UN EDIFICIO" />
        <Card t={t} t0={w("d", "brian") - 0.2} t1={D("d") + 0.2} text="🎭 «ME LLAMO *BRIAN*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Depto t={t} />,
    chars: [
      C("lilly", "Lilly", 340, [{ t: 0.2, pose: "hold", dur: 2 }, { t: 0, expr: "joy" }]),
      C("tara", "Tara", 520, [{ t: 0, expr: "neutral" }]),
      C("gob4", "Brian", 820, [{ t: w("e", "mentiras"), talk: 3 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "mentiras") - 0.2} text="🩺 ENFERMERA Y *POLICÍA*" />
        <Card t={t} t0={w("e", "mentiras") - 0.2} t1={D("e") + 0.2} text="🤥 *PURAS MENTIRAS*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Depto t={t} />,
    fx: () => (
      <W>
        <g transform="translate(540 1480)" stroke="#141418" strokeWidth={4}>
          <rect x={-90} y={-20} width={180} height={20} fill="#7a5a3a" />
          {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-80 + (i % 4) * 40} y={-60 - Math.floor(i / 4) * 0} width={20} height={20} fill={i % 2 ? "#f4f0e4" : "#2a2a2a"} />)}
        </g>
      </W>
    ),
    chars: [
      C("gob4", "Brian", 340, [{ t: 0.2, pose: "sit", dur: 99 }, { t: w("f", "sonreír"), expr: "joy" }], { y: 1640 }),
      C("meghan", "Meghan", 740, [{ t: 0.2, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "sonreír") - 0.2} text="♟️ LE ENSEÑA *AJEDREZ*" />
        <Card t={t} t0={w("f", "sonreír") - 0.2} t1={D("f") + 0.2} text="😊 POR PRIMERA VEZ, *ES BUENO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Depto t={t} />,
    chars: [
      C("meghan", "Meghan", 480, [{ t: 0.2, talk: 1.4 }, { t: 0, expr: "surprise" }, { t: w("g", "abraza"), move: { x: 600 }, dur: 0.6 }]),
      C("gob4", "Brian", 700, [{ t: w("g", "accidente") - 0.4, talk: 2.6 }, { t: 0, expr: "joy" }, { t: w("g", "abraza"), pose: "hold", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "accidente") - 0.2} text="👁️ «¿QUÉ TE PASÓ *EN EL OJO*?»" />
        <Card t={t} t0={w("g", "accidente") - 0.2} t1={D("g") + 0.2} text="🤗 «TENÍA UNA HIJA *COMO VOS*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Depto t={t} />,
    chars: [
      C("abuelo", "Abuelo", 760, [lie(90), { t: 0, expr: "sleep" }, { t: w("h", "transforma"), alpha: 0, dur: 0.1 }], { y: 1540 }),
      C("zombi2", "", 760, [{ t: 0, alpha: 0 }, { t: w("h", "transforma"), alpha: 1, dur: 0.2 }, { t: w("h", "oxígeno") + 0.2, alpha: 0, dur: 0.2 }], { facing: -1 }),
      C("gob4", "Brian", 420, [{ t: w("h", "frena"), move: { x: 600 }, dur: 0.4 }, { t: w("h", "oxígeno"), pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }]),
      C("meghan", "Meghan", 160, [{ t: w("h", "transforma"), pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }]),
      C("lilly", "Lilly", 280, [{ t: w("h", "abraza") - 0.2, move: { x: 480 }, dur: 0.6 }, { t: 0, expr: "sadness" }]),
    ],
    sfx: [{ t: w("h", "transforma"), s: "roar", v: 0.5 }, { t: w("h", "oxígeno"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "frena") - 0.2} text="⚠️ EL ABUELO *SE TRANSFORMA*" color={RED} />
        <Card t={t} t0={w("h", "frena") - 0.2} t1={D("h") + 0.2} text="🛡️ BRIAN *LAS SALVA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Depto t={t} />,
    chars: [
      C("lilly", "Lilly", 460, [{ t: 0, expr: "joy" }]),
      C("gob4", "Brian", 620, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("tara", "Tara", 900, [{ t: w("i", "tara"), expr: "joy" }], { facing: -1 }),
    ],
    fx: ({ t }) => (t > w("i", "beso") && t < w("i", "beso") + 2 ? <W><text x={540} y={980} fontSize={90} textAnchor="middle">❤️</text></W> : null),
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "momento") - 0.2} text="💋 *UN BESO*" />
        <Card t={t} t0={w("i", "momento") - 0.2} t1={D("i") + 0.2} text="🎭 ¿BRIAN *PARA SIEMPRE*?" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <PozoAdentro t={t} dirty={1} />,
    chars: [
      ...zs(4, 900, 600, 0.2, 2, { hideAt: w("j", "mata") + 1.5 }),
      C("gob4", "Brian", 300, [{ t: w("j", "mata"), pose: "armsUp", dur: 0.4 }, { t: w("j", "mata") + 0.6, pose: "armsUp", dur: 0.4 }, { t: w("j", "mata") + 1.2, pose: "armsUp", dur: 0.4 }, { t: w("j", "saca"), pose: "hold", dur: 99 }, { t: 0, expr: "anger" }]),
      C("meghan", "", 380, [{ t: 0, alpha: 0 }, { t: w("j", "saca"), alpha: 1, dur: 0.2 }], { y: 1420 }),
    ],
    sfx: [{ t: w("j", "pozo"), s: "crash", v: 0.6 }, { t: w("j", "mata"), s: "hit", v: 0.7 }, { t: w("j", "mata") + 0.6, s: "hit", v: 0.7 }, { t: w("j", "mata") + 1.2, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "mata") - 0.2} text="🕳️ UN POZO *LLENO DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("j", "mata") - 0.2} t1={D("j") + 0.2} text="💪 *CON LAS MANOS*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("gob4", "Brian", 320, [{ t: w("k", "mirando"), look: 1 }, { t: w("k", "martínez"), expr: "surprise" }]),
      C("martinez", "Martínez", 820, [{ t: 0, alpha: 0 }, { t: w("k", "martínez") - 0.2, alpha: 1, dur: 0.3 }], { facing: -1, holding: () => null }),
    ],
    sfx: [{ t: w("k", "martínez"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "martínez") - 0.2} text="👀 ALGUIEN *LOS MIRA*" color={RED} />
        <Card t={t} t0={w("k", "martínez") - 0.2} t1={D("k") + 0.2} text="⛺ *MARTÍNEZ* Y SU CAMPAMENTO" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("martinez", "Martínez", 700, [{ t: 0.3, talk: 2.4 }, { t: 0, expr: "focus" }], { facing: -1 }),
      C("gob4", "Brian", 360, [{ t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "decide") - 0.2} text="🤨 «¿BRIAN? ¿*TE CAMBIASTE EL NOMBRE*?»" />
        <Card t={t} t0={w("l", "decide") - 0.2} t1={D("l") + 0.2} text="🤐 GUARDA *EL SECRETO*" color={RED} />
      </>
    ),
  },
};

export const w4c6: HorrorDef = {
  id: "w4c6",
  audio: T.audio,
  scenes,
  hook: "El Gobernador empezó de nuevo… con otro nombre.",
  hookScene: "d",
  hookAt: w("d", "brian"),
  hookSfx: "roar",
  question: "¿El Gobernador puede cambiar? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T4 · CAP 6",
  dyn: true,
};
