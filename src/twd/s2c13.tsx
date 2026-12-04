import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Escopeta, Pistola, Rifle, Sangre, burst, fire } from "./weapons";
import { Auto, CampoNoche, CasaRodante, Granja, Ruta } from "./sets3";
import { Bosque, MiniZ } from "./sets2";
import { C, Card, Moto, RED, W, fall, hide, jump, lie, showAt } from "./s2c1";
import data from "../data/w2c13.audio.json";

const T = tools(data, "w2c13");
const { w, D } = T;

const Antorcha: React.FC<{ t: number }> = ({ t }) => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-5} width={70} height={10} fill="#7a4a2a" />
    <path d={`M 70 0 q 10 ${-30 - Math.sin(t * 12) * 8} 26 -40 q -2 24 8 40 Z`} fill="#ff9a2a" />
  </g>
);
const Espada: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-6} y={-6} width={30} height={12} fill="#2a2a2e" />
    <path d="M 24 -5 L 150 -12 L 160 0 L 24 5 Z" fill="#e8eef4" />
  </g>
);
const Cadena: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => (
  <path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.max(y1, y2) + 60} ${x2} ${y2}`} stroke="#6a6a72" strokeWidth={8} strokeDasharray="14 6" fill="none" />
);
const Prision: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k} stroke={INK} strokeWidth={4}>
    <rect x={500} y={1080} width={460} height={140} fill="#8a8a90" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={520 + i * 72} y={1120} width={20} height={40} fill="#3a3a42" />)}
    <rect x={460} y={980} width={60} height={240} fill="#9a9aa0" />
    <rect x={940} y={980} width={60} height={240} fill="#9a9aa0" />
    <path d="M 450 980 L 490 940 L 530 980 Z M 930 980 L 970 940 L 1010 980 Z" fill="#6a6a70" />
    {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={380 + i * 36} y1={1180} x2={380 + i * 36} y2={1260} stroke="#5a5a62" strokeWidth={3} />)}
    <line x1={380} y1={1190} x2={1100} y2={1190} stroke="#5a5a62" strokeWidth={3} />
  </g>
);
/** horda: muchos muertos chiquitos */
const Horda: React.FC<{ t: number; n: number; y?: number; s?: number }> = ({ t, n, y = 1300, s = 0.8 }) => (
  <W>{Array.from({ length: Math.round(n) }).map((_, i) => <MiniZ key={i} x={-440 + ((i * 89 + t * 40) % 1960)} y={y + (i % 5) * 34} t={t} i={i} s={s} />)}</W>
);
const Llamas: React.FC<{ t: number; x: number; y: number; s?: number }> = ({ t, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-20 + i * 20} 0 q ${-10 + Math.sin(t * 10 + i) * 6} -40 ${4 + i * 4} ${-70 - Math.sin(t * 8 + i) * 14} q 14 40 20 70 Z`} fill={i === 1 ? "#ffe066" : "#ff7a2a"} />)}
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampoNoche t={t} cow={false} />,
    fx: ({ t }) => <Horda t={t} n={kf(t, [w("a", "horda") - 0.3, D("a")], [0, 40])} />,
    chars: [
      C("zshane", "", 700, [lie(90)]),
      C("rick", "Rick", 300, [{ t: 0, pose: "hold", dur: 99 }, { t: w("a", "horda"), look: -1 }, { t: w("a", "horda"), expr: "surprise" }], { y: 1700 }),
      C("carl", "Carl", 460, [{ t: 0, pose: "hold", dur: 99 }, { t: w("a", "horda"), expr: "surprise" }], { y: 1700, facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("a", "horda"), s: "roar", v: 1 }, { t: w("a", "bosque"), s: "rumble", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "horda") - 0.2} t1={D("a") + 0.2} text="🧟🧟🧟 UNA HORDA GIGANTE" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Granja t={t} night walkers={1} fire={kf(t, [w("b", "fuego"), w("b", "fuego") + 1.5], [0, 1])} />,
    under: ({ t }) => <W><CasaRodante x={kf(t, [w("b", "jimmy"), w("b", "jimmy") + 2], [-300, 660])} y={1290} t={t} s={1.1} /></W>,
    chars: [
      C("rick", "Rick", 1000, [{ t: w("b", "antorcha") - 0.6, pose: "hold", dur: 99 }, { t: w("b", "fuego") - 0.2, pose: "point", dur: 0.5 }, { t: 0, expr: "focus" }], { y: 960, holding: (t) => (t > w("b", "antorcha") - 0.6 ? <Antorcha t={t} /> : <Pistola />) }),
      C("carl", "Carl", 1110, [{ t: 0, expr: "surprise" }], { y: 960, facing: -1 }),
    ],
    fx: ({ t }) => <W>{t > w("b", "fuego") ? <><Llamas t={t} x={880} y={1200} s={1.6} /><Llamas t={t} x={1220} y={1210} s={1.6} /></> : null}</W>,
    sfx: [{ t: 0.2, s: "roar", v: 0.8 }, { t: w("b", "jimmy"), s: "engine", v: 0.8 }, { t: w("b", "fuego"), s: "fire", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("b", "jimmy") - 0.2} text="🏚️ RODEAN EL GRANERO" color={RED} />
        <Card t={t} t0={w("b", "jimmy") - 0.2} t1={w("b", "fuego") - 0.2} text="🚐 JIMMY TRAE LA CASA RODANTE" />
        <Card t={t} t0={w("b", "fuego") - 0.2} t1={D("b") + 0.2} text="🔥 ¡FUEGO AL GRANERO!" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Granja t={t} night walkers={1} fire={1} />,
    under: ({ t }) => <W><CasaRodante x={660} y={1290} t={t} s={1.1} /></W>,
    chars: [
      C("rick", "Rick", 1000, [{ t: w("c", "saltan") - 0.1, move: { x: 640, y: 930 }, dur: 0.7 }, { t: w("c", "saltan") - 0.1, pose: "armsUp", dur: 0.7 }, { t: 0, expr: "focus" }], { y: 960 }),
      C("carl", "Carl", 1110, [{ t: w("c", "saltan") + 0.2, move: { x: 760, y: 930 }, dur: 0.7 }, { t: w("c", "saltan") + 0.2, pose: "armsUp", dur: 0.7 }, { t: 0, expr: "surprise" }], { y: 960 }),
    ],
    fx: ({ t }) => (
      <W>
        <Llamas t={t} x={880} y={1200} s={1.8} />
        <Llamas t={t} x={1220} y={1210} s={1.8} />
        {t > w("c", "queman") - 0.2 ? <><Llamas t={t} x={kf(t, [0.5, 3.5], [900, 820])} y={1300} s={0.9} /><Llamas t={t} x={kf(t, [0.5, 3.5], [1200, 1260])} y={1300} s={0.9} /></> : null}
      </W>
    ),
    sfx: [{ t: 0.1, s: "fire", v: 1 }, { t: w("c", "queman"), s: "roar", v: 0.9 }, { t: w("c", "saltan") + 0.6, s: "hit", v: 0.8 }, { t: w("c", "saltan") + 0.9, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "queman") - 0.2} t1={w("c", "saltan") - 0.2} text="🔥🧟 SE QUEMAN… Y SIGUEN" color={RED} />
        <Card t={t} t0={w("c", "saltan") - 0.2} t1={D("c") + 0.2} text="🦘 ¡SALTAN DEL TECHO!" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Granja t={t} night walkers={1} fire={1} />,
    under: ({ t }) => <W><CasaRodante x={560} y={1640} t={t} s={1.6} /></W>,
    chars: [
      C("jimmy", "Jimmy", 520, [{ t: 0, expr: "surprise" }, { t: w("d", "jimmy"), walk: 700, dur: 0.6, run: true }, fall(w("d", "devoran"), 90), { t: w("d", "devoran"), expr: "sleep" }]),
      C("zombi1", "", 1000, [{ t: w("d", "rompen") - 0.2, walk: 860, dur: 0.4 }, { t: w("d", "tiran"), move: { x: 760, y: 1560 }, dur: 0.4 }, { t: w("d", "tiran"), rot: 60, dur: 0.4 }, { t: w("d", "devoran"), pose: "armsUp", dur: 0.3 }, { t: w("d", "devoran") + 0.4, pose: "hold", dur: 0.3 }], { facing: -1 }),
      C("zombi2", "", 1200, [{ t: w("d", "rompen"), walk: 920, dur: 0.6 }, { t: w("d", "devoran") - 0.2, move: { x: 840, y: 1580 }, dur: 0.4 }, { t: w("d", "devoran") - 0.2, rot: 70, dur: 0.4 }], { facing: -1 }),
      C("zombi4", "", 200, [{ t: w("d", "jimmy"), walk: 560, dur: 1 }, { t: w("d", "devoran"), move: { x: 620, y: 1580 }, dur: 0.4 }, { t: w("d", "devoran"), rot: -70, dur: 0.4 }]),
    ],
    fx: ({ t }) => (
      <>
        <W>{burst(w("d", "rompen"), 10, 0.03).map((s, i) => (t > s ? <path key={i} d={`M ${300 + (t - s) * (i % 2 ? 160 : -160) + i * 8} ${1200 + (t - s) * 300 + (t - s) ** 2 * 600} l 16 -10 l 6 18 Z`} fill="#c8e0f0" stroke={INK} strokeWidth={2} opacity={Math.max(0, 1 - (t - s) * 0.7)} /> : null))}</W>
        <Sangre t={t} t0={w("d", "devoran")} x={720} y={1520} s={1.3} seed={4} />
        <Sangre t={t} t0={w("d", "devoran") + 0.5} x={680} y={1560} s={1.1} seed={6} />
      </>
    ),
    sfx: [{ t: w("d", "rompen"), s: "crash", v: 1 }, { t: w("d", "tiran"), s: "roar", v: 1 }, { t: w("d", "devoran"), s: "scratch", v: 1 }],
    shake: [[w("d", "rompen"), 0.6, 0.3], [w("d", "devoran"), 0.5, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "rompen") - 0.2} t1={w("d", "jimmy") - 0.2} text="💥 ROMPEN LA VENTANA" color={RED} />
        <Card t={t} t0={w("d", "devoran") - 0.2} t1={D("d") + 0.2} text="💀 JIMMY, DEVORADO" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Granja t={t} night walkers={1} fire={1} />,
    under: ({ t }) => (t > w("e", "daryl") - 0.2 && t < w("e", "andrea") - 0.2 ? <W><Moto x={kf(t, [w("e", "daryl") - 0.2, w("e", "andrea") - 0.2], [0, 700])} y={1640} t={t} /></W> : null),
    chars: [
      C("daryl", "Daryl", 0, [hide(0), showAt(w("e", "daryl") - 0.2), { t: w("e", "daryl") - 0.2, move: { x: 700 }, dur: w("e", "andrea") - w("e", "daryl") }, { t: 0, pose: "hold", dur: 99 }, hide(w("e", "andrea") - 0.2)], { y: 1540, holding: (t) => <Pistola k={fire(t, burst(w("e", "daryl"), 3, 0.5))} /> }),
      C("andrea", "Andrea", 400, [hide(0), showAt(w("e", "andrea") - 0.2), { t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "focus" }, hide(w("e", "hershel") - 0.2)], { holding: (t) => <Rifle k={fire(t, burst(w("e", "rifle"), 3, 0.5))} /> }),
      C("hershel", "Hershel", -60, [hide(0), showAt(w("e", "hershel") - 0.2), { t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "anger" }], { y: 1180, holding: (t) => <Escopeta k={fire(t, burst(w("e", "disparando"), 4, 0.6))} /> }),
      C("zombi2", "", 800, [{ t: 0.2, walk: 600, dur: 2 }, fall(w("e", "rifle") + 0.5, 90), showAt(w("e", "hershel") - 0.2), { t: w("e", "hershel") - 0.2, rot: 0, dur: 0.01 }, { t: w("e", "hershel") - 0.2, move: { x: 500 }, dur: 0.01 }, { t: w("e", "hershel"), walk: 200, dur: 1.4 }, fall(w("e", "disparando") + 0.6, 90)], { facing: -1 }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={w("e", "rifle") + 0.5} x={600} y={1300} s={0.9} seed={2} /><Sangre t={t} t0={w("e", "disparando") + 0.6} x={260} y={1300} s={0.9} seed={3} /></>,
    sfx: [...burst(w("e", "daryl"), 3, 0.5), ...burst(w("e", "rifle"), 3, 0.5), ...burst(w("e", "disparando"), 4, 0.6)].map((t) => ({ t, s: "shot" as const, v: 0.8 })),
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("e", "daryl") - 0.2} text="🔫 TODOS DISPARAN" color={RED} />
        <Card t={t} t0={w("e", "hershel") - 0.2} t1={D("e") + 0.2} text="🏠 HERSHEL, EN EL PORCHE" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Granja t={t} night walkers={1} fire={1} />,
    chars: [
      C("patricia", "Patricia", 200, [{ t: 0.1, walk: 500, dur: 1.4, run: true }, { t: w("f", "agarra"), expr: "surprise" }, { t: w("f", "muerde"), rot: 20, dur: 0.3 }, fall(w("f", "suelta") + 0.2, 90), { t: w("f", "suelta"), expr: "sleep" }]),
      C("beth", "Beth", 60, [{ t: 0.1, walk: 360, dur: 1.4, run: true }, { t: w("f", "tira"), move: { x: 300 }, dur: 0.4 }, { t: w("f", "tira"), pose: "point", dur: 1 }, { t: w("f", "suelta") + 0.3, walk: -200, dur: 1.2, run: true }, { t: 0, expr: "surprise" }]),
      C("zombi3", "", 900, [{ t: 0.4, walk: 620, dur: 1.2 }, { t: w("f", "agarra"), pose: "point", dur: 99 }, { t: w("f", "muerde") - 0.1, move: { x: 570 }, dur: 0.2 }, { t: w("f", "suelta") + 0.2, move: { x: 520, y: 1560 }, dur: 0.4 }, { t: w("f", "suelta") + 0.2, rot: 60, dur: 0.4 }], { facing: -1 }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={w("f", "muerde") + 0.05} x={520} y={1270} s={1.2} seed={5} /><Sangre t={t} t0={w("f", "muerde") + 0.6} x={530} y={1290} s={0.9} seed={8} /></>,
    sfx: [{ t: w("f", "agarra"), s: "roar", v: 0.9 }, { t: w("f", "muerde"), s: "hit", v: 1 }],
    shake: [[w("f", "muerde"), 0.6, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "muerde") - 0.2} t1={w("f", "tira") - 0.2} text="🩸 LE MUERDE EL CUELLO" color={RED} />
        <Card t={t} t0={w("f", "suelta") - 0.3} t1={D("f") + 0.2} text="💔 LA SUELTA PARA SALVARLA" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Granja t={t} night walkers={1} fire={1} />,
    under: ({ t }) => (t < w("g", "andrea") - 0.2 ? <W><Auto x={kf(t, [w("g", "camioneta"), w("g", "camioneta") + 2], [700, 1700])} y={1680} c="#6a8a5a" s={1.3} /></W> : null),
    chars: [
      C("tdog", "T-Dog", 300, [{ t: 0.1, walk: 560, dur: 0.8, run: true }, hide(w("g", "camioneta") + 0.1), { t: 0, pose: "hold", dur: 99 }]),
      C("lori", "Lori", 160, [{ t: 0.1, walk: 480, dur: 0.8, run: true }, hide(w("g", "camioneta") + 0.1)]),
      C("andrea", "Andrea", 400, [hide(0), showAt(w("g", "andrea") - 0.2), { t: 0, pose: "hold", dur: w("g", "vuelta") }, { t: w("g", "vuelta"), face: -1 }, { t: w("g", "fueron"), expr: "surprise" }, { t: w("g", "sola"), pose: "sad", dur: 99 }], { holding: (t) => (t < w("g", "vuelta") ? <Rifle k={fire(t, [w("g", "carol") - 0.1])} /> : <Rifle />) }),
      C("carol", "Carol", 700, [hide(0), showAt(w("g", "andrea") - 0.2), { t: 0, expr: "surprise" }, { t: w("g", "carol") + 0.4, walk: 1300, dur: 1.4, run: true }]),
      C("zombi1", "", 950, [hide(0), showAt(w("g", "andrea") - 0.2), { t: 0, pose: "armsUp", dur: 99 }, fall(w("g", "carol"), 90)], { facing: -1 }),
    ],
    fx: ({ t }) => <Sangre t={t} t0={w("g", "carol")} x={930} y={1300} s={0.9} seed={7} />,
    sfx: [{ t: w("g", "camioneta"), s: "engine", v: 0.9 }, { t: w("g", "carol") - 0.1, s: "shot", v: 1 }, { t: w("g", "sola"), s: "wind", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("g", "andrea") - 0.2} text="🛻 T-DOG SE LLEVA A LORI" />
        <Card t={t} t0={w("g", "andrea") - 0.2} t1={w("g", "fueron") - 0.2} text="🎯 ANDREA SALVA A CAROL" />
        <Card t={t} t0={w("g", "fueron") - 0.2} t1={D("g") + 0.2} text="😱 ANDREA QUEDA SOLA" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => (t < w("h", "amanecer") - 0.2 ? <CampoNoche t={t} cow={false} /> : <Bosque t={t} />),
    chars: [
      C("andrea", "Andrea", -100, [{ t: 0.1, walk: 400, dur: 2, run: true }, jump(w("h", "amanecer") - 0.2, 540), { t: w("h", "amanecer"), pose: "hold", dur: w("h", "cae") - w("h", "amanecer") }, { t: w("h", "rodean"), look: -1 }, { t: w("h", "rodean") + 0.6, look: 1 }, fall(w("h", "cae"), 90), { t: w("h", "agotada"), expr: "sleep" }, { t: 0, expr: "surprise" }], { holding: (t) => (t > w("h", "amanecer") - 0.2 && t < w("h", "cae") ? <Pistola k={fire(t, burst(w("h", "termina") - 0.6, 2, 0.4))} /> : null) }),
      C("zombi2", "", 1000, [hide(0), showAt(w("h", "rodean")), { t: w("h", "rodean"), walk: 820, dur: 3 }], { facing: -1 }),
      C("zombi5", "", 80, [hide(0), showAt(w("h", "rodean")), { t: w("h", "rodean"), walk: 260, dur: 3 }]),
    ],
    sfx: [{ t: w("h", "rodean"), s: "roar", v: 0.8 }, ...burst(w("h", "termina") - 0.6, 2, 0.4).map((t) => ({ t, s: "shot" as const, v: 0.8 })), { t: w("h", "bala") + 0.2, s: "clank", v: 0.9 }, { t: w("h", "cae"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("h", "rodean") - 0.2} text="🌲 CORRE TODA LA NOCHE" />
        <Card t={t} t0={w("h", "bala") - 0.4} t1={D("h") + 0.2} text="🔫 SIN BALAS" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("andrea", "Andrea", 360, [lie(90), { t: 0, expr: "surprise" }]),
      C("zombi2", "", 760, [{ t: w("i", "encima") - 0.3, move: { x: 500, y: 1480 }, dur: 0.4 }, { t: w("i", "encima") - 0.3, rot: 50, dur: 0.4 }, hide(w("i", "corta"))], { facing: -1 }),
      C("zombi2", "", 500, [hide(0), showAt(w("i", "corta")), { t: 0, rot: 50 }, fall(w("i", "corta") + 0.1, 90)], { y: 1480, facing: -1 }),
      C("michonne", "¿?", 900, [hide(0), showAt(w("i", "espada") - 0.2), { t: w("i", "espada") - 0.2, move: { x: 640 }, dur: 0.3 }, { t: w("i", "corta") - 0.15, pose: "point", dur: 0.6 }], { facing: -1, holding: () => <Espada /> }),
    ],
    fx: ({ t }) => (
      <>
        <W>{t > w("i", "corta") ? <g transform={`translate(${kf(t, [w("i", "corta"), w("i", "corta") + 0.8], [500, 760])} ${kf(t, [w("i", "corta"), w("i", "corta") + 0.4, w("i", "corta") + 0.8], [1300, 1150, 1600])}) rotate(${(t - w("i", "corta")) * 600})`}><circle r={46} fill="#8aa868" stroke={INK} strokeWidth={5} /><circle cx={-14} cy={-6} r={6} fill="#f0f0d0" /><circle cx={14} cy={-6} r={6} fill="#f0f0d0" /></g> : null}</W>
        <Sangre t={t} t0={w("i", "corta")} x={520} y={1300} s={1.3} seed={9} />
        {t > w("i", "corta") - 0.1 && t < w("i", "corta") + 0.25 ? <W><path d="M 380 1240 Q 560 1180 720 1320" stroke="#fff" strokeWidth={14} fill="none" opacity={0.8} /></W> : null}
      </>
    ),
    sfx: [{ t: w("i", "encima"), s: "roar", v: 1 }, { t: w("i", "corta") - 0.1, s: "whoosh", v: 1 }, { t: w("i", "corta"), s: "hit", v: 1 }],
    shake: [[w("i", "corta"), 0.6, 0.3]],
    overlay: ({ t }) => <Card t={t} t0={w("i", "espada") - 0.2} t1={D("i") + 0.2} text="⚔️ ¡UNA ESPADA!" color={RED} size={100} />,
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("andrea", "Andrea", 200, [{ t: 0, move: { y: 1660 }, dur: 0.01 }, { t: 0, expr: "surprise" }, { t: 0.1, look: 1 }]),
      C("michonne", "¿?", 560, [{ t: 0, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Espada /> }),
      C("zombi1", "", 760, [hide(0), showAt(w("j", "dos")), { t: 0, pose: "sad", dur: 99 }], { facing: -1 }),
      C("zombi3", "", 900, [hide(0), showAt(w("j", "dos") + 0.3), { t: 0, pose: "sad", dur: 99 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <W>
        <path d="M 470 1140 Q 560 1060 650 1140 L 640 1220 L 480 1220 Z" fill="#3a2a2a" opacity={kf(t, [0, w("j", "encapuchada")], [0, 0.9])} stroke={INK} strokeWidth={4} />
        {t > w("j", "encadenados") - 0.3 ? <><Cadena x1={600} y1={1320} x2={740} y2={1240} /><Cadena x1={600} y1={1320} x2={880} y2={1240} /></> : null}
        {t > w("j", "brazos") - 0.2 ? [760, 900].map((x) => <rect key={x} x={x - 30} y={1250} width={60} height={14} fill="#5a1a1a" />) : null}
        {t > w("j", "mandibula") - 0.2 ? [760, 900].map((x) => <rect key={x} x={x - 20} y={1170} width={40} height={18} fill="#5a1a1a" />) : null}
      </W>
    ),
    sfx: [{ t: w("j", "encadenados"), s: "clank", v: 0.9 }, { t: w("j", "dos"), s: "roar", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("j", "encadenados") - 0.2} text="🧥 UNA FIGURA ENCAPUCHADA" />
        <Card t={t} t0={w("j", "encadenados") - 0.2} t1={D("j") + 0.2} text={t > w("j", "mascotas") - 0.3 ? "⛓️ ¡COMO MASCOTAS!" : "⛓️ DOS MUERTOS ENCADENADOS"} color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruta t={t} night />,
    under: () => <W><Auto x={900} y={1700} c="#6a8a5a" s={1.3} /><Auto x={-200} y={1700} c="#3a5a8a" s={1.2} /></W>,
    chars: [
      C("rick", "Rick", 540, [{ t: w("k", "confiesa"), talk: 8 }, { t: w("k", "infectados"), pose: "point", dur: 1 }, { t: 0, expr: "sadness" }]),
      C("lori", "Lori", 300, [{ t: w("k", "infectados"), expr: "surprise" }]),
      C("carl", "Carl", 180, [{ t: w("k", "vuelve"), expr: "surprise" }]),
      C("glenn", "Glenn", 780, [{ t: w("k", "infectados"), expr: "surprise" }], { facing: -1 }),
      C("daryl", "Daryl", 940, [{ t: w("k", "vuelve"), expr: "surprise" }], { facing: -1 }),
    ],
    fx: ({ t }) => (t > w("k", "hospital") - 0.2 && t < w("k", "infectados") + 0.3 ? <W><g transform="translate(540 980)" opacity={0.9}><rect x={-160} y={-120} width={320} height={200} rx={20} fill="#e8f4f8" stroke={INK} strokeWidth={5} /><text x={0} y={10} fontSize={90} textAnchor="middle">🧪</text><text x={0} y={70} fontSize={30} fontWeight={800} textAnchor="middle" fill={INK}>CDC</text></g></W> : null),
    sfx: [{ t: w("k", "infectados"), s: "heartbeat", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "infectados") - 0.6} t1={w("k", "vuelve") - 0.2} text="☣️ TODOS ESTAMOS INFECTADOS" color={RED} />
        <Card t={t} t0={w("k", "vuelve") - 0.2} t1={D("k") + 0.2} text="🧟 EL QUE MUERE, VUELVE" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruta t={t} night />,
    under: ({ t }) => <W><g transform="translate(0 -330)"><Prision k={kf(t, [w("l", "prision") - 0.6, w("l", "prision") + 0.4], [0, 1])} /></g></W>,
    chars: [
      C("rick", "Rick", 540, [{ t: w("l", "grita"), talk: 4 }, { t: w("l", "grita"), pose: "point", dur: 1.4 }, { t: w("l", "democracia") - 0.3, pose: "angry", dur: 1.5 }, { t: 0, expr: "anger" }, { t: w("l", "lejos"), look: 1 }, { t: w("l", "lejos"), expr: "focus" }]),
      C("lori", "Lori", 300, [{ t: 0, expr: "surprise" }, { t: w("l", "miedo"), pose: "cower", dur: 1.5 }]),
      C("carl", "Carl", 160, [{ t: w("l", "lejos"), look: 1 }]),
      C("glenn", "Glenn", 780, [{ t: w("l", "democracia"), expr: "surprise" }], { facing: -1 }),
      C("daryl", "Daryl", 940, [{ t: w("l", "lejos"), face: 1 }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "democracia"), s: "boom", v: 0.6 }, { t: w("l", "prision"), s: "rumble", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("l", "quieren") - 0.2} t1={w("l", "democracia") - 0.3} text={"😠 “¿QUIEREN IRSE? VÁYANSE”"} color={RED} />
        <Card t={t} t0={w("l", "democracia") - 0.3} t1={w("l", "lejos") - 0.2} text={"⚖️ “ESTO NO ES UNA DEMOCRACIA”"} color={RED} />
        <Card t={t} t0={w("l", "prision") - 0.3} t1={D("l") + 0.2} text="🏢 UNA PRISIÓN…" />
      </>
    ),
  },
};

export const w2c13: HorrorDef = {
  id: "w2c13",
  audio: T.audio,
  scenes,
  hook: "Una horda de CIENTOS de muertos invadió la granja.",
  hookScene: "c",
  hookAt: w("c", "queman") + 0.6,
  hookSfx: "roar",
  question: "¿Quieren la Temporada 3? 👇",
  cta: "Sígueme para la Temporada 3 👆",
  part: "T2 · CAP 13",
  dyn: true,
};
