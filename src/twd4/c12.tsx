import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Bar } from "../twd/sets3";
import { Ballesta } from "../twd/weapons";
import { C, Card, RED, W, zs } from "../twd3/kit";
import { Botella } from "../twd3/sets4";
import { Cabana } from "./sets5";
import data from "../data/w4c12.audio.json";

const T = tools(data, "w4c12");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("beth4", "Beth", 380, [{ t: w("a", "ahora"), walk: 600, dur: 4 }, { t: 0, expr: "sadness" }]),
      C("daryl3", "Daryl", 160, [{ t: w("a", "ahora"), walk: 380, dur: 4 }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤐 DARYL Y BETH, *SIN HABLAR*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("beth4", "Beth", 360, [{ t: 0.2, talk: 3 }, { t: 0, expr: "neutral" }]),
      C("daryl3", "Daryl", 680, [{ t: w("b", "ríe"), expr: "joy" }, { t: w("b", "dice", 1) - 0.1, talk: 1.6 }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "ríe") - 0.2} text="🍷 «*NUNCA TOMÉ ALCOHOL*»" />
        <Card t={t} t0={w("b", "ríe") - 0.2} t1={D("b") + 0.2} text="😏 DARYL *SE RÍE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bar t={t} />,
    chars: [
      C("beth4", "Beth", 400, [{ t: 0, pose: "hold", dur: w("c", "quita") }, { t: 0, expr: "joy" }, { t: w("c", "quita"), expr: "anger" }], { holding: (t) => (t < w("c", "quita") ? <Botella /> : null) }),
      C("daryl3", "Daryl", 680, [{ t: w("c", "quita"), pose: "hold", dur: 99 }, { t: w("c", "dice") - 0.1, talk: 2.4 }], { facing: -1, holding: (t) => (t >= w("c", "quita") ? <Botella /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "quita") - 0.2} text="⛳ *UN CLUB DE GOLF*" />
        <Card t={t} t0={w("c", "quita") - 0.2} t1={D("c") + 0.2} text="🙅 «TU PRIMER TRAGO *NO VA A SER ESTO*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bar t={t} />,
    chars: [
      ...zs(2, 1300, 800, 0.2, 2, { hideAt: w("d", "salva") + 0.6 }),
      C("beth4", "Beth", 500, [{ t: w("d", "muere"), pose: "cower", dur: 1 }, { t: w("d", "grita", 1) - 0.1, talk: 2.4 }, { t: w("d", "grita", 1), pose: "point", dur: 1.6 }, { t: 0, expr: "anger" }], { facing: 1 }),
      C("daryl3", "Daryl", 200, [{ t: w("d", "salva"), pose: "point", dur: 1 }, { t: w("d", "grita") - 0.1, talk: 1.4 }, { t: 0, expr: "anger" }], { holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: w("d", "salva"), s: "arrow", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "grita") - 0.2} text="🏹 DARYL *LA SALVA*" />
        <Card t={t} t0={w("d", "grita") - 0.2} t1={D("d") + 0.2} text="😤 «¡DEJÁ DE TRATARME *COMO A UNA NENA*!»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Cabana t={t} night fire={0} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: w("e", "sientan"), pose: "sit", dur: 99 }], { y: 1660, holding: () => <Botella /> }),
      C("beth4", "Beth", 680, [{ t: w("e", "sientan"), pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { y: 1660, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "sientan") - 0.2} text="🛖 *LA CABAÑA DE MERLE*" />
        <Card t={t} t0={w("e", "sientan") - 0.2} t1={D("e") + 0.2} text="🥃 JUEGAN A *«YO NUNCA»*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Cabana t={t} night fire={0} />,
    chars: [
      C("daryl3", "Daryl", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: w("f", "enojar"), expr: "anger" }], { y: 1660, holding: () => <Botella /> }),
      C("beth4", "Beth", 680, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: 1.4 }, { t: w("f", "nunca", 1) - 0.1, talk: 1.4 }, { t: 0, expr: "joy" }], { y: 1660, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "nunca", 1) - 0.2} text="🚔 «YO NUNCA *ESTUVE PRESO*»" />
        <Card t={t} t0={w("f", "nunca", 1) - 0.2} t1={w("f", "enojar") - 0.2} text="💘 «YO NUNCA *ME ENAMORÉ*»" />
        <Card t={t} t0={w("f", "enojar") - 0.2} t1={D("f") + 0.2} text="😠 DARYL *SE ENOJA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Cabana t={t} night fire={0} />,
    chars: [
      C("daryl3", "Daryl", 420, [{ t: 0.2, talk: 6 }, { t: 0.2, pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }]),
      C("beth4", "Beth", 720, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "merle") - 0.2} text="😡 «*NO ERA NADIE*»" color={RED} />
        <Card t={t} t0={w("g", "merle") - 0.2} t1={D("g") + 0.2} text="🏚️ BEBÍA, ROBABA, *NO SERVÍA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Cabana t={t} night fire={0} />,
    chars: [
      C("daryl3", "Daryl", 460, [{ t: w("h", "llora"), pose: "sad", dur: 99 }, { t: w("h", "llora"), expr: "sadness" }]),
      C("beth4", "Beth", 720, [{ t: w("h", "abraza"), move: { x: 580 }, dur: 0.5 }, { t: w("h", "abraza"), pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "hershel") - 0.2} text="😢 DARYL *LLORA*" />
        <Card t={t} t0={w("h", "hershel") - 0.2} t1={D("h") + 0.2} text="💔 «*DEBÍ SALVAR A HERSHEL*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Cabana t={t} night fire={0} />,
    chars: [
      C("daryl3", "Daryl", 400, [{ t: 0, expr: "sadness" }, { t: w("i", "algún"), expr: "neutral" }]),
      C("beth4", "Beth", 660, [{ t: 0.2, talk: 4 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "algún") - 0.2} text="🌟 «VOS *SOS MEJOR*»" />
        <Card t={t} t0={w("i", "algún") - 0.2} t1={D("i") + 0.2} text="🥀 «UN DÍA *VAS A EXTRAÑARME*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Cabana t={t} night fire={0} />,
    chars: [
      C("daryl3", "Daryl", 400, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: 4 }, { t: w("j", "ríe"), expr: "joy" }], { y: 1660 }),
      C("beth4", "Beth", 680, [{ t: 0, pose: "sit", dur: 99 }, { t: w("j", "ríe"), expr: "joy" }], { y: 1660, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "beth") - 0.2} text="🐿️ ESTABA *CAZANDO ARDILLAS*" />
        <Card t={t} t0={w("j", "beth") - 0.2} t1={D("j") + 0.2} text="😂 *SE RÍEN LOS DOS*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Cabana t={t} night fire={Math.min(1, Math.max(0, (t - w("k", "fuego")) * 0.6))} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: w("k", "gesto"), pose: "point", dur: 2.4 }], { facing: 1 }),
      C("beth4", "Beth", 500, [{ t: w("k", "gesto"), pose: "point", dur: 2.4 }, { t: 0, expr: "joy" }], { facing: 1 }),
    ],
    sfx: [{ t: w("k", "fuego"), s: "fire", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "gesto") - 0.2} text="🔥 *QUEMAN LA CABAÑA*" />
        <Card t={t} t0={w("k", "gesto") - 0.2} t1={D("k") + 0.2} text="🖕 *ADIÓS VIDA VIEJA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: ({ t }) => (t > w("l", "bosque") ? <W><g opacity={Math.min(1, (t - w("l", "bosque")) * 1.5)}><ellipse cx={180} cy={1180} rx={14} ry={8} fill="#ffe14d" /><ellipse cx={220} cy={1180} rx={14} ry={8} fill="#ffe14d" /></g></W> : null),
    chars: [
      C("beth4", "Beth", 380, [{ t: 0.2, walk: 620, dur: 4 }, { t: 0, expr: "joy" }]),
      C("daryl3", "Daryl", 180, [{ t: 0.2, walk: 420, dur: 4 }, { t: 0, expr: "joy" }], { holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: w("l", "bosque"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "bosque") - 0.2} text="😊 *SONRÍEN LOS DOS*" />
        <Card t={t} t0={w("l", "bosque") - 0.2} t1={D("l") + 0.2} text="👀 *EL BOSQUE LOS MIRA*" color={RED} />
      </>
    ),
  },
};

export const w4c12: HorrorDef = {
  id: "w4c12",
  audio: T.audio,
  scenes,
  hook: "Daryl y Beth se emborracharon… y Daryl contó todo.",
  hookScene: "g",
  hookAt: 0.3,
  hookSfx: "boom",
  question: "¿Daryl y Beth hacen buena pareja? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T4 · CAP 12",
  dyn: true,
};
