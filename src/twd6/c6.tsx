import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Ruinas, RutaSeca } from "../twd5/sets6";
import { Moto, RutaFila } from "./sets7";
import data from "../data/w6c6.audio.json";

const T = tools(data, "w6c6");
const { w, D } = T;

const Radio = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-60} width={34} height={60} rx={6} fill="#2a2a2a" />
    <line x1={8} y1={-60} x2={8} y2={-90} strokeWidth={4} />
  </g>
);

const Invernadero = () => (
  <W>
    <g stroke="#141418" strokeWidth={5} opacity={0.9}>
      <path d="M 40 1300 L 40 700 L 540 480 L 1040 700 L 1040 1300" fill="rgba(200,235,220,0.18)" />
      {[140, 290, 440, 640, 790, 940].map((x) => <line key={x} x1={x} y1={1300} x2={x} y2={700 - (x < 540 ? (x - 40) * 0.44 : (1040 - x) * 0.44) + 0} stroke="#8aa89a" strokeWidth={4} />)}
    </g>
  </W>
);

const Camion = () => (
  <W>
    <g transform="translate(760 1600)" stroke="#141418" strokeWidth={6}>
      <rect x={-300} y={-220} width={380} height={190} rx={60} fill="#d8d8d0" />
      <rect x={80} y={-200} width={170} height={170} fill="#c84a3a" />
      <rect x={110} y={-180} width={100} height={70} fill="#9ac0d8" />
      <circle cx={-200} cy={-20} r={40} fill="#222" />
      <circle cx={170} cy={-20} r={40} fill="#222" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <RutaFila t={t} n={10} />,
    under: () => <W><Moto x={300} /></W>,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0, pose: "ride", dur: 99 }, { t: w("a", "logran"), expr: "joy" }]),
      C("sasha", "Sasha", 620, [{ t: w("a", "logran"), pose: "cheer", dur: 1 }]),
      C("abraham", "Abraham", 820, [{ t: w("a", "logran"), pose: "cheer", dur: 1 }, { t: 0, expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="✅ *ALEJARON LA HORDA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <RutaSeca t={t} />,
    under: () => <W><Moto x={400} /></W>,
    chars: [
      C("daryl3", "Daryl", 400, [{ t: 0, pose: "ride", dur: 99 }, { t: w("b", "disparan"), expr: "surprise" }]),
      C("salv1", "", 900, [{ t: w("b", "disparan") - 0.3, pose: "point", dur: 2 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("b", "disparan"), s: "shot", v: 0.8 }, { t: w("b", "disparan") + 0.4, s: "shot", v: 0.7 }, { t: w("b", "separa"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "persiguen") - 0.2} text="💥 *¡LES DISPARAN!*" color={RED} />
        <Card t={t} t0={w("b", "persiguen") - 0.2} t1={D("b") + 0.2} text="🏍️ *DARYL SE SEPARA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl3", "Daryl", 540, [{ ...lie(90), t: 0.3 }, { t: w("c", "esconde"), rot: 0, dur: 0.6 }, { t: w("c", "encuentran"), expr: "surprise" }]),
      C("sherry", "Sherry", 820, [hide(0), showAt(w("c", "sherry"))], { facing: -1 }),
      C("tina", "Tina", 980, [hide(0), showAt(w("c", "tina"))], { facing: -1 }),
      C("dwight", "Dwight", 240, [hide(0), showAt(w("c", "dwight"))]),
    ],
    sfx: [{ t: 0.3, s: "crash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "encuentran") - 0.2} text="🌲 *DARYL CAE EN EL BOSQUE*" />
        <Card t={t} t0={w("c", "encuentran") - 0.2} t1={D("c") + 0.2} text="👥 *SHERRY, TINA Y DWIGHT*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("dwight", "Dwight", 300, [{ t: w("d", "quita"), pose: "hold", dur: 99 }, { t: 0, expr: "focus" }], { holding: (t) => (t > w("d", "quita") ? <Ballesta /> : null) }),
      C("daryl3", "Daryl", 560, [{ t: 0, pose: "crossed", dur: w("d", "escapa") }, { t: w("d", "escapa"), expr: "anger" }], { facing: -1 }),
      C("tina", "Tina", 820, [{ t: w("d", "enferma"), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "tina") - 0.2} text="🏹 *LE QUITAN LA BALLESTA*" color={RED} />
        <Card t={t} t0={w("d", "tina") - 0.2} t1={D("d") + 0.2} text="💉 *TINA NECESITA INSULINA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: () => <Invernadero />,
    chars: [
      C("daryl3", "Daryl", 280, [{ t: 0.2, walk: 380, dur: 1.4 }, { t: 0, expr: "focus" }]),
      C("tina", "Tina", 520, [{ t: 0.2, walk: 600, dur: 1.4 }, { t: 0, expr: "sadness" }]),
      C("dwight", "Dwight", 800, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "invernadero") - 0.2} text="🤝 *DARYL DECIDE AYUDARLOS*" />
        <Card t={t} t0={w("e", "invernadero") - 0.2} t1={D("e") + 0.2} text="🌿 *UN INVERNADERO VIEJO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: () => <Invernadero />,
    chars: [C("tina", "Tina", 540, [{ t: w("f", "agacha"), pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("f", "ataca"), expr: "surprise" }]), ...zs(1, 1000, 700, w("f", "muerto") - 0.6, 0.6, {})],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("f", "ataca") + 0.1} t1={D("f") + 0.2} />
        <Card t={t} t0={0.2} t1={w("f", "ataca")} text="😟 *TINA, DÉBIL*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("dwight", "Dwight", 300, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("sherry", "Sherry", 520, [{ t: w("g", "cuentan") - 0.1, talk: 3 }, { t: 0, expr: "sadness" }]),
      C("daryl3", "Daryl", 800, [{ t: w("g", "negan"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "negan") - 0.2} text="😢 *DWIGHT Y SHERRY LLORAN*" />
        <Card t={t} t0={w("g", "negan") - 0.2} t1={D("g") + 0.2} text="😨 *ESCAPAN DE UN TAL NEGAN*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0.2, talk: 3 }, { t: 0, expr: "joy" }]),
      C("dwight", "Dwight", 680, [{ t: w("h", "dwight"), expr: "joy" }], { facing: -1 }),
      C("sherry", "Sherry", 860, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "tenemos") - 0.2} text="🏘️ «*VENGAN A ALEXANDRIA*»" />
        <Card t={t} t0={w("h", "tenemos") - 0.2} t1={D("h") + 0.2} text="🙂 *DWIGHT PARECE ACEPTAR*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    under: ({ t }) => <W><Moto x={t < w("i", "roba") ? 760 : 760 + (t - w("i", "roba")) * 500} /></W>,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: w("i", "traiciona"), expr: "surprise" }, { t: w("i", "va"), expr: "anger" }]),
      C("dwight", "Dwight", 620, [{ t: w("i", "roba") - 0.4, walk: 760, dur: 0.4 }, { t: w("i", "roba"), pose: "ride", dur: 99 }, { t: w("i", "roba"), walk: 2000, dur: 3 }, hide(w("i", "roba") + 1.2)], { holding: () => <Ballesta /> }),
      C("sherry", "Sherry", 880, [{ t: w("i", "sherry"), walk: 1400, run: true, dur: 1.4 }]),
    ],
    sfx: [{ t: w("i", "roba"), s: "engine", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "roba") - 0.2} text="🐍 *DWIGHT LO TRAICIONA*" color={RED} />
        <Card t={t} t0={w("i", "roba") - 0.2} t1={D("i") + 0.2} text="🏍️ *LE ROBA MOTO Y BALLESTA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("abraham", "Abraham", 380, [{ t: w("j", "dice") - 0.1, talk: 1.4 }, { t: 0, expr: "joy" }]),
      C("sasha", "Sasha", 660, [{ t: w("j", "sasha", 1), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "gustás"), s: "sparkle", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "gustás") - 0.2} text="🧔 *ABRAHAM SE ANIMA*" />
        <Card t={t} t0={w("j", "gustás") - 0.2} t1={D("j") + 0.2} text="💘 «*ME GUSTÁS*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <RutaSeca t={t} />,
    fx: () => <Camion />,
    chars: [
      C("daryl3", "Daryl", 540, [{ t: w("k", "reencuentran"), pose: "wave", dur: 1 }, { t: 0, expr: "joy" }]),
      C("abraham", "Abraham", 200, [{ t: w("k", "reencuentran"), pose: "cheer", dur: 1 }, { t: 0, expr: "joy" }]),
      C("sasha", "Sasha", 360, [{ t: w("k", "reencuentran"), expr: "joy" }]),
    ],
    sfx: [{ t: 0.3, s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "reencuentran") - 0.2} text="⛽ *UN CAMIÓN DE COMBUSTIBLE*" />
        <Card t={t} t0={w("k", "reencuentran") - 0.2} t1={D("k") + 0.2} text="🤗 *SE REENCUENTRAN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [C("daryl3", "Daryl", 540, [{ t: w("l", "agarra"), pose: "hold", dur: 99 }, { t: w("l", "ayuda"), expr: "surprise" }], { holding: (t) => (t > w("l", "agarra") ? <Radio /> : null) })],
    sfx: [{ t: w("l", "agarra"), s: "static", v: 0.5 }, { t: w("l", "ayuda"), s: "static", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "ayuda") - 0.2} text="📻 *LA RADIO…*" />
        <Card t={t} t0={w("l", "ayuda") - 0.2} t1={D("l") + 0.2} text="🆘 «*¡AYUDA!*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [C("daryl3", "Daryl", 540, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "surprise" }, { t: w("m", "vivo"), expr: "joy" }], { holding: () => <Radio /> })],
    sfx: [{ t: w("m", "vivo"), s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "vivo") - 0.2} text="🎙️ *ES LA VOZ DE GLENN*" />
        <Card t={t} t0={w("m", "vivo") - 0.2} t1={D("m") + 0.2} text="😮 *¡GLENN ESTÁ VIVO!*" />
      </>
    ),
  },
};

export const w6c6: HorrorDef = {
  id: "w6c6",
  audio: T.audio,
  scenes,
  hook: "Daryl, Sasha y Abraham alejaron la horda… y conocieron a los Salvadores.",
  hookScene: "i",
  hookAt: w("i", "roba"),
  hookSfx: "boom",
  question: "¿Daryl tenía que ayudar a Dwight? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T6 · CAP 6",
  dyn: true,
};
