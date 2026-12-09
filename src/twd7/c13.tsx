import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola, Rifle } from "../twd/weapons";
import { Baston } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { CasitaCarol, Reino, Trono } from "./sets8";
import data from "../data/w7c13.audio.json";

const T = tools(data, "w7c13");
const { w, D } = T;

const Cerdos = ({ n = 3 }: { n?: number }) => (
  <W>
    {Array.from({ length: n }).map((_, i) => (
      <g key={i} transform={`translate(${260 + i * 220} 1720)`} stroke="#141418" strokeWidth={4}>
        <ellipse cx={0} cy={-50} rx={70} ry={44} fill="#f0a8b0" />
        <circle cx={62} cy={-64} r={30} fill="#f0a8b0" />
        <ellipse cx={84} cy={-60} rx={12} ry={9} fill="#e08890" />
        <circle cx={60} cy={-74} r={4} fill="#141418" />
      </g>
    ))}
  </W>
);

const Lanza = () => (
  <g stroke="#141418" strokeWidth={4}>
    <line x1={0} y1={0} x2={10} y2={-170} stroke="#7a5a3a" strokeWidth={10} />
    <polygon points="4,-170 16,-170 10,-200" fill="#c8c8c8" />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("salv1", "", 1100, [hide(0), showAt(w("a", "salvadores")), { t: w("a", "salvadores"), walk: 760, dur: 1.2 }], { facing: -1, holding: () => <Rifle /> }),
      C("salv2", "", 1100, [hide(0), showAt(w("a", "salvadores") + 0.3), { t: w("a", "salvadores") + 0.3, walk: 920, dur: 1.2 }], { facing: -1 }),
      C("ezequiel", "Ezequiel", 300, [{ t: 0, expr: "neutral" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚚 *LOS SALVADORES EN EL REINO*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    under: () => <Cerdos />,
    chars: [
      C("ezequiel", "Ezequiel", 200, [{ t: 0, expr: "neutral" }, { t: w("b", "falta"), expr: "surprise" }]),
      C("salv1", "", 900, [{ t: 0, expr: "anger" }, { t: w("b", "falta"), talk: 1 }, { t: w("b", "apuntan"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
      C("richard", "Richard", 600, [{ t: 0, expr: "neutral" }, { t: w("b", "richard"), expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "falta") - 0.2} text="🐷 *LOS CERDOS, COMO SIEMPRE*" />
        <Card t={t} t0={w("b", "falta") - 0.2} t1={D("b") + 0.2} text="⚠️ «*FALTA UNO*»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [C("richard", "Richard", 540, [{ t: 0, expr: "anger" }, { t: w("c", "plan"), pose: "think", dur: 2 }, { t: w("c", "enoje"), pose: "point", dur: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "plan") - 0.2} text="⚔️ *RICHARD QUIERE GUERRA*" color={RED} />
        <Card t={t} t0={w("c", "plan") - 0.2} t1={D("c") + 0.2} text="🤫 *UN PLAN SECRETO*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("salv1", "", 860, [{ t: 0, expr: "anger" }, { t: w("d", "dispara"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
      C("benjamin", "Benjamín", 380, [{ t: 0, expr: "surprise" }]),
      C("morgan5", "Morgan", 180, [{ t: 0, expr: "surprise" }], { holding: () => <Baston /> }),
    ],
    sfx: [{ t: w("d", "dispara"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("d", "benjamín") - 0.2} t1={D("d") + 0.3} />
        <Card t={t} t0={0.2} t1={w("d", "benjamín") - 0.2} text="💥 *EL PLAN SALE MAL*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [
      C("morgan5", "Morgan", 100, [{ t: 0, expr: "sadness" }, { t: 0.1, walk: 460, run: true, dur: 1.4 }]),
      C("carol5", "Carol", 760, [{ t: w("e", "casa"), expr: "surprise" }, { t: w("e", "tarde"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "tarde") - 0.2} text="🏃 *MORGAN CORRE A LO DE CAROL*" />
        <Card t={t} t0={w("e", "tarde") - 0.2} t1={D("e") + 0.2} text="💔 *ES TARDE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasitaCarol t={t} night />,
    chars: [C("morgan5", "Morgan", 540, [{ t: 0, expr: "sadness" }, { t: w("f", "grita"), talk: 0.8 }, { t: w("f", "grita"), pose: "sad", dur: 99 }])],
    sfx: [{ t: w("f", "grita"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "llora") - 0.2} text="🚪 *SE ENCIERRA*" />
        <Card t={t} t0={w("f", "llora") - 0.2} t1={D("f") + 0.2} text="😭 *YA NO PUEDE MÁS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Reino t={t} />,
    chars: [
      C("morgan5", "Morgan", 320, [{ t: 0, expr: "sadness" }, { t: w("g", "culpa"), expr: "anger" }], { holding: () => <Baston /> }),
      C("richard", "Richard", 760, [{ t: 0, expr: "neutral" }, { t: w("g", "richard", 1), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "que") - 0.2} text="🔎 *MORGAN DESCUBRE LA VERDAD*" />
        <Card t={t} t0={w("g", "que") - 0.2} t1={D("g") + 0.2} text="😠 *FUE CULPA DE RICHARD*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "anger" }, { t: w("h", "pierde"), walk: 520, run: true, dur: 0.6 }], { holding: () => <Baston /> }),
      C("richard", "Richard", 700, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("salv1", "", 980, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "acaba"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "acaba")} t1={D("h") + 0.3} />
        <Card t={t} t0={0.2} t1={w("h", "acaba")} text="😡 *MORGAN PIERDE EL CONTROL*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    under: () => <Cerdos n={4} />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 1.4 }, { t: 0.2, pose: "point", dur: 1.4 }], { holding: () => <Baston /> }),
      C("salv1", "", 800, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "les", 1) - 0.2} text="👉 «*ÉL LO HIZO*»" />
        <Card t={t} t0={w("i", "les", 1) - 0.2} t1={D("i") + 0.2} text="🐷 *LES DA LO QUE FALTABA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "sadness" }], { holding: () => <Baston /> }),
      C("carol5", "Carol", 720, [{ t: 0, expr: "neutral" }, { t: w("j", "pregunta"), talk: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pregunta") - 0.2} text="🏡 *MORGAN VA A LO DE CAROL*" />
        <Card t={t} t0={w("j", "pregunta") - 0.2} t1={D("j") + 0.2} text="❓ «*¿QUÉ PASÓ CON GLENN?*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "sadness" }, { t: w("k", "verdad"), talk: 2.4 }], { holding: () => <Baston /> }),
      C("carol5", "Carol", 720, [{ t: 0, expr: "neutral" }, { t: w("k", "glenn"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "glenn") - 0.2} text="💔 *MORGAN DICE LA VERDAD*" />
        <Card t={t} t0={w("k", "glenn") - 0.2} t1={D("k") + 0.2} text="😢 *GLENN Y ABRAHAM MURIERON*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasitaCarol t={t} />,
    chars: [C("carol5", "Carol", 540, [{ t: 0, pose: "sit", dur: w("l", "levanta") }, { t: 0, expr: "sadness" }, { t: w("l", "cambia"), expr: "anger" }, { t: w("l", "levanta"), move: { y: 1600 }, dur: 0.4 }], { y: 1640 })],
    sfx: [{ t: w("l", "levanta"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "cambia") - 0.2} text="🤐 *CAROL SE QUEDA CALLADA*" />
        <Card t={t} t0={w("l", "cambia") - 0.2} t1={D("l") + 0.2} text="🔥 *ALGO CAMBIA EN SU CARA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => (t < w("m", "morgan") ? <Trono t={t} /> : <Reino t={t} />),
    chars: [
      C("carol5", "Carol", 360, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 1.6 }, hide(w("m", "morgan"))]),
      C("ezequiel", "Ezequiel", 760, [{ t: 0, expr: "surprise" }, hide(w("m", "morgan"))], { facing: -1 }),
      C("morgan5", "Morgan", 540, [hide(0), showAt(w("m", "morgan")), { t: 0, expr: "anger" }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Lanza /> }),
    ],
    sfx: [{ t: w("m", "afila"), s: "scratch", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "morgan") - 0.2} text="⚔️ «*ES HORA DE PELEAR*»" color={RED} />
        <Card t={t} t0={w("m", "morgan") - 0.2} t1={D("m") + 0.2} text="🔪 *MORGAN AFILA SU BASTÓN*" color={RED} />
      </>
    ),
  },
};

export const w7c13: HorrorDef = {
  id: "w7c13",
  audio: T.audio,
  scenes,
  hook: "Morgan prometió no matar… y algo lo rompió.",
  hookScene: "h",
  hookAt: w("h", "pierde"),
  hookSfx: "heartbeat",
  question: "¿Morgan hizo bien en volver a pelear? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T7 · CAP 13",
  dyn: true,
};
