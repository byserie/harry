import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Rifle } from "../twd/weapons";
import { C, Card, RED, hide, lie, showAt, zs } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Alexandria, Ruinas } from "../twd5/sets6";
import { Farmacia, Gaseosa, Nota } from "./sets7";
import data from "../data/w6c14.audio.json";

const T = tools(data, "w6c14");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "joy" }]),
      C("woodbury1", "", 760, [{ t: 0.3, pose: "hold", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="☀️ *TODO PARECE TRANQUILO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [
      C("denise", "Denise", 380, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }]),
      C("daryl3", "Daryl", 640, [{ t: 0, pose: "crossed", dur: 99 }, { t: 0, expr: "neutral" }], { facing: -1 }),
      C("rosita", "Rosita", 840, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "pide") - 0.2} text="💊 *DENISE QUIERE SALIR*" />
        <Card t={t} t0={w("b", "pide") - 0.2} t1={D("b") + 0.2} text="🤝 *DARYL Y ROSITA ACEPTAN*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Farmacia t={t} />,
    chars: [
      C("denise", "Denise", 360, [{ t: w("c", "asusta"), expr: "surprise" }, { t: w("c", "enfrenta"), pose: "armsUp", dur: 0.6 }, { t: w("c", "vence"), expr: "joy" }]),
      ...zs(1, 1100, 620, w("c", "encuentra"), 1.6, { hideAt: w("c", "vence") }),
    ],
    sfx: [{ t: w("c", "enfrenta"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "asusta") - 0.2} text="🏪 *UNA FARMACIA VIEJA*" />
        <Card t={t} t0={w("c", "asusta") - 0.2} t1={D("c") + 0.2} text="💪 *DENISE LO ENFRENTA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Farmacia t={t} />,
    chars: [
      C("denise", "Denise", 380, [{ t: 0.2, pose: "cheer", dur: 1 }, { t: w("d", "dice") - 0.1, talk: 1.6 }, { t: 0, expr: "joy" }]),
      C("daryl3", "Daryl", 680, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "dice") - 0.2} text="🥹 *POR PRIMERA VEZ, VALIENTE*" />
        <Card t={t} t0={w("d", "dice") - 0.2} t1={D("d") + 0.2} text="💬 «*NECESITABA SABER QUE PODÍA*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [C("denise", "Denise", 540, [{ t: w("e", "encuentra"), pose: "hold", dur: 99 }, { t: w("e", "sonríe"), expr: "joy" }], { holding: (t) => (t > w("e", "encuentra") ? <Gaseosa /> : null) })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "tara") - 0.2} text="🍊 *UNA GASEOSA DE NARANJA*" />
        <Card t={t} t0={w("e", "tara") - 0.2} t1={D("e") + 0.2} text="💛 *PARA TARA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("eugene", "Eugene", 380, [{ t: w("f", "fabricar") - 0.1, talk: 1.6 }, { t: 0, expr: "focus" }]),
      C("abraham", "Abraham", 680, [{ t: w("f", "pelean"), expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "eugene", 1) - 0.2} text="🔩 *EUGENE Y ABRAHAM*" />
        <Card t={t} t0={w("f", "eugene", 1) - 0.2} t1={D("f") + 0.2} text="🔫 *EUGENE QUIERE FABRICAR BALAS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("eugene", "Eugene", 380, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "anger" }]),
      C("abraham", "Abraham", 680, [{ t: w("g", "abraham"), walk: 1200, dur: 2 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "abraham") - 0.2} text="😤 «*YA NO TE NECESITO*»" />
        <Card t={t} t0={w("g", "abraham") - 0.2} t1={D("g") + 0.2} text="🚶 *ABRAHAM SE VA ENOJADO*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("denise", "Denise", 420, [{ t: 0.2, talk: D("h") - 0.6 }, { t: 0, expr: "joy" }]),
      C("daryl3", "Daryl", 680, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "hay") - 0.2} text="🤍 «*DEJÁ DE ESCONDERTE*»" />
        <Card t={t} t0={w("h", "hay") - 0.2} t1={D("h") + 0.2} text="🌱 «*HAY QUE SEGUIR*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("denise", "Denise", 420, [{ t: 0.2, talk: 0.8 }, { t: 0, expr: "joy" }, { t: w("i", "flecha"), expr: "surprise" }]),
      C("daryl3", "Daryl", 680, [{ t: w("i", "flecha"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "flecha"), s: "arrow", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("i", "atraviesa")} t1={D("i") + 0.2} />
        <Card t={t} t0={0.2} t1={w("i", "atraviesa")} text="🏹 *¡UNA FLECHA!*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("dwight", "Dwight", 720, [hide(0), showAt(w("j", "aparece")), { t: w("j", "aparece"), pose: "point", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Ballesta /> }),
      C("eugene", "Eugene", 880, [hide(0), showAt(w("j", "eugene")), { t: 0, pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
      C("salv1", "", 1000, [hide(0), showAt(w("j", "grupo"))], { facing: -1, holding: () => <Rifle /> }),
      C("daryl3", "Daryl", 300, [{ t: 0, expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "grupo") - 0.2} text="😡 *DWIGHT, CON LA BALLESTA DE DARYL*" color={RED} />
        <Card t={t} t0={w("j", "grupo") - 0.2} t1={D("j") + 0.2} text="😨 *TIENEN A EUGENE*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("dwight", "Dwight", 700, [{ t: 0.2, talk: 2 }, { t: w("k", "muerde"), expr: "surprise" }, { t: w("k", "muerde"), pose: "armsUp", dur: 1 }], { facing: -1, holding: () => <Ballesta /> }),
      C("eugene", "Eugene", 560, [{ t: w("k", "muerde") - 0.2, walk: 640, dur: 0.2 }, { t: 0, expr: "anger" }]),
      C("daryl3", "Daryl", 300, [{ t: w("k", "arma"), walk: 440, run: true, dur: 0.6 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("k", "muerde"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "eugene") - 0.2} text="🗣️ «*LLEVANOS A ALEXANDRIA*»" color={RED} />
        <Card t={t} t0={w("k", "eugene") - 0.2} t1={D("k") + 0.2} text="😬 *¡EUGENE LO MUERDE!*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("abraham", "Abraham", 200, [{ t: 0.2, walk: 360, run: true, dur: 0.8 }, { t: 1, pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
      C("rosita", "Rosita", 500, [{ t: w("l", "disparan") - 0.2, pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }]),
      C("eugene", "Eugene", 760, [{ ...lie(90), t: w("l", "eugene") }, { t: 0, expr: "sadness" }]),
      C("salv1", "", 960, [{ t: w("l", "huyen"), walk: 1300, run: true, dur: 1 }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "disparan"), s: "shot", v: 0.8 }, { t: w("l", "disparan") + 0.4, s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "huyen") - 0.2} text="🦸 *ABRAHAM VUELVE*" />
        <Card t={t} t0={w("l", "huyen") - 0.2} t1={D("l") + 0.2} text="🏃 *LOS SALVADORES HUYEN*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0, pose: "sad", dur: 99 }, { t: 0.2, talk: 2 }, { t: 0, expr: "sadness" }]),
      C("carol5", "Carol", 760, [hide(0), showAt(w("m", "carol")), { t: w("m", "carol"), walk: 1200, dur: 3 }, { t: 0, expr: "sadness" }], { holding: () => <Nota /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "carol") - 0.2} text="😔 «*DEBERÍA HABERLO MATADO*»" />
        <Card t={t} t0={w("m", "carol") - 0.2} t1={D("m") + 0.2} text="🚪 *CAROL SE VA DE ALEXANDRIA*" />
      </>
    ),
  },
};

export const w6c14: HorrorDef = {
  id: "w6c14",
  audio: T.audio,
  scenes,
  hook: "Denise cambió… y una flecha lo terminó todo.",
  hookScene: "i",
  hookAt: w("i", "flecha"),
  hookSfx: "boom",
  question: "¿Dwight es el peor villano? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T6 · CAP 14",
  dyn: true,
};
