import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Cuchillo, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt } from "../twd3/kit";
import { Alexandria, CasaAlex, Galletas } from "../twd5/sets6";
import { BaseAntenas, PasilloBase } from "./sets7";
import data from "../data/w6c12.audio.json";

const T = tools(data, "w6c12");
const { w, D } = T;

const Libreta = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-50} width={60} height={50} fill="#f4f0e4" />
    {[0, 1, 2].map((i) => <line key={i} x1={8} y1={-40 + i * 12} x2={52} y2={-40 + i * 12} />)}
  </g>
);

const Radio = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-60} width={34} height={60} rx={6} fill="#2a2a2a" />
    <line x1={8} y1={-60} x2={8} y2={-90} strokeWidth={4} />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 540, [{ t: 0.2, talk: D("a") - 0.6 }, { t: 0.4, pose: "point", dur: 1.6 }, { t: 0, expr: "focus" }]),
      C("woodbury1", "", 220, [{ t: 0, expr: "surprise" }]),
      C("tobin", "Tobin", 860, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚔️ *ATACAR PRIMERO*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("morgan5", "Morgan", 380, [{ t: 0.2, talk: 2 }, { t: 0, expr: "sadness" }]),
      C("rick5", "Rick", 700, [{ t: w("b", "votan"), pose: "pointUp", dur: 1 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "nadie") - 0.2} text="🦯 «*HAY OTRA FORMA*»" />
        <Card t={t} t0={w("b", "nadie") - 0.2} t1={D("b") + 0.2} text="🙋 *TODOS VOTAN QUE SÍ*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [C("carol5", "Carol", 540, [{ t: 0.2, pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { holding: (t) => (t < w("c", "anota") ? <Galletas /> : <Libreta />) })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "anota") - 0.2} text="🍪 *MUCHAS GALLETAS*" />
        <Card t={t} t0={w("c", "anota") - 0.2} t1={D("c") + 0.2} text="📝 *CAROL SE SIENTE CULPABLE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carol5", "Carol", 440, [{ t: w("d", "sonríe"), expr: "joy" }, { t: w("d", "pero"), expr: "sadness" }]),
      C("tobin", "Tobin", 640, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("d", "beso"), s: "sparkle", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pero") - 0.2} text="💋 *CAROL Y TOBIN*" />
        <Card t={t} t0={w("d", "pero") - 0.2} t1={D("d") + 0.2} text="💔 *ALGO SE ESTÁ ROMPIENDO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <BaseAntenas t={t} />,
    chars: [
      C("rick5", "Rick", 200, [{ t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("glenn4", "Glenn", 360, [{ t: 0, expr: "focus" }]),
      C("salv1", "", 780, [{ t: w("e", "cabeza"), expr: "surprise" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "usan") - 0.2} text="📡 *LA BASE DE LOS SALVADORES*" />
        <Card t={t} t0={w("e", "usan") - 0.2} t1={D("e") + 0.2} text="🎭 *UN ENGAÑO PARA LOS GUARDIAS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("glenn4", "Glenn", 440, [{ t: 0.3, walk: 520, dur: 2 }, { t: 0, expr: "sadness" }, { t: w("f", "tiembla"), pose: "sad", dur: 99 }], { holding: () => <Cuchillo /> }),
      C("salv2", "", 720, [{ ...lie(90), t: 0 }, { t: 0, expr: "sleep" }], { y: 1640 }),
    ],
    sfx: [{ t: w("f", "tiembla"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "glenn", 1) - 0.2} text="🌙 *LOS QUE DUERMEN*" />
        <Card t={t} t0={w("f", "glenn", 1) - 0.2} t1={D("f") + 0.2} text="😢 *A GLENN LE TIEMBLA LA MANO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <PasilloBase t={t} fotos />,
    chars: [
      C("glenn4", "Glenn", 560, [{ t: w("g", "pared"), expr: "surprise" }, { t: w("g", "horrible"), expr: "sadness" }]),
      C("heath", "Heath", 780, [{ t: w("g", "pared"), expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "fotos", 1) - 0.2} text="📸 *UNA PARED DE FOTOS*" />
        <Card t={t} t0={w("g", "fotos", 1) - 0.2} t1={D("g") + 0.2} text="😨 *GENTE QUE ELLOS MATARON*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <PasilloBase t={t} alarm={t > w("h", "alarma") - 0.2} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: w("h", "disparos"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("michonne", "Michonne", 480, [{ t: w("h", "pelean"), pose: "armsUp", dur: 0.6 }, { t: 0, expr: "focus" }]),
      C("salv1", "", 820, [{ t: w("h", "despiertan"), walk: 720, run: true, dur: 0.6 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("h", "alarma"), s: "siren", v: 0.6 }, { t: w("h", "disparos"), s: "shot", v: 0.7 }, { t: w("h", "disparos") + 0.4, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "disparos") - 0.2} text="🚨 *¡SUENA UNA ALARMA!*" color={RED} />
        <Card t={t} t0={w("h", "disparos") - 0.2} t1={D("h") + 0.2} text="⚔️ *PASILLO POR PASILLO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: w("i", "feliz"), pose: "cheer", dur: 1.2 }, { t: 0, expr: "joy" }]),
      C("glenn4", "Glenn", 640, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "rick") - 0.2} text="🏆 *GANAN*" />
        <Card t={t} t0={w("i", "rick") - 0.2} t1={D("i") + 0.2} text="🤔 *¿NEGAN MURIÓ AHÍ?*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("salv2", "", 660, [{ t: 0, pose: "sit", dur: 99 }, { t: w("j", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
      C("rick5", "Rick", 380, [{ t: w("j", "muchos"), expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "hay") - 0.2} text="😏 «*NEGAN NO ESTÁ ACÁ*»" color={RED} />
        <Card t={t} t0={w("j", "hay") - 0.2} t1={D("j") + 0.2} text="😨 «*HAY MUCHOS MÁS*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <BaseAntenas t={t} />,
    chars: [
      C("carol5", "Carol", 400, [{ t: w("k", "rodean"), pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }]),
      C("maggie6", "Maggie", 560, [{ t: w("k", "rodean"), pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }]),
      C("paula", "", 860, [hide(0), showAt(w("k", "unos")), { t: w("k", "apuntan"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
      C("salv1", "", 160, [hide(0), showAt(w("k", "unos")), { t: w("k", "apuntan"), pose: "point", dur: 99 }], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "rodean") - 0.2} text="🚗 *CAROL Y MAGGIE ESPERABAN*" />
        <Card t={t} t0={w("k", "rodean") - 0.2} t1={D("k") + 0.2} text="😱 *LAS RODEAN*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <BaseAntenas t={t} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "surprise" }], { holding: () => <Radio /> })],
    sfx: [{ t: 0.2, s: "static", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "hablemos") - 0.2} text="📻 «*TENEMOS A SUS AMIGAS*»" color={RED} />
        <Card t={t} t0={w("l", "hablemos") - 0.2} t1={D("l") + 0.2} text="🗣️ «*HABLEMOS*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <BaseAntenas t={t} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, pose: "hold", dur: 99 }, { t: w("m", "sabe"), expr: "anger" }], { holding: () => <Radio /> })],
    sfx: [{ t: w("m", "sabe"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "sabe") - 0.2} text="📻 *RICK MIRA LA RADIO*" />
        <Card t={t} t0={w("m", "sabe") - 0.2} t1={D("m") + 0.2} text="😈 *NEGAN SABE QUIÉNES SON*" color={RED} />
      </>
    ),
  },
};

void W;

export const w6c12: HorrorDef = {
  id: "w6c12",
  audio: T.audio,
  scenes,
  hook: "Atacaron a los Salvadores mientras dormían… y no era suficiente.",
  hookScene: "j",
  hookAt: w("j", "hay"),
  hookSfx: "boom",
  question: "¿Atacar a los Salvadores fue un error? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T6 · CAP 12",
  dyn: true,
};
