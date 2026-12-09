import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Iglesia } from "../twd/sets3";
import { Bosque } from "../twd/sets2";
import { Katana } from "../twd3/sets4";
import { CasaAlex, Ruinas } from "./sets6";
import data from "../data/w5c6.audio.json";

const T = tools(data, "w5c6");
const { w, D } = T;

const AutoCruz = ({ t, t0 }: { t: number; t0: number }) => {
  const x = -500 + Math.max(0, t - t0 + 0.6) * 1600;
  return (
    <W>
      <g transform={`translate(${x} 1560)`} stroke="#141418" strokeWidth={6}>
        <rect x={-160} y={-90} width={320} height={110} rx={20} fill="#16161c" />
        <rect x={-120} y={-150} width={220} height={70} rx={14} fill="#2a2a34" />
        <rect x={-14} y={-142} width={28} height={56} fill="#f4f4f4" stroke="none" />
        <rect x={-34} y={-124} width={68} height={20} fill="#f4f4f4" stroke="none" />
        <circle cx={-100} cy={28} r={30} fill="#222" />
        <circle cx={100} cy={28} r={30} fill="#222" />
      </g>
    </W>
  );
};

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Ruinas t={t} dusk />,
    chars: [
      C("carol4", "Carol", 360, [{ t: w("a", "ahora"), walk: 560, dur: 3 }, { t: 0, expr: "focus" }]),
      C("daryl3", "Daryl", 180, [{ t: w("a", "ahora"), walk: 380, dur: 3 }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚗 *SIGUEN AL AUTO NEGRO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("carol4", "Carol", 440, [{ t: 0.2, walk: 640, dur: 3 }, { t: w("b", "recuerda"), expr: "sadness" }]),
      C("daryl3", "Daryl", 240, [{ t: 0.2, walk: 440, dur: 3 }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "carol") - 0.2} text="🏙️ *ATLANTA*" />
        <Card t={t} t0={w("b", "carol") - 0.2} t1={D("b") + 0.2} text="💭 CAROL *RECUERDA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Ruinas t={t} dusk />,
    chars: [C("carol4", "Carol", 540, [{ t: 0, expr: "sadness" }, { t: w("c", "dice") - 0.1, talk: 2.4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "dice") - 0.2} text="💔 *SU PASADO CON ED*" />
        <Card t={t} t0={w("c", "dice") - 0.2} t1={D("c") + 0.2} text="🔁 «*SIEMPRE EMPIEZO DE NUEVO*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carol4", "Carol", 400, [{ t: 0, expr: "sadness" }]),
      C("daryl3", "Daryl", 680, [{ t: w("d", "dice") - 0.1, talk: 1.6 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "dice") - 0.2} text="🌙 *UNA NOCHE EN UN REFUGIO*" />
        <Card t={t} t0={w("d", "dice") - 0.2} t1={D("d") + 0.2} text="🤍 «*NO ME DEJES OTRA VEZ*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("noah", "Noah", 600, [{ t: w("e", "corre"), run: true, walk: 1300, dur: 1.4 }], { holding: () => <Ballesta /> }),
      C("daryl3", "Daryl", 200, [{ t: w("e", "ve"), pose: "point", dur: 1 }, { t: 0, expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "noah") - 0.2} text="🤬 *LES ROBAN LAS ARMAS*" color={RED} />
        <Card t={t} t0={w("e", "noah") - 0.2} t1={D("e") + 0.2} text="🏃 ES *NOAH*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruinas t={t} />,
    fx: ({ t }) => {
      const fall = t > w("f", "cae") ? Math.min(1, (t - w("f", "cae")) * 1.4) : 0;
      return (
        <W>
          <g transform={`translate(540 ${1100 + fall * 400}) rotate(${-20 + fall * 30})`} stroke="#141418" strokeWidth={6}>
            <rect x={-260} y={-160} width={520} height={260} fill="#8a6a3a" />
            <rect x={-240} y={-140} width={480} height={220} fill="#5a4a2a" />
          </g>
        </W>
      );
    },
    chars: [
      ...zs(3, 1300, 900, 0.2, 3),
      C("carol4", "Carol", 380, [{ t: w("f", "salvan"), run: true, walk: 160, dur: 0.6 }, { t: 0, expr: "surprise" }], { y: 1500 }),
      C("daryl3", "Daryl", 560, [{ t: w("f", "salvan"), run: true, walk: 300, dur: 0.6 }, { t: 0, expr: "anger" }], { y: 1500 }),
    ],
    sfx: [{ t: w("f", "cae"), s: "crash", v: 1 }],
    shake: [[w("f", "cae") + 0.4, 1.2, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "cae") - 0.2} text="🚛 *UN CAMIÓN COLGANDO DEL PUENTE*" color={RED} />
        <Card t={t} t0={w("f", "cae") - 0.2} t1={D("f") + 0.2} text="😮‍💨 *SE SALVAN POR LOS PELOS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("noah", "Noah", 620, [{ t: 0, pose: "sit", dur: 99 }, { t: w("g", "dice") - 0.1, talk: 4 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
      C("daryl3", "Daryl", 300, [{ t: 0, expr: "anger" }, { t: w("g", "beth"), expr: "surprise" }], { holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: w("g", "beth"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "beth") - 0.2} text="🏥 «*ME ESCAPÉ DE UN HOSPITAL*»" />
        <Card t={t} t0={w("g", "beth") - 0.2} t1={D("g") + 0.2} text="😮 «*SE LLAMA BETH*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0, expr: "surprise" }]),
      C("noah", "Noah", 660, [{ t: w("h", "noah") - 0.1, talk: 3 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "noah") - 0.2} text="❓ «*¿BETH ESTÁ VIVA?*»" />
        <Card t={t} t0={w("h", "noah") - 0.2} t1={D("h") + 0.2} text="👮‍♀️ *POLICÍAS Y DAWN*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ruinas t={t} />,
    fx: ({ t }) => (t > w("i", "auto") - 0.6 ? <AutoCruz t={t} t0={w("i", "atropella")} /> : null),
    chars: [C("carol4", "Carol", 540, [{ t: 0.2, walk: 600, dur: 2 }, { ...lie(90), t: w("i", "atropella") }], { y: 1600 })],
    sfx: [{ t: w("i", "auto"), s: "engine", v: 0.8 }, { t: w("i", "atropella"), s: "crash", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "atropella") - 0.2} text="✝️ *EL AUTO DE LA CRUZ BLANCA*" />
        <Card t={t} t0={w("i", "atropella") - 0.2} t1={D("i") + 0.2} text="😱 *ATROPELLAN A CAROL*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("carol4", "Carol", 540, [lie(90), { t: 0, expr: "sleep" }, { t: w("j", "llevan"), alpha: 0, dur: 0.4 }], { y: 1600 }),
      C("gorman", "", 760, [{ t: w("j", "levantan"), walk: 600, dur: 0.6 }, { t: w("j", "llevan"), alpha: 0, dur: 0.4 }], { facing: -1 }),
      C("daryl3", "Daryl", 80, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "daryl") - 0.2} text="🚑 *SE LLEVAN A CAROL*" color={RED} />
        <Card t={t} t0={w("j", "daryl") - 0.2} t1={D("j") + 0.2} text="😣 DARYL *NO PUEDE HACER NADA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruinas t={t} dusk />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0.2, run: true, walk: 900, dur: 2 }]),
      C("noah", "Noah", 140, [{ t: 0.3, run: true, walk: 760, dur: 2 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "carol") - 0.2} text="🏃 *CORREN… PERO ES TARDE*" />
        <Card t={t} t0={w("k", "carol") - 0.2} t1={D("k") + 0.2} text="🏥 *CAROL Y BETH, ADENTRO*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: w("l", "dice") - 0.1, talk: 3 }, { t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("noah", "Noah", 640, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "entre") - 0.2} text="🤝 «*VAMOS A BUSCAR A MI GENTE*»" />
        <Card t={t} t0={w("l", "entre") - 0.2} t1={D("l") + 0.2} text="💪 «*LAS VAMOS A SACAR*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Iglesia t={t} statue={false} />,
    chars: [
      C("michonne", "Michonne", 300, [{ t: 0, expr: "surprise" }], { holding: () => <Katana /> }),
      C("daryl3", "Daryl", 700, [{ t: 0, expr: "focus" }], { facing: -1 }),
      C("rick4", "Rick", 500, [{ t: w("m", "rick"), expr: "surprise" }, { t: w("m", "peligro"), expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "rick") - 0.2} text="⛪ *VUELVEN A LA IGLESIA*" />
        <Card t={t} t0={w("m", "rick") - 0.2} t1={D("m") + 0.2} text="⚠️ *VIVAS… Y EN PELIGRO*" color={RED} />
      </>
    ),
  },
};

export const w5c6: HorrorDef = {
  id: "w5c6",
  audio: T.audio,
  scenes,
  hook: "Carol y Daryl… y un auto que lo cambió todo.",
  hookScene: "i",
  hookAt: w("i", "atropella"),
  hookSfx: "crash",
  question: "¿Carol y Daryl son los mejores amigos de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T5 · CAP 6",
  dyn: true,
};
