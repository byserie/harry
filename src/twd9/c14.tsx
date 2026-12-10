import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Escuela } from "../twd/sets3";
import { Ballesta } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Alexandria, CasaAlex } from "../twd5/sets6";
import data from "../data/w9c14.audio.json";

const T = tools(data, "w9c14");
const { w, D } = T;

const kids = (xs: number[], sc: string) =>
  xs.map((x, i) => C(i % 2 ? "henry" : "enid", sc ? "" : "", x, [{ t: 0, expr: "neutral" }], { facing: -1 }));

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "sadness" }, { t: w("a", "ahora"), pose: "think", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⏪ *EL SECRETO DE MICHONNE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0, expr: "joy" }]),
      C("jocelyn", "Jocelyn", 700, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "wave", dur: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "era") - 0.2} text="🚪 *LLEGA JOCELYN*" />
        <Card t={t} t0={w("b", "era") - 0.2} t1={D("b") + 0.2} text="🤗 *UNA VIEJA AMIGA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("jocelyn", "Jocelyn", 300, [{ t: 0, expr: "joy" }]),
      ...kids([560, 720, 880], "c"),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "michonne") - 0.2} text="👧👦 *TRAE NIÑOS*" />
        <Card t={t} t0={w("c", "michonne") - 0.2} t1={D("c") + 0.2} text="😊 *MICHONNE, FELIZ*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [C("jocelyn", "Jocelyn", 400, [{ t: 0, expr: "neutral" }, { t: 0.3, walk: 1100, dur: 3 }])],
    sfx: [{ t: w("d", "incluida"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "incluida") - 0.2} text="🌙 *SE LLEVA A LOS NIÑOS*" color={RED} />
        <Card t={t} t0={w("d", "incluida") - 0.2} t1={D("d") + 0.2} text="😱 *¡TAMBIÉN A JUDITH!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Escuela t={t} truck={false} />,
    chars: [
      C("michonne", "Michonne", 260, [{ t: 0, expr: "anger" }, { t: 0.2, walk: 420, dur: 2 }], { holding: () => <Katana /> }),
      C("daryl7", "Daryl", 100, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 620, dur: 2 }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "los") - 0.2} text="🔎 *MICHONNE Y DARYL LOS BUSCAN*" />
        <Card t={t} t0={w("e", "los") - 0.2} t1={D("e") + 0.2} text="🏫 *EN UNA ESCUELA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Escuela t={t} truck={false} />,
    chars: [
      C("jocelyn", "Jocelyn", 300, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "point", dur: 1.6 }]),
      ...kids([560, 720, 880], "f"),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "a", 1) - 0.2} text="⚠️ *LES ENSEÑÓ A PELEAR*" color={RED} />
        <Card t={t} t0={w("f", "a", 1) - 0.2} t1={D("f") + 0.2} text="😨 *CONTRA LOS ADULTOS*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Escuela t={t} truck={false} k={0.6} />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0, expr: "surprise" }, { t: 0.3, pose: "cower", dur: 99 }]),
      C("daryl7", "Daryl", 640, [{ t: 0, expr: "surprise" }, { t: 0.3, pose: "cower", dur: 99 }]),
    ],
    sfx: [{ t: w("g", "les"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pantalla") - 0.1} text="⛓️ *LOS ATRAPA*" color={RED} />
        <Negro t={t} t0={w("g", "les")} t1={D("g") + 0.3} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Escuela t={t} truck={false} />,
    chars: [
      C("michonne", "Michonne", 360, [{ t: 0, expr: "anger" }, { t: w("h", "michonne"), pose: "armsUp", dur: 0.6 }], { holding: () => <Katana /> }),
      C("jocelyn", "Jocelyn", 700, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "michonne") + 0.3, s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "michonne") - 0.2} text="🏃 *ESCAPAN*" />
        <Card t={t} t0={w("h", "michonne") - 0.2} t1={D("h") + 0.2} text="⚔️ *MICHONNE VS JOCELYN*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Escuela t={t} truck={false} />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0, expr: "joy" }, { t: w("i", "pero"), expr: "sadness" }]),
      C("judith", "Judith", 620, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pero") - 0.2} text="🤗 *SALVA A JUDITH*" />
        <Card t={t} t0={w("i", "pero") - 0.2} t1={D("i") + 0.2} text="😔 *PERO QUEDA CON MIEDO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} gate={0} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "crossed", dur: 99 }], { holding: () => <Katana /> })],
    sfx: [{ t: 0.3, s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "por", 1) - 0.2} text="🔒 *POR ESO CERRÓ ALEXANDRIA*" />
        <Card t={t} t0={w("j", "por", 1) - 0.2} t1={D("j") + 0.2} text="🚫 *NO CONFÍA EN NADIE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("judith", "Judith", 380, [{ t: 0, expr: "focus" }, { t: 0.2, talk: 1.4 }]),
      C("michonne", "Michonne", 680, [{ t: 0, expr: "sadness" }, { t: w("k", "michonne"), talk: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "michonne") - 0.2} text="❓ «*¿POR QUÉ NO CONFIÁS?*»" />
        <Card t={t} t0={w("k", "michonne") - 0.2} t1={D("k") + 0.2} text="💬 *MICHONNE LE CUENTA TODO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("michonne", "Michonne", 420, [{ t: 0, expr: "joy" }, { t: 0.2, talk: D("l") - 0.6 }]),
      C("judith", "Judith", 640, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("l") + 0.2} text="❤️ «*NADIE TE VA A LASTIMAR*»" />,
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "joy" }, { t: w("m", "para"), pose: "wave", dur: 1.6 }])],
    sfx: [{ t: 0.4, s: "creak", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "para") - 0.2} text="🚪 *ALEXANDRIA SE ABRE*" />
        <Card t={t} t0={w("m", "para") - 0.2} t1={D("m") + 0.2} text="🤝 *PARA AYUDAR A LOS DEMÁS*" />
      </>
    ),
  },
};

export const w9c14: HorrorDef = {
  id: "w9c14",
  audio: T.audio,
  scenes,
  hook: "Michonne guardaba un secreto… y por fin lo contó.",
  hookScene: "d",
  hookAt: w("d", "incluida"),
  hookSfx: "heartbeat",
  question: "¿Michonne hizo bien en cerrar las puertas? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T9 · CAP 14",
  dyn: true,
};

void hide;
void showAt;
void W;
