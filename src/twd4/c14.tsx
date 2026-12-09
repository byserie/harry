import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Cuchillo } from "../twd/weapons";
import { C, Card, RED, W } from "../twd3/kit";
import { Bebe, Negro } from "../twd3/sets4";
import { CasaCampo, Flor, Vias } from "./sets5";
import data from "../data/w4c14.audio.json";

const T = tools(data, "w4c14");
const { w, D } = T;

const Humo = ({ t }: { t: number }) => (
  <W>
    {Array.from({ length: 6 }).map((_, i) => (
      <circle key={i} cx={880 + Math.sin(t + i) * 30} cy={900 - ((t * 40 + i * 70) % 420)} r={40 + i * 8} fill="#5a5a60" opacity={0.5} />
    ))}
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Vias t={t} />,
    chars: [
      C("lizzie", "Lizzie", 180, [{ t: w("a", "ahora"), walk: 380, dur: 4 }]),
      C("mika", "Mika", 320, [{ t: w("a", "ahora"), walk: 520, dur: 4 }]),
      C("carol4", "Carol", 480, [{ t: w("a", "ahora"), walk: 680, dur: 4 }]),
      C("tyreese", "Tyreese", 660, [{ t: w("a", "ahora"), walk: 860, dur: 4 }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Bebe /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🛤️ CAMINO *A TERMINUS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CasaCampo t={t} />,
    chars: [
      C("carol4", "Carol", 380, [{ t: w("b", "dice") - 0.1, talk: 2.6 }, { t: 0, expr: "joy" }]),
      C("tyreese", "Tyreese", 680, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Bebe /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "dice") - 0.2} text="🏡 *UNA CASA PRECIOSA*" />
        <Card t={t} t0={w("b", "dice") - 0.2} t1={D("b") + 0.2} text="🌳 «PODRÍAMOS *QUEDARNOS*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaCampo t={t} dusk />,
    chars: [
      C("tyreese", "Tyreese", 380, [{ t: 0.2, talk: 5 }, { t: 0, expr: "sadness" }]),
      C("carol4", "Carol", 680, [{ t: w("c", "nudo"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ahora") - 0.2} text="😠 «QUERÍA *MATAR AL CULPABLE*»" />
        <Card t={t} t0={w("c", "ahora") - 0.2} t1={D("c") + 0.2} text="😰 CAROL, *CON UN NUDO*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaCampo t={t} />,
    chars: [
      C("zombi3", "", 760, [{ t: 0.2, walk: 700, dur: 3 }], { facing: -1 }),
      C("lizzie", "Lizzie", 520, [{ t: 0.3, pose: "wave", dur: 1.4 }, { t: 0, expr: "joy" }, { t: w("d", "grita") - 0.1, talk: 1.4 }, { t: w("d", "grita"), expr: "anger" }]),
      C("carol4", "Carol", 160, [{ t: w("d", "frena"), walk: 340, dur: 0.6 }, { t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "carol") - 0.2} text="🧟 LIZZIE *JUEGA CON UN MUERTO*" color={RED} />
        <Card t={t} t0={w("d", "carol") - 0.2} t1={D("d") + 0.2} text="😡 «¡*NO LE HAGAS DAÑO*!»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CasaCampo t={t} />,
    chars: [
      C("mika", "Mika", 420, [{ t: w("e", "dice") - 0.1, talk: 3 }, { t: 0, expr: "sadness" }]),
      C("carol4", "Carol", 700, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "dice") - 0.2} text="🧒 MIKA *ENTIENDE EL MUNDO*" />
        <Card t={t} t0={w("e", "dice") - 0.2} t1={D("e") + 0.2} text="⚠️ «LIZZIE *NO ESTÁ BIEN*»" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasaCampo t={t} />,
    chars: [
      C("lizzie", "Lizzie", 400, [{ t: 0.4, pose: "point", dur: 2 }, { t: w("f", "lizzie", 1), talk: 0.8 }, { t: 0, expr: "neutral" }], { holding: () => <Pistola /> }),
      C("carol4", "Carol", 660, [{ t: w("f", "dice") - 0.1, talk: 3 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.6, s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "dice") - 0.2} text="🎯 *CLASE DE TIRO*" />
        <Card t={t} t0={w("f", "dice") - 0.2} t1={D("f") + 0.2} text="🧠 «*NO SON PERSONAS*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaCampo t={t} dusk />,
    fx: ({ t }) => <Humo t={t} />,
    chars: [
      C("carol4", "Carol", 360, [{ t: w("g", "dice") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: 1 }),
      C("tyreese", "Tyreese", 560, [{ t: 0, expr: "joy" }], { facing: 1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "dice") - 0.2} text="💨 *HUMO A LO LEJOS*" />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={D("g") + 0.2} text="🙂 *VAN A ESTAR BIEN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CasaCampo t={t} />,
    chars: [
      C("carol4", "Carol", 160, [{ t: w("h", "encuentran"), expr: "surprise" }]),
      C("tyreese", "Tyreese", 320, [{ t: w("h", "encuentran"), expr: "surprise" }], { holding: () => <Bebe /> }),
      C("lizzie", "Lizzie", 700, [{ t: 0, expr: "joy" }], { facing: -1, holding: () => <Cuchillo /> }),
    ],
    sfx: [{ t: w("h", "mika"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "mika")} t1={D("h") + 0.3} />
        <Card t={t} t0={0.2} t1={w("h", "mika")} text="🔪 LIZZIE, *SONRIENDO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaCampo t={t} />,
    chars: [
      C("lizzie", "Lizzie", 640, [{ t: 0.2, talk: 3 }, { t: 0, expr: "joy" }, { t: w("i", "apunta"), pose: "point", dur: 2 }], { facing: -1 }),
      C("tyreese", "Tyreese", 200, [{ t: w("i", "apunta"), expr: "surprise" }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Bebe /> }),
      C("carol4", "Carol", 380, [{ t: w("i", "entienden"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "apunta") - 0.2} text="😶 «*VA A VOLVER*»" color={RED} />
        <Card t={t} t0={w("i", "apunta") - 0.2} t1={D("i") + 0.2} text="⚠️ *UN PELIGRO PARA TODOS*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaCampo t={t} />,
    fx: () => (
      <W>
        {[160, 260, 380, 820, 920].map((x, i) => <g key={i} transform={`translate(${x} 1680) scale(1.4)`}><Flor /></g>)}
      </W>
    ),
    chars: [
      C("lizzie", "Lizzie", 620, [{ t: w("j", "mirá"), look: 1 }, { t: 0, expr: "joy" }], { facing: 1 }),
      C("carol4", "Carol", 380, [{ t: w("j", "dice") - 0.1, talk: 3 }, { t: 0, expr: "sadness" }], { facing: 1 }),
    ],
    sfx: [{ t: w("j", "disparo"), s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("j", "pantalla")} t1={D("j") + 0.3} />
        <Card t={t} t0={w("j", "mirá") - 0.2} t1={w("j", "pantalla")} text="🌼 «*MIRÁ LAS FLORES*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaCampo t={t} dusk />,
    chars: [
      C("carol4", "Carol", 400, [{ t: 0.2, talk: 4 }, { t: w("k", "pistola"), pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { holding: () => <Pistola /> }),
      C("tyreese", "Tyreese", 680, [{ t: w("k", "karen"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "karen") - 0.2} text="🗣️ CAROL *CONFIESA TODO*" />
        <Card t={t} t0={w("k", "karen") - 0.2} t1={D("k") + 0.2} text="🔫 «*HACÉ LO QUE TENGAS QUE HACER*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => (t < w("l", "día") ? <CasaCampo t={t} dusk /> : <Vias t={t} />),
    chars: [
      C("tyreese", "Tyreese", 640, [{ t: 0, expr: "sadness" }, { t: w("l", "dice") - 0.1, talk: 3 }, { t: w("l", "día"), walk: 1100, dur: 3 }], { facing: -1, holding: (t) => (t > w("l", "día") ? <Bebe /> : null) }),
      C("carol4", "Carol", 380, [{ t: 0, expr: "sadness" }, { t: w("l", "día"), walk: 860, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "día") - 0.2} text="🫂 «TE PERDONO, *PERO NO LO OLVIDO*»" />
        <Card t={t} t0={w("l", "día") - 0.2} t1={D("l") + 0.2} text="🛤️ *SIGUEN A TERMINUS*" />
      </>
    ),
  },
};

export const w4c14: HorrorDef = {
  id: "w4c14",
  audio: T.audio,
  scenes,
  hook: "Carol tuvo que tomar la decisión más difícil de su vida.",
  hookScene: "i",
  hookAt: w("i", "apunta"),
  hookSfx: "heartbeat",
  question: "¿Carol hizo lo correcto? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T4 · CAP 14",
  dyn: true,
};
