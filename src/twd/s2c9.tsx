import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Escopeta, Herida, Pistola, Rifle, Sangre, burst, fire } from "./weapons";
import { Auto, AutoVolcado, Bar, CalleBar, Granja, Ruta } from "./sets3";
import { C, Card, RED, W, fall, hide, jump, lie, showAt } from "./s2c1";
import data from "../data/w2c9.audio.json";

const T = tools(data, "w2c9");
const { w, D } = T;

const Destornillador: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-10} width={30} height={20} rx={6} fill="#e8c020" />
    <rect x={24} y={-3} width={44} height={6} fill="#c8c8d0" />
  </g>
);
const Mapa: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={-10} y={-40} width={70} height={56} fill="#f0e8c8" /><path d="M 0 -20 q 20 10 40 -6" stroke="#c84a3a" fill="none" /></g>;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <Bar t={t} /> : <Granja t={t} />),
    under: ({ t }) => (t > w("a", "sale") - 0.3 ? <W><Auto x={kf(t, [w("a", "sale"), w("a", "sale") + 2], [900, 1800])} y={1680} c="#c8c8d0" s={1.1} /></W> : null),
    chars: [
      C("dave", "Dave", 200, [lie(-90), hide(w("a", "ahora") - 0.2)]),
      C("tony", "Tony", 900, [lie(90), hide(w("a", "ahora") - 0.2)], { facing: -1 }),
      C("lori", "Lori", 400, [hide(0), showAt(w("a", "ahora") - 0.2), { t: 0, expr: "sadness" }, { t: w("a", "desespera"), pose: "sad", dur: 2 }, { t: w("a", "sale") - 0.4, walk: 860, dur: 0.4 }, hide(w("a", "sale"))]),
    ],
    sfx: [{ t: w("a", "sale"), s: "engine", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "sola") - 0.3} t1={D("a") + 0.2} text="🚗 LORI SALE SOLA" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruta t={t} speed={t < w("b", "atropella") ? 1 : 0} />,
    fx: ({ t }) => {
      const k = kf(t, [w("b", "atropella"), w("b", "zanja")], [0, 1]);
      return <W><g transform={`translate(${kf(t, [w("b", "atropella"), w("b", "zanja")], [400, 700])} ${1790 - Math.sin(k * Math.PI) * 400}) rotate(${k * 540})`}><Auto x={0} y={0} c="#c8c8d0" s={2} /></g></W>;
    },
    chars: [
      C("lori", "Lori", 400, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "focus" }, { t: w("b", "levanta"), expr: "surprise" }, hide(w("b", "atropella"))], { y: 1800, holding: () => <Mapa /> }),
      C("zombi2", "", 760, [hide(0), showAt(w("b", "muerto")), { t: 0, pose: "point" }, { t: w("b", "atropella"), rot: 90, dur: 0.3 }, { t: w("b", "atropella"), move: { x: 900 }, dur: 0.3 }], { facing: -1 }),
    ],
    under: ({ t }) => <Sangre t={t} t0={w("b", "atropella")} x={760} y={1400} s={1.2} seed={3} />,
    sfx: [{ t: 0.1, s: "engine", v: 0.5 }, { t: w("b", "atropella"), s: "crash", v: 1 }, { t: w("b", "cae"), s: "crash", v: 1 }],
    shake: [[w("b", "atropella"), 0.8, 0.4], [w("b", "cae"), 1, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "levanta") - 0.1} text="🗺️ MANEJA MIRANDO UN MAPA" />
        <Card t={t} t0={w("b", "atropella") - 0.1} t1={D("b") + 0.2} text="💥 ¡VUELCA!" color={RED} size={100} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <AutoVolcado t={t} hand={kf(t, [w("c", "mano") - 0.2, w("c", "mano") + 0.4], [0, 1])} />,
    chars: [
      C("lori", "Lori", 560, [{ t: 0, rot: 180, dur: 0.01 }, { t: 0, expr: "sleep" }, { t: w("c", "despierta"), expr: "surprise" }, { t: w("c", "agarra"), expr: "anger" }, { t: w("c", "busca"), pose: "armsUp", dur: 2 }], { y: 1000, holding: (t) => (t > w("c", "destornillador") - 0.2 ? <Destornillador /> : null) }),
    ],
    fx: ({ t }) => (
      <>
        <Herida t={t} t0={w("c", "cortada") - 0.2} x={560} y={1130} s={0.8} />
        <Sangre t={t} t0={w("c", "sangrando")} x={580} y={1180} s={0.6} seed={2} />
      </>
    ),
    sfx: [{ t: w("c", "mano"), s: "roar", v: 0.8 }, { t: w("c", "agarra"), s: "scratch", v: 0.7 }],
    shake: [[w("c", "agarra"), 0.4, 0.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "cortada") - 0.3} t1={w("c", "mano") - 0.2} text="🩸 CABEZA ABAJO Y CORTADA" color={RED} />
        <Card t={t} t0={w("c", "agarra") - 0.1} t1={w("c", "destornillador") - 0.3} text="✊ LA AGARRA DEL PELO" color={RED} />
        <Card t={t} t0={w("c", "destornillador") - 0.3} t1={D("c") + 0.2} text="🪛 ¡UN DESTORNILLADOR!" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => (t < w("d", "sale") - 0.2 ? <AutoVolcado t={t} hand={t < w("d", "tres") + 0.4 ? 1 : 0} /> : <Ruta t={t} />),
    under: ({ t }) => (t > w("d", "sale") - 0.2 ? <W><g transform="translate(700 1560) rotate(180)"><Auto x={0} y={0} c="#c8c8d0" s={1.1} /></g></W> : null),
    chars: [
      C("lori", "Lori", 560, [{ t: 0, rot: 180, dur: 0.01 }, ...burst(w("d", "clava"), 3, 0.5).map((t) => ({ t: t - 0.15, pose: "point" as const, dur: 0.3 })), { t: 0, expr: "anger" }, jump(w("d", "sale") - 0.2, 860, 1640), { t: w("d", "sale") - 0.2, rot: 90, dur: 0.01 }, { t: w("d", "arrastrandose"), move: { x: 560 }, dur: 2 }], { y: 1000, holding: (t) => (t < w("d", "sale") ? <Destornillador /> : null) }),
    ],
    fx: ({ t }) => (
      <>
        {burst(w("d", "clava"), 3, 0.5).map((t0, i) => <Sangre key={i} t={t} t0={t0} x={740 + i * 8} y={600 + i * 10} s={0.8} seed={i + 2} until={w("d", "sale") - 0.2} />)}
        {t > w("d", "sale") - 0.2 ? <Herida t={t} t0={w("d", "sale")} x={kf(t, [w("d", "arrastrandose"), w("d", "arrastrandose") + 2], [760, 460])} y={1620} s={0.8} /> : null}
      </>
    ),
    sfx: [...burst(w("d", "clava"), 3, 0.5).map((t) => ({ t, s: "hit" as const, v: 0.9 })), { t: w("d", "vidrios"), s: "crash", v: 0.4 }],
    shake: [[w("d", "clava"), 0.5, 1.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "clava") - 0.2} t1={w("d", "sale") - 0.2} text={t > w("d", "tres") ? "🪛 1… 2… 3…" : t > w("d", "dos") ? "🪛 1… 2…" : "🪛 EN EL OJO"} color={RED} />
        <Card t={t} t0={w("d", "arrastrandose") - 0.3} t1={D("d") + 0.2} text="🐛 SALE ARRASTRÁNDOSE" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => (t < w("e", "bar") - 0.1 ? <CalleBar t={t} /> : t < w("e", "asoma") - 0.2 ? <Bar t={t} /> : <CalleBar t={t} />),
    chars: [
      C("randall", "¿?", 900, [{ t: 0.1, talk: 2 }, { t: 0.1, pose: "point", dur: 1 }, hide(w("e", "bar") - 0.1), showAt(w("e", "asoma") - 0.2), jump(w("e", "asoma") - 0.2, 200, 1100)], { facing: -1, holding: () => <Rifle k={0} /> }),
      C("tony", "", 700, [{ t: 0.3, talk: 2 }, hide(w("e", "bar") - 0.1)], { facing: -1, holding: () => <Pistola /> }),
      C("rick", "Rick", 400, [hide(0), showAt(w("e", "bar") - 0.1), { t: 0, expr: "focus" }, { t: w("e", "contesta"), pose: "hold", dur: 99 }, hide(w("e", "asoma") - 0.2)], { holding: () => <Pistola /> }),
      C("hershel", "Hershel", 700, [hide(0), showAt(w("e", "bar") - 0.1), { t: 0, expr: "surprise" }, hide(w("e", "asoma") - 0.2)], { facing: -1 }),
    ],
    sfx: [{ t: 0.1, s: "whistle", v: 0.4 }, { t: w("e", "tiroteo"), s: "shot", v: 1 }, { t: w("e", "tiroteo") + 0.2, s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("e", "rick") - 0.2} text={"📣 “¿DAVE? ¿TONY?”"} />
        <Card t={t} t0={w("e", "tiroteo") - 0.2} t1={D("e") + 0.2} text="💥 ¡TIROTEO!" color={RED} size={100} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bar t={t} />,
    fx: ({ t }) => <W>{burst(0.3, 8, 0.7).map((t0, i) => (t > t0 ? <path key={i} d={`M ${-200 + ((i * 160) % 900)} ${560 + (i % 2) * 200} l 20 -14 l 10 24 l -24 6 Z`} fill="#c8e0f0" stroke={INK} strokeWidth={2} opacity={Math.max(0, 1 - (t - t0))} /> : null))}</W>,
    chars: [
      C("rick", "Rick", 300, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "focus" }], { holding: (t) => <Pistola k={fire(t, burst(0.6, 4, 1.6))} /> }),
      C("hershel", "Hershel", 800, [{ t: w("f", "dispara") - 0.3, pose: "hold", dur: 2 }, { t: w("f", "dispara"), face: 1 }], { facing: -1, holding: (t) => <Escopeta k={fire(t, [w("f", "dispara")])} /> }),
      C("tony", "", 1180, [{ t: w("f", "atras") - 0.6, walk: 1080, dur: 0.6 }, fall(w("f", "dispara") + 0.05, 90)], { facing: -1 }),
      C("glenn", "Glenn", 540, [{ t: 0, pose: "cower", dur: 99 }, { t: w("f", "congelado"), expr: "surprise" }, ...[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((d, i) => ({ t: w("f", "congelado") + d, rot: i % 2 ? 2 : -2, dur: 0.08 }))], { holding: () => <Pistola /> }),
    ],
    sfx: [...burst(0.3, 8, 0.7).map((t) => ({ t, s: "shot" as const, v: 0.6 })), { t: w("f", "botellas"), s: "crash", v: 0.8 }, { t: w("f", "dispara"), s: "shot", v: 1 }],
    shake: [[0.3, 0.3, 6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "hershel") - 0.2} t1={w("f", "glenn") - 0.2} text="💥 HERSHEL DISPARA" color={RED} />
        <Card t={t} t0={w("f", "congelado") - 0.3} t1={D("f") + 0.2} text="🥶 GLENN SE CONGELA" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CalleBar t={t} walkers={kf(t, [0, 2], [0.3, 1])} truck={kf(t, [w("g", "huyen"), w("g", "huyen") + 3], [1300, 2000])} />,
    chars: [
      C("randall", "¿?", 420, [{ t: w("g", "salta") - 0.3, walk: 600, dur: 0.3, run: true }, { t: w("g", "salta"), move: { x: 900, y: 1200 }, dur: 0.8 }, { t: w("g", "mal"), rot: 30, dur: 0.3 }, { t: w("g", "clava"), expr: "anger" }], { y: 500, holding: (t) => (t < w("g", "salta") ? <Rifle /> : null) }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={w("g", "clava")} x={900} y={1180} s={1.1} seed={4} /><Herida t={t} t0={w("g", "clava")} x={890} y={1200} s={1.2} /></>,
    sfx: [{ t: w("g", "muertos"), s: "roar", v: 0.6 }, { t: w("g", "huyen"), s: "engine", v: 0.9 }, { t: w("g", "clava"), s: "hit", v: 1 }],
    shake: [[w("g", "clava"), 0.8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("g", "huyen") - 0.2} t1={w("g", "salta") - 0.2} text="🛻 HUYEN EN LA CAMIONETA" />
        <Card t={t} t0={w("g", "clava") - 0.1} t1={D("g") + 0.2} text="🩸 ¡CLAVADO EN LA REJA!" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CalleBar t={t} walkers={1} truck={2000} />,
    chars: [
      C("randall", "Randall", 900, [{ t: 0, rot: 30, dur: 0.01 }, { t: 0, expr: "anger" }, { t: w("h", "grita"), talk: 2 }, { t: w("h", "abandonan"), expr: "sadness" }], { y: 1200 }),
      C("rick", "Rick", 300, [{ t: w("h", "rick") - 0.2, walk: 600, dur: 1, run: true }, { t: w("h", "rodean"), look: -1 }], { holding: () => <Pistola /> }),
      C("glenn", "Glenn", 320, [{ t: w("h", "rodean"), expr: "surprise" }], { holding: () => <Pistola /> }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={0} x={900} y={1180} s={1.1} seed={4} /><Herida t={t} t0={0} x={890} y={1200} s={1.2} /></>,
    sfx: [{ t: w("h", "grita"), s: "roar", v: 0.3 }, { t: w("h", "rodean"), s: "roar", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("h", "abandonan") - 0.2} text="🏷️ RANDALL" />
        <Card t={t} t0={w("h", "abandonan") - 0.1} t1={D("h") + 0.2} text={t > w("h", "rodean") - 0.3 ? "🧟🧟 LOS RODEAN" : "🚫 LO ABANDONAN"} color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CalleBar t={t} walkers={1} truck={2000} />,
    chars: [
      C("randall", "Randall", 900, [{ t: 0, rot: 30, dur: 0.01 }, { t: w("i", "tira"), move: { x: 760, y: 1600 }, dur: 0.6 }, { t: w("i", "tira"), rot: 90, dur: 0.6 }, { t: 0, expr: "anger" }, { t: w("i", "desmaya"), expr: "sleep" }], { y: 1200 }),
      C("rick", "Rick", 600, [{ t: 0, walk: 780, dur: 0.6 }, { t: w("i", "agarra"), pose: "armsUp", dur: 1 }, { t: w("i", "tira"), pose: "hold", dur: 1 }, { t: w("i", "tira") + 0.2, walk: 560, dur: 0.6 }]),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={0} x={900} y={1180} s={1.1} seed={4} until={w("i", "sale")} />
        <Sangre t={t} t0={w("i", "desgarra")} x={880} y={1220} s={1.5} seed={7} />
        <W>{t > w("i", "chorreando") - 0.3 ? <ellipse cx={720} cy={1610} rx={kf(t, [w("i", "chorreando"), w("i", "chorreando") + 2], [20, 130])} ry={20} fill="#c3121e" opacity={0.7} /> : null}</W>
      </>
    ),
    sfx: [{ t: w("i", "tira"), s: "scratch", v: 1 }, { t: w("i", "desgarra"), s: "hit", v: 0.9 }, { t: w("i", "desmaya"), s: "heartbeat", v: 0.8 }],
    shake: [[w("i", "desgarra"), 0.6, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "tira") - 0.2} t1={w("i", "randall") - 0.2} text="🩸 LA PIERNA SALE DE LA REJA" color={RED} />
        <Card t={t} t0={w("i", "desmaya") - 0.2} t1={D("i") + 0.2} text="😵 SE DESMAYA DEL DOLOR" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => (t < w("j", "llegan") - 0.2 ? <Ruta t={t} /> : <Granja t={t} night />),
    under: ({ t }) => (t < w("j", "llegan") - 0.2 ? <W><g transform="translate(1000 1560) rotate(180)"><Auto x={0} y={0} c="#c8c8d0" s={1.1} /></g><Auto x={kf(t, [0, 1.5], [-500, 120])} y={1680} c="#3a5a8a" s={1.1} /></W> : null),
    chars: [
      C("lori", "Lori", 600, [{ t: 0, pose: "sad" }, { t: 0, expr: "sadness" }, { t: w("j", "miente"), expr: "joy" }, jump(w("j", "llegan") - 0.2, 600), { t: w("j", "todavia"), expr: "anger" }]),
      C("shaneb", "Shane", 260, [{ t: 1.6, walk: 400, dur: 0.6 }, { t: w("j", "miente"), talk: 3 }, jump(w("j", "llegan") - 0.2, 300), { t: w("j", "todavia"), pose: "shrug", dur: 1.5 }]),
    ],
    fx: ({ t }) => <Herida t={t} t0={0} x={612} y={1250} s={0.6} />,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("j", "miente") - 0.2} t1={w("j", "llegan") - 0.2} text={"🤥 “RICK YA VOLVIÓ”"} color={RED} />
        <Card t={t} t0={w("j", "todavia") - 0.3} t1={D("j") + 0.2} text="❌ RICK NO ESTÁ" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Granja t={t} />,
    under: () => <W><Auto x={1150} y={1680} c="#e8c040" /></W>,
    chars: [
      C("rick", "Rick", 300, [{ t: 0.1, walk: 400, dur: 1 }]),
      C("hershel", "Hershel", 100, [{ t: 0.1, walk: 180, dur: 1 }]),
      C("glenn", "Glenn", 900, [{ t: w("k", "glenn"), walk: 860, dur: 0.6 }], { facing: -1 }),
      C("randall", "Randall", 640, [hide(0), showAt(w("k", "prisionero")), { t: 0, pose: "sad" }, { t: 0, rot: 6 }, { t: 0, expr: "sadness" }]),
    ],
    fx: ({ t }) => (t > w("k", "prisionero") - 0.05 ? <><W><rect x={600} y={1210} width={80} height={22} fill="#f4f4f0" stroke={INK} strokeWidth={3} transform="rotate(6 640 1220)" /></W><Herida t={t} t0={w("k", "prisionero")} x={660} y={1500} s={1.2} /></> : null),
    sfx: [{ t: w("k", "randall"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => <Card t={t} t0={w("k", "prisionero") - 0.2} t1={D("k") + 0.2} text="🙈 UN PRISIONERO VENDADO" color={RED} />,
  },
};

export const w2c9: HorrorDef = {
  id: "w2c9",
  audio: T.audio,
  scenes,
  hook: "Randall cayó del techo… y se CLAVÓ en la reja.",
  hookScene: "g",
  hookAt: w("g", "clava") + 0.6,
  hookSfx: "hit",
  question: "¿Deberían dejar vivir a Randall? 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T2 · CAP 9",
  dyn: true,
};
