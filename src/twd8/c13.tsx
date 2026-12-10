import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Machete, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Basto } from "../twd7/sets8";
import { CampoBatalla, Enfermeria } from "./sets9";
import data from "../data/w8c13.audio.json";

const T = tools(data, "w8c13");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [
      C("simon", "Simon", 540, [{ t: 0, expr: "joy" }, { t: w("a", "ahora"), pose: "point", dur: 1.6 }], { holding: () => <Rifle /> }),
      C("salv1", "", 260, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("salv2", "", 820, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌙 *ATAQUE A HILLTOP, DE NOCHE*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("salv1", "", 540, [{ t: 0, expr: "joy" }, { t: w("b", "llenaron"), pose: "hold", dur: 99 }], { holding: () => <Machete /> })],
    sfx: [{ t: w("b", "si"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "si") - 0.2} text="🧪 *ARMAS CON SANGRE DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("b", "si") - 0.2} t1={D("b") + 0.2} text="☣️ *UN CORTE TE INFECTA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [
      C("maggie6", "Maggie", 340, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "point", dur: 1.6 }], { holding: () => <Pistola /> }),
      C("rick5", "Rick", 720, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ponen") - 0.2} text="🛡️ *MAGGIE Y RICK, LISTOS*" />
        <Card t={t} t0={w("c", "ponen") - 0.2} t1={D("c") + 0.2} text="🚗 *AUTOS EN LA PUERTA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CampoBatalla t={t} smoke={Math.min(1, t / 3)} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("salv1", "", 820, [{ t: 0, expr: "anger" }, { t: 0.5, pose: "point", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: 0.4, s: "shot", v: 0.6 }, { t: 1, s: "shot", v: 0.5 }, { t: w("d", "autos"), s: "boom", v: 0.8 }],
    shake: [[w("d", "autos"), 12, 0.7]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "muchos") - 0.2} text="💥 *EMPIEZA LA BATALLA*" color={RED} />
        <Card t={t} t0={w("d", "muchos") - 0.2} t1={D("d") + 0.2} text="🩹 *MUCHOS HERIDOS*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CampoBatalla t={t} smoke={0.6} />,
    chars: [
      C("ezequiel", "Ezequiel", 260, [{ t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("carol5", "Carol", 500, [{ t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("morgan5", "Morgan", 760, [{ t: 0, expr: "anger" }, { t: w("e", "morgan"), pose: "armsUp", dur: 0.8 }], { holding: () => <Basto /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "morgan") - 0.2} text="👑 *EZEQUIEL, CAROL Y MORGAN*" />
        <Card t={t} t0={w("e", "morgan") - 0.2} t1={D("e") + 0.2} text="😵 *MORGAN SIN CONTROL*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "neutral" }, { t: w("f", "rick"), expr: "joy" }]),
      C("maggie6", "Maggie", 700, [{ t: 0, expr: "neutral" }, { t: w("f", "rick"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "rick") - 0.2} text="🚙 *LOS SALVADORES SE VAN*" />
        <Card t={t} t0={w("f", "rick") - 0.2} t1={D("f") + 0.2} text="😮‍💨 *¿GANARON?*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [
      C("tara", "Tara", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("salv2", "", 720, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sleep" }], { y: 1640, facing: -1 }),
    ],
    sfx: [{ t: w("g", "las"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "las") - 0.2} text="🤒 *LOS HERIDOS SE ENFERMAN*" color={RED} />
        <Card t={t} t0={w("g", "las") - 0.2} t1={D("g") + 0.2} text="⚫ *LAS HERIDAS SE PONEN NEGRAS*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [
      C("siddiq", "Siddiq", 420, [{ t: 0, expr: "focus" }, { t: w("h", "ayuda"), pose: "hold", dur: 2 }, { t: w("h", "pero"), expr: "sadness" }]),
      C("salv2", "", 760, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sleep" }], { y: 1640, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pero") - 0.2} text="🩺 *SIDDIQ ES MÉDICO*" />
        <Card t={t} t0={w("h", "pero") - 0.2} t1={D("h") + 0.2} text="😔 *NO PUEDE SALVAR A TODOS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Enfermeria t={t} dark />,
    chars: [...zs(2, 600, 900, 0.3, 2, { gap: 200 })],
    sfx: [{ t: w("i", "atacan"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "atacan") - 0.2} text="🧟 *LOS HERIDOS SE CONVIERTEN*" color={RED} />
        <Card t={t} t0={w("i", "atacan") - 0.2} t1={w("i", "pantalla") - 0.1} text="😱 *ATACAN A LOS QUE DUERMEN*" color={RED} />
        <Negro t={t} t0={w("i", "pantalla")} t1={D("i") + 0.3} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [
      C("tara", "Tara", 300, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("michonne", "Michonne", 520, [{ t: 0, expr: "focus" }], { holding: () => <Katana /> }),
      ...zs(2, 860, 700, 0.2, 2.5, { gap: 160 }),
    ],
    sfx: [{ t: 0.6, s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "contra") - 0.2} text="🌑 *PELEAN EN LA OSCURIDAD*" color={RED} />
        <Card t={t} t0={w("j", "contra") - 0.2} t1={D("j") + 0.2} text="💔 *CONTRA SU PROPIA GENTE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("henry", "Henry", 400, [{ t: 0, expr: "anger" }, { t: 0.3, walk: 1150, dur: 4 }], { holding: () => <Basto /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "sale") - 0.2} text="👦 *HENRY, DEL REINO*" />
        <Card t={t} t0={w("k", "sale") - 0.2} t1={D("k") + 0.2} text="🚶 *SALE SOLO A VENGARSE*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("carol5", "Carol", 300, [{ t: 0, expr: "surprise" }, { t: w("l", "lo"), walk: 760, run: true, dur: 2 }, { t: w("l", "y"), expr: "sadness" }])],
    sfx: [{ t: w("l", "y"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "y") - 0.2} text="😟 *HENRY NO ESTÁ*" />
        <Card t={t} t0={w("l", "y") - 0.2} t1={D("l") + 0.2} text="❓ *NO LO ENCUENTRA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("maggie6", "Maggie", 540, [{ t: 0, expr: "sadness" }, { t: w("m", "y"), expr: "anger" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="🏚️ *LO QUE QUEDÓ DE HILLTOP*" />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="😤 *YA NO VA A TENER PIEDAD*" color={RED} />
      </>
    ),
  },
};

export const w8c13: HorrorDef = {
  id: "w8c13",
  audio: T.audio,
  scenes,
  hook: "Los Salvadores atacaron Hilltop… con armas sucias.",
  hookScene: "b",
  hookAt: w("b", "si"),
  hookSfx: "heartbeat",
  question: "¿Esta guerra se va a ganar? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T8 · CAP 13",
  dyn: true,
};

void hide;
void showAt;
void W;
