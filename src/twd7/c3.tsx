import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Bate, PasilloBase } from "../twd6/sets7";
import { CeldaOscura, Santuario, SantuarioHall } from "./sets8";
import data from "../data/w7c3.audio.json";

const T = tools(data, "w7c3");
const { w, D } = T;

/** Notas musicales flotando: la canción que no para. */
const Notas = ({ t }: { t: number }) => (
  <W>
    {Array.from({ length: 6 }).map((_, i) => {
      const y = 1200 - ((t * 120 + i * 180) % 900);
      const x = 200 + i * 140 + Math.sin(t * 3 + i) * 30;
      return (
        <text key={i} x={x} y={y} fontSize={90} fill="#f4d040" opacity={0.75} stroke="#141418" strokeWidth={3}>
          {i % 2 ? "♪" : "♫"}
        </text>
      );
    })}
  </W>
);

const Sanguche = () => (
  <g stroke="#141418" strokeWidth={3}>
    <polygon points="0,0 60,0 30,-40" fill="#e8c890" />
    <rect x={4} y={-8} width={52} height={6} fill="#8a5a3a" />
  </g>
);

const Foto = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={-10} y={-70} width={60} height={70} fill="#f4f0e8" />
    <circle cx={20} cy={-44} r={14} fill="#e8c4a4" />
    <rect x={6} y={-28} width={28} height={20} fill="#c84a3a" />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("salv1", "", 300, [{ t: 0, expr: "neutral" }]),
      C("salv2", "", 780, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏭 *EL SANTUARIO*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    chars: [C("daryl7", "Daryl", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("b", "sándwiches"), pose: "hold", dur: 99 }], { y: 1640, holding: (t) => (t > w("b", "sándwiches") ? <Sanguche /> : null) })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "solo") - 0.2} text="⛓️ *DARYL ENCERRADO*" color={RED} />
        <Card t={t} t0={w("b", "solo") - 0.2} t1={D("b") + 0.2} text="🐶 *SÁNDWICH DE COMIDA DE PERRO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    fx: ({ t }) => <Notas t={t} />,
    chars: [C("daryl7", "Daryl", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }, { t: w("c", "dormir"), pose: "cower", dur: 99 }], { y: 1640 })],
    sfx: [{ t: 0.2, s: "chime", v: 0.4 }, { t: 1.2, s: "chime", v: 0.4 }, { t: 2.2, s: "chime", v: 0.4 }],
    shake: [[0.3, 3, 4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "dormir") - 0.2} text="🎶 *LA MISMA CANCIÓN, SIN PARAR*" />
        <Card t={t} t0={w("c", "dormir") - 0.2} t1={D("c") + 0.2} text="😵 *ES UNA TORTURA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [C("dwight", "Dwight", 540, [{ t: 0, expr: "neutral" }, { t: w("d", "triste"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "triste") - 0.2} text="🔑 *DWIGHT LO CUIDA*" />
        <Card t={t} t0={w("d", "triste") - 0.2} t1={D("d") + 0.2} text="😔 *PERO SE LO VE TRISTE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <SantuarioHall t={t} kneel={t > w("e", "arrodillan")} />,
    chars: [C("negan", "Negan", 540, [hide(0), showAt(w("e", "entra")), { t: 0, expr: "joy" }, { t: w("e", "arrodillan"), pose: "pointUp", dur: 99 }], { holding: () => <Bate />, y: 1240 })],
    sfx: [{ t: w("e", "arrodillan"), s: "rumble", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "entra") - 0.2} text="🪙 *TRABAJAN POR PUNTOS*" />
        <Card t={t} t0={w("e", "entra") - 0.2} t1={D("e") + 0.2} text="🧎 *TODOS SE ARRODILLAN*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("sherry", "Sherry", 360, [{ t: 0, expr: "sadness" }, { t: 0, pose: "sit", dur: 99 }], { y: 1640 }),
      C("tina", "", 160, [{ t: 0, expr: "neutral" }, { t: 0, pose: "sit", dur: 99 }], { y: 1640 }),
      C("negan", "Negan", 780, [hide(0), showAt(w("f", "quitó") - 0.6), { t: 0, expr: "joy" }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "sherry") - 0.2} text="💍 *LAS ESPOSAS DE NEGAN*" />
        <Card t={t} t0={w("f", "sherry") - 0.2} t1={D("f") + 0.2} text="💔 *SHERRY ERA DE DWIGHT*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [C("dwight", "Dwight", 540, [{ t: 0, expr: "sadness" }, { t: w("g", "miedo"), pose: "cower", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "obedece") - 0.2} text="🔥 *EL CASTIGO DE NEGAN*" color={RED} />
        <Card t={t} t0={w("g", "obedece") - 0.2} t1={D("g") + 0.2} text="😨 *POR ESO OBEDECE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CeldaOscura t={t} open={1} />,
    chars: [
      C("daryl7", "Daryl", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1640 }),
      C("negan", "Negan", 760, [{ t: 0.2, talk: 1.4 }, { t: 0, expr: "joy" }, { t: w("h", "quién"), talk: 1 }, { t: w("h", "quién"), pose: "point", dur: 1.5 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "espera") - 0.2} text="❓ «*¿QUIÉN SOS?*»" color={RED} />
        <Card t={t} t0={w("h", "espera") - 0.2} t1={D("h") + 0.2} text="🤐 *DARYL NO DICE NADA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <PasilloBase t={t} alarm={t > w("i", "corre")} />,
    chars: [C("daryl7", "Daryl", 200, [{ t: 0, expr: "focus" }, { t: w("i", "corre"), walk: 880, run: true, dur: D("i") - w("i", "corre") }])],
    sfx: [{ t: w("i", "abierta"), s: "creak", v: 0.6 }, { t: w("i", "corre"), s: "siren", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "corre") - 0.2} text="🚪 *¡LA PUERTA ABIERTA!*" />
        <Card t={t} t0={w("i", "corre") - 0.2} t1={D("i") + 0.2} text="🏃 *DARYL ESCAPA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("daryl7", "Daryl", 540, [{ t: 0, expr: "anger" }, { t: w("j", "golpean"), pose: "cower", dur: 1.2 }, { t: w("j", "daryl", 1), talk: 0.8 }, { t: w("j", "daryl", 1), pose: "stand", dur: 99 }]),
      C("salv1", "", 200, [{ t: w("j", "rodean"), walk: 340, run: true, dur: 0.5 }]),
      C("salv2", "", 900, [{ t: w("j", "rodean"), walk: 760, run: true, dur: 0.5 }], { facing: -1 }),
      C("negan", "Negan", 1000, [hide(0), showAt(w("j", "negan")), { t: 0, expr: "neutral" }, { t: w("j", "quién"), talk: 0.8 }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("j", "golpean"), s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "negan") - 0.2} text="🚫 *LO ATRAPAN EN LA PUERTA*" color={RED} />
        <Card t={t} t0={w("j", "negan") - 0.2} t1={D("j") + 0.2} text="💪 «*DARYL*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    chars: [C("daryl7", "Daryl", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: 0, pose: "hold", dur: 99 }], { y: 1640, holding: () => <Foto /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "daryl") - 0.2} text="📸 *UNA FOTO DE GLENN*" color={RED} />
        <Card t={t} t0={w("k", "daryl") - 0.2} t1={D("k") + 0.2} text="😢 *DARYL LLORA EN SILENCIO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("dwight", "Dwight", 360, [{ t: 0, expr: "sadness" }]),
      C("sherry", "Sherry", 720, [{ t: 0, expr: "sadness" }, { t: w("l", "decirle"), talk: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "sherry") - 0.2} text="😢 *DWIGHT TAMBIÉN LLORA*" />
        <Card t={t} t0={w("l", "sherry") - 0.2} t1={D("l") + 0.2} text="💔 «*NO ME BUSQUES MÁS*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    fx: ({ t }) => (t < w("m", "daryl") + 0.5 ? <Notas t={t} /> : null),
    chars: [C("daryl7", "Daryl", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("m", "daryl"), expr: "focus" }], { y: 1640 })],
    sfx: [{ t: 0.2, s: "chime", v: 0.4 }, { t: 1.2, s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={D("m") - 0.4} t1={D("m") + 1} />
        <Card t={t} t0={0.2} t1={w("m", "daryl") - 0.2} text="🎶 *LA CANCIÓN OTRA VEZ*" />
        <Card t={t} t0={w("m", "daryl") - 0.2} t1={D("m") + 0.2} text="🚫 *NO DICE «SOY NEGAN»*" />
      </>
    ),
  },
};

export const w7c3: HorrorDef = {
  id: "w7c3",
  audio: T.audio,
  scenes,
  hook: "Daryl estaba encerrado… y una canción no paraba de sonar.",
  hookScene: "c",
  hookAt: w("c", "canción"),
  hookSfx: "chime",
  question: "¿Daryl es el más fuerte de todos? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T7 · CAP 3",
  dyn: true,
};
