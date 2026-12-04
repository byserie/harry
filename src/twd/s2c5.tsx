import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Blanco, Herida, Rifle, Sangre, fire } from "./weapons";
import { Caballo } from "./sets";
import { Arroyo, Atasco, Barranco, CasaRodante, CuartoGranja, Granja, GraneroRendija } from "./sets3";
import { C, Card, RED, W, fall, hide, jump, lie, showAt } from "./s2c1";
import data from "../data/w2c5.audio.json";

const T = tools(data, "w2c5");
const { w, D } = T;

export const Muneca: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <rect x={-14} y={-10} width={28} height={40} rx={8} fill="#e86a9a" />
    <circle cx={0} cy={-24} r={16} fill="#f4d8c0" />
    <path d="M -16 -30 q 16 -20 32 0" fill="#e8c860" />
    <rect x={-12} y={30} width={8} height={18} fill="#f4d8c0" />
    <rect x={4} y={30} width={8} height={18} fill="#f4d8c0" />
  </g>
);
const Rama: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={-6} y={-130} width={14} height={160} rx={5} fill="#6a4a2a" /></g>;
/** Flecha clavada en el costado (dentro de fx, coordenadas de mundo). */
const FlechaClavada: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = -20 }) => (
  <W><g transform={`translate(${x} ${y}) rotate(${rot})`} stroke={INK} strokeWidth={3}><line x1={-60} y1={0} x2={60} y2={0} stroke="#8a6a3a" strokeWidth={6} /><path d="M 60 -8 L 80 0 L 60 8 Z" fill="#c8c8d0" /><path d="M -60 0 l -14 -10 m 14 10 l -14 10" stroke="#e8e8e8" strokeWidth={4} /></g></W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <CuartoGranja t={t} tray={false} /> : <Granja t={t} />),
    under: ({ t }) => (t > w("a", "ahora") - 0.2 ? <W><g transform="scale(-1 1) translate(-1080 0)"><Caballo x={1080 - kf(t, [w("a", "caballo"), w("a", "caballo") + 3], [800, -200])} y={1640} t={t} run /></g></W> : null),
    chars: [
      C("lori", "Lori", 400, [{ t: 0, pose: "sad" }, { t: 0, expr: "sadness" }, hide(w("a", "ahora") - 0.2)]),
      C("daryl", "Daryl", 800, [hide(0), showAt(w("a", "daryl")), { t: 0, pose: "ride" }, { t: w("a", "caballo"), move: { x: -200 }, dur: 3 }], { facing: -1, y: 1470, holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: w("a", "caballo"), s: "step", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "sophia") - 0.2} t1={D("a") + 0.2} text="🐴 DARYL BUSCA A SOPHIA" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Arroyo t={t} hole={false} />,
    fx: ({ t }) => <W><Muneca x={kf(t, [0, w("b", "muñeca")], [900, 640])} y={1520 + Math.sin(t * 3) * 6} s={kf(t, [w("b", "muñeca") - 0.2, w("b", "muñeca") + 0.3], [1, 2])} /></W>,
    chars: [C("daryl", "Daryl", 300, [{ t: w("b", "flotando"), walk: 460, dur: 0.8 }, { t: w("b", "muñeca"), pose: "cower", dur: 1.5 }, { t: w("b", "sonrie"), expr: "joy" }], { holding: () => <Ballesta /> })],
    sfx: [{ t: w("b", "muñeca"), s: "sparkle", v: 0.7 }],
    overlay: ({ t }) => <Card t={t} t0={w("b", "muñeca") - 0.2} t1={D("b") + 0.2} text={t > w("b", "cerca") - 0.1 ? "🧸 ¡ESTÁ CERCA!" : "🧸 LA MUÑECA DE SOPHIA"} color="#7dff9a" />,
  },
  c: {
    bg: ({ t }) => <Barranco t={t} snake={kf(t, [w("c", "serpiente") - 0.2, w("c", "serpiente") + 0.2], [0, 1])} />,
    under: ({ t }) => <W><g transform={`translate(180 0) rotate(${kf(t, [w("c", "patas"), w("c", "patas") + 0.3, w("c", "tira") + 0.3, w("c", "tira") + 0.6], [0, -25, -25, 0])} 0 1000)`}><Caballo x={0} y={1000} t={t} /></g></W>,
    chars: [
      C("daryl", "Daryl", 180, [{ t: 0, pose: "ride" }, { t: w("c", "serpiente"), expr: "surprise" }, { t: w("c", "tira"), rot: 360, dur: 0.6 }, { t: w("c", "tira"), move: { x: 420, y: 1150 }, dur: 0.4 }, { t: w("c", "rodando"), rot: 1080, dur: 2 }, { t: w("c", "rodando"), move: { x: 760, y: 1560 }, dur: 2 }, { t: w("c", "rio"), rot: 1170, dur: 0.3 }], { y: 850, holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: w("c", "serpiente"), s: "hiss", v: 0.8 }, { t: w("c", "patas"), s: "roar", v: 0.4 }, { t: w("c", "rodando"), s: "crash", v: 0.6 }, { t: w("c", "rio"), s: "splash", v: 1 }],
    shake: [[w("c", "rio"), 0.7, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "serpiente") - 0.2} t1={w("c", "tira") - 0.1} text="🐍 ¡UNA SERPIENTE!" color={RED} />
        <Card t={t} t0={w("c", "rodando") - 0.2} t1={D("c") + 0.2} text="⬇️ CAE AL BARRANCO" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Barranco t={t} />,
    chars: [C("daryl", "Daryl", 700, [lie(90), { t: 0, expr: "sleep" }, { t: w("d", "siente"), expr: "surprise" }, { t: w("d", "sangrando"), expr: "anger" }], { facing: -1 })],
    fx: ({ t }) => (
      <>
        <FlechaClavada x={760} y={1560} rot={-70} />
        <Herida t={t} t0={w("d", "clavo")} x={760} y={1570} s={1.3} />
        <Sangre t={t} t0={w("d", "clavo") + 0.1} x={770} y={1560} s={1.1} seed={2} until={w("d", "lado", 1) + 0.5} />
        <W>{t > w("d", "sangrando") ? <ellipse cx={780} cy={1600} rx={kf(t, [w("d", "sangrando"), w("d", "sangrando") + 2], [10, 120])} ry={20} fill="#c3121e" opacity={0.6} /> : null}</W>
      </>
    ),
    sfx: [{ t: w("d", "clavo"), s: "hit", v: 0.9 }, { t: w("d", "helada"), s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "flechas") - 0.3} t1={w("d", "sangrando") - 0.2} text="🏹 SU PROPIA FLECHA" color={RED} />
        <Card t={t} t0={w("d", "sangrando") - 0.2} t1={D("d") + 0.2} text="🩸 DE LADO A LADO" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Barranco t={t} />,
    chars: [
      C("daryl", "Daryl", 700, [{ t: 0, rot: 90, dur: 0.01 }, { t: w("e", "arranca") - 0.3, rot: 0, dur: 0.5 }, { t: w("e", "arranca"), pose: "cower", dur: 2.4 }, { t: w("e", "trepar"), walk: 560, dur: 0.6 }, { t: w("e", "trepar") + 0.6, move: { x: 480, y: 1300 }, dur: 1.6 }, { t: w("e", "trepar") + 0.6, pose: "armsUp", dur: 1.6 }, { t: w("e", "resbala"), rot: -200, dur: 0.6 }, { t: w("e", "resbala"), move: { x: 880, y: 1560 }, dur: 0.6 }, { t: w("e", "golpea"), rot: -270, dur: 0.2 }, { t: w("e", "golpea"), expr: "sleep" }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        {t < w("e", "resbala") ? <Herida t={t} t0={0} x={kf(t, [w("e", "trepar"), w("e", "trepar") + 0.6, w("e", "trepar") + 2.2], [690, 560, 480])} y={kf(t, [w("e", "trepar") + 0.6, w("e", "trepar") + 2.2], [1450, 1190])} s={1.2} /> : null}
        <Sangre t={t} t0={w("e", "roca")} x={930} y={1500} s={0.9} seed={7} />
      </>
    ),
    sfx: [{ t: w("e", "arranca"), s: "scratch", v: 0.7 }, { t: w("e", "resbala"), s: "whoosh", v: 0.8 }, { t: w("e", "golpea"), s: "hit", v: 1 }],
    shake: [[w("e", "golpea"), 0.7, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("e", "venda") - 0.2} t1={w("e", "trepar") - 0.1} text="🩹 SE VENDA CON LA MANGA" />
        <Card t={t} t0={w("e", "golpea") - 0.1} t1={D("e") + 0.2} text="💥 LA CABEZA CONTRA UNA ROCA" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Barranco t={t} />,
    chars: [
      C("daryl", "Daryl", 700, [lie(90), { t: 0, expr: "sleep" }, { t: w("f", "merle"), expr: "sadness" }], { facing: -1 }),
      C("merle", "Merle (alucinación)", 400, [hide(0), showAt(w("f", "merle")), { t: w("f", "burla"), talk: 5 }, { t: w("f", "idiota"), pose: "point", dur: 1.5 }, { t: 0, expr: "joy" }], { opacity: 0.6 }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={0} x={760} y={1560} s={0.8} seed={2} /><FlechaClavada x={760} y={1560} rot={-70} /></>,
    sfx: [{ t: w("f", "merle"), s: "whoosh", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "real") - 0.3} t1={w("f", "burla") - 0.2} text="👻 UNA ALUCINACIÓN" />
        <Card t={t} t0={w("f", "idiota") - 0.2} t1={D("f") + 0.2} text={"🗯️ “ES UNA NENA QUE NI ES TUYA”"} color={RED} size={62} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Barranco t={t} />,
    chars: [
      C("daryl", "Daryl", 700, [{ t: 0, rot: 90, dur: 0.01 }, { t: 0, expr: "surprise" }, { t: w("g", "patea"), rot: 0, dur: 0.4 }, { t: w("g", "rama") + 0.3, pose: "armsUp", dur: 0.3 }, { t: w("g", "aplasta"), pose: "point", dur: 0.3 }, { t: w("g", "aplasta") + 0.3, pose: "armsUp", dur: 0.3 }, { t: w("g", "golpes"), pose: "point", dur: 0.4 }, { t: 0.2, expr: "anger" }], { facing: -1, holding: (t) => (t > w("g", "rama") ? <Rama /> : null) }),
      C("zombi1", "", 820, [{ t: 0, rot: 60, dur: 0.01 }, { t: w("g", "patea"), rot: 90, dur: 0.3 }, { t: w("g", "patea"), move: { x: 560 }, dur: 0.3 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <FlechaClavada x={t < w("g", "patea") ? 760 : 720} y={t < w("g", "patea") ? 1560 : 1460} rot={t < w("g", "patea") ? -70 : 10} />
        <Sangre t={t} t0={w("g", "mordiendole")} x={860} y={1570} s={0.6} seed={1} />
        <Sangre t={t} t0={w("g", "aplasta")} x={480} y={1570} s={1} seed={4} />
        <Sangre t={t} t0={w("g", "golpes")} x={500} y={1560} s={1.3} seed={8} />
      </>
    ),
    sfx: [{ t: w("g", "muerto"), s: "roar", v: 0.7 }, { t: w("g", "patea"), s: "hit", v: 0.8 }, { t: w("g", "aplasta"), s: "hit", v: 1 }, { t: w("g", "golpes"), s: "hit", v: 1 }],
    shake: [[w("g", "aplasta"), 0.5, 0.2], [w("g", "golpes"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("g", "mordiendole") - 0.2} t1={w("g", "patea") - 0.1} text="🦷 LE MUERDE LA BOTA" color={RED} />
        <Card t={t} t0={w("g", "aplasta") - 0.1} t1={D("g") + 0.2} text="🪵 ¡A RAMAZOS!" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Barranco t={t} />,
    chars: [
      C("daryl", "Daryl", 600, [{ t: 0, expr: "focus" }, { t: w("h", "arranca") - 0.2, pose: "cower", dur: 1.4 }, { t: w("h", "gritando"), expr: "anger" }, { t: w("h", "carga"), pose: "hold", dur: 0.6 }, { t: w("h", "dispara") - 0.2, pose: "point", dur: 2 }], { holding: (t) => <Ballesta k={kf(t, [w("h", "dispara"), w("h", "dispara") + 0.4], [1, 0])} /> }),
      C("zombi3", "", 1200, [{ t: 0, walk: 880, dur: 6 }, fall(w("h", "cabeza") - 0.2, 90)], { facing: -1 }),
      C("zombi1", "", 420, [lie(90)], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        {t < w("h", "arranca") + 0.3 ? <FlechaClavada x={620} y={1430} rot={10} /> : null}
        <Herida t={t} t0={w("h", "arranca") + 0.3} x={620} y={1430} s={1.3} />
        <Sangre t={t} t0={w("h", "arranca") + 0.3} x={630} y={1430} s={1.2} seed={3} until={w("h", "carga")} />
        <Sangre t={t} t0={w("h", "cabeza") - 0.2} x={900} y={1330} s={0.9} seed={6} />
      </>
    ),
    sfx: [{ t: w("h", "otro"), s: "roar", v: 0.6 }, { t: w("h", "arranca") + 0.3, s: "scratch", v: 1 }, { t: w("h", "dispara"), s: "arrow", v: 1 }, { t: w("h", "cabeza") - 0.2, s: "hit", v: 0.8 }],
    shake: [[w("h", "arranca") + 0.3, 0.6, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "flechas") - 0.3} t1={w("h", "arranca") - 0.2} text="🚫🏹 SIN FLECHAS" />
        <Card t={t} t0={w("h", "arranca") - 0.1} t1={w("h", "carga") - 0.1} text="😫 SE ARRANCA LA FLECHA" color={RED} />
        <Card t={t} t0={w("h", "carga") - 0.1} t1={D("h") + 0.2} text="🎯 Y SE LA DISPARA AL MUERTO" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => (t < w("i", "arriba") - 0.2 ? <Barranco t={t} /> : <Granja t={t} />),
    chars: [
      C("daryl", "Daryl", 700, [{ t: 0, move: { x: 300, y: 600 }, dur: w("i", "arriba") - 0.3 }, { t: 0, pose: "armsUp", dur: w("i", "arriba") - 0.3 }, { t: 0, expr: "anger" }, jump(w("i", "arriba") - 0.2, 1200, 1600), { t: w("i", "camina") - 0.4, walk: 700, dur: 3 }, { t: w("i", "camina") - 0.4, rot: 5, dur: 0.4 }], { facing: -1, y: 1500, holding: (t) => (t > w("i", "arriba") ? <Muneca x={10} y={10} s={0.9} /> : null) }),
    ],
    fx: ({ t }) =>
      t > w("i", "orejas") - 0.2 ? (
        <W>
          <g transform={`translate(${kf(t, [w("i", "camina") - 0.4, w("i", "camina") + 2.6], [1200, 700])} 1405)`} stroke={INK} strokeWidth={3}>
            <path d="M -40 0 Q 0 40 40 0" fill="none" stroke="#c8b080" strokeWidth={4} />
            {[-30, -15, 0, 15, 30].map((d) => <ellipse key={d} cx={d} cy={14 + Math.abs(d) * -0.3 + 10} rx={8} ry={12} fill="#9ab878" />)}
          </g>
          <circle cx={kf(t, [w("i", "camina") - 0.4, w("i", "camina") + 2.6], [1200, 700])} cy={1420} r={20} fill="#c3121e" opacity={0.7} />
        </W>
      ) : null,
    sfx: [{ t: w("i", "dientes"), s: "scratch", v: 0.6 }, { t: w("i", "camina"), s: "step", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "uñas") - 0.3} t1={w("i", "arriba") - 0.2} text="🧗 TREPA CON LAS UÑAS" />
        <Card t={t} t0={w("i", "orejas") - 0.2} t1={D("i") + 0.2} text="👂 UN COLLAR DE OREJAS" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Atasco t={t} rv={0} />,
    under: () => <W><CasaRodante x={320} y={1620} t={0} /></W>,
    chars: [
      C("andrea", "Andrea", 260, [{ t: w("j", "figura"), pose: "point", dur: 1.2 }, { t: w("j", "muerto"), expr: "surprise" }, { t: w("j", "rifle"), pose: "hold", dur: 99 }], { y: 1290, holding: (t) => (t > w("j", "rifle") ? <Rifle /> : null) }),
      C("daryl", "¿?", 1300, [{ t: w("j", "sale") - 0.3, walk: 900, dur: 5 }, { t: 0, rot: 8 }, { t: 0, pose: "sad" }], { facing: -1 }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={0} x={kf(t, [w("j", "sale") - 0.3, w("j", "sale") + 4.7], [1300, 900])} y={1430} s={0.7} seed={3} /><Sangre t={t} t0={0} x={kf(t, [w("j", "sale") - 0.3, w("j", "sale") + 4.7], [1300, 900])} y={1350} s={0.5} seed={8} /></>,
    sfx: [{ t: w("j", "rifle"), s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("j", "figura") - 0.2} t1={w("j", "cree") - 0.2} text="👀 ALGO SALE DEL BOSQUE" />
        <Card t={t} t0={w("j", "muerto") - 0.2} t1={D("j") + 0.2} text="🧟❓ “¡ES UN MUERTO!”" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Atasco t={t} rv={0} />,
    under: () => <W><CasaRodante x={320} y={1620} t={0} /></W>,
    chars: [
      C("andrea", "Andrea", 260, [{ t: 0, pose: "hold", dur: 99 }, { t: w("k", "roza"), expr: "surprise" }], { y: 1290, holding: (t) => <Rifle k={fire(t, [w("k", "dispara")])} /> }),
      C("rick", "Rick", 560, [{ t: 0, walk: 640, dur: 0.6, run: true }, { t: 0.2, pose: "armsUp", dur: 1.6 }, { t: 0.2, talk: 1.2 }]),
      C("daryl", "Daryl", 900, [{ t: 0, rot: 8 }, { t: 0, pose: "sad" }, { t: w("k", "roza"), expr: "sleep" }, fall(w("k", "cae"), 90, 0.5)], { facing: -1 }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={w("k", "roza") - 0.1} x={900} y={1310} s={0.7} seed={2} until={w("k", "cae") + 0.3} /><Herida t={t} t0={w("k", "cae") + 0.4} x={760} y={1580} s={1} /></>,
    sfx: [{ t: w("k", "dispara"), s: "shot", v: 1 }],
    shake: [[w("k", "dispara"), 0.8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Blanco t={t} t0={w("k", "dispara")} d={0.4} />
        <Card t={t} t0={0.1} t1={w("k", "andrea") - 0.1} text="🗣️ “¡NO DISPARES!”" />
        <Card t={t} t0={w("k", "roza") - 0.2} t1={D("k") + 0.2} text="💥 LA BALA LE ROZA LA CABEZA" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CuartoGranja t={t} />,
    chars: [
      C("daryl", "Daryl", 430, [{ t: 0, rot: -90, dur: 0.01 }, { t: 0, expr: "sleep" }, { t: w("l", "despierta"), expr: "neutral" }, { t: w("l", "encontre"), talk: 3 }, { t: w("l", "viva"), expr: "joy" }], { y: 1300 }),
      C("hershel", "Hershel", 760, [{ t: w("l", "cose"), pose: "point", dur: 3 }], { facing: -1, holding: () => <g stroke={INK} strokeWidth={3}><path d="M 0 0 q 20 -20 40 0" fill="none" stroke="#c8c8d0" strokeWidth={4} /></g> }),
    ],
    fx: ({ t }) => (
      <W>
        <rect x={360} y={1270} width={110} height={30} rx={8} fill="#f4f4f0" stroke={INK} strokeWidth={3} />
        <rect x={180} y={1270} width={50} height={40} rx={8} fill="#f4f4f0" stroke={INK} strokeWidth={3} />
        {t > w("l", "muñeca") - 0.2 ? <Muneca x={540} y={1180} s={1.6} /> : null}
      </W>
    ),
    sfx: [{ t: w("l", "muñeca"), s: "sparkle", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("l", "cose") - 0.2} t1={w("l", "despierta") - 0.1} text="🪡 PUNTOS EN EL COSTADO Y LA CABEZA" size={60} />
        <Card t={t} t0={w("l", "muñeca") - 0.2} t1={D("l") + 0.2} text="🧸 “SOPHIA ESTÁ VIVA”" color="#7dff9a" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => (t < w("m", "mira") - 0.2 ? <Granja t={t} night /> : <GraneroRendija t={t} k={kf(t, [w("m", "decenas") - 0.3, w("m", "decenas") + 0.4], [0.2, 1])} />),
    chars: [
      C("glenn", "Glenn", 200, [{ t: 0.2, walk: 820, dur: 3 }, { t: w("m", "ruidos"), expr: "surprise" }, { t: w("m", "ruidos"), face: 1 }, hide(w("m", "mira") - 0.2)]),
    ],
    sfx: [{ t: w("m", "ruidos"), s: "roar", v: 0.5 }, { t: w("m", "decenas"), s: "roar", v: 0.8 }, { t: w("m", "decenas"), s: "heartbeat", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("m", "granero") - 0.2} t1={w("m", "mira") - 0.2} text="🔊 RUIDOS EN EL GRANERO" />
        <Card t={t} t0={w("m", "decenas") - 0.1} t1={D("m") + 0.2} text={t > w("m", "hershel") ? "😨 ¡HERSHEL LOS GUARDA!" : "🧟🧟🧟 DECENAS DE MUERTOS"} color={RED} />
      </>
    ),
  },
};

export const w2c5: HorrorDef = {
  id: "w2c5",
  audio: T.audio,
  scenes,
  hook: "Daryl se clavó su PROPIA flecha.",
  hookScene: "d",
  hookAt: w("d", "sangrando") + 0.5,
  hookSfx: "hit",
  question: "¿Glenn le va a contar a todos lo del granero? 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T2 · CAP 5",
  dyn: true,
};
