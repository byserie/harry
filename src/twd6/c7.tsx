import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Alexandria, CasaAlex, Ruinas } from "../twd5/sets6";
import { Baston } from "../twd5/sets6";
import { Callejon, Globo, TorreCae } from "./sets7";
import data from "../data/w6c7.audio.json";

const T = tools(data, "w6c7");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Callejon t={t} />,
    chars: [],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔙 *VOLVEMOS AL CALLEJÓN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Callejon t={t} crowd={0.6} />,
    chars: [C("glenn4", "Glenn", 540, [{ ...lie(90), t: 0 }, { t: 0, expr: "surprise" }, { t: w("b", "arrastró"), move: { x: 520, y: 1520 }, dur: 1.4 }], { y: 1640 })],
    sfx: [{ t: w("b", "arrastró"), s: "scratch", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "nicholas", 1) - 0.2} text="😮 *GLENN NO MURIÓ*" />
        <Card t={t} t0={w("b", "nicholas", 1) - 0.2} t1={D("b") + 0.2} text="🗑️ *SE ESCONDIÓ DEBAJO DEL CONTENEDOR*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Callejon t={t} crowd={t < w("c", "cuando") ? 0.6 : 0} />,
    chars: [C("glenn4", "Glenn", 520, [{ ...lie(90), t: 0 }, { t: w("c", "sale"), rot: 0, dur: 0.8 }, { t: w("c", "sale"), move: { y: 1600 }, dur: 0.8 }, { t: 0, expr: "focus" }], { y: 1520 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "cuando") - 0.2} text="⏳ *UN DÍA ENTERO ESCONDIDO*" />
        <Card t={t} t0={w("c", "cuando") - 0.2} t1={D("c") + 0.2} text="🙌 *GLENN SALE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("glenn4", "Glenn", 380, [{ t: w("d", "dice") - 0.1, talk: 2 }, { t: 0, expr: "joy" }]),
      C("enid", "Enid", 680, [{ t: w("d", "agua"), pose: "hold", dur: 1.4 }, { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "dice") - 0.2} text="👧 *ENID, SOLA EN EL PUEBLO*" />
        <Card t={t} t0={w("d", "dice") - 0.2} t1={D("d") + 0.2} text="🤝 «*VOLVAMOS JUNTOS*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("enid", "Enid", 380, [{ t: 0.2, talk: 1.6 }, { t: 0, expr: "sadness" }, { t: w("e", "perdiste"), expr: "neutral" }]),
      C("glenn4", "Glenn", 680, [{ t: w("e", "glenn") - 0.1, talk: 2.4 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "glenn") - 0.2} text="😔 «*TODOS SE MUEREN*»" />
        <Card t={t} t0={w("e", "glenn") - 0.2} t1={D("e") + 0.2} text="💚 «*SIN ESPERANZA, YA PERDISTE*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("glenn4", "Glenn", 860, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("enid", "Enid", 1000, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      ...zs(5, -200, 400, 0.2, 3, { gap: 110 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pueden") - 0.2} text="🏘️ *LLEGAN A ALEXANDRIA*" />
        <Card t={t} t0={w("f", "pueden") - 0.2} t1={D("f") + 0.2} text="🧟 *PERO NO PUEDEN ENTRAR*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: ({ t }) => (t > w("g", "lanza") ? <W><Globo t={t - w("g", "lanza")} x={540} y={900} /></W> : null),
    chars: [C("glenn4", "Glenn", 540, [{ t: w("g", "lanza"), pose: "pointUp", dur: 1.4 }, { t: 0, expr: "joy" }])],
    sfx: [{ t: w("g", "lanza"), s: "whoosh", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "maggie") - 0.2} text="🎈 *EL GLOBO VERDE ERA DE GLENN*" />
        <Card t={t} t0={w("g", "maggie") - 0.2} t1={D("g") + 0.2} text="💚 «*ESTOY VIVO*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0.2, talk: 1.6 }, { t: 0, expr: "focus" }]),
      C("ronA", "Ron", 660, [{ t: 0.4, pose: "point", dur: 2 }, { t: w("h", "odio"), expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("h", "disparar"), s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "odio") - 0.2} text="🎯 *RICK LE ENSEÑA A RON*" />
        <Card t={t} t0={w("h", "odio") - 0.2} t1={D("h") + 0.2} text="😠 *RON LO MIRA CON ODIO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("spencer", "Spencer", 340, [{ t: w("i", "corta"), move: { y: 1480 }, dur: 0.3 }, { t: w("i", "corta"), expr: "surprise" }], { y: 1200 }),
      C("tara", "Tara", 600, [{ t: w("i", "tara"), pose: "point", dur: 99 }, { t: 0, expr: "focus" }]),
    ],
    sfx: [{ t: w("i", "corta"), s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "corta") - 0.2} text="🪢 *SPENCER Y LA CUERDA*" />
        <Card t={t} t0={w("i", "corta") - 0.2} t1={D("i") + 0.2} text="🤝 *TARA LO AGARRA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("morgan5", "Morgan", 360, [{ t: 0, expr: "neutral" }, { t: w("j", "rick"), expr: "surprise" }], { holding: () => <Baston /> }),
      C("lobo", "", 160, [{ t: 0, pose: "sit", dur: 99 }], { y: 1640 }),
      C("rick5", "Rick", 820, [hide(0), showAt(w("j", "rick")), { t: w("j", "rick"), expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "rick") - 0.2} text="🔒 *MORGAN ESCONDE AL LOBO*" />
        <Card t={t} t0={w("j", "rick") - 0.2} t1={D("j") + 0.2} text="😠 *RICK SE ENTERA*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "anger" }]),
      C("morgan5", "Morgan", 680, [{ t: w("k", "morgan") - 0.1, talk: 2.4 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Baston /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "morgan") - 0.2} text="😤 «*EL MUNDO YA NO FUNCIONA ASÍ*»" />
        <Card t={t} t0={w("k", "morgan") - 0.2} t1={D("k") + 0.2} text="🦯 «*TAL VEZ VOS TENÉS QUE CAMBIAR*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} />,
    fx: ({ t }) => <W><TorreCae t={t} t0={w("l", "cae")} /></W>,
    chars: [],
    sfx: [{ t: w("l", "cruje"), s: "creak", v: 0.8 }, { t: w("l", "cae") + 1.2, s: "crash", v: 1 }],
    shake: [[w("l", "cae") + 1.2, 30, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "cruje") - 0.2} text="⛪ *LA TORRE DE LA IGLESIA*" />
        <Card t={t} t0={w("l", "cruje") - 0.2} t1={D("l") + 0.2} text="💥 *¡SE CAE SOBRE EL MURO!*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk wall={false} />,
    chars: [...zs(5, -250, 360, 0.3, 4, { gap: 120 })],
    sfx: [{ t: w("m", "entrar"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "muertos") - 0.2} text="🧱 *EL MURO SE ROMPE*" color={RED} />
        <Card t={t} t0={w("m", "muertos") - 0.2} t1={D("m") + 0.2} text="🧟 *LOS MUERTOS ENTRAN*" color={RED} />
      </>
    ),
  },
};

export const w6c7: HorrorDef = {
  id: "w6c7",
  audio: T.audio,
  scenes,
  hook: "Glenn estaba vivo… debajo de un contenedor.",
  hookScene: "b",
  hookAt: w("b", "arrastró"),
  hookSfx: "boom",
  question: "¿Te esperabas que Glenn estuviera vivo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T6 · CAP 7",
  dyn: true,
};
