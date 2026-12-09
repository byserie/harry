import React from "react";
import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Celdas, Pasillo, Prision } from "../twd3/sets4";
import { Huerta, Remedios } from "./sets5";
import data from "../data/w4c5.audio.json";

const T = tools(data, "w4c5");
const { w, D } = T;

const Maquina: React.FC = () => (
  <W>
    <g transform="translate(820 1560)" stroke="#141418" strokeWidth={5}>
      <rect x={-60} y={-200} width={120} height={200} rx={10} fill="#b8c0c8" />
      <rect x={-40} y={-180} width={80} height={60} fill="#3a5a4a" />
      <path d="M -30 -150 l 14 0 l 8 -20 l 10 40 l 8 -20 l 20 0" stroke="#7dff9a" strokeWidth={4} fill="none" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("hershel3b", "Hershel", 300, [{ t: w("a", "ahora"), walk: 420, dur: 1.6 }, { t: 0, expr: "focus" }]),
      C("glenn4", "Glenn", 640, [lie(90), { t: 0, expr: "sleep" }], { y: 1540 }),
      C("sasha", "Sasha", 900, [lie(90), { t: 0, expr: "sleep" }], { y: 1540 }),
    ],
    sfx: [{ t: w("a", "graves"), s: "heartbeat", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🩺 HERSHEL, *SOLO* CON LOS ENFERMOS" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("hershel3b", "Hershel", 360, [{ t: w("b", "contesta"), talk: 2 }, { t: 0, expr: "joy" }]),
      C("woodbury1", "Caleb", 680, [lie(90), { t: 0, expr: "sadness" }, { t: 0.3, talk: 2.6 }], { y: 1540 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "contesta") - 0.2} text="🤒 «ANDATE, *TE VAS A CONTAGIAR*»" />
        <Card t={t} t0={w("b", "contesta") - 0.2} t1={D("b") + 0.2} text="🙏 «ALGUIEN *TIENE QUE QUEDARSE*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("hershel3b", "Hershel", 400, [{ t: 0.2, pose: "hold", dur: 1.6 }, { t: 0, expr: "joy" }, { t: w("c", "muere"), expr: "sadness" }]),
      C("woodbury2", "", 760, [lie(90), { t: 0, expr: "sleep" }], { y: 1540 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "muere") - 0.2} text="🍵 TÉ, BIBLIA *Y SONRISAS*" />
        <Card t={t} t0={w("c", "muere") - 0.2} t1={D("c") + 0.2} text="⏳ *CADA HORA* MUERE ALGUIEN" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Celdas t={t} />,
    fx: () => <Maquina />,
    chars: [
      C("glenn4", "Glenn", 640, [lie(90), { t: 0, expr: "sadness" }], { y: 1540 }),
      C("hershel3b", "Hershel", 300, [{ t: w("d", "conectan"), pose: "hold", dur: 1.6 }, { t: 0, expr: "focus" }]),
      C("lizzie", "Lizzie", 480, [{ t: w("d", "conectan"), pose: "point", dur: 1.6 }, { t: w("d", "salva"), expr: "joy" }]),
    ],
    sfx: [{ t: w("d", "ahoga"), s: "heartbeat", v: 0.8 }, { t: w("d", "conectan"), s: "zap", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "conectan") - 0.2} text="😮‍💨 GLENN *NO PUEDE RESPIRAR*" color={RED} />
        <Card t={t} t0={w("d", "conectan") - 0.2} t1={D("d") + 0.2} text="👧 LIZZIE, 10 AÑOS, *LO SALVA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Pasillo t={t} lights={[100]} />,
    chars: [
      C("maggie", "Maggie", 280, [{ t: 0.2, pose: "armsUp", dur: 0.4 }, { t: 0.9, pose: "armsUp", dur: 0.4 }, { t: 0, expr: "sadness" }]),
      C("hershel3b", "Hershel", 760, [{ t: w("e", "ama") - 0.4, talk: 2.4 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    fx: () => <W><g stroke="#2a2a32" strokeWidth={14}>{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={480 + i * 40} y1={900} x2={480 + i * 40} y2={1640} />)}</g></W>,
    sfx: [{ t: 0.2, s: "knock", v: 0.6 }, { t: 0.9, s: "knock", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "ama") - 0.2} text="🚪 MAGGIE *QUIERE ENTRAR*" />
        <Card t={t} t0={w("e", "ama") - 0.2} t1={D("e") + 0.2} text="❤️ «QUEDATE AFUERA, *VIVA*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Prision t={t} walkers={3} />,
    chars: [
      ...zs(5, 1400, 900, 0, 4),
      C("rick4", "Rick", 300, [{ t: 0.4, pose: "point", dur: 3 }, { t: 0, expr: "anger" }, { t: w("f", "necesito") - 0.4, talk: 1.4 }], { holding: () => <Pistola /> }),
      C("maggie", "Maggie", 480, [{ t: 0.6, pose: "point", dur: 3 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 100, [hide(0), showAt(w("f", "carl") - 0.2), { t: w("f", "carl"), walk: 160, dur: 0.6 }, { t: w("f", "suma"), pose: "point", dur: 3 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: 0.2, s: "crash", v: 0.6 }, { t: 0.8, s: "shot", v: 0.6 }, { t: 1.6, s: "shot", v: 0.6 }, { t: w("f", "suma"), s: "shot", v: 0.6 }],
    shake: [[0.2, 0.7, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "carl") - 0.2} text="💥 *LA CERCA SE ROMPE*" color={RED} />
        <Card t={t} t0={w("f", "carl") - 0.2} t1={D("f") + 0.2} text="🎯 «AHORA *TE NECESITO*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Prision t={t} walkers={3} />,
    chars: [
      ...zs(4, 1400, 950, 0, 4),
      C("rick4", "Rick", 300, [{ t: 0.2, talk: 2.6 }, { t: w("g", "disparan"), pose: "point", dur: 3 }], { holding: () => <Rifle /> }),
      C("carl3", "Carl", 480, [{ t: w("g", "rifle"), expr: "focus" }, { t: w("g", "disparan"), pose: "point", dur: 3 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("g", "disparan"), s: "shot", v: 0.6 }, { t: w("g", "disparan") + 0.6, s: "shot", v: 0.6 }, { t: w("g", "disparan") + 1.2, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "rifle") - 0.2} text="👨‍👦 «HOY *TE NECESITO*»" />
        <Card t={t} t0={w("g", "rifle") - 0.2} t1={D("g") + 0.2} text="🔫 PADRE E HIJO, *JUNTOS*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Pasillo t={t} />,
    chars: [
      C("hershel3b", "Hershel", 520, [{ t: 0, expr: "anger" }, { t: w("h", "pelea"), pose: "armsUp", dur: 0.5 }, { t: w("h", "pelea") + 0.8, pose: "armsUp", dur: 0.5 }, { t: w("h", "pierna"), pose: "armsUp", dur: 0.5 }, { t: w("h", "gana"), pose: "sad", dur: 99 }]),
      ...zs(2, -100, 340, 0, 2),
      ...zs(2, 1200, 720, 0, 2),
    ],
    sfx: [{ t: w("h", "pelea"), s: "hit", v: 0.7 }, { t: w("h", "pelea") + 0.8, s: "hit", v: 0.7 }, { t: w("h", "pierna"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pelea") - 0.2} text="🧟 *RODEAN A HERSHEL*" color={RED} />
        <Card t={t} t0={w("h", "pelea") - 0.2} t1={D("h") + 0.2} text="🦵 PELEA CON *SU PIERNA DE MADERA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("lizzie", "Lizzie", 420, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "joy" }]),
      C("zombi1", "", 760, [], { facing: -1 }),
      C("hershel3b", "Hershel", 120, [{ t: w("i", "hershel") - 0.2, expr: "surprise" }]),
    ],
    fx: () => <W><g stroke="#2a2a32" strokeWidth={14}>{Array.from({ length: 5 }).map((_, i) => <line key={i} x1={600 + i * 50} y1={1000} x2={600 + i * 50} y2={1640} />)}</g></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "hershel") - 0.2} text="🏷️ «TRANQUILO, *NO PASA NADA*»" />
        <Card t={t} t0={w("i", "hershel") - 0.2} t1={D("i") + 0.2} text="⚠️ NO ENTIENDE *EL PELIGRO*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("daryl3", "Daryl", 160, [{ t: 0.2, walk: 300, dur: 1 }], { holding: () => <Remedios /> }),
      C("glenn4", "Glenn", 560, [{ t: w("j", "salvan"), expr: "joy" }], { facing: -1 }),
      C("hershel3b", "Hershel", 820, [{ t: w("j", "sienta"), pose: "sit", dur: 99 }, { t: w("j", "llora"), expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "hershel") - 0.2} text="💊 *LLEGAN LOS REMEDIOS*" />
        <Card t={t} t0={w("j", "hershel") - 0.2} t1={D("j") + 0.2} text="😢 HERSHEL *LLORA EN SILENCIO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Prision t={t} walkers={1} />,
    under: ({ t }) => <Huerta t={t} pigs={0} />,
    chars: [
      C("rick4", "Rick", 360, [{ t: 0, expr: "sadness" }, { t: w("k", "arma"), pose: "hold", dur: 99 }], { holding: (t) => (t > w("k", "arma") ? <Pistola /> : null) }),
      C("carl3", "Carl", 560, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "rick", 1) - 0.2} text="🥀 LA HUERTA, *DESTRUIDA*" />
        <Card t={t} t0={w("k", "rick", 1) - 0.2} t1={D("k") + 0.2} text="🔫 RICK *VUELVE A ARMARSE*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Prision t={t} walkers={1} dusk />,
    chars: [
      C("rick4", "Rick", 320, [{ t: 0.2, talk: 2 }, { t: 0, expr: "sadness" }]),
      C("daryl3", "Daryl", 620, [{ t: w("l", "quieto"), expr: "sadness" }, { t: w("l", "quieto"), pose: "sad", dur: 99 }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "quieto") - 0.2} text="🗣️ RICK *LE CUENTA*" />
        <Card t={t} t0={w("l", "quieto") - 0.2} t1={D("l") + 0.2} text="💔 CAROL, *SU MEJOR AMIGA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Prision t={t} walkers={1} night />,
    chars: [
      C("gob4", "", 760, [{ t: 0, expr: "focus" }, { t: w("m", "parche"), look: -1 }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "parche"), s: "heartbeat", v: 0.8 }, { t: w("m", "gobernador"), s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "parche") - 0.2} text="👀 ALGUIEN *MIRA LA PRISIÓN*" color={RED} />
        <Card t={t} t0={w("m", "gobernador") - 0.2} t1={D("m") + 0.2} text="🏴‍☠️ *EL GOBERNADOR VOLVIÓ*" color={RED} />
      </>
    ),
  },
};

export const w4c5: HorrorDef = {
  id: "w4c5",
  audio: T.audio,
  scenes,
  hook: "La prisión se llenó de enfermos… y Hershel se quedó SOLO.",
  hookScene: "h",
  hookAt: w("h", "pelea"),
  hookSfx: "hit",
  question: "¿Hershel es el más valiente de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T4 · CAP 5",
  dyn: true,
};
