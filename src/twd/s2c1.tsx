import { LandCtx } from "../engine/layout";
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../characters/cast";
import { SceneSpec, CharTrack, Act } from "../engine/types";
import { kf } from "../lib/pose";
import { FONT } from "../lib/font";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Blanco, Cubeta, Cuchillo, Hacha, Herida, Machete, Piedra, Sangre } from "./weapons";
import { Autopista } from "./sets";
import { Bosque, Explosion } from "./sets2";
import { Arroyo, Atasco, BajoAuto, Campanario, Ciervo, Claro, Estomago, Huellas, Iglesia } from "./sets3";
import data from "../data/w2c1.audio.json";

const T = tools(data, "w2c1");
const { w, D } = T;

/** Cartel arriba (amarillo, rojo para heridas). */
export const Card: React.FC<{ t: number; t0: number; t1: number; text: string; color?: string; size?: number }> = ({ t, t0, t1, text, color = "#ffe14d", size = 72 }) => {
  const k = kf(t, [t0, t0 + 0.25, t1 - 0.2, t1], [0, 1, 1, 0]);
  const land = React.useContext(LandCtx);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: land ? 34 : 280, pointerEvents: "none", scale: land ? "0.78" : undefined, transformOrigin: "50% 0%" }}>
      <div style={{ opacity: k, scale: String(0.7 + 0.3 * k), maxWidth: 980, textAlign: "center", whiteSpace: "pre-line", background: color, color: "#1b1b2f", fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.05, padding: "12px 40px", borderRadius: 26, border: "8px solid #1b1b2f", rotate: "-3deg", boxShadow: "0 12px 0 rgba(0,0,0,0.4)" }}>{text}</div>
    </AbsoluteFill>
  );
};
export const RED = "#ff8a8a";

/** Capa SVG de mundo para props sueltos dentro de fx. */
export const W: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>
  </AbsoluteFill>
);

/** Personaje: quién, etiqueta, x, acciones. */
export const C = (who: CharTrack["who"], label: string, x: number, acts: Act[] = [], o: Partial<CharTrack> = {}): CharTrack => ({ who, label, x, y: 1600, acts, ...o });
/** Cae al piso (queda acostado, apoyado en el suelo). */
export const fall = (t: number, dir = -90, dur = 0.45): Act => ({ t, rot: dir, dur });
export const lie = (dir = -90): Act => ({ t: 0, rot: dir, dur: 0.01 });
export const hide = (t: number): Act => ({ t, show: false });
export const showAt = (t: number): Act => ({ t: t - 0.05, show: true });
export const jump = (t: number, x: number, y?: number): Act => ({ t: t - 0.02, move: y === undefined ? { x } : { x, y }, dur: 0.01 });

export const Moto: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 20) * 2})`} stroke={INK} strokeWidth={5}>
    <circle cx={-90} cy={-40} r={42} fill="#2a2a2e" />
    <circle cx={90} cy={-40} r={42} fill="#2a2a2e" />
    <path d="M -90 -40 L -20 -100 L 60 -100 L 90 -40" fill="none" strokeWidth={10} />
    <rect x={-40} y={-130} width={90} height={36} rx={12} fill="#3a3a42" />
    <path d="M 60 -100 L 80 -160 L 110 -164" fill="none" strokeWidth={8} />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <Explosion t={t} k={kf(t, [0, 1.2], [0.3, 1])} /> : <Autopista t={t} />),
    under: ({ t }) =>
      t > w("a", "daryl") - 0.1 ? (
        <W>
          <Moto x={kf(t, [w("a", "daryl") - 0.1, w("a", "daryl") + 0.8], [-300, 760])} y={1640} t={t} />
        </W>
      ) : null,
    chars: [
      C("rick", "Rick", 300, [hide(0), showAt(w("a", "rick")), { t: w("a", "rick"), walk: 360, dur: 1 }, { t: w("a", "rick"), expr: "focus" }]),
      C("dale", "Dale", 560, [hide(0), showAt(w("a", "dale")), { t: w("a", "dale"), pose: "point", dur: 1 }]),
      C("daryl", "Daryl", -300, [hide(0), showAt(w("a", "daryl")), { t: w("a", "daryl") - 0.1, move: { x: 760 }, dur: 0.9 }, { t: w("a", "daryl"), pose: "ride" }], { y: 1540 }),
    ],
    sfx: [{ t: 0.1, s: "boom", v: 0.8 }, { t: w("a", "daryl"), s: "engine", v: 0.6 }],
    shake: [[0.1, 0.8, 1.2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "base") - 0.2} t1={w("a", "rick") - 0.2} text="🪖 RUMBO A FORT BENNING" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Atasco t={t} steam={kf(t, [w("b", "revienta"), w("b", "revienta") + 0.3], [0, 1])} />,
    chars: [
      C("dale", "Dale", 880, [{ t: w("b", "revienta"), expr: "surprise" }, { t: w("b", "revienta"), pose: "armsUp", dur: 1.6 }, { t: w("b", "vapor"), walk: 980, dur: 0.6 }]),
      C("rick", "Rick", -200, [{ t: w("b", "frenar") - 0.4, walk: 300, dur: 1.2 }, { t: w("b", "cementerio"), expr: "sadness" }]),
      C("glenn", "Glenn", -400, [{ t: w("b", "frenar") - 0.2, walk: 120, dur: 1.2 }, { t: w("b", "cementerio"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("b", "revienta"), s: "hiss", v: 0.9 }, { t: w("b", "revienta"), s: "clank", v: 0.6 }],
    shake: [[w("b", "revienta"), 0.4, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("b", "cadaveres") - 0.2} t1={w("b", "manguera") - 0.2} text="🚗🚗🚗 CADÁVERES ADENTRO" color={RED} />
        <Card t={t} t0={w("b", "revienta") - 0.1} t1={w("b", "frenar") - 0.2} text="💨 ¡REVIENTA EL RADIADOR!" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Atasco t={t} horde={kf(t, [w("c", "horda") - 0.3, w("c", "horda") + 1.5], [0, 1])} />,
    chars: [
      C("glenn", "Glenn", 160, [{ t: 0, pose: "hold", dur: 4 }, { t: w("c", "abajo"), walk: 60, dur: 0.4, run: true }, fall(w("c", "debajo"), -90)], { holding: (t) => (t < w("c", "abajo") ? <Cubeta /> : null) }),
      C("tdog", "T-Dog", 420, [{ t: 0, pose: "hold", dur: 4 }, { t: w("c", "abajo"), expr: "surprise" }]),
      C("dale", "Dale (techo)", 700, [{ t: w("c", "ve"), expr: "surprise" }, { t: w("c", "horda"), pose: "point", dur: 2 }, { t: w("c", "abajo"), pose: "cower" }], { y: 1290 }),
      C("rick", "Rick", 950, [{ t: w("c", "horda"), expr: "surprise" }, { t: w("c", "señas"), pose: "armsUp", dur: 1.2 }, { t: w("c", "abajo"), pose: "point", dur: 0.6 }, fall(w("c", "debajo") + 0.2, 90)], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "horda"), s: "roar", v: 0.5 }, { t: w("c", "muertos"), s: "rumble", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "horda") - 0.1} t1={w("c", "señas") - 0.2} text="🧟🧟🧟 ¡UNA HORDA!" color={RED} />
        <Card t={t} t0={w("c", "abajo") - 0.1} t1={D("c") + 0.2} text="⬇️ ¡DEBAJO DE LOS AUTOS!" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Atasco t={t} horde={1} near />,
    chars: [
      C("tdog", "T-Dog", 100, [{ t: w("d", "corre"), walk: 420, dur: 0.8, run: true }, { t: w("d", "corta"), pose: "cower", dur: 6 }, { t: w("d", "corta"), expr: "anger" }, { t: w("d", "sangrar"), expr: "sadness" }]),
      C("zombi1", "", 1100, [hide(0), showAt(w("d", "muerto")), { t: w("d", "muerto"), walk: 640, dur: 2.4 }, { t: w("d", "directo"), pose: "point", dur: 3 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("d", "corta") + 0.1} x={470} y={1460} s={0.7} seed={2} until={w("d", "profundo") + 0.4} />
        <Herida t={t} t0={w("d", "corta") + 0.1} x={460} y={1450} s={1.2} />
        <Sangre t={t} t0={w("d", "sangrar") + 0.2} x={450} y={1600} s={1.1} seed={5} />
      </>
    ),
    sfx: [{ t: w("d", "corta"), s: "scratch", v: 0.9 }, { t: w("d", "corta") + 0.05, s: "hit", v: 0.5 }, { t: w("d", "huele"), s: "roar", v: 0.6 }],
    shake: [[w("d", "corta"), 0.4, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "tajo") - 0.2} t1={w("d", "huele") - 0.2} text="🩸 TAJO EN EL BRAZO" color={RED} />
        <Card t={t} t0={w("d", "huele") - 0.1} t1={D("d") + 0.2} text="👃 HUELE LA SANGRE" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Atasco t={t} horde={t > w("e", "horda") - 0.5 ? 1 : 0.3} near />,
    chars: [
      C("tdog", "T-Dog", 420, [{ t: 0, pose: "cower" }, { t: 0, expr: "sadness" }, { t: w("e", "encima") - 0.3, rot: -90, dur: 0.4 }, { t: w("e", "encima"), expr: "sleep" }]),
      C("zombi1", "", 640, [{ t: 0, pose: "point", dur: 99 }, { t: w("e", "clava") + 0.1, rot: -90, dur: 0.4 }, { t: w("e", "encima") - 0.3, move: { x: 450 }, dur: 0.4 }], { facing: -1 }),
      C("daryl", "Daryl", 1100, [{ t: w("e", "aparece") - 0.1, walk: 760, dur: 0.8, run: true }, { t: w("e", "clava") - 0.2, pose: "point", dur: 0.6 }, { t: w("e", "cubre") - 0.2, walk: 860, dur: 0.4 }, fall(w("e", "cubre"), 90)], { facing: -1, holding: (t) => <Cuchillo /> }),
      C("zombi3", "", 860, [lie(90), { t: w("e", "cadaver") - 0.2, move: { x: 880 }, dur: 0.3 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("e", "clava") + 0.05} x={600} y={1330} s={0.8} seed={4} until={w("e", "encima")} />
        <Herida t={t} t0={0} x={460} y={1450} s={1.2} until={w("e", "encima") - 0.3} />
      </>
    ),
    sfx: [{ t: w("e", "clava"), s: "hit", v: 0.9 }, { t: w("e", "horda"), s: "rumble", v: 0.6 }, { t: w("e", "quietos"), s: "heartbeat", v: 0.7 }],
    shake: [[w("e", "clava"), 0.5, 0.25]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("e", "clava") - 0.2} t1={w("e", "tira") - 0.1} text="🔪 CUCHILLO EN LA CABEZA" color={RED} />
        <Card t={t} t0={w("e", "cubre") - 0.1} t1={D("e") + 0.2} text={"🤫 DEBAJO DE LOS CUERPOS"} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <BajoAuto t={t} k={kf(t, [0, w("f", "cientos")], [0.4, 1])} />,
    chars: [
      C("lori", "Lori", 360, [lie(-90), { t: 0, expr: "surprise" }, { t: w("f", "respiracion"), expr: "sadness" }], { y: 1720 }),
      C("carl", "Carl", 760, [lie(-90), { t: 0, expr: "surprise" }], { y: 1720 }),
    ],
    sfx: [{ t: 0.2, s: "heartbeat", v: 0.8 }, { t: w("f", "pies"), s: "step", v: 0.6 }, { t: w("f", "pies") + 0.5, s: "step", v: 0.6 }, { t: w("f", "centimetros"), s: "roar", v: 0.3 }],
    overlay: ({ t }) => <Card t={t} t0={w("f", "contienen") - 0.2} t1={D("f") + 0.2} text="😶 NI RESPIRAN" />,
  },
  g: {
    bg: ({ t }) => (t < w("g", "bosque") - 0.2 ? <Atasco t={t} horde={0.4} /> : <Bosque t={t} />),
    chars: [
      C("sophia", "Sophia", 360, [lie(-90), { t: w("g", "ven"), expr: "surprise" }, { t: w("g", "corriendo") - 0.1, rot: 0, dur: 0.25 }, { t: w("g", "corriendo"), walk: -300, dur: 1, run: true }, jump(w("g", "bosque"), 1000), { t: w("g", "bosque"), walk: 200, dur: 1.6, run: true }, { t: w("g", "bosque") + 1.6, walk: -400, dur: 1, run: true }], { facing: -1 }),
      C("zombi2", "", 700, [{ t: w("g", "agachan"), rot: -35, dur: 0.4 }, { t: w("g", "corriendo"), rot: 0, dur: 0.3 }, { t: w("g", "corriendo") + 0.3, walk: 0, dur: 2 }, jump(w("g", "bosque"), 1400), { t: w("g", "bosque") + 0.3, walk: 500, dur: 2.6 }], { facing: -1 }),
      C("zombi3", "", 900, [{ t: w("g", "agachan") + 0.1, rot: -35, dur: 0.4 }, { t: w("g", "corriendo"), rot: 0, dur: 0.3 }, { t: w("g", "corriendo") + 0.5, walk: 200, dur: 2 }, jump(w("g", "bosque"), 1600), { t: w("g", "bosque") + 0.5, walk: 760, dur: 2.6 }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "ven"), s: "roar", v: 0.6 }, { t: w("g", "corriendo"), s: "whoosh", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "agachan") - 0.2} text="👧 SOPHIA" />
        <Card t={t} t0={w("g", "ven") - 0.1} t1={w("g", "bosque") - 0.2} text="👀 ¡LA VIERON!" color={RED} />
        <Card t={t} t0={w("g", "persiguen") - 0.2} t1={D("g") + 0.2} text="🏃‍♀️🧟🧟 AL BOSQUE" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => (t < w("h", "arroyo") - 0.2 ? <Bosque t={t} /> : <Arroyo t={t} />),
    chars: [
      C("rick", "Rick", 1100, [{ t: 0, walk: 500, dur: 1.6, run: true }, jump(w("h", "arroyo"), 640, 1600), { t: w("h", "esconde"), walk: 460, dur: 0.6 }, { t: w("h", "esconde"), pose: "point", dur: 1.5 }, { t: w("h", "dice"), talk: 5 }, { t: w("h", "dice"), expr: "focus" }], { facing: -1 }),
      C("sophia", "Sophia", 300, [hide(0), showAt(w("h", "alcanza")), jump(w("h", "alcanza"), 600), { t: w("h", "esconde") + 0.2, move: { x: 250, y: 1440 }, dur: 0.6 }, { t: w("h", "esconde") + 0.8, pose: "cower" }, { t: 0, expr: "sadness" }]),
    ],
    sfx: [{ t: w("h", "salta"), s: "whoosh", v: 0.6 }, { t: w("h", "arroyo"), s: "splash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "raices") - 0.3} t1={w("h", "dice") - 0.1} text="🌳 ESCONDIDA EN LAS RAÍCES" />
        <Card t={t} t0={w("h", "corre", 1) - 0.2} t1={D("h") + 0.2} text={"☀️ “EL SOL A TU IZQUIERDA”"} color="#7dff9a" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Arroyo t={t} empty={kf(t, [w("i", "vuelve") + 0.4, w("i", "vuelve") + 0.8], [0, 1])} />,
    chars: [
      C("sophia", "Sophia", 250, [{ t: 0, pose: "cower" }, hide(w("i", "pelean"))], { y: 1440 }),
      C("rick", "Rick", 460, [{ t: w("i", "atrae"), walk: 640, dur: 1.2 }, { t: w("i", "piedra") - 0.3, pose: "armsUp", dur: 0.3 }, { t: w("i", "piedra"), pose: "point", dur: 0.5 }, { t: w("i", "apunala") - 0.1, pose: "point", dur: 0.6 }, { t: w("i", "vuelve"), walk: 380, dur: 0.8, run: true }, { t: w("i", "vuelve"), face: -1 }, { t: w("i", "esta"), expr: "surprise" }, { t: w("i", "esta"), pose: "armsUp", dur: 2 }], { holding: (t) => (t < w("i", "apunala") - 0.2 ? <Piedra /> : <Cuchillo />) }),
      C("zombi2", "", 1100, [{ t: w("i", "atrae"), walk: 820, dur: 1.8 }, { t: w("i", "pelean"), pose: "point", dur: 99 }, fall(w("i", "piedra") + 0.1, 90)], { facing: -1 }),
      C("zombi3", "", 1300, [{ t: w("i", "atrae") + 0.3, walk: 900, dur: 2 }, { t: w("i", "piedra") + 0.4, walk: 800, dur: 0.6 }, { t: w("i", "pelean"), pose: "point", dur: 99 }, fall(w("i", "apunala") + 0.1, 90)], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("i", "piedra") + 0.05} x={800} y={1340} s={0.9} seed={1} />
        <Sangre t={t} t0={w("i", "apunala") + 0.05} x={780} y={1350} s={0.9} seed={6} />
      </>
    ),
    sfx: [{ t: w("i", "pelean"), s: "splash", v: 0.7 }, { t: w("i", "piedra"), s: "hit", v: 1 }, { t: w("i", "apunala"), s: "hit", v: 0.9 }, { t: w("i", "esta"), s: "heartbeat", v: 0.8 }],
    shake: [[w("i", "piedra"), 0.6, 0.3], [w("i", "apunala"), 0.5, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "piedra") - 0.2} t1={w("i", "apunala") - 0.2} text="🪨 ¡CON UNA PIEDRA!" color={RED} />
        <Card t={t} t0={w("i", "apunala") - 0.1} t1={w("i", "vuelve") - 0.2} text="🔪 EN EL OJO" color={RED} />
        <Card t={t} t0={w("i", "esta") - 0.1} t1={D("i") + 0.2} text="❓ SOPHIA YA NO ESTÁ" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Huellas t={t} k={kf(t, [w("j", "huellas") - 0.3, w("j", "huellas") + 1.6], [0, 1])} />,
    chars: [
      C("daryl", "Daryl", 120, [{ t: 0.3, walk: 300, dur: 2 }, { t: w("j", "huellas"), pose: "cower", dur: 1.2 }, { t: w("j", "abren") - 0.4, walk: 470, dur: 0.4 }, { t: w("j", "abren"), pose: "cower", dur: 99 }, { t: w("j", "asco"), expr: "anger" }], { holding: (t) => (t < w("j", "abren") - 0.4 ? <Ballesta /> : <Cuchillo />) }),
      C("rick", "Rick", -200, [{ t: w("j", "encuentran") - 0.6, walk: 160, dur: 1 }, { t: w("j", "abren") - 0.4, walk: 860, dur: 0.4 }, { t: w("j", "abren"), pose: "cower", dur: 99 }, { t: w("j", "alivio"), expr: "joy" }, { t: w("j", "asco"), expr: "sadness" }], { facing: -1 }),
      C("zombi4", "", 1100, [{ t: w("j", "encuentran") - 0.3, walk: 700, dur: 1.4 }, { t: w("j", "abren") - 0.5, rot: -90, dur: 0.4 }]),
    ],
    fx: ({ t }) => (
      <>
        {t > w("j", "boca") && t < w("j", "abren") ? <Herida t={t} t0={w("j", "boca")} x={720} y={1350} s={0.8} /> : null}
        <Sangre t={t} t0={w("j", "abren") + 0.2} x={660} y={1580} s={1.3} seed={7} />
        <W>
          <Estomago k={kf(t, [w("j", "marmota") - 0.3, w("j", "marmota") + 0.2], [0, 1])} />
        </W>
      </>
    ),
    sfx: [{ t: w("j", "abren") + 0.2, s: "hit", v: 0.7 }, { t: w("j", "estomago"), s: "scratch", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("j", "boca") - 0.2} t1={w("j", "abren") - 0.2} text="👄 BOCA MANCHADA DE SANGRE" color={RED} />
        <Card t={t} t0={w("j", "abren") - 0.1} t1={w("j", "marmota") - 0.3} text="🔪 ¿SE COMIÓ A SOPHIA?" color={RED} />
        <Card t={t} t0={w("j", "marmota") - 0.1} t1={D("j") + 0.2} text={t > w("j", "asco") ? "🐿️ SOLO UNA MARMOTA 🤢" : "🐿️ SOLO UNA MARMOTA"} color="#7dff9a" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Iglesia t={t} />,
    chars: [
      C("zombi1", "", 180, [{ t: 0, pose: "sit" }, { t: w("k", "puerta"), look: -1 }, fall(w("k", "matan"), 90)], { y: 1300, facing: -1 }),
      C("zombi5", "", 900, [{ t: 0, pose: "sit" }, { t: w("k", "puerta"), look: -1 }, fall(w("k", "machete"), 90)], { y: 1300, facing: -1 }),
      C("zombi4", "", 1180, [{ t: 0, pose: "sit" }, { t: w("k", "puerta"), look: -1 }, fall(w("k", "hacha"), 90)], { y: 1300, facing: -1 }),
      C("rick", "Rick", -300, [{ t: w("k", "abrir"), walk: 120, dur: 1 }, { t: w("k", "matan") - 0.3, walk: 760, dur: 0.6, run: true }, { t: w("k", "machete") - 0.2, pose: "armsUp", dur: 0.3 }, { t: w("k", "machete") + 0.1, pose: "point", dur: 0.6 }], { y: 1620, holding: () => <Machete /> }),
      C("shane", "Shane", -500, [{ t: w("k", "abrir") + 0.2, walk: -60, dur: 1 }, { t: w("k", "matan") - 0.3, walk: 1000, dur: 0.8, run: true }, { t: w("k", "hacha") - 0.2, pose: "armsUp", dur: 0.3 }, { t: w("k", "hacha") + 0.1, pose: "point", dur: 0.6 }], { y: 1620, holding: () => <Hacha /> }),
      C("daryl", "Daryl", -700, [{ t: w("k", "abrir") + 0.4, walk: 20, dur: 1 }, { t: w("k", "matan") - 0.2, pose: "point", dur: 0.8 }], { y: 1640, holding: (t) => <Ballesta k={kf(t, [w("k", "matan"), w("k", "matan") + 0.5], [1, 0])} /> }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("k", "matan") + 0.15} x={200} y={1100} s={0.8} seed={2} />
        <Sangre t={t} t0={w("k", "machete") + 0.1} x={900} y={1100} s={0.9} seed={3} />
        <Sangre t={t} t0={w("k", "hacha") + 0.1} x={1170} y={1100} s={0.9} seed={8} />
      </>
    ),
    sfx: [{ t: w("k", "abrir"), s: "creak", v: 0.8 }, { t: w("k", "muertos"), s: "organ", v: 0.4 }, { t: w("k", "matan"), s: "arrow", v: 0.8 }, { t: w("k", "machete"), s: "hit", v: 0.9 }, { t: w("k", "hacha"), s: "hit", v: 0.9 }],
    shake: [[w("k", "machete"), 0.4, 0.25], [w("k", "hacha"), 0.4, 0.25]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "sentados") - 0.2} t1={w("k", "rick") - 0.1} text="⛪ ESPERANDO LA MISA" color={RED} />
        <Card t={t} t0={w("k", "machete") - 0.1} t1={D("k") + 0.2} text="🔪🪓🏹" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => (t < w("l", "campanario") - 0.2 ? <Iglesia t={t} /> : <Campanario t={t} ring={t < w("l", "arranca") ? 1 : kf(t, [w("l", "arranca"), w("l", "arranca") + 0.6], [1, 0])} cut={kf(t, [w("l", "arranca"), w("l", "arranca") + 0.3], [0, 1])} />),
    chars: [
      C("rick", "Rick", 500, [{ t: w("l", "campanas"), expr: "surprise" }, { t: w("l", "sophia"), pose: "pointUp", dur: 1 }, jump(w("l", "campanario"), 780, 1640), { t: w("l", "reloj"), expr: "sadness" }]),
      C("shane", "Shane", 760, [{ t: w("l", "campanas"), expr: "surprise" }, jump(w("l", "campanario"), 560, 1640), { t: w("l", "arranca") - 0.2, walk: 480, dur: 0.3 }, { t: w("l", "arranca"), pose: "armsUp", dur: 0.6 }, { t: w("l", "furioso"), expr: "anger" }, { t: w("l", "furioso"), pose: "angry" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "campanas"), s: "chime", v: 0.9 }, { t: w("l", "campanas") + 0.7, s: "chime", v: 0.9 }, { t: w("l", "campanas") + 1.4, s: "chime", v: 0.9 }, { t: w("l", "campanario") + 0.2, s: "chime", v: 1 }, { t: w("l", "arranca"), s: "zap", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("l", "creen") - 0.2} t1={w("l", "campanario") - 0.2} text="🔔 ¿ES SOPHIA?" />
        <Card t={t} t0={w("l", "reloj") - 0.2} t1={D("l") + 0.2} text={t > w("l", "arranca") ? "✂️ ARRANCA LOS CABLES" : "⏰ SOLO UN RELOJ"} color={t > w("l", "arranca") ? RED : "#ffe14d"} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Iglesia t={t} dusk={0.8} />,
    chars: [C("rick", "Rick", 860, [{ t: 0.2, walk: 820, dur: 1 }, { t: 0, expr: "sadness" }, { t: w("m", "habla"), talk: 5 }, { t: w("m", "pide"), pose: "shrug", dur: 2.5 }], { facing: -1, y: 1640 })],
    fx: ({ t }) => <Herida t={t} t0={0} x={800} y={1380} s={0.6} />,
    sfx: [{ t: 0.2, s: "organ", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("m", "manchada") - 0.2} t1={w("m", "habla") - 0.1} text="🩸 CARA MANCHADA" color={RED} />
        <Card t={t} t0={w("m", "señal") - 0.2} t1={D("m") + 0.2} text="🙏 “DAME UNA SEÑAL”" color="#7dff9a" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Atasco t={t} />,
    chars: [
      C("shane", "Shane", 260, [{ t: 0.2, talk: 3 }, { t: w("n", "ir"), pose: "shrug", dur: 1.4 }, { t: 0, expr: "sadness" }]),
      C("lori", "Lori", 560, [{ t: w("n", "ir"), expr: "surprise" }, { t: w("n", "mareada") - 0.1, rot: -8, dur: 0.4 }, { t: w("n", "mareada") + 0.4, rot: 6, dur: 0.4 }, { t: w("n", "mareada") + 0.8, rot: 0, dur: 0.4 }, { t: w("n", "mareada"), pose: "sad", dur: 4 }, { t: w("n", "nadie"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("n", "ir") - 0.3} t1={w("n", "lori", 1) - 0.2} text="🎒 SHANE SE QUIERE IR" />
        <Card t={t} t0={w("n", "mareada") - 0.2} t1={D("n") + 0.2} text="😵‍💫 MAREOS… EN SECRETO" color={RED} />
      </>
    ),
  },
  o: {
    bg: ({ t }) => <Claro t={t} />,
    under: ({ t }) => (t > w("o", "ciervo") - 0.4 ? <W><Ciervo x={kf(t, [w("o", "ciervo") - 0.4, w("o", "ciervo") + 0.6], [1100, 660])} y={1600} t={t} /></W> : null),
    chars: [
      C("rick", "Rick", -240, [{ t: 0.2, walk: -60, dur: 1.4 }, { t: w("o", "sonrien"), expr: "joy" }]),
      C("shane", "Shane", -420, [{ t: 0.3, walk: -240, dur: 1.4 }, { t: w("o", "sonrien"), expr: "joy" }]),
      C("zombi1", "", 760, [hide(0), showAt(w("o", "ciervo"))], { ghost: true }),
      C("carl", "Carl", -40, [{ t: 0.2, walk: 120, dur: 1.4 }, { t: w("o", "ciervo"), expr: "surprise" }, { t: w("o", "acerca"), walk: 400, dur: 2.8 }, { t: w("o", "fascinado"), expr: "joy" }, { t: w("o", "metro"), pose: "point", dur: 3 }]),
    ],
    sfx: [{ t: 0.2, s: "wind", v: 0.4 }],
    overlay: ({ t }) => <Card t={t} t0={w("o", "ciervo") - 0.2} t1={w("o", "acerca") + 0.4} text="🦌" size={110} />,
  },
  p: {
    bg: ({ t }) => <Claro t={t} />,
    under: ({ t }) => <W><Ciervo x={660} y={1600} t={t} down={kf(t, [w("p", "disparo") + 0.1, w("p", "disparo") + 0.6], [0, 1])} /></W>,
    chars: [
      C("rick", "Rick", -60, [{ t: w("p", "disparo"), expr: "surprise" }, { t: w("p", "corre"), walk: 200, dur: 0.8, run: true }, { t: w("p", "corre") + 0.8, pose: "cower", dur: 99 }, { t: w("p", "gritando"), talk: 3 }, { t: w("p", "corre"), expr: "sadness" }]),
      C("shane", "Shane", -240, [{ t: w("p", "disparo"), expr: "surprise" }, { t: w("p", "cae"), pose: "armsUp", dur: 2 }]),
      C("zombi1", "", 760, [], { ghost: true }),
      C("carl", "Carl", 400, [{ t: 0, pose: "point", dur: 1 }, { t: w("p", "disparo"), expr: "surprise" }, { t: w("p", "pecho"), expr: "sleep" }, fall(w("p", "cae"), -90, 0.5)]),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("p", "atraviesa")} x={620} y={1430} s={0.9} seed={3} />
        <Sangre t={t} t0={w("p", "pecho") - 0.1} x={410} y={1450} s={0.8} seed={5} until={w("p", "cae")} />
        <Herida t={t} t0={w("p", "pecho") - 0.1} x={410} y={1450} until={w("p", "cae")} />
        <Sangre t={t} t0={w("p", "cae") + 0.5} x={300} y={1580} s={1.4} seed={9} />
        <Herida t={t} t0={w("p", "remera") - 0.3} x={290} y={1585} s={1.4} />
      </>
    ),
    sfx: [{ t: w("p", "disparo"), s: "shot", v: 1 }, { t: w("p", "cae") + 0.4, s: "hit", v: 0.6 }, { t: w("p", "gritando"), s: "heartbeat", v: 0.9 }],
    shake: [[w("p", "disparo"), 0.9, 0.5]],
    overlay: ({ t }) => (
      <>
        <Blanco t={t} t0={w("p", "disparo")} d={0.5} />
        <Card t={t} t0={w("p", "disparo") - 0.05} t1={w("p", "atraviesa") - 0.1} text="💥 ¡BANG!" color={RED} size={110} />
        <Card t={t} t0={w("p", "pecho") - 0.2} t1={D("p") + 0.2} text="🩸 BALA EN EL PECHO" color={RED} />
      </>
    ),
  },
};

export const w2c1: HorrorDef = {
  id: "w2c1",
  audio: T.audio,
  scenes,
  hook: "Un DISPARO… y Carl cayó al piso.",
  hookScene: "p",
  hookAt: w("p", "cae") + 0.8,
  hookSfx: "heartbeat",
  question: "¿Carl sobrevive al disparo? 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T2 · CAP 1",
  dyn: true,
};
