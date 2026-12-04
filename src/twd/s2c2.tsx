import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Reloj } from "../parte1/kit";
import { Bate, Bolsa, Escopeta, Herida, Rifle, Sangre, fire } from "./weapons";
import { Caballo } from "./sets";
import { Bosque } from "./sets2";
import { Atasco, Auto, Bengala, CamionMedico, Ciervo, Claro, CuartoGranja, Escuela, Gimnasio, Granja } from "./sets3";
import { C, Card, Moto, RED, W, fall, hide, jump, lie, showAt } from "./s2c1";
import data from "../data/w2c2.audio.json";

const T = tools(data, "w2c2");
const { w, D } = T;

const Pinza: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <path d="M 0 0 L 50 -6 M 0 0 L 50 6" stroke="#c8c8d0" strokeWidth={6} />
    <circle cx={0} cy={0} r={6} fill="#8a8a96" />
  </g>
);
/** Carl en la cama (acostado sobre el colchón). */
const carlBed = (acts: Parameters<typeof C>[3] = []) => C("carl", "Carl", 430, [lie(-90), { t: 0, expr: "sleep" }, ...acts], { y: 1300 });

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Claro t={t} />,
    under: ({ t }) => <W><Ciervo x={660} y={1600} t={t} down={1} /></W>,
    chars: [
      C("zombi1", "", 760, [], { ghost: true }),
      C("carl", "Carl", 400, [lie(-90), { t: 0, expr: "sleep" }]),
      C("rick", "Rick", 220, [{ t: 0, pose: "cower" }, { t: 0, expr: "sadness" }, { t: w("a", "otis"), look: 1 }]),
      C("otis", "Otis", 1300, [{ t: w("a", "bosque") - 0.2, walk: 900, dur: 1.6 }, { t: w("a", "rifle"), pose: "hold", dur: 1.5 }, { t: w("a", "nene"), expr: "sadness" }, { t: w("a", "nene"), pose: "sad" }], { facing: -1, holding: (t) => <Rifle k={0} /> }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={0} x={300} y={1580} s={1.4} seed={9} /><Herida t={t} t0={0} x={290} y={1585} s={1.4} /></>,
    sfx: [{ t: 0.1, s: "heartbeat", v: 0.7 }, { t: w("a", "bosque"), s: "step", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "bosque") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "otis") - 0.2} t1={w("a", "disparado") - 0.2} text="🎯 OTIS, EL CAZADOR" />
        <Card t={t} t0={w("a", "disparado") - 0.1} t1={D("a") + 0.2} text="🦌 + 👦 = 💥" color={RED} size={90} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("otis", "Otis", 300, [{ t: 0, talk: 3 }, { t: 0, pose: "point", dur: 2.4 }, { t: w("b", "corre"), walk: -500, dur: 3, run: true }], { facing: -1 }),
      C("rick", "Rick", 700, [{ t: w("b", "levanta"), pose: "hold", dur: 99 }, { t: w("b", "corre"), walk: -100, dur: 2.6, run: true }, { t: w("b", "corre") + 2.6, walk: 260, dur: 0.01 }, { t: w("b", "shane") + 0.2, walk: -500, dur: 2, run: true }], { facing: -1 }),
      C("carl", "Carl", 820, [{ t: 0, rot: -90, dur: 0.01 }, { t: 0, expr: "sleep" }, { t: 0, move: { y: 1500 }, dur: 0.01 }, { t: w("b", "levanta"), move: { x: 680, y: 1330 }, dur: 0.4 }, { t: w("b", "corre"), move: { x: -120 }, dur: 2.6 }, { t: w("b", "corre") + 2.6, move: { x: 240 }, dur: 0.01 }, { t: w("b", "shane") + 0.2, move: { x: -520 }, dur: 2 }], { s: 0.9 }),
      C("shane", "Shane", 1300, [{ t: w("b", "shane") - 0.2, walk: -400, dur: 2.8, run: true }], { facing: -1 }),
    ],
    fx: ({ t }) => <Herida t={t} t0={0} x={kf(t, [w("b", "levanta"), w("b", "levanta") + 0.4, w("b", "corre"), w("b", "corre") + 2.6], [800, 680, 680, -120])} y={kf(t, [w("b", "levanta"), w("b", "levanta") + 0.4], [1490, 1320])} until={w("b", "corre") + 2.5} />,
    sfx: [{ t: w("b", "corre"), s: "step", v: 0.6 }, { t: w("b", "corre") + 0.4, s: "step", v: 0.6 }, { t: w("b", "corre") + 0.8, s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🏥 “¡HAY UN MÉDICO CERCA!”" color="#7dff9a" />
        <Card t={t} t0={w("b", "empapada") - 0.3} t1={D("b") + 0.2} text="🩸 REMERA EMPAPADA" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("hershel", "Hershel", 0, [{ t: w("c", "hershel"), pose: "wave", dur: 1 }, { t: w("c", "pasen") - 0.5, talk: 1.8 }, { t: w("c", "pasen"), pose: "point", dur: 1 }], { y: 1420 }),
      C("maggie", "Maggie", -180, [{ t: w("c", "familia"), expr: "surprise" }], { y: 1420 }),
      C("patricia", "Patricia", 180, [{ t: w("c", "familia"), expr: "surprise" }], { y: 1420 }),
      C("rick", "Rick", 1300, [{ t: 0.2, walk: 600, dur: 2.4, run: true }, { t: 0.2, pose: "hold", dur: 99 }, { t: w("c", "veterinario"), expr: "surprise" }], { facing: -1 }),
      C("carl", "Carl", 1420, [lie(-90), { t: 0, expr: "sleep" }, { t: 0, move: { y: 1330 }, dur: 0.01 }, { t: 0.2, move: { x: 720 }, dur: 2.4 }], { s: 0.9 }),
    ],
    sfx: [{ t: 0.2, s: "step", v: 0.6 }, { t: w("c", "detalle"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "granja") - 0.2} t1={w("c", "porche") - 0.2} text="🏡 LA GRANJA" />
        <Card t={t} t0={w("c", "veterinario") - 0.2} t1={D("c") + 0.2} text="🐄 ¡ES VETERINARIO!" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CuartoGranja t={t} />,
    chars: [
      carlBed([{ t: w("d", "grita"), expr: "anger" }, { t: w("d", "grita") + 1.6, expr: "sleep" }]),
      C("hershel", "Hershel", 880, [{ t: w("d", "abre") - 0.3, walk: 700, dur: 0.6 }, { t: w("d", "abre"), pose: "point", dur: 1.4 }, { t: w("d", "pinza"), pose: "point", dur: 2 }, { t: w("d", "pinza") + 0.6, pose: "armsUp", dur: 0.4 }], { facing: -1, holding: (t) => (t > w("d", "abre") - 0.3 ? <Pinza /> : null) }),
    ],
    fx: ({ t }) => (
      <>
        <Herida t={t} t0={w("d", "abre")} x={440} y={1300} s={1.3} />
        <Sangre t={t} t0={w("d", "grita") + 0.1} x={470} y={1320} s={1.3} seed={3} />
        <Sangre t={t} t0={w("d", "sabana")} x={300} y={1340} s={1.1} seed={6} />
      </>
    ),
    sfx: [{ t: w("d", "pinza"), s: "clank", v: 0.5 }, { t: w("d", "grita"), s: "roar", v: 0.3 }],
    shake: [[w("d", "grita"), 0.4, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "seis") - 0.2} t1={w("d", "primero") - 0.2} text={"🔩🔩🔩🔩🔩🔩\n6 PEDAZOS DE BALA"} color={RED} />
        <Card t={t} t0={w("d", "primero") - 0.1} t1={D("d") + 0.2} text={t > w("d", "grita") ? "😫 1 DE 6…" : "🔩 SACA EL PRIMERO"} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CuartoGranja t={t} tube={kf(t, [w("e", "manguera") - 0.2, w("e", "manguera") + 0.4], [0, 1])} />,
    chars: [
      carlBed(),
      C("rick", "Rick", 940, [{ t: 0, expr: "sadness" }, { t: w("e", "tipo"), pose: "point", dur: 1.4 }, { t: w("e", "tanto"), rot: -8, dur: 0.3 }, { t: w("e", "tanto") + 0.3, rot: 8, dur: 0.3 }, { t: w("e", "marea"), expr: "sleep" }, fall(w("e", "cae"), 90, 0.5)], { facing: -1 }),
    ],
    fx: ({ t }) => <Sangre t={t} t0={w("e", "brazo")} x={920} y={1440} s={0.6} seed={2} until={w("e", "desmayado") - 0.2} />,
    sfx: [{ t: w("e", "marea"), s: "heartbeat", v: 0.7 }, { t: w("e", "desmayado"), s: "hit", v: 0.8 }],
    shake: [[w("e", "desmayado") + 0.2, 0.5, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("e", "tipo") - 0.2} t1={w("e", "marea") - 0.2} text="🩸 RICK LE DA SU SANGRE" color={RED} />
        <Card t={t} t0={w("e", "desmayado") - 0.3} t1={D("e") + 0.2} text="😵 ¡SE DESMAYA!" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Atasco t={t} />,
    under: ({ t }) => (t > w("f", "caballo") - 0.3 ? <W><g transform="scale(-1 1) translate(-1080 0)"><Caballo x={1080 - kf(t, [w("f", "caballo") - 0.3, w("f", "llega")], [1500, 760])} y={1640} t={t} run={t < w("f", "llega")} /></g></W> : null),
    chars: [
      C("lori", "Lori", 360, [{ t: w("f", "muerto"), expr: "surprise" }, fall(w("f", "encima"), -90), { t: w("f", "golpea") + 0.6, rot: 0, dur: 0.5 }]),
      C("zombi2", "", 760, [hide(0), showAt(w("f", "muerto")), { t: w("f", "muerto"), walk: 440, dur: 0.6, run: true }, { t: w("f", "encima"), rot: -70, dur: 0.4 }, { t: w("f", "golpea") + 0.05, rot: 90, dur: 0.4 }, { t: w("f", "golpea") + 0.05, move: { x: 160 }, dur: 0.4 }], { facing: -1 }),
      C("maggie", "Maggie", 1500, [hide(0), showAt(w("f", "maggie")), { t: w("f", "caballo") - 0.3, move: { x: 800 }, dur: w("f", "llega") - w("f", "caballo") + 0.3 }, { t: 0, pose: "ride" }, { t: w("f", "golpea") - 0.3, pose: "armsUp", dur: 0.3 }, { t: w("f", "golpea"), pose: "point", dur: 0.6 }], { facing: -1, y: 1530, holding: () => <Bate /> }),
    ],
    fx: ({ t }) => <Sangre t={t} t0={w("f", "golpea") + 0.05} x={420} y={1440} s={1} seed={4} />,
    sfx: [{ t: w("f", "caballo"), s: "step", v: 0.7 }, { t: w("f", "muerto"), s: "roar", v: 0.6 }, { t: w("f", "golpea"), s: "hit", v: 1 }],
    shake: [[w("f", "golpea"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "maggie") - 0.2} t1={w("f", "muerto") - 0.2} text="🐴 MAGGIE" />
        <Card t={t} t0={w("f", "golpea") - 0.1} t1={D("f") + 0.2} text="🏏 ¡BATAZO EN LA CABEZA!" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => (t < w("g", "ve") - 0.2 ? <Bosque t={t} /> : <CuartoGranja t={t} />),
    under: ({ t }) => (t < w("g", "ve") - 0.2 ? <W><g transform="scale(-1 1) translate(-1080 0)"><Caballo x={1080 - kf(t, [0, w("g", "ve") - 0.2], [1400, -200])} y={1640} t={t} run /></g></W> : null),
    chars: [
      C("maggie", "Maggie", 1440, [{ t: 0, pose: "ride" }, { t: 0, move: { x: -160 }, dur: w("g", "ve") - 0.2 }, hide(w("g", "ve") - 0.2)], { facing: -1, y: 1470 }),
      C("lori", "Lori", 1560, [{ t: 0, pose: "ride" }, { t: 0, move: { x: -40 }, dur: w("g", "ve") - 0.2 }, jump(w("g", "ve") - 0.2, 760, 1600), { t: w("g", "ve") - 0.2, pose: "stand" }, { t: w("g", "inconsciente"), expr: "sadness" }, { t: w("g", "rompe"), pose: "cower", dur: 99 }], { facing: -1, y: 1470 }),
      carlBed([hide(0), showAt(w("g", "ve") - 0.2)]),
    ],
    fx: ({ t }) => (t > w("g", "vendas") - 0.2 ? <W><rect x={380} y={1280} width={130} height={40} rx={10} fill="#f4f4f0" stroke={INK} strokeWidth={4} /><rect x={420} y={1286} width={40} height={26} fill="#c3121e" /></W> : null),
    sfx: [{ t: 0, s: "step", v: 0.6 }, { t: w("g", "rompe"), s: "heartbeat", v: 0.5 }],
    overlay: ({ t }) => <Card t={t} t0={w("g", "vendas") - 0.2} t1={D("g") + 0.2} text="😢 LORI SE QUIEBRA" />,
  },
  h: {
    bg: ({ t }) => <CuartoGranja t={t} />,
    chars: [
      carlBed([
        { t: w("h", "despierta"), expr: "joy" }, { t: w("h", "cuenta"), talk: 3 },
        ...[0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.05, 1.2, 1.35, 1.5, 1.65, 1.8, 1.95, 2.1].map((d, i) => ({ t: w("h", "convulsionar") + d, rot: i % 2 ? -78 : -100, dur: 0.14 })),
        { t: w("h", "convulsionar"), expr: "surprise" }, { t: w("h", "sujetar"), rot: -90, dur: 0.3 }, { t: w("h", "sujetar"), expr: "sleep" },
      ]),
      C("lori", "Lori", 760, [{ t: w("h", "sonrie"), expr: "joy" }, { t: w("h", "convulsionar"), expr: "surprise" }, { t: w("h", "convulsionar"), pose: "armsUp", dur: 2 }], { facing: -1 }),
      C("hershel", "Hershel", 1200, [{ t: w("h", "blanco") - 0.4, walk: 620, dur: 0.6, run: true }, { t: w("h", "sujetar"), pose: "hold", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "convulsionar"), s: "heartbeat", v: 1 }, { t: w("h", "convulsionar") + 0.8, s: "heartbeat", v: 1 }],
    shake: [[w("h", "convulsionar"), 0.6, 2.2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "ciervo") - 0.4} t1={w("h", "golpe") - 0.1} text="🦌💭 “¡ERA HERMOSO!”" color="#7dff9a" />
        <Card t={t} t0={w("h", "convulsionar") - 0.1} t1={D("h") + 0.2} text="⚠️ ¡CONVULSIONA!" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => (t < w("i", "escuela") - 0.2 ? <CuartoGranja t={t} /> : <Escuela t={t} k={kf(t, [w("i", "tomada") - 0.3, w("i", "tomada") + 0.6], [0.2, 1])} />),
    chars: [
      C("hershel", "Hershel", 700, [{ t: 0.1, talk: 5 }, { t: w("i", "respirador"), pose: "point", dur: 1.4 }, hide(w("i", "escuela") - 0.2)], { facing: -1 }),
      C("rick", "Rick", 300, [{ t: 0, expr: "sadness" }, hide(w("i", "escuela") - 0.2)]),
      C("zombi1", "", 300, [hide(0), showAt(w("i", "muertos")), { t: w("i", "muertos"), walk: 500, dur: 3 }], { facing: 1 }),
      C("zombi3", "", 800, [hide(0), showAt(w("i", "muertos")), { t: w("i", "muertos"), walk: 640, dur: 3 }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "escuela"), s: "wind", v: 0.5 }, { t: w("i", "muertos"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "respirador") - 0.2} t1={w("i", "escuela") - 0.3} text={"🫁 RESPIRADOR\n🔪 HERRAMIENTAS DE CIRUGÍA"} />
        <Card t={t} t0={w("i", "tomada") - 0.2} t1={D("i") + 0.2} text="🏫 TOMADA POR LOS MUERTOS" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Granja t={t} night />,
    under: ({ t }) => <W><Auto x={kf(t, [w("j", "salen"), w("j", "salen") + 2], [900, 1700])} y={1680} c="#6a6a72" s={1.2} /></W>,
    chars: [
      C("shane", "Shane", 260, [{ t: w("j", "ofrece"), pose: "pointUp", dur: 1 }, { t: w("j", "cargan"), pose: "hold", dur: 2 }, { t: w("j", "salen") - 0.5, walk: 820, dur: 0.5 }, hide(w("j", "salen"))], { holding: (t) => <Escopeta k={0} /> }),
      C("otis", "Otis", 520, [{ t: w("j", "culpable"), expr: "sadness" }, { t: w("j", "cargan"), pose: "hold", dur: 2 }, { t: w("j", "salen") - 0.5, walk: 900, dur: 0.5 }, hide(w("j", "salen"))], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("j", "cargan"), s: "clank", v: 0.6 }, { t: w("j", "salen"), s: "engine", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("j", "culpable") - 0.3} t1={w("j", "cargan") - 0.2} text="😔 OTIS SE SIENTE CULPABLE" />
        <Card t={t} t0={w("j", "cargan") - 0.1} t1={D("j") + 0.2} text="🔫 ESCOPETA + RIFLE" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Atasco t={t} />,
    under: () => <W><Moto x={760} y={1640} t={0} /></W>,
    chars: [
      C("tdog", "T-Dog", 220, [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }, { t: w("k", "delirar"), rot: -12, dur: 0.6 }, { t: w("k", "delirar"), expr: "sleep" }], { y: 1620 }),
      C("dale", "Dale", 460, [{ t: w("k", "fiebre"), pose: "think", dur: 3 }, { t: w("k", "antibioticos"), expr: "joy" }]),
      C("daryl", "Daryl", 920, [{ t: w("k", "revisa"), walk: 820, dur: 0.6 }, { t: w("k", "revisa") + 0.6, pose: "cower", dur: 2 }, { t: w("k", "bolsa"), pose: "hold", dur: 99 }, { t: w("k", "bolsa"), face: -1 }], { holding: (t) => (t > w("k", "bolsa") ? <Bolsa /> : null) }),
    ],
    fx: ({ t }) => <Herida t={t} t0={0} x={250} y={1470} s={1.5} />,
    sfx: [{ t: w("k", "bolsa"), s: "paper", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "fiebre") - 0.2} t1={w("k", "daryl") - 0.2} text={t > w("k", "infecto") ? "🦠 EL CORTE SE INFECTÓ" : "🤒 FIEBRE"} color={RED} />
        <Card t={t} t0={w("k", "drogas") - 0.3} t1={w("k", "antibioticos") - 0.1} text="💊💉 LAS DROGAS DE MERLE" />
        <Card t={t} t0={w("k", "antibioticos") - 0.1} t1={D("k") + 0.2} text="✅ ¡ANTIBIÓTICOS!" color="#7dff9a" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Escuela t={t} flare={kf(t, [w("l", "bengalas") + 0.3, w("l", "bengalas") + 0.6], [0, 1])} />,
    chars: [
      C("otis", "Otis", 200, [{ t: w("l", "tira") - 0.2, pose: "armsUp", dur: 0.3 }, { t: w("l", "tira") + 0.1, pose: "point", dur: 0.6 }, { t: w("l", "atras") - 0.3, walk: 900, dur: 1.8 }], { holding: (t) => (t < w("l", "bengalas") + 0.3 ? <Bengala t={t} /> : <Rifle />) }),
      C("shane", "Shane", 400, [{ t: 0, expr: "focus" }, { t: w("l", "atras") - 0.2, walk: 1100, dur: 1.8 }], { holding: () => <Escopeta /> }),
    ],
    sfx: [{ t: w("l", "bengalas"), s: "hiss", v: 0.8 }, { t: w("l", "muertos"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("l", "carpas") - 0.2} t1={w("l", "otis") - 0.2} text="⛺ CARPAS DEL EJÉRCITO" />
        <Card t={t} t0={w("l", "bengalas") - 0.1} t1={D("l") + 0.2} text="🔴 BENGALAS PARA DISTRAERLOS" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => (t < w("m", "salir") - 0.2 ? <CamionMedico t={t} got={kf(t, [w("m", "respirador"), w("m", "respirador") + 0.4], [0, 1])} /> : <Escuela t={t} flare={kf(t, [w("m", "apagan"), w("m", "apagan") + 0.4], [1, 0])} />),
    chars: [
      C("shane", "Shane", 560, [{ t: w("m", "todo"), expr: "joy" }, { t: w("m", "respirador"), pose: "hold", dur: 99 }, jump(w("m", "salir") - 0.2, 300), { t: w("m", "vuelta"), expr: "surprise" }], { holding: (t) => (t > w("m", "respirador") ? <Bolsa /> : null) }),
      C("otis", "Otis", 940, [{ t: w("m", "caja"), pose: "hold", dur: 99 }, jump(w("m", "salir") - 0.2, 500), { t: w("m", "vuelta"), expr: "surprise" }], { facing: -1, holding: (t) => (t > w("m", "caja") ? <Bolsa /> : null) }),
      C("zombi4", "", 1300, [hide(0), showAt(w("m", "vuelta")), { t: w("m", "vuelta"), walk: 900, dur: 2 }, { t: w("m", "vuelta"), pose: "point" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "apagan"), s: "hiss", v: 0.5 }, { t: w("m", "vuelta"), s: "roar", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("m", "respirador") - 0.2} t1={w("m", "salir") - 0.2} text="✅ RESPIRADOR + CIRUGÍA" color="#7dff9a" />
        <Card t={t} t0={w("m", "apagan") - 0.1} t1={D("m") + 0.2} text="⚠️ SE APAGAN LAS BENGALAS" color={RED} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Escuela t={t} k={1} truck={false} />,
    chars: [
      C("shane", "Shane", 160, [{ t: 0, walk: 260, dur: 0.6, run: true }, { t: w("n", "vuela") - 0.2, pose: "hold", dur: 1.2 }], { holding: (t) => <Escopeta k={fire(t, [w("n", "vuela")])} /> }),
      C("otis", "Otis", -40, [{ t: 0, walk: 60, dur: 0.6, run: true }, { t: w("n", "uno", 1) - 0.2, pose: "hold", dur: 3 }], { holding: (t) => <Rifle k={fire(t, [w("n", "uno", 1), w("n", "dos"), w("n", "tres")])} /> }),
      C("zombi1", "", 640, [{ t: 0, walk: 560, dur: 2 }, fall(w("n", "vuela") + 0.05, 90)], { facing: -1 }),
      C("zombi3", "", 820, [{ t: 0, walk: 700, dur: 2 }, fall(w("n", "uno", 1) + 0.05, 90)], { facing: -1 }),
      C("zombi5", "", 1000, [{ t: 0, walk: 820, dur: 2.4 }, fall(w("n", "dos") + 0.05, 90)], { facing: -1 }),
      C("zombi4", "", 1200, [{ t: 0, walk: 960, dur: 2.6 }, fall(w("n", "tres") + 0.05, 90)], { facing: -1 }),
      C("zombi2", "", 1400, [hide(0), showAt(w("n", "demasiados")), { t: w("n", "demasiados"), walk: 900, dur: 3 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("n", "vuela") + 0.05} x={560} y={1340} s={1.3} seed={1} />
        <Sangre t={t} t0={w("n", "uno", 1) + 0.05} x={700} y={1340} s={0.8} seed={2} />
        <Sangre t={t} t0={w("n", "dos") + 0.05} x={820} y={1340} s={0.8} seed={3} />
        <Sangre t={t} t0={w("n", "tres") + 0.05} x={960} y={1340} s={0.8} seed={4} />
      </>
    ),
    sfx: [{ t: w("n", "vuela"), s: "shot", v: 1 }, { t: w("n", "uno", 1), s: "shot", v: 0.8 }, { t: w("n", "dos"), s: "shot", v: 0.8 }, { t: w("n", "tres"), s: "shot", v: 0.8 }, { t: w("n", "atrae"), s: "roar", v: 0.7 }],
    shake: [[w("n", "vuela"), 0.7, 0.3], [w("n", "uno", 1), 0.3, 0.2], [w("n", "dos"), 0.3, 0.2], [w("n", "tres"), 0.3, 0.2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("n", "vuela") - 0.1} t1={w("n", "otis") - 0.1} text="💥 ¡ESCOPETAZO!" color={RED} />
        <Card t={t} t0={w("n", "uno", 1) - 0.1} t1={w("n", "demasiados") - 0.2} text={t > w("n", "tres") ? "🎯 1… 2… 3…" : t > w("n", "dos") ? "🎯 1… 2…" : "🎯 1…"} />
        <Card t={t} t0={w("n", "demasiados") - 0.1} t1={D("n") + 0.2} text="🧟🧟🧟🧟 SON DEMASIADOS" color={RED} />
      </>
    ),
  },
  o: {
    bg: ({ t }) => <Gimnasio t={t} hands={kf(t, [w("o", "manos") - 0.2, w("o", "manos") + 0.3], [0, 1])} />,
    chars: [
      C("shane", "Shane", 1100, [{ t: 0, walk: 420, dur: 0.8, run: true }, { t: w("o", "trancan"), pose: "hold", dur: 99 }, { t: w("o", "atrapados"), expr: "sadness" }], { facing: -1, holding: () => <Escopeta /> }),
      C("otis", "Otis", 1300, [{ t: 0.1, walk: 680, dur: 0.8, run: true }, { t: w("o", "trancan"), pose: "hold", dur: 99 }, { t: w("o", "atrapados"), expr: "sadness" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("o", "trancan"), s: "clank", v: 0.8 }, ...[0, 0.5, 1, 1.4, 1.9, 2.3, 2.8].map((d) => ({ t: w("o", "manos") + d, s: "knock" as const, v: 0.7 }))],
    shake: [[w("o", "manos"), 0.3, 2.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("o", "trancan") - 0.2} t1={w("o", "manos") - 0.1} text="🔒 TRANCAN LA PUERTA" />
        <Card t={t} t0={w("o", "atrapados") - 0.2} t1={D("o") + 0.2} text={t > w("o", "pocas") ? "🎒✅  🔫 POCAS BALAS" : "🚫 ATRAPADOS"} color={RED} />
      </>
    ),
  },
  p: {
    bg: ({ t }) => <CuartoGranja t={t} />,
    chars: [carlBed(), C("hershel", "Hershel", 820, [{ t: w("p", "reloj") - 0.2, pose: "think", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }), C("lori", "Lori", 1060, [{ t: 0, pose: "sad" }, { t: w("p", "muere"), expr: "sadness" }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => <Reloj t={t} t0={w("p", "reloj") - 0.2} t1={D("p") + 0.2} text={`0${Math.max(0, 5 - Math.floor(t))}:5${9 - (Math.floor(t * 3) % 10)}:00`} />,
  },
};

export const w2c2: HorrorDef = {
  id: "w2c2",
  audio: T.audio,
  scenes,
  hook: "Carl tenía SEIS pedazos de bala adentro.",
  hookScene: "d",
  hookAt: w("d", "grita") + 0.5,
  hookSfx: "heartbeat",
  question: "¿Shane y Otis salen vivos de la escuela? 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T2 · CAP 2",
  dyn: true,
};
