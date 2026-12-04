import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Cuchillo, Herida, Pistola, Sangre, burst, fire } from "./weapons";
import { Auto, BusAdentro, CalleBar, CuartoGranja, EstacionBus, Granja, GraneroAdentro, Ruta } from "./sets3";
import { C, Card, RED, W, fall, hide, jump, lie, showAt } from "./s2c1";
import data from "../data/w2c10.audio.json";

const T = tools(data, "w2c10");
const { w, D } = T;

const Llave: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-6} width={70} height={12} fill="#9a9aa8" />
    <path d="M 70 -16 l 20 0 l 0 10 l -10 0 l 0 12 l 10 0 l 0 10 l -20 0 Z" fill="#9a9aa8" />
  </g>
);
const Soga: React.FC = () => <g stroke="#a88a50" strokeWidth={7} fill="none"><path d="M -14 -10 q 14 10 28 0 M -14 4 q 14 10 28 0" /></g>;
/** auto con gente adentro: el auto se dibuja encima (fx) para tapar las piernas */
const AutoEncima: React.FC<{ x: number; c?: string }> = ({ x, c = "#3a5a8a" }) => <W><Auto x={x} y={1850} c={c} s={2.4} /></W>;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <CalleBar t={t} walkers={1} truck={2000} /> : t < w("a", "encierran") - 0.2 ? <CuartoGranja t={t} /> : <GraneroAdentro t={t} />),
    chars: [
      C("randall", "Randall", 900, [{ t: 0, rot: 30, dur: 0.01 }, { t: 0, expr: "anger" }, hide(w("a", "ahora") - 0.2)], { y: 1200 }),
      C("randall", "Randall", 560, [hide(0), showAt(w("a", "ahora") - 0.2), lie(-90), { t: 0, expr: "sadness" }, { t: w("a", "cose"), expr: "anger" }, hide(w("a", "encierran") - 0.2)], { y: 1500 }),
      C("hershel", "Hershel", 320, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "cose"), pose: "hold", dur: 3 }, hide(w("a", "encierran") - 0.2)], { holding: () => <g stroke={INK} strokeWidth={3}><line x1={0} y1={0} x2={40} y2={-10} /></g> }),
      C("randall", "Randall", 560, [hide(0), showAt(w("a", "encierran") - 0.2), { t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640, holding: () => <Soga /> }),
      C("rick", "Rick", 900, [hide(0), showAt(w("a", "encierran") - 0.2), { t: w("a", "atadas"), walk: 820, dur: 0.6 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        {t < w("a", "ahora") - 0.2 ? <Sangre t={t} t0={0} x={900} y={1180} s={1.1} seed={4} /> : null}
        {t > w("a", "ahora") - 0.2 && t < w("a", "encierran") - 0.2 ? <Herida t={t} t0={w("a", "pierna") - 0.3} x={680} y={1480} s={1.1} /> : null}
      </>
    ),
    sfx: [{ t: w("a", "cose"), s: "scratch", v: 0.5 }, { t: w("a", "encierran"), s: "creak", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "cose") - 0.2} t1={w("a", "encierran") - 0.2} text="🪡 LE COSEN LA PIERNA" color={RED} />
        <Card t={t} t0={w("a", "encierran") - 0.2} t1={D("a") + 0.2} text="⛓️ ATADO EN EL GRANERO" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => (t < w("b", "maneja") - 0.2 ? <Granja t={t} /> : <Ruta t={t} speed={1} />),
    under: ({ t }) => (t < w("b", "maneja") - 0.2 ? <W><Auto x={850} y={1680} c="#3a5a8a" s={1.1} /></W> : null),
    chars: [
      C("rick", "Rick", 300, [{ t: 0.1, talk: 2.5 }, { t: 0.1, pose: "point", dur: 1.2 }, jump(w("b", "maneja") - 0.2, 470, 1880), { t: w("b", "ninguno"), expr: "focus" }]),
      C("randall", "Randall", 560, [{ t: 0, pose: "cower", dur: 99 }, { t: w("b", "suben"), walk: 820, dur: 0.8 }, hide(w("b", "suben") + 0.8)], { blind: true }),
      C("shaneb", "Shane", 100, [{ t: w("b", "suben") - 0.3, walk: 400, dur: 0.6 }, { t: w("b", "suben") + 0.1, pose: "hold", dur: 0.8 }, jump(w("b", "maneja") - 0.2, 300, 1880), { t: w("b", "ninguno"), expr: "anger" }], { holding: (t) => (t < w("b", "maneja") ? <Pistola /> : null) }),
    ],
    fx: ({ t }) => (t > w("b", "maneja") - 0.2 ? <AutoEncima x={400} /> : null),
    sfx: [{ t: w("b", "suben"), s: "knock", v: 0.6 }, { t: w("b", "maneja"), s: "engine", v: 0.7 }, { t: w("b", "camino"), s: "crickets", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "suben") - 0.2} text="🚫 LO VAN A ABANDONAR LEJOS" />
        <Card t={t} t0={w("b", "suben") - 0.2} t1={w("b", "ninguno") - 0.2} text="🙈 VENDADO" color={RED} />
        <Card t={t} t0={w("b", "ninguno") - 0.2} t1={D("b") + 0.2} text="🤐 NADIE HABLA" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <EstacionBus t={t} />,
    under: () => <W><Auto x={-120} y={1700} c="#3a5a8a" s={1.1} /></W>,
    chars: [
      C("rick", "Rick", 120, [{ t: w("c", "baja"), walk: 340, dur: 1 }, { t: w("c", "tira") - 0.2, pose: "point", dur: 0.6 }]),
      C("randall", "Randall", 100, [hide(0), showAt(w("c", "baja")), { t: w("c", "baja"), walk: 560, dur: 1 }, { t: w("c", "baja") + 1.1, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }], { blind: true, holding: () => <Soga /> }),
    ],
    fx: ({ t }) => (t > w("c", "tira") ? <W><g transform={`translate(${kf(t, [w("c", "tira"), w("c", "tira") + 0.5], [380, 470])} ${kf(t, [w("c", "tira"), w("c", "tira") + 0.5], [1300, 1600])}) rotate(${kf(t, [w("c", "tira"), w("c", "tira") + 0.5], [0, 400])})`}><Cuchillo /></g></W> : null),
    sfx: [{ t: 0.2, s: "engine", v: 0.5 }, { t: w("c", "tira") + 0.5, s: "clank", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "tira") - 0.3} text="🚓 ESTACIÓN ABANDONADA" />
        <Card t={t} t0={w("c", "tira") - 0.2} t1={D("c") + 0.2} text="🔪 LE DEJA UN CUCHILLO" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <EstacionBus t={t} />,
    chars: [
      C("randall", "Randall", 560, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }, { t: w("d", "grita"), talk: 3 }], { blind: true, holding: () => <Soga /> }),
      C("rick", "Rick", 340, [{ t: w("d", "maggie"), expr: "surprise" }]),
      C("shaneb", "Shane", -100, [{ t: w("d", "shane") - 0.4, walk: 160, dur: 0.6 }, { t: w("d", "saca"), pose: "hold", dur: 99 }, { t: w("d", "saca"), expr: "anger" }, { t: w("d", "sabe"), talk: 3 }], { holding: (t) => (t > w("d", "saca") - 0.1 ? <Pistola /> : null) }),
    ],
    sfx: [{ t: w("d", "saca"), s: "clank", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "grita") - 0.1} t1={w("d", "shane") - 0.2} text={"😱 “¡CONOZCO A MAGGIE!”"} color={RED} />
        <Card t={t} t0={w("d", "sabe") - 0.2} t1={D("d") + 0.2} text="📍 SABE DÓNDE ESTÁ LA GRANJA" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <EstacionBus t={t} />,
    chars: [
      C("rick", "Rick", 340, [{ t: 0.1, walk: 360, dur: 0.4 }, { t: 0.2, pose: "armsUp", dur: 0.8 }, { t: w("e", "pelea"), walk: 260, dur: 0.3, run: true }, { t: w("e", "piso"), rot: -90, dur: 0.3 }, { t: w("e", "revuelcan"), move: { x: 200 }, dur: 0.3 }, { t: w("e", "revuelcan") + 0.2, rot: 90, dur: 0.2 }, { t: w("e", "rick", 1) + 0.05, rot: 0, dur: 0.3 }, { t: w("e", "rick", 1) + 0.05, move: { x: 330 }, dur: 0.3 }, { t: w("e", "golpe") - 0.3, pose: "point", dur: 0.4 }, { t: 0, expr: "anger" }]),
      C("shaneb", "Shane", 160, [{ t: 0, pose: "hold", dur: 99 }, { t: w("e", "apunta"), expr: "anger" }, { t: w("e", "pelea"), pose: "angry", dur: 99 }, { t: w("e", "piso"), rot: 90, dur: 0.3 }, { t: w("e", "revuelcan"), move: { x: 120 }, dur: 0.3 }, { t: w("e", "revuelcan") + 0.2, rot: -90, dur: 0.2 }, { t: w("e", "rick", 1) + 0.05, rot: 0, dur: 0.3 }, { t: w("e", "golpe"), move: { x: 40 }, dur: 0.25 }, { t: w("e", "golpe"), rot: -20, dur: 0.25 }, { t: w("e", "golpe"), expr: "surprise" }], { holding: (t) => (t < w("e", "pelea") ? <Pistola /> : null) }),
    ],
    fx: ({ t }) => <Sangre t={t} t0={w("e", "nariz") + 0.1} x={60} y={1300} s={0.9} seed={5} />,
    sfx: [...burst(w("e", "pinas"), 4, 0.35).map((t) => ({ t, s: "hit" as const, v: 0.9 })), { t: w("e", "golpe"), s: "hit", v: 1 }],
    shake: [[w("e", "pelea"), 0.5, 0.3], [w("e", "golpe"), 0.9, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("e", "apunta") - 0.2} t1={w("e", "piso") - 0.2} text="🔫 SHANE LE APUNTA A RICK" color={RED} />
        <Card t={t} t0={w("e", "piso") - 0.2} t1={w("e", "nariz") - 0.2} text="👊 ¡PELEA!" color={RED} size={100} />
        <Card t={t} t0={w("e", "nariz") - 0.2} t1={D("e") + 0.2} text="🩸 NARIZ ROTA" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <EstacionBus t={t} glass={t > w("f", "rompe") ? 1 : 0} />,
    chars: [
      C("shaneb", "Shane", 100, [{ t: 0, rot: 0 }, { t: w("f", "agarra"), pose: "hold", dur: 1 }, { t: w("f", "tira") - 0.2, pose: "point", dur: 0.5 }, { t: 0, expr: "anger" }], { bleed: true, holding: (t) => (t < w("f", "tira") ? <Llave /> : null) }),
      C("rick", "Rick", 460, [{ t: w("f", "esquiva") - 0.2, pose: "cower", dur: 1 }, { t: w("f", "esquiva") - 0.2, move: { y: 1660 }, dur: 0.2 }, { t: w("f", "esquiva") + 0.8, move: { y: 1600 }, dur: 0.3 }], { facing: -1 }),
    ],
    fx: ({ t }) => {
      const t0 = w("f", "tira");
      const t1 = w("f", "rompe") - 0.05;
      return (
        <W>
          {t > t0 && t < t1 ? <g transform={`translate(${kf(t, [t0, t1], [200, 790])} ${kf(t, [t0, t1], [1300, 1060])}) rotate(${(t - t0) * 900})`}><Llave /></g> : null}
          {burst(w("f", "rompe"), 10, 0.03).map((s, i) => (t > s ? <path key={i} d={`M ${790 + ((t - s) * (i % 2 ? 160 : -160)) + i * 8} ${1060 + (t - s) * 300 + ((t - s) ** 2) * 600} l 16 -10 l 6 18 Z`} fill="#c8e0f0" stroke={INK} strokeWidth={2} opacity={Math.max(0, 1 - (t - s) * 0.7)} /> : null))}
        </W>
      );
    },
    sfx: [{ t: w("f", "tira"), s: "whoosh", v: 0.9 }, { t: w("f", "rompe"), s: "crash", v: 1 }],
    shake: [[w("f", "rompe"), 0.6, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "agarra") - 0.2} t1={w("f", "esquiva") - 0.2} text="🔧 LE TIRA UNA LLAVE INGLESA" color={RED} />
        <Card t={t} t0={w("f", "rompe") - 0.2} t1={D("f") + 0.2} text="💥 ROMPE EL VIDRIO DEL BUS" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <EstacionBus t={t} glass={1} door={1} walkers={kf(t, [w("g", "salen"), D("g")], [0, 1])} />,
    chars: [
      C("zombi1", "", 760, [{ t: 0, show: false }, showAt(w("g", "salen")), { t: w("g", "salen"), move: { y: 1600 }, dur: 0.5 }, { t: w("g", "salen") + 0.5, walk: 600, dur: 3 }], { y: 1300, facing: -1 }),
      C("zombi2", "", 340, [{ t: 0, show: false }, showAt(w("g", "edificio")), { t: w("g", "edificio"), walk: 420, dur: 3 }], { y: 1300 }),
      C("zombi3", "", 900, [{ t: 0, show: false }, showAt(w("g", "detras")), { t: w("g", "detras"), walk: 760, dur: 3 }], { facing: -1 }),
      C("zombi4", "", 200, [{ t: 0, show: false }, showAt(w("g", "podrida") - 0.2), { t: w("g", "podrida"), walk: 280, dur: 3 }]),
      C("zombi5", "", 1050, [{ t: 0, show: false }, showAt(w("g", "bocas") - 0.2), { t: w("g", "bocas"), walk: 960, dur: 3 }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "despierta"), s: "roar", v: 0.6 }, { t: w("g", "salen"), s: "roar", v: 0.9 }, { t: w("g", "bocas"), s: "roar", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("g", "podrida") - 0.2} text="🧟 EL RUIDO LOS DESPIERTA" color={RED} />
        <Card t={t} t0={w("g", "podrida") - 0.2} t1={D("g") + 0.2} text="🧟🧟🧟 SALEN DE TODOS LADOS" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => (t < w("h", "encierra") - 0.2 ? <EstacionBus t={t} glass={1} door={1} walkers={1} /> : <BusAdentro t={t} hands={kf(t, [w("h", "encierra"), w("h", "encierra") + 1], [0, 1])} />),
    chars: [
      C("shaneb", "Shane", 300, [lie(90), { t: 0, expr: "sleep" }, { t: w("h", "empuja"), expr: "anger" }, { t: w("h", "dispara") - 0.3, rot: 0, dur: 0.3 }, { t: w("h", "dispara") - 0.3, pose: "hold", dur: 0.8 }, { t: w("h", "corre"), walk: 600, dur: 0.8, run: true }, jump(w("h", "encierra") - 0.2, 540), { t: w("h", "encierra"), pose: "cower", dur: 99 }, { t: w("h", "encierra"), expr: "surprise" }], { bleed: true, holding: (t) => (t > w("h", "dispara") - 0.3 && t < w("h", "encierra") ? <Pistola k={fire(t, [w("h", "dispara")])} /> : null) }),
      C("zombi3", "", 700, [{ t: w("h", "encima") - 0.4, move: { x: 340, y: 1520 }, dur: 0.4 }, { t: w("h", "encima") - 0.4, rot: 70, dur: 0.4 }, { t: w("h", "empuja"), move: { x: 520, y: 1600 }, dur: 0.3 }, { t: w("h", "empuja"), rot: 0, dur: 0.3 }, fall(w("h", "dispara") + 0.05, -90), hide(w("h", "encierra") - 0.2)], { facing: -1 }),
    ],
    fx: ({ t }) => (t < w("h", "encierra") - 0.2 ? <Sangre t={t} t0={w("h", "dispara") + 0.05} x={520} y={1320} s={1} seed={6} /> : null),
    sfx: [{ t: w("h", "encima"), s: "roar", v: 1 }, { t: w("h", "empuja"), s: "hit", v: 0.8 }, { t: w("h", "dispara"), s: "shot", v: 1 }, { t: w("h", "encierra"), s: "clank", v: 0.9 }, { t: w("h", "encierra") + 0.4, s: "knock", v: 0.8 }],
    shake: [[w("h", "encima"), 0.5, 0.3], [w("h", "dispara"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("h", "encima") - 0.2} text="😵 SHANE, ATURDIDO" />
        <Card t={t} t0={w("h", "dispara") - 0.2} t1={w("h", "encierra") - 0.2} text="🔫 ¡EN LA CABEZA!" color={RED} />
        <Card t={t} t0={w("h", "encierra") - 0.2} t1={D("h") + 0.2} text="🚌 ENCERRADO EN UN BUS" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <EstacionBus t={t} glass={1} door={1} walkers={1} />,
    chars: [
      C("rick", "Rick", 540, [{ t: 0, expr: "surprise" }, { t: 0.2, look: -1 }, { t: 1, look: 1 }, { t: w("i", "salta") + 0.2, rot: -50, dur: 0.3 }, { t: w("i", "clava") - 0.2, pose: "point", dur: 0.4 }, { t: w("i", "clava") + 0.3, rot: 0, dur: 0.3 }, { t: w("i", "saca"), pose: "hold", dur: 99 }, { t: w("i", "clava"), expr: "anger" }], { holding: (t) => (t < w("i", "saca") ? <Cuchillo /> : <Pistola />) }),
      C("zombi1", "", 900, [{ t: w("i", "salta") - 0.2, move: { x: 600, y: 1500 }, dur: 0.4 }, { t: w("i", "salta"), rot: -60, dur: 0.4 }, fall(w("i", "clava") + 0.1, 90), { t: w("i", "clava") + 0.1, move: { x: 780, y: 1600 }, dur: 0.4 }], { facing: -1, label: "" }),
    ],
    fx: ({ t }) => (
      <>
        <W>{t < w("i", "clava") + 0.1 ? <g transform={`translate(${kf(t, [w("i", "salta") - 0.2, w("i", "salta") + 0.2], [900, 600])} ${kf(t, [w("i", "salta") - 0.2, w("i", "salta") + 0.2], [1290, 1190])})`}><path d="M -40 0 L 40 0 L 30 -30 L -30 -30 Z" fill="#2a3a5a" stroke={INK} strokeWidth={4} /><rect x={-50} y={-4} width={100} height={10} fill="#1a2a4a" stroke={INK} strokeWidth={3} /></g> : null}</W>
        <Sangre t={t} t0={w("i", "clava")} x={640} y={1300} s={1.1} seed={8} />
      </>
    ),
    sfx: [{ t: w("i", "salta"), s: "roar", v: 1 }, { t: w("i", "clava"), s: "hit", v: 1 }, { t: w("i", "saca"), s: "clank", v: 0.7 }],
    shake: [[w("i", "salta"), 0.6, 0.3], [w("i", "clava"), 0.7, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("i", "policia") - 0.2} text="🧟🧟 RICK, RODEADO" color={RED} />
        <Card t={t} t0={w("i", "policia") - 0.2} t1={w("i", "saca") - 0.2} text="👮 UN POLICÍA MUERTO" color={RED} />
        <Card t={t} t0={w("i", "saca") - 0.2} t1={D("i") + 0.2} text="🔫 LE SACA LA PISTOLA" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <EstacionBus t={t} glass={1} door={1} walkers={1} />,
    chars: [
      C("randall", "Randall", 300, [lie(90), { t: 0, expr: "surprise" }, { t: w("j", "arrastra"), move: { x: 420 }, dur: 1.5 }, { t: w("j", "corta") + 0.5, rot: 0, dur: 0.4 }, { t: w("j", "patea") - 0.2, pose: "point", dur: 0.4 }, { t: w("j", "escapar"), walk: -200, dur: 1.2, run: true }], { blind: false, holding: (t) => (t > w("j", "agarra") ? <Cuchillo /> : <Soga />) }),
      C("zombi2", "", 900, [{ t: w("j", "muerto"), walk: 560, dur: 1.4 }, fall(w("j", "patea"), 90), { t: w("j", "patea"), move: { x: 700 }, dur: 0.4 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <W>
        {t < w("j", "agarra") ? <g transform="translate(470 1600) rotate(20)"><Cuchillo /></g> : null}
        {t > w("j", "corta") ? [0, 1, 2].map((i) => <path key={i} d={`M ${420 + i * 20} ${1540 + (t - w("j", "corta")) * 200} q 10 10 20 0`} stroke="#a88a50" strokeWidth={7} fill="none" opacity={Math.max(0, 1 - (t - w("j", "corta")))} />) : null}
      </W>
    ),
    sfx: [{ t: w("j", "corta"), s: "scratch", v: 0.9 }, { t: w("j", "muerto"), s: "roar", v: 0.7 }, { t: w("j", "patea"), s: "hit", v: 1 }],
    shake: [[w("j", "patea"), 0.5, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("j", "corta") - 0.2} text="🐛 RANDALL SE ARRASTRA" />
        <Card t={t} t0={w("j", "corta") - 0.2} t1={w("j", "patea") - 0.2} text="✂️ SE CORTA LAS SOGAS" />
        <Card t={t} t0={w("j", "patea") - 0.2} t1={D("j") + 0.2} text="🦶 ¡PATADA!" color={RED} size={100} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => (t < w("k", "afuera") - 0.2 ? <BusAdentro t={t} hands={1} broken={1} /> : <EstacionBus t={t} glass={1} door={1} walkers={1} />),
    under: ({ t }) => (t > w("k", "afuera") - 0.2 ? <W><Auto x={kf(t, [w("k", "afuera"), w("k", "salta")], [-500, 800])} y={1700} c="#3a5a8a" s={1.4} /></W> : null),
    chars: [
      C("shaneb", "Shane", 540, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "anger" }, jump(w("k", "afuera") - 0.2, 800, 1100), { t: w("k", "afuera") - 0.2, pose: "armsUp", dur: 99 }, { t: w("k", "salta"), move: { x: 800, y: 1560 }, dur: 0.5 }, hide(w("k", "asiento") + 0.3)], { bleed: true, holding: (t) => (t < w("k", "afuera") ? <Pistola k={fire(t, burst(0.2, 4, 0.5))} /> : null) }),
      C("rick", "Rick", 0, [hide(0), showAt(w("k", "afuera")), { t: w("k", "afuera"), move: { x: 800 }, dur: w("k", "salta") - w("k", "afuera") }, hide(w("k", "salta") + 0.2)], { y: 1560 }),
      C("randall", "Randall", -200, [hide(0), showAt(w("k", "randall") - 0.2), { t: w("k", "randall"), walk: 500, dur: 1.4, run: true }, { t: w("k", "ruega"), pose: "armsUp", dur: 2 }, { t: w("k", "ruega"), talk: 2 }, { t: 0, expr: "surprise" }]),
    ],
    fx: ({ t }) => <W>{burst(w("k", "salta"), 10, 0.03).map((s, i) => (t > s ? <path key={i} d={`M ${790 + (t - s) * (i % 2 ? 160 : -160) + i * 8} ${1060 + (t - s) * 300 + (t - s) ** 2 * 600} l 16 -10 l 6 18 Z`} fill="#c8e0f0" stroke={INK} strokeWidth={2} opacity={Math.max(0, 1 - (t - s) * 0.7)} /> : null))}</W>,
    sfx: [...burst(0.2, 4, 0.5).map((t) => ({ t, s: "shot" as const, v: 0.8 })), { t: w("k", "afuera"), s: "engine", v: 0.9 }, { t: w("k", "salta"), s: "crash", v: 1 }],
    shake: [[w("k", "salta"), 0.6, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "salta") - 0.2} t1={w("k", "randall") - 0.2} text="💥 ¡SALTA POR LA VENTANA!" color={RED} />
        <Card t={t} t0={w("k", "ruega") - 0.2} t1={D("k") + 0.2} text={"🙏 “¡NO ME DEJEN!”"} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => (t < w("l", "shane") - 0.2 ? <EstacionBus t={t} glass={1} door={1} walkers={1} /> : <Ruta t={t} speed={1} />),
    under: ({ t }) => (t < w("l", "shane") - 0.2 ? <W><Auto x={900} y={1700} c="#3a5a8a" s={1.4} /></W> : null),
    chars: [
      C("rick", "Rick", 680, [{ t: 0, expr: "focus" }, { t: w("l", "sube"), pose: "point", dur: 0.8 }, jump(w("l", "shane") - 0.2, 470, 1880)], { facing: -1 }),
      C("randall", "Randall", 420, [{ t: 0, pose: "armsUp", dur: 0.6 }, { t: 0, expr: "surprise" }, hide(w("l", "sube") - 0.05)]),
      C("randall", "Randall", 420, [hide(0), showAt(w("l", "sube")), { t: w("l", "sube"), walk: 900, dur: 0.9 }, hide(w("l", "sube") + 0.9)], { blind: true }),
      C("shaneb", "Shane", 300, [hide(0), showAt(w("l", "shane") - 0.2), { t: 0, expr: "sadness" }, { t: w("l", "creer"), look: 1 }], { y: 1880, bleed: true }),
    ],
    fx: ({ t }) => (t > w("l", "shane") - 0.2 ? <AutoEncima x={400} /> : null),
    sfx: [{ t: w("l", "sube"), s: "knock", v: 0.6 }, { t: w("l", "shane"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("l", "sube") - 0.2} t1={w("l", "shane") - 0.2} text="🙈 VUELVE A LA GRANJA, VENDADO" />
        <Card t={t} t0={w("l", "creer") - 0.3} t1={D("l") + 0.2} text="😶 RICK VOLVIÓ POR ÉL" color={RED} />
      </>
    ),
  },
};

export const w2c10: HorrorDef = {
  id: "w2c10",
  audio: T.audio,
  scenes,
  hook: "Rick y Shane se pelearon a MUERTE… rodeados de zombis.",
  hookScene: "e",
  hookAt: w("e", "golpe") + 0.5,
  hookSfx: "hit",
  question: "¿Rick debió dejar a Shane en el bus? 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T2 · CAP 10",
  dyn: true,
};
