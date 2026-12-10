import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Auto, Ruta } from "../twd/sets3";
import { Bosque } from "../twd/sets2";
import { Hacha, Pistola, Rifle } from "../twd/weapons";
import { Galpon, RutaSeca } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Libreta } from "../twd3/sets4";
import { Bate, Hilltop } from "../twd6/sets7";
import { Basural, Santuario } from "../twd7/sets8";
import { Contenedor, Llamas } from "./sets9";
import data from "../data/w8c12.audio.json";

const T = tools(data, "w8c12");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("maggie6", "Maggie", 340, [{ t: 0, expr: "neutral" }, { t: w("a", "ahora"), expr: "surprise" }]),
      C("georgie", "Georgie", 1100, [{ t: 0, expr: "joy" }, { t: w("a", "ahora"), walk: 740, dur: 2.5 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="❓ *LLEGA GEORGIE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("georgie", "Georgie", 540, [{ t: 0, expr: "joy" }, { t: w("b", "tiene"), pose: "hold", dur: 99 }], { holding: () => <Libreta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "tiene") - 0.2} text="👥 *VIAJA CON DOS AMIGOS*" />
        <Card t={t} t0={w("b", "tiene") - 0.2} t1={D("b") + 0.2} text="📚 *LIBROS PARA CONSTRUIR Y CURAR*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("georgie", "Georgie", 700, [{ t: 0, expr: "joy" }, { t: w("c", "le", 1), talk: 1.8 }], { facing: -1 }),
      C("maggie6", "Maggie", 360, [{ t: 0, expr: "surprise" }, { t: w("c", "le", 1), pose: "hold", dur: 99 }], { holding: () => <Libreta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "le", 1) - 0.2} text="🔑 *UNA LLAVE Y UN LIBRO*" />
        <Card t={t} t0={w("c", "le", 1) - 0.2} t1={D("c") + 0.2} text="🤝 «*SI SOBREVIVEN, BÚSQUENME*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Ruta t={t} speed={0.4} />,
    under: ({ t }) => <W><Auto x={Math.min(760, 600 + t * 40)} y={1660} c="#3a3a40" /></W>,
    chars: [C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("d", "y"), pose: "point", dur: 1.4 }], { holding: () => <Pistola /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "y") - 0.2} text="🚗 *NEGAN, SOLO EN EL CAMINO*" />
        <Card t={t} t0={w("d", "y") - 0.2} t1={D("d") + 0.2} text="👣 *RICK LO SIGUE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <RutaSeca t={t} />,
    under: () => (
      <W>
        <Auto x={340} y={1660} c="#6a2a2a" />
        <Auto x={760} y={1660} c="#3a3a40" />
      </W>
    ),
    chars: [C("negan", "Negan", 760, [hide(0), showAt(w("e", "negan")), { t: 0, expr: "surprise" }, { t: w("e", "negan"), walk: 1200, run: true, dur: 1.6 }])],
    sfx: [{ t: 0.3, s: "crash", v: 0.9 }],
    shake: [[0.3, 16, 0.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "negan") - 0.2} text="💥 *RICK LO CHOCA*" color={RED} />
        <Card t={t} t0={w("e", "negan") - 0.2} t1={D("e") + 0.2} text="🏚️ *NEGAN CORRE AL EDIFICIO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Galpon t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "anger" }, { t: w("f", "pelean"), pose: "armsUp", dur: 0.6 }], { holding: () => <Hacha /> }),
      C("negan", "Negan", 720, [{ t: 0, expr: "anger" }, { t: w("f", "pelean") + 0.4, pose: "armsUp", dur: 0.6 }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("f", "pelean") + 0.3, s: "hit", v: 0.6 }, { t: w("f", "negan"), s: "clank", v: 0.5 }],
    shake: [[w("f", "pelean") + 0.3, 8, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "rick", 1) - 0.2} text="🌑 *PELEA EN LA OSCURIDAD*" color={RED} />
        <Card t={t} t0={w("f", "rick", 1) - 0.2} t1={D("f") + 0.2} text="🪓 *HACHA VS LUCILLE*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Galpon t={t} />,
    fx: ({ t }) => <W><g transform="translate(0 460)"><Llamas t={t} k={0.8} /></g></W>,
    chars: [C("negan", "Negan", 540, [{ t: 0, expr: "surprise" }, { t: w("g", "negan"), expr: "sadness" }, { t: w("g", "negan"), pose: "sad", dur: 99 }])],
    sfx: [{ t: 0.2, s: "fire", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "es") - 0.2} text="🔥 *LUCILLE SE QUEMA*" color={RED} />
        <Card t={t} t0={w("g", "es") - 0.2} t1={D("g") + 0.2} text="💔 *LO ÚLTIMO DE SU ESPOSA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Galpon t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "anger" }, { t: w("h", "rick", 1), pose: "point", dur: 0.6 }]),
      C("negan", "Negan", 620, [{ t: 0, expr: "anger" }, { t: w("h", "rick", 1) + 0.3, move: { x: 1200, y: 1700 }, dur: 0.6 }], { facing: -1 }),
      ...zs(2, 900, 1060, 0, 0.1, { gap: 140 }),
    ],
    sfx: [{ t: w("h", "rick", 1) + 0.4, s: "crash", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "rick", 1) - 0.2} text="🧟 *PELEAN ENTRE MUERTOS*" color={RED} />
        <Card t={t} t0={w("h", "rick", 1) - 0.2} t1={D("h") + 0.2} text="🪟 *POR LA VENTANA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("negan", "Negan", 200, [{ t: 0, expr: "sadness" }, { t: 0.3, walk: 700, dur: 4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "camina") - 0.2} text="🤕 *NEGAN ESCAPA, HERIDO*" />
        <Card t={t} t0={w("i", "camina") - 0.2} t1={D("i") + 0.2} text="🌲 *SOLO EN EL BOSQUE*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "surprise" }, { t: w("j", "le"), pose: "armsUp", dur: 99 }]),
      C("jadis", "Jadis", 720, [{ t: 0, expr: "neutral" }, { t: w("j", "le"), pose: "point", dur: 99 }, { t: w("j", "hola"), talk: 1 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("j", "le"), s: "clank", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "hola") - 0.2} text="🔫 *JADIS LO ENCUENTRA*" color={RED} />
        <Card t={t} t0={w("j", "hola") - 0.2} t1={D("j") + 0.2} text="😏 «*HOLA, NEGAN*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Basural t={t} />,
    under: () => <W><Contenedor x={700} /></W>,
    chars: [C("jadis", "Jadis", 300, [{ t: 0, expr: "anger" }, { t: w("k", "para"), expr: "joy" }])],
    sfx: [{ t: 0.4, s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "para") - 0.2} text="📦 *EN EL CONTENEDOR*" />
        <Card t={t} t0={w("k", "para") - 0.2} t1={D("k") + 0.2} text="😈 *PARA VENGARSE*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [C("simon", "Simon", 540, [{ t: 0, expr: "neutral" }, { t: w("l", "y"), expr: "joy" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "y") - 0.2} text="🤔 «*NEGAN MURIÓ*»" />
        <Card t={t} t0={w("l", "y") - 0.2} t1={D("l") + 0.2} text="👑 *SIMON QUIERE EL CONTROL*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("simon", "Simon", 540, [{ t: 0, expr: "joy" }, { t: w("m", "simon"), talk: 1.6 }, { t: w("m", "simon"), pose: "armsUp", dur: 1.6 }], { holding: () => <Rifle /> }),
      C("salv1", "", 240, [{ t: 0, expr: "neutral" }]),
      C("salv2", "", 840, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="📢 «*AHORA MANDO YO*»" color={RED} />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="⚔️ *UN ATAQUE SIN PIEDAD*" color={RED} />
      </>
    ),
  },
};

export const w8c12: HorrorDef = {
  id: "w8c12",
  audio: T.audio,
  scenes,
  hook: "Rick persiguió a Negan… y cayeron en una trampa.",
  hookScene: "f",
  hookAt: w("f", "pelean"),
  hookSfx: "heartbeat",
  question: "¿Rick debió matar a Negan? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T8 · CAP 12",
  dyn: true,
};

void hide;
void showAt;
