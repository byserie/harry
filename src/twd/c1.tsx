import { AbsoluteFill } from "remotion";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { FONT } from "../lib/font";
import { HorrorDef, Scare } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Atlanta, Autopista, Campamento, CasaVacia, Comisaria, Estacionamiento, HospitalCuarto, HospitalPasillo, Mirilla, OpinionBg, Parque, Pueblo, Radio, Tanque } from "./sets";
import data from "../data/twd1.audio.json";

const T = tools(data, "twd1");
const { w, D } = T;

const Card: React.FC<{ t: number; t0: number; t1: number; text: string; color?: string }> = ({ t, t0, t1, text, color = "#ffe14d" }) => {
  const k = kf(t, [t0, t0 + 0.25, t1 - 0.2, t1], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 280, pointerEvents: "none" }}>
      <div style={{ opacity: k, scale: String(0.7 + 0.3 * k), background: color, color: "#1b1b2f", fontFamily: FONT, fontWeight: 700, fontSize: 72, padding: "12px 40px", borderRadius: 26, border: "8px solid #1b1b2f", rotate: "-3deg", boxShadow: "0 12px 0 rgba(0,0,0,0.4)" }}>{text}</div>
    </AbsoluteFill>
  );
};

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Pueblo t={t} shot={kf(t, [w("a", "tiroteo"), w("a", "tiroteo") + 0.4], [0, 1])} />,
    chars: [
      { who: "rick", x: 420, y: 1560, acts: [{ t: w("a", "shane"), face: 1 }, { t: w("a", "persiguen"), pose: "point", dur: 2 }, { t: w("a", "disparo"), expr: "surprise" }, { t: w("a", "cae"), rot: -80, dur: 0.6 }, { t: w("a", "cae"), move: { y: 1620 }, dur: 0.6 }] },
      { who: "shane", x: 700, y: 1560, facing: -1, acts: [{ t: w("a", "disparo"), expr: "surprise" }, { t: w("a", "cae"), walk: 520, dur: 0.6, run: true }] },
    ],
    sfx: [{ t: w("a", "tiroteo"), s: "boom", v: 0.7 }, { t: w("a", "disparo"), s: "boom", v: 0.8 }],
    shake: [[w("a", "disparo"), 0.6, 0.4]],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={w("a", "dia")} text="⭐ RICK GRIMES" />,
  },
  b: {
    bg: ({ t }) => (t < w("b", "pasillos") - 0.3 ? <HospitalCuarto t={t} /> : <HospitalPasillo t={t} hands={kf(t, [w("b", "manos") - 0.3, w("b", "manos")], [0, 1])} />),
    chars: [{ who: "rickbata", x: 0, y: 1300, acts: [{ t: 0, rot: -80 }, { t: 0, expr: "sleep" }, { t: w("b", "despierta"), expr: "surprise" }, { t: w("b", "despierta") + 0.5, rot: 0, dur: 0.6 }, { t: w("b", "pasillos") - 0.3, move: { x: 760, y: 1560 }, dur: 0.01 }, { t: w("b", "pasillos"), walk: 820, dur: 3 }, { t: w("b", "manos"), pose: "cower", dur: 3 }] }],
    sfx: [{ t: w("b", "pasillos"), s: "hum", v: 0.3 }, { t: w("b", "manos"), s: "knock", v: 0.7 }, { t: w("b", "manos") + 0.5, s: "knock", v: 0.7 }],
    overlay: ({ t }) => <Scare t={t} t0={w("b", "secas") - 0.1} t1={w("b", "nadie") + 1} text="🥀" size={180} top={300} />,
  },
  c: {
    bg: ({ t }) => (t < w("c", "camina") - 0.3 ? <Estacionamiento t={t} /> : <CasaVacia t={t} albums={false} />),
    chars: [{ who: "rickbata", x: 300, y: 1600, acts: [{ t: 0, expr: "surprise" }, { t: w("c", "camina") - 0.3, move: { x: 600 }, dur: 0.01 }, { t: w("c", "vacia"), expr: "sadness" }, { t: w("c", "esperanza"), expr: "focus" }] }],
    overlay: ({ t }) => <Scare t={t} t0={w("c", "albumes")} t1={D("c") + 0.2} text="📷 ¡SE LLEVARON LAS FOTOS!" color="#7dff9a" size={74} top={300} />,
  },
  d: {
    bg: ({ t }) => <Pueblo t={t} />,
    chars: [
      { who: "rickbata", x: 600, y: 1600, facing: -1, acts: [{ t: w("d", "pala"), rot: -60, dur: 0.3 }, { t: w("d", "pala") + 0.3, move: { y: 1660 }, dur: 0.3 }, { t: w("d", "ven"), rot: 0, dur: 0.6 }, { t: w("d", "ven"), move: { y: 1600 }, dur: 0.6 }, { t: w("d", "explican"), expr: "surprise" }] },
      { who: "duane", x: 300, y: 1600, acts: [{ t: w("d", "pala") - 0.3, pose: "armsUp", dur: 0.5 }, { t: w("d", "pala"), pose: "point", dur: 0.6 }] },
      { who: "morgan", x: 120, y: 1600, acts: [{ t: w("d", "explican"), talk: 8 }, { t: w("d", "cabeza"), pose: "point", dur: 1.5 }, { t: 0, expr: "focus" }] },
    ],
    sfx: [{ t: w("d", "pala"), s: "clank", v: 0.8 }],
    shake: [[w("d", "pala"), 0.5, 0.3]],
    overlay: ({ t }) => (
      <>
        <Scare t={t} t0={w("d", "muerden") - 0.1} t1={w("d", "unica")} text={t > w("d", "volves") ? "🦷 → 🤒 → 💀 → 🧟" : t > w("d", "moris") ? "🦷 → 🤒 → 💀" : t > w("d", "enfermas") ? "🦷 → 🤒" : "🦷"} color="#fff" size={110} top={300} />
        <Scare t={t} t0={w("d", "cabeza")} t1={D("d") + 0.2} text={"SOLO\nEN LA CABEZA"} size={110} top={300} />
      </>
    ),
  },
  e: { bg: ({ t }) => <Mirilla t={t} />, chars: [], sfx: [{ t: 0.3, s: "heartbeat", v: 0.5 }] },
  f: {
    bg: ({ t }) => <Comisaria t={t} steam={t < w("f", "armas") ? 1 : 0} />,
    chars: [
      { who: "rick", x: 260, y: 1600, acts: [{ t: w("f", "armas"), pose: "hold", dur: 3 }, { t: w("f", "radio"), pose: "point", dur: 1.5 }, { t: w("f", "atlanta"), expr: "focus" }] },
      { who: "morgan", x: 700, y: 1600, facing: -1, acts: [{ t: w("f", "armas"), pose: "hold", dur: 3 }] },
    ],
    overlay: ({ t }) => (
      <>
        <AbsoluteFill style={{ opacity: kf(t, [w("f", "radio") - 0.2, w("f", "radio"), w("f", "manana") + 0.8, w("f", "manana") + 1.1], [0, 1, 1, 0]), scale: "0.55", translate: "0 -320px" }}>
          <Radio t={t} />
        </AbsoluteFill>
        <Card t={t} t0={w("f", "atlanta") - 0.2} t1={D("f") + 0.2} text="📍 ATLANTA: ¿REFUGIO?" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Parque t={t} crawl={kf(t, [w("g", "arrastrandose") - 1, w("g", "arrastrandose") + 2], [0.2, 1])} />,
    chars: [{ who: "rick", x: 300, y: 1560, acts: [{ t: w("g", "agacha"), pose: "cower", dur: 6 }, { t: w("g", "perdon"), expr: "sadness" }] }],
    sfx: [{ t: w("g", "descanso"), s: "boom", v: 0.3 }],
    overlay: ({ t }) => <Scare t={t} t0={w("g", "humano")} t1={D("g") + 0.2} text="❤️ SIGUE SIENDO HUMANO" color="#ffd0c0" size={76} top={300} />,
  },
  h: {
    bg: ({ t }) => (t < w("h", "atlanta") ? <Autopista t={t} horse={1} /> : <Atlanta t={t} horse={kf(t, [w("h", "atlanta"), w("h", "esquina")], [0.4, 1])} horde={kf(t, [w("h", "cientos") - 0.3, w("h", "rodean") + 0.6], [0, 1])} horseDown={kf(t, [w("h", "derriban"), w("h", "derriban") + 0.4], [0, 1])} tank={t > w("h", "tanque") - 1.5} />),
    chars: [],
    sfx: [{ t: w("h", "cientos"), s: "roar", v: 0.5 }, { t: w("h", "derriban"), s: "crash", v: 0.6 }],
    shake: [[w("h", "derriban"), 0.5, 0.4]],
    overlay: ({ t }) => <Scare t={t} t0={w("h", "cientos")} t1={w("h", "rodean")} text="🧟🧟🧟🧟🧟" size={120} top={300} />,
  },
  i: {
    bg: ({ t }) => <Campamento t={t} />,
    chars: [
      { who: "carl", x: 200, y: 1560, acts: [{ t: 0, expr: "joy" }] },
      { who: "lori", x: 460, y: 1560, acts: [{ t: w("i", "shane"), face: 1 }] },
      { who: "shane", x: 680, y: 1560, facing: -1, show: false, acts: [{ t: w("i", "shane") - 0.3, show: true }, { t: w("i", "shane"), pose: "point", dur: 1 }] },
    ],
    sfx: [{ t: w("i", "shane"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => <Scare t={t} t0={w("i", "shane")} t1={D("i") + 0.2} text="😳💔" size={160} top={300} />,
  },
  j: {
    bg: ({ t }) => <Tanque t={t} bang={t < w("j", "radio") ? 1 : 0.4} radio={t > w("j", "enciende") ? 1 : 0} />,
    chars: [{ who: "rick", x: 400, y: 1600, acts: [{ t: 0, pose: "cower" }, { t: 0, expr: "sadness" }, { t: w("j", "enciende"), expr: "surprise" }, { t: w("j", "enciende"), look: 1 }] }],
    sfx: [{ t: 0.2, s: "knock", v: 0.8 }, { t: 0.9, s: "knock", v: 0.8 }, { t: 1.6, s: "knock", v: 0.8 }, { t: w("j", "enciende"), s: "static", v: 0.6 }],
    overlay: ({ t }) => <Scare t={t} t0={w("j", "tonto")} t1={D("j") + 0.2} text="📻 “¿Estás cómodo ahí adentro?”" color="#7aff9a" size={70} top={300} />,
  },
  k: {
    bg: ({ t }) => <OpinionBg t={t} />,
    chars: [{ who: "yobz", x: 540, y: 1700, s: 1.9, acts: [{ t: 0, talk: 30 }, { t: 0, expr: "joy" }, { t: w("k", "cliffhangers"), pose: "cheer", dur: 2 }] }],
    overlay: ({ t }) => <Card t={t} t0={0} t1={D("k") + 0.2} text="💬 MI OPINIÓN" />,
  },
};

export const twd1: HorrorDef = {
  id: "twd1",
  audio: T.audio,
  scenes,
  hook: "Despertó del coma… y el mundo se había ACABADO.",
  hookScene: "b",
  hookAt: 14,
  hookSfx: "hum",
  question: "¿Quién está del otro lado de la radio? 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T1 · CAP 1",
  dyn: true,
};
