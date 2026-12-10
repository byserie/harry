import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola } from "../twd/weapons";
import { Alexandria, CasaAlex } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Basural, Trono } from "../twd7/sets8";
import { Carta, Contenedor } from "./sets9";
import data from "../data/w8c6.audio.json";

const T = tools(data, "w8c6");
const { w, D } = T;

const Corral = () => (
  <W>
    <g stroke="#141418" strokeWidth={5}>
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={80 + i * 85} y1={1500} x2={80 + i * 85} y2={1760} strokeWidth={8} stroke="#7a5a3a" />)}
      <line x1={60} y1={1540} x2={1020} y2={1540} stroke="#7a5a3a" strokeWidth={10} />
    </g>
  </W>
);

const Altavoz = () => (
  <W>
    <g transform="translate(760 1640)" stroke="#141418" strokeWidth={5}>
      <rect x={-80} y={-200} width={160} height={200} fill="#3a3a40" />
      <circle cx={0} cy={-140} r={50} fill="#5a5a60" />
      <circle cx={0} cy={-50} r={30} fill="#5a5a60" />
    </g>
  </W>
);

const Lluvia = ({ t }: { t: number }) => (
  <W>
    {Array.from({ length: 40 }).map((_, i) => (
      <line key={i} x1={(i * 53) % 1080} y1={((t * 1400 + i * 97) % 1900)} x2={((i * 53) % 1080) - 10} y2={((t * 1400 + i * 97) % 1900) + 40} stroke="#9ab0c8" strokeWidth={3} opacity={0.5} />
    ))}
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("a", "escribe"), pose: "hold", dur: 99 }], { y: 1640, holding: () => <Carta /> }),
      C("daryl7", "Daryl", 760, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="✉️ *CARTAS PARA LOS REINOS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("michonne", "Michonne", 320, [{ t: 0, expr: "neutral" }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Carta /> }),
      C("maggie6", "Maggie", 720, [{ t: 0, expr: "focus" }, { t: 0, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Carta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "todos") - 0.2} text="📜 *TODOS LEEN LAS CARTAS*" />
        <Card t={t} t0={w("b", "todos") - 0.2} t1={D("b") + 0.2} text="⚔️ «*ESTO NO TERMINÓ*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [C("rick5", "Rick", 400, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 520, dur: 1.6 }, { t: w("c", "foto"), pose: "hold", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "foto") - 0.2} text="🗑️ *RICK VA SOLO AL BASURAL*" />
        <Card t={t} t0={w("c", "foto") - 0.2} t1={D("c") + 0.2} text="📸 *LLEVA UNA FOTO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "focus" }, { t: w("d", "dice"), talk: 2.4 }]),
      C("jadis", "Jadis", 760, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "únanse") - 0.2} text="📉 «*NEGAN ESTÁ PERDIENDO*»" />
        <Card t={t} t0={w("d", "únanse") - 0.2} t1={D("d") + 0.2} text="🤝 «*ÚNANSE DE NUEVO*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Basural t={t} />,
    under: () => <W><Contenedor x={780} /></W>,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "neutral" }, { t: w("e", "ataca"), expr: "surprise" }, { t: w("e", "meten") - 0.2, walk: 780, dur: 0.6 }, hide(w("e", "meten") + 0.5)]),
      C("carro", "", 140, [hide(0), showAt(w("e", "ataca")), { t: w("e", "ataca"), walk: 280, run: true, dur: 0.4 }]),
    ],
    sfx: [{ t: w("e", "meten") + 0.5, s: "clank", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "ataca") - 0.2} text="🧊 *JADIS LO MIRA…*" />
        <Card t={t} t0={w("e", "ataca") - 0.2} t1={D("e") + 0.2} text="📦 *¡LO ENCIERRAN EN UN CONTENEDOR!*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Basural t={t} />,
    under: () => <W><Contenedor x={540} /></W>,
    fx: ({ t }) => <Lluvia t={t} />,
    chars: [C("jadis", "Jadis", 900, [{ t: 0, expr: "neutral" }, { t: w("f", "foto"), pose: "hold", dur: 1.4 }], { facing: -1 })],
    sfx: [{ t: 0.2, s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "jadis") - 0.2} text="🌧️ *SOLO, BAJO LA LLUVIA*" />
        <Card t={t} t0={w("f", "jadis") - 0.2} t1={D("f") + 0.2} text="📸 *JADIS LE SACA UNA FOTO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hilltop t={t} />,
    under: () => <Corral />,
    chars: [
      C("gregory", "Gregory", 300, [{ t: 0, expr: "anger" }, { t: w("g", "gregory"), talk: 1 }, { t: w("g", "gregory"), pose: "point", dur: 1 }]),
      C("maggie6", "Maggie", 700, [{ t: 0, expr: "focus" }, { t: w("g", "maggie", 1), talk: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "maggie", 1) - 0.2} text="🔪 *GREGORY QUIERE MATARLOS*" color={RED} />
        <Card t={t} t0={w("g", "maggie", 1) - 0.2} t1={D("g") + 0.2} text="✋ *MAGGIE DICE QUE NO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("maggie6", "Maggie", 360, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: D("h") - 0.5 }, { t: 0, pose: "think", dur: 1.4 }]),
      C("jesus", "Jesús", 720, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "matamos") - 0.2} text="🔓 «*SI LOS SOLTAMOS, VUELVEN*»" />
        <Card t={t} t0={w("h", "matamos") - 0.2} t1={D("h") + 0.2} text="😈 «*SI LOS MATAMOS, SOMOS NEGAN*»" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carl6", "Carl", 360, [{ t: 0, expr: "joy" }, { t: w("i", "invita"), talk: 1.4 }, { t: w("i", "invita"), pose: "wave", dur: 1.4 }]),
      C("siddiq", "Siddiq", 720, [{ t: 0, expr: "surprise" }, { t: w("i", "invita"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "invita") - 0.2} text="🥫 *CARL VISITA A SIDDIQ*" />
        <Card t={t} t0={w("i", "invita") - 0.2} t1={D("i") + 0.2} text="🏠 «*VENÍ A ALEXANDRIA*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Trono t={t} />,
    chars: [C("ezequiel", "Ezequiel", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "ya") - 0.2} text="🚪 *EZEQUIEL NO SALE DE SU CUARTO*" />
        <Card t={t} t0={w("j", "ya") - 0.2} t1={D("j") + 0.2} text="😔 *YA NO ES REY*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Trono t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 700, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640, facing: -1 }),
      C("carol5", "Carol", 340, [{ t: 0, expr: "focus" }, { t: w("k", "dice"), talk: 2.4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "aunque") - 0.2} text="💪 «*TU GENTE TE NECESITA*»" />
        <Card t={t} t0={w("k", "aunque") - 0.2} t1={D("k") + 0.2} text="🎭 «*AUNQUE SEA ACTUANDO*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("michonne", "Michonne", 300, [{ t: 0.2, walk: 1100, dur: D("l") - 0.4 }, { t: 0, expr: "focus" }], { holding: () => <Katana /> }),
      C("rosita", "Rosita", 140, [{ t: 0.3, walk: 960, dur: D("l") - 0.4 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "rumbo") - 0.2} text="⚔️ *MICHONNE Y ROSITA SALEN*" />
        <Card t={t} t0={w("l", "rumbo") - 0.2} t1={D("l") + 0.2} text="🏭 *RUMBO AL SANTUARIO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    under: () => <Altavoz />,
    chars: [
      C("salv1", "", 640, [{ t: 0, expr: "joy" }], { facing: 1 }),
      C("michonne", "Michonne", 260, [{ t: 0, expr: "focus" }, { t: w("m", "michonne"), pose: "point", dur: 99 }, { t: w("m", "michonne"), expr: "anger" }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: w("m", "espada"), s: "whoosh", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "michonne") - 0.2} text="🔊 *UN ALTAVOZ PARA LOS MUERTOS*" color={RED} />
        <Card t={t} t0={w("m", "michonne") - 0.2} t1={D("m") + 0.2} text="⚔️ *MICHONNE SACA SU ESPADA*" />
      </>
    ),
  },
};

export const w8c6: HorrorDef = {
  id: "w8c6",
  audio: T.audio,
  scenes,
  hook: "Rick fue solo a ver a Jadis… y ella lo encerró.",
  hookScene: "e",
  hookAt: w("e", "meten"),
  hookSfx: "clank",
  question: "¿Rick confía demasiado en la gente? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T8 · CAP 6",
  dyn: true,
};
