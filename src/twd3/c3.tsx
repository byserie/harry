import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { BosqueNoche, Ruta } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt } from "./kit";
import { Bayoneta, Botella, DeptoGob, Helicoptero, Katana, Libreta, Negro, Woodbury } from "./sets4";
import data from "../data/w3c3.audio.json";

const T = tools(data, "w3c3");
const { w, D } = T;

/** Cadenas de Michonne a sus dos "mascotas". */
export const Cadenas: React.FC<{ x: number; a: number; b: number; y?: number }> = ({ x, a, b, y = 1600 }) => (
  <W>
    <g stroke="#9a9aa2" strokeWidth={6} strokeDasharray="12 6" fill="none">
      <path d={`M ${x + 30} ${y - 190} Q ${(x + a) / 2} ${y - 120} ${a} ${y - 260}`} />
      <path d={`M ${x - 30} ${y - 190} Q ${(x + b) / 2} ${y - 120} ${b} ${y - 260}`} />
    </g>
  </W>
);
const Ducha: React.FC<{ t: number }> = ({ t }) => (
  <W>
    <g stroke={INK} strokeWidth={5}>
      <rect x={-460} y={0} width={2000} height={1920} fill="#c8dce4" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-460} y1={i * 140} x2={1540} y2={i * 140} stroke="#a8bcc4" strokeWidth={3} />)}
      <circle cx={420} cy={700} r={40} fill="#9a9aa2" />
      <rect x={760} y={760} width={260} height={340} rx={20} fill="#e8f4f8" />
    </g>
    {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={390 + (i % 4) * 20} y1={760 + ((t * 600 + i * 90) % 700)} x2={385 + (i % 4) * 20} y2={800 + ((t * 600 + i * 90) % 700)} stroke="#6ab0e0" strokeWidth={4} />)}
    <rect x={-460} y={1300} width={2000} height={620} fill="#9ab0b8" />
  </W>
);
const Lab: React.FC<{ t: number }> = ({ t }) => (
  <W>
    <rect x={-460} y={0} width={2000} height={1920} fill="#d8dcd0" />
    <g stroke={INK} strokeWidth={5}>
      {[-300, 100, 500].map((x, i) => <rect key={i} x={x} y={600} width={300} height={200} fill="#f4f4ec" />)}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-240 + i * 120} y={1020} width={60} height={110} rx={10} fill={["#a8e0a8", "#e0a8a8", "#a8c8e0", "#e0e0a8"][i]} />)}
      <rect x={-300} y={1130} width={600} height={30} fill="#7a7a72" />
      <rect x={900} y={700} width={400} height={300} fill="#2a3a4a" />
      <path d={`M 920 ${880 + Math.sin(t * 4) * 30} l 60 -60 l 40 80 l 60 -100 l 50 60 l 40 -30 l 60 20`} stroke="#4ae04a" strokeWidth={5} fill="none" />
    </g>
    <rect x={-460} y={1300} width={2000} height={620} fill="#a8aca0" />
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [
      C("andrea", "Andrea", 380, [{ t: 0.2, walk: 460, dur: 2 }, { t: 0, expr: "sadness" }, { t: w("a", "espada") - 0.3, look: 1 }]),
      C("michonne", "¿?", 1100, [hide(0), showAt(w("a", "mujer") - 0.2), { t: w("a", "mujer"), walk: 760, dur: 1 }], { facing: -1, holding: () => <Katana /> }),
    ],
    sfx: [{ t: 0.2, s: "crickets", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={w("a", "mujer") - 0.3} text="🌲 ANDREA, *SOLA*" />
        <Card t={t} t0={w("a", "mujer") - 0.3} t1={D("a") + 0.2} text="⚔️ UNA MUJER *CON ESPADA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    under: () => <Cadenas x={560} a={360} b={780} />,
    chars: [
      C("andrea", "Andrea", 160, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sleep" }], { y: 1640 }),
      C("michonne", "Michonne", 560, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Katana /> }),
      C("zombi1", "", 360, [], { facing: -1 }),
      C("zombi2", "", 780, [], { facing: -1 }),
      C("zombi3", "", 1300, [{ t: w("b", "ven") - 1.5, walk: 1000, dur: 2.5 }], { facing: -1 }),
    ],
    sfx: [{ t: w("b", "encadenados"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "michonne", 1) - 0.2} text="🤒 ANDREA, *CON FIEBRE*" />
        <Card t={t} t0={w("b", "michonne", 1) - 0.2} t1={w("b", "así") - 0.2} text="⛓️ DOS *MASCOTAS*" color={RED} />
        <Card t={t} t0={w("b", "así") - 0.2} t1={D("b") + 0.2} text="👻 *LOS MUERTOS NO LAS VEN*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Helicoptero t={t} />,
    chars: [
      C("andrea", "Andrea", 100, [hide(0), showAt(w("c", "dos") - 0.2), { t: w("c", "dos"), walk: 200, dur: 1 }, { t: 0, expr: "surprise" }]),
      C("michonne", "Michonne", -60, [hide(0), showAt(w("c", "dos") - 0.2), { t: w("c", "dos"), walk: 40, dur: 1 }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: 0.2, s: "boom", v: 0.8 }, { t: 0.3, s: "fire", v: 0.5 }],
    shake: [[0.2, 0.6, 1.2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "dos") - 0.2} text="🚁 CAE UN *HELICÓPTERO*" color={RED} />
        <Card t={t} t0={w("c", "dos") - 0.2} t1={D("c") + 0.2} text="🌳 *ESCONDIDAS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [
      C("andrea", "Andrea", 380, [{ t: 0, expr: "surprise" }, { t: w("d", "rodean"), pose: "armsUp", dur: 99 }]),
      C("michonne", "Michonne", 200, [{ t: 0, expr: "anger" }], { holding: () => <Katana /> }),
      C("woodbury1", "", 1200, [{ t: 0.3, walk: 900, dur: 1.2 }], { facing: -1, holding: () => <Rifle /> }),
      C("woodbury1", "", -400, [{ t: 0.3, walk: -120, dur: 1.2 }], { holding: () => <Rifle /> }),
      C("merle3", "¿?", 1300, [{ t: w("d", "jefe") - 0.2, walk: 680, dur: 1.2 }, { t: 0, expr: "joy" }, { t: w("d", "merle"), pose: "armsUp", dur: 1 }, { t: w("d", "rubia") - 0.3, talk: 1 }], { facing: -1, holding: () => <Bayoneta /> }),
    ],
    sfx: [{ t: 0.2, s: "engine", v: 0.5 }, { t: w("d", "bayoneta"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "bayoneta") - 0.2} text="🔫 *LAS RODEAN*" color={RED} />
        <Card t={t} t0={w("d", "bayoneta") - 0.2} t1={w("d", "rubia") - 0.3} text="🗡️ ES *MERLE*, EL HERMANO DE DARYL" />
        <Card t={t} t0={w("d", "rubia") - 0.3} t1={D("d") + 0.2} text="😏 «*RUBIA*…»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Woodbury t={t} crowd={1} />,
    chars: [
      C("andrea", "Andrea", 120, [{ t: 0.2, walk: 440, dur: 2 }, { t: w("e", "andrea"), expr: "joy" }]),
      C("michonne", "Michonne", -60, [{ t: 0.2, walk: 240, dur: 2 }, { t: 0, expr: "focus" }], { holding: () => <Katana /> }),
      C("chico", "", 800, [{ t: 0.3, walk: 1000, dur: 2, run: true }, { t: 2.4, walk: 760, dur: 2, run: true }]),
    ],
    sfx: [{ t: 0.3, s: "cheer", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "andrea") - 0.2} text="🏘️ *WOODBURY*" />
        <Card t={t} t0={w("e", "andrea") - 0.2} t1={D("e") + 0.2} text="💡 LUZ, COMIDA, *AGUA CALIENTE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <DeptoGob t={t} />,
    chars: [
      C("gob", "Gobernador", 560, [{ t: 0.1, talk: 2.5 }, { t: 0, expr: "joy" }, { t: w("f", "sirve"), pose: "hold", dur: 1.5 }], { facing: -1, holding: () => <Botella /> }),
      C("andrea", "Andrea", 300, [{ t: 0, expr: "joy" }]),
      C("michonne", "Michonne", 100, [{ t: 0, pose: "crossed", dur: 99 }, { t: w("f", "michonne"), expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "sirve") - 0.2} text="🎩 *EL GOBERNADOR*" />
        <Card t={t} t0={w("f", "sirve") - 0.2} t1={w("f", "michonne") - 0.2} text="🥃 AMABLE Y *EDUCADO*" />
        <Card t={t} t0={w("f", "michonne") - 0.2} t1={D("f") + 0.2} text="🤨 MICHONNE *NO LE CREE*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => (t < w("g", "michonne") - 0.2 ? <Ducha t={t} /> : <Woodbury t={t} night />),
    chars: [
      C("andrea", "Andrea", 560, [{ t: 0, expr: "joy" }, { t: w("g", "ríe"), pose: "cheer", dur: 1 }, hide(w("g", "michonne") - 0.2)]),
      C("michonne", "Michonne", 540, [hide(0), showAt(w("g", "michonne") - 0.2), { t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }], { y: 1640, holding: () => <Katana /> }),
    ],
    sfx: [{ t: 0.1, s: "splash", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "michonne") - 0.2} text="🚿 *UNA DUCHA* CALIENTE" />
        <Card t={t} t0={w("g", "michonne") - 0.2} t1={D("g") + 0.2} text="⚔️ *NO SUELTA LA ESPADA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("gob", "Gobernador", 200, [{ t: 0.2, walk: 360, dur: 1 }, { t: w("h", "dice"), talk: 2 }, { t: 0, expr: "joy" }, { t: w("h", "dice"), pose: "wave", dur: 1.4 }]),
      C("soldado3", "Soldado", 680, [{ t: 0, pose: "point", dur: w("h", "bajan") }, { t: w("h", "bajan"), expr: "joy" }], { facing: -1, holding: () => <Rifle /> }),
      C("soldado3", "Soldado", 860, [{ t: 0, pose: "point", dur: w("h", "bajan") + 0.2 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "dice") - 0.2} text="🪖 *SOLDADOS VIVOS*" />
        <Card t={t} t0={w("h", "dice") - 0.2} t1={D("h") + 0.2} text="🤝 «*VENIMOS A AYUDAR*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("gob", "Gobernador", 360, [{ t: 0, expr: "focus" }, { t: w("i", "orden"), pose: "point", dur: 1 }]),
      C("soldado3", "Soldado", 680, [{ t: 0, expr: "joy" }, hide(w("i", "matan") + 0.3)], { facing: -1 }),
      C("martinez", "Martínez", 120, [{ t: w("i", "orden") + 0.2, pose: "point", dur: 1 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("i", "matan"), s: "shot", v: 0.8 }, { t: w("i", "matan") + 0.25, s: "shot", v: 0.8 }, { t: w("i", "matan") + 0.5, s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "matan")} text="☝️ *DA LA ORDEN*" color={RED} />
        <Negro t={t} t0={w("i", "matan")} t1={w("i", "vuelve") - 0.1} />
        <Card t={t} t0={w("i", "vuelve") - 0.2} t1={D("i") + 0.2} text="🚚 UN CAMIÓN *LLENO DE ARMAS*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Woodbury t={t} crowd={1} />,
    chars: [
      C("gob", "Gobernador", 540, [{ t: 0.1, talk: w("j", "gente") - 0.3 }, { t: 0, expr: "sadness" }, { t: w("j", "aplaude"), expr: "joy" }, { t: w("j", "aplaude"), pose: "wave", dur: 1.5 }]),
      C("michonne", "Michonne", 900, [{ t: 0, pose: "crossed", dur: 99 }, { t: w("j", "michonne"), expr: "anger" }, { t: w("j", "michonne"), look: -1 }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "aplaude"), s: "cheer", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "gente") - 0.2} text="🤥 «*YA ESTABAN MUERTOS*»" color={RED} />
        <Card t={t} t0={w("j", "gente") - 0.2} t1={D("j") + 0.2} text="👏 TODOS APLAUDEN… *MENOS UNA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Woodbury t={t} />,
    chars: [
      C("merle3", "Merle", 640, [{ t: 0.1, talk: 2 }, { t: w("k", "pensando"), expr: "joy" }], { facing: -1, holding: () => <Bayoneta /> }),
      C("andrea", "Andrea", 380, [{ t: w("k", "andrea", 1), talk: 1.8 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "andrea", 1) - 0.2} text="❓ «¿*DARYL* ESTÁ VIVO?»" />
        <Card t={t} t0={w("k", "andrea", 1) - 0.2} t1={D("k") + 0.2} text="😏 MERLE *SE QUEDA PENSANDO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Woodbury t={t} night />,
    chars: [
      C("michonne", "Michonne", 640, [{ t: 0.1, talk: 1.5 }, { t: 0, expr: "anger" }, { t: 0.2, pose: "point", dur: 1 }], { facing: -1, holding: () => <Katana /> }),
      C("andrea", "Andrea", 400, [{ t: w("l", "andrea") - 0.1, talk: 2.5 }, { t: w("l", "segura"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "andrea") - 0.2} text="🚪 «*NOS VAMOS YA*»" />
        <Card t={t} t0={w("l", "andrea") - 0.2} t1={D("l") + 0.2} text="🏡 «ACÁ ME SIENTO *SEGURA*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Lab t={t} />,
    chars: [
      C("gob", "Gobernador", 160, [{ t: 0.1, talk: 1.5 }, { t: w("m", "muestra"), pose: "point", dur: 1 }]),
      C("andrea", "Andrea", 0, [{ t: w("m", "milton"), expr: "surprise" }]),
      C("milton", "Milton", 560, [{ t: w("m", "estudia") - 0.1, talk: 2.5 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Libreta /> }),
      C("zombi4", "", 840, [{ t: 0, pose: "sit", dur: 99 }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "milton") - 0.2} text="🔬 *EL LABORATORIO*" />
        <Card t={t} t0={w("m", "milton") - 0.2} t1={D("m") + 0.2} text="🧪 MILTON *ESTUDIA A LOS MUERTOS*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <DeptoGob t={t} />,
    chars: [C("gob", "Gobernador", 1200, [{ t: 0.1, walk: 680, dur: 1.4 }, { t: w("n", "sienta") - 0.1, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }, { t: w("n", "cabezas") - 1, expr: "joy" }], { facing: -1, holding: () => <Botella /> })],
    sfx: [{ t: 0.2, s: "creak", v: 0.6 }, { t: w("n", "peceras"), s: "hum", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "peceras") - 0.3} text="🔐 *UNA HABITACIÓN* SECRETA" />
        <Card t={t} t0={w("n", "cabezas") - 0.5} t1={D("n") + 0.2} text="😱 *CABEZAS* EN PECERAS" color={RED} />
      </>
    ),
  },
};

export const w3c3: HorrorDef = {
  id: "w3c3",
  audio: T.audio,
  scenes,
  hook: "El pueblo perfecto tenía un líder perfecto… y un secreto HORRIBLE.",
  hookScene: "n",
  hookAt: w("n", "peceras"),
  hookSfx: "hum",
  question: "¿Confiarías en el Gobernador? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T3 · CAP 3",
  dyn: true,
};

void [lie, Pistola];
