import React from "react";
import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia, HospitalPasillo, Pueblo } from "../twd/sets";
import { Auto, Ruta } from "../twd/sets3";
import { Ballesta, Pistola } from "../twd/weapons";
import { C, Card, RED, W, lie } from "../twd3/kit";
import { Botella, Katana, Prision } from "../twd3/sets4";
import { Reloj, Remedios } from "./sets5";
import data from "../data/w4c4.audio.json";

const T = tools(data, "w4c4");
const { w, D } = T;

const Colgados: React.FC<{ t: number; drop: number }> = ({ t, drop }) => (
  <W>
    {[300, 520, 760].map((x, i) => {
      const k = t > drop + i * 0.3 ? Math.min(1, (t - drop - i * 0.3) * 2.5) : 0;
      return (
        <g key={i} transform={`translate(${x} ${700 + k * 760})`} stroke="#141418" strokeWidth={4}>
          {k === 0 ? <line x1={0} y1={-700} x2={0} y2={0} stroke="#6a6a6a" strokeWidth={3} /> : null}
          <circle cx={0} cy={20} r={34} fill="#8ab07a" />
          <rect x={-30} y={52} width={60} height={110} rx={10} fill="#6a6a5a" />
          <circle cx={-12} cy={14} r={6} fill="#e4e6c4" />
          <circle cx={12} cy={14} r={6} fill="#e4e6c4" />
        </g>
      );
    })}
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Pueblo t={t} />,
    chars: [
      C("rick4", "Rick", 260, [{ t: w("a", "ahora"), walk: 420, dur: 2.4 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("carol4", "Carol", 60, [{ t: w("a", "ahora"), walk: 620, dur: 2.4 }]),
    ],
    sfx: [{ t: 0.2, s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚗 RICK Y CAROL, *SOLOS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [
      C("rick4", "Rick", 200, [{ t: w("b", "vuelvan") - 0.2, talk: 1.6 }]),
      C("carol4", "Carol", 380, [{ t: w("b", "enseña"), pose: "point", dur: 1.4 }, { t: w("b", "enseña"), talk: 1.4 }]),
      C("chico", "Sam", 640, [{ t: 0, expr: "surprise" }, { t: w("b", "nunca"), show: false }], { facing: -1 }),
      C("woodbury2", "Ally", 800, [{ t: 0, expr: "sadness" }, { t: w("b", "nunca"), show: false }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "nunca") - 0.2} text="🧑‍🤝‍🧑 SAM Y ALLY *PIDEN AYUDA*" />
        <Card t={t} t0={w("b", "nunca") - 0.2} t1={D("b") + 0.2} text="😟 *NUNCA VUELVEN*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [
      C("carol4", "Carol", 360, [{ t: 0.2, talk: 2.4 }, { t: w("c", "mirada"), pose: "sad", dur: 99 }, { t: w("c", "mirada"), expr: "sadness" }]),
      C("rick4", "Rick", 680, [{ t: w("c", "pregunta"), talk: 2 }, { t: w("c", "pregunta"), expr: "anger" }, { t: w("c", "hijo"), pose: "point", dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "pregunta") - 0.2} text="🦠 «SI NO, *NOS MATABA A TODOS*»" />
        <Card t={t} t0={w("c", "pregunta") - 0.2} t1={D("c") + 0.2} text="😠 «¿Y SI ERA *MI HIJO*?»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Pueblo t={t} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: w("d", "reloj"), expr: "sadness" }, { t: w("d", "reloj"), pose: "hold", dur: 2 }], { holding: (t) => (t > w("d", "reloj") ? <Reloj /> : null) }),
      C("carol4", "Carol", 120, [{ t: 0, expr: "sadness" }]),
      C("zombi5", "", 640, [lie(90), { t: 0, expr: "sleep" }], { y: 1560 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "rick") - 0.2} text="⌚ EL RELOJ *DE ALLY*" color={RED} />
        <Card t={t} t0={w("d", "rick") - 0.2} t1={D("d") + 0.2} text="🌍 EL MUNDO *ES CRUEL*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <HospitalPasillo t={t} />,
    fx: ({ t }) => <Colgados t={t} drop={w("e", "caen") - 0.2} />,
    chars: [
      C("daryl3", "Daryl", 120, [{ t: w("e", "techo"), look: -0.6 }, { t: w("e", "caen"), expr: "surprise" }], { holding: () => <Ballesta /> }),
      C("michonne", "Michonne", -60, [{ t: w("e", "caen"), expr: "surprise" }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: w("e", "caen"), s: "crash", v: 0.6 }, { t: w("e", "caen") + 0.4, s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "colgados") - 0.2} text="🏫 LA *FACULTAD*" />
        <Card t={t} t0={w("e", "colgados") - 0.2} t1={D("e") + 0.2} text="😱 MUERTOS *DEL TECHO*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <HospitalPasillo t={t} />,
    chars: [
      C("bob", "Bob", 400, [{ t: 0.3, pose: "hold", dur: 1.4 }, { t: w("f", "cae"), rot: -90, dur: 0.4 }, { t: w("f", "salva"), rot: 0, dur: 0.4 }, { t: w("f", "cae"), expr: "surprise" }], { holding: () => <Remedios /> }),
      C("zombi3", "", 720, [{ t: w("f", "cae"), walk: 560, dur: 0.6 }, { t: w("f", "salva") - 0.1, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("daryl3", "Daryl", 100, [{ t: w("f", "salva") - 0.3, walk: 300, dur: 0.3, run: true }, { t: w("f", "botella"), expr: "anger" }], { holding: () => <Ballesta /> }),
    ],
    fx: ({ t }) => (t > w("f", "botella") - 0.2 ? <W><g transform="translate(420 1500)"><Botella /></g></W> : null),
    sfx: [{ t: w("f", "cae"), s: "crash", v: 0.6 }, { t: w("f", "salva"), s: "arrow", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "cae") - 0.2} text="💊 *LOS REMEDIOS*" />
        <Card t={t} t0={w("f", "cae") - 0.2} t1={w("f", "botella") - 0.2} text="😨 *CASI LO MUERDEN*" color={RED} />
        <Card t={t} t0={w("f", "botella") - 0.2} t1={D("f") + 0.2} text="🍾 UNA *BOTELLA DE LICOR*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <HospitalPasillo t={t} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 2 }, { t: w("g", "cuello"), pose: "point", dur: 2.4 }]),
      C("bob", "Bob", 560, [{ t: 0, expr: "sadness" }, { t: w("g", "dejarla") - 0.6, talk: 1.6 }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "cuello"), s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "cuello") - 0.2} text="😡 «¿TODO *POR UNA BOTELLA*?»" color={RED} />
        <Card t={t} t0={w("g", "cuello") - 0.2} t1={D("g") + 0.2} text="⚠️ «SI TOMÁS… *TE MATO*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <HospitalPasillo t={t} />,
    chars: [
      C("bob", "Bob", 380, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 3 }, { t: 0, pose: "sad", dur: 99 }]),
      C("michonne", "Michonne", 640, [{ t: w("h", "hombro") - 0.4, walk: 470, dur: 0.6 }, { t: w("h", "hombro"), pose: "point", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "licor") - 0.2} text="😔 SIEMPRE *SOBREVIVÍA*" />
        <Card t={t} t0={w("h", "licor") - 0.2} t1={D("h") + 0.2} text="🤝 MICHONNE *LO ENTIENDE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <HospitalPasillo t={t} />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "anger" }], { holding: () => <Katana /> }),
      C("daryl3", "Daryl", 640, [{ t: w("i", "dejalo") - 0.6, talk: 1.2 }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "daryl", 1) - 0.2} text="🔎 *SIGUE BUSCANDO* AL GOBERNADOR" color={RED} />
        <Card t={t} t0={w("i", "daryl", 1) - 0.2} t1={D("i") + 0.2} text="🙅 «YA ESTÁ, *DEJALO*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Pueblo t={t} />,
    fx: () => <W><Auto x={800} y={1640} c="#8a6a4a" s={1.3} /></W>,
    chars: [
      C("rick4", "Rick", 260, [{ t: w("j", "mira"), talk: 2.6 }, { t: 0, expr: "sadness" }]),
      C("carol4", "Carol", 500, [{ t: 0, pose: "hold", dur: 1.4 }, { t: w("j", "prisión"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "mataría"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "prisión") - 0.2} text="📦 CARGAN *EL AUTO*" />
        <Card t={t} t0={w("j", "prisión") - 0.2} t1={D("j") + 0.2} text="🚫 «NO PODÉS *VOLVER*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("rick4", "Rick", 400, [{ t: 0, expr: "sadness" }, { t: w("k", "rick", 1), walk: 1400, dur: 3.5 }]),
      C("carol4", "Carol", 640, [{ t: w("k", "dice"), talk: 1.8 }, { t: w("k", "rick", 1), expr: "sadness" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "rick", 1) - 0.2} text="💬 «NO SOS *EL MISMO*, RICK»" />
        <Card t={t} t0={w("k", "rick", 1) - 0.2} t1={D("k") + 0.2} text="💔 CAROL, *SOLA EN LA RUTA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Prision t={t} walkers={2} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0.2, walk: 420, dur: 1.4 }, { t: 0, expr: "sadness" }], { holding: () => <Remedios /> }),
      C("hershel3b", "Hershel", 700, [{ t: w("l", "sonrisa"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "contarle") - 0.2} text="💊 RICK VUELVE *CON REMEDIOS*" />
        <Card t={t} t0={w("l", "contarle") - 0.2} t1={D("l") + 0.2} text="😬 ¿CÓMO *SE LO CUENTA*?" />
      </>
    ),
  },
};

export const w4c4: HorrorDef = {
  id: "w4c4",
  audio: T.audio,
  scenes,
  hook: "Rick tuvo que decidir… qué hacer con CAROL.",
  hookScene: "k",
  hookAt: w("k", "rick", 1),
  hookSfx: "heartbeat",
  question: "¿Rick hizo bien en echar a Carol? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T4 · CAP 4",
  dyn: true,
};
