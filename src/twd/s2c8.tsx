import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Blanco, Pala, Pistola, Sangre, fire } from "./weapons";
import { Bar, Granja, GraneroFrente, Tumba } from "./sets3";
import { C, Card, RED, W, fall, hide, jump, lie, showAt } from "./s2c1";
import { Muneca } from "./s2c5";
import data from "../data/w2c8.audio.json";

const T = tools(data, "w2c8");
const { w, D } = T;

const Vaso: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M -2 -24 L 30 -24 L 26 10 L 2 10 Z" fill="#e8f0f4" opacity={0.85} />
    <path d="M 2 -8 L 28 -8 L 26 10 L 2 10 Z" fill="#c8862a" />
  </g>
);
const Petaca: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-30} width={34} height={46} rx={8} fill="#a8a8b0" />
    <rect x={10} y={-40} width={14} height={12} fill="#6a6a72" />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <GraneroFrente t={t} open={1} /> : <Granja t={t} />),
    under: ({ t }) => (t > w("a", "ahora") - 0.2 ? <W><Tumba x={560} y={1640} stone={0} /><Muneca x={600} y={1600} s={1.4} /></W> : null),
    chars: [
      C("zsophia", "Sophia", 480, [lie(-90), { t: 0, expr: "sleep" }, hide(w("a", "ahora") - 0.2)]),
      C("rick", "Rick", 200, [{ t: 0, pose: "sad" }, { t: 0, expr: "sadness" }, jump(w("a", "ahora") - 0.2, 260)], { holding: (t) => (t > w("a", "ahora") ? <Pala /> : <Pistola />) }),
      C("daryl", "Daryl", 860, [hide(0), showAt(w("a", "ahora") - 0.2), { t: 0, expr: "sadness" }], { facing: -1 }),
      C("carol", "Carol", 1200, [hide(0), showAt(w("a", "carol")), { t: w("a", "dice"), talk: 3 }, { t: w("a", "hija"), expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("a", "entierran"), s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "muñeca") - 0.3} t1={w("a", "carol") - 0.2} text="🧸 ENTERRADA CON SU MUÑECA" />
        <Card t={t} t0={w("a", "hija") - 0.6} t1={D("a") + 0.2} text={"💔 “ESA COSA NO ERA MI HIJA”"} color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("shaneb", "Shane", 300, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 4 }, { t: w("b", "razon"), pose: "point", dur: 1.4 }, { t: w("b", "tiempo"), pose: "angry", dur: 2 }]),
      C("rick", "Rick", 640, [{ t: 0, expr: "anger" }, { t: w("b", "responde"), talk: 2.4 }, { t: w("b", "lider"), pose: "point", dur: 1.4 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "whoosh", v: 0.5 }],
    shake: [[w("b", "lider") - 0.2, 0.3, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("b", "razon") - 0.3} t1={w("b", "responde") - 0.2} text={"🗯️ “¡YO TENÍA RAZÓN!”"} color={RED} />
        <Card t={t} t0={w("b", "lider") - 0.6} t1={D("b") + 0.2} text={"🤠 “VOS NO SOS EL LÍDER”"} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => (t < w("c", "bar") - 0.2 ? <Granja t={t} /> : <Bar t={t} />),
    chars: [
      C("hershel", "Hershel", 400, [{ t: 0, expr: "sadness" }, { t: w("c", "petaca"), pose: "hold", dur: 99 }, { t: w("c", "tomar"), pose: "pointUp", dur: 1.2 }, { t: w("c", "tomar") + 1.2, pose: "hold", dur: 99 }, { t: w("c", "va") - 0.2, walk: 900, dur: 1, }, jump(w("c", "bar") - 0.2, 400), { t: w("c", "bar"), pose: "sit" }], { holding: (t) => (t > w("c", "petaca") - 0.2 && t < w("c", "bar") ? <Petaca /> : null) }),
    ],
    sfx: [{ t: w("c", "tomar"), s: "splash", v: 0.3 }, { t: w("c", "bar"), s: "creak", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "petaca") - 0.3} t1={w("c", "bar") - 0.3} text="🥃 VUELVE A TOMAR DESPUÉS DE AÑOS" size={60} />
        <Card t={t} t0={w("c", "bar") - 0.1} t1={D("c") + 0.2} text="🍺 EL BAR DEL PUEBLO" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bar t={t} door={kf(t, [0.2, 0.6, 1.4, 1.8], [0, 1, 1, 0])} />,
    chars: [
      C("hershel", "Hershel", 300, [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }, { t: w("d", "dice"), talk: 3 }, { t: w("d", "perdido"), rot: 6, dur: 0.6 }], { y: 1500, holding: () => <Vaso /> }),
      C("rick", "Rick", 1100, [{ t: 0.4, walk: 600, dur: 1.4 }, { t: w("d", "borracho"), expr: "sadness" }], { facing: -1 }),
      C("glenn", "Glenn", 1150, [{ t: 0.6, walk: 820, dur: 1.4 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "borracho") - 0.2} t1={w("d", "dice") - 0.2} text="🥃 BORRACHO EN LA BARRA" />
        <Card t={t} t0={w("d", "volver") - 0.4} t1={D("d") + 0.2} text={"😞 “TODO ESTÁ PERDIDO”"} color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bar t={t} door={kf(t, [w("e", "abre") - 0.1, w("e", "abre") + 0.3], [0, 1])} />,
    chars: [
      C("hershel", "Hershel", 300, [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }, { t: w("e", "hijas"), expr: "neutral" }, { t: w("e", "ir") - 0.4, rot: 0, dur: 0.01 }], { y: 1500 }),
      C("rick", "Rick", 600, [{ t: 0.1, talk: 3 }, { t: w("e", "hijas"), pose: "point", dur: 1.2 }, { t: w("e", "abre"), look: 1 }, { t: w("e", "abre"), expr: "focus" }], { facing: -1 }),
      C("glenn", "Glenn", 820, [{ t: w("e", "abre"), expr: "surprise" }, { t: w("e", "abre"), look: 1 }], { facing: -1 }),
      C("dave", "Dave", 1060, [hide(0), showAt(w("e", "entran")), { t: w("e", "entran"), walk: 980, dur: 1 }], { facing: -1, holding: () => <Pistola /> }),
      C("tony", "Tony", 1200, [hide(0), showAt(w("e", "entran") + 0.2), { t: w("e", "entran") + 0.2, walk: 1160, dur: 1 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("e", "abre"), s: "creak", v: 1 }, { t: w("e", "entran"), s: "step", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("e", "hijas") - 0.6} t1={w("e", "abre") - 0.2} text={"👨‍👧‍👧 “TUS HIJAS TE NECESITAN”"} color="#7dff9a" />
        <Card t={t} t0={w("e", "armados") - 0.3} t1={D("e") + 0.2} text="🔫 DOS DESCONOCIDOS ARMADOS" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bar t={t} />,
    chars: [
      C("rick", "Rick", 360, [{ t: 0, pose: "sit" }, { t: 0, expr: "focus" }, { t: w("f", "preguntas"), expr: "anger" }], { y: 1500 }),
      C("dave", "Dave", 680, [{ t: 0, pose: "sit" }, { t: 0, expr: "joy" }, { t: w("f", "chistes"), talk: 2 }, { t: w("f", "preguntas"), talk: 4 }, { t: w("f", "preguntas"), expr: "neutral" }], { facing: -1, y: 1500, holding: () => <Vaso /> }),
      C("tony", "Tony", 940, [{ t: 0, expr: "joy" }, { t: w("f", "mujeres"), expr: "neutral" }], { facing: -1 }),
      C("glenn", "Glenn", 120, [{ t: w("f", "mujeres"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("f", "chistes"), s: "cheer", v: 0.2 }, { t: w("f", "mujeres"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "preguntas") - 0.2} text="😄 PARECEN AMABLES…" />
        <Card t={t} t0={w("f", "preguntas") - 0.1} t1={D("f") + 0.2} text={"❓ “¿DÓNDE VIVEN? ¿CUÁNTOS SON?”"} color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bar t={t} />,
    chars: [
      C("rick", "Rick", 360, [{ t: 0, pose: "sit" }, { t: 0.1, talk: 2 }, { t: 0, expr: "focus" }, { t: w("g", "detras"), look: -1 }], { y: 1500 }),
      C("dave", "Dave", 680, [{ t: 0, pose: "sit" }, { t: w("g", "sonrie"), expr: "joy" }, { t: w("g", "para"), pose: "stand" }, { t: w("g", "para"), move: { y: 1600 }, dur: 0.3 }, { t: w("g", "camina"), walk: 200, dur: 3 }], { facing: -1, y: 1500, holding: () => <Vaso /> }),
      C("tony", "Tony", 940, [{ t: w("g", "tenso"), expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "tenso"), s: "heartbeat", v: 0.8 }, { t: w("g", "camina"), s: "step", v: 0.5 }, { t: w("g", "despacio"), s: "step", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("g", "ambiente") - 0.1} text={"🚫 “NO PUEDEN IR A LA GRANJA”"} />
        <Card t={t} t0={w("g", "camina") - 0.2} t1={D("g") + 0.2} text="😬 CAMINA POR DETRÁS DE RICK" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bar t={t} />,
    chars: [
      C("rick", "Rick", 360, [{ t: 0, pose: "sit" }, { t: w("h", "rapido") - 0.3, pose: "stand" }, { t: w("h", "rapido") - 0.3, move: { y: 1600 }, dur: 0.2 }, { t: w("h", "tiro") - 0.2, face: -1 }, { t: w("h", "tiro") - 0.2, pose: "hold", dur: 1 }, { t: w("h", "vuelta"), face: 1 }, { t: w("h", "vuelta"), pose: "hold", dur: 99 }, { t: 0, expr: "focus" }], { y: 1500, holding: (t) => <Pistola k={fire(t, [w("h", "tiro"), w("h", "dos"), w("h", "dos") + 0.35])} /> }),
      C("dave", "Dave", 200, [{ t: w("h", "mano"), pose: "hold", dur: 2 }, fall(w("h", "tiro") + 0.05, -90)], { holding: () => <Pistola /> }),
      C("tony", "Tony", 940, [{ t: w("h", "mano"), pose: "hold", dur: 99 }, { t: w("h", "dos"), rot: 10, dur: 0.15 }, fall(w("h", "dos") + 0.4, 90)], { facing: -1, holding: () => <Pistola /> }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("h", "tiro") + 0.05} x={200} y={1290} s={1} seed={2} />
        <Sangre t={t} t0={w("h", "dos") + 0.05} x={930} y={1420} s={0.8} seed={4} />
        <Sangre t={t} t0={w("h", "dos") + 0.4} x={940} y={1400} s={0.8} seed={6} />
        <Sangre t={t} t0={w("h", "caen") + 0.2} x={1060} y={1590} s={1.4} seed={8} />
        <Sangre t={t} t0={w("h", "caen") + 0.2} x={80} y={1590} s={1.4} seed={9} />
      </>
    ),
    sfx: [{ t: w("h", "mano"), s: "heartbeat", v: 1 }, { t: w("h", "tiro"), s: "shot", v: 1 }, { t: w("h", "dos"), s: "shot", v: 1 }, { t: w("h", "dos") + 0.35, s: "shot", v: 1 }],
    shake: [[w("h", "tiro"), 0.8, 0.3], [w("h", "dos"), 0.8, 0.5]],
    overlay: ({ t }) => (
      <>
        <Blanco t={t} t0={w("h", "tiro")} d={0.3} />
        <Blanco t={t} t0={w("h", "dos")} d={0.3} />
        <Card t={t} t0={w("h", "mano") - 0.2} t1={w("h", "tiro") - 0.1} text="✋🔫 VAN POR SUS ARMAS" color={RED} />
        <Card t={t} t0={w("h", "tiro") - 0.1} t1={D("h") + 0.2} text={t > w("h", "dos") ? "💥 DAVE… 💥💥 Y TONY" : "💥 DAVE"} color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bar t={t} />,
    chars: [
      C("dave", "Dave", 200, [lie(-90), { t: 0, expr: "sleep" }]),
      C("tony", "Tony", 940, [lie(90), { t: 0, expr: "sleep" }], { facing: -1 }),
      C("rick", "Rick", 560, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "focus" }, { t: w("i", "mira"), expr: "sadness" }], { holding: () => <Pistola /> }),
      C("glenn", "Glenn", 360, [{ t: 0, expr: "surprise" }, { t: 0, pose: "cower", dur: 3 }]),
      C("hershel", "Hershel", 760, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={0} x={80} y={1590} s={1.4} seed={9} />
        <Sangre t={t} t0={0} x={1060} y={1590} s={1.4} seed={8} />
        <W>{[0, 1, 2].map((i) => <circle key={i} cx={640 + Math.sin(t * 2 + i) * 10} cy={1380 - ((t * 40 + i * 30) % 120)} r={10 + i * 3} fill="#c8c8c8" opacity={0.5} />)}</W>
      </>
    ),
    sfx: [{ t: 0.2, s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => <Card t={t} t0={w("i", "primera") - 0.2} t1={D("i") + 0.2} text="😶 SU PRIMERA VEZ MATANDO A VIVOS" />,
  },
};

export const w2c8: HorrorDef = {
  id: "w2c8",
  audio: T.audio,
  scenes,
  hook: "Rick disparó PRIMERO… y los dos cayeron.",
  hookScene: "h",
  hookAt: w("h", "dos") + 0.8,
  hookSfx: "heartbeat",
  question: "¿Vendrá alguien a buscar a Dave y Tony? 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T2 · CAP 8",
  dyn: true,
};
