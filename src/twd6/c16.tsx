import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Rifle } from "../twd/weapons";
import { C, Card, RED, hide, showAt } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Baston } from "../twd5/sets6";
import { Barrera, Bate, CasaRodante, ClaroNegan } from "./sets7";
import data from "../data/w6c16.audio.json";

const T = tools(data, "w6c16");
const { w, D } = T;

/** Fila de rodillas en el claro. */
const FILA = ["rick5", "maggie6", "glenn4", "daryl3", "michonne", "abraham", "carl6"] as const;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaRodante t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }]),
      C("maggie6", "Maggie", 620, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
    ],
    sfx: [{ t: 0.3, s: "engine", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🚐 *RUMBO A HILLTOP*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Barrera t={t} kind="autos" />,
    chars: [
      C("salv1", "", 600, [{ t: w("b", "dicen") - 0.1, talk: 1.6 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Rifle /> }),
      C("salv2", "", 820, [{ t: 0, expr: "joy" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "dicen") - 0.2} text="🚧 *UNA BARRERA*" color={RED} />
        <Card t={t} t0={w("b", "dicen") - 0.2} t1={D("b") + 0.2} text="💰 «*TIENEN QUE PAGAR*»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Barrera t={t} kind="troncos" />,
    chars: [C("salv1", "", 860, [{ t: 0.3, pose: "point", dur: 99 }], { facing: -1, holding: () => <Rifle /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "troncos") - 0.2} text="🔄 *OTRO CAMINO…*" />
        <Card t={t} t0={w("c", "troncos") - 0.2} t1={D("c") + 0.2} text="🪵 *OTRA BARRERA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Barrera t={t} kind="cadena" />,
    chars: [],
    sfx: [{ t: w("d", "daryl"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "entre") - 0.2} text="⛓️ *UNA CADENA DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("d", "entre") - 0.2} t1={D("d") + 0.2} text="😨 *¿ESE ES EL PELO DE DARYL?*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Barrera t={t} kind="autos" night />,
    chars: [C("rick5", "Rick", 540, [{ t: 0.2, pose: "angry", dur: 2 }, { t: 0, expr: "anger" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "negan") - 0.2} text="😤 *TODO BLOQUEADO*" />
        <Card t={t} t0={w("e", "negan") - 0.2} t1={D("e") + 0.2} text="😈 *NEGAN LOS ESTÁ ENCERRANDO*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carol5", "Carol", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1640 }),
      C("morgan5", "Morgan", 480, [{ t: 0, expr: "surprise" }], { holding: () => <Baston /> }),
      C("reino", "", 760, [hide(0), showAt(w("f", "hombres")), { t: 0, expr: "neutral" }], { facing: -1 }),
      C("reino", "", 940, [hide(0), showAt(w("f", "hombres") + 0.3), { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "hombres") - 0.2} text="🌲 *CAROL Y MORGAN*" />
        <Card t={t} t0={w("f", "hombres") - 0.2} t1={D("f") + 0.2} text="🛡️ *HOMBRES CON ARMADURAS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaRodante t={t} night />,
    chars: [
      C("eugene", "Eugene", 380, [{ t: w("g", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "focus" }]),
      C("rick5", "Rick", 680, [{ t: w("g", "acepta"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "dice") - 0.2} text="🤓 *EUGENE TIENE UN PLAN*" />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={D("g") + 0.2} text="🚐 «*YO LOS DISTRAIGO*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 200, [{ t: 0.2, walk: 340, dur: 3 }, { t: 0, expr: "focus" }]),
      C("abraham", "Abraham", 400, [{ t: 0.2, walk: 540, dur: 3 }]),
      C("maggie6", "", 560, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, walk: 700, dur: 3 }, { t: 0, expr: "sadness" }], { y: 1500 }),
      C("sasha", "Sasha", 760, [{ t: 0.2, walk: 900, dur: 3 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "cargando") - 0.2} text="🌙 *A PIE, DE NOCHE*" />
        <Card t={t} t0={w("h", "cargando") - 0.2} t1={D("h") + 0.2} text="🛏️ *CARGANDO A MAGGIE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: 0, expr: "surprise" }]),
      C("carl6", "Carl", 560, [{ t: 0, expr: "surprise" }]),
      C("salv1", "", 160, [hide(0), showAt(w("i", "rodeados"))], { holding: () => <Rifle /> }),
      C("salv2", "", 920, [hide(0), showAt(w("i", "rodeados") + 0.2)], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("i", "rodeados"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "cientos") - 0.2} text="😱 *RODEADOS*" color={RED} />
        <Card t={t} t0={w("i", "cientos") - 0.2} t1={D("i") + 0.2} text="🔦 *CIENTOS DE SALVADORES*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: FILA.map((who, i) =>
      C(who, "", 100 + i * 147, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, ...(["daryl3", "glenn4", "michonne", "rosita"].includes(who) ? [{ t: 0, show: false } as const, { t: w("j", "traen") + i * 0.1, show: true } as const] : [])], { y: 1640 })
    ),
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "traen") - 0.2} text="🧎 *TODOS DE RODILLAS*" />
        <Card t={t} t0={w("j", "traen") - 0.2} t1={D("j") + 0.2} text="😨 *TRAEN A DARYL, GLENN, MICHONNE Y ROSITA*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [C("negan", "Negan", 1000, [hide(0), showAt(w("k", "sale")), { t: w("k", "sale"), walk: 620, dur: 2.4 }, { t: 0, expr: "joy" }, { t: w("k", "lucille"), pose: "hold", dur: 99 }], { facing: -1, holding: () => <Bate /> })],
    sfx: [{ t: w("k", "abre"), s: "creak", v: 0.7 }, { t: w("k", "sale") + 0.2, s: "step", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "bate") - 0.2} text="🚐 *SALE UN HOMBRE SONRIENTE*" />
        <Card t={t} t0={w("k", "bate") - 0.2} t1={D("k") + 0.2} text="⚾ *SU BATE SE LLAMA LUCILLE*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [
      C("negan", "Negan", 540, [{ t: 0.2, talk: D("l") - 0.6 }, { t: 0, expr: "joy" }, { t: w("l", "elegir"), pose: "point", dur: 0.5 }, { t: w("l", "elegir") + 0.8, pose: "point", dur: 0.5 }, { t: w("l", "elegir") + 1.6, pose: "point", dur: 0.5 }], { holding: () => <Bate /> }),
      C("rick5", "", 200, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1640 }),
      C("glenn4", "", 880, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "empieza") - 0.2} text="😈 *ES NEGAN*" color={RED} />
        <Card t={t} t0={w("l", "empieza") - 0.2} t1={D("l") + 0.2} text="👉 *DE TIN, MARÍN…*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <ClaroNegan t={t} />,
    chars: [C("negan", "Negan", 540, [{ t: 0.3, pose: "pointUp", dur: 99 }, { t: 0, expr: "joy" }], { holding: () => <Bate /> })],
    sfx: [{ t: w("m", "pantalla") - 0.1, s: "boom", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("m", "pantalla") - 0.1} t1={D("m") + 0.2} />
        <Card t={t} t0={0.2} t1={w("m", "pantalla") - 0.1} text="⚾ *NEGAN LEVANTA EL BATE*" color={RED} />
      </>
    ),
  },
};

export const w6c16: HorrorDef = {
  id: "w6c16",
  audio: T.audio,
  scenes,
  hook: "Iban a Hilltop… y Negan los estaba esperando.",
  hookScene: "k",
  hookAt: w("k", "sale"),
  hookSfx: "boom",
  question: "¿A quién crees que eligió Negan? 👇",
  cta: "Sígueme para la TEMPORADA 7 👆",
  part: "T6 · CAP 16",
  dyn: true,
};
