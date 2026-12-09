import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { RutaSeca } from "../twd5/sets6";
import { Hacha } from "../twd/weapons";
import { C, Card, RED, hide, showAt, zs } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Bate, CasaRodante, ClaroNegan } from "../twd6/sets7";
import data from "../data/w7c1.audio.json";

const T = tools(data, "w7c1");
const { w, D } = T;

const FILA = ["rick5", "maggie6", "glenn4", "daryl7", "michonne", "abraham", "carl6"] as const;
const fila = (skip: string[] = [], ex: "sadness" | "surprise" = "sadness") =>
  FILA.filter((x) => !skip.includes(x)).map((who, i) => C(who, "", 100 + i * 147, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: ex }], { y: 1640 }));

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      ...fila(),
      C("negan", "Negan", 100, [{ t: w("a", "camina"), walk: 950, dur: 4 }, { t: 0, expr: "joy" }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Bate />, y: 1400 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚾ *¿A QUIÉN ELIGIÓ?*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("abraham", "Abraham", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }, { t: w("b", "chupame"), talk: 1.4 }], { y: 1640 }),
      C("negan", "Negan", 720, [{ t: 0.3, pose: "point", dur: 1.2 }, { t: 0, expr: "joy" }, { t: w("b", "pantalla") - 0.5, pose: "pointUp", dur: 99 }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("b", "pantalla"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("b", "pantalla")} t1={D("b") + 0.3} />
        <Card t={t} t0={0.2} t1={w("b", "chupame") - 0.2} text="👉 *ELIGE A ABRAHAM*" color={RED} />
        <Card t={t} t0={w("b", "chupame") - 0.2} t1={w("b", "pantalla")} text="💪 *SIN MIEDO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("daryl7", "Daryl", 240, [{ t: 0, expr: "anger" }, { t: w("c", "piña") - 0.5, walk: 560, run: true, dur: 0.5 }, { t: w("c", "piña"), pose: "point", dur: 0.4 }, { t: w("c", "tiran"), rot: 80, dur: 0.4 }]),
      C("negan", "Negan", 760, [{ t: w("c", "piña") + 0.1, move: { x: 840 }, dur: 0.3 }, { t: 0, expr: "neutral" }, { t: w("c", "piña") + 0.1, expr: "surprise" }], { facing: -1, holding: () => <Bate /> }),
      C("salv1", "", 1000, [hide(0), showAt(w("c", "salvadores")), { t: w("c", "salvadores"), walk: 700, run: true, dur: 0.6 }], { facing: -1 }),
      C("maggie6", "", 120, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
    ],
    sfx: [{ t: w("c", "piña"), s: "hit", v: 0.7 }, { t: w("c", "tiran"), s: "crash", v: 0.5 }],
    shake: [[w("c", "piña"), 12, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "daryl") - 0.2} text="😢 *TODOS LLORAN*" />
        <Card t={t} t0={w("c", "daryl") - 0.2} t1={D("c") + 0.2} text="👊 *DARYL LE PEGA A NEGAN*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      ...fila(["daryl7", "abraham"]),
      C("negan", "Negan", 760, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }, { t: w("d", "elige", 1), pose: "point", dur: 99 }], { facing: -1, holding: () => <Bate />, y: 1400 }),
    ],
    sfx: [{ t: w("d", "pantalla"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("d", "pantalla")} t1={D("d") + 0.3} />
        <Card t={t} t0={0.2} t1={w("d", "glenn") - 0.2} text="☝️ «*ESO NO SE HACE*»" color={RED} />
        <Card t={t} t0={w("d", "glenn") - 0.2} t1={w("d", "pantalla")} text="💔 *ELIGE A GLENN*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("glenn4", "Glenn", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("e", "encontrar") - 0.8, talk: 1.4 }], { y: 1640 }),
      C("maggie6", "Maggie", 700, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "maggie", 1) - 0.2} text="💛 «*TE VOY A ENCONTRAR*»" />
        <Card t={t} t0={w("e", "maggie", 1) - 0.2} t1={D("e") + 0.2} text="😭 *MAGGIE LLORA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasaRodante t={t} night />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0, expr: "anger" }, { t: w("f", "hacha"), expr: "surprise" }]),
      C("negan", "Negan", 700, [{ t: 0.2, talk: 1.6 }, { t: 0, expr: "joy" }, { t: w("f", "tira"), pose: "point", dur: 1 }, { t: w("f", "traémela"), talk: 1 }], { facing: -1, holding: (t) => (t < w("f", "tira") ? <Hacha /> : <Bate />) }),
    ],
    sfx: [{ t: w("f", "tira"), s: "whoosh", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "tira") - 0.2} text="🚐 *NEGAN SE LLEVA A RICK*" color={RED} />
        <Card t={t} t0={w("f", "tira") - 0.2} t1={D("f") + 0.2} text="🪓 «*TRAÉMELA*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaRodante t={t} night crowd={1} />,
    chars: [
      ...zs(4, 1100, 650, 0.3, 4, { gap: 150 }),
      C("rick5", "Rick", 200, [{ t: 0, expr: "focus" }, { t: w("g", "corre"), walk: 540, run: true, dur: 0.8 }, { t: w("g", "cuelga"), move: { y: 1300 }, dur: 0.5 }, { t: w("g", "cuelga"), pose: "armsUp", dur: 99 }, { t: w("g", "ve"), expr: "sadness" }], { holding: (t) => (t > w("g", "corre") ? <Hacha /> : null) }),
    ],
    sfx: [{ t: w("g", "esquiva"), s: "whoosh", v: 0.5 }, { t: w("g", "ve"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "ve") - 0.2} text="🌫️ *NIEBLA Y MUERTOS*" color={RED} />
        <Card t={t} t0={w("g", "ve") - 0.2} t1={D("g") + 0.2} text="💭 *GLENN Y ABRAHAM EN SU CABEZA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "sadness" }, { t: w("h", "rodillas"), pose: "sit", dur: 99 }, { t: w("h", "rodillas"), move: { y: 1640 }, dur: 0.3 }]),
      C("negan", "Negan", 720, [{ t: 0, expr: "joy" }, { t: w("h", "dice"), talk: 1.6 }], { facing: -1, holding: () => <Hacha /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "rodillas") - 0.2} text="🪓 *RICK VUELVE CON EL HACHA*" />
        <Card t={t} t0={w("h", "rodillas") - 0.2} t1={D("h") + 0.2} text="🧎 *DE RODILLAS OTRA VEZ*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1640 }),
      C("carl6", "Carl", 560, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }, { t: w("i", "papá"), talk: 1 }], { y: 1640 }),
      C("negan", "Negan", 860, [{ t: 0.2, talk: 2.6 }, { t: 0, expr: "joy" }, { t: w("i", "carl"), pose: "point", dur: 1 }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("i", "carl"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "papá") - 0.2} text="😨 *LA PRUEBA MÁS CRUEL*" color={RED} />
        <Card t={t} t0={w("i", "papá") - 0.2} t1={D("i") + 0.2} text="🙏 «*PAPÁ, HACELO*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("rick5", "Rick", 320, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("j", "grita"), talk: 0.8 }, { t: w("j", "levanta"), pose: "armsUp", dur: 99 }], { y: 1640, holding: () => <Hacha /> }),
      C("negan", "Negan", 800, [{ t: 0, expr: "joy" }, { t: w("j", "frena"), pose: "point", dur: 99 }, { t: w("j", "prueba"), talk: 1 }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("j", "levanta"), s: "heartbeat", v: 0.9 }, { t: w("j", "frena"), s: "whoosh", v: 0.6 }],
    shake: [[w("j", "grita"), 6, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "frena") - 0.2} text="😭 *RICK NO PUEDE MÁS*" color={RED} />
        <Card t={t} t0={w("j", "frena") - 0.2} t1={D("j") + 0.2} text="✋ *¡ERA UNA PRUEBA!*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1640 }),
      C("negan", "Negan", 740, [{ t: w("k", "negan", 1), talk: 1.6 }, { t: 0, expr: "joy" }, { t: w("k", "trabajás"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "negan", 1) - 0.2} text="😨 *YA NO ES ODIO, ES MIEDO*" />
        <Card t={t} t0={w("k", "negan", 1) - 0.2} t1={D("k") + 0.2} text="😈 «*AHORA TRABAJÁS PARA MÍ*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("daryl7", "Daryl", 300, [{ t: 0, expr: "sadness" }, { t: 0.4, walk: 1050, dur: D("l") - 0.6 }]),
      C("negan", "Negan", 120, [{ t: 0, expr: "joy" }, { t: 0.6, walk: 860, dur: D("l") - 0.8 }, { t: w("l", "riendo"), talk: 1.2 }], { holding: () => <Bate /> }),
    ],
    sfx: [{ t: 0.3, s: "engine", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "riendo") - 0.2} text="⛓️ *SE LLEVAN A DARYL*" color={RED} />
        <Card t={t} t0={w("l", "riendo") - 0.2} t1={D("l") + 0.2} text="⚾ *NEGAN SE VA RIENDO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("m", "recuerda"), expr: "joy" }, { t: w("m", "esa"), expr: "sadness" }], { y: 1640 }),
      C("maggie6", "Maggie", 560, [{ t: 0, expr: "sadness" }]),
      C("glenn4", "Glenn", 780, [hide(0), showAt(w("m", "cena")), { t: w("m", "cena"), expr: "joy" }, { t: w("m", "cena"), alpha: 0.6, dur: 0.1 }, hide(w("m", "esa"))], { facing: -1 }),
      C("abraham", "Abraham", 960, [hide(0), showAt(w("m", "cena")), { t: w("m", "cena"), expr: "joy" }, { t: w("m", "cena"), alpha: 0.6, dur: 0.1 }, hide(w("m", "esa"))], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "esa") - 0.2} text="🍽️ *LA CENA QUE IMAGINA*" />
        <Card t={t} t0={w("m", "esa") - 0.2} t1={D("m") + 0.2} text="💔 *NUNCA VA A PASAR*" color={RED} />
      </>
    ),
  },
};

export const w7c1: HorrorDef = {
  id: "w7c1",
  audio: T.audio,
  scenes,
  hook: "Negan eligió a alguien… y nada volvió a ser igual.",
  hookScene: "d",
  hookAt: w("d", "elige"),
  hookSfx: "boom",
  question: "¿Es el capítulo más duro de toda la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T7 · CAP 1",
  dyn: true,
};
