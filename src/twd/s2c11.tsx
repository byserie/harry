import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Cuchillo, Herida, Piedra, Pistola, Sangre, fire } from "./weapons";
import { CampoNoche, EstacionBus, Granja, GraneroAdentro, Pantano, SalaGranja } from "./sets3";
import { Campamento } from "./sets";
import { C, Card, RED, W, fall, hide, lie, showAt } from "./s2c1";
import data from "../data/w2c11.audio.json";

const T = tools(data, "w2c11");
const { w, D } = T;

const Soga: React.FC = () => <g stroke="#a88a50" strokeWidth={7} fill="none"><path d="M -14 -10 q 14 10 28 0 M -14 4 q 14 10 28 0" /></g>;
/** barro que tapa al muerto hasta la cintura */
const Barro: React.FC<{ x: number; y?: number }> = ({ x, y = 1440 }) => (
  <W>
    <ellipse cx={x} cy={y + 60} rx={260} ry={110} fill="#4a3a22" stroke={INK} strokeWidth={5} />
    <ellipse cx={x - 60} cy={y + 30} rx={50} ry={10} fill="#6a5432" />
    <ellipse cx={x + 90} cy={y + 80} rx={40} ry={8} fill="#6a5432" />
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <EstacionBus t={t} glass={1} door={1} walkers={1} /> : <GraneroAdentro t={t} />),
    chars: [
      C("rick", "Rick", 700, [{ t: 0.2, pose: "point", dur: 1 }, hide(w("a", "ahora") - 0.2)], { facing: -1 }),
      C("shaneb", "Shane", 300, [{ t: 0, expr: "sadness" }, hide(w("a", "ahora") - 0.2)], { bleed: true }),
      C("randall", "Randall", 560, [hide(0), showAt(w("a", "ahora") - 0.2), { t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("a", "cierra"), expr: "surprise" }], { y: 1640, holding: () => <Soga /> }),
      C("daryl", "Daryl", -200, [hide(0), showAt(w("a", "daryl") - 0.1), { t: w("a", "daryl"), walk: 260, dur: 1.4 }, { t: w("a", "cuchillo") - 0.2, pose: "hold", dur: 99 }, { t: 0, expr: "anger" }], { holding: (t) => (t > w("a", "cuchillo") - 0.2 ? <Cuchillo /> : null) }),
    ],
    sfx: [{ t: w("a", "cierra"), s: "creak", v: 0.9 }, { t: w("a", "puerta"), s: "knock", v: 0.9 }],
    shake: [[w("a", "puerta"), 0.3, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "cuchillo") - 0.2} t1={D("a") + 0.2} text="🔪 DARYL, SOLO CON RANDALL" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <GraneroAdentro t={t} />,
    chars: [
      C("randall", "Randall", 560, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }, { t: w("b", "pega"), rot: -14, dur: 0.15 }, { t: w("b", "pega") + 0.3, rot: 0, dur: 0.3 }, { t: w("b", "grita"), talk: 1.2 }, { t: w("b", "grita"), expr: "anger" }, { t: w("b", "confiesa"), talk: 4 }, { t: w("b", "confiesa"), expr: "sadness" }], { y: 1640, holding: () => <Soga /> }),
      C("daryl", "Daryl", 300, [{ t: w("b", "pega") - 0.3, pose: "point", dur: 0.4 }, { t: w("b", "clava") - 0.3, walk: 400, dur: 0.3 }, { t: w("b", "clava") - 0.1, pose: "hold", dur: 0.6 }, { t: 0, expr: "anger" }], { holding: () => <Cuchillo /> }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("b", "pega")} x={580} y={1300} s={0.6} seed={3} />
        <Sangre t={t} t0={w("b", "clava")} x={640} y={1540} s={0.9} seed={5} />
        <Herida t={t} t0={w("b", "clava")} x={640} y={1550} s={1} />
      </>
    ),
    sfx: [{ t: w("b", "pega"), s: "hit", v: 1 }, { t: w("b", "clava"), s: "hit", v: 1 }, { t: w("b", "grita"), s: "roar", v: 0.3 }],
    shake: [[w("b", "pega"), 0.5, 0.25], [w("b", "clava"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("b", "pega") - 0.2} t1={w("b", "confiesa") - 0.2} text={t > w("b", "clava") - 0.2 ? "🔪 EN LA PIERNA HERIDA" : "👊 LO GOLPEA"} color={RED} />
        <Card t={t} t0={w("b", "treinta") - 0.2} t1={D("b") + 0.2} text="⚠️ 30 HOMBRES ARMADOS" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => (t < w("c", "rick") - 0.2 ? <Granja t={t} /> : <SalaGranja t={t} />),
    chars: [
      C("daryl", "Daryl", 300, [{ t: 0.1, walk: 500, dur: 1.2 }, { t: 0, expr: "anger" }, hide(w("c", "rick") - 0.2)], { holding: () => <Cuchillo /> }),
      C("rick", "Rick", 540, [hide(0), showAt(w("c", "rick") - 0.2), { t: w("c", "reune"), talk: 3 }, { t: w("c", "ejecutar"), pose: "point", dur: 1 }, { t: 0, expr: "focus" }]),
      C("lori", "Lori", 260, [hide(0), showAt(w("c", "rick") - 0.2), { t: w("c", "ejecutar"), expr: "surprise" }]),
      C("andrea", "Andrea", 820, [hide(0), showAt(w("c", "rick") - 0.2), { t: w("c", "ejecutar"), expr: "surprise" }], { facing: -1 }),
      C("shaneb", "Shane", 1000, [hide(0), showAt(w("c", "rick") - 0.2), { t: w("c", "ejecutar"), expr: "joy" }], { facing: -1, bleed: true }),
    ],
    fx: ({ t }) => (t < w("c", "rick") - 0.2 ? <W>{[0, 1, 2].map((i) => <circle key={i} cx={560 + i * 14} cy={1290 + i * 6} r={9} fill="#c3121e" />)}</W> : null),
    sfx: [{ t: w("c", "ejecutar"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "nudillos") - 0.2} t1={w("c", "rick") - 0.2} text="🩸 NUDILLOS ENSANGRENTADOS" color={RED} />
        <Card t={t} t0={w("c", "ejecutar") - 0.2} t1={D("c") + 0.2} text="⚖️ LO VAN A EJECUTAR" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Campamento t={t} />,
    chars: [
      C("dale", "Dale", 200, [{ t: 0.2, talk: 1.5 }, { t: w("d", "carpa"), walk: 520, dur: 1.2 }, { t: w("d", "rogando"), pose: "armsUp", dur: 2.5 }, { t: w("d", "rogando"), talk: 3 }, { t: w("d", "nadie"), pose: "sad", dur: 99 }, { t: w("d", "nadie"), expr: "sadness" }]),
      C("glenn", "Glenn", 880, [hide(0), showAt(w("d", "carpa") + 0.6), { t: w("d", "nadie"), face: 1 }, { t: w("d", "nadie"), walk: 1200, dur: 1 }], { facing: -1 }),
      C("carol", "Carol", 700, [hide(0), showAt(w("d", "carpa") + 0.6), { t: w("d", "nadie"), face: 1 }, { t: w("d", "nadie") + 0.2, walk: 1200, dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("d", "rogando") - 0.2} text="✋ DALE SE OPONE" />
        <Card t={t} t0={w("d", "rogando") - 0.2} t1={w("d", "nadie") - 0.2} text={"🙏 “DEJAMOS DE SER PERSONAS”"} />
        <Card t={t} t0={w("d", "nadie") - 0.2} t1={D("d") + 0.2} text="🚶 NADIE LO ESCUCHA" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Pantano t={t} />,
    chars: [
      C("carl", "Carl", -100, [{ t: 0.2, walk: 260, dur: 1.6 }, { t: w("e", "muerto"), expr: "surprise" }, { t: w("e", "tira") - 0.2, pose: "point", dur: 0.3 }, { t: w("e", "piedras"), pose: "point", dur: 0.3 }], { holding: (t) => (t < w("e", "tira") ? <Piedra /> : null) }),
      C("zombi4", "", 760, [{ t: 0, pose: "armsUp", dur: 99 }, { t: w("e", "tira") + 0.4, rot: 10, dur: 0.15 }, { t: w("e", "tira") + 0.6, rot: 0, dur: 0.2 }], { y: 1620, facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Barro x={760} />
        <W>{[w("e", "tira"), w("e", "piedras")].map((s, i) => (t > s && t < s + 0.45 ? <g key={i} transform={`translate(${kf(t, [s, s + 0.45], [300, 720])} ${kf(t, [s, s + 0.2, s + 0.45], [1300, 1180, 1240])})`}><Piedra /></g> : null))}</W>
      </>
    ),
    sfx: [{ t: w("e", "muerto"), s: "roar", v: 0.6 }, { t: w("e", "tira") + 0.4, s: "hit", v: 0.7 }, { t: w("e", "piedras") + 0.4, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("e", "atrapado") - 0.3} t1={w("e", "tira") - 0.2} text="🧟 ATRAPADO EN EL BARRO" color={RED} />
        <Card t={t} t0={w("e", "tira") - 0.2} t1={D("e") + 0.2} text="🪨 CARL LE TIRA PIEDRAS" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Pantano t={t} />,
    chars: [
      C("carl", "Carl", 260, [{ t: 0, expr: "joy" }, { t: w("f", "suelta"), expr: "surprise" }, fall(w("f", "cae"), 90), { t: w("f", "escapa") - 0.2, rot: 0, dur: 0.2 }, { t: w("f", "escapa"), walk: -400, dur: 1.2, run: true }]),
      C("zombi4", "", 760, [{ t: 0, pose: "armsUp", dur: 99 }, { t: w("f", "suelta"), move: { y: 1600 }, dur: 0.3 }, { t: w("f", "encima") - 0.3, walk: 480, dur: 0.5, run: true }, { t: w("f", "cae") + 0.1, rot: 60, dur: 0.3 }, { t: w("f", "cae") + 0.1, move: { x: 460, y: 1560 }, dur: 0.3 }], { y: 1620, facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        {t < w("f", "suelta") + 0.3 ? <Barro x={760} /> : <Barro x={760} y={1500} />}
        <W>{t > w("f", "muerde") && t < w("f", "escapa") ? <text x={420} y={1520} fontSize={60} fontWeight={900} fill="#ff3a3a" stroke={INK} strokeWidth={3}>¡ÑAM!</text> : null}</W>
      </>
    ),
    sfx: [{ t: w("f", "suelta"), s: "splash", v: 0.9 }, { t: w("f", "encima"), s: "roar", v: 1 }, { t: w("f", "muerde"), s: "hit", v: 0.8 }, { t: w("f", "escapa"), s: "step", v: 0.8 }],
    shake: [[w("f", "cae"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "suelta") - 0.2} t1={w("f", "muerde") - 0.2} text="😱 ¡SE SOLTÓ!" color={RED} size={100} />
        <Card t={t} t0={w("f", "muerde") - 0.2} t1={w("f", "escapa") - 0.2} text="🥾 LE MUERDE LA BOTA" color={RED} />
        <Card t={t} t0={w("f", "escapa") - 0.2} t1={D("f") + 0.2} text="🤫 NO SE LO CUENTA A NADIE" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <SalaGranja t={t} dusk />,
    chars: [
      C("dale", "Dale", 300, [{ t: w("g", "andrea") - 0.1, pose: "pointUp", dur: 2 }, { t: w("g", "dice"), talk: 2.5 }, { t: w("g", "dice"), expr: "anger" }, { t: w("g", "va") - 0.1, walk: -300, dur: 1 }]),
      C("andrea", "Andrea", 120, [{ t: w("g", "andrea"), pose: "pointUp", dur: 99 }]),
      C("rick", "Rick", 560, [{ t: 0, expr: "focus" }], { facing: -1 }),
      C("shaneb", "Shane", 740, [{ t: 0, expr: "joy" }], { facing: -1, bleed: true }),
      C("lori", "Lori", 920, [{ t: w("g", "mira"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("g", "dice") - 0.2} text={t > w("g", "andrea") - 0.2 ? "✋ SOLO ANDREA" : "🗳️ VOTAN"} />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={D("g") + 0.2} text={"💔 “ESTO YA NO ES UN GRUPO”"} color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <GraneroAdentro t={t} />,
    chars: [
      C("randall", "Randall", 680, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }], { blind: true, facing: -1, holding: () => <Soga /> }),
      C("rick", "Rick", 400, [{ t: w("h", "apunta") - 0.3, pose: "hold", dur: w("h", "baja") - w("h", "apunta") + 0.3 }, { t: 0, expr: "focus" }, { t: w("h", "grita"), look: -1 }, { t: w("h", "grita"), expr: "surprise" }, { t: w("h", "baja"), pose: "sad", dur: 99 }], { holding: () => <Pistola /> }),
      C("carl", "Carl", -200, [hide(0), showAt(w("h", "carl")), { t: w("h", "carl"), walk: 140, dur: 0.6 }, { t: w("h", "grita"), talk: 1.5 }, { t: w("h", "grita"), pose: "point", dur: 1 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("h", "apunta"), s: "clank", v: 0.6 }, { t: w("h", "apunta") + 0.4, s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "apunta") - 0.2} t1={w("h", "grita") - 0.2} text="🔫 RICK LE APUNTA" color={RED} />
        <Card t={t} t0={w("h", "grita") - 0.1} t1={w("h", "baja") - 0.2} text={"👦 “¡HACELO, PAPÁ!”"} color={RED} />
        <Card t={t} t0={w("h", "baja") - 0.2} t1={D("h") + 0.2} text="😶 BAJA EL ARMA" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CampoNoche t={t} />,
    chars: [
      C("dale", "Dale", -100, [{ t: 0.1, walk: 360, dur: 2.4 }, { t: w("i", "vaca"), expr: "surprise" }, { t: w("i", "vaca"), look: 1 }, { t: w("i", "ruido"), look: -1 }, { t: w("i", "detras"), face: -1 }]),
      C("zombi4", "", -350, [hide(0), showAt(w("i", "ruido")), { t: w("i", "ruido"), walk: -60, dur: 1.5 }]),
      C("dale", "", 900, [], { ghost: true, y: 1500 }),
    ],
    sfx: [{ t: 0.2, s: "crickets", v: 0.5 }, { t: w("i", "ruido"), s: "scratch", v: 0.8 }, { t: w("i", "detras"), s: "heartbeat", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "vaca") - 0.2} t1={w("i", "ruido") - 0.2} text="🐄 UNA VACA DESTRIPADA" color={RED} />
        <Card t={t} t0={w("i", "ruido") - 0.2} t1={D("i") + 0.2} text="👂 UN RUIDO DETRÁS" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CampoNoche t={t} />,
    chars: [
      C("dale", "Dale", 360, [{ t: 0, face: -1 }, { t: 0, expr: "surprise" }, fall(w("j", "tumba"), 90), { t: w("j", "panza"), expr: "sleep" }]),
      C("zombi4", "", 60, [{ t: w("j", "encima") - 0.3, walk: 260, dur: 0.3, run: true }, { t: w("j", "tumba"), move: { x: 330, y: 1500 }, dur: 0.3 }, { t: w("j", "tumba"), rot: 70, dur: 0.3 }, { t: w("j", "abre"), pose: "armsUp", dur: 0.3 }, { t: w("j", "abre") + 0.35, pose: "hold", dur: 0.3 }, { t: w("j", "abre") + 0.7, pose: "armsUp", dur: 0.3 }]),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("j", "abre")} x={420} y={1540} s={1.3} seed={9} />
        <Sangre t={t} t0={w("j", "abre") + 0.5} x={460} y={1560} s={1} seed={10} />
        <Herida t={t} t0={w("j", "abre")} x={440} y={1570} s={1.4} />
      </>
    ),
    sfx: [{ t: 0.2, s: "roar", v: 0.8 }, { t: w("j", "encima"), s: "roar", v: 1 }, { t: w("j", "tumba"), s: "hit", v: 1 }, { t: w("j", "abre"), s: "scratch", v: 1 }],
    shake: [[w("j", "tumba"), 0.7, 0.3], [w("j", "abre"), 0.5, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("j", "encima") - 0.2} text="🧟 EL MUERTO DEL BARRO" color={RED} />
        <Card t={t} t0={w("j", "abre") - 0.2} t1={D("j") + 0.2} text="🩸 LE ABRE LA PANZA" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CampoNoche t={t} />,
    chars: [
      C("dale", "Dale", 360, [lie(90), { t: 0, expr: "sleep" }, { t: w("k", "dale"), expr: "sadness" }]),
      C("zombi4", "", 330, [{ t: 0, rot: 70 }, { t: 0, pose: "armsUp", dur: 99 }, fall(w("k", "clava") + 0.1, -90), { t: w("k", "clava") + 0.1, move: { x: 160, y: 1600 }, dur: 0.4 }], { y: 1500 }),
      C("daryl", "Daryl", -200, [{ t: 0.3, walk: 120, dur: 1, run: true }, { t: w("k", "clava") - 0.2, pose: "point", dur: 0.4 }, { t: 0, expr: "anger" }], { holding: () => <Cuchillo /> }),
      C("rick", "Rick", 900, [hide(0), showAt(w("k", "dale") - 0.3), { t: w("k", "dale") - 0.3, walk: 640, dur: 0.6, run: true }, { t: w("k", "dale"), expr: "surprise" }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={0} x={440} y={1560} s={1} seed={10} />
        <Herida t={t} t0={0} x={440} y={1570} s={1.4} />
        <Sangre t={t} t0={w("k", "clava")} x={220} y={1300} s={1} seed={11} />
        <W><ellipse cx={440} cy={1630} rx={kf(t, [0, D("k")], [60, 200])} ry={22} fill="#c3121e" opacity={0.7} /></W>
      </>
    ),
    sfx: [{ t: 0.1, s: "roar", v: 0.3 }, { t: w("k", "clava"), s: "hit", v: 1 }],
    shake: [[w("k", "clava"), 0.5, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "clava") - 0.2} t1={w("k", "dale") - 0.2} text="🔪 DARYL LO MATA" color={RED} />
        <Card t={t} t0={w("k", "dale") - 0.2} t1={D("k") + 0.2} text="💔 DALE, MALHERIDO" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CampoNoche t={t} />,
    chars: [
      C("dale", "Dale", 360, [lie(90), { t: 0, expr: "sadness" }, { t: w("l", "dispara"), expr: "sleep" }]),
      C("rick", "Rick", 640, [{ t: 0, pose: "hold", dur: w("l", "puede") + 0.3 }, { t: w("l", "puede"), expr: "sadness" }, { t: w("l", "saca") - 0.1, pose: "sad", dur: 99 }], { facing: -1, holding: (t) => (t < w("l", "saca") ? <Pistola /> : null) }),
      C("daryl", "Daryl", 120, [{ t: w("l", "saca") - 0.4, walk: 520, dur: 0.4 }, { t: w("l", "saca") + 0.1, walk: 230, dur: 0.6 }, { t: w("l", "dice"), talk: 2 }, { t: w("l", "dispara") - 0.4, pose: "hold", dur: 1 }, { t: 0, expr: "sadness" }], { holding: (t) => (t > w("l", "saca") ? <Pistola k={fire(t, [w("l", "dispara")])} /> : <Cuchillo />) }),
      C("carl", "Carl", 920, [hide(0), showAt(w("l", "carl") - 0.2), { t: 0, expr: "surprise" }, { t: w("l", "silencio"), expr: "sadness" }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={0} x={440} y={1560} s={1} seed={10} />
        <Herida t={t} t0={0} x={440} y={1570} s={1.4} />
        <W><ellipse cx={440} cy={1630} rx={200} ry={22} fill="#c3121e" opacity={0.7} /></W>
        {t > w("l", "dispara") ? <W><rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={Math.max(0, 0.8 - (t - w("l", "dispara")) * 3)} /></W> : null}
      </>
    ),
    sfx: [{ t: w("l", "dispara"), s: "shot", v: 1 }, { t: w("l", "silencio"), s: "wind", v: 0.5 }],
    shake: [[w("l", "dispara"), 0.8, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("l", "dice") - 0.2} text="😣 RICK NO PUEDE" />
        <Card t={t} t0={w("l", "dice") - 0.2} t1={w("l", "dispara") - 0.1} text={"🙏 “LO SIENTO, HERMANO”"} color={RED} />
        <Card t={t} t0={w("l", "carl") - 0.2} t1={D("l") + 0.2} text="👦 CARL LO VIO TODO" />
      </>
    ),
  },
};

export const w2c11: HorrorDef = {
  id: "w2c11",
  audio: T.audio,
  scenes,
  hook: "Dale quiso salvar a todos… y terminó con la panza ABIERTA.",
  hookScene: "j",
  hookAt: w("j", "abre") + 0.6,
  hookSfx: "roar",
  question: "¿Dale tenía razón con Randall? 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T2 · CAP 11",
  dyn: true,
};
