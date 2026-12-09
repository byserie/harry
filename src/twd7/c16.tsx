import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Rifle } from "../twd/weapons";
import { Camion } from "../twd4/sets5";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Bate } from "../twd6/sets7";
import { Ataud, Tigre } from "./sets8";
import data from "../data/w7c16.audio.json";

const T = tools(data, "w7c16");
const { w, D } = T;

const Carroneros = ({ t, n = 7 }: { t: number; n?: number }) => (
  <W>
    {Array.from({ length: n }).map((_, i) => {
      const x = 80 + i * 150;
      const y = 1100 + Math.sin(t * 2 + i) * 4;
      return (
        <g key={i} transform={`translate(${x} ${y})`} stroke="#141418" strokeWidth={4}>
          <rect x={-24} y={-110} width={48} height={90} rx={10} fill={i % 2 ? "#3a3a40" : "#6a6a70"} />
          <circle cx={0} cy={-130} r={22} fill="#e8c4a4" />
          <path d="M -24 -140 q 24 -30 48 0" fill="#2a2a30" />
          <line x1={20} y1={-80} x2={70} y2={-60} strokeWidth={8} stroke="#2a2a2a" />
        </g>
      );
    })}
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "anger" }, { t: w("a", "vivo"), expr: "focus" }]),
      C("dwight", "Dwight", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤝 *DWIGHT SABE TODO DE NEGAN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    fx: ({ t }) => (t > w("b", "carroñeros") ? <Carroneros t={t} /> : null),
    chars: [
      C("dwight", "Dwight", 300, [{ t: 0, expr: "neutral" }, { t: 0.2, talk: 1.6 }]),
      C("rick5", "Rick", 700, [{ t: 0, expr: "focus" }, { t: w("b", "prepara"), pose: "point", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "carroñeros") - 0.2} text="🗓️ *SABEN CUÁNDO VIENE NEGAN*" />
        <Card t={t} t0={w("b", "carroñeros") - 0.2} t1={D("b") + 0.2} text="🗑️ *LOS CARROÑEROS TAMBIÉN*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    under: ({ t }) => (
      <>
        <W><g transform={`translate(${Math.max(820, 1500 - t * 500)} 1700)`}><Camion /></g></W>
        {t > w("c", "ataúd") ? <W><Ataud x={420} /></W> : null}
      </>
    ),
    chars: [C("negan", "Negan", 640, [hide(0), showAt(w("c", "ataúd")), { t: 0, expr: "joy" }, { t: w("c", "sasha"), pose: "point", dur: 1.4 }, { t: w("c", "dice"), talk: 1.6 }], { facing: -1, holding: () => <Bate /> })],
    sfx: [{ t: 0.2, s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ataúd") - 0.2} text="🚚 *NEGAN LLEGA*" color={RED} />
        <Card t={t} t0={w("c", "ataúd") - 0.2} t1={D("c") + 0.2} text="⚰️ *UN ATAÚD… CON SASHA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    fx: ({ t }) => <Carroneros t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: 0, expr: "focus" }, { t: w("d", "traicionan"), expr: "surprise" }]),
      C("jadis", "Jadis", 760, [{ t: 0, expr: "neutral" }, { t: w("d", "apuntan"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("d", "traicionan"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "traicionan") - 0.2} text="😨 *PERO…*" />
        <Card t={t} t0={w("d", "traicionan") - 0.2} t1={D("d") + 0.2} text="🐍 *¡LOS CARROÑEROS TRAICIONAN!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "surprise" }, { t: w("e", "cae"), rot: 80, dur: 0.4 }, { t: w("e", "cae"), move: { y: 1720 }, dur: 0.3 }]),
      C("negan", "Negan", 700, [{ t: 0, expr: "joy" }, { t: w("e", "ríe"), talk: 1 }], { facing: -1, holding: () => <Bate /> }),
      C("carl6", "Carl", 500, [hide(0), showAt(w("e", "carl")), { t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1640 }),
    ],
    sfx: [{ t: w("e", "disparan"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "negan") - 0.2} text="💥 *LE DISPARAN A RICK*" color={RED} />
        <Card t={t} t0={w("e", "negan") - 0.2} t1={D("e") + 0.2} text="🧎 *CARL DE RODILLAS*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    under: ({ t }) => <W><Ataud x={420} open={Math.min(1, Math.max(0, (t - w("f", "abre")) * 2))} /></W>,
    chars: [
      C("negan", "Negan", 760, [{ t: 0, expr: "joy" }, { t: w("f", "sale"), expr: "surprise" }], { facing: -1, holding: () => <Bate /> }),
      C("zombi5", "Sasha", 420, [hide(0), showAt(w("f", "sale")), { t: 0, expr: "neutral" }]),
    ],
    sfx: [{ t: w("f", "abre"), s: "creak", v: 0.7 }, { t: w("f", "muerta"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pero") - 0.2} text="⚰️ *NEGAN ABRE EL ATAÚD*" />
        <Card t={t} t0={w("f", "pero") - 0.2} t1={D("f") + 0.2} text="💔 *SASHA YA NO ES SASHA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    fx: ({ t }) => (t > w("g", "shiva") ? <W><Tigre x={Math.min(560, 340 + (t - w("g", "shiva")) * 600)} t={t} roar /></W> : null),
    chars: [
      C("salv1", "", 760, [{ t: 0, expr: "surprise" }, { t: 0.4, pose: "cower", dur: 99 }], { facing: -1 }),
      C("salv2", "", 960, [{ t: 0, expr: "surprise" }, { t: w("g", "salta"), pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "shiva"), s: "roar", v: 0.8 }],
    shake: [[w("g", "salta"), 10, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "shiva") - 0.2} text="🌀 *CAOS*" color={RED} />
        <Card t={t} t0={w("g", "shiva") - 0.2} t1={D("g") + 0.2} text="🐯 *¡APARECE SHIVA!*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [
      C("ezequiel", "Ezequiel", 100, [{ t: 0.2, walk: 260, dur: 1 }, { t: 0, expr: "focus" }]),
      C("carol5", "Carol", 0, [{ t: 0.4, walk: 420, dur: 1 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("morgan5", "Morgan", -100, [{ t: 0.6, walk: 580, dur: 1 }, { t: 0, expr: "anger" }]),
      C("maggie6", "Maggie", -200, [{ t: 0.8, walk: 740, dur: 1 }, { t: 0, expr: "focus" }]),
      C("daryl7", "Daryl", -300, [{ t: 1, walk: 900, dur: 1 }, { t: 0, expr: "focus" }]),
    ],
    sfx: [{ t: 0.3, s: "fanfare", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "ezequiel") - 0.2} text="🏰 *¡LLEGAN EL REINO Y HILLTOP!*" />
        <Card t={t} t0={w("h", "ezequiel") - 0.2} t1={D("h") + 0.2} text="⚔️ *VIENEN A PELEAR*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    fx: ({ t }) => <W><Tigre x={360} t={t} roar={t > w("i", "shiva") && t < w("i", "shiva") + 1} /></W>,
    chars: [
      C("ezequiel", "Ezequiel", 820, [{ t: 0, expr: "focus" }, { t: w("i", "shiva"), expr: "joy" }], { facing: -1 }),
      C("negan", "Negan", 1000, [{ t: 0, expr: "anger" }, hide(w("i", "shiva"))], { facing: -1, holding: () => <Bate /> }),
      C("salv1", "", 900, [{ t: 0, walk: 1150, run: true, dur: 1 }]),
    ],
    sfx: [{ t: w("i", "shiva"), s: "roar", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "negan") - 0.2} text="🏃 *LOS SALVADORES HUYEN*" />
        <Card t={t} t0={w("i", "negan") - 0.2} t1={w("i", "shiva") - 0.2} text="😡 *EL PLAN DE NEGAN SALIÓ MAL*" color={RED} />
        <Card t={t} t0={w("i", "shiva") - 0.2} t1={D("i") + 0.2} text="🐯 *SHIVA RUGE*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} dusk gate={1} />,
    chars: [
      C("negan", "Negan", 760, [{ t: 0, expr: "anger" }, { t: w("j", "dice"), talk: 1.8 }, { t: w("j", "destruir"), pose: "point", dur: 1.4 }], { facing: -1, holding: () => <Bate /> }),
      C("rick5", "Rick", 320, [{ t: 0, expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "destruir") - 0.2} text="🚚 *NEGAN SE VA*" />
        <Card t={t} t0={w("j", "destruir") - 0.2} t1={D("j") + 0.2} text="😈 «*TE VOY A DESTRUIR*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("maggie6", "Maggie", 540, [{ t: 0, expr: "focus" }, { t: 0.2, talk: D("k") - 0.6 }, { t: w("k", "muchos"), pose: "pointUp", dur: 1.6 }]),
      C("woodbury1", "", 180, [{ t: 0, expr: "joy" }]),
      C("woodbury2", "", 900, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("k", "juntos"), s: "cheer", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "somos") - 0.2} text="💪 «*YA NO ESTAMOS SOLOS*»" />
        <Card t={t} t0={w("k", "somos") - 0.2} t1={D("k") + 0.2} text="🤝 «*VAMOS A PELEAR JUNTOS*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("maggie6", "Maggie", 300, [{ t: 0, expr: "focus" }]),
      C("rick5", "Rick", 540, [{ t: 0, expr: "focus" }]),
      C("ezequiel", "Ezequiel", 780, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "hilltop") - 0.2} text="👀 *SE MIRAN LOS TRES LÍDERES*" />
        <Card t={t} t0={w("l", "hilltop") - 0.2} t1={D("l") + 0.2} text="🏘️ *HILLTOP, ALEXANDRIA Y EL REINO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("rick5", "Rick", 540, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 1 }, { t: w("m", "empieza"), pose: "pointUp", dur: 99 }], { holding: () => <Pistola /> }),
      C("michonne", "Michonne", 300, [{ t: 0, expr: "focus" }], { holding: () => <Katana /> }),
      C("daryl7", "Daryl", 780, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "empieza"), s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "empieza") - 0.2} text="🔥 «*VAMOS A GANAR*»" />
        <Card t={t} t0={w("m", "empieza") - 0.2} t1={D("m") + 0.2} text="⚔️ *EMPIEZA LA GUERRA TOTAL*" color={RED} />
      </>
    ),
  },
};

export const w7c16: HorrorDef = {
  id: "w7c16",
  audio: T.audio,
  scenes,
  hook: "Empezó la guerra… y Negan no estaba solo.",
  hookScene: "d",
  hookAt: w("d", "traicionan"),
  hookSfx: "boom",
  question: "¿Quién va a ganar la guerra? 👇",
  cta: "Sígueme para la Temporada 8 👆",
  part: "T7 · CAP 16",
  dyn: true,
};
