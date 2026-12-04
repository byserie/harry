import React from "react";
import { INK } from "../characters/cast";
import { Act, CharTrack, SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bolsa, Escopeta, Pico, Pistola, Sangre, Blanco, fire, burst } from "./weapons";
import { Granja, GraneroFrente, Pantano } from "./sets3";
import { C, Card, RED, W, fall, hide, lie, showAt } from "./s2c1";
import data from "../data/w2c7.audio.json";

const T = tools(data, "w2c7");
const { w, D } = T;

const Lazo: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-4} y={-6} width={190} height={10} rx={4} fill="#8a8a92" />
    <circle cx={200} cy={0} r={18} fill="none" stroke="#c8b080" strokeWidth={5} />
  </g>
);
/** Muerto que sale del granero (desde la oscuridad) y cae a los tiros. */
const sale = (who: CharTrack["who"], at: number, x: number, dieAt: number, extra: Act[] = []): CharTrack =>
  C(who, "", 540, [hide(0), showAt(at), { t: at, move: { x, y: 1600 }, dur: 1.2 }, { t: at, scale: 1, dur: 1.2 }, fall(dieAt, 90), ...extra], { y: 1280, s: 0.7, facing: x < 540 ? -1 : 1 });

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("rick", "Rick", 200, [{ t: 0, expr: "sadness" }, hide(w("a", "ahora") - 0.2)]),
      C("lori", "Lori", 440, [{ t: 0, expr: "sadness" }, hide(w("a", "ahora") - 0.2)], { facing: -1 }),
      C("shaneb", "Shane", 600, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "furioso"), expr: "anger" }, { t: w("a", "furioso"), pose: "angry", dur: 2 }, { t: w("a", "hershel"), pose: "point", dur: 2 }], { facing: 1 }),
      C("zombi1", "", 1000, [], { ghost: true }),
    ],
    sfx: [...[0.3, 0.7, 1.1].map((d) => ({ t: d, s: "knock" as const, v: 0.6 })), { t: w("a", "furioso"), s: "roar", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "furioso") - 0.2} t1={D("a") + 0.2} text="😡 SHANE ESTÁ FURIOSO" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Pantano t={t} />,
    chars: [
      C("dale", "Dale", 600, [{ t: 0, pose: "hold", dur: 99 }, { t: w("b", "esconde"), pose: "cower", dur: 1.2 }, { t: w("b", "encara"), expr: "surprise" }, { t: w("b", "arrebata"), pose: "armsUp", dur: 1 }], { facing: -1, holding: (t) => (t < w("b", "arrebata") ? <Bolsa /> : null) }),
      C("shaneb", "Shane", 1200, [{ t: w("b", "sigue"), walk: 820, dur: 1.6 }, { t: w("b", "encara"), expr: "anger" }, { t: w("b", "arrebata"), pose: "hold", dur: 99 }], { facing: -1, holding: (t) => (t > w("b", "arrebata") ? <Bolsa /> : null) }),
    ],
    sfx: [{ t: w("b", "esconde"), s: "splash", v: 0.4 }, { t: w("b", "arrebata"), s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("b", "armas") - 0.3} t1={w("b", "shane") - 0.2} text="🔫🎒 ESCONDE LAS ARMAS" />
        <Card t={t} t0={w("b", "arrebata") - 0.2} t1={D("b") + 0.2} text="✊ SHANE SE LAS ARREBATA" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => (t < w("c", "atrapan") - 0.2 ? <Granja t={t} /> : <Pantano t={t} />),
    chars: [
      C("hershel", "Hershel", 300, [{ t: 0.1, talk: 5 }, { t: w("c", "enfermas"), pose: "shrug", dur: 1.4 }, { t: 0, expr: "sadness" }, { t: w("c", "atrapan"), pose: "hold", dur: 99 }, { t: w("c", "llevan"), walk: -200, dur: 3 }], { holding: (t) => (t > w("c", "atrapan") - 0.2 ? <Lazo /> : null) }),
      C("rick", "Rick", 0, [{ t: 0, expr: "focus" }, { t: w("c", "atrapan"), pose: "hold", dur: 99 }, { t: w("c", "llevan"), walk: -500, dur: 3 }], { holding: (t) => (t > w("c", "atrapan") - 0.2 ? <Lazo /> : null) }),
      C("zombi4", "", 560, [hide(0), showAt(w("c", "atrapan") - 0.2), { t: w("c", "atrapan"), pose: "point", dur: 99 }, { t: w("c", "llevan"), walk: 60, dur: 3 }], { facing: -1 }),
      C("zombi2", "", 260, [hide(0), showAt(w("c", "atrapan") - 0.2), { t: w("c", "atrapan"), pose: "point", dur: 99 }, { t: w("c", "llevan"), walk: -240, dur: 3 }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "atrapan"), s: "roar", v: 0.7 }, { t: w("c", "lazo"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "enfermas") - 0.4} t1={w("c", "atrapan") - 0.2} text={"🤒 “NO ESTÁN MUERTOS, ESTÁN ENFERMOS”"} size={58} />
        <Card t={t} t0={w("c", "lazo") - 0.4} t1={D("c") + 0.2} text="🪢 ATRAPADOS CON LAZOS" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("shaneb", "Shane", 300, [{ t: w("d", "repartiendo"), pose: "hold", dur: 2.4 }, { t: w("d", "grita"), talk: 3 }, { t: w("d", "grita"), expr: "anger" }, { t: w("d", "tiros") - 0.3, pose: "hold", dur: 3 }], { holding: (t) => <Pistola k={fire(t, burst(w("d", "tiros"), 3, 0.35))} /> }),
      C("andrea", "Andrea", 100, [{ t: w("d", "pistola"), pose: "hold", dur: 99 }], { holding: (t) => (t > w("d", "pistola") ? <Pistola /> : null) }),
      C("hershel", "Hershel", 1000, [{ t: 0, pose: "hold", dur: 99 }, { t: w("d", "tiros"), expr: "surprise" }], { facing: -1, holding: () => <g transform="scale(-1 1) translate(-60 0)"><Lazo /></g> }),
      C("zombi4", "", 760, [{ t: 0, pose: "point", dur: 99 }, ...burst(w("d", "tiros"), 3, 0.35).map((t, i) => ({ t: t + 0.05, rot: i % 2 ? 6 : -10, dur: 0.15 })), { t: w("d", "tiros") + 1.2, rot: 0, dur: 0.3 }], { facing: -1 }),
    ],
    fx: ({ t }) => <>{burst(w("d", "tiros"), 3, 0.35).map((t0, i) => <Sangre key={i} t={t} t0={t0 + 0.05} x={740 + i * 14} y={1400 + i * 24} s={0.6} seed={i + 1} />)}</>,
    sfx: [...burst(w("d", "tiros"), 3, 0.35).map((t) => ({ t, s: "shot" as const, v: 0.9 })), { t: w("d", "grita"), s: "roar", v: 0.3 }],
    shake: [[w("d", "tiros"), 0.5, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "pistola") - 0.3} t1={w("d", "grita") - 0.1} text="🔫 REPARTE LAS ARMAS" />
        <Card t={t} t0={w("d", "grita") - 0.1} t1={w("d", "tiros") - 0.2} text={"🗯️ “¡ESTÁN MUERTOS!”"} color={RED} />
        <Card t={t} t0={w("d", "tiros") - 0.1} t1={D("d") + 0.2} text="💥💥💥 TRES TIROS EN EL PECHO" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("shaneb", "Shane", 300, [{ t: w("e", "dice"), talk: 3 }, { t: w("e", "dispara") - 0.3, pose: "hold", dur: 2 }, { t: 0, expr: "anger" }], { holding: (t) => <Pistola k={fire(t, [w("e", "cabeza") - 0.2])} /> }),
      C("zombi4", "", 760, [{ t: 0, pose: "point", dur: 99 }, { t: 0, walk: 640, dur: 4 }, fall(w("e", "cabeza") - 0.15, 90)], { facing: -1 }),
      C("hershel", "Hershel", 1000, [{ t: 0, expr: "surprise" }, { t: w("e", "cabeza"), pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <W>{t < w("e", "cabeza") ? [0, 1, 2].map((i) => <circle key={i} cx={kf(t, [0, 4], [740, 620]) + i * 14} cy={1400 + i * 24} r={10} fill="#3a0008" stroke="#c3121e" strokeWidth={4} />) : null}</W>
        <Sangre t={t} t0={w("e", "cabeza") - 0.15} x={650} y={1320} s={1} seed={6} />
      </>
    ),
    sfx: [{ t: w("e", "cabeza") - 0.2, s: "shot", v: 1 }],
    shake: [[w("e", "cabeza") - 0.2, 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("e", "dice") - 0.1} text="🧟 SIGUE CAMINANDO" color={RED} />
        <Card t={t} t0={w("e", "dice") - 0.1} t1={w("e", "dispara") - 0.2} text={"🗯️ “¿UN VIVO AGUANTA ESO?”"} />
        <Card t={t} t0={w("e", "cabeza") - 0.3} t1={D("e") + 0.2} text="🎯 EN LA CABEZA" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <GraneroFrente t={t} open={kf(t, [w("f", "abren"), w("f", "abren") + 0.6], [0, 1])} />,
    chars: [
      C("shaneb", "Shane", 100, [{ t: 0, walk: 480, dur: 1, run: true }, { t: w("f", "pico") - 0.3, pose: "armsUp", dur: 0.3 }, { t: w("f", "pico"), pose: "point", dur: 0.4 }, { t: w("f", "abren"), walk: 120, dur: 0.8, run: true }, { t: w("f", "abren") + 0.8, face: 1 }], { holding: (t) => (t < w("f", "abren") + 0.6 ? <Pico /> : <Escopeta />) }),
      sale("zombi1", w("f", "salir"), 640, 99),
      sale("zombi5", w("f", "salir") + 0.7, 440, 99),
      sale("zombi3", w("f", "otro"), 780, 99),
    ],
    sfx: [{ t: w("f", "pico"), s: "clank", v: 1 }, { t: w("f", "abren"), s: "creak", v: 1 }, { t: w("f", "salir"), s: "roar", v: 1 }],
    shake: [[w("f", "pico"), 0.5, 0.2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "candado") - 0.3} t1={w("f", "abren") - 0.2} text="⛏️ ROMPE EL CANDADO" color={RED} />
        <Card t={t} t0={w("f", "salir") - 0.2} t1={D("f") + 0.2} text="🚪🧟🧟🧟 ¡SALEN!" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <GraneroFrente t={t} open={1} />,
    chars: [
      sale("zombi1", 0, 640, w("g", "disparan")),
      sale("zombi5", 0.4, 440, w("g", "disparan") + 0.5),
      sale("zombi3", 1.0, 780, w("g", "caen")),
      sale("zombi4", 1.8, 560, w("g", "tras")),
      sale("zombi2", 2.6, 700, w("g", "tras") + 0.6),
      C("shaneb", "Shane", 80, [{ t: w("g", "fila") - 0.2, pose: "hold", dur: 99 }], { holding: (t) => <Escopeta k={fire(t, [w("g", "disparan"), w("g", "tras")])} /> }),
      C("andrea", "Andrea", -80, [{ t: w("g", "fila"), pose: "hold", dur: 99 }], { holding: (t) => <Pistola k={fire(t, [w("g", "disparan") + 0.5, w("g", "caen")])} /> }),
      C("tdog", "T-Dog", 1000, [{ t: w("g", "fila"), pose: "hold", dur: 99 }], { facing: -1, holding: (t) => <Pistola k={fire(t, [w("g", "caen")])} /> }),
      C("glenn", "Glenn", 1160, [{ t: w("g", "fila"), pose: "hold", dur: 99 }], { facing: -1, holding: (t) => <Pistola k={fire(t, [w("g", "tras") + 0.6])} /> }),
      C("hershel", "Hershel", 1300, [{ t: w("g", "rodillas") - 0.2, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("g", "disparan")} x={640} y={1340} s={0.8} seed={1} />
        <Sangre t={t} t0={w("g", "disparan") + 0.5} x={440} y={1340} s={0.8} seed={2} />
        <Sangre t={t} t0={w("g", "caen")} x={780} y={1340} s={0.8} seed={3} />
        <Sangre t={t} t0={w("g", "tras")} x={560} y={1340} s={0.8} seed={4} />
        <Sangre t={t} t0={w("g", "tras") + 0.6} x={700} y={1340} s={0.8} seed={5} />
      </>
    ),
    sfx: [w("g", "disparan"), w("g", "disparan") + 0.5, w("g", "caen"), w("g", "tras"), w("g", "tras") + 0.6].map((t) => ({ t, s: "shot" as const, v: 0.9 })),
    shake: [[w("g", "disparan"), 0.4, 3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("g", "fila") - 0.2} t1={w("g", "hershel") - 0.2} text="🔫🔫🔫🔫🔫 EN FILA" />
        <Card t={t} t0={w("g", "rodillas") - 0.3} t1={D("g") + 0.2} text="💔 HERSHEL VE MORIR A SU FAMILIA" size={60} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <GraneroFrente t={t} open={1} />,
    chars: [
      C("zombi1", "", 640, [lie(90)]), C("zombi3", "", 820, [lie(90)]), C("zombi5", "", 380, [lie(-90)]),
      C("zsophia", "", 540, [hide(0), showAt(w("h", "sale")), { t: w("h", "sale"), move: { y: 1600 }, dur: 2.4 }, { t: w("h", "sale"), scale: 1, dur: 2.4 }, { t: 0, pose: "point", dur: 99 }], { y: 1280, s: 0.6 }),
      C("shaneb", "Shane", 80, [{ t: 0, pose: "hold", dur: 99 }, { t: w("h", "gruñido"), expr: "surprise" }], { holding: () => <Escopeta /> }),
      C("glenn", "Glenn", 1160, [{ t: 0, pose: "hold", dur: 99 }, { t: w("h", "gruñido"), expr: "surprise" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={0} x={640} y={1580} s={1} seed={1} /><Sangre t={t} t0={0} x={820} y={1580} s={1} seed={3} /></>,
    sfx: [{ t: w("h", "gruñido"), s: "roar", v: 0.6 }, { t: w("h", "sale"), s: "heartbeat", v: 1 }, { t: w("h", "remera"), s: "heartbeat", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "gruñido") - 0.2} t1={w("h", "sale") - 0.1} text="🔇 UN ÚLTIMO GRUÑIDO…" />
        <Card t={t} t0={w("h", "chiquito") - 0.2} t1={D("h") + 0.2} text="👕 REMERA CELESTE…" color="#8ac8ff" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <GraneroFrente t={t} open={1} />,
    chars: [
      C("zsophia", "Sophia", 540, [{ t: 0, pose: "point", dur: 99 }, { t: 0, walk: 500, dur: 6 }]),
      C("carol", "Carol", 1100, [{ t: w("i", "corre"), walk: 860, dur: 0.6, run: true }, { t: w("i", "corre"), talk: 2 }, { t: 0, expr: "sadness" }, fall(w("i", "tirarla"), 90, 0.4)], { facing: -1 }),
      C("daryl", "Daryl", 1300, [{ t: w("i", "daryl"), walk: 900, dur: 0.6, run: true }, { t: w("i", "agarrar"), pose: "hold", dur: 1 }, fall(w("i", "tirarla") + 0.1, 90, 0.4)], { facing: -1 }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={0} x={kf(t, [0, 6], [540, 500])} y={1460} s={0.6} seed={2} /><Sangre t={t} t0={0} x={kf(t, [0, 6], [550, 510])} y={1400} s={0.4} seed={6} /></>,
    sfx: [{ t: 0.1, s: "roar", v: 0.3 }, { t: w("i", "corre"), s: "whoosh", v: 0.6 }, { t: w("i", "tirarla"), s: "hit", v: 0.7 }],
    shake: [[w("i", "tirarla"), 0.4, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("i", "carol") - 0.2} text="💔 ES SOPHIA" color={RED} size={90} />
        <Card t={t} t0={w("i", "daryl") - 0.2} t1={D("i") + 0.2} text="✋ DARYL FRENA A CAROL" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <GraneroFrente t={t} open={1} />,
    chars: [
      C("zsophia", "Sophia", 500, [{ t: 0, pose: "point", dur: 99 }, { t: 0, walk: 470, dur: 9 }, { t: w("j", "dispara") + 0.05, expr: "sleep" }]),
      C("shaneb", "Shane", 80, [{ t: 0, pose: "hold", dur: w("j", "baja") }, { t: w("j", "baja"), pose: "sad", dur: 99 }], { holding: (t) => (t < w("j", "baja") + 0.3 ? <Escopeta /> : null) }),
      C("rick", "Rick", -200, [{ t: w("j", "paso"), walk: 200, dur: 1 }, { t: w("j", "revolver"), pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("j", "apunta"), expr: "focus" }], { holding: (t) => (t > w("j", "revolver") - 0.2 ? <Pistola k={fire(t, [w("j", "dispara")])} /> : null) }),
      C("carol", "Carol", 900, [lie(90), { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    fx: ({ t }) => <Sangre t={t} t0={w("j", "dispara") + 0.05} x={470} y={1360} s={0.9} seed={4} />,
    sfx: [{ t: w("j", "mueve"), s: "heartbeat", v: 0.9 }, { t: w("j", "apunta"), s: "heartbeat", v: 1 }, { t: w("j", "dispara"), s: "shot", v: 1 }],
    shake: [[w("j", "dispara"), 0.8, 0.5]],
    overlay: ({ t }) => (
      <>
        <Blanco t={t} t0={w("j", "dispara")} d={0.6} />
        <Card t={t} t0={w("j", "paso") - 0.2} t1={w("j", "dispara") - 0.1} text="🤠 RICK DA UN PASO" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <GraneroFrente t={t} open={1} />,
    chars: [
      C("zsophia", "Sophia", 480, [{ t: 0, rot: -90, dur: 0.01 }, { t: 0, expr: "sleep" }]),
      C("rick", "Rick", 200, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { holding: () => <Pistola /> }),
      C("carol", "Carol", 900, [{ t: 0, rot: 90, dur: 0.01 }, { t: w("k", "llora") - 0.3, rot: 0, dur: 0.5 }, { t: w("k", "llora"), pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
      C("daryl", "Daryl", 1080, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={0} x={400} y={1580} s={1.2} seed={4} /><W><text x={540} y={1100} fontSize={120} textAnchor="middle" opacity={kf(t, [w("k", "encerrada") - 0.4, w("k", "encerrada")], [0, 0.9])}>🔒</text></W></>,
    sfx: [{ t: 0.1, s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "llora") - 0.2} t1={w("k", "entienden") - 0.2} text="😢 CAROL LLORA EN SILENCIO" />
        <Card t={t} t0={w("k", "metros") - 0.4} t1={D("k") + 0.2} text="🏚️ SIEMPRE ESTUVO EN EL GRANERO" color={RED} />
      </>
    ),
  },
};

export const w2c7: HorrorDef = {
  id: "w2c7",
  audio: T.audio,
  scenes,
  hook: "Sophia salió del granero… CONVERTIDA.",
  hookScene: "i",
  hookAt: 1.2,
  hookSfx: "heartbeat",
  question: "¿Rick hizo lo correcto? 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T2 · CAP 7",
  dyn: true,
};
