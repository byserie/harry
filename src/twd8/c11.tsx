import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Hilltop, PasilloBase } from "../twd6/sets7";
import { Santuario } from "../twd7/sets8";
import { Pantano } from "./sets9";
import data from "../data/w8c11.audio.json";

const T = tools(data, "w8c11");
const { w, D } = T;

const Balas = ({ t }: { t: number }) => (
  <W>
    <g transform="translate(760 1560)" stroke="#141418" strokeWidth={4}>
      <rect x={-160} y={0} width={320} height={80} fill="#6a5a4a" />
      {Array.from({ length: Math.min(10, Math.floor(t * 3)) }).map((_, i) => (
        <rect key={i} x={-140 + i * 28} y={-40} width={16} height={40} rx={6} fill="#c8a040" />
      ))}
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 160, [{ t: 0, expr: "neutral" }, { t: w("a", "ahora"), walk: 460, dur: 3 }]),
      C("aaron", "Aaron", 40, [{ t: 0, expr: "neutral" }, { t: w("a", "ahora") + 0.3, walk: 700, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚶 *RUMBO A HILLTOP*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Pantano t={t} />,
    chars: [
      C("daryl7", "Daryl", 300, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 420, dur: 2.5 }], { holding: () => <Ballesta /> }),
      C("tara", "Tara", 120, [{ t: 0, expr: "neutral" }, { t: 0.5, walk: 640, dur: 2.5 }], { holding: () => <Pistola /> }),
      C("rosita", "Rosita", -40, [{ t: 0, expr: "neutral" }, { t: 0.7, walk: 860, dur: 2.5 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: 0.4, s: "splash", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "hay") - 0.2} text="🌿 *POR EL PANTANO*" />
        <Card t={t} t0={w("b", "hay") - 0.2} t1={D("b") + 0.2} text="🧟 *MUERTOS ESCONDIDOS*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Pantano t={t} />,
    chars: [
      C("daryl7", "Daryl", 360, [{ t: 0, expr: "focus" }, { t: w("c", "daryl"), pose: "point", dur: 1.4 }], { holding: () => <Ballesta /> }),
      C("salv1", "", 900, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 760, dur: 2 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("c", "trampas"), s: "clank", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "daryl") - 0.2} text="👣 *LOS SALVADORES LOS SIGUEN*" color={RED} />
        <Card t={t} t0={w("c", "daryl") - 0.2} t1={D("c") + 0.2} text="🪤 *DARYL PONE TRAMPAS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Pantano t={t} />,
    chars: [
      C("tara", "Tara", 280, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "point", dur: 1.8 }, { t: w("d", "le"), talk: 1.6 }], { holding: () => <Pistola /> }),
      C("daryl7", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("d", "daryl", 1), talk: 1.2 }], { facing: -1 }),
      C("dwight", "Dwight", 840, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "daryl", 1) - 0.2} text="😡 «*ÉL MATÓ A DENISE*»" color={RED} />
        <Card t={t} t0={w("d", "daryl", 1) - 0.2} t1={D("d") + 0.2} text="✋ «*LO NECESITAMOS*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Pantano t={t} />,
    chars: [C("dwight", "Dwight", 540, [{ t: 0, expr: "focus" }, { t: w("e", "les"), pose: "point", dur: 1.4 }, { t: w("e", "y"), expr: "joy" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "y") - 0.2} text="🧭 *DWIGHT LOS GUÍA*" />
        <Card t={t} t0={w("e", "y") - 0.2} t1={D("e") + 0.2} text="🎭 *ENGAÑA A LOS SALVADORES*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("gabriel", "Gabriel", 360, [{ t: 0, expr: "sadness" }, { t: w("f", "escapan"), walk: 900, dur: 2.5 }]),
      C("carson", "Carson", 560, [{ t: 0, expr: "focus" }, { t: w("f", "escapan"), walk: 1100, dur: 2.5 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "escapan") - 0.2} text="🤒 *GABRIEL, MUY ENFERMO*" />
        <Card t={t} t0={w("f", "escapan") - 0.2} t1={D("f") + 0.2} text="🏃 *ESCAPA CON CARSON*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carson", "Carson", 420, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 640, dur: 3 }]),
      C("gabriel", "Gabriel", 220, [{ t: 0, expr: "sleep" }, { t: 0.5, walk: 440, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "y") - 0.2} text="🙈 *GABRIEL, CASI CIEGO*" />
        <Card t={t} t0={w("g", "y") - 0.2} t1={D("g") + 0.2} text="🤝 *CARSON LO GUÍA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carson", "Carson", 420, [{ t: 0, expr: "surprise" }, { t: w("h", "carson"), walk: 1000, run: true, dur: 1.4 }]),
      C("salv1", "", 860, [{ t: 0, expr: "focus" }, { t: w("h", "y"), pose: "point", dur: 1 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("h", "y") + 0.2, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "carson") - 0.2} text="😨 *LOS ENCUENTRAN*" color={RED} />
        <Card t={t} t0={w("h", "carson") - 0.2} t1={w("h", "pantalla") - 0.1} text="🏃 *CARSON INTENTA ESCAPAR*" />
        <Negro t={t} t0={w("h", "pantalla")} t1={D("h") + 0.3} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("gabriel", "Gabriel", 420, [{ t: 0, expr: "sadness" }, { t: w("i", "y"), walk: 900, dur: 2.5 }]),
      C("salv2", "", 640, [{ t: 0, expr: "focus" }, { t: w("i", "y"), walk: 1120, dur: 2.5 }], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "y") - 0.2} text="😔 *GABRIEL, SOLO Y CIEGO*" />
        <Card t={t} t0={w("i", "y") - 0.2} t1={D("i") + 0.2} text="🔙 *DE VUELTA AL SANTUARIO*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <PasilloBase t={t} />,
    under: ({ t }) => <Balas t={t} />,
    chars: [C("eugene7", "Eugene", 380, [{ t: 0, expr: "focus" }, { t: w("j", "hace"), pose: "point", dur: 1.6 }])],
    sfx: [{ t: 0.4, s: "clank", v: 0.4 }, { t: 1.2, s: "clank", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "hace") - 0.2} text="🏭 *LA FÁBRICA DE EUGENE*" />
        <Card t={t} t0={w("j", "hace") - 0.2} t1={D("j") + 0.2} text="🔫 *BALAS PARA LOS SALVADORES*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <PasilloBase t={t} />,
    under: () => <Balas t={9} />,
    chars: [C("eugene7", "Eugene", 380, [{ t: 0, expr: "joy" }, { t: w("k", "pero"), expr: "sadness" }, { t: w("k", "pero"), pose: "cower", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "pero") - 0.2} text="😅 *SE RÍE SOLO*" />
        <Card t={t} t0={w("k", "pero") - 0.2} t1={D("k") + 0.2} text="😰 *PERO TIENE MIEDO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("maggie6", "Maggie", 340, [{ t: 0, expr: "focus" }, { t: w("l", "quiere"), pose: "point", dur: 1.6 }]),
      C("salv1", "", 700, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
      C("salv2", "", 900, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "quiere") - 0.2} text="🔐 *MAGGIE USA A LOS PRISIONEROS*" />
        <Card t={t} t0={w("l", "quiere") - 0.2} t1={D("l") + 0.2} text="🤝 *QUIERE RECUPERAR A SU GENTE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("maggie6", "Maggie", 760, [{ t: 0, expr: "joy" }, { t: w("m", "maggie"), pose: "armsUp", dur: 99 }], { facing: -1 }),
      C("michonne", "Michonne", 120, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 340, dur: 2.5 }]),
      C("tara", "Tara", 0, [{ t: 0, expr: "neutral" }, { t: 0.4, walk: 540, dur: 2.5 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "maggie") - 0.2} text="🥾 *CANSADOS Y EMBARRADOS*" />
        <Card t={t} t0={w("m", "maggie") - 0.2} t1={D("m") + 0.2} text="🤗 *MAGGIE LOS ABRAZA*" />
      </>
    ),
  },
};

export const w8c11: HorrorDef = {
  id: "w8c11",
  audio: T.audio,
  scenes,
  hook: "Los de Alexandria tenían que cruzar un pantano… con Salvadores detrás.",
  hookScene: "c",
  hookAt: w("c", "daryl"),
  hookSfx: "heartbeat",
  question: "¿Daryl es el mejor líder? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T8 · CAP 11",
  dyn: true,
};

void hide;
void showAt;
