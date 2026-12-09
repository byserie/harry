import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Bebe, Katana } from "../twd3/sets4";
import { Cabana, Terminus, Vagon, Vias } from "../twd4/sets5";
import { Libreta } from "../twd3/sets4";
import { Baston, CartelTachado, Galpon } from "./sets6";
import data from "../data/w5c1.audio.json";

const T = tools(data, "w5c1");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [
      C("rick4", "Rick", 200, [{ t: w("a", "ahora"), pose: "hold", dur: 3 }, { t: 0, expr: "focus" }]),
      C("glenn4", "Glenn", 400, [{ t: w("a", "maderas"), pose: "hold", dur: 2 }]),
      C("abraham", "Abraham", 620, [{ t: w("a", "cinturones"), pose: "hold", dur: 2 }], { facing: -1 }),
      C("daryl3", "Daryl", 860, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔨 ARMAS *CON LO QUE HAY*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Galpon t={t} />,
    chars: [
      C("rick4", "Rick", 160, [{ t: w("b", "arrodillan"), pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1500 }),
      C("glenn4", "Glenn", 360, [{ t: w("b", "arrodillan"), pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1500 }),
      C("daryl3", "Daryl", 560, [{ t: w("b", "arrodillan"), pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1500 }),
      C("bob", "Bob", 760, [{ t: w("b", "arrodillan"), pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1500 }),
    ],
    sfx: [{ t: w("b", "galpón"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "arrodillan") - 0.2} text="😨 *LOS SACAN DEL VAGÓN*" color={RED} />
        <Card t={t} t0={w("b", "arrodillan") - 0.2} t1={D("b") + 0.2} text="🪢 *ATADOS, DE RODILLAS*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Galpon t={t} />,
    chars: [
      C("gareth", "Gareth", 860, [{ t: 0.2, pose: "hold", dur: 99 }, { t: 0, expr: "neutral" }], { facing: -1, holding: () => <Libreta /> }),
      C("glenn4", "Glenn", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: w("c", "glenn"), expr: "sadness" }], { y: 1500 }),
      C("rick4", "Rick", 160, [{ t: 0, pose: "sit", dur: 99 }, { t: w("c", "rick"), expr: "focus" }, { t: w("c", "buscando"), look: 1 }], { y: 1500 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "glenn") - 0.2} text="📝 GARETH *ANOTA NÚMEROS*" />
        <Card t={t} t0={w("c", "glenn") - 0.2} t1={D("c") + 0.2} text="👀 RICK *BUSCA UNA SALIDA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Vias t={t} />,
    fx: ({ t }) => <W>{Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={900 + Math.sin(t + i) * 20} cy={800 - ((t * 40 + i * 70) % 380)} r={40 + i * 8} fill="#5a5a60" opacity={0.5} />)}</W>,
    chars: [
      C("carol4", "Carol", 360, [{ t: w("d", "mira"), expr: "focus" }, { t: w("d", "entiende"), expr: "surprise" }], { facing: 1 }),
      C("tyreese", "Tyreese", 560, [{ t: 0, pose: "hold", dur: 99 }], { facing: 1, holding: () => <Bebe /> }),
    ],
    sfx: [{ t: w("d", "disparos"), s: "shot", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "entiende") - 0.2} text="💨 *HUMO Y DISPAROS*" />
        <Card t={t} t0={w("d", "entiende") - 0.2} t1={D("d") + 0.2} text="😮 *EL GRUPO ESTÁ EN TERMINUS*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      ...zs(3, 1300, 900, 0.2, 6),
      C("carol4", "Carol", 260, [{ t: w("e", "camina"), walk: 700, dur: 4 }, { t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      ...zs(2, 0, 420, 0.4, 6, { gap: 160 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "camina") - 0.2} text="🟫 *CUBIERTA DE BARRO*" />
        <Card t={t} t0={w("e", "camina") - 0.2} t1={D("e") + 0.2} text="🧟 *SOLA, ENTRE LA MANADA*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Terminus t={t} />,
    fx: ({ t }) => {
      const k = t > w("f", "explosión") ? Math.max(0, 1 - (t - w("f", "explosión")) * 0.6) : 0;
      return k > 0 ? <W><circle cx={540} cy={900} r={200 + (1 - k) * 600} fill="#ffb040" opacity={k * 0.8} /></W> : null;
    },
    chars: [...zs(5, 1400, 700, w("f", "cerca"), 3)],
    sfx: [{ t: w("f", "dispara"), s: "shot", v: 0.8 }, { t: w("f", "explosión"), s: "boom", v: 1 }],
    shake: [[w("f", "explosión"), 1.2, 0.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "explosión") - 0.2} text="🎯 CAROL *DISPARA AL GAS*" />
        <Card t={t} t0={w("f", "explosión") - 0.2} t1={D("f") + 0.2} text="💥 *TERMINUS EXPLOTA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Galpon t={t} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0, pose: "sit", dur: w("g", "suelta") }, { t: w("g", "suelta"), pose: "armsUp", dur: 0.5 }, { t: w("g", "corren"), run: true, walk: 1200, dur: 2 }, { t: 0, expr: "anger" }], { y: 1500, holding: (t) => (t > w("g", "arma") ? <Pistola /> : null) }),
      C("glenn4", "Glenn", 500, [{ t: 0, pose: "sit", dur: w("g", "libera") }, { t: w("g", "corren") + 0.1, run: true, walk: 1300, dur: 2 }], { y: 1500 }),
      C("daryl3", "Daryl", 700, [{ t: 0, pose: "sit", dur: w("g", "libera") }, { t: w("g", "corren") + 0.2, run: true, walk: 1400, dur: 2 }], { y: 1500 }),
    ],
    sfx: [{ t: w("g", "suelta"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "corren") - 0.2} text="⚡ RICK *SE SUELTA*" />
        <Card t={t} t0={w("g", "corren") - 0.2} t1={D("g") + 0.2} text="🔥 *FUEGO Y MUERTOS*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Cabana t={t} night={false} />,
    chars: [
      C("tyreese", "Tyreese", 360, [{ t: w("h", "rehén"), expr: "anger" }, { t: w("h", "gana"), pose: "armsUp", dur: 0.6 }]),
      C("woodbury1", "", 640, [{ t: w("h", "hombre"), walk: 520, dur: 0.6 }, { t: w("h", "gana"), alpha: 0, dur: 0.3 }], { facing: -1, holding: () => <Pistola /> }),
      ...zs(2, 1300, 900, 0.3, 3),
    ],
    sfx: [{ t: w("h", "gana"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "gana") - 0.2} text="👶 TYREESE *CUIDA A JUDITH*" />
        <Card t={t} t0={w("h", "gana") - 0.2} t1={D("h") + 0.2} text="💪 *Y GANA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Terminus t={t} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: w("i", "volver"), talk: 1.6 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("glenn4", "Glenn", 560, [{ t: w("i", "grupo") - 0.1, talk: 1.2 }], { facing: -1 }),
      C("michonne", "Michonne", 760, [], { facing: -1, holding: () => <Katana /> }),
      C("maggie", "Maggie", 940, [], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "grupo") - 0.2} text="😡 RICK *QUIERE VOLVER*" />
        <Card t={t} t0={w("i", "grupo") - 0.2} t1={D("i") + 0.2} text="✋ «*YA ESTÁ. NOS VAMOS*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carol4", "Carol", 760, [{ t: 0, alpha: 0 }, { t: w("j", "carol") - 0.2, alpha: 1, dur: 0.3 }, { t: w("j", "abraza"), move: { x: 620 }, dur: 0.5 }, { t: w("j", "abraza"), pose: "hold", dur: 99 }, { t: w("j", "llora"), expr: "sadness" }], { facing: -1 }),
      C("daryl3", "Daryl", 360, [{ t: w("j", "corre"), run: true, walk: 480, dur: 0.6 }, { t: w("j", "abraza"), pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { holding: () => <Ballesta /> }),
      C("rick4", "Rick", 120, [{ t: w("j", "gracias") - 0.2, talk: 1 }, { t: 0, expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "abraza") - 0.2} text="😮 ¡*APARECE CAROL*!" />
        <Card t={t} t0={w("j", "abraza") - 0.2} t1={D("j") + 0.2} text="🤗 *EL ABRAZO DE DARYL*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Cabana t={t} night={false} />,
    chars: [
      C("tyreese", "Tyreese", 700, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Bebe /> }),
      C("rick4", "Rick", 360, [{ t: w("k", "lágrimas"), expr: "sadness" }, { t: w("k", "lágrimas"), pose: "sad", dur: 1.4 }]),
      C("carl3", "Carl", 540, [{ t: w("k", "abraza"), pose: "hold", dur: 99 }, { t: 0, expr: "joy" }]),
    ],
    sfx: [{ t: w("k", "judith"), s: "sparkle", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "rick") - 0.2} text="👶 *JUDITH ESTÁ VIVA*" />
        <Card t={t} t0={w("k", "rick") - 0.2} t1={D("k") + 0.2} text="😭 RICK *LLORA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Vias t={t} />,
    fx: ({ t }) => (t > w("l", "escribe") ? <W><g transform="translate(760 1220)"><CartelTachado /></g></W> : <W><g transform="translate(760 1220)" opacity={0}><CartelTachado /></g></W>),
    chars: [C("rick4", "Rick", 420, [{ t: w("l", "tapa"), pose: "point", dur: 3 }, { t: 0, expr: "anger" }], { facing: 1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "escribe") - 0.2} text="✍️ RICK *DEJA UN MENSAJE*" />
        <Card t={t} t0={w("l", "escribe") - 0.2} t1={D("l") + 0.2} text="☠️ «*NO HAY SANTUARIO*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Vias t={t} dusk />,
    fx: () => <W><g transform="translate(820 1220)"><CartelTachado /></g></W>,
    chars: [
      C("morgan5", "", 100, [hide(0), showAt(0.2), { t: 0.2, walk: 500, dur: 3 }, { t: w("m", "morgan"), expr: "focus" }], { holding: () => <Baston /> }),
    ],
    sfx: [{ t: w("m", "morgan"), s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "morgan") - 0.2} text="👣 ALGUIEN *SIGUE SUS HUELLAS*" />
        <Card t={t} t0={w("m", "morgan") - 0.2} t1={D("m") + 0.2} text="🦯 *¡ES MORGAN!*" />
      </>
    ),
  },
};

export const w5c1: HorrorDef = {
  id: "w5c1",
  audio: T.audio,
  scenes,
  hook: "Escaparon de Terminus… gracias a una sola persona.",
  hookScene: "f",
  hookAt: w("f", "explosión"),
  hookSfx: "boom",
  question: "¿Carol es la mejor de toda la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T5 · CAP 1",
  dyn: true,
};
