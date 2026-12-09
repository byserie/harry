import React from "react";
import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ruta } from "../twd/sets3";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Flor, Funeraria, Vias } from "./sets5";
import data from "../data/w4c13.audio.json";

const T = tools(data, "w4c13");
const { w, D } = T;

const AutoCruz: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const x = 600 + Math.max(0, t - t0) * 260;
  const s = Math.max(0.3, 1 - Math.max(0, t - t0) * 0.15);
  return (
    <W>
      <g transform={`translate(${x} 1400) scale(${s})`} stroke="#141418" strokeWidth={6}>
        <rect x={-160} y={-90} width={320} height={110} rx={20} fill="#16161c" />
        <rect x={-120} y={-150} width={220} height={70} rx={14} fill="#2a2a34" />
        <rect x={-14} y={-142} width={28} height={56} fill="#f4f4f4" stroke="none" />
        <rect x={-34} y={-124} width={68} height={20} fill="#f4f4f4" stroke="none" />
        <circle cx={-100} cy={28} r={30} fill="#222" />
        <circle cx={100} cy={28} r={30} fill="#222" />
        <circle cx={-150} cy={-40} r={10} fill="#ff4a4a" stroke="none" />
        <circle cx={150} cy={-40} r={10} fill="#ff4a4a" stroke="none" />
      </g>
    </W>
  );
};

const Cartel: React.FC<{ text: string }> = ({ text }) => (
  <W>
    <g transform="translate(760 1200)" stroke="#141418" strokeWidth={6}>
      <rect x={-14} y={0} width={28} height={460} fill="#6a5a4a" />
      <rect x={-200} y={-120} width={400} height={160} rx={8} fill="#e8e0c8" />
      <text x={0} y={-30} fontSize={44} fontWeight={800} textAnchor="middle" fill="#c83a3a" stroke="none">{text}</text>
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Funeraria t={t} />,
    chars: [
      C("beth4", "Beth", 380, [{ t: w("a", "ahora"), walk: 520, dur: 1.6 }, { t: w("a", "comida"), expr: "joy" }]),
      C("daryl3", "Daryl", 160, [{ t: w("a", "ahora"), walk: 300, dur: 1.6 }, { t: w("a", "cuida"), expr: "focus" }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚰️ UNA FUNERARIA… *LIMPIA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Funeraria t={t} />,
    fx: () => (
      <W>
        <g transform="translate(240 1500)" stroke="#141418" strokeWidth={6}>
          <rect x={-120} y={-160} width={300} height={160} fill="#2a1a12" />
          <rect x={-110} y={-60} width={280} height={30} fill="#f4f0e4" />
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-100 + i * 28} y1={-60} x2={-100 + i * 28} y2={-30} />)}
        </g>
      </W>
    ),
    chars: [
      C("beth4", "Beth", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: 2 }, { t: w("b", "ríen"), expr: "joy" }], { y: 1640 }),
      C("daryl3", "Daryl", 800, [{ t: w("b", "ríen"), expr: "joy" }, { t: w("b", "dice") - 0.1, talk: 3 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "dice") - 0.2} text="🎹 BETH *CANTA*" />
        <Card t={t} t0={w("b", "dice") - 0.2} t1={D("b") + 0.2} text="🏠 «PODRÍAMOS *QUEDARNOS*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Funeraria t={t} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0.2, pose: "hold", dur: 2 }, { t: w("c", "perro"), expr: "focus" }, { t: w("c", "sigue"), walk: 1200, dur: 1.6 }]),
      C("beth4", "Beth", 640, [{ t: 0.4, pose: "hold", dur: 2 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Flor /> }),
    ],
    sfx: [{ t: w("c", "muertos"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "perro") - 0.2} text="🍽️ *UNA CASA DE VERDAD*" />
        <Card t={t} t0={w("c", "perro") - 0.2} t1={w("c", "muertos") - 0.2} text="🐕 ¿UN *PERRO*?" />
        <Card t={t} t0={w("c", "muertos") - 0.2} t1={D("c") + 0.2} text="🧟 *ERAN LOS MUERTOS*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Funeraria t={t} />,
    chars: [
      ...zs(4, 1300, 700, 0.2, 3),
      C("daryl3", "Daryl", 460, [{ t: w("d", "grita") - 0.1, talk: 1.4 }, { t: w("d", "distrae"), walk: 900, dur: 1 }, { t: 0, expr: "anger" }], { holding: () => <Ballesta /> }),
      C("beth4", "Beth", 260, [{ t: w("d", "sale"), run: true, walk: -300, dur: 1 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "crash", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "grita") - 0.2} text="🚪 *LOS MUERTOS ENTRAN*" color={RED} />
        <Card t={t} t0={w("d", "grita") - 0.2} t1={D("d") + 0.2} text="🏃‍♀️ «¡CORRÉ, BETH!»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruta t={t} night />,
    fx: ({ t }) => <AutoCruz t={t} t0={w("e", "auto")} />,
    chars: [C("daryl3", "Daryl", 200, [{ t: w("e", "auto"), expr: "surprise" }, { t: w("e", "beth"), expr: "sadness" }], { holding: () => <Ballesta /> })],
    sfx: [{ t: w("e", "auto"), s: "engine", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "cruz") - 0.2} text="🚗 *UN AUTO NEGRO*" color={RED} />
        <Card t={t} t0={w("e", "cruz") - 0.2} t1={w("e", "beth") - 0.2} text="✝️ *UNA CRUZ BLANCA*" />
        <Card t={t} t0={w("e", "beth") - 0.2} t1={D("e") + 0.2} text="😨 *BETH NO ESTÁ*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruta t={t} night speed={1} />,
    chars: [C("daryl3", "Daryl", 400, [{ t: 0.2, run: true, walk: 640, dur: w("f", "cae") - 0.2 }, { ...lie(90), t: w("f", "cae") }, { t: 0, expr: "sadness" }], { y: 1620 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "cae") - 0.2} text="🏃 CORRE *TODA LA NOCHE*" />
        <Card t={t} t0={w("f", "cae") - 0.2} t1={D("f") + 0.2} text="💔 *NO PUEDE MÁS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Vias t={t} />,
    fx: () => <Cartel text="GLENN → TERMINUS" />,
    chars: [
      C("maggie", "Maggie", 520, [{ t: w("g", "deja"), pose: "point", dur: 3 }, { t: 0, expr: "focus" }], { facing: 1 }),
      C("bob", "Bob", 300, [{ t: 0, expr: "neutral" }]),
      C("sasha", "Sasha", 140, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "deja") - 0.2} text="🔎 *SIGUEN BUSCANDO A GLENN*" />
        <Card t={t} t0={w("g", "deja") - 0.2} t1={D("g") + 0.2} text="🖌️ *MENSAJES PINTADOS*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Vias t={t} />,
    chars: [
      C("sasha", "Sasha", 300, [{ t: w("h", "sasha"), talk: 1.4 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("maggie", "Maggie", 600, [{ t: w("h", "maggie"), talk: 1 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("bob", "Bob", 860, [{ t: w("h", "bob") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "bob") - 0.2} text="⚖️ ¿QUEDARSE O *SEGUIR*?" />
        <Card t={t} t0={w("h", "bob") - 0.2} t1={D("h") + 0.2} text="🌈 «HAY QUE *MANTENER LA ESPERANZA*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Vias t={t} dusk />,
    chars: [
      C("bob", "Bob", 360, [{ t: 0.2, talk: 4 }, { t: w("i", "ríe"), pose: "cheer", dur: 1 }, { t: 0, expr: "joy" }]),
      C("sasha", "Sasha", 660, [{ t: w("i", "loco") - 0.6, talk: 1 }, { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "loco") - 0.4} text="🌅 «*AHORA TENGO ESPERANZA*»" />
        <Card t={t} t0={w("i", "loco") - 0.4} t1={D("i") + 0.2} text="🤪 «*ESTÁS LOCO*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Vias t={t} />,
    fx: ({ t }) => (t > w("j", "beso") && t < w("j", "beso") + 1.8 ? <W><text x={540} y={1000} fontSize={90} textAnchor="middle">❤️</text></W> : null),
    chars: [
      C("bob", "Bob", 460, [{ t: 0, expr: "joy" }, { t: w("j", "siguen"), walk: 1200, dur: 2.4 }]),
      C("sasha", "Sasha", 620, [{ t: 0, expr: "joy" }, { t: w("j", "siguen"), walk: 1360, dur: 2.4 }], { facing: -1 }),
      C("maggie", "Maggie", 900, [hideA(w("j", "maggie"))], {}),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "maggie") - 0.2} text="💋 *UN BESO*" />
        <Card t={t} t0={w("j", "maggie") - 0.2} t1={D("j") + 0.2} text="🚶‍♀️ MAGGIE *SE FUE SOLA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { holding: () => <Ballesta /> }),
      C("joe", "Joe", 640, [{ t: w("k", "grupo"), walk: 600, dur: 1 }, { t: w("k", "joe"), pose: "crossed", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
      C("reclamador", "", 860, [{ t: w("k", "grupo") + 0.2, walk: 820, dur: 1 }], { facing: -1, holding: () => <Rifle /> }),
      C("len", "Len", 1040, [{ t: w("k", "grupo") + 0.3, walk: 1000, dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "joe") - 0.2} text="😰 *EL MISMO GRUPO*" color={RED} />
        <Card t={t} t0={w("k", "joe") - 0.2} t1={D("k") + 0.2} text="🏴 *LOS RECLAMADORES*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("joe", "Joe", 640, [{ t: 0.2, talk: 4 }, { t: w("l", "reglas"), pose: "pointUp", dur: 1.4 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("daryl3", "Daryl", 340, [{ t: w("l", "decide"), expr: "focus" }, { t: w("l", "decide"), walk: 480, dur: 1 }], { holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: w("l", "decide"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "daryl", 1) - 0.2} text="📜 «SI ES TUYO, *DECÍS QUE ES TUYO*»" />
        <Card t={t} t0={w("l", "daryl", 1) - 0.2} t1={D("l") + 0.2} text="😶 DARYL *SE QUEDA CON ELLOS*" color={RED} />
      </>
    ),
  },
};

function hideA(t0: number) {
  return { t: t0, alpha: 0, dur: 0.3 };
}

export const w4c13: HorrorDef = {
  id: "w4c13",
  audio: T.audio,
  scenes,
  hook: "Se llevaron a Beth en un auto… y Daryl se quedó solo.",
  hookScene: "e",
  hookAt: w("e", "auto"),
  hookSfx: "boom",
  question: "¿Daryl hizo bien en unirse a los Reclamadores? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T4 · CAP 13",
  dyn: true,
};
