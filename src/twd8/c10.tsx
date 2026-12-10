import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana, Negro, Telefono } from "../twd3/sets4";
import { Bate } from "../twd6/sets7";
import { Basural, Santuario, SantuarioHall } from "../twd7/sets8";
import { Llamas } from "./sets9";
import data from "../data/w8c10.audio.json";

const T = tools(data, "w8c10");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("rick5", "Rick", 200, [{ t: 0, expr: "sadness" }, { t: w("a", "ahora"), walk: 400, dur: 2.5 }], { holding: () => <Pistola /> }),
      C("michonne", "Michonne", 80, [{ t: 0, expr: "focus" }, { t: w("a", "ahora") + 0.2, walk: 640, dur: 2.5 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🗑️ *VAN A BUSCAR A JADIS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: 0, expr: "surprise" }]),
      C("michonne", "Michonne", 640, [{ t: 0, expr: "surprise" }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: 0.3, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "los") - 0.2} text="😶 *EL BASURAL, VACÍO*" />
        <Card t={t} t0={w("b", "los") - 0.2} t1={D("b") + 0.2} text="❓ *¿Y LOS CARROÑEROS?*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("simon", "Simon", 340, [{ t: 0, expr: "anger" }, { t: w("c", "atacó"), pose: "point", dur: 1.2 }], { holding: () => <Rifle /> }),
      C("salv1", "", 160, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("carro", "", 800, [{ t: 0, expr: "surprise" }, { t: w("c", "atacó"), pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "atacó"), s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "atacó") - 0.2} text="😈 *SIMON LLEGÓ ANTES*" color={RED} />
        <Card t={t} t0={w("c", "atacó") - 0.2} t1={w("c", "pantalla") - 0.1} text="💀 *ATACA A TODOS*" color={RED} />
        <Negro t={t} t0={w("c", "pantalla")} t1={D("c") + 0.3} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [C("jadis", "Jadis", 540, [{ t: 0, expr: "sadness" }, { t: w("d", "se"), pose: "sad", dur: 99 }])],
    sfx: [{ t: 0.3, s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "se") - 0.2} text="🧍 *SOLO SOBREVIVE JADIS*" />
        <Card t={t} t0={w("d", "se") - 0.2} t1={D("d") + 0.2} text="🤐 *SOLA, EN SILENCIO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "surprise" }, { t: w("e", "se", 1), expr: "anger" }, { t: w("e", "se", 1), pose: "point", dur: 1.6 }], { holding: () => <Bate /> }),
      C("simon", "Simon", 720, [{ t: 0, expr: "joy" }, { t: w("e", "se", 1), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "se", 1) - 0.2} text="📰 *NEGAN SE ENTERA*" />
        <Card t={t} t0={w("e", "se", 1) - 0.2} t1={D("e") + 0.2} text="😠 *NO QUERÍA TANTA MUERTE*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, expr: "anger" }, { t: w("f", "las"), talk: D("f") - w("f", "las") - 0.3 }], { holding: () => <Bate /> }),
      C("simon", "Simon", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "no") - 0.2} text="🗣️ «*LAS PERSONAS SON RECURSOS*»" />
        <Card t={t} t0={w("f", "no") - 0.2} t1={D("f") + 0.2} text="☝️ «*NO HAY QUE DESPERDICIARLAS*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("rick5", "Rick", 200, [{ t: 0, expr: "sadness" }, { t: 0.2, walk: 420, dur: 2.5 }]),
      C("michonne", "Michonne", 80, [{ t: 0, expr: "sadness" }, { t: 0.4, walk: 640, dur: 2.5 }], { holding: () => <Katana /> }),
      C("jadis", "Jadis", 980, [hide(0), showAt(w("g", "jadis")), { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "jadis") - 0.2} text="🏚️ *TODO DESTRUIDO*" />
        <Card t={t} t0={w("g", "jadis") - 0.2} t1={D("g") + 0.2} text="👀 *JADIS LOS MIRA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [
      C("jadis", "Jadis", 720, [{ t: 0, expr: "anger" }, { t: w("h", "les"), talk: 1.2 }, { t: w("h", "les"), pose: "point", dur: 1.4 }], { facing: -1, holding: () => <Rifle /> }),
      C("rick5", "Rick", 340, [{ t: 0, expr: "surprise" }, { t: w("h", "rick"), walk: -100, dur: 2 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "rick") - 0.2} text="🔫 «*VÁYANSE*»" color={RED} />
        <Card t={t} t0={w("h", "rick") - 0.2} t1={D("h") + 0.2} text="🚶 *SE VAN SIN NADA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Basural t={t} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "hold", dur: 99 }], { holding: () => <Telefono /> })],
    sfx: [{ t: 0.5, s: "zap", v: 0.4 }],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("i") + 0.2} text="📻 *RICK AGARRA UNA RADIO*" />,
  },
  j: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [C("negan", "Negan", 540, [{ t: 0, expr: "neutral" }, { t: 0, pose: "hold", dur: 99 }, { t: w("j", "negan"), expr: "sadness" }], { holding: () => <Telefono /> })],
    sfx: [{ t: w("j", "carl"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "negan") - 0.2} text="💔 «*CARL MURIÓ*»" color={RED} />
        <Card t={t} t0={w("j", "negan") - 0.2} t1={D("j") + 0.2} text="🤐 *NEGAN SE QUEDA CALLADO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [C("negan", "Negan", 540, [{ t: 0, expr: "sadness" }, { t: 0, pose: "hold", dur: 99 }, { t: w("k", "lo"), talk: 1.6 }, { t: w("k", "grita"), expr: "anger" }, { t: w("k", "grita"), talk: 1.6 }], { holding: () => <Telefono /> })],
    shake: [[w("k", "grita") + 0.3, 6, 0.4]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "grita") - 0.2} text="😔 «*LO SIENTO*»" />
        <Card t={t} t0={w("k", "grita") - 0.2} t1={D("k") + 0.2} text="😡 «*¡VOS LO MATASTE, RICK!*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [C("negan", "Negan", 540, [{ t: 0, expr: "anger" }, { t: w("l", "le"), talk: 1.8 }, { t: w("l", "le"), pose: "point", dur: 1.6 }], { holding: () => <Bate /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "le") - 0.2} text="💢 *ADMIRABA A CARL*" />
        <Card t={t} t0={w("l", "le") - 0.2} t1={D("l") + 0.2} text="⚔️ «*VOY A TERMINAR CON ESTO*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Basural t={t} />,
    fx: ({ t }) => <W><Llamas t={t} k={0.5} /></W>,
    chars: [C("jadis", "Jadis", 540, [{ t: 0, expr: "sadness" }, { t: w("m", "y"), expr: "anger" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="🔥 *JADIS DESPIDE A SU GENTE*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="😤 *VA A VENGARSE*" color={RED} />
      </>
    ),
  },
};

export const w8c10: HorrorDef = {
  id: "w8c10",
  audio: T.audio,
  scenes,
  hook: "Rick llamó a Negan… y le contó lo de Carl.",
  hookScene: "j",
  hookAt: w("j", "carl"),
  hookSfx: "heartbeat",
  question: "¿Negan se arrepintió de verdad? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T8 · CAP 10",
  dyn: true,
};

void hide;
void showAt;
