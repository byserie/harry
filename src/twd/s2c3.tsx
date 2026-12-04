import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Bolsa, Escopeta, Herida, Rifle, Sangre, Blanco, fire, burst } from "./weapons";
import { Auto, Bano, BosqueNoche, CuartoGranja, Escuela, Gimnasio, Granja, Porton } from "./sets3";
import { C, Card, RED, W, fall, hide, jump, showAt } from "./s2c1";
import data from "../data/w2c3.audio.json";

const T = tools(data, "w2c3");
const { w, D } = T;

const Maquina: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-14} width={44} height={22} rx={8} fill="#2a2a32" />
    <rect x={36} y={-16} width={10} height={26} fill="#c8c8d0" />
  </g>
);
const carlBed = (acts: Parameters<typeof C>[3] = []) => C("carl", "Carl", 430, [{ t: 0, rot: -90, dur: 0.01 }, { t: 0, expr: "sleep" }, ...acts], { y: 1300 });

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <Gimnasio t={t} hands={1} /> : <Escuela t={t} k={0.6} truck={false} />),
    chars: [
      C("shane", "Shane", 420, [jump(w("a", "ahora"), 300, 1300), { t: w("a", "saltan"), move: { y: 1600 }, dur: 0.5 }, { t: w("a", "cae"), pose: "cower", dur: 1.6 }, { t: w("a", "tuerce"), expr: "anger" }], { facing: -1, holding: () => <Bolsa /> }),
      C("otis", "Otis", 680, [jump(w("a", "ahora"), 560, 1300), { t: w("a", "saltan") + 0.2, move: { y: 1600 }, dur: 0.5 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    fx: ({ t }) => (t > w("a", "rompen") && t < w("a", "saltan") + 1 ? <W>{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${400 + i * 40} ${1200 + ((t - w("a", "rompen")) * 400 + i * 30) % 300} l 16 10 l -6 14 Z`} fill="#c8e0f0" stroke={INK} strokeWidth={2} />)}</W> : null),
    sfx: [{ t: 0.2, s: "knock", v: 0.7 }, { t: w("a", "rompen"), s: "crash", v: 1 }, { t: w("a", "cae"), s: "hit", v: 0.8 }],
    shake: [[w("a", "rompen"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "tuerce") - 0.2} t1={D("a") + 0.2} text="🦶 TOBILLO TORCIDO" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Escuela t={t} k={0.5} truck={false} />,
    chars: [
      C("shane", "Shane", 900, [{ t: 0, walk: 200, dur: 4, run: true }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Bolsa /> }),
      C("otis", "Otis", 1100, [{ t: 0, walk: 500, dur: 3 }, { t: w("b", "cobertura"), face: 1 }, { t: w("b", "dispara") - 0.1, pose: "hold", dur: 4 }], { facing: -1, holding: (t) => <Rifle k={fire(t, [w("b", "dispara"), w("b", "dispara", 1)])} /> }),
      C("zombi1", "", 1350, [{ t: 0, walk: 950, dur: 4 }, fall(w("b", "dispara") + 0.05, -90)], { facing: -1 }),
      C("zombi3", "", 1450, [{ t: 0.4, walk: 1050, dur: 4 }, fall(w("b", "dispara", 1) + 0.05, -90)], { facing: -1 }),
      C("zombi5", "", 1600, [{ t: 1, walk: 1150, dur: 5 }], { facing: -1 }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={w("b", "dispara") + 0.05} x={950} y={1340} s={0.8} seed={2} /><Sangre t={t} t0={w("b", "dispara", 1) + 0.05} x={1050} y={1340} s={0.8} seed={5} /></>,
    sfx: [{ t: w("b", "dispara"), s: "shot", v: 0.9 }, { t: w("b", "recarga"), s: "clank", v: 0.7 }, { t: w("b", "dispara", 1), s: "shot", v: 0.9 }],
    overlay: ({ t }) => <Card t={t} t0={w("b", "cobertura") - 0.3} t1={D("b") + 0.2} text={t > w("b", "recarga") ? "🔄 RECARGA… 💥" : "🎯 OTIS LO CUBRE"} />,
  },
  c: {
    bg: ({ t }) => <Escuela t={t} k={0.8} truck={false} />,
    under: () => <W><Porton x={300} y={1620} /></W>,
    chars: [
      C("shane", "Shane", 700, [{ t: 0, walk: 380, dur: 1.2, run: true }, { t: w("c", "revisa"), pose: "hold", dur: 99 }, { t: w("c", "dos"), expr: "surprise" }], { holding: () => <Escopeta /> }),
      C("otis", "Otis", 900, [{ t: 0.3, walk: 620, dur: 1.8 }, { t: w("c", "agotado"), pose: "sad", dur: 99 }, { t: w("c", "agotado"), expr: "sadness" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("c", "revisa"), s: "clank", v: 0.7 }, { t: w("c", "agotado"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "dos") - 0.2} t1={w("c", "otis") - 0.2} text="🔫 SOLO 2 BALAS" color={RED} />
        <Card t={t} t0={w("c", "agotado") - 0.2} t1={D("c") + 0.2} text="😮‍💨 OTIS NO DA MÁS" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Escuela t={t} k={1} truck={false} />,
    under: () => <W><Porton x={300} y={1620} /></W>,
    chars: [
      C("shane", "Shane", 380, [{ t: w("d", "mira"), look: 1 }, { t: w("d", "muertos"), look: null }, { t: w("d", "decision"), expr: "anger" }, { t: w("d", "tiro") - 0.3, pose: "hold", dur: 1.5 }], { holding: (t) => <Escopeta k={fire(t, [w("d", "tiro")])} /> }),
      C("otis", "Otis", 620, [{ t: 0, pose: "sad" }, { t: w("d", "tiro"), expr: "surprise" }, fall(w("d", "cae"), 90), { t: w("d", "entender"), expr: "sadness" }], { facing: -1 }),
      C("zombi4", "", 1400, [{ t: 0, walk: 1050, dur: 8 }], { facing: -1 }),
      C("zombi2", "", 1500, [{ t: 0.4, walk: 1150, dur: 8 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("d", "tiro") + 0.05} x={640} y={1500} s={0.9} seed={3} until={w("d", "cae") + 0.3} />
        <Herida t={t} t0={w("d", "cae") + 0.3} x={720} y={1590} s={1.3} />
        <Sangre t={t} t0={w("d", "sangrando")} x={740} y={1600} s={1.3} seed={8} />
      </>
    ),
    sfx: [{ t: w("d", "decision"), s: "heartbeat", v: 0.9 }, { t: w("d", "tiro"), s: "shot", v: 1 }, { t: w("d", "cae"), s: "hit", v: 0.7 }],
    shake: [[w("d", "tiro"), 0.8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Blanco t={t} t0={w("d", "tiro")} d={0.4} />
        <Card t={t} t0={w("d", "decision") - 0.2} t1={w("d", "tiro") - 0.1} text="😈 TOMA UNA DECISIÓN" color={RED} />
        <Card t={t} t0={w("d", "pierna") - 0.2} t1={D("d") + 0.2} text="🩸 TIRO EN LA PIERNA" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Escuela t={t} k={1} truck={false} />,
    under: () => <W><Porton x={300} y={1620} /></W>,
    chars: [
      C("otis", "Otis", 620, [{ t: 0, rot: 90, dur: 0.01 }, { t: 0, expr: "anger" }, { t: w("e", "cara") + 0.1, expr: "sleep" }], { facing: -1 }),
      C("shane", "Shane", 420, [{ t: w("e", "agarra"), rot: 20, dur: 0.3 }, { t: w("e", "arranca") + 0.3, rot: 0, dur: 0.3 }, { t: w("e", "culata") - 0.2, pose: "armsUp", dur: 0.3 }, { t: w("e", "culata") + 0.1, pose: "point", dur: 0.5 }, { t: w("e", "saca"), pose: "hold", dur: 1 }, { t: w("e", "corriendo"), walk: -400, dur: 1.4, run: true }], { holding: (t) => (t > w("e", "saca") ? <Bolsa /> : <Escopeta />) }),
      C("zombi4", "", 1200, [{ t: 0, walk: 900, dur: 8 }], { facing: -1 }),
      C("zombi2", "", 1350, [{ t: 0, walk: 1020, dur: 8 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Herida t={t} t0={0} x={720} y={1590} s={1.3} />
        <Sangre t={t} t0={w("e", "cara") + 0.05} x={520} y={1560} s={0.8} seed={4} />
        {t > w("e", "mechon") - 0.2 && t < w("e", "culata") ? <W><path d={`M 560 ${1380 + (t - w("e", "mechon")) * 200} l 20 -10 m -14 16 l 24 -8 m -18 18 l 22 -4`} stroke="#141418" strokeWidth={6} /></W> : null}
      </>
    ),
    sfx: [{ t: w("e", "arranca"), s: "scratch", v: 0.8 }, { t: w("e", "culata"), s: "hit", v: 1 }],
    shake: [[w("e", "culata"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("e", "mechon") - 0.3} t1={w("e", "culata") - 0.2} text="✊ LE ARRANCA UN MECHÓN" />
        <Card t={t} t0={w("e", "culata") - 0.1} t1={D("e") + 0.2} text={t > w("e", "mochila") ? "🎒 LE ROBA LA MOCHILA" : "💥 CULATAZO"} color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Escuela t={t} k={1} truck={false} />,
    under: () => <W><Porton x={300} y={1620} /></W>,
    chars: [
      C("otis", "Otis", 620, [{ t: 0, rot: 90, dur: 0.01 }, { t: 0, expr: "surprise" }, { t: w("f", "muerden"), expr: "anger" }], { facing: -1 }),
      C("zombi4", "", 900, [{ t: 0, walk: 760, dur: 1 }, { t: w("f", "tiran"), rot: 60, dur: 0.4 }], { facing: -1 }),
      C("zombi2", "", 1050, [{ t: 0, walk: 820, dur: 1.2 }, { t: w("f", "tiran") + 0.2, rot: 50, dur: 0.4 }], { facing: -1 }),
      C("zombi5", "", 300, [{ t: 0, walk: 520, dur: 1.4 }, { t: w("f", "muerden"), rot: -50, dur: 0.4 }]),
      C("shane", "Shane", -100, [{ t: w("f", "shane"), walk: -500, dur: 2, run: true }], { facing: -1, holding: () => <Bolsa /> }),
    ],
    fx: ({ t }) => (
      <>
        <Herida t={t} t0={0} x={720} y={1590} s={1.3} />
        <Sangre t={t} t0={w("f", "cuello")} x={560} y={1580} s={1.2} seed={2} />
        <Sangre t={t} t0={w("f", "brazos")} x={650} y={1570} s={1.2} seed={6} />
        <Sangre t={t} t0={w("f", "gritos")} x={600} y={1520} s={1.5} seed={9} />
      </>
    ),
    sfx: [{ t: w("f", "tiran"), s: "roar", v: 0.8 }, { t: w("f", "muerden"), s: "hit", v: 0.8 }, { t: w("f", "brazos"), s: "hit", v: 0.8 }, { t: w("f", "gritos"), s: "roar", v: 0.6 }],
    shake: [[w("f", "muerden"), 0.5, 1.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "muerden") - 0.1} t1={w("f", "gritos") - 0.2} text="🦷 CUELLO Y BRAZOS" color={RED} />
        <Card t={t} t0={w("f", "gritos") - 0.1} t1={D("f") + 0.2} text="🏃 SHANE ESCAPA" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <BosqueNoche t={t} hang={kf(t, [w("g", "ahorco") - 0.4, w("g", "ahorco")], [0, 1])} />,
    chars: [
      C("zombi1", "", 760, [hide(0), showAt(w("g", "ahorco") - 0.3)], { ghost: true, y: 1250 }),
      C("andrea", "Andrea", 120, [{ t: 0.1, walk: 340, dur: 2 }, { t: w("g", "ahorco"), expr: "surprise" }, { t: w("g", "gruñendo"), pose: "cower", dur: 99 }]),
      C("daryl", "Daryl", -100, [{ t: 0.1, walk: 160, dur: 2 }, { t: w("g", "ahorco"), expr: "focus" }], { holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: 0.1, s: "crickets", v: 0.5 }, { t: w("g", "gruñendo"), s: "roar", v: 0.5 }, { t: w("g", "soga"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("g", "ahorco") - 0.2} t1={w("g", "convirtio") - 0.1} text="🌳 SE AHORCÓ" color={RED} />
        <Card t={t} t0={w("g", "piernas") - 0.3} t1={D("g") + 0.2} text="🧟 SIN PIERNAS… Y VIVO" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <BosqueNoche t={t} hang={1} arrow={t > w("h", "flecha") + 0.1 ? 1 : 0} />,
    chars: [
      C("zombi1", "", 760, [], { ghost: true, y: 1250 }),
      C("andrea", "Andrea", 340, [{ t: 0, talk: 3 }, { t: 0, pose: "shrug", dur: 2 }, { t: w("h", "flecha"), expr: "surprise" }]),
      C("daryl", "Daryl", 160, [{ t: w("h", "apunta"), pose: "point", dur: 3 }, { t: w("h", "apunta"), face: 1 }, { t: 0, expr: "focus" }], { holding: (t) => <Ballesta k={kf(t, [w("h", "flecha"), w("h", "flecha") + 0.4], [1, 0])} /> }),
    ],
    fx: ({ t }) => <Sangre t={t} t0={w("h", "cabeza") - 0.1} x={720} y={800} s={0.8} seed={5} />,
    sfx: [{ t: w("h", "flecha"), s: "arrow", v: 1 }, { t: w("h", "cabeza"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("h", "daryl") - 0.2} text="❓ “¿POR QUÉ MATARLO?”" />
        <Card t={t} t0={w("h", "flecha") - 0.1} t1={D("h") + 0.2} text="🏹 FLECHA EN LA CABEZA" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Granja t={t} />,
    under: () => <W><Auto x={1250} y={1680} c="#e8c040" /></W>,
    chars: [
      C("glenn", "Glenn", 1100, [{ t: 0.1, walk: 640, dur: 1.4 }, { t: w("i", "maggie"), expr: "surprise" }, { t: w("i", "mirarla"), expr: "joy" }]),
      C("tdog", "T-Dog", 1300, [{ t: 0.2, walk: 900, dur: 1.4 }, { t: w("i", "antibioticos"), pose: "hold", dur: 2 }], { holding: (t) => (t > w("i", "antibioticos") - 0.2 ? <Bolsa /> : null) }),
      C("maggie", "Maggie", 200, [{ t: w("i", "maggie"), walk: 400, dur: 1 }, { t: w("i", "conoce"), expr: "joy" }]),
    ],
    sfx: [{ t: 0.1, s: "engine", v: 0.5 }, { t: w("i", "mirarla"), s: "sparkle", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "antibioticos") - 0.2} t1={w("i", "maggie") - 0.2} text="💊 ANTIBIÓTICOS" color="#7dff9a" />
        <Card t={t} t0={w("i", "mirarla") - 0.6} t1={D("i") + 0.2} text="😍 GLENN + MAGGIE" color="#ffb0d0" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CuartoGranja t={t} />,
    chars: [
      carlBed(),
      C("lori", "Lori", 760, [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }, { t: w("j", "duda"), talk: 4 }], { facing: -1, y: 1560 }),
      C("rick", "Rick", 1040, [{ t: w("j", "rick"), talk: 2 }, { t: w("j", "rinda"), pose: "point", dur: 1.2 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("j", "salvar") - 0.4} t1={w("j", "rick") - 0.2} text="🌍 “¿PARA ESTE MUNDO?”" />
        <Card t={t} t0={w("j", "rinda") - 0.4} t1={D("j") + 0.2} text="✊ “NO TE RINDAS”" color="#7dff9a" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Granja t={t} night />,
    under: ({ t }) => (
      <W>
        <Auto x={kf(t, [w("k", "luces"), w("k", "camioneta") + 0.5], [1700, 1050])} y={1680} c="#6a6a72" s={1.2} />
        {t > w("k", "luces") ? <path d={`M ${kf(t, [w("k", "luces"), w("k", "camioneta") + 0.5], [1500, 850])} 1580 L ${kf(t, [w("k", "luces"), w("k", "camioneta") + 0.5], [700, 50])} 1450 L ${kf(t, [w("k", "luces"), w("k", "camioneta") + 0.5], [700, 50])} 1750 Z`} fill="#fff8c0" opacity={0.35} /> : null}
      </W>
    ),
    chars: [
      C("rick", "Rick", 200, [{ t: w("k", "luces"), expr: "surprise" }, { t: w("k", "solo"), expr: "sadness" }]),
      C("shane", "Shane", 1000, [hide(0), showAt(w("k", "baja")), { t: w("k", "baja"), walk: 620, dur: 2.4 }, { t: 0, expr: "sadness" }, { t: w("k", "baja"), rot: 6, dur: 0.3 }], { facing: -1, holding: () => <Bolsa /> }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={w("k", "cubierto")} x={kf(t, [w("k", "baja"), w("k", "baja") + 2.4], [1000, 620])} y={1420} s={0.7} seed={3} /><Sangre t={t} t0={w("k", "cubierto") + 0.2} x={kf(t, [w("k", "baja"), w("k", "baja") + 2.4], [990, 610])} y={1500} s={0.6} seed={7} /></>,
    sfx: [{ t: w("k", "luces"), s: "engine", v: 0.7 }],
    overlay: ({ t }) => <Card t={t} t0={w("k", "solo") - 0.2} t1={D("k") + 0.2} text={t > w("k", "cubierto") ? "🩸 SOLO SHANE… CON SANGRE" : "❓ ¿Y OTIS?"} color={RED} />,
  },
  l: {
    bg: ({ t }) => <Granja t={t} night />,
    chars: [
      C("patricia", "Patricia", 260, [{ t: 0, talk: 2 }, { t: w("l", "derrumba"), pose: "cower", dur: 99 }, { t: w("l", "derrumba"), expr: "sadness" }]),
      C("shane", "Shane", 620, [{ t: w("l", "miente"), talk: 5 }, { t: w("l", "cubrio"), pose: "shrug", dur: 2 }, { t: 0, expr: "sadness" }], { facing: -1, holding: () => <Bolsa /> }),
    ],
    sfx: [{ t: w("l", "derrumba"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("l", "miente") - 0.2} t1={w("l", "derrumba") - 0.2} text={"🤥 SHANE MIENTE\n“SE SACRIFICÓ POR MÍ”"} color={RED} />
        <Card t={t} t0={w("l", "derrumba") - 0.1} t1={D("l") + 0.2} text="💔 PATRICIA SE DERRUMBA" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CuartoGranja t={t} />,
    chars: [
      carlBed([{ t: w("m", "vivir"), expr: "joy" }]),
      C("hershel", "Hershel", 700, [{ t: w("m", "opera"), pose: "point", dur: 99 }], { facing: -1, holding: () => <g stroke={INK} strokeWidth={3}><path d="M 0 0 L 50 -6 M 0 0 L 50 6" stroke="#c8c8d0" strokeWidth={6} /></g> }),
      C("lori", "Lori", 1000, [{ t: 0, expr: "sadness" }, { t: w("m", "bien"), expr: "joy" }, { t: w("m", "vivir"), pose: "cheer", dur: 2 }], { facing: -1 }),
    ],
    fx: ({ t }) => <W>{[0, 1, 2, 3, 4].map((i) => (t > w("m", "uno") + i * 0.35 ? <circle key={i} cx={980 + i * 26} cy={1220} r={9} fill="#8a8a96" stroke={INK} strokeWidth={3} /> : null))}</W>,
    sfx: [...burst(w("m", "uno"), 5, 0.35).map((t) => ({ t, s: "clank" as const, v: 0.4 })), { t: w("m", "vivir"), s: "chime", v: 0.8 }],
    overlay: ({ t }) => <Card t={t} t0={w("m", "respirador") - 0.2} t1={D("m") + 0.2} text={t > w("m", "vivir") ? "💚 CARL VA A VIVIR" : t > w("m", "pedazos") ? "🔩 SACA LOS ÚLTIMOS PEDAZOS" : "🫁 OPERACIÓN TODA LA NOCHE"} color={t > w("m", "vivir") ? "#7dff9a" : "#ffe14d"} />,
  },
  n: {
    bg: ({ t }) => <Bano t={t} hair={kf(t, [w("n", "rapa"), w("n", "vacia")], [0, 1])} />,
    chars: [
      C("zombi1", "", 760, [], { ghost: true, y: 1250 }),
      C("shane", "Shane", 300, [{ t: 0.1, walk: 360, dur: 1 }, { t: w("n", "mira"), face: 1 }, { t: w("n", "agarra"), pose: "pointUp", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("n", "vacia"), expr: "neutral" }, hide(w("n", "rapa") + 0.6)], { holding: (t) => (t > w("n", "agarra") ? <Maquina /> : null) }),
      C("shaneb", "Shane", 360, [hide(0), showAt(w("n", "rapa") + 0.6), { t: 0, face: 1 }, { t: 0, pose: "pointUp", dur: 99 }, { t: w("n", "vacia"), expr: "neutral" }, { t: w("n", "mismo"), pose: "stand" }], { holding: (t) => (t < w("n", "mismo") ? <Maquina /> : null) }),
    ],
    fx: ({ t }) => (
      <W>
        <g opacity={kf(t, [0.6, 1.0], [0, 1])}>
          <circle cx={730} cy={700} r={110} fill={t > w("n", "rapa") + 0.6 ? "#e0b890" : "#141418"} stroke={INK} strokeWidth={6} />
          <circle cx={730} cy={740} r={100} fill="#e0b890" stroke={INK} strokeWidth={6} />
          {t > w("n", "otis") && t < w("n", "rapa") + 0.6 ? <ellipse cx={680} cy={640} rx={36} ry={22} fill="#e8a080" stroke="#c3121e" strokeWidth={4} /> : null}
          <circle cx={695} cy={740} r={10} fill={INK} />
          <circle cx={765} cy={740} r={10} fill={INK} />
          <path d="M 700 800 L 760 800" stroke={INK} strokeWidth={6} />
          <rect x={600} y={840} width={260} height={200} rx={30} fill="#4a4a4a" stroke={INK} strokeWidth={6} />
        </g>
      </W>
    ),
    sfx: [{ t: w("n", "maquina"), s: "zap", v: 0.5 }, { t: w("n", "rapa"), s: "hum", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("n", "arranco") - 0.4} t1={w("n", "maquina") - 0.1} text="✊ DONDE OTIS LE ARRANCÓ EL PELO" color={RED} />
        <Card t={t} t0={w("n", "rapa") - 0.1} t1={D("n") + 0.2} text={t > w("n", "mismo") ? "😶 YA NO ES EL MISMO" : "💈 SE RAPA"} />
      </>
    ),
  },
};

export const w2c3: HorrorDef = {
  id: "w2c3",
  audio: T.audio,
  scenes,
  hook: "Shane le disparó a Otis… para SALVARSE él.",
  hookScene: "d",
  hookAt: w("d", "cae") + 0.6,
  hookSfx: "heartbeat",
  question: "¿Alguien va a descubrir lo que hizo Shane? 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T2 · CAP 3",
  dyn: true,
};
