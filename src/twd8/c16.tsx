import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Bebe, Katana, Negro } from "../twd3/sets4";
import { Bate } from "../twd6/sets7";
import { CeldaOscura } from "../twd7/sets8";
import { CampoBatalla, Vidrio } from "./sets9";
import data from "../data/w8c16.audio.json";

const T = tools(data, "w8c16");
const { w, D } = T;

const Chispa = ({ t, t0, x }: { t: number; t0: number; x: number }) =>
  t > t0 && t < t0 + 0.6 ? (
    <W>
      <circle cx={x} cy={1420} r={40 + (t - t0) * 120} fill="#f4c040" opacity={1 - (t - t0) / 0.6} />
    </W>
  ) : null;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampoBatalla t={t} />,
    chars: [
      C("negan", "Negan", 540, [{ t: 0, expr: "joy" }, { t: w("a", "ahora"), pose: "point", dur: 1.6 }], { holding: () => <Bate /> }),
      C("salv1", "", 280, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("salv2", "", 800, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚔️ *LA ÚLTIMA BATALLA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CampoBatalla t={t} />,
    chars: [
      C("dwight", "Dwight", 400, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 600, dur: 2.5 }]),
      C("rick5", "Rick", 160, [{ t: 0, expr: "focus" }, { t: 0.4, walk: 360, dur: 2.5 }], { holding: () => <Pistola /> }),
      C("daryl7", "Daryl", 0, [{ t: 0, expr: "focus" }, { t: 0.6, walk: 160, dur: 2.5 }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "los") - 0.2} text="🪤 *DWIGHT LOS LLEVA AL CAMPO*" />
        <Card t={t} t0={w("b", "los") - 0.2} t1={D("b") + 0.2} text="🔫 *SALVADORES ESCONDIDOS*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CampoBatalla t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "anger" }, { t: w("c", "negan"), talk: 1.2 }, { t: w("c", "negan"), pose: "armsUp", dur: 1.2 }], { holding: () => <Bate /> }),
      C("salv1", "", 640, [{ t: 0, expr: "focus" }, { t: w("c", "y"), pose: "point", dur: 99 }], { holding: () => <Rifle /> }),
      C("salv2", "", 860, [{ t: 0, expr: "focus" }, { t: w("c", "y"), pose: "point", dur: 99 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("c", "y"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "y") - 0.2} text="📢 «*¡DISPAREN!*»" color={RED} />
        <Card t={t} t0={w("c", "y") - 0.2} t1={D("c") + 0.2} text="🔫 *TODOS A LA VEZ*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CampoBatalla t={t} smoke={Math.min(1, t / 2)} />,
    fx: ({ t }) => (
      <>
        <Chispa t={t} t0={0.3} x={420} />
        <Chispa t={t} t0={0.5} x={720} />
      </>
    ),
    chars: [
      C("salv1", "", 360, [{ t: 0, expr: "surprise" }, { t: 0.4, pose: "cower", dur: 99 }]),
      C("salv2", "", 700, [{ t: 0, expr: "surprise" }, { t: 0.6, pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "boom", v: 0.7 }, { t: 0.5, s: "boom", v: 0.7 }, { t: w("d", "eugene"), s: "chime", v: 0.5 }],
    shake: [[0.3, 10, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "eugene") - 0.2} text="💥 *¡LAS ARMAS EXPLOTAN!*" color={RED} />
        <Card t={t} t0={w("d", "eugene") - 0.2} t1={D("d") + 0.2} text="🤓 *EUGENE LAS SABOTEÓ*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CampoBatalla t={t} smoke={0.7} />,
    chars: [
      C("rick5", "Rick", 120, [{ t: 0, expr: "focus" }, { t: w("e", "rick"), walk: 440, dur: 2.5 }], { holding: () => <Pistola /> }),
      C("michonne", "Michonne", 0, [{ t: 0, expr: "focus" }, { t: w("e", "rick") + 0.2, walk: 240, dur: 2.5 }], { holding: () => <Katana /> }),
      C("salv1", "", 820, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "rick") - 0.2} text="😵 *SALVADORES DESARMADOS*" />
        <Card t={t} t0={w("e", "rick") - 0.2} t1={D("e") + 0.2} text="🏃 *RICK AVANZA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CampoBatalla t={t} smoke={0.4} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: w("f", "le"), talk: 1.6 }]),
      C("negan", "Negan", 720, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "y") - 0.2} text="🗣️ «*HABLEMOS*»" />
        <Card t={t} t0={w("f", "y") - 0.2} t1={D("f") + 0.2} text="⏱️ *UNOS SEGUNDOS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CampoBatalla t={t} smoke={0.4} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: w("g", "negan") - 0.4 }]),
      C("negan", "Negan", 720, [{ t: 0, expr: "neutral" }, { t: w("g", "negan"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "negan") - 0.2} text="❤️ «*CARL QUERÍA ALGO JUNTOS*»" />
        <Card t={t} t0={w("g", "negan") - 0.2} t1={D("g") + 0.2} text="👂 *NEGAN ESCUCHA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CampoBatalla t={t} smoke={0.4} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: 0, expr: "anger" }, { t: w("h", "rick"), pose: "point", dur: 0.6 }], { holding: () => <Vidrio /> }),
      C("negan", "Negan", 660, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "rick") + 0.3, s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pantalla") - 0.1} text="😱 *¡RICK ATACA A NEGAN!*" color={RED} />
        <Negro t={t} t0={w("h", "rick") + 0.4} t1={D("h") + 0.3} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CampoBatalla t={t} smoke={0.3} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: 0.2, talk: 1.2 }, { t: 0.2, pose: "point", dur: 1.6 }]),
      C("negan", "Negan", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sleep" }], { facing: -1, y: 1640 }),
      C("siddiq", "Siddiq", 1000, [{ t: 0, expr: "focus" }, { t: w("i", "siddiq"), walk: 820, run: true, dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "rick", 1) - 0.2} text="🩺 «*¡SÁLVENLO!*»" />
        <Card t={t} t0={w("i", "rick", 1) - 0.2} t1={D("i") + 0.2} text="🕊️ *RICK NO LO MATA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CampoBatalla t={t} />,
    chars: [
      C("rick5", "Rick", 540, [{ t: 0, expr: "focus" }, { t: 0.2, talk: D("j") - 0.6 }, { t: w("j", "empezamos"), expr: "joy" }]),
      C("salv1", "", 200, [{ t: 0, expr: "surprise" }, { t: w("j", "los"), expr: "joy" }]),
      C("salv2", "", 880, [{ t: 0, expr: "surprise" }, { t: w("j", "los"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "la"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "los") - 0.2} text="🏳️ «*LA GUERRA TERMINÓ*»" />
        <Card t={t} t0={w("j", "los") - 0.2} t1={D("j") + 0.2} text="🌱 «*EMPEZAMOS DE NUEVO*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CampoBatalla t={t} />,
    chars: [
      C("maggie6", "Maggie", 340, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "point", dur: 1.6 }]),
      C("rick5", "Rick", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "ella") - 0.2} text="😡 *MAGGIE, FURIOSA*" color={RED} />
        <Card t={t} t0={w("k", "ella") - 0.2} t1={D("k") + 0.2} text="💔 *POR GLENN. NO PERDONA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    chars: [C("negan", "Negan", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 })],
    sfx: [{ t: 0.3, s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "para") - 0.2} text="🔒 *NEGAN EN UNA CELDA*" />
        <Card t={t} t0={w("l", "para") - 0.2} t1={D("l") + 0.2} text="♾️ *PARA SIEMPRE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("m", "y"), expr: "joy" }], { holding: () => <Bebe /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="👶 *JUDITH Y EL RECUERDO DE CARL*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="🕊️ *LA GUERRA TERMINÓ*" />
      </>
    ),
  },
};

export const w8c16: HorrorDef = {
  id: "w8c16",
  audio: T.audio,
  scenes,
  hook: "La última batalla contra Negan… y Rick eligió algo inesperado.",
  hookScene: "i",
  hookAt: w("i", "rick", 1),
  hookSfx: "heartbeat",
  question: "¿Rick hizo bien en dejar vivo a Negan? SÍ o NO 👇",
  cta: "Sígueme para la Temporada 9 👆",
  part: "T8 · CAP 16",
  dyn: true,
};

void hide;
void showAt;
