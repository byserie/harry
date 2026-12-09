import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola, Rifle } from "../twd/weapons";
import { Baston, CasaAlex, Ruinas } from "../twd5/sets6";
import { C, Card, RED, hide, showAt } from "../twd3/kit";
import { Bebe, Katana } from "../twd3/sets4";
import { BaseAntenas, PasilloBase } from "../twd6/sets7";
import data from "../data/w8c2.audio.json";

const T = tools(data, "w8c2");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <BaseAntenas t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("daryl7", "Daryl", 480, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚔️ *ATACAN TODOS LOS PUESTOS*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("aaron", "Aaron", 300, [{ t: 0, expr: "focus" }, { t: w("b", "disparos"), pose: "point", dur: 2 }, { t: w("b", "eric"), expr: "surprise" }], { holding: () => <Rifle /> }),
      C("eric", "Eric", 560, [{ t: 0, expr: "focus" }, { t: w("b", "cae"), rot: 80, dur: 0.4 }, { t: w("b", "cae"), move: { y: 1720 }, dur: 0.3 }, { t: w("b", "cae"), expr: "sadness" }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("b", "disparos"), s: "shot", v: 0.6 }, { t: w("b", "disparos") + 0.4, s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "eric") - 0.2} text="💥 *AARON ATACA UN EDIFICIO*" color={RED} />
        <Card t={t} t0={w("b", "eric") - 0.2} t1={D("b") + 0.2} text="😨 *ERIC CAE HERIDO*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("tara", "Tara", 260, [{ t: 0, expr: "anger" }, { t: w("c", "quiere"), pose: "point", dur: 1.4 }], { holding: () => <Pistola /> }),
      C("jesus", "Jesús", 480, [{ t: 0, expr: "focus" }, { t: w("c", "no"), talk: 1.6 }, { t: w("c", "no"), pose: "wave", dur: 1 }]),
      C("salv1", "", 780, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
      C("salv2", "", 940, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "jesús", 1) - 0.2} text="🙌 *LOS SALVADORES SE RINDEN*" />
        <Card t={t} t0={w("c", "jesús", 1) - 0.2} t1={D("c") + 0.2} text="✋ «*LOS LLEVAMOS PRESOS*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 400, [{ t: 0, expr: "joy" }, { t: w("d", "grita"), talk: 1.6 }, { t: w("d", "grita"), pose: "pointUp", dur: 1.6 }]),
      C("carol5", "Carol", 680, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("jerry", "Jerry", 160, [{ t: 0, expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "grita") - 0.2} text="👑 *EL EJÉRCITO DEL REINO*" />
        <Card t={t} t0={w("d", "grita") - 0.2} t1={D("d") + 0.2} text="😊 «*NADIE VA A MORIR HOY*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "anger" }, { t: 0.4, pose: "armsUp", dur: 0.5 }, { t: 1.2, pose: "armsUp", dur: 0.5 }, { t: 2, pose: "armsUp", dur: 0.5 }], { holding: () => <Baston /> }),
      C("salv1", "", 680, [{ t: 0.6, rot: -80, dur: 0.4 }, { t: 0.6, move: { y: 1720 }, dur: 0.3 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.5, s: "hit", v: 0.5 }, { t: 1.3, s: "hit", v: 0.5 }, { t: 2.1, s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "ya") - 0.2} text="🥋 *MORGAN PELEA*" />
        <Card t={t} t0={w("e", "ya") - 0.2} t1={D("e") + 0.2} text="😠 *COMO UN MONSTRUO*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <PasilloBase t={t} />,
    chars: [
      C("rick5", "Rick", 200, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 520, dur: 2 }], { holding: () => <Pistola /> }),
      C("daryl7", "Daryl", 40, [{ t: 0, expr: "focus" }, { t: 0.4, walk: 300, dur: 2 }], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "rick", 1) - 0.2} text="🔫 *BUSCAN ARMAS*" />
        <Card t={t} t0={w("f", "rick", 1) - 0.2} t1={D("f") + 0.2} text="🤫 *CUARTO POR CUARTO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("rick5", "Rick", 400, [{ t: 0, expr: "surprise" }, { t: w("g", "bebé"), pose: "hold", dur: 99 }, { t: w("g", "mira"), expr: "sadness" }], { holding: (t) => (t > w("g", "bebé") ? <Bebe /> : <Pistola />) })],
    sfx: [{ t: w("g", "bebé"), s: "chime", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "bebé") - 0.2} text="🛏️ *UNA CUNA*" />
        <Card t={t} t0={w("g", "bebé") - 0.2} t1={D("g") + 0.2} text="👶 *UNA BEBÉ, SOLA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("rick5", "Rick", 400, [{ t: 0, expr: "neutral" }, { t: w("h", "foto"), look: 1 }, { t: w("h", "distrae"), expr: "sadness" }], { holding: () => <Pistola /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "distrae") - 0.2} text="🖼️ *UNA FOTO DE FAMILIA*" />
        <Card t={t} t0={w("h", "distrae") - 0.2} t1={D("h") + 0.2} text="😔 *RICK SE DISTRAE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "neutral" }, { t: w("i", "hola"), expr: "surprise" }]),
      C("morales", "", 800, [hide(0), showAt(w("i", "apunta")), { t: 0, expr: "neutral" }, { t: 0, pose: "point", dur: 99 }, { t: w("i", "hola"), talk: 1 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("i", "apunta"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "hola") - 0.2} text="🔫 *ALGUIEN LE APUNTA*" color={RED} />
        <Card t={t} t0={w("i", "hola") - 0.2} t1={D("i") + 0.2} text="😨 «*HOLA, RICK*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "surprise" }]),
      C("morales", "Morales", 800, [{ t: 0, expr: "neutral" }, { t: 0, pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "morales") - 0.2} text="😮 *RICK LO RECONOCE*" />
        <Card t={t} t0={w("j", "morales") - 0.2} t1={D("j") + 0.2} text="⛺ *¡MORALES, DE LA TEMPORADA 1!*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "sadness" }]),
      C("morales", "Morales", 800, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: D("k") - 0.6 }, { t: 0, pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "salvadores") - 0.2} text="💔 *PERDIÓ A SU FAMILIA*" />
        <Card t={t} t0={w("k", "salvadores") - 0.2} t1={D("k") + 0.2} text="😈 *AHORA ES DE NEGAN*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "sadness" }]),
      C("morales", "Morales", 800, [{ t: 0, expr: "anger" }, { t: 0.2, talk: D("l") - 0.6 }, { t: 0, pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "mírate") - 0.6} text="🗣️ «*ERAS UN BUEN HOMBRE*»" />
        <Card t={t} t0={w("l", "mírate") - 0.6} t1={D("l") + 0.2} text="👀 «*Y AHORA MÍRATE*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "surprise" }, { t: 0, pose: "armsUp", dur: 99 }]),
      C("morales", "Morales", 800, [{ t: 0, expr: "neutral" }, { t: 0.2, talk: 1.4 }, { t: 0, pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("m", "rick"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "rick") - 0.2} text="📻 «*VOY A LLAMAR A NEGAN*»" color={RED} />
        <Card t={t} t0={w("m", "rick") - 0.2} t1={D("m") + 0.2} text="😱 *RICK, ATRAPADO*" color={RED} />
      </>
    ),
  },
};

export const w8c2: HorrorDef = {
  id: "w8c2",
  audio: T.audio,
  scenes,
  hook: "Rick entró a un edificio… y encontró a alguien del pasado.",
  hookScene: "i",
  hookAt: w("i", "hola"),
  hookSfx: "boom",
  question: "¿Te acordabas de Morales? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T8 · CAP 2",
  dyn: true,
};

void Katana;
