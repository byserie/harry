import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Machete } from "../twd/weapons";
import { Bosque } from "../twd/sets2";
import { C, Card, RED, W, hide, lie, showAt } from "../twd3/kit";
import { Baston, Alexandria, CasaAlex } from "../twd5/sets6";
import { Bocina, Nota } from "./sets7";
import data from "../data/w6c2.audio.json";

const T = tools(data, "w6c2");
const { w, D } = T;

const Fotos = () => (
  <W>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${380 + i * 140} 1450) rotate(${i * 8 - 8})`} stroke="#141418" strokeWidth={4}>
        <rect x={0} y={0} width={120} height={150} fill="#f4f0e4" />
        <rect x={10} y={10} width={100} height={100} fill={["#9ac0d8", "#c8b090", "#8ab070"][i]} />
      </g>
    ))}
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("lobo", "", 260, [{ t: w("a", "atacan"), walk: 440, run: true, dur: 1 }], { holding: () => <Machete /> }),
      C("lobo", "", 860, [{ t: w("a", "atacan") + 0.3, walk: 660, run: true, dur: 1 }], { facing: -1, holding: () => <Machete /> }),
    ],
    sfx: [{ t: w("a", "atacan"), s: "crash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🐺 *ATACAN ALEXANDRIA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("lobo", "", 140, [{ t: 0.3, walk: 400, run: true, dur: 1.4 }, { t: w("b", "gritando"), talk: 1.4 }], { holding: () => <Machete /> }),
      C("lobo", "", 980, [{ t: 0.6, walk: 700, run: true, dur: 1.4 }, { t: w("b", "gritando"), talk: 1.4 }], { facing: -1, holding: () => <Machete /> }),
      C("woodbury1", "", 540, [{ t: 0, expr: "surprise" }, { t: w("b", "entran"), pose: "cower", dur: 99 }]),
    ],
    sfx: [{ t: w("b", "gritando"), s: "roar", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "entran") - 0.2} text="🔤 *LOS LOBOS: LOS DE LA W*" color={RED} />
        <Card t={t} t0={w("b", "entran") - 0.2} t1={D("b") + 0.2} text="🪓 *ENTRAN POR TODOS LADOS*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    fx: ({ t }) => <W><Bocina t={t} k={t > w("c", "choca") ? 1 : 0} /></W>,
    chars: [],
    sfx: [{ t: w("c", "choca"), s: "crash", v: 1 }, { t: w("c", "traba"), s: "horn", v: 0.7 }, { t: w("c", "traba") + 2, s: "horn", v: 0.7 }],
    shake: [[w("c", "choca"), 26, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "traba") - 0.2} text="🚛 *UN CAMIÓN CHOCA LA TORRE*" color={RED} />
        <Card t={t} t0={w("c", "traba") - 0.2} t1={D("c") + 0.2} text="📯 *POR ESO SONABA LA BOCINA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("carol5", "Carol", 540, [{ t: w("d", "ve"), expr: "surprise" }, { t: w("d", "saca"), expr: "focus" }, { t: w("d", "pinta"), pose: "pointUp", dur: 1.2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pinta") - 0.2} text="🧶 *CAROL SE SACA EL CÁRDIGAN*" />
        <Card t={t} t0={w("d", "pinta") - 0.2} t1={D("d") + 0.2} text="🎭 *SE DISFRAZA DE LOBO*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("carol5", "Carol", 300, [{ t: 0.2, walk: 520, dur: 2 }, { t: 0, expr: "focus" }]),
      C("lobo", "", 700, [{ ...lie(-90), t: w("e", "eliminando") + 0.2 }], { facing: -1 }),
      C("lobo", "", 900, [{ ...lie(-90), t: w("e", "eliminando") + 1 }], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "eliminando") + 0.2, s: "hit", v: 0.6 }, { t: w("e", "eliminando") + 1, s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "eliminando") - 0.2} text="🕵️ *ENTRE LOS LOBOS*" />
        <Card t={t} t0={w("e", "eliminando") - 0.2} t1={D("e") + 0.2} text="😎 *NADIE LA DESCUBRE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("morgan5", "Morgan", 420, [{ t: w("f", "golpea"), pose: "armsUp", dur: 0.5 }, { t: w("f", "desarma"), pose: "point", dur: 0.5 }, { t: w("f", "dice") - 0.1, talk: 1.6 }, { t: 0, expr: "focus" }], { holding: () => <Baston /> }),
      C("lobo", "", 680, [{ t: w("f", "golpea") + 0.1, expr: "surprise" }], { facing: -1, holding: (t) => (t < w("f", "desarma") ? <Machete /> : null) }),
    ],
    sfx: [{ t: w("f", "golpea"), s: "hit", v: 0.7 }, { t: w("f", "desarma"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "golpea") - 0.2} text="🦯 *MORGAN Y SU BASTÓN*" />
        <Card t={t} t0={w("f", "golpea") - 0.2} t1={D("f") + 0.2} text="🕊️ *ÉL NO MATA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("morgan5", "Morgan", 300, [{ t: w("g", "pide") - 0.1, talk: 1.4 }, { t: 0, expr: "focus" }], { holding: () => <Baston /> }),
      C("lobo", "", 620, [{ t: w("g", "deja"), walk: 1200, dur: 2 }], { facing: -1 }),
      C("lobo", "", 780, [{ t: w("g", "deja") + 0.2, walk: 1300, dur: 2 }], { facing: -1 }),
      C("carol5", "Carol", 1000, [hide(0), showAt(w("g", "carol")), { t: w("g", "carol"), walk: 820, dur: 0.6 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "deja") - 0.2} text="🙏 «*VÁYANSE*»" />
        <Card t={t} t0={w("g", "deja") - 0.2} t1={D("g") + 0.2} text="😤 *CAROL NO LO PUEDE CREER*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("enid", "Enid", 540, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "recordamos") - 0.2} text="🫣 *ENID SE ESCONDE*" />
        <Card t={t} t0={w("h", "recordamos") - 0.2} t1={D("h") + 0.2} text="💔 *DESDE ENTONCES, SOLA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carl3", "Carl", 380, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "focus" }]),
      C("ronA", "Ron", 640, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "gritos"), s: "roar", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "escuchan") - 0.2} text="🏠 *CARL PROTEGE A JUDITH*" />
        <Card t={t} t0={w("i", "escuchan") - 0.2} t1={D("i") + 0.2} text="🤫 *NO SALEN*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [
      C("maggie", "Maggie", 300, [{ t: 0.3, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }]),
      C("aaron", "Aaron", 520, [{ t: w("j", "aaron", 1), expr: "surprise" }]),
      C("spencer", "Spencer", 780, [{ ...lie(90), t: w("j", "cae") }, { t: w("j", "cae"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "cae"), s: "crash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "aaron", 1) - 0.2} text="⚔️ *PELEA EN LA ENTRADA*" />
        <Card t={t} t0={w("j", "aaron", 1) - 0.2} t1={D("j") + 0.2} text="😨 *AARON DESCUBRE ALGO*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} />,
    fx: () => <Fotos />,
    chars: [C("aaron", "Aaron", 300, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "mochila") - 0.2} text="📸 *FOTOS DE ALEXANDRIA*" />
        <Card t={t} t0={w("k", "mochila") - 0.2} t1={D("k") + 0.2} text="🎒 *AARON LOS TRAJO SIN QUERER*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [C("carol5", "Carol", 540, [{ t: w("l", "carol"), pose: "pointUp", dur: 1.4 }, { t: 0, expr: "sadness" }])],
    sfx: [{ t: 0.3, s: "fire", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "carol") - 0.2} text="🔥 *CASAS QUEMADAS*" />
        <Card t={t} t0={w("l", "carol") - 0.2} t1={D("l") + 0.2} text="🧽 *CAROL SE LIMPIA LA W*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk gate={1} />,
    chars: [
      C("enid", "Enid", 440, [{ t: 0.3, walk: -200, dur: 3 }, { t: 0, expr: "sadness" }]),
      C("carl3", "Carl", 820, [hide(0), showAt(w("m", "carl")), { t: w("m", "carl"), pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, holding: () => <Nota /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "dice") - 0.2} text="🚪 *ENID SE VA*" />
        <Card t={t} t0={w("m", "dice") - 0.2} t1={D("m") + 0.2} text="📝 «*SOLO SOBREVIVÍ*»" />
      </>
    ),
  },
};

export const w6c2: HorrorDef = {
  id: "w6c2",
  audio: T.audio,
  scenes,
  hook: "Atacaron Alexandria… y Carol se disfrazó de uno de ellos.",
  hookScene: "d",
  hookAt: w("d", "pinta"),
  hookSfx: "boom",
  question: "¿Carol es la mejor de toda la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T6 · CAP 2",
  dyn: true,
};
