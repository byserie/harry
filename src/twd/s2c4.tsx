import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Bolsa, Sangre } from "./weapons";
import { CasaVacia } from "./sets";
import { Atasco, Bano, Escuela, Farmacia, Granja, Hinchado, Huellas, PozoAdentro, PozoDia, Prueba, Rosa, Tumba } from "./sets3";
import { C, Card, RED, W, hide, jump, showAt } from "./s2c1";
import data from "../data/w2c4.audio.json";

const T = tools(data, "w2c4");
const { w, D } = T;

const Lata: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-20} width={34} height={44} rx={4} fill="#c8c8d0" />
    <rect x={0} y={-8} width={34} height={18} fill="#e85a3a" />
  </g>
);
const rope = (x: number, y0: number, y1: number) => <line x1={x} y1={y0} x2={x} y2={y1} stroke="#c8b080" strokeWidth={8} />;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <Escuela t={t} k={1} truck={false} /> : <Granja t={t} />),
    under: ({ t }) => (t > w("a", "ahora") - 0.2 ? <W><Tumba x={560} y={1640} stone={kf(t, [w("a", "piedra") - 0.3, w("a", "piedra") + 0.3], [0, 1])} /></W> : null),
    chars: [
      C("otis", "Otis", 600, [{ t: 0, rot: 90, dur: 0.01 }, { t: 0, expr: "anger" }, hide(w("a", "ahora") - 0.2)], { facing: -1 }),
      C("shaneb", "Shane", 300, [{ t: 0, walk: -300, dur: 2.4, run: true }, hide(w("a", "ahora") - 0.2), showAt(w("a", "entierran")), jump(w("a", "entierran"), 1000), { t: 0, expr: "sadness" }], { facing: -1, holding: () => <Bolsa /> }),
      C("patricia", "Patricia", 320, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "patricia"), walk: 440, dur: 0.6 }, { t: w("a", "piedra") - 0.3, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("hershel", "Hershel", 150, [hide(0), showAt(w("a", "ahora") - 0.2), { t: 0, expr: "sadness" }]),
      C("rick", "Rick", 820, [hide(0), showAt(w("a", "ahora") - 0.2), { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    fx: ({ t }) => (t < w("a", "ahora") - 0.2 ? <Sangre t={t} t0={0} x={640} y={1580} s={1.4} seed={4} /> : null),
    sfx: [{ t: 0.1, s: "roar", v: 0.5 }, { t: w("a", "entierran"), s: "wind", v: 0.4 }, { t: w("a", "piedra"), s: "hit", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "cuerpo") - 0.3} t1={D("a") + 0.2} text="🪨 UNA PIEDRA EN LUGAR DEL CUERPO" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Granja t={t} />,
    under: () => <W><Tumba x={560} y={1640} /></W>,
    chars: [
      C("hershel", "Hershel", 150, [{ t: 0.1, talk: 2 }, { t: 0.1, pose: "point", dur: 1 }]),
      C("shaneb", "Shane", 800, [{ t: w("b", "inventa"), talk: 5 }, { t: w("b", "heroica"), pose: "armsUp", dur: 1.2 }, ...[0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84].map((d, i) => ({ t: w("b", "temblando") - 0.3 + d, rot: i % 2 ? 2 : -2, dur: 0.1 }))], { facing: -1 }),
      C("patricia", "Patricia", 380, [{ t: 0, pose: "sad" }, { t: w("b", "heroica"), expr: "sadness" }]),
    ],
    fx: ({ t }) => (t > w("b", "mano") - 0.2 ? <W><g transform={`translate(${740 + Math.sin(t * 40) * 6} 1420)`} stroke={INK} strokeWidth={4}><circle cx={0} cy={0} r={70} fill="none" stroke="#ff4a3a" strokeWidth={8} /></g></W> : null),
    sfx: [{ t: w("b", "temblando"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("b", "inventa") - 0.2} t1={w("b", "mano") - 0.3} text="🦸 “OTIS FUE UN HÉROE”" />
        <Card t={t} t0={w("b", "mano") - 0.2} t1={D("b") + 0.2} text="✋ LE TIEMBLA LA MANO" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("hershel", "Hershel", 300, [{ t: 0.1, talk: 6 }, { t: w("c", "condicion"), pose: "pointUp", dur: 1 }, { t: w("c", "armas"), pose: "point", dur: 1.5 }]),
      C("rick", "Rick", 680, [{ t: w("c", "ir"), expr: "sadness" }, { t: w("c", "armas"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "recupere") - 0.4} t1={w("c", "armas") - 0.4} text="⏳ SOLO HASTA QUE CARL SE CURE" />
        <Card t={t} t0={w("c", "armas") - 0.3} t1={D("c") + 0.2} text="🚫🔫 NADA DE ARMAS" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => (t < w("d", "muerto") - 0.2 ? <PozoDia t={t} /> : <PozoAdentro t={t} />),
    under: ({ t }) => (t > w("d", "muerto") - 0.2 ? <W><Hinchado x={560} y={1560} t={t} s={kf(t, [w("d", "doble"), w("d", "doble") + 0.5], [0.8, 1.1])} /></W> : null),
    chars: [
      C("glenn", "Glenn", 220, [{ t: 0.1, walk: 300, dur: 1 }, { t: w("d", "pozo"), pose: "point", dur: 1 }, hide(w("d", "muerto") - 0.2)]),
      C("tdog", "T-Dog", 860, [{ t: 0.1, walk: 780, dur: 1 }, hide(w("d", "muerto") - 0.2)], { facing: -1 }),
      C("andrea", "Andrea", 1060, [{ t: 0.1, walk: 1000, dur: 1 }, hide(w("d", "muerto") - 0.2)], { facing: -1 }),
      C("zombi1", "", 560, [hide(0), showAt(w("d", "muerto"))], { ghost: true, y: 1700 }),
    ],
    sfx: [{ t: w("d", "muerto"), s: "splash", v: 0.6 }, { t: w("d", "hinchado"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "semanas") - 0.2} t1={w("d", "hinchado") - 0.2} text="🕳️ SEMANAS EN EL AGUA" />
        <Card t={t} t0={w("d", "hinchado") - 0.2} t1={D("d") + 0.2} text="🤢 HINCHADO Y VERDE" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => (t < w("e", "bajan") - 0.2 ? <PozoDia t={t} rope={kf(t, [w("e", "soga") - 0.2, w("e", "soga") + 0.3], [0, 0.4])} /> : <PozoAdentro t={t} />),
    under: ({ t }) => (t > w("e", "bajan") - 0.2 ? <W>{rope(560, 0, kf(t, [w("e", "bajan"), w("e", "bajan") + 2.5], [200, 900]))}<Hinchado x={560} y={1560} t={t} s={1.1} /></W> : null),
    chars: [
      C("glenn", "Glenn", 400, [{ t: w("e", "atan"), pose: "armsUp", dur: 1 }, { t: w("e", "atan"), expr: "surprise" }, { t: w("e", "lata"), pose: "hold", dur: 99 }, jump(w("e", "bajan") - 0.2, 560, 300), { t: w("e", "bajan") - 0.2, rot: 180, dur: 0.01 }, { t: w("e", "bajan"), move: { y: 1000 }, dur: 2.5 }, { t: w("e", "abajo"), expr: "surprise" }], { holding: (t) => (t > w("e", "lata") ? <Lata /> : null) }),
      C("rick", "Rick", 820, [{ t: w("e", "atan"), pose: "hold", dur: 3 }, hide(w("e", "bajan") - 0.2)], { facing: -1 }),
      C("shaneb", "Shane", 1040, [{ t: 0.1, talk: 2 }, { t: 0.1, pose: "point", dur: 1.4 }, hide(w("e", "bajan") - 0.2)], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "soga"), s: "creak", v: 0.6 }, { t: w("e", "bajan"), s: "creak", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("e", "atan") - 0.2} text="🚫🔫 LA SANGRE CONTAMINA EL AGUA" color={RED} />
        <Card t={t} t0={w("e", "carnada") - 0.4} t1={w("e", "bajan") - 0.2} text="🥫 GLENN = CARNADA" />
        <Card t={t} t0={w("e", "cabeza") - 0.2} t1={D("e") + 0.2} text="🙃 CABEZA ABAJO" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <PozoAdentro t={t} />,
    under: ({ t }) => {
      const gy = kf(t, [w("f", "despierta"), w("f", "despierta") + 0.6, w("f", "sale"), w("f", "sale") + 1], [1000, 1130, 1130, 300]);
      return <W>{rope(560, 0, gy - 100)}<Hinchado x={560} y={1560} t={t} s={1.1} reach={kf(t, [w("f", "despierta"), w("f", "agarra")], [0, 1])} rot={kf(t, [w("f", "agarra"), w("f", "agarra") + 0.3], [0, -6])} /></W>;
    },
    chars: [
      C("glenn", "Glenn", 560, [{ t: 0, rot: 180, dur: 0.01 }, { t: 0, move: { y: 1000 }, dur: 0.01 }, { t: w("f", "agarra"), expr: "surprise" }, { t: w("f", "grita"), talk: 1.5 }, { t: w("f", "despierta"), move: { y: 1130 }, dur: 0.6 }, { t: w("f", "sale"), move: { y: 300 }, dur: 1 }, { t: w("f", "tiran"), pose: "armsUp", dur: 99 }, { t: w("f", "sale"), expr: "joy" }], { y: 1000 }),
    ],
    sfx: [{ t: w("f", "despierta"), s: "roar", v: 0.8 }, { t: w("f", "agarra"), s: "splash", v: 0.6 }, { t: w("f", "grita"), s: "heartbeat", v: 1 }, { t: w("f", "tiran"), s: "creak", v: 1 }],
    shake: [[w("f", "agarra"), 0.6, 1.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "agarra") - 0.1} t1={w("f", "tiran") - 0.2} text="🖐️ ¡LO AGARRA!" color={RED} />
        <Card t={t} t0={w("f", "sale") - 0.2} t1={D("f") + 0.2} text="😱 A CENTÍMETROS DE LOS DIENTES" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <PozoDia t={t} rope={1} />,
    fx: ({ t }) => {
      const up = kf(t, [w("g", "suben"), w("g", "arriba")], [1450, 980]);
      const split = t > w("g", "parte");
      const legs = kf(t, [w("g", "parte"), w("g", "parte") + 0.8], [0, 1]);
      return (
        <>
          <W>
            <Hinchado x={540} y={up} t={t} s={0.9} half={split} reach={0.3} />
            {split && legs < 1 ? <g transform={`translate(540 ${up + 150 + legs * 300})`} opacity={1 - legs} stroke={INK} strokeWidth={5}><rect x={-60} y={0} width={44} height={100} rx={18} fill="#7a9858" /><rect x={16} y={0} width={44} height={100} rx={18} fill="#7a9858" /></g> : null}
          </W>
          <Sangre t={t} t0={w("g", "parte") + 0.05} x={540} y={up + 120} s={1.4} seed={6} />
        </>
      );
    },
    chars: [
      C("rick", "Rick", 120, [{ t: 0, pose: "hold", dur: 99 }, { t: w("g", "parte"), expr: "surprise" }]),
      C("tdog", "T-Dog", -60, [{ t: 0, pose: "hold", dur: 99 }, { t: w("g", "parte"), expr: "surprise" }]),
      C("glenn", "Glenn", 940, [{ t: 0, pose: "hold", dur: 99 }, { t: w("g", "parte"), expr: "surprise" }, { t: w("g", "contaminada"), expr: "sadness" }], { facing: -1 }),
      C("andrea", "Andrea", 1120, [{ t: 0, pose: "hold", dur: 99 }, { t: w("g", "parte"), pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "suben"), s: "creak", v: 0.8 }, { t: w("g", "parte"), s: "hit", v: 1 }, { t: w("g", "cae"), s: "splash", v: 0.9 }],
    shake: [[w("g", "parte"), 0.6, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("g", "parte") - 0.1} t1={w("g", "agua") - 0.2} text="🩸 ¡SE PARTE EN DOS!" color={RED} />
        <Card t={t} t0={w("g", "agua") - 0.1} t1={D("g") + 0.2} text="☠️ AGUA CONTAMINADA" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => (t < w("h", "casa") - 0.2 ? <Huellas t={t} /> : t < w("h", "carol") - 0.2 ? <CasaVacia t={t} albums={false} /> : <Atasco t={t} />),
    fx: ({ t }) => (t > w("h", "flor") - 0.2 && t < w("h", "carol") - 0.2 ? <W><Rosa x={720} y={1420} s={1.6} k={kf(t, [w("h", "flor") - 0.2, w("h", "flor") + 0.2], [0, 1])} /></W> : null),
    chars: [
      C("daryl", "Daryl", 100, [{ t: 0.2, walk: 400, dur: 2 }, jump(w("h", "casa") - 0.2, 420), { t: w("h", "flor"), pose: "cower", dur: 1.4 }, { t: w("h", "flor"), expr: "joy" }, jump(w("h", "carol") - 0.2, 360), { t: w("h", "carol"), pose: "hold", dur: 2 }, { t: w("h", "leyenda"), talk: 4 }], { holding: (t) => (t > w("h", "carol") - 0.2 && t < w("h", "carol") + 2 ? <Rosa x={20} y={-20} s={0.6} /> : <Ballesta />) }),
      C("carol", "Carol", 700, [hide(0), showAt(w("h", "carol") - 0.2), { t: 0, expr: "sadness" }, { t: w("h", "lagrimas"), pose: "sad", dur: 99 }], { facing: -1, holding: (t) => (t > w("h", "carol") + 2 ? <Rosa x={20} y={-20} s={0.6} /> : null) }),
    ],
    sfx: [{ t: w("h", "flor"), s: "sparkle", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "rosa") - 0.2} t1={w("h", "carol") - 0.3} text="🤍 ROSA CHEROQUÍ" />
        <Card t={t} t0={w("h", "lagrimas") - 0.3} t1={D("h") + 0.2} text="😢 NACE DE LAS LÁGRIMAS DE LAS MADRES" color="#ffb0d0" size={60} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Farmacia t={t} />,
    chars: [
      C("glenn", "Glenn", 360, [{ t: w("i", "busca"), pose: "think", dur: 2 }, { t: w("i", "preservativos"), pose: "hold", dur: 2 }, { t: w("i", "preservativos"), expr: "surprise" }, { t: w("i", "helado"), expr: "surprise" }, { t: w("i", "si", 2), expr: "joy" }, { t: w("i", "si", 2), pose: "cheer", dur: 1.2 }], { holding: (t) => (t > w("i", "preservativos") && t < w("i", "helado") ? <g stroke={INK} strokeWidth={3}><rect x={0} y={-30} width={40} height={50} rx={6} fill="#e83a8a" /></g> : null) }),
      C("maggie", "Maggie", 700, [{ t: w("i", "pregunta"), talk: 3 }, { t: w("i", "pregunta"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "helado"), s: "pop", v: 0.6 }, { t: w("i", "si", 2), s: "sparkle", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "secreto") - 0.3} t1={w("i", "preservativos") - 0.2} text="🤫 UN ENCARGO SECRETO DE LORI" />
        <Card t={t} t0={w("i", "preservativos") - 0.1} t1={w("i", "helado") - 0.3} text={"😳 “¿QUERÉS ESTAR CONMIGO?”"} color="#ffb0d0" />
        <Card t={t} t0={w("i", "helado") - 0.2} t1={D("i") + 0.2} text={t > w("i", "si", 2) ? "💘 ¡SÍ!" : "🥶 GLENN SE CONGELA"} color="#ffb0d0" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => (t < w("j", "encierra") - 0.2 ? <Granja t={t} /> : <Bano t={t} />),
    chars: [
      C("glenn", "Glenn", 360, [{ t: w("j", "da"), pose: "point", dur: 1.2 }, hide(w("j", "encierra") - 0.2)], { holding: (t) => (t < w("j", "prueba") + 0.4 ? <Bolsa /> : null) }),
      C("lori", "Lori", 640, [{ t: w("j", "prueba"), pose: "hold", dur: 99 }, { t: w("j", "prueba"), expr: "surprise" }, jump(w("j", "encierra") - 0.2, 380), { t: w("j", "espera"), expr: "sadness" }], { facing: -1, holding: (t) => (t > w("j", "prueba") ? <g transform="scale(0.25) rotate(90)"><Prueba x={0} y={0} /></g> : null) }),
    ],
    sfx: [{ t: w("j", "encierra"), s: "knock", v: 0.6 }, { t: w("j", "espera"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => <Card t={t} t0={w("j", "prueba") - 0.2} t1={D("j") + 0.2} text="🧪 UNA PRUEBA DE EMBARAZO" />,
  },
  k: {
    bg: ({ t }) => <Bano t={t} />,
    fx: ({ t }) => <W><Prueba x={700} y={1180} s={1.1} lines={t < w("k", "rayas") - 0.3 ? 1 : 2} /></W>,
    chars: [C("lori", "Lori", 380, [{ t: 0, pose: "hold", dur: 99 }, { t: w("k", "embarazada"), expr: "surprise" }, { t: w("k", "mirandola"), expr: "sadness" }])],
    sfx: [{ t: w("k", "rayas"), s: "heartbeat", v: 1 }, { t: w("k", "rick"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "embarazada") - 0.2} t1={w("k", "pregunta") - 0.2} text="🤰 LORI ESTÁ EMBARAZADA" color="#ffb0d0" />
        <Card t={t} t0={w("k", "rick") - 0.2} t1={D("k") + 0.2} text={t > w("k", "shane") - 0.1 ? "🤠 ¿RICK… o SHANE? 🧢" : "🤠 ¿RICK…"} color={RED} />
      </>
    ),
  },
};

export const w2c4: HorrorDef = {
  id: "w2c4",
  audio: T.audio,
  scenes,
  hook: "El muerto del pozo se PARTIÓ en dos.",
  hookScene: "g",
  hookAt: w("g", "parte") + 0.6,
  hookSfx: "hit",
  question: "¿Lori le va a contar a Rick? 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T2 · CAP 4",
  dyn: true,
};
