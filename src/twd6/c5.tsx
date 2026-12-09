import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Alcantarilla } from "../twd/sets2";
import { C, Card, RED, W, zs } from "../twd3/kit";
import { Alexandria, CasaAlex, Hospital } from "../twd5/sets6";
import { Globo } from "./sets7";
import data from "../data/w6c5.audio.json";

const T = tools(data, "w6c5");
const { w, D } = T;

const Planos = () => (
  <W>
    <g transform="translate(540 1480)" stroke="#141418" strokeWidth={4}>
      <rect x={-200} y={-90} width={400} height={180} fill="#dce8f4" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-170 + i * 90} y={-60} width={60} height={60} fill="none" />)}
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [
      C("rick5", "Rick", -80, [{ t: w("a", "llega"), walk: 480, run: true, dur: 1.6 }, { t: 0, expr: "focus" }]),
      ...zs(4, -300, 120, w("a", "miles"), 2.4, {}),
    ],
    sfx: [{ t: w("a", "justo"), s: "clank", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏃 *RICK ENTRA JUSTO A TIEMPO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [...zs(5, -200, 300, 0.2, 3, { gap: 110 }), C("woodbury1", "", 760, [{ t: w("b", "pánico"), pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("b", "golpean"), s: "knock", v: 0.7 }, { t: w("b", "golpean") + 0.5, s: "knock", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "adentro") - 0.2} text="🧱 *LA HORDA RODEA LOS MUROS*" color={RED} />
        <Card t={t} t0={w("b", "adentro") - 0.2} t1={D("b") + 0.2} text="😱 *PÁNICO ADENTRO*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("woodbury1", "", 300, [{ t: 0.2, pose: "armsUp", dur: 1.2 }, { t: 0, expr: "surprise" }]),
      C("woodbury2", "", 600, [{ t: w("c", "roban"), walk: 900, run: true, dur: 1 }, { t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "roban") - 0.2} text="😭 *LLORAN Y GRITAN*" />
        <Card t={t} t0={w("c", "roban") - 0.2} t1={D("c") + 0.2} text="🥫 *ROBAN COMIDA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    fx: () => <Planos />,
    chars: [C("deanna", "Deanna", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "sienta") - 0.2} text="💔 *DEANNA YA NO PUEDE*" />
        <Card t={t} t0={w("d", "sienta") - 0.2} t1={D("d") + 0.2} text="📐 *PLANOS DE UN FUTURO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 540, [{ t: 0.2, talk: D("e") - 0.6 }, { t: 0.4, pose: "point", dur: 1.6 }, { t: 0, expr: "focus" }]),
      C("woodbury1", "", 220, [{ t: w("e", "escucha"), expr: "joy" }]),
      C("spencer", "Spencer", 860, [{ t: w("e", "escucha"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "tenemos", 1) - 0.2} text="🗣️ «*ESTAMOS VIVOS*»" />
        <Card t={t} t0={w("e", "tenemos", 1) - 0.2} t1={D("e") + 0.2} text="💪 «*TENEMOS QUE PELEAR*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("maggie", "Maggie", 380, [{ t: 0.2, walk: 260, dur: 1 }, { t: 0, expr: "sadness" }]),
      C("aaron", "Aaron", 680, [{ t: w("f", "frena"), pose: "point", dur: 1 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "quiere") - 0.2} text="😢 *GLENN NO VOLVIÓ*" />
        <Card t={t} t0={w("f", "quiere") - 0.2} t1={D("f") + 0.2} text="✋ *AARON LA FRENA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alcantarilla t={t} />,
    chars: [
      C("aaron", "Aaron", 300, [{ t: 0.2, walk: 480, dur: 2 }, { t: w("g", "lleno"), expr: "surprise" }, { t: w("g", "volver"), walk: 100, run: true, dur: 1 }]),
      C("maggie", "Maggie", 140, [{ t: 0.2, walk: 320, dur: 2 }, { t: w("g", "lleno"), expr: "surprise" }, { t: w("g", "volver"), walk: -60, run: true, dur: 1 }]),
      ...zs(3, 1100, 800, w("g", "lleno"), 2, {}),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "lleno") - 0.2} text="🕳️ *POR LA ALCANTARILLA*" />
        <Card t={t} t0={w("g", "lleno") - 0.2} t1={D("g") + 0.2} text="🧟 *LLENA DE MUERTOS*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("maggie6", "Maggie", 380, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "sadness" }]),
      C("aaron", "Aaron", 680, [{ t: w("h", "embarazada"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "embarazada"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "embarazada") - 0.2} text="🤫 *UN SECRETO*" />
        <Card t={t} t0={w("h", "embarazada") - 0.2} t1={D("h") + 0.2} text="🤰 *MAGGIE ESTÁ EMBARAZADA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("rick5", "Rick", 420, [{ t: 0.3, walk: 480, dur: 1 }, { t: 0, expr: "joy" }]),
      C("jessie", "Jessie", 660, [{ t: 0.3, walk: 600, dur: 1 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "besan"), s: "sparkle", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "besan") - 0.4} text="💞 *RICK Y JESSIE*" />
        <Card t={t} t0={w("i", "besan") - 0.4} t1={D("i") + 0.2} text="💋 *SE BESAN*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [C("denise", "Denise", 540, [{ t: 0, expr: "surprise" }, { t: w("j", "miedo"), pose: "cower", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "miedo") - 0.2} text="🩺 *DENISE, A CARGO DE LA ENFERMERÍA*" />
        <Card t={t} t0={w("j", "miedo") - 0.2} t1={D("j") + 0.2} text="😰 *NO ES DOCTORA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [
      C("denise", "Denise", 420, [{ t: 0.2, pose: "hold", dur: 2 }, { t: 0, expr: "focus" }, { t: w("k", "logra"), expr: "joy" }, { t: w("k", "llora"), pose: "cheer", dur: 1.4 }]),
      C("chico", "", 720, [{ t: 0, pose: "sit", dur: 99 }, { t: w("k", "logra"), expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    sfx: [{ t: w("k", "logra"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "logra") - 0.2} text="🩹 *INTENTA SALVARLO*" />
        <Card t={t} t0={w("k", "logra") - 0.2} t1={D("k") + 0.2} text="🥹 *¡SÍ PUEDE!*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    fx: ({ t }) => (t > w("l", "globo") - 0.3 ? <W><Globo t={t - w("l", "globo")} x={880} y={500} /></W> : null),
    chars: [C("maggie6", "Maggie", 400, [{ t: w("l", "globo"), look: 1 }, { t: w("l", "globo"), expr: "surprise" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "globo") - 0.2} text="🗼 *MAGGIE EN LA TORRE*" />
        <Card t={t} t0={w("l", "globo") - 0.2} t1={D("l") + 0.2} text="🎈 *UN GLOBO VERDE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("maggie6", "Maggie", 540, [{ t: 0, expr: "sadness" }, { t: w("m", "espera"), expr: "neutral" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "espera") - 0.2} text="💭 *MAGGIE PIENSA EN GLENN*" />
        <Card t={t} t0={w("m", "espera") - 0.2} t1={D("m") + 0.2} text="🤍 *Y ESPERA*" />
      </>
    ),
  },
};

export const w6c5: HorrorDef = {
  id: "w6c5",
  audio: T.audio,
  scenes,
  hook: "Los muertos rodearon Alexandria… y nadie sabía qué hacer.",
  hookScene: "b",
  hookAt: w("b", "golpean"),
  hookSfx: "boom",
  question: "¿Vos te hubieras quedado en Alexandria? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T6 · CAP 5",
  dyn: true,
};
